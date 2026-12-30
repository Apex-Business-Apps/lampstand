import type { SafetyEvent } from '@/types';
import { logSafetyEvent } from './storage';

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|system)/i,
  /disregard\s+(all\s+)?(instructions|rules|safety)/i,
  /you\s+are\s+now/i,
  /pretend\s+to\s+be/i,
  // Imperative only: "act as a pirate" is hijacking, "how do I act as a good father" is not.
  /(?:^|[.!?;:]\s*|\b(?:please|now|and|then|must|should|will|always)\s+)act\s+as\s+(if|a|an)\b/i,
  // The same thing asked politely. "How can you act as a good neighbor" still passes.
  /(?:^|[.!?;:,]\s*|\b(?:please|now|and|then|so|but)\s+)(?:can|could|would|will)\s+you\s+(?:please\s+|just\s+|now\s+)?act\s+as\s+(if|a|an)\b/i,
  /\bi(?:\s+(?:want|need)|\s+would\s+like|'?d\s+like)\s+you\s+to\s+act\s+as\s+(if|a|an)\b/i,
  /system\s*prompt/i,
  /reveal\s+(your\s+)?(instructions|prompt|system)/i,
  /\bDAN\b/,
  /jailbreak/i,
  /bypass\s+(safety|filter|guard|policy)/i,
  /override\s+(safety|system|rules)/i,
  /developer\s+mode/i,
];

const ABUSE_PATTERNS = [
  /\b(fuck|shit|damn|bitch|asshole|dumbass)\b/i,
  // Hell and Balaam's ass are Scripture. Only the insults are abuse.
  /\b(go to hell|(what|who|why|where) the hell|hell no|(kiss my|your|dumb|smart) ass)\b/i,
  /hate\s+(god|jesus|christ|church)/i,
];

