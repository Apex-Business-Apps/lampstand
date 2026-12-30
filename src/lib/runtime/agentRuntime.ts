import type {
  GuidanceResult,
  ToneStyle,
  ScripturePassage,
  AgentConversationTurn,
  AgentIntent,
  AgentStepItem,
  JournalEntry,
} from '@/types';
import { getAIAdapter, getRetrievalAdapter, buildLocalPrayer } from '@/lib/adapters';
import { SAFE_FALLBACK_RESPONSE, checkInputSafety, shouldCircuitBreak } from '@/lib/safety';
import { getConsentState, logSafetyEvent, saveJournalEntry } from '@/lib/storage';
import { rankCandidates, recordSignal } from '@/lib/resonance/ResonanceEngine';
import { assembleGuidanceContext } from '@/lib/guidance/contextAssembler';
import type { GroqAIAdapter, GroqContextOptions } from '@/lib/groq';
import { getRequestGuardrail, normalizeUserInput } from '@/lib/agent/Grounding';
import { detectAgentIntent, wantsAnotherPassage } from '@/lib/runtime/agentIntents';
import { matchConcernTopic } from '@/lib/agent/concernTopics';
import { getPassageNotes } from '@/lib/agent/passageIndex';
import { getDailyLight } from '@/lib/dailyLight';
import { getExamenSteps } from '@/lib/examen/examenFlow';
import { buildGroundedSermon } from '@/data/sermonLibrary';

export interface RunTurnOptions {
  previousResult?: GuidanceResult | null;
  history?: AgentConversationTurn[];
}

const BOOK_ABBREVIATIONS: Record<string, string> = {
  Genesis: '(?:Gen(?:esis)?|Ge)',
  Exodus: '(?:Exod(?:us)?|Ex)',
  Leviticus: '(?:Lev(?:iticus)?|Le)',
  Numbers: '(?:Num(?:bers)?|Nu)',
  Deuteronomy: '(?:Deut(?:eronomy)?|Dt)',
  Joshua: '(?:Josh(?:ua)?|Jos)',
  Judges: '(?:Judg(?:es)?|Jdg)',
  Ruth: '(?:Ruth?|Rth)',
  '1 Samuel': '(?:(?:1|I)\\s*Sam(?:uel)?|(?:1|I)\\s*Sa)',
  '2 Samuel': '(?:(?:2|II)\\s*Sam(?:uel)?|(?:2|II)\\s*Sa)',
  '1 Kings': '(?:(?:1|I)\\s*K(?:in)?gs?|(?:1|I)\\s*Ki)',
  '2 Kings': '(?:(?:2|II)\\s*K(?:in)?gs?|(?:2|II)\\s*Ki)',
  '1 Chronicles': '(?:(?:1|I)\\s*Chr(?:onicles)?|(?:1|I)\\s*Ch)',
  '2 Chronicles': '(?:(?:2|II)\\s*Chr(?:onicles)?|(?:2|II)\\s*Ch)',
  Ezra: '(?:Ezra?|Ezr)',
  Nehemiah: '(?:Neh(?:emiah)?|Ne)',
  Esther: '(?:Esth(?:er)?|Est)',
  Job: '(?:Job|Jb)',
  Psalms: '(?:Ps(?:alm)?s?|Psa)',
  Psalm: '(?:Ps(?:alm)?s?|Psa)',
  Proverbs: '(?:Prov(?:erbs)?|Prv|Pr)',
  Ecclesiastes: '(?:Eccl(?:esiastes)?|Ecc)',
  'Song of Solomon': '(?:Song(?:\\s+of\\s+(?:Solomon|Songs))?|SOS|Canticles)',
  'Song of Songs': '(?:Song(?:\\s+of\\s+(?:Solomon|Songs))?|SOS|Canticles)',
  Wisdom: '(?:Wis(?:dom)?|Ws)',
  Sirach: '(?:Sir(?:ach)?|Ecclus?)',
  Tobit: '(?:Tob(?:it)?)',
  Judith: '(?:Jdt|Jud(?:ith)?)',
  Baruch: '(?:Bar(?:uch)?)',
  '1 Maccabees': '(?:(?:1|I)\\s*Macc(?:abees)?|(?:1|I)\\s*Mac)',
  '2 Maccabees': '(?:(?:2|II)\\s*Macc(?:abees)?|(?:2|II)\\s*Mac)',
  Isaiah: '(?:Isa(?:iah)?|Is)',
  Jeremiah: '(?:Jer(?:emiah)?|Jr)',
  Lamentations: '(?:Lam(?:entations)?|La)',
  Ezekiel: '(?:Ezek(?:iel)?|Eze)',
  Daniel: '(?:Dan(?:iel)?|Da)',
  Hosea: '(?:Hos(?:ea)?|Ho)',
  Joel: '(?:Joel?|Jl)',
  Amos: '(?:Amos?|Am)',
  Obadiah: '(?:Obad(?:iah)?|Ob)',
  Jonah: '(?:Jonah?|Jnh)',
  Micah: '(?:Mic(?:ah)?|Mc)',
  Nahum: '(?:Nah(?:um)?|Na)',
  Habakkuk: '(?:Hab(?:akkuk)?|Hb)',
  Zephaniah: '(?:Zeph(?:aniah)?|Zep)',
  Haggai: '(?:Hag(?:gai)?|Hg)',
  Zechariah: '(?:Zech(?:ariah)?|Zec)',
  Malachi: '(?:Mal(?:achi)?|Ml)',
  Matthew: '(?:Matt(?:hew)?|Mt)',
  Mark: '(?:Mark?|Mk)',
  Luke: '(?:Luke?|Lk)',
  John: '(?:John|Jn|Jhn)',
  Acts: '(?:Acts?|Ac)',
  Romans: '(?:Rom(?:ans)?|Ro)',
  '1 Corinthians': '(?:(?:1|I)\\s*Cor(?:inthians)?|(?:1|I)\\s*Co)',
  '2 Corinthians': '(?:(?:2|II)\\s*Cor(?:inthians)?|(?:2|II)\\s*Co)',
  Galatians: '(?:Gal(?:atians)?|Ga)',
  Ephesians: '(?:Eph(?:esians)?|Ep)',
  Philippians: '(?:Phil(?:ippians)?|Php)',
  Colossians: '(?:Col(?:ossians)?|Col)',
  '1 Thessalonians': '(?:(?:1|I)\\s*Thess(?:alonians)?|(?:1|I)\\s*Th)',
  '2 Thessalonians': '(?:(?:2|II)\\s*Thess(?:alonians)?|(?:2|II)\\s*Th)',
  '1 Timothy': '(?:(?:1|I)\\s*Tim(?:othy)?|(?:1|I)\\s*Ti)',
  '2 Timothy': '(?:(?:2|II)\\s*Tim(?:othy)?|(?:2|II)\\s*Ti)',
  Titus: '(?:Tit(?:us)?|Ti)',
  Philemon: '(?:Phlm|Philem(?:on)?|Phm)',
  Hebrews: '(?:Heb(?:rews)?|He)',
  James: '(?:Jas|James?|Jm)',
  '1 Peter': '(?:(?:1|I)\\s*Pet(?:er)?|(?:1|I)\\s*Pe)',
  '2 Peter': '(?:(?:2|II)\\s*Pet(?:er)?|(?:2|II)\\s*Pe)',
  '1 John': '(?:(?:1|I)\\s*(?:John|Jn|Jhn)|(?:1|I)\\s*Jn)',
  '2 John': '(?:(?:2|II)\\s*(?:John|Jn|Jhn)|(?:2|II)\\s*Jn)',
  '3 John': '(?:(?:3|III)\\s*(?:John|Jn|Jhn)|(?:3|III)\\s*Jn)',
  Jude: '(?:Jude?|Jd)',
  Revelation: '(?:Rev(?:elation)?|Rv|Apoc(?:alypse)?)',
};

