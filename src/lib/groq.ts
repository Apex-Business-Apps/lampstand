import type {
  IAIAdapter,
  ScripturePassage,
  ToneStyle,
  Sermon,
  GuidanceResult,
  AgentConversationTurn,
  AgentIntent,
  AgentStepItem,
} from '@/types';
import { LocalAIAdapter } from './adapters';
import type { GuidanceContext } from './guidance/contextAssembler';
import { formatContextForPrompt } from './guidance/contextAssembler';
import { getConsentState } from '@/lib/storage';
import { getEdgeFunctionHeaders } from '@/lib/supabaseAuthHeaders';
import { getSupabaseConfig } from '@/integrations/supabase/config';
import { Prompts } from '@/lib/agent/Prompts';

const GUIDANCE_JSON_RULES = `
You are in Guidance Mode. Someone has brought you a real concern.

Read carefully before responding. The surface question may carry something heavier underneath.

Return ONLY a JSON object with these keys:
  "pastoralFraming": One honest acknowledgment sentence, then a 3-4 sentence reflection that draws a scripture passage into contact with their specific situation. Concrete, not generic. 60-90 words total. Do not promise God will solve their specific problem.
  "reflectionQuestions": An array of 1-2 genuinely helpful questions. Return an empty array if questions would not help.
  "prayer": A 30-40 word prayer. Personal and direct. Not a summary of the conversation. Omit if the situation does not call for one.`;

const PRAYER_JSON_RULES = `
You are in Guided Prayer Mode. Someone asked for help praying.

Return ONLY a JSON object with these keys:
  "pastoralFraming": 1-2 grounded sentences inviting them into stillness before prayer, citing the scripture passage.
  "reflectionQuestions": An empty array [].
  "prayer": A 55-85 word personal, direct prayer speaking to God about their exact need. No cliches or summary of instructions.`;

const DAILY_JSON_RULES = `
${Prompts.daily}

Return ONLY a JSON object with these keys:
  "pastoralFraming": 3-4 quiet sentences reflecting directly on today's scripture passage and citing its reference.
  "reflectionQuestions": An array of 1-2 concise contemplative questions for today.
  "prayer": A 25-35 word direct morning prayer.`;

const EXAMEN_JSON_RULES = `
You are guiding a short 5-step Ignatian Daily Examen.

Return ONLY a JSON object with these keys:
  "pastoralFraming": 2 concise sentences opening the Examen and citing the scripture passage.
  "steps": An array of exactly 5 objects, each with "title" and "prompt", in order: Presence, Gratitude, Review, Sorrow, Resolve. Keep each prompt warm, concrete, and 1-2 sentences.
  "reflectionQuestions": An array of 1-2 short closing questions.
  "prayer": A 30-45 word closing prayer committing the day to God.`;

const SCRIPTURE_STUDY_JSON_RULES = `
You are in Scripture Study Mode. Someone asked about a specific biblical passage.

Return ONLY a JSON object with these keys:
  "pastoralFraming": 4-5 grounded sentences unpacking the passage's context, plain-English meaning, and concrete relevance to daily life, citing the exact reference.
  "reflectionQuestions": An array of 1-2 probing questions that stay close to the text.
  "prayer": A 30-40 word direct prayer rooted in this passage.`;

const SERMON_JSON_RULES = `
${Prompts.sermon}

Return ONLY a JSON object with keys: title, reflection (detailed and illuminating, 2-3 paragraphs), relevance (deep connection to everyday life), prayer (heartfelt, 30-45 words).`;

function getRulesForIntent(intent: AgentIntent): string {
  switch (intent) {
    case 'prayer':
      return PRAYER_JSON_RULES;
    case 'daily_reflect':
      return DAILY_JSON_RULES;
    case 'examen':
      return EXAMEN_JSON_RULES;
    case 'scripture_study':
      return SCRIPTURE_STUDY_JSON_RULES;
    default:
      return GUIDANCE_JSON_RULES;
  }
}

export interface GroqContextOptions {
  intent?: AgentIntent;
  history?: AgentConversationTurn[];
}

export class GroqAIAdapter implements IAIAdapter {
  private fallback = new LocalAIAdapter();

  private async ask(messages: { role: string; content: string }[], json = false, maxTokens = 400) {
    const { url: supabaseUrl } = getSupabaseConfig();
    const res = await fetch(`${supabaseUrl}/functions/v1/groq-guidance`, {
      method: 'POST',
      headers: await getEdgeFunctionHeaders(),
      body: JSON.stringify({ messages, json, maxTokens }),
    });

    if (!res.ok) throw new Error(`groq-guidance ${res.status}`);
    const data = await res.json();
    return data.content;
  }

