import type {
  IRetrievalAdapter, IAIAdapter, RetrievalRequest, RetrievalResult,
  ScripturePassage, ToneStyle, Sermon, GuidanceResult,
} from '@/types';
import { SEED_PASSAGES, SEED_GUIDANCE_MAP } from '@/data/seed';
import { buildGroundedSermon } from '@/data/sermonLibrary';
import { getKnowledge, updateKnowledge } from './storage';
import { checkInputSafety } from './safety';
import { GraphRAGAdapter, setGraphRAGFallback } from './retrieval/graphRAGAdapter';
import { normalizeBookReference } from './runtime/agentIntents';
import { openPassage } from './scripture';
import { matchConcernTopic } from './agent/concernTopics';
import {
  LIBRARY_PASSAGES,
  findPassageByReference,
  getPassageNotes,
  searchPassages,
} from './agent/passageIndex';

// ─── Synonym expansion map (v2 classification) ──────────────────────────────
const THEME_SYNONYMS: Record<string, string[]> = {
  fear:         ['afraid', 'scared', 'fear', 'worry', 'anxious', 'anxiety', 'panic', 'terrified',
                  'dread', 'nervous', 'frightened', 'apprehensive', 'uneasy', 'tense', 'stressed'],
  grief:        ['loss', 'grief', 'died', 'death', 'mourning', 'miss', 'gone', 'bereaved',
                  'heartbroken', 'broken', 'hurting', 'devastated', 'crushed', 'sorrow', 'sad'],
  loneliness:   ['alone', 'lonely', 'isolated', 'nobody', 'no one', 'disconnected', 'invisible',
                  'abandoned', 'left out', 'forgotten', 'unloved', 'friendless'],
  forgiveness:  ['forgive', 'forgiveness', 'guilt', 'sorry', 'regret', 'ashamed', 'shame',
                  'blame', 'resentment', 'bitter', 'hurt', 'wronged', 'mistake', 'failed'],
  purpose:      ['purpose', 'meaning', 'direction', 'feel lost', 'confused', 'pointless',
                  'empty', 'aimless', 'drift', 'calling', 'vocation', 'path', 'future'],
  gratitude:    ['thankful', 'grateful', 'blessed', 'gratitude', 'appreciate', 'thankfulness',
                  'abundance', 'gift', 'joy', 'content', 'fortunate'],
  temptation:   ['tempt', 'struggle', 'weak', 'failing', 'addiction', 'habit', 'compulsion',
                  'urge', 'craving', 'relapse', 'sin', 'vice', 'overcome'],
  conflict:     ['fight', 'argument', 'conflict', 'disagree', 'angry', 'anger',
                  'dispute', 'tension', 'hostile', 'hurt', 'betrayed', 'trust broken'],
  peace:        ['peace', 'calm', 'rest', 'still', 'quiet', 'serene', 'settle', 'breathe',
                  'pause', 'overwhelm', 'chaos', 'noise'],
  uncertainty:  ['uncertain', 'unsure', 'doubt', "don't know", 'confused', 'unclear', 'unknown',
                  'indecisive', 'what if', 'limbo', 'crossroads'],
  anxiety:      ['anxiety', 'anxious', 'overwhelmed', 'racing thoughts', 'spiral', 'nervous breakdown', 'cant sleep'],
  burnout:      ['burnout', 'burned out', 'exhausted', 'running on empty', 'worn out', 'drained', 'fatigue', 'weary'],
  guilt:        ['guilt', 'guilty', 'condemned', 'self-hatred', 'remorse', 'cant forgive myself', 'screwed up'],
  betrayal:     ['betrayed', 'betrayal', 'stabbed in the back', 'unfaithful', 'lied to', 'deceived', 'abandoned by'],
  waiting:      ['waiting', 'wait', 'delay', 'delayed', 'stuck waiting', 'how long', 'patient', 'patience', 'season of waiting'],
  strength:     ['strength', 'strong', 'exhausting', 'running dry', 'courage', 'endurance', 'persevere', 'keep going'],
  crisis:       ['hurt myself', 'kill myself', 'end it', 'suicide', 'want to die', 'no reason to live',
                  'give up', 'hopeless', 'not worth it', "can't go on", 'harm myself'],
};

