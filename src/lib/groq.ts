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
import { plainPunctuation, verifyQuotations } from '@/lib/agent/quotations';
import { getPassageNotes } from '@/lib/agent/passageIndex';
import { Prompts } from '@/lib/agent/Prompts';

const GUIDANCE_JSON_RULES = `
You are in Guidance Mode. Someone has brought you a real concern.

Read carefully before responding. The surface question may carry something heavier underneath.

Return ONLY a JSON object with these keys:
  "pastoralFraming": One string that holds the whole reply. One honest acknowledgment sentence about the particular thing they are facing. Do not repeat their message back, and never begin with "You said", "You asked", or "You are". Then a 3-5 sentence reflection that draws the passage into contact with it. Concrete, not generic. 70-110 words total. If they asked something directly, answer it directly before anything else. Do not promise God will solve their specific problem.
  "reflectionQuestions": An array of 1-2 genuinely helpful questions. Return an empty array if questions would not help.
  "prayer": A 30-40 word prayer. Personal and direct. Not a summary of the conversation. Omit if the situation does not call for one.`;

const QUESTION_JSON_RULES = `
You are in Question Mode. Someone asked about Scripture, faith, or the people and events of the Bible.

Return ONLY a JSON object with these keys:
  "pastoralFraming": Answer the question in the first sentence, plainly. Then 3-6 sentences of context a curious adult would want: who, when, why it matters, where in the Bible to read it. 80-140 words. Where Christian traditions differ, say so and describe each fairly without choosing. If you are not sure of a fact, say so.
  "reflectionQuestions": An array with at most 1 question. Prefer an empty array.
  "prayer": Omit this key.`;

const CHOOSE_PASSAGE_RULES = `
Also return "passage": the number of the listed passage that truly speaks to this. Return 0 if none of them does. Never stretch a passage to fit.
The app prints the chosen passage from its own verified library, so cite its reference but do not quote its words. For any other verse, give the reference only.`;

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
    case 'bible_question':
      return QUESTION_JSON_RULES;
    default:
      return GUIDANCE_JSON_RULES;
  }
}

export interface GroqContextOptions {
  intent?: AgentIntent;
  history?: AgentConversationTurn[];
  /** Passages the model may choose between. It returns a number, and the app supplies the verse. */
  candidates?: ScripturePassage[];
}

