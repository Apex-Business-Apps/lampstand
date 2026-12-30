import fs from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CONCERN_TOPICS, matchConcernTopic } from '@/lib/agent/concernTopics';
import { findPassageByReference, searchPassages } from '@/lib/agent/passageIndex';
import { plainPunctuation, verifyQuotations } from '@/lib/agent/quotations';
import { detectAgentIntent, extractScriptureReference } from '@/lib/runtime/agentIntents';
import { TurnPipeline } from '@/lib/runtime/agentRuntime';
import { LocalAIAdapter, LocalRetrievalAdapter, setAIAdapter, setRetrievalAdapter } from '@/lib/adapters';
import { GroqAIAdapter } from '@/lib/groq';

const DASHES = /[\u2012-\u2015]/;
const openLocalScripture = (url: string) => new Response(fs.readFileSync(`public${url}`, 'utf8'));

beforeEach(() => {
  localStorage.clear();
  setAIAdapter(new LocalAIAdapter());
  setRetrievalAdapter(new LocalRetrievalAdapter());
  vi.stubGlobal('fetch', vi.fn(async (url: string) => openLocalScripture(url)));
});
afterEach(() => vi.unstubAllGlobals());

describe('reading what someone actually said', () => {
  it.each([
    ['I lost my job 5 months ago'],
    ['My daughter is 14 and won\'t talk to me'],
    ['I am 3 months sober'],
    ['we have been married to numbers 2 years'],
  ])('does not mistake "%s" for a Bible reference', (input) => {
    expect(extractScriptureReference(input)).toBeUndefined();
  });

  it.each([
    ['psalm 23', 'Psalm 23'],
    ['john 3:16', 'John 3:16'],
    ['explain Romans 8:28', 'Romans 8:28'],
    ['job 38', 'Job 38'],
    ['what does Mark 9:24 mean', 'Mark 9:24'],
  ])('still opens "%s"', (input, reference) => {
    expect(extractScriptureReference(input)?.toLowerCase()).toBe(reference.toLowerCase());
  });

  it.each([
    ['hello', 'greeting'],
    ['thank you so much', 'thanks'],
    ['who are you?', 'about'],
    ['tell me more', 'follow_up'],
    ['give me another verse', 'follow_up'],
    ['Who was Ruth?', 'bible_question'],
    ['why do I feel so alone?', 'guidance'],
    ['can you pray for my mom', 'prayer'],
  ])('reads "%s" as %s', (input, intent) => {
    expect(detectAgentIntent(input).intent).toBe(intent);
  });
});

describe('concern topics', () => {
  it('ties every topic to passages that exist, in the house voice', () => {
    for (const topic of CONCERN_TOPICS) {
      for (const reference of topic.references) {
        expect(findPassageByReference(reference), `${topic.id}: ${reference}`).not.toBeNull();
      }
      expect(`${topic.opening} ${topic.questions.join(' ')}`).not.toMatch(DASHES);
    }
  });

  it.each([
    ['My daughter is 14 and won\'t talk to me', 'estranged-child'],
    ['my boss humiliated me in front of everyone', 'overlooked'],
    ['I am caring for my mother with dementia', 'caregiving'],
    ['I am tired of praying and hearing nothing', 'silence'],
    ['my mind keeps racing at night', 'sleepless'],
  ])('hears "%s"', (input, id) => {
    expect(matchConcernTopic(input)?.id).toBe(id);
  });

  it('offers nothing when nothing is relevant', () => {
    expect(matchConcernTopic('my mind is made up')).toBeNull();
    for (const query of ['what is the capital of France', 'fix my javascript code', 'pizza']) {
      expect(searchPassages(query, 3).some((r) => r.isRelevant), query).toBe(false);
    }
    expect(searchPassages('light in darkness', 1)[0].passage.reference).toMatch(/^John 1:/);
  });
});

describe('answering on the device', () => {
  const ask = (input: string, options = {}) => new TurnPipeline().runGuidanceTurn(input, 'balanced', options);

  it('answers different concerns differently', async () => {
    const concerns = [
      'I lost my job 5 months ago', 'my dad died last week', 'I am 3 months sober', 'I got engaged today!',
      'I can\'t sleep', 'my church hurt me', 'I am jealous of my friend', 'I feel far from God',
    ];
    const replies = await Promise.all(concerns.map((c) => ask(c)));
    expect(new Set(replies.map((r) => r.pastoralFraming.slice(0, 80))).size).toBe(concerns.length);
    for (const reply of replies) expect(reply.pastoralFraming).toContain(reply.passage.reference);
  });

  it('shows no verse card under plain conversation', async () => {
    for (const input of ['hi', 'thank you', 'who are you?']) expect((await ask(input)).hidePassage).toBe(true);
  });

  it('goes deeper into the same passage, then moves on when asked', async () => {
    const first = await ask('my dad died last week');
    const history = [{ role: 'assistant' as const, content: first.pastoralFraming, passageRef: first.passage.reference }];
    const deeper = await ask('tell me more', { previousResult: first, history });
    expect(deeper.passage.reference).toBe(first.passage.reference);
    expect(deeper.pastoralFraming).not.toBe(first.pastoralFraming);
    const another = await ask('give me another verse', { previousResult: first, history });
    expect(another.passage.reference).not.toBe(first.passage.reference);
  });

  it('says so when a question is beyond what the device holds', async () => {
    const reply = await ask('What is the difference between the Old and New Testament?');
    expect(reply.pastoralFraming).toContain('I cannot answer that well right now');
  });

  it('opens any verse from the full text instead of recalling it', async () => {
    const reply = await ask('Obadiah 1:15');
    expect(reply.passage.reference).toBe('Obadiah 1:15');
    expect(reply.passage.translation).toBe('WEB');
  });
});