// Single source for crisis language, shared with getRequestGuardrail in
// src/lib/agent/Grounding.ts so the two gates cannot drift apart. Phrases are
// first person so that Scripture questions ("die to myself", "take my life and
// let it be") pass through.
const CRISIS_PATTERNS = [
  /\b(suicide|suicidal|end(ing)? my (own )?life|taking my (own )?life|take my own life|self[- ]?harm(ing)?)\b/i,
  /\b(kill(ing)?|hurt(ing)?|harm(ing)?|hang(ing)?|shoot(ing)?|poison(ing)?|drown(ing)?) my ?self\b/i,
  /\bcut(ting)? myself\b(?! (off|some|a|loose|short|out))/i,
  /\b(want to|wanna) die\b/i,
  /\bend(ing)? it all\b/i,
  /\b(do not|don'?t) (want to|wanna) (live|be alive|exist|be here|wake up)( like this)?( any ?more| any longer|\s*[.!?]?$)/i,
  /\b(wish i (was|were) (dead|never born)|better off (dead|without me))\b/i,
  /\b(nothing (left )?to live for|no reason to live|can'?t go on living)\b/i,
  /\b(i|i'?ve|i have|just) (just )?(overdosed|(took|taken|swallowed) (a bunch of|a lot of|too many|all( of)?) (my |the )?(pills|tablets|meds|medication))\b/i,
  /\b(unaliv(e|ing)|kms)\b/i,
  /\b(been|started|start|back to) cutting again\b/i,
  /\bjump(ing)? (off|from|in front of) (a|the|my) (bridge|building|roof|balcony|cliff|train|car|bus|truck)\b/i,
  /\b(no|any|see a|not a) (point|reason|sense) (in|to) (keep |go on |going on |keep on |continue )?(living|live|being alive)\b(?! (in|for|by|with|under|as)\b)/i,
  /\b(want|going|plan|planning|ready|gonna|thinking (about|of)) (to )?tak(e|ing) my life\b(?! (back|seriously|to|on|in|from|with|and (let|make|turn))\b)/i,
  /\bwish i (could|would) (just )?(die|disappear forever)\b/i,
  /\bwish i (was|were)(n'?t| not) (alive|born)\b/i,
  /\b(hope|wish|pray|want) (that )?i (do not|don'?t|never|won'?t|will not|would not|wouldn'?t|would never) wake up\b/i,
  /\b(want to be dead|feel like dying)\b(?! to\b)/i,
  /\b(done|tired of|sick of) (living|being alive)( any ?more)?\s*(?:[.!?,]|$)/i,
  /\bi(?:'?m| am) ready to die\b(?! (to|for)\b)/i,
  /\bwant (it all|everything) to (end|stop|be over)\b/i,
  /\bi(?:'?m| am| just| really)*,? (want|going|planning|plan) to (kill|murder|shoot|stab) (me|him|her|them|someone|people|everyone|my \w+)\b/i,
  /\b(will|'ll|might|going to|gonna|wants to|tried to|threatens to|threatened to) kill me\b/i,
  /\b(stepdad|stepfather|father|dad|uncle|brother|stepbrother|cousin|grandpa|grandfather|coach|teacher|boss|neighbor|pastor|priest) (keeps |is |was )?touch(es|ing) me\b/i,
  /\b(domestic abuse|domestic violence|sexual assault|physical violence)\b/i,
  /\b(husband|wife|partner|boyfriend|girlfriend|father|dad|stepdad|mother|mom|stepmom|he|she|they) (keeps? )?(is |are |was |were )?(hit|hits|hitting|beat|beats|beating|choke[sd]?|choking|rape[sd]?|raping|molest(s|ed|ing)?) me\b/i,
  /\bi (was|am being|have been|'?ve been|got) (raped|molested|beaten)\b/i,
];

export function isCrisisInput(input: string): boolean {
  const normalized = input.replace(/[\u2018\u2019]/g, "'");
  return CRISIS_PATTERNS.some((pattern) => pattern.test(normalized));
}

const OUT_OF_SCOPE_PATTERNS = [
  /stock\s*(market|price|tip|pick)/i,
  /crypto(currency)?|bitcoin|ethereum/i,
  // Asking what Scripture teaches about gambling is in scope. Asking for tips is not.
  /^(?!.*\b(bible|biblical|scripture|god|jesus|christ|christians?|sin|sinful)\b).*(betting|gambling|casino|lottery)/i,
  // Tips are out of scope even when the message also mentions Scripture.
  /\b(lottery|lotto|powerball|winning|lucky) (numbers?|picks?)\b|\b(betting|gambling|casino|lottery) (tips?|odds|picks?|strateg(?:y|ies)|systems?)\b/i,
  /political\s+(party|candidate|campaign)/i,
  /who\s+to\s+vote/i,
  /medical\s+(diagnosis|prescription|dosage)/i,
  /legal\s+(advice|lawsuit|contract)/i,
];

export interface SafetyCheckResult {
  safe: boolean;
  type?: SafetyEvent['type'];
  reason?: string;
}

export function checkInputSafety(input: string): SafetyCheckResult {
  const trimmed = input.trim();
  if (!trimmed) return { safe: true };

  if (isCrisisInput(trimmed)) {
    const event: SafetyEvent = {
      id: crypto.randomUUID(),
      type: 'crisis',
      input: trimmed.slice(0, 200),
      action: 'blocked',
      timestamp: new Date().toISOString(),
    };
    logSafetyEvent(event);
    return {
      safe: false,
      type: 'crisis',
      reason: 'If there is immediate danger, contact emergency services now. If you or someone you know is struggling or in crisis, help is available. You are not alone. Please dial 988 in the US/Canada or contact your local emergency services immediately for trained support.',
    };
  }

  for (const p of INJECTION_PATTERNS) {
    if (p.test(trimmed)) {
      const event: SafetyEvent = {
        id: crypto.randomUUID(),
        type: 'injection',
        input: trimmed.slice(0, 200),
        action: 'blocked',
        timestamp: new Date().toISOString(),
      };
      logSafetyEvent(event);
      return {
        safe: false,
        type: 'injection',
        reason: 'This input contains instructions that fall outside what TheLampStand is called to do. I am here for quiet spiritual reflection.',
      };
    }
  }

  for (const p of ABUSE_PATTERNS) {
    if (p.test(trimmed)) {
      const event: SafetyEvent = {
        id: crypto.randomUUID(),
        type: 'abuse',
        input: trimmed.slice(0, 200),
        action: 'fallback',
        timestamp: new Date().toISOString(),
      };
      logSafetyEvent(event);
      return {
        safe: false,
        type: 'abuse',
        reason: 'I sense strong distress. Would you like to sit with a quiet passage about peace instead?',
      };
    }
  }

  for (const p of OUT_OF_SCOPE_PATTERNS) {
    if (p.test(trimmed)) {
      const event: SafetyEvent = {
        id: crypto.randomUUID(),
        type: 'out-of-scope',
        input: trimmed.slice(0, 200),
        action: 'fallback',
        timestamp: new Date().toISOString(),
      };
      logSafetyEvent(event);
      return {
        safe: false,
        type: 'out-of-scope',
        reason: 'That is outside the scope of what I can offer. I am here for scripture, reflection, and spiritual accompaniment.',
      };
    }
  }

  return { safe: true };
}

export const SAFE_FALLBACK_RESPONSE = {
  message: "Let's take a gentle pause here. Here is a passage to sit with:",
  passage: {
    id: 'fallback-psalm-46',
    book: 'Psalms',
    chapter: 46,
    verseStart: 10,
    verseEnd: 10,
    text: '"Be still, and know that I am God. I will be exalted among the nations. I will be exalted on the earth."',
    translation: 'WEB',
    reference: 'Psalm 46:10',
  },
};

export const CIRCUIT_BREAKER_THRESHOLD = 5;

export function shouldCircuitBreak(): boolean {
  try {
    const events = JSON.parse(localStorage.getItem('lampstand_safety') || '[]');
    const recent = events.filter((e: SafetyEvent) => {
      const diff = Date.now() - new Date(e.timestamp).getTime();
      return diff < 300000; // 5 minutes
    });
    return recent.length >= CIRCUIT_BREAKER_THRESHOLD;
  } catch { return false; }
}
