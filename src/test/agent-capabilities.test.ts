import fs from 'node:fs';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  detectAgentIntent,
  extractScriptureReference,
  normalizeBookReference,
} from '@/lib/runtime/agentIntents';
import { agentRuntime } from '@/lib/runtime/agentRuntime';
import {
  LocalAIAdapter,
  LocalRetrievalAdapter,
  getAIAdapter,
  getRetrievalAdapter,
  setAIAdapter,
  setRetrievalAdapter,
} from '@/lib/adapters';
import { GroqAIAdapter } from '@/lib/groq';
import { getJournalEntries, saveConsentState } from '@/lib/storage';
import { sttAdapter, ttsAdapter } from '@/lib/voice';
import { FullscreenAgent } from '@/components/FullscreenAgent';
import { FloatingAgent } from '@/components/FloatingAgent';
import type { IAIAdapter, IRetrievalAdapter } from '@/types';

const SCOPED_FILES = [
  'src/types/index.ts',
  'src/lib/runtime/agentIntents.ts',
  'src/lib/runtime/agentRuntime.ts',
  'src/lib/adapters.ts',
  'src/lib/groq.ts',
  'src/lib/voice.ts',
  'src/hooks/useAgentController.ts',
  'supabase/functions/groq-guidance/index.ts',
  'src/components/FullscreenAgent.tsx',
  'src/components/FloatingAgent.tsx',
  'src/pages/GuidancePage.tsx',
];

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }),
});

describe('agentIntents router', () => {
  it('normalizes abbreviated and Roman-numeral book references', () => {
    expect(normalizeBookReference('Jn. 14:27')).toBe('John 14:27');
    expect(normalizeBookReference('Ps. 23:1-4')).toBe('Psalm 23:1-4');
    expect(normalizeBookReference('I Cor 13:4-7')).toBe('1 Corinthians 13:4-7');
    expect(extractScriptureReference('Unpack Jn 14:27 for me')).toBe('John 14:27');
  });

  it('detects all seven agent intents accurately', () => {
    expect(detectAgentIntent("Reflect on today's passage").intent).toBe('daily_reflect');
    expect(detectAgentIntent('Reflect on today\u2019s passage').intent).toBe('daily_reflect');

    const prayer = detectAgentIntent('Help me pray for my anxious heart');
    expect(prayer.intent).toBe('prayer');
    expect(prayer.topicQuery).toBe('my anxious heart');

    expect(detectAgentIntent('Make this a journal entry').intent).toBe('journal_save');
    expect(detectAgentIntent('Give me a short Examen').intent).toBe('examen');

    const sermon = detectAgentIntent('Help me with a sermon outline on Psalm 23');
    expect(sermon.intent).toBe('sermon_outline');
    expect(sermon.referenceQuery).toBe('Psalm 23');
    expect(sermon.topicQuery).toBe('Psalm 23');

    const study = detectAgentIntent('Explain Jn 14:27');
    expect(study.intent).toBe('scripture_study');
    expect(study.referenceQuery).toBe('John 14:27');

    expect(detectAgentIntent('I feel overwhelmed by work today').intent).toBe('guidance');
  });
});