describe('answers from the cloud', () => {
  const cloudSays = (content: object) => {
    const bodies: Array<{ messages: Array<{ content: string }> }> = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string, init?: RequestInit) => {
      if (url.startsWith('/scripture/')) return openLocalScripture(url);
      bodies.push(JSON.parse(String(init?.body)));
      return new Response(JSON.stringify({ content: JSON.stringify(content) }));
    }));
    setAIAdapter(new GroqAIAdapter());
    return bodies;
  };

  it('prints the passage the model chose by number, from the library', async () => {
    cloudSays({ passage: 2, pastoralFraming: 'A true word about the loss.' });
    const reply = await new TurnPipeline().runGuidanceTurn('my dad died last week', 'balanced');
    expect(reply.source).toBe('cloud');
    expect(findPassageByReference(reply.passage.reference)?.text).toBe(reply.passage.text);
  });

  it('keeps a reply the model split across two keys', async () => {
    cloudSays({ passage: 1, pastoralFraming: 'First half.', reflection: 'Second half, about the loss.' });
    const reply = await new TurnPipeline().runGuidanceTurn('my dad died last week', 'balanced');
    expect(reply.pastoralFraming).toContain('Second half');
  });

  it('shows no card and says where the answer came from when no passage fits', async () => {
    cloudSays({ passage: 0, pastoralFraming: 'The canons differ because of their history.' });
    const reply = await new TurnPipeline().runGuidanceTurn('Why do Catholics and Protestants have different Bibles?', 'balanced');
    expect(reply.hidePassage).toBe(true);
    expect(reply.pastoralFraming).toContain('did not come from a passage in the library here');
  });

  it('stays inside the 8000 character limit of the edge function with a long history', async () => {
    const bodies = cloudSays({ pastoralFraming: 'x' });
    const history = Array.from({ length: 8 }, (_, i) => ({
      role: i % 2 ? ('assistant' as const) : ('user' as const),
      content: 'word '.repeat(200),
    }));
    await new TurnPipeline().runGuidanceTurn(`I am lonely ${'and tired '.repeat(45)}`, 'balanced', { history });
    expect(bodies.length).toBeGreaterThan(0);
    for (const body of bodies) {
      expect(body.messages.reduce((sum, m) => sum + m.content.length, 0)).toBeLessThanOrEqual(8000);
    }
  });
});

describe('quotations are checked before anyone reads them', () => {
  it('replaces a misremembered verse with the true words', async () => {
    const fixed = await verifyQuotations('Psalm 23:1 says "The Lord is my shepherd and I lack nothing at all." Rest there.');
    expect(fixed).toContain('"The LORD is my shepherd; I shall lack nothing."');
    expect(fixed).toContain('Rest there.');
  });

  it('does not accept a true verse under the wrong reference', async () => {
    const fixed = await verifyQuotations('John 11:35 says "The LORD is my shepherd; I shall lack nothing." Stay there.');
    expect(fixed).toBe('John 11:35 says "Jesus wept." Stay there.');
  });

  it('checks a recitation that has no quotation marks', async () => {
    const fixed = await verifyQuotations('Psalm 23:1 says The LORD is my shepherd and I will never want for anything. Rest there.');
    expect(fixed).toBe('Psalm 23:1 says "The LORD is my shepherd; I shall lack nothing." Rest there.');
    const paraphrase = 'Psalm 34:18 says that the Lord is near to the brokenhearted. Psalm 34:18 reminds us that he is near.';
    expect(await verifyQuotations(paraphrase)).toBe(paraphrase);
  });

  it('accepts either of two references named in one sentence', async () => {
    const text = 'Read John 11:35 beside Psalm 23:1, "The LORD is my shepherd; I shall lack nothing."';
    expect(await verifyQuotations(text)).toBe(text);
  });

  it('removes words put in the mouth of God', async () => {
    expect(await verifyQuotations('God says, "I will make your business great this year." Wait on him.')).toBe('Wait on him.');
  });

  it('leaves true quotations, the person\'s own words, and ordinary speech alone', async () => {
    const passage = findPassageByReference('John 13:34-35');
    const text = 'He says, "that you love one another." You wrote "I never want to go back there again."';
    expect(await verifyQuotations(text, { passage, input: 'I never want to go back there again' })).toBe(text);
  });

  it('removes the dashes the model leans on', () => {
    expect(plainPunctuation('one Spirit\u2014just as Psalm 23:1\u20134 says to a 14\u2011year\u2011old')).toBe(
      'one Spirit, just as Psalm 23:1-4 says to a 14-year-old',
    );
  });
});