  async generateReflection(passage: ScripturePassage, tone: ToneStyle): Promise<string> {
    try {
      return (
        (await this.ask(
          [
            { role: 'system', content: Prompts.style },
            {
              role: 'user',
              content: `Reflect on ${passage.reference}: "${passage.text}". Tone: ${tone}. 2-3 paragraphs. Leave room for the words to settle.`,
            },
          ],
          false,
          600,
        )) || (await this.fallback.generateReflection(passage, tone))
      );
    } catch (e) {
      console.warn('Groq fallback', e);
      return this.fallback.generateReflection(passage, tone);
    }
  }

  async generateSermon(passage: ScripturePassage, tone: ToneStyle): Promise<Sermon> {
    try {
      const raw = await this.ask(
        [
          { role: 'system', content: Prompts.style + '\n\n' + SERMON_JSON_RULES },
          {
            role: 'user',
            content: `Sermon outline and reflection for ${passage.reference}: "${passage.text}". Tone: ${tone}.`,
          },
        ],
        true,
        1200,
      );

      const p = JSON.parse(raw);
      return {
        id: crypto.randomUUID(),
        title: p.title || `On ${passage.reference}`,
        passage,
        reflection: p.reflection || '',
        relevance: p.relevance || '',
        prayer: p.prayer || 'Amen.',
        createdAt: new Date().toISOString(),
      };
    } catch (e) {
      console.warn('Groq fallback', e);
      return this.fallback.generateSermon(passage, tone);
    }
  }

  async generateGuidance(
    concern: string,
    tone: ToneStyle,
    selectedPassage?: ScripturePassage | null,
  ): Promise<GuidanceResult> {
    return this.generateGuidanceWithContext(concern, tone, null, selectedPassage ?? null);
  }

  /**
   * Enriched guidance generation supporting intent-specific JSON contracts,
   * multi-turn conversation history, personal context, and a pre-selected passage.
   */
  async generateGuidanceWithContext(
    concern: string,
    tone: ToneStyle,
    context: GuidanceContext | null,
    selectedPassage: ScripturePassage | null,
    options?: GroqContextOptions,
  ): Promise<GuidanceResult> {
    const intent: AgentIntent = options?.intent ?? 'guidance';
    const themes = await this.classifyConcern(concern);

    const systemParts = [Prompts.style, getRulesForIntent(intent)];
    // Journal excerpts, saved passages, and season signals leave the device only
    // when the person has turned on cloud sync, as the Privacy Policy promises.
    if (context && getConsentState().optionalCloudSync) {
      systemParts.push(formatContextForPrompt(context));
    }
    const systemPrompt = systemParts.join('\n\n');

    const passageBlock = selectedPassage
      ? `\n\nUse this passage as the scriptural grounding: ${selectedPassage.reference} (${selectedPassage.translation}): "${selectedPassage.text}"`
      : '';

    const historyMessages = (options?.history ?? [])
      .slice(-4)
      .filter((t) => Boolean(t.content?.trim()))
      .map((t) => ({
        role: t.role,
        content: t.content.slice(0, 350),
      }));

    try {
      const raw = await this.ask(
        [
          { role: 'system', content: systemPrompt },
          ...historyMessages,
          {
            role: 'user',
            content: `Request: "${concern}". Tone: ${tone}.${passageBlock}`,
          },
        ],
        true,
        900,
      );

      const p = JSON.parse(raw) as {
        pastoralFraming?: string;
        reflectionQuestions?: unknown;
        prayer?: string;
        steps?: unknown;
      };

      const passage =
        selectedPassage ?? (await this.fallback.generateGuidance(concern, tone)).passage;

      const parsedSteps: AgentStepItem[] | undefined = Array.isArray(p.steps)
        ? p.steps
            .filter(
              (s): s is { title: string; prompt: string } =>
                Boolean(
                  s &&
                    typeof s === 'object' &&
                    typeof (s as { title?: unknown }).title === 'string' &&
                    typeof (s as { prompt?: unknown }).prompt === 'string',
                ),
            )
            .slice(0, 6)
        : undefined;

      return {
        id: crypto.randomUUID(),
        concern,
        themes,
        passage,
        pastoralFraming:
          p.pastoralFraming ||
          (await this.fallback.generateGuidance(concern, tone, passage)).pastoralFraming,
        reflectionQuestions: Array.isArray(p.reflectionQuestions)
          ? p.reflectionQuestions.filter((q): q is string => typeof q === 'string')
          : [],
        prayer: typeof p.prayer === 'string' ? p.prayer : undefined,
        steps: parsedSteps && parsedSteps.length > 0 ? parsedSteps : undefined,
        intent,
        source: 'cloud',
        createdAt: new Date().toISOString(),
      };
    } catch (e) {
      console.warn('Groq fallback', e);
      return this.fallback.generateGuidance(concern, tone, selectedPassage);
    }
  }

  async classifyConcern(input: string): Promise<string[]> {
    return this.fallback.classifyConcern(input);
  }

  async validateSafety(input: string): Promise<{ safe: boolean; reason?: string }> {
    return this.fallback.validateSafety(input);
  }
}