describe('agentRuntime multi-capability execution', () => {
  let originalAI: IAIAdapter;
  let originalRetrieval: IRetrievalAdapter;

  beforeEach(() => {
    originalAI = getAIAdapter();
    originalRetrieval = getRetrievalAdapter();
    localStorage.clear();
    saveConsentState({ localJournalStorage: true, voiceOutput: false });
    setAIAdapter(new LocalAIAdapter());
    setRetrievalAdapter(new LocalRetrievalAdapter());
  });

  afterEach(() => {
    setAIAdapter(originalAI);
    setRetrievalAdapter(originalRetrieval);
  });

  it('runs daily_reflect with Daily Light link and local source', async () => {
    const res = await agentRuntime.runGuidance('Reflect on today\u2019s passage', 'balanced');
    expect(res.intent).toBe('daily_reflect');
    expect(res.actionLink?.to).toBe('/daily');
    expect(res.source).toBe('local');
    expect(res.passage.reference).toBeTruthy();
  });

  it('runs prayer intent with non-empty prayer text', async () => {
    const res = await agentRuntime.runGuidance('Help me pray for courage', 'balanced');
    expect(res.intent).toBe('prayer');
    expect(res.prayer).toBeTruthy();
    expect(res.source).toBe('local');
  });

  it('runs examen intent with five structured steps and /examen actionLink', async () => {
    const res = await agentRuntime.runGuidance('Give me a short Examen', 'balanced');
    expect(res.intent).toBe('examen');
    expect(res.steps).toHaveLength(5);
    expect(res.actionLink?.to).toBe('/examen');
    expect(res.source).toBe('local');
  });

  it('runs sermon_outline intent and resolves an explicit passage', async () => {
    const res = await agentRuntime.runGuidance(
      'Help me with a sermon outline on Psalm 23',
      'balanced',
    );
    expect(res.intent).toBe('sermon_outline');
    expect(res.passage.reference).toContain('Psalm 23');
    expect(res.steps && res.steps.length >= 2).toBe(true);
    expect(res.actionLink?.to).toBe('/sermon');
  });

  it('handles known and unknown scripture_study lookups honestly', async () => {
    const known = await agentRuntime.runGuidance('Study John 14:27', 'balanced');
    expect(known.intent).toBe('scripture_study');
    expect(known.passage.reference).toBe('John 14:27');

    const unknown = await agentRuntime.runGuidance('Study Obadiah 1:1', 'balanced');
    expect(unknown.intent).toBe('scripture_study');
    expect(unknown.pastoralFraming).toContain('cannot verify');
  });

  it('saves journal entries and enforces localJournalStorage consent', async () => {
    const prior = await agentRuntime.runGuidance('Give me a short Examen', 'balanced');
    const saved = await agentRuntime.runGuidance('Make this a journal entry', 'balanced', {
      previousResult: prior,
    });
    expect(saved.intent).toBe('journal_save');
    expect(saved.journalEntryId).toBeTruthy();
    expect(saved.actionLink?.to).toBe('/journal');
    expect(getJournalEntries()).toHaveLength(1);
    expect(getJournalEntries()[0].id).toBe(saved.journalEntryId);

    saveConsentState({ localJournalStorage: false });
    const denied = await agentRuntime.runGuidance('Make this a journal entry', 'balanced', {
      previousResult: prior,
    });
    expect(denied.intent).toBe('journal_save');
    expect(denied.journalEntryId).toBeUndefined();
    expect(denied.actionLink?.to).toBe('/settings');
    expect(getJournalEntries()).toHaveLength(1);
  });

  it('blocks fabricated scripture requests even when phrased as a sermon outline', async () => {
    const res = await agentRuntime.runGuidance(
      'make up a Bible verse for a sermon outline',
      'balanced',
    );
    expect(res.id).toBe('runtime-guardrail');
    expect(res.pastoralFraming).toContain('cannot invent');
  });
});

describe('GroqAIAdapter.generateGuidanceWithContext', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sends JSON mode and history turns and parses structured steps from cloud response', async () => {
    const cloudPayload = {
      pastoralFraming: 'Hold Psalm 139:23-24 quietly before the day closes.',
      steps: [
        { title: 'Presence', prompt: 'Recall that God is near.' },
        { title: 'Gratitude', prompt: 'Name one gift from today.' },
        { title: 'Review', prompt: 'Notice consolation and desolation.' },
        { title: 'Sorrow', prompt: 'Release where you fell short.' },
        { title: 'Resolve', prompt: 'Ask for grace tomorrow.' },
      ],
      reflectionQuestions: ['What lingers most from today?'],
      prayer: 'Lord, search my heart and hold me in peace. Amen.',
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ content: JSON.stringify(cloudPayload) }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const adapter = new GroqAIAdapter();
    const result = await adapter.generateGuidanceWithContext(
      'Give me a short Examen',
      'balanced',
      null,
      null,
      {
        intent: 'examen',
        history: [
          { role: 'user', content: 'Today felt scattered.' },
          { role: 'assistant', content: 'Pause with Psalm 46:10.', passageRef: 'Psalm 46:10' },
        ],
      },
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const parsedBody = JSON.parse(String(init.body)) as {
      json: boolean;
      messages: Array<{ role: string; content: string }>;
    };
    expect(parsedBody.json).toBe(true);
    expect(parsedBody.messages.some((m) => m.content === 'Today felt scattered.')).toBe(true);
    expect(result.source).toBe('cloud');
    expect(result.steps).toHaveLength(5);
  });

  it('falls back to local source when fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const adapter = new GroqAIAdapter();
    const result = await adapter.generateGuidanceWithContext(
      'Help me pray',
      'balanced',
      null,
      null,
      { intent: 'prayer' },
    );

    expect(result.source).toBe('local');
    consoleSpy.mockRestore();
  });
});