// Negation window check - "not afraid" should not match 'fear'
const NEGATION_RE = /\b(not|never|no longer|didn't|don't|won't|wasn't|isn't|aren't)\b.{0,20}$/i;

function findWord(text: string, keyword: string): number {
  return text.search(new RegExp(`\\b${keyword}(?:s|es|d|ed|ing|ly|ness)?\\b`));
}

function classifyConcernV2(input: string): string[] {
  const lower = input.toLowerCase();
  const found: string[] = [];

  for (const [theme, keywords] of Object.entries(THEME_SYNONYMS)) {
    for (const kw of keywords) {
      // Whole words only, so "since" is not "sin" and "mission" is not "miss".
      // Crisis phrases stay as loose as possible: missing one costs more than a false match.
      const idx = theme === 'crisis' ? lower.indexOf(kw) : findWord(lower, kw);
      if (idx === -1) continue;
      const prefix = lower.slice(Math.max(0, idx - 30), idx);
      if (NEGATION_RE.test(prefix)) continue;
      found.push(theme);
      break;
    }
  }

  return found.length > 0 ? [...new Set(found)] : ['peace'];
}

// ─── Reflection templates: tone × variant (5 per tone, rotated) ──────────────
// Expanded from 3→5 variants per tone = 15 total (up from 9).
const REFLECTION_BANK: Record<ToneStyle, string[]> = {
  gentle: [
    `Take a slow breath and let these words settle over you - there's no rush here. This passage isn't asking you to perform or produce. It's simply offering you something: a quiet reminder that you're held.\n\nWhat would it feel like today, even for one moment, to trust that? Not to figure it all out - just to rest in it.`,
    `Sometimes scripture meets us before we're ready for it. And that's exactly the point. These words aren't waiting for you to have your life together before they apply.\n\nWhatever you're carrying today - let this passage be a small lamp, not a floodlight. One gentle step of light is enough.`,
    `There's a tenderness in this passage that deserves your full attention, even just for a moment. It doesn't demand. It doesn't scold. It simply invites.\n\nYou don't have to respond perfectly to an invitation. You just have to show up.`,
    `Some days the most faithful thing we can do is simply to receive. Not to strive, not to understand fully, not to fix anything - just to open our hands and let this word land where it will.\n\nYou are not required to be okay. You are only invited to be here.`,
    `This passage has been a companion to people in moments exactly like yours - uncertain, heavy, searching. It has not grown thin with time. Let it be with you now, not as theology to master, but as a hand extended toward you.`,
  ],
  balanced: [
    `This passage opens something worth sitting with - not as theology to master, but as a living word for today. Scripture has a way of speaking directly to what we didn't even know we were carrying.\n\nWhat resonates? And what does it gently challenge in you? Both are worth noticing.`,
    `There's a tension in this kind of passage - between what we know intellectually and what we feel in the lived moment. That tension isn't a failure of faith; it's often where the deepest formation happens.\n\nLet it do its work. You don't have to resolve it today.`,
    `The invitation here is both simple and demanding: to pay attention. To let a word, a phrase, a promise land somewhere real in your life right now.\n\nWhat would it look like to actually receive this - not just read it?`,
    `Faith rarely feels like certainty. More often, it looks like choosing to act on what we believe is true even when we can't fully feel it. This passage speaks to that gap between knowing and feeling.\n\nWhere is that gap in your life right now?`,
    `Scripture doesn't require that we agree with it before it can work in us. Sometimes we bring our questions, our doubts, even our resistance - and find that the word is larger than all of them.\n\nBring whatever you're carrying to this text. Let it be the container for your honesty.`,
  ],
  traditional: [
    `The Church has meditated on these words across centuries, and they have not grown thin. Each generation finds in them a freshness - because they speak to what is most permanent in the human condition.\n\nBring your whole self to this text: your questions, your struggles, your longing. That is what lectio divina has always invited.`,
    `In the tradition of the saints, scripture was never merely read - it was prayed. We enter these words not to extract information, but to be encountered by the Living God who speaks through them.\n\nLet the passage turn you, as a page is turned. Let it reveal something.`,
    `Holy Scripture carries the weight of God's fidelity across time. When we read it faithfully, we are joining a great cloud of witnesses who have found these same words to be a lamp and a light.\n\nReceive this passage with the reverence it deserves - and the expectancy that it has something particular for you today.`,
    `The Fathers of the Church understood that sacred reading is a form of prayer. We do not master the text; the text, under the action of the Spirit, begins to master us - shaping our desires, correcting our vision, enlarging our hope.\n\nSit with these words. Let them do their slow work.`,
    `Every word of scripture was written within a community of faith, and it is best received within one. Even in your private reading, you are not alone - the whole communion of saints has prayed these words before you.\n\nYou are held by more than you know.`,
  ],
};

