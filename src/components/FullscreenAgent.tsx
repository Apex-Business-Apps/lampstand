import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AgentPresence } from './AgentPresence';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Minimize2,
  Send,
  AlertCircle,
  Bookmark,
  Square,
  ArrowRight,
  BookOpen,
  Check,
  PenLine,
  RotateCcw,
} from 'lucide-react';
import { useAgentController } from '@/hooks/useAgentController';
import { cn } from '@/lib/utils';
import { audioAnalyzer } from '@/lib/audioAnalyzer';
import { MESSAGE_PATTERNS } from '@/lib/content/messagePatterns';
import { pathToReference } from '@/lib/reader';

interface FullscreenAgentProps {
  onMinimize: () => void;
  initialPrompt?: string | null;
  onConsumeInitialPrompt?: () => void;
}

function getStepsHeading(intent?: string): string {
  if (intent === 'examen') return 'Five Steps of the Examen';
  if (intent === 'sermon_outline') return 'Sermon Movements';
  return 'Guided Steps';
}

export function FullscreenAgent({
  onMinimize,
  initialPrompt,
  onConsumeInitialPrompt,
}: FullscreenAgentProps) {
  const agent = useAgentController();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const latestTurnRef = useRef<HTMLElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const lastConsumedRef = useRef<string | null>(null);

  const latestTurnId = agent.turns[agent.turns.length - 1]?.id;

  useEffect(() => {
    if (!initialPrompt) {
      lastConsumedRef.current = null;
      return;
    }
    const trimmed = initialPrompt.trim();
    if (!trimmed || lastConsumedRef.current === initialPrompt) return;
    lastConsumedRef.current = initialPrompt;
    onConsumeInitialPrompt?.();
    void agent.submitPrompt(trimmed);
  }, [initialPrompt, onConsumeInitialPrompt, agent]);

  useEffect(() => {
    if (!latestTurnId) return;
    const raf = requestAnimationFrame(() => {
      const container = scrollRef.current;
      const target = latestTurnRef.current;
      if (container && target) {
        const containerRect = container.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const nextTop = container.scrollTop + (targetRect.top - containerRect.top) - 12;
        container.scrollTop = Math.max(0, nextTop);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [latestTurnId]);

  const handleFlameTap = () => {
    if (agent.agentMode === 'speaking') {
      agent.stopSpeaking();
      return;
    }
    if (agent.result && agent.isSpeechEnabled) {
      const spokenText =
        agent.result.intent === 'prayer' && agent.result.prayer
          ? agent.result.prayer
          : agent.result.pastoralFraming;
      agent.speakText(spokenText);
      return;
    }
    composerRef.current?.focus();
  };

  const readChapter = (reference: string) => {
    const path = pathToReference(reference);
    if (!path) return;
    onMinimize();
    navigate(path);
  };

  const statusLabel = MESSAGE_PATTERNS.agentStates[agent.agentMode] || 'Ready';
  const statusHelp = agent.agentMode === 'speaking'
    ? 'Tap the bush or stop button to pause voice'
    : 'Share one clear thought and receive scripture-first guidance';

  return (
    <div data-in-progress={agent.turns.length > 0 || agent.loading || agent.isListening || undefined} className="fixed inset-0 z-[100] bg-background text-white flex flex-col">
      <div className="spirit-glow" aria-hidden="true" />
      <div className="relative z-10 flex flex-col h-full min-h-0">

        {/* Header */}
        <header className="shrink-0 border-b border-[#D97736]/25 bg-[#0a0a0a]/70 px-3 sm:px-4 pb-2 pt-3 sm:pb-3 sm:pt-4 backdrop-blur-sm safe-top">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <img
                src="/images/wordmark-logo.png"
                alt="TheLampStand"
                className="h-6 sm:h-7 w-auto object-contain"
                draggable={false}
              />
              <span className="rounded-full border border-[#D97736]/40 bg-[#D97736]/15 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#F2A649]">
                {agent.agentMode}
              </span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {agent.turns.length > 0 && (
                <button
                  onClick={agent.clearConversation}
                  className="rounded-full border border-[#D97736]/35 bg-[#0a0a0a]/70 p-1.5 sm:p-2 text-[#F2A649] transition-colors hover:bg-[#0a0a0a] hover:text-white"
                  title="New conversation"
                  aria-label="Clear conversation"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={onMinimize}
                className="rounded-full border border-[#D97736]/35 bg-[#0a0a0a]/70 p-1.5 sm:p-2 text-[#F2A649] transition-colors hover:bg-[#0a0a0a] hover:text-white"
                title="Switch to mini mode"
                aria-label="Minimize fullscreen agent"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Agent status + quick prompts */}
        <section className="shrink-0 px-3 sm:px-4 pt-3 sm:pt-4">
          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-[#D97736]/30 bg-[#0a0a0a]/65 p-3 sm:p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 flex-1">
                <button
                  onClick={handleFlameTap}
                  className="shrink-0 -my-1 rounded-2xl transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A649]"
                  title={agent.agentMode === 'speaking' ? 'Tap to stop voice' : 'Tap to replay reflection or focus input'}
                  aria-label="Agent presence"
                >
                  <AgentPresence mode={agent.agentMode} getVoice={() => audioAnalyzer.getAmplitude()} className="h-24 w-24 sm:h-32 sm:w-32" />
                </button>
                <div className="min-w-0">
                  <p className="text-[15.75px] font-display italic text-white">{statusLabel}</p>
                  <p className="mt-0.5 text-[12.5px] sm:text-[13.5px] text-[#F2A649]/70 line-clamp-2">{statusHelp}</p>
                  {agent.activeContext && (
                    <p className="mt-1 text-[11.5px] text-[#F2A649]/70">{agent.activeContext}</p>
                  )}
                </div>
              </div>
              {agent.agentMode === 'speaking' && (
                <Button
                  onClick={agent.stopSpeaking}
                  size="icon"
                  className="shrink-0 rounded-full h-10 w-10 border border-[#D97736]/40 bg-[#0a0a0a]/60 text-[#F2A649] hover:bg-[#D97736]/20 hover:text-white"
                  title="Stop generating"
                >
                  <Square className="h-4 w-4 fill-current" />
                </Button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {MESSAGE_PATTERNS.quickActions.map((prompt) => (
                <button
                  key={prompt}
                  disabled={agent.loading}
                  onClick={() => {
                    void agent.submitPrompt(prompt);
                  }}
                  className="rounded-full border border-[#D97736]/40 bg-[#0a0a0a]/60 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[12.5px] sm:text-[13.5px] text-[#F2A649] transition-colors hover:border-[#F2A649]/70 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Scrollable multi-turn response area */}
        <main ref={scrollRef} className="flex-1 overflow-y-auto min-h-0 px-3 sm:px-4 py-3 sm:py-4">
          <div className="mx-auto w-full max-w-3xl space-y-3 sm:space-y-4">
            {agent.safetyMessage && (
              <div className="flex items-start gap-2 rounded-xl border border-[#D97736]/35 bg-[#D97736]/10 p-3">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2A649]" />
                <p className="text-[13.5px] text-[#F2A649]">{agent.safetyMessage}</p>
              </div>
            )}

            {agent.voiceMessage && (
              <div className="flex items-start gap-2 rounded-xl border border-[#D97736]/35 bg-[#0a0a0a]/60 p-3">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2A649]" />
                <p className="text-[13.5px] text-[#F2A649]">{agent.voiceMessage}</p>
              </div>
            )}

            {agent.turns.length === 0 && (
              <div className="rounded-2xl border border-[#D97736]/25 bg-[#0a0a0a]/55 p-4 sm:p-5">
                <p className="text-[13.5px] uppercase tracking-[0.18em] text-[#F2A649]">Conversation Space</p>
                <p className="mt-2 text-[15.75px] font-body leading-relaxed text-[#d0d0d0]">
                  Your guidance will appear here in a clear sequence: scripture, reflection, questions, then prayer.
                </p>
              </div>
            )}

            {agent.turns.map((turn, index) => {
              const isSaved = Boolean(agent.savedIds[turn.result.id]);
              const isJournalSaved = Boolean(
                agent.journalSavedIds[turn.result.id] || turn.result.journalEntryId,
              );
              const paragraphs = turn.result.pastoralFraming
                .replace(/\\n/g, '\n')
                .split('\n\n')
                .filter(Boolean);

              return (
                <article
                  key={turn.id}
                  ref={index === agent.turns.length - 1 ? latestTurnRef : undefined}
                  data-testid="agent-turn"
                  className={cn(
                    'space-y-3 sm:space-y-4',
                    index > 0 && 'border-t border-[#D97736]/20 pt-4',
                  )}
                >
                  <div className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl border border-[#D97736]/35 bg-[#D97736]/15 px-3.5 py-2 text-[14px] text-white">
                      {turn.userInput}
                    </p>
                  </div>

                  {(turn.result.title || turn.result.themes.length > 0 || turn.result.source === 'local') && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {turn.result.title && (
                          <h2 className="font-display text-[17px] font-semibold text-white mr-1">
                            {turn.result.title}
                          </h2>
                        )}
                        {turn.result.themes.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-[#D97736]/15 px-2 py-0.5 text-[11.5px] font-medium capitalize text-[#F2A649]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {turn.result.source === 'local' && (
                        <span
                          data-testid="offline-library-badge"
                          className="inline-flex items-center gap-1 rounded-full border border-[#D97736]/30 bg-[#0a0a0a]/70 px-2 py-0.5 text-[11px] font-medium text-[#F2A649]/85"
                        >
                          <BookOpen className="h-3 w-3" />
                          Offline library
                        </span>
                      )}
                    </div>
                  )}

                  {!turn.result.hidePassage && (
                  <section className="rounded-xl border border-[#D97736]/25 bg-[#D97736]/10 p-3 sm:p-4">
                    <p className="mb-1 text-[13.5px] font-semibold uppercase tracking-wider text-[#F2A649]">
                      <button
                        type="button"
                        onClick={() => readChapter(turn.result.passage.reference)}
                        className="uppercase tracking-wider underline decoration-[#D97736]/50 underline-offset-4 transition-colors hover:text-white"
                        title="Read the whole chapter"
                      >
                        {turn.result.passage.reference}
                      </button>{' '}
                      <span className="text-[11px] font-normal opacity-70">
                        ({turn.result.passage.translation})
                      </span>
                    </p>
                    <p className="font-display text-[15.75px] leading-relaxed text-white">
                      {turn.result.passage.text}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => agent.handleSave(turn.result)}
                        className={cn(
                          'flex items-center gap-1 text-[11.5px] uppercase tracking-wider transition-colors',
                          isSaved ? 'text-[#F2A649]' : 'text-[#F2A649]/60 hover:text-[#F2A649]',
                        )}
                      >
                        <Bookmark className="h-3 w-3" fill={isSaved ? 'currentColor' : 'none'} />
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                      <button
                        onClick={() => agent.handleSaveToJournal(turn.result)}
                        disabled={isJournalSaved}
                        className={cn(
                          'flex items-center gap-1 text-[11.5px] uppercase tracking-wider transition-colors disabled:cursor-default',
                          isJournalSaved
                            ? 'text-[#F2A649]'
                            : 'text-[#F2A649]/60 hover:text-[#F2A649]',
                        )}
                      >
                        {isJournalSaved ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <PenLine className="h-3 w-3" />
                        )}
                        {isJournalSaved ? 'Saved to Journal' : 'Save to Journal'}
                      </button>
                    </div>
                  </section>
                  )}

                  <section className="rounded-xl border border-[#D97736]/20 bg-[#D97736]/10 p-3 sm:p-4">
                    <p className="mb-2 text-[13.5px] font-semibold uppercase tracking-wider text-[#F2A649]">
                      {turn.result.sectionLabel || 'Pastoral Reflection'}
                    </p>
                    <div className="space-y-2 text-[15.75px] font-body leading-relaxed text-[#d0d0d0]">
                      {paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </section>

                  {turn.result.steps && turn.result.steps.length > 0 && (
                    <section className="rounded-xl border border-[#D97736]/20 bg-[#D97736]/10 p-3 sm:p-4">
                      <p className="mb-2.5 text-[13.5px] font-semibold uppercase tracking-wider text-[#F2A649]">
                        {getStepsHeading(turn.result.intent)}
                      </p>
                      <ol data-testid="agent-steps" className="space-y-2.5">
                        {turn.result.steps.map((step, i) => (
                          <li key={i} className="flex gap-2.5 text-[14.75px] font-body text-[#d0d0d0]">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D97736]/45 bg-[#0a0a0a]/60 text-[11px] font-semibold text-[#F2A649]">
                              {i + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="font-semibold text-white">{step.title}</p>
                              <p className="mt-0.5 leading-relaxed text-[#d0d0d0]">{step.prompt}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {turn.result.reflectionQuestions.length > 0 && (
                    <section className="rounded-xl border border-[#D97736]/20 bg-[#D97736]/10 p-3 sm:p-4">
                      <p className="mb-2 text-[13.5px] font-semibold uppercase tracking-wider text-[#F2A649]">
                        Sit With These
                      </p>
                      <ul className="space-y-1.5">
                        {turn.result.reflectionQuestions.map((q, i) => (
                          <li key={i} className="flex gap-2 text-[15.75px] font-body text-[#d0d0d0]">
                            <span className="shrink-0 text-[#F2A649]">{i + 1}.</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {turn.result.prayer && (
                    <section className="rounded-xl border border-[#D97736]/20 bg-[#D97736]/10 p-3 sm:p-4">
                      <p className="mb-2 text-[13.5px] font-semibold uppercase tracking-wider text-[#F2A649]">
                        Prayer
                      </p>
                      <p className="font-display text-[15.75px] italic leading-relaxed text-[#d0d0d0]">
                        {turn.result.prayer}
                      </p>
                    </section>
                  )}

                  {turn.result.actionLink && (
                    <div className="flex justify-start pt-0.5">
                      <button
                        onClick={() => {
                          onMinimize();
                          navigate(turn.result.actionLink!.to);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D97736]/45 bg-[#0a0a0a]/75 px-3.5 py-1.5 text-[12.5px] font-medium text-[#F2A649] transition-colors hover:border-[#F2A649]/80 hover:text-white"
                      >
                        <span>{turn.result.actionLink.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </main>

        {/* Composer: pinned bottom */}
        <section className="shrink-0 border-t border-[#D97736]/30 bg-[#0a0a0a]/80 px-3 sm:px-4 pb-3 sm:pb-4 pt-2 sm:pt-3 backdrop-blur-md safe-bottom">
          <div className="mx-auto w-full max-w-3xl space-y-2 sm:space-y-3">
            <div className="flex items-end gap-2">
              <Textarea
                ref={composerRef}
                value={agent.input}
                onChange={(e) => agent.setInput(e.target.value)}
                placeholder="What's on your heart..."
                className="min-h-[44px] sm:min-h-[52px] max-h-[90px] sm:max-h-[110px] resize-none border-[#D97736]/45 bg-[#0a0a0a]/75 text-white placeholder:text-[#F2A649]/40 text-[15.75px]"
                maxLength={500}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    agent.handleSubmit();
                  }
                }}
              />
              <Button
                onClick={agent.handleSubmit}
                disabled={agent.loading || !agent.input.trim()}
                size="icon"
                className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full border-0 bg-[#D97736] text-white hover:bg-[#F2A649]"
                title="Send guidance request"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Button
                  variant={agent.isListening ? 'destructive' : 'outline'}
                  size="icon"
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border-[#D97736]/45 bg-[#0a0a0a]/70 text-[#F2A649] hover:bg-[#0a0a0a] hover:text-white"
                  onClick={() => agent.toggleListening(() => composerRef.current?.focus())}
                  title={agent.isListening ? 'Stop listening' : 'Use microphone'}
                >
                  {agent.isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border-[#D97736]/45 bg-[#0a0a0a]/70 text-[#F2A649] hover:bg-[#0a0a0a] hover:text-white"
                  onClick={agent.toggleSpeech}
                  title={agent.isSpeechEnabled ? 'Mute voice playback' : 'Enable voice playback'}
                >
                  {agent.isSpeechEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                </Button>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-[11.5px] sm:text-[12.5px] text-[#F2A649]/60">
                {agent.loading && (
                  <span className="font-display italic text-[#F2A649]">
                    {MESSAGE_PATTERNS.agentStates.thinking}
                  </span>
                )}
                <span>{agent.input.length}/500</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