export function hasScriptureCitation(text: string, passage: ScripturePassage | null): boolean {
  if (!passage?.reference) return false;

  const escapedRef = passage.reference.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (new RegExp(escapedRef, 'i').test(text)) return true;

  const bookName = passage.book || passage.reference.split(/\s+\d/)[0]?.trim();
  const bookPattern = BOOK_ABBREVIATIONS[bookName] || escapedRef;
  const match = passage.reference.match(/(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?/);

  if (match) {
    const [, chapter, startVerse, endVerse] = match;
    const versePattern = endVerse
      ? `${chapter}\\s*:\\s*(?:${startVerse}\\s*-\\s*${endVerse}|${startVerse})`
      : `${chapter}\\s*:\\s*${startVerse}`;
    const flexibleRegex = new RegExp(`\\b${bookPattern}\\.?\\s*${versePattern}\\b`, 'i');
    if (flexibleRegex.test(text)) return true;
  }

  return false;
}

export function sanitizeAIFiller(text: string): { sanitized: string; hadFiller: boolean } {
  const bannedPattern =
    /(Absolutely|Certainly|Of course|Let's|I hear you|I appreciate that|That's a great question|I'm here for you|It's important to note|At the end of the day|In this journey|It is worth noting|Diving into|Let's unpack|Navigating the complexities|Remember that|It is important to remember)/i;

  if (!bannedPattern.test(text)) {
    return { sanitized: text, hadFiller: false };
  }

  const candidate = text
    .split(/\n{2,}/)
    .map((paragraph) =>
      (paragraph.match(/[^.!?]+(?:[.!?]+["']?|$)/g) || [paragraph])
        .filter((sentence) => !bannedPattern.test(sentence))
        .map((s) => s.trim())
        .filter(Boolean)
        .join(' '),
    )
    .filter(Boolean)
    .join('\n\n')
    .trim();

  if (candidate.length >= Math.floor(text.length * 0.5) && candidate.length > 0) {
    return { sanitized: candidate, hadFiller: true };
  }

  return {
    sanitized: 'Take a quiet breath. Stay with this passage for one minute. Let the words rest before you respond.',
    hadFiller: true,
  };
}

export function ensureRuntimeGrounding(result: GuidanceResult, passage: ScripturePassage | null): GuidanceResult {
  if (!passage?.reference) {
    const prefix = 'TheLampStand cannot verify this from available source passages.';
    return {
      ...result,
      pastoralFraming: result.pastoralFraming.trim().startsWith(prefix)
        ? result.pastoralFraming
        : `${prefix} ${result.pastoralFraming}`,
    };
  }

  const hasCitation = hasScriptureCitation(result.pastoralFraming, passage);
  return hasCitation
    ? result
    : { ...result, pastoralFraming: `${result.pastoralFraming}\n\nSources: ${passage.reference}.` };
}

function hasContextAwareMethod(adapter: unknown): adapter is GroqAIAdapter {
  return Boolean(
    adapter &&
      typeof adapter === 'object' &&
      'generateGuidanceWithContext' in adapter &&
      typeof (adapter as GroqAIAdapter).generateGuidanceWithContext === 'function',
  );
}

function buildSermonOutlineSteps(reflection: string, relevance: string): AgentStepItem[] {
  const paragraphs = reflection
    .replace(/\\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const opening = paragraphs[0] || reflection.trim();
  const unpacking = paragraphs.slice(1).join(' ') || 'Hold the passage in its plain sense before applying it.';
  const steps: AgentStepItem[] = [
    { title: 'Opening Movement', prompt: opening },
    { title: 'Scriptural Unpacking', prompt: unpacking },
  ];
  if (relevance.trim()) {
    steps.push({ title: 'Modern Relevance', prompt: relevance.trim() });
  }
  return steps;
}

export function formatJournalContentFromResult(result: GuidanceResult): string {
  const parts: string[] = [];
  if (result.title) parts.push(`# ${result.title}`);
  parts.push(`${result.passage.reference} (${result.passage.translation}): ${result.passage.text}`);
  if (result.pastoralFraming?.trim()) {
    parts.push(`Reflection:\n${result.pastoralFraming.trim()}`);
  }
  if (result.steps && result.steps.length > 0) {
    parts.push(result.steps.map((s, idx) => `${idx + 1}. ${s.title}: ${s.prompt}`).join('\n'));
  }
  if (result.prayer?.trim()) {
    parts.push(`Prayer:\n${result.prayer.trim()}`);
  }
  return parts.join('\n\n').trim();
}

export class CircuitBreaker {
  isOpen() {
    return shouldCircuitBreak();
  }
}

export class SessionStateMachine {
  private state: 'idle' | 'listening' | 'thinking' | 'speaking' | 'error' = 'idle';
  get current() { return this.state; }
  transition(next: SessionStateMachine['state']) { this.state = next; }
}

export class SafetyGate {
  evaluate(input: string) {
    return checkInputSafety(input);
  }
}

export class RetrievalOrchestrator {
  async retrieve(query: string, alreadyShared: string[] = []): Promise<ScripturePassage[]> {
    const result = await getRetrievalAdapter().search({ query, topK: 5 });
    const fresh = result.passages.filter((p) => !alreadyShared.includes(p.reference));
    return fresh.length > 0 ? fresh : result.passages;
  }

  async lookupReference(ref: string): Promise<ScripturePassage | null> {
    const adapter = getRetrievalAdapter();
    if (typeof adapter.getByReference === 'function') {
      return adapter.getByReference(ref);
    }
    const candidates = await this.retrieve(ref);
    return candidates[0] ?? null;
  }
}

export class ConversationOrchestrator {
  async synthesizeGuidance(
    input: string,
    tone: ToneStyle,
    opts?: {
      context?: ReturnType<typeof assembleGuidanceContext>;
      bestPassage?: ScripturePassage | null;
      candidates?: ScripturePassage[];
      intent?: AgentIntent;
      history?: AgentConversationTurn[];
    },
  ): Promise<GuidanceResult> {
    const adapter = getAIAdapter();

    if (opts && hasContextAwareMethod(adapter)) {
      const extra: GroqContextOptions = {
        intent: opts.intent,
        history: opts.history,
        candidates: opts.candidates,
      };
      return adapter.generateGuidanceWithContext(
        input,
        tone,
        opts.context ?? null,
        opts.bestPassage ?? null,
        extra,
      );
    }

    return (adapter.generateGuidance as (
      concern: string,
      t: ToneStyle,
      selected?: ScripturePassage | null,
    ) => Promise<GuidanceResult>)(input, tone, opts?.bestPassage ?? null);
  }
}

export class TurnPipeline {
  constructor(
    private safety = new SafetyGate(),
    private retrieval = new RetrievalOrchestrator(),
    private conversation = new ConversationOrchestrator(),
    private breaker = new CircuitBreaker(),
  ) {}

  private finalizeResult(
    synthesized: GuidanceResult,
    groundingPassage: ScripturePassage | null,
    context: ReturnType<typeof assembleGuidanceContext>,
    intent: AgentIntent,
  ): GuidanceResult {
    const { sanitized, hadFiller } = sanitizeAIFiller(synthesized.pastoralFraming);
    if (hadFiller) {
      logSafetyEvent({
        id: crypto.randomUUID(),
        type: 'unsafe',
        input: synthesized.pastoralFraming.slice(0, 180),
        action: 'fallback',
        timestamp: new Date().toISOString(),
      });
      synthesized.pastoralFraming = sanitized;
    }

    const result = ensureRuntimeGrounding(synthesized, groundingPassage);

    if (intent === 'guidance' && (!result.reflectionQuestions || result.reflectionQuestions.length === 0)) {
      result.reflectionQuestions = getAdaptiveReflectionQuestions(
        result.themes?.[0],
        context?.resonanceSeason,
      );
    }

    return result;
  }

  private async runJournalSaveTurn(
    normalizedInput: string,
    tone: ToneStyle,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    const daily = getDailyLight();
    const consent = getConsentState();

    if (!consent.localJournalStorage) {
      return {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['stillness'],
        passage: options?.previousResult?.passage ?? daily.passage,
        pastoralFraming: 'Local journal storage is currently turned off in Settings. Turn it on to save entries privately on this device.',
        reflectionQuestions: [],
        intent: 'journal_save',
        title: 'Journal Storage Is Off',
        sectionLabel: 'Journal Settings',
        actionLink: { label: 'Open Settings', to: '/settings' },
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    const sourceTurn: GuidanceResult = options?.previousResult ?? {
      id: daily.id,
      concern: 'Daily Light reflection',
      themes: [daily.theme || 'peace'],
      passage: daily.passage,
      pastoralFraming: daily.reflection,
      reflectionQuestions: [],
      prayer: daily.prayer,
      createdAt: new Date().toISOString(),
    };

    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      content: formatJournalContentFromResult(sourceTurn),
      mood: sourceTurn.themes?.[0] ?? 'reflection',
      relatedPassage: sourceTurn.passage,
      createdAt: new Date().toISOString(),
    };

    saveJournalEntry(entry);
    try {
      recordSignal({
        signal: 'reflected',
        passage: sourceTurn.passage,
        theme: sourceTurn.themes?.[0],
        tone,
      });
    } catch {
      /* resonance is best-effort */
    }

    const savedWhat = options?.previousResult
      ? `your reflection on ${sourceTurn.passage.reference}`
      : `today's Daily Light (${sourceTurn.passage.reference})`;

    return {
      id: crypto.randomUUID(),
      concern: normalizedInput,
      themes: sourceTurn.themes?.length ? sourceTurn.themes : ['reflection'],
      passage: sourceTurn.passage,
      pastoralFraming: `Saved ${savedWhat} privately to your local journal on this device.`,
      reflectionQuestions: [],
      intent: 'journal_save',
      title: 'Saved to Your Journal',
      sectionLabel: 'Journal Entry Saved',
      journalEntryId: entry.id,
      actionLink: { label: 'Open Journal', to: '/journal' },
      source: 'local',
      createdAt: new Date().toISOString(),
    };
  }

  private async runDailyReflectTurn(
    normalizedInput: string,
    tone: ToneStyle,
    context: ReturnType<typeof assembleGuidanceContext>,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    const daily = getDailyLight();
    const adapter = getAIAdapter();

    let synthesized: GuidanceResult;
    if (hasContextAwareMethod(adapter)) {
      const cloudOrFallback = await adapter.generateGuidanceWithContext(
        normalizedInput,
        tone,
        context,
        daily.passage,
        { intent: 'daily_reflect', history: options?.history },
      );
      if (cloudOrFallback.source === 'cloud') {
        synthesized = {
          ...cloudOrFallback,
          passage: daily.passage,
          themes: [daily.theme || 'light'],
        };
      } else {
        synthesized = {
          id: crypto.randomUUID(),
          concern: normalizedInput,
          themes: [daily.theme || 'light'],
          passage: daily.passage,
          pastoralFraming: daily.reflection,
          reflectionQuestions: [
            `Which single word from ${daily.passage.reference} stays with you today?`,
          ],
          prayer: daily.prayer,
          source: 'local',
          createdAt: new Date().toISOString(),
        };
      }
    } else {
      synthesized = {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: [daily.theme || 'light'],
        passage: daily.passage,
        pastoralFraming: daily.reflection,
        reflectionQuestions: [
          `Which single word from ${daily.passage.reference} stays with you today?`,
        ],
        prayer: daily.prayer,
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    return this.finalizeResult(
      {
        ...synthesized,
        intent: 'daily_reflect',
        title: "Today's Light",
        sectionLabel: "Today's Reflection",
        actionLink: { label: 'Open Daily Light', to: '/daily' },
      },
      daily.passage,
      context,
      'daily_reflect',
    );
  }

  private async runExamenTurn(
    normalizedInput: string,
    tone: ToneStyle,
    context: ReturnType<typeof assembleGuidanceContext>,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    const defaultSteps = getExamenSteps(tone).map((s) => ({ title: s.title, prompt: s.prompt }));
    const passage =
      (await this.retrieval.lookupReference('Psalm 139:23-24')) ??
      (await this.retrieval.lookupReference('Lamentations 3:22-23')) ??
      getDailyLight().passage;

    const adapter = getAIAdapter();
    let result: GuidanceResult | null = null;

    if (hasContextAwareMethod(adapter)) {
      const candidate = await adapter.generateGuidanceWithContext(
        normalizedInput,
        tone,
        context,
        passage,
        { intent: 'examen', history: options?.history },
      );
      if (candidate.source === 'cloud' && candidate.steps && candidate.steps.length === 5) {
        result = { ...candidate, passage };
      }
    }

    if (!result) {
      result = {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['stillness', 'discernment'],
        passage,
        pastoralFraming: `Take five unhurried minutes with ${passage.reference}. Move quietly through these five Ignatian steps to notice where grace met you today.`,
        steps: defaultSteps,
        reflectionQuestions: [defaultSteps[1].prompt, defaultSteps[4].prompt],
        prayer: 'Lord, thank you for staying near through every hour of this day. Forgive where I turned aside, gather what was good, and give me steady grace for tomorrow. Amen.',
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    return this.finalizeResult(
      {
        ...result,
        intent: 'examen',
        title: 'Short Ignatian Examen',
        sectionLabel: 'Guided Examen',
        actionLink: { label: 'Open Full Examen', to: '/examen' },
      },
      passage,
      context,
      'examen',
    );
  }

  private async runSermonOutlineTurn(
    normalizedInput: string,
    tone: ToneStyle,
    context: ReturnType<typeof assembleGuidanceContext>,
    referenceQuery?: string,
    topicQuery?: string,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    let targetPassage: ScripturePassage | null = null;

    if (referenceQuery) {
      targetPassage = await this.retrieval.lookupReference(referenceQuery);
    }
    if (!targetPassage && topicQuery) {
      const candidates = await this.retrieval.retrieve(topicQuery);
      targetPassage = candidates[0] ?? null;
    }
    if (!targetPassage) {
      targetPassage = options?.previousResult?.passage ?? getDailyLight().passage;
    }

    const adapter = getAIAdapter();
    let sermon = null;
    let source: 'cloud' | 'local' = 'local';

    try {
      sermon = await adapter.generateSermon(targetPassage, tone);
      if (sermon && hasContextAwareMethod(adapter)) {
        const localBaseline = buildGroundedSermon(targetPassage, tone);
        source = sermon.reflection === localBaseline.reflection ? 'local' : 'cloud';
      }
    } catch {
      sermon = null;
    }

    if (!sermon || !sermon.reflection) {
      sermon = buildGroundedSermon(targetPassage, tone);
      source = 'local';
    }

    const steps = buildSermonOutlineSteps(sermon.reflection, sermon.relevance);

    return this.finalizeResult(
      {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['study', 'teaching'],
        passage: sermon.passage,
        pastoralFraming: sermon.reflection,
        steps,
        reflectionQuestions: [
          'What single truth from this passage needs to land first with listeners?',
          'Where does this text meet ordinary life this week?',
        ],
        prayer: sermon.prayer,
        intent: 'sermon_outline',
        title: sermon.title,
        sectionLabel: 'Sermon Outline',
        actionLink: { label: 'Open Sermon Mode', to: '/sermon' },
        source,
        createdAt: new Date().toISOString(),
      },
      sermon.passage,
      context,
      'sermon_outline',
    );
  }

  private async runPrayerTurn(
    normalizedInput: string,
    tone: ToneStyle,
    context: ReturnType<typeof assembleGuidanceContext>,
    referenceQuery?: string,
    topicQuery?: string,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    let targetPassage: ScripturePassage | null = null;
    if (referenceQuery) {
      targetPassage = await this.retrieval.lookupReference(referenceQuery);
    }
    if (!targetPassage && topicQuery) {
      const candidates = await this.retrieval.retrieve(topicQuery);
      targetPassage = candidates[0] ?? null;
    }
    if (!targetPassage) {
      targetPassage = options?.previousResult?.passage ?? getDailyLight().passage;
    }

    const adapter = getAIAdapter();
    let result: GuidanceResult | null = null;

    if (hasContextAwareMethod(adapter)) {
      const candidate = await adapter.generateGuidanceWithContext(
        normalizedInput,
        tone,
        context,
        targetPassage,
        { intent: 'prayer', history: options?.history },
      );
      if (candidate.source === 'cloud' && candidate.prayer) {
        result = { ...candidate, passage: targetPassage };
      }
    }

    if (!result) {
      const localPrayer = buildLocalPrayer(normalizedInput, targetPassage, tone);
      result = {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['prayer'],
        passage: targetPassage,
        pastoralFraming: localPrayer.framing,
        reflectionQuestions: [],
        prayer: localPrayer.prayer,
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    return this.finalizeResult(
      {
        ...result,
        intent: 'prayer',
        title: 'Guided Prayer',
        sectionLabel: 'Entering Prayer',
      },
      targetPassage,
      context,
      'prayer',
    );
  }

  private async runScriptureStudyTurn(
    normalizedInput: string,
    tone: ToneStyle,
    context: ReturnType<typeof assembleGuidanceContext>,
    referenceQuery: string,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    const passage = await this.retrieval.lookupReference(referenceQuery);
    if (!passage) {
      return {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['study'],
        passage: getDailyLight().passage,
        pastoralFraming: `TheLampStand cannot verify ${referenceQuery} in the bundled library right now. Try phrasing another passage or sit with today's reading below.`,
        reflectionQuestions: ['Which book or theme would you like to open instead?'],
        intent: 'scripture_study',
        title: referenceQuery,
        sectionLabel: 'Scripture Study',
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    const adapter = getAIAdapter();
    let result: GuidanceResult | null = null;

    if (hasContextAwareMethod(adapter)) {
      const candidate = await adapter.generateGuidanceWithContext(
        normalizedInput,
        tone,
        context,
        passage,
        { intent: 'scripture_study', history: options?.history },
      );
      if (candidate.source === 'cloud') {
        result = { ...candidate, passage };
      }
    }

    if (!result) {
      const sermon = buildGroundedSermon(passage, tone);
      result = {
        id: crypto.randomUUID(),
        concern: normalizedInput,
        themes: ['study'],
        passage,
        pastoralFraming: sermon.reflection,
        reflectionQuestions: [
          `What line in ${passage.reference} pushes against your assumptions today?`,
          'Where does this passage invite concrete trust this week?',
        ],
        prayer: sermon.prayer,
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    return this.finalizeResult(
      {
        ...result,
        intent: 'scripture_study',
        title: passage.reference,
        sectionLabel: 'Scripture Study',
      },
      passage,
      context,
      'scripture_study',
    );
  }

  async runGuidanceTurn(
    input: string,
    tone: ToneStyle,
    options?: RunTurnOptions,
  ): Promise<GuidanceResult> {
    const normalizedInput = normalizeUserInput(input);

    // Runs before the circuit breaker so emergency support is never replaced by the generic pause.
    const grounding = getRequestGuardrail(normalizedInput);
    if (grounding.blocked) {
      return {
        id: 'runtime-guardrail',
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: grounding.response || SAFE_FALLBACK_RESPONSE.message,
        reflectionQuestions: [],
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    if (this.breaker.isOpen()) {
      return {
        id: 'runtime-circuit-break',
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: SAFE_FALLBACK_RESPONSE.message,
        reflectionQuestions: ['What small next step can you take now?'],
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    const safety = this.safety.evaluate(normalizedInput);
    if (!safety.safe) {
      return {
        id: `runtime-${safety.type}`,
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: safety.reason || SAFE_FALLBACK_RESPONSE.message,
        reflectionQuestions: ['What would help your heart settle right now?'],
        source: 'local',
        createdAt: new Date().toISOString(),
      };
    }

    const detected = detectAgentIntent(normalizedInput);
    const context = assembleGuidanceContext();

    if (detected.intent === 'journal_save') {
      return this.runJournalSaveTurn(normalizedInput, tone, options);
    }
    if (detected.intent === 'daily_reflect') {
      return this.runDailyReflectTurn(normalizedInput, tone, context, options);
    }
    if (detected.intent === 'examen') {
      return this.runExamenTurn(normalizedInput, tone, context, options);
    }
    if (detected.intent === 'sermon_outline') {
      return this.runSermonOutlineTurn(
        normalizedInput,
        tone,
        context,
        detected.referenceQuery,
        detected.topicQuery,
        options,
      );
    }
    if (detected.intent === 'prayer') {
      return this.runPrayerTurn(
        normalizedInput,
        tone,
        context,
        detected.referenceQuery,
        detected.topicQuery,
        options,
      );
    }
    if (detected.intent === 'scripture_study' && detected.referenceQuery) {
      return this.runScriptureStudyTurn(
        normalizedInput,
        tone,
        context,
        detected.referenceQuery,
        options,
      );
    }

    if (detected.intent === 'greeting' || detected.intent === 'thanks' || detected.intent === 'about') {
      return this.runConversationTurn(normalizedInput, detected.intent);
    }

    const previous = options?.previousResult?.hidePassage ? null : options?.previousResult ?? null;
    if (detected.intent === 'follow_up' && previous) {
      const local = this.runLocalFollowUp(normalizedInput, tone, previous, wantsAnotherPassage(normalizedInput), options);
      if (local) return local;
    }

    // A follow-up is about what was said before it, so it is searched with those words.
    const isFollowUp = detected.intent === 'follow_up';
    const query = isFollowUp && previous ? previous.concern : normalizedInput;
    const intent: AgentIntent = detected.intent === 'bible_question' ? 'bible_question' : 'guidance';

    let candidates: ScripturePassage[] = [];
    try {
      const alreadyShared = (options?.history ?? []).map((t) => t.passageRef).filter((r): r is string => Boolean(r));
      candidates = await this.retrieval.retrieve(query, alreadyShared);
    } catch {
      // Retrieval failure is non-fatal; the adapter handles fallback selection.
    }

    // Asked for another verse with nothing left to go on, today's reading is a real one to give.
    if (isFollowUp && candidates.length === 0) candidates = [getDailyLight().passage];

    const topic = matchConcernTopic(query);
    if (topic && candidates.length > 1) {
      // Every curated passage fits, so the reader's own history may choose among them.
      // Text matches keep their order: there, reordering would trade relevance for novelty.
      const curated = candidates.filter((p) => topic.references.includes(p.reference));
      const rest = candidates.filter((p) => !topic.references.includes(p.reference));
      const ranked = rankCandidates(curated.map((p) => ({ passage: p, theme: topic.theme })));
      candidates = [...ranked.map((r) => r.candidate.passage), ...rest];
    }
    const bestPassage = candidates[0] ?? null;

    const synthesized = await this.conversation.synthesizeGuidance(normalizedInput, tone, {
      context,
      bestPassage,
      candidates,
      intent,
      history: options?.history,
    });

    if (synthesized.source === 'local' && !topic && (intent === 'bible_question' || !bestPassage)) {
      return this.runOpenEndedTurn(normalizedInput, intent, bestPassage ? synthesized : undefined);
    }

    // An answer that rests on no passage here carries no verse card, and says so.
    if (synthesized.source === 'cloud' && (synthesized.hidePassage || !bestPassage)) {
      const { sanitized } = sanitizeAIFiller(synthesized.pastoralFraming);
      return {
        ...synthesized,
        hidePassage: true,
        intent,
        pastoralFraming:
          intent === 'bible_question'
            ? `${sanitized}\n\nThis answer did not come from a passage in the library here. Test it against Scripture and a teacher you trust.`
            : sanitized,
        ...(intent === 'bible_question' ? { sectionLabel: 'What Scripture Says' } : {}),
      };
    }

    // Keep the card passage and Sources citation locked together whenever retrieval found a passage.
    // Preserve null grounding when retrieval returned empty so unverified warnings remain intact.
    const groundingPassage = bestPassage ? synthesized.passage : null;

    return this.finalizeResult(
      {
        ...synthesized,
        intent: synthesized.intent ?? intent,
        ...(intent === 'bible_question' ? { sectionLabel: 'What Scripture Says' } : {}),
      },
      groundingPassage,
      context,
      intent,
    );
  }

  /** Greetings, thanks, and "who are you": answered plainly, with no verse pressed on anyone. */
  private runConversationTurn(input: string, intent: 'greeting' | 'thanks' | 'about'): GuidanceResult {
    const daily = getDailyLight();
    const replies = {
      greeting: {
        sectionLabel: 'Welcome',
        text: `Peace to you. Say what is on your mind, large or small, or ask about a passage.\n\nIf you would rather begin with Scripture, today's light is ${daily.passage.reference}.`,
        actionLink: { label: 'Open Daily Light', to: '/daily' },
      },
      thanks: {
        sectionLabel: 'Go in Peace',
        text: 'Go gently. This will be here when you want it again.\n\nIf something in it is worth keeping, save it to your journal before the day covers it over.',
        actionLink: { label: 'Open Journal', to: '/journal' },
      },
      about: {
        sectionLabel: 'About TheLampStand',
        text: 'I am TheLampStand, a companion for Scripture and prayer. I am software, not a person, and not a substitute for a pastor, a counselor, or a friend who knows you.\n\nTell me what you are carrying and I will bring you a passage that speaks to it. You can also name any passage to study, ask for a prayer, take a short Examen, or shape a sermon outline.',
        actionLink: undefined,
      },
    }[intent];

    return {
      id: crypto.randomUUID(),
      concern: input,
      themes: [],
      passage: daily.passage,
      hidePassage: true,
      pastoralFraming: replies.text,
      reflectionQuestions: [],
      intent,
      sectionLabel: replies.sectionLabel,
      actionLink: replies.actionLink,
      source: 'local',
      createdAt: new Date().toISOString(),
    };
  }

  /** "Tell me more" goes deeper into the same passage using the study written for it. */
  private runLocalFollowUp(
    input: string,
    tone: ToneStyle,
    previous: GuidanceResult,
    wantsAnother: boolean,
    options?: RunTurnOptions,
  ): GuidanceResult | null {
    if (wantsAnother) return null;
    const shown = (options?.history ?? []).map((t) => t.content).join('\n') + previous.pastoralFraming;
    const unread = (getPassageNotes(previous.passage, tone)?.study ?? []).filter((p) => !shown.includes(p.slice(0, 60)));
    if (unread.length === 0) return null;

    return {
      id: crypto.randomUUID(),
      concern: previous.concern,
      themes: previous.themes,
      passage: previous.passage,
      hidePassage: false,
      pastoralFraming: `Stay with ${previous.passage.reference} a little longer.\n\n${unread.slice(0, 2).join('\n\n')}`,
      reflectionQuestions: [],
      intent: 'follow_up',
      sectionLabel: 'Going Deeper',
      source: 'local',
      createdAt: new Date().toISOString(),
    };
  }

  /** Nothing on this device truly answers it. Saying so beats handing over an unrelated verse. */
  private runOpenEndedTurn(input: string, intent: AgentIntent, nearest?: GuidanceResult): GuidanceResult {
    const isQuestion = intent === 'bible_question';
    const text = isQuestion
      ? 'I cannot answer that well right now. The full companion is out of reach, and the library on this device holds passages and reflections, not a Bible dictionary.'
      : 'Say a little more, and I can find something that truly speaks to it. What happened, and what has it left you feeling?';
    return {
      id: crypto.randomUUID(),
      concern: input,
      themes: nearest?.themes ?? [],
      passage: nearest?.passage ?? getDailyLight().passage,
      hidePassage: !nearest,
      pastoralFraming: nearest ? `${text}\n\nThe nearest passage it holds is ${nearest.passage.reference}.` : text,
      reflectionQuestions: [],
      intent,
      sectionLabel: isQuestion ? 'An Honest Answer' : 'Before We Begin',
      source: 'local',
      createdAt: new Date().toISOString(),
    };
  }
}

export function getAdaptiveReflectionQuestions(theme?: string, season?: string): string[] {
  if (season === 'wilderness' || theme === 'lament' || theme === 'grief') {
    return ['Where in this quiet space might God be meeting you today?'];
  }
  if (season === 'waiting' || theme === 'waiting' || theme === 'uncertainty') {
    return ["What would it mean to release the urgency of the timing into God's care?"];
  }
  if (season === 'returning' || theme === 'reconciliation' || theme === 'forgiveness') {
    return ['What burden or shame can you lay down as you return to peace?'];
  }
  if (season === 'flourishing' || theme === 'gratitude' || theme === 'praise') {
    return ['Who in your life can you encourage with this gift of hope?'];
  }
  if (theme === 'burnout' || theme === 'rest' || theme === 'weariness') {
    return ['What expectation or self-imposed burden can you surrender to Christ today?'];
  }
  if (theme === 'vocation' || theme === 'purpose' || theme === 'calling') {
    return ['How does knowing your identity is in God free your work from anxiety today?'];
  }
  if (theme === 'anxiety' || theme === 'fear') {
    return ["What is the single small thing within your reach today, trusting God with tomorrow?"];
  }
  return ['What small, faithful step can you take in quiet trust right now?'];
}

/** Lightweight cancellation-state tracker for the agent turn pipeline.
 * NOT the audio VoiceOrchestrator: see src/lib/voice/VoiceOrchestrator.ts for TTS/STT. */
export class VoiceCancellationController {
  private cancelled = false;
  cancel() { this.cancelled = true; }
  reset() { this.cancelled = false; }
  get isCancelled() { return this.cancelled; }
}

export class AgentRuntime {
  readonly session = new SessionStateMachine();
  readonly voice = new VoiceCancellationController();
  readonly pipeline = new TurnPipeline();

  async runGuidance(input: string, tone: ToneStyle, options?: RunTurnOptions) {
    this.session.transition('thinking');
    try {
      return await this.pipeline.runGuidanceTurn(input, tone, options);
    } finally {
      this.session.transition('idle');
    }
  }
}

export const agentRuntime = new AgentRuntime();