// ─── Concern-specific anchor lines ───────────────────────────────────────────
// Injected at the end of reflections when a specific concern is known.
// Bridges the gap between generic reflection templates and the user's actual situation.
function buildConcernAnchor(concern: string, themes: string[], passage: ScripturePassage): string {
  const primaryTheme = themes[0];
  const concernSnippet = concern.length > 60
    ? concern.slice(0, 57).trim() + '…'
    : concern;

  const themeAnchors: Partial<Record<string, string>> = {
    fear:        `What you're describing - "${concernSnippet}" - is exactly the kind of weight this passage was written to meet.`,
    grief:       `In the midst of what you're carrying - "${concernSnippet}" - this passage stands close, not with answers, but with presence.`,
    loneliness:  `"${concernSnippet}" - these words are heard. This passage says you are accompanied, even when it doesn't feel that way.`,
    forgiveness: `The struggle you've named - "${concernSnippet}" - is one scripture speaks to honestly and without condemnation.`,
    purpose:     `The searching you're doing - "${concernSnippet}" - is not wasted. This passage holds a promise about the path ahead.`,
    peace:       `"${concernSnippet}" - this passage offers a stillness that doesn't require circumstances to change first.`,
    temptation:  `The struggle you're facing - "${concernSnippet}" - is one this passage speaks to with compassion, not judgment.`,
    conflict:    `What you're navigating - "${concernSnippet}" - is genuinely hard. This passage offers a foundation to stand on.`,
    uncertainty: `"${concernSnippet}" - uncertainty is not the absence of faith. This passage holds space for exactly where you are.`,
    gratitude:   `Even amid complexity, "${concernSnippet}" - this passage invites a perspective that holds both the hard and the good.`,
  };

  const anchor = themeAnchors[primaryTheme]
    ?? `*${passage.reference}* - this passage has been a companion to countless people across centuries. Let it be one for you today.`;

  return `\n\n${anchor}`;
}

// ─── Sermon content is now generated from a passage-specific research bank ─────

// ─── Crisis pathway: always fires for the crisis theme, never bypassed ─────────
type GuidanceDraft = Omit<GuidanceResult, 'id' | 'concern' | 'themes' | 'createdAt'>;

function buildCrisisGuidance(): GuidanceDraft {
  return {
    passage: SEED_PASSAGES[8], // Psalm 34:18
    pastoralFraming: `What you're carrying right now sounds incredibly heavy. I want you to know: you don't have to carry it alone, and you don't have to carry it right now.\n\nThere are people trained to walk through this with you. Please reach out to a crisis line (988 in the US/Canada) or someone you trust.\n\nI'm here for scripture and reflection, but your safety matters more than anything else. Here is a passage that has brought comfort to many in the darkest moments:`,
    reflectionQuestions: [
      'Is there one person you can reach out to right now?',
      'What would it mean to let someone carry this with you?',
    ],
    prayer: `God, you are close to the brokenhearted. Be close to this person right now. Amen.`,
  };
}

// ─── Local Retrieval Adapter: curated topics first, then BM25 over the library ─
export class LocalRetrievalAdapter implements IRetrievalAdapter {
  async search(req: RetrievalRequest): Promise<RetrievalResult> {
    const topK = req.topK || 3;
    const topic = matchConcernTopic(req.query);
    const curated = (topic?.references ?? [])
      .map(findPassageByReference)
      .filter((p): p is ScripturePassage => Boolean(p));

    const ranked = searchPassages(req.query, topK + curated.length).filter((r) => r.isRelevant);
    const passages = [...curated];
    for (const { passage } of ranked) {
      if (!passages.some((p) => p.reference === passage.reference)) passages.push(passage);
    }

    return {
      passages: passages.slice(0, Math.max(topK, curated.length)),
      confidence: curated.length > 0 ? 0.95 : Math.min(0.9, (ranked[0]?.score ?? 0) / 20),
      source: curated.length > 0 ? 'local-curated-topic' : 'local-bm25',
    };
  }