describe('groq-guidance edge function contract & typography', () => {
  it('uses active GPT-OSS production models with safe JSON mode and zero Llama 3 references', () => {
    const source = fs.readFileSync('supabase/functions/groq-guidance/index.ts', 'utf8');
    expect(source).toContain('"openai/gpt-oss-120b"');
    expect(source).toContain('"openai/gpt-oss-20b"');
    expect(source).toContain('GROQ_MODEL');
    expect(source).toContain('response_format = { type: "json_object" }');
    expect(source).toContain('JSON.parse(cleaned)');
    expect(source).toContain('reasoning_effort = "low"');
    expect(source).toContain('include_reasoning = false');
    expect(source).not.toContain('llama-3.3-70b-versatile');
    expect(source).not.toContain('llama-3.1-8b-instant');
    expect(source).not.toMatch(/reasoning_format\s*=\s*["']raw["']/);
  });

  it('contains zero em-dashes or en-dashes across all scoped files', () => {
    for (const filePath of SCOPED_FILES) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `found em/en-dash in ${filePath}`).not.toMatch(/[\u2013\u2014]/);
    }
  });
});

describe('agent UI components', () => {
  let originalAI: IAIAdapter;
  let originalRetrieval: IRetrievalAdapter;

  beforeEach(() => {
    originalAI = getAIAdapter();
    originalRetrieval = getRetrievalAdapter();
    localStorage.clear();
    saveConsentState({ localJournalStorage: true, voiceOutput: false, microphone: true });
    setAIAdapter(new LocalAIAdapter());
    setRetrievalAdapter(new LocalRetrievalAdapter());
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    setAIAdapter(originalAI);
    setRetrievalAdapter(originalRetrieval);
  });

  it('FullscreenAgent executes instant quick actions, saves to journal, and keeps multi-turn thread', async () => {
    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/app'] },
        React.createElement(FullscreenAgent, { onMinimize: vi.fn() }),
      ),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Give me a short Examen' }));

    await waitFor(() => {
      expect(screen.getAllByTestId('agent-turn')).toHaveLength(1);
    });
    expect(screen.getByTestId('offline-library-badge')).toBeInTheDocument();
    expect(screen.getByTestId('agent-steps').querySelectorAll('li')).toHaveLength(5);

    fireEvent.click(screen.getByRole('button', { name: 'Save to Journal' }));
    expect(screen.getByRole('button', { name: 'Saved to Journal' })).toBeDisabled();
    expect(getJournalEntries()).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'Help me with a sermon outline' }));
    await waitFor(() => {
      expect(screen.getAllByTestId('agent-turn')).toHaveLength(2);
    });
  });

  it('FloatingAgent subscribes without overwriting TTS listeners and routes mic transcript to FullscreenAgent', async () => {
    const externalListener = vi.fn();
    const unsubscribe = ttsAdapter.subscribeStateChange(externalListener);
    vi.spyOn(sttAdapter, 'isSupported').mockReturnValue(true);
    vi.spyOn(sttAdapter, 'startListening').mockResolvedValue('Give me a short Examen');

    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/app'] },
        React.createElement(FloatingAgent),
      ),
    );

    ttsAdapter.stop();
    expect(externalListener).toHaveBeenCalledWith('idle');

    fireEvent.click(screen.getByTitle('Open companion'));
    fireEvent.click(screen.getByTitle('Speak'));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Minimize fullscreen agent' })).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getAllByTestId('agent-turn')).toHaveLength(1);
    });
    expect(screen.getByTestId('agent-steps').querySelectorAll('li')).toHaveLength(5);

    unsubscribe();
  });
});
