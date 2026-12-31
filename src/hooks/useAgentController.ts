import { useState, useCallback, useEffect } from 'react';
import { isCompanionVoiceOn, setCompanionVoice, sttAdapter, ttsAdapter } from '@/lib/voice';
import {
  getProfile,
  getConsentState,
  incrementPresenceScore,
  savePassage,
  saveJournalEntry,
} from '@/lib/storage';
import { checkInputSafety, isCrisisInput, shouldCircuitBreak, SAFE_FALLBACK_RESPONSE } from '@/lib/safety';
import { agentRuntime, formatJournalContentFromResult } from '@/lib/runtime/agentRuntime';
import { assembleGuidanceContext } from '@/lib/guidance/contextAssembler';
import { normalizeUserInput } from '@/lib/agent/Grounding';
import { recordSignal } from '@/lib/resonance/ResonanceEngine';
import type {
  GuidanceResult,
  SavedPassage,
  AgentConversationTurn,
  JournalEntry,
} from '@/types';

export type AgentMode = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

export interface AgentThreadTurn {
  id: string;
  userInput: string;
  result: GuidanceResult;
}

const MAX_THREAD_TURNS = 20;

/** The part of a reply that is said aloud: the prayer when one was asked for. */
const spokenWords = ({ intent, prayer, pastoralFraming }: GuidanceResult) => (intent === 'prayer' && prayer ? prayer : pastoralFraming);