  async getByReference(ref: string): Promise<ScripturePassage | null> {
    const rawNormalised = ref.trim().toLowerCase();
    const canonicalNormalised = normalizeBookReference(ref).trim().toLowerCase();
    const candidates = [rawNormalised, canonicalNormalised];

    for (const target of candidates) {
      const exact = LIBRARY_PASSAGES.find((p) => p.reference.toLowerCase() === target);
      if (exact) return exact;
    }

    // Support chapter-only or verse-prefix queries like "Psalm 23" -> "Psalm 23:1-4"
    for (const target of candidates) {
      const starts = LIBRARY_PASSAGES.find((p) => {
        const pRef = p.reference.toLowerCase();
        return pRef.startsWith(`${target}:`) || pRef.startsWith(`${target}-`) || pRef.startsWith(`${target} `);
      });
      if (starts) return starts;
    }

    // Anything else is opened from the full text rather than guessed at.
    return openPassage(normalizeBookReference(ref));
  }
}

// ─── Local AI Adapter ─────────────────────────────────────────────────────────
export class LocalAIAdapter implements IAIAdapter {

  // generateReflection now receives the user's concern for personalized anchoring.
  // Falls back gracefully when concern is absent (e.g., DailyLight flow).
  async generateReflection(
    passage: ScripturePassage,
    tone: ToneStyle,
    concern?: string,
  ): Promise<string> {
    const knowledge = getKnowledge();
    const bank = REFLECTION_BANK[tone];
    const variant = knowledge.interactionCount % bank.length;
    const base = bank[variant];

    let anchor: string;
    if (concern && concern.trim().length > 0) {
      // Classify concern to build a specific, contextual anchor
      const themes = classifyConcernV2(concern);
      anchor = buildConcernAnchor(concern, themes, passage);
    } else {
      // Generic anchor for non-guided contexts
      anchor = `\n\n*${passage.reference}* - ${
        knowledge.preferredReflectionLength === 'short'
          ? 'Let these words land where they will.'
          : 'This passage has been a companion to countless people across centuries. Let it be one for you today.'
      }`;
    }

    updateKnowledge({ interactionCount: knowledge.interactionCount + 1 });
    return base + anchor;
  }

  async generateSermon(passage: ScripturePassage, tone: ToneStyle): Promise<Sermon> {
    return buildGroundedSermon(passage, tone);
  }

  async generateGuidance(
    concern: string,
    tone: ToneStyle,
    selectedPassage?: ScripturePassage | null,
  ): Promise<GuidanceResult> {
    const themes = await this.classifyConcern(concern);
    const knowledge = getKnowledge();

    // Update frequent topics for behavioral personalization
    const updated = [...new Set([...knowledge.frequentTopics, ...themes])].slice(-10);
    updateKnowledge({ frequentTopics: updated });

    const envelope = {
      id: crypto.randomUUID(),
      concern,
      source: 'local' as const,
      createdAt: new Date().toISOString(),
    };

    if (themes.includes('crisis')) {
      return { ...buildCrisisGuidance(), ...envelope, themes };
    }

    const topic = matchConcernTopic(concern);
    const base = SEED_GUIDANCE_MAP[themes[0]] ?? SEED_GUIDANCE_MAP['peace'];
    const passage =
      (selectedPassage?.reference ? selectedPassage : null) ??
      (topic ? findPassageByReference(topic.references[0]) : null) ??
      base.passage;
    const notes = getPassageNotes(passage, tone);

    const paragraphs = [
      topic?.opening ?? `Of everything in the library here, ${passage.reference} stands closest to what you wrote.`,
      notes?.reflection || (await this.generateReflection(passage, tone, concern)),
    ];

    return {
      ...envelope,
      themes: topic ? [topic.theme] : [notes?.theme ?? themes[0]],
      passage,
      pastoralFraming: paragraphs.join('\n\n'),
      reflectionQuestions: topic?.questions ?? [
        `Which words in ${passage.reference} speak to this, and which ones do you want to argue with?`,
      ],
      prayer: notes?.prayer ?? base.prayer,
    };
  }