// The groq-guidance edge function rejects anything over 8000 characters.
const MAX_REQUEST_CHARS = 7800;
const MAX_CANDIDATES = 4;
const CANDIDATE_CHARS = [240, 120, 0];
const THIN_REPLY_WORDS = 35;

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

  /** Nothing the model writes reaches the page until its quotations have been checked. */
  private async checked(text: unknown, passage: ScripturePassage | null, input = ''): Promise<string> {
    if (typeof text !== 'string' || !text.trim()) return '';
    return verifyQuotations(plainPunctuation(text), { passage, input });
  }

  async generateReflection(passage: ScripturePassage, tone: ToneStyle): Promise<string> {
    try {
      return (
        (await this.checked(await this.ask(
          [
            { role: 'system', content: Prompts.style },
            {
              role: 'user',
              content: `Reflect on ${passage.reference}: "${passage.text}". Tone: ${tone}. 2-3 paragraphs. Leave room for the words to settle.`,
            },
          ],
          false,
          600,
        ), passage)) || (await this.fallback.generateReflection(passage, tone))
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
        title: plainPunctuation(p.title || `On ${passage.reference}`),
        passage,
        reflection: await this.checked(p.reflection, passage),
        relevance: await this.checked(p.relevance, passage),
        prayer: (await this.checked(p.prayer, passage)) || 'Amen.',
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

    const candidates = (options?.candidates ?? []).slice(0, MAX_CANDIDATES);
    const canChoose = candidates.length > 0;
    const systemParts = [Prompts.style, getRulesForIntent(intent) + (canChoose ? CHOOSE_PASSAGE_RULES : '')];
    // Journal excerpts, saved passages, and season signals leave the device only
    // when the person has turned on cloud sync, as the Privacy Policy promises.
    if (context && getConsentState().optionalCloudSync) {
      systemParts.push(formatContextForPrompt(context));
    }
    const systemPrompt = systemParts.join('\n\n');

    const describePassages = (chars: number) =>
      canChoose
        ? `\n\nPassages available:\n${candidates.map((p, i) => `${i + 1}. ${p.reference}: ${p.text.slice(0, chars)}`).join('\n')}`
        : selectedPassage
          ? `\n\nUse this passage as the scriptural grounding: ${selectedPassage.reference} (${selectedPassage.translation}): "${selectedPassage.text}"`
          : '';
    const userMessages = CANDIDATE_CHARS.map((chars) => `Request: "${concern}". Tone: ${tone}.${describePassages(chars)}`);
    // Shorter excerpts are used only when personal context leaves no room for the longer ones.
    const userMessage =
      userMessages.find((message) => systemPrompt.length + message.length <= MAX_REQUEST_CHARS) ??
      userMessages[userMessages.length - 1];

    let historyMessages = (options?.history ?? [])
      .slice(-4)
      .filter((t) => Boolean(t.content?.trim()))
      .map((t) => ({
        role: t.role,
        content: t.content.slice(0, 350),
      }));
    // Forget the oldest exchange first rather than have the whole request refused.
    const sizeOf = () =>
      systemPrompt.length + userMessage.length + historyMessages.reduce((sum, m) => sum + m.content.length, 0);
    while (historyMessages.length > 0 && sizeOf() > MAX_REQUEST_CHARS) {
      historyMessages = historyMessages.slice(1);
    }

    try {
      const raw = await this.ask(
        [
          { role: 'system', content: systemPrompt },
          ...historyMessages,
          {
            role: 'user',
            content: userMessage,
          },
        ],
        true,
        900,
      );

      const p = JSON.parse(raw) as {
        pastoralFraming?: string;
        /** Not asked for, but the model sometimes puts the second half of its reply here. */
        reflection?: unknown;
        reflectionQuestions?: unknown;
        prayer?: string;
        steps?: unknown;
        passage?: unknown;
      };

      const choice = Number(p.passage);
      const noneFits = canChoose && choice === 0 && p.passage !== null && Boolean(p.pastoralFraming);
      const passage =
        (canChoose ? candidates[choice - 1] : undefined) ??
        selectedPassage ?? (await this.fallback.generateGuidance(concern, tone)).passage;

      const parsedSteps: AgentStepItem[] | undefined = Array.isArray(p.steps)
        ? await Promise.all(p.steps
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
            .map(async (step) => ({ ...step, prompt: await this.checked(step.prompt, passage, concern) })))
        : undefined;

      const written = [p.pastoralFraming, p.reflection].filter((t) => typeof t === 'string' && t.trim()).join('\n\n');
      let framing = await this.checked(written, passage, concern);
      // If checking left only a line or two, the study written for this passage finishes the thought.
      if (framing && !noneFits && intent === 'guidance' && framing.split(/\s+/).length < THIN_REPLY_WORDS) {
        const study = getPassageNotes(passage, tone)?.reflection;
        if (study) framing = `${framing}\n\n${study}`;
      }

      return {
        id: crypto.randomUUID(),
        concern,
        themes,
        passage,
        pastoralFraming:
          framing ||
          (await this.fallback.generateGuidance(concern, tone, passage)).pastoralFraming,
        reflectionQuestions: Array.isArray(p.reflectionQuestions)
          ? p.reflectionQuestions.filter((q): q is string => typeof q === 'string').map(plainPunctuation)
          : [],
        prayer: (await this.checked(p.prayer, passage, concern)) || undefined,
        steps: parsedSteps && parsedSteps.length > 0 ? parsedSteps : undefined,
        intent,
        ...(noneFits ? { hidePassage: true } : {}),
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