export function useAgentController() {
  const [agentMode, setAgentMode] = useState<AgentMode>('idle');
  const [isListening, setIsListening] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(isCompanionVoiceOn);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [turns, setTurns] = useState<AgentThreadTurn[]>([]);
  const [result, setResult] = useState<GuidanceResult | null>(null);
  const [safetyMessage, setSafetyMessage] = useState('');
  const [voiceMessage, setVoiceMessage] = useState('');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [journalSavedIds, setJournalSavedIds] = useState<Record<string, boolean>>({});

  const profile = getProfile();
  const voiceGender = profile?.voiceGender || 'male';

  const [activeContext, setActiveContext] = useState<string | null>(null);

  useEffect(() => {
    return ttsAdapter.subscribeStateChange((state) => {
      if (state === 'speaking') setAgentMode('speaking');
      else if (state === 'loading') setAgentMode('thinking');
      else setAgentMode('idle');
    });
  }, []);

  const evaluateContext = useCallback(() => {
    // Mirrors GroqAIAdapter: personal context is used for the reply only with cloud sync on.
    const ctx = getConsentState().optionalCloudSync ? assembleGuidanceContext() : null;
    if (!ctx) {
      setActiveContext('Using: Current conversation only');
      return;
    }
    const notes: string[] = [];
    if (ctx.currentDailyTheme) notes.push("Today's Light");
    if (ctx.recentJournalExcerpts.length > 0) notes.push('Recent journal');
    if (ctx.savedPassageRefs.length > 0) notes.push('Saved passages');

    if (notes.length > 0) {
      setActiveContext(`Using: ${notes.join(', ')}`);
    } else {
      setActiveContext('Using: Current conversation only');
    }
  }, []);

  useEffect(() => {
    evaluateContext();
  }, [evaluateContext]);

  const speakText = useCallback((text: string) => {
    if (!isSpeechEnabled || !text.trim()) return;
    void ttsAdapter.speak(text, voiceGender).catch(() => {
      setVoiceMessage('Voice playback is unavailable right now. You can keep reading below.');
    });
  }, [isSpeechEnabled, voiceGender]);

  const toggleListening = useCallback(async (onFocusComposer?: () => void) => {
    setVoiceMessage('');
    if (isListening) {
      sttAdapter.stopListening();
      setIsListening(false);
      setAgentMode('idle');
      return;
    }
    if (!sttAdapter.isSupported()) {
      setVoiceMessage('Speech recognition is not supported on this device. You can still type your request.');
      setAgentMode('error');
      setTimeout(() => setAgentMode('idle'), 2500);
      return;
    }
    try {
      setIsListening(true);
      setAgentMode('listening');
      const text = await sttAdapter.startListening();
      setInput((prev) => `${prev} ${text}`.trim());
      setIsListening(false);
      setAgentMode('idle');
      if (onFocusComposer) requestAnimationFrame(onFocusComposer);
    } catch (error) {
      setVoiceMessage((error as Error).message || 'Microphone unavailable. You can still type your request.');
      setIsListening(false);
      setAgentMode('error');
      setTimeout(() => setAgentMode('idle'), 2000);
    }
  }, [isListening]);

  // Turning the voice on reads the latest reply at once, so the tap is answered.
  const toggleSpeech = useCallback(() => {
    setCompanionVoice(!isSpeechEnabled);
    // Read back what was kept: a browser that blocks storage cannot keep a yes.
    const isOn = isCompanionVoiceOn();
    setIsSpeechEnabled(isOn);
    setVoiceMessage(!isOn && !isSpeechEnabled ? 'Voice could not be turned on, because this browser is not saving settings.' : '');
    if (!isOn) ttsAdapter.stop();
    else if (result) void ttsAdapter.speak(spokenWords(result), voiceGender);
  }, [isSpeechEnabled, result, voiceGender]);

  const appendTurn = useCallback((userInput: string, nextResult: GuidanceResult) => {
    setResult(nextResult);
    setTurns((prev) => {
      const next: AgentThreadTurn[] = [
        ...prev,
        { id: nextResult.id, userInput, result: nextResult },
      ];
      return next.slice(-MAX_THREAD_TURNS);
    });
  }, []);

  const handleSave = useCallback((target?: GuidanceResult) => {
    const active = target && typeof target === 'object' && 'passage' in target ? target : result;
    if (!active || savedIds[active.id]) return;
    const entry: SavedPassage = {
      id: crypto.randomUUID(),
      passage: active.passage,
      note: active.pastoralFraming,
      savedAt: new Date().toISOString(),
    };
    savePassage(entry);
    setSavedIds((prev) => ({ ...prev, [active.id]: true }));
    try {
      recordSignal({ signal: 'saved', passage: active.passage, theme: active.themes?.[0] });
      recordSignal({ signal: 'reflected', passage: active.passage, theme: active.themes?.[0] });
    } catch {
      /* quota / private mode silent */
    }
  }, [result, savedIds]);

  const handleSaveToJournal = useCallback((target?: GuidanceResult) => {
    const active = target && typeof target === 'object' && 'passage' in target ? target : result;
    if (!active || journalSavedIds[active.id]) return false;
    if (!getConsentState().localJournalStorage) {
      setSafetyMessage('Local journal storage is disabled in Settings.');
      return false;
    }
    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      content: formatJournalContentFromResult(active),
      mood: active.themes?.[0] ?? 'reflection',
      relatedPassage: active.passage,
      createdAt: new Date().toISOString(),
    };
    saveJournalEntry(entry);
    setJournalSavedIds((prev) => ({ ...prev, [active.id]: true }));
    try {
      recordSignal({
        signal: 'reflected',
        passage: active.passage,
        theme: active.themes?.[0],
        tone: profile?.toneStyle || 'balanced',
      });
    } catch {
      /* best-effort */
    }
    return true;
  }, [result, journalSavedIds, profile?.toneStyle]);

  const clearConversation = useCallback(() => {
    ttsAdapter.stop();
    setTurns([]);
    setResult(null);
    setSavedIds({});
    setJournalSavedIds({});
    setSafetyMessage('');
    setVoiceMessage('');
    setInput('');
  }, []);

  const submitPrompt = useCallback(async (overrideText?: string) => {
    const rawConcern = (overrideText ?? input).trim();
    if (!rawConcern) return;
    const normalizedInput = normalizeUserInput(rawConcern);
    if (!normalizedInput) return;

    setSafetyMessage('');
    setVoiceMessage('');
    ttsAdapter.stop();
    evaluateContext();

    // Crisis language always reaches the emergency support message below.
    if (shouldCircuitBreak() && !isCrisisInput(normalizedInput)) {
      setSafetyMessage("Let's take a gentle pause. Here is a passage to rest with.");
      const r: GuidanceResult = {
        id: `circuit-break-${Date.now()}`,
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: SAFE_FALLBACK_RESPONSE.message,
        reflectionQuestions: ['What do you most need right now?'],
        source: 'local',
        createdAt: new Date().toISOString(),
      };
      appendTurn(normalizedInput, r);
      setInput('');
      speakText(r.pastoralFraming);
      return;
    }

    const safety = checkInputSafety(normalizedInput);
    if (!safety.safe) {
      const msg = safety.reason || 'Let me offer you a scripture instead.';
      const r: GuidanceResult = {
        id: `safety-fallback-${Date.now()}`,
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: msg,
        reflectionQuestions: ['What would bring you peace right now?'],
        source: 'local',
        createdAt: new Date().toISOString(),
      };
      appendTurn(normalizedInput, r);
      setInput('');
      speakText(r.pastoralFraming);
      return;
    }

    const history: AgentConversationTurn[] = turns.slice(-4).flatMap((t) => [
      { role: 'user' as const, content: t.userInput },
      {
        role: 'assistant' as const,
        content: t.result.pastoralFraming.slice(0, 350),
        passageRef: t.result.passage?.reference,
      },
    ]);

    setLoading(true);
    setAgentMode('thinking');
    try {
      const guidance = await agentRuntime.runGuidance(
        normalizedInput,
        profile?.toneStyle || 'balanced',
        { previousResult: result, history },
      );
      appendTurn(normalizedInput, guidance);
      if (guidance.journalEntryId) {
        setJournalSavedIds((prev) => ({ ...prev, [guidance.id]: true }));
      }
      setInput('');
      incrementPresenceScore(4);
      try {
        recordSignal({
          signal: 'guided',
          passage: guidance.passage,
          theme: guidance.themes?.[0],
          tone: profile?.toneStyle || 'balanced',
        });
      } catch {
        /* ignore */
      }
      speakText(spokenWords(guidance));
    } catch {
      const fallback: GuidanceResult = {
        id: `fullscreen-fallback-${Date.now()}`,
        concern: normalizedInput,
        themes: ['peace'],
        passage: SAFE_FALLBACK_RESPONSE.passage,
        pastoralFraming: SAFE_FALLBACK_RESPONSE.message,
        reflectionQuestions: ['What would help you slow down for one minute right now?'],
        prayer: 'Lord, steady my thoughts and keep me near your peace. Amen.',
        source: 'local',
        createdAt: new Date().toISOString(),
      };
      setSafetyMessage('I had trouble preparing guidance, so I switched to a safe fallback.');
      appendTurn(normalizedInput, fallback);
      setInput('');
      speakText(fallback.pastoralFraming);
    } finally {
      setLoading(false);
      setAgentMode('idle');
    }
  }, [input, profile?.toneStyle, speakText, evaluateContext, turns, result, appendTurn]);

  const handleSubmit = useCallback(async () => {
    await submitPrompt();
  }, [submitPrompt]);

  const stopSpeaking = useCallback(() => {
    if (agentMode === 'speaking') {
      ttsAdapter.stop();
      setAgentMode('idle');
    }
  }, [agentMode]);

  const replay = useCallback(() => {
    if (result) speakText(spokenWords(result));
  }, [result, speakText]);

  const saved = result ? Boolean(savedIds[result.id]) : false;
  const savedToJournal = result ? Boolean(journalSavedIds[result.id]) : false;

  return {
    agentMode,
    isListening,
    isSpeechEnabled,
    input,
    setInput,
    loading,
    turns,
    result,
    safetyMessage,
    voiceMessage,
    saved,
    savedIds,
    savedToJournal,
    journalSavedIds,
    activeContext,
    toggleListening,
    toggleSpeech,
    handleSave,
    handleSaveToJournal,
    clearConversation,
    submitPrompt,
    handleSubmit,
    stopSpeaking,
    speakText,
    replay,
    voiceGender,
  };
}