  async classifyConcern(input: string): Promise<string[]> {
    return classifyConcernV2(input);
  }

  async validateSafety(input: string): Promise<{ safe: boolean; reason?: string }> {
    const result = checkInputSafety(input);
    if (!result.safe) {
      return { safe: false, reason: result.reason };
    }
    return { safe: true };
  }
}

// ─── Singleton instances ───────────────────────────────────────────────────────
// VITE_ENABLE_GRAPH_RAG=true opts in to GraphRAG (Hugging Face CDN + Worker).
// Default is LocalRetrievalAdapter (TF-IDF, works under any CSP).
const _localRetrievalInstance = new LocalRetrievalAdapter();
let retrievalAdapter: IRetrievalAdapter =
  import.meta.env.VITE_ENABLE_GRAPH_RAG === 'true'
    ? new GraphRAGAdapter()
    : _localRetrievalInstance;
let aiAdapter: IAIAdapter = new LocalAIAdapter();

// Wire up CSP fallback so GraphRAGAdapter can fall back without circular import.
setGraphRAGFallback(_localRetrievalInstance);

export function getRetrievalAdapter(): IRetrievalAdapter { return retrievalAdapter; }
export function getAIAdapter(): IAIAdapter { return aiAdapter; }
export function setRetrievalAdapter(a: IRetrievalAdapter) { retrievalAdapter = a; }
export function setAIAdapter(a: IAIAdapter) { aiAdapter = a; }

// ─── Local guided prayer builder (zero network, tone-adapted) ────────────────
export function buildLocalPrayer(
  input: string,
  passage: ScripturePassage,
  tone: ToneStyle,
): { framing: string; prayer: string } {
  const cleanedTopic = input
    .replace(/^\s*((can|could|will|would)\s+you\s+|please\s+)*/i, '')
    .replace(/^\s*(help\s+me\s+(to\s+)?pray|pray(\s+(with|for)\s+me)?|write\s+(me\s+)?a\s+prayer|give\s+me\s+a\s+prayer|say\s+a\s+prayer|lead\s+me\s+in\s+prayer|a\s+prayer\s+for|i\s+need\s+(a\s+)?prayers?)\b/i, '')
    .replace(/^\s*(for|about|over|through|in|right\s+now)\b/i, '')
    .replace(/[.?!]+$/, '')
    .trim();

  const focusClause = cleanedTopic.length >= 3 ? cleanedTopic.slice(0, 80) : 'what I am carrying today';

  const framingByTone: Record<ToneStyle, string> = {
    gentle: `You do not need polished words to pray. Settle into ${passage.reference} and offer this quietly, at your own pace.`,
    balanced: `Prayer begins with honesty before God. Hold ${passage.reference} before you and bring ${focusClause} into the open.`,
    traditional: `In the tradition of praying Scripture, let ${passage.reference} shape your plea as you place ${focusClause} before the Lord.`,
  };

  const prayerByTone: Record<ToneStyle, string> = {
    gentle: `Lord, I bring ${focusClause} into your gentle care. Hold me steady in the truth of ${passage.reference}. Quiet the noise inside me, give me breath for this hour, and remind me that I am not left alone. Amen.`,
    balanced: `God of steadfast mercy, I place ${focusClause} before you without pretense. Anchor my thoughts in ${passage.reference}. Give me clarity for the next faithful step, courage where I feel small, and peace that holds firm beyond what I control. Amen.`,
    traditional: `Almighty and merciful Father, hear my prayer concerning ${focusClause}. By the word spoken in ${passage.reference}, steady my soul, forgive what weighs upon my conscience, and grant me grace to remain faithful in hope until your light breaks through. Amen.`,
  };

  return {
    framing: framingByTone[tone] ?? framingByTone.balanced,
    prayer: prayerByTone[tone] ?? prayerByTone.balanced,
  };
}

// ─── Exported utilities (for testing) ────────────────────────────────────────
export { classifyConcernV2 };
