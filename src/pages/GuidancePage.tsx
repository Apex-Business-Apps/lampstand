import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { ScriptureCard } from '@/components/ScriptureCard';
import { ReflectionBlock } from '@/components/ReflectionBlock';
import { AgentPresence } from '@/components/AgentPresence';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  AlertCircle,
  BookOpen,
  ArrowRight,
  Check,
  PenLine,
} from 'lucide-react';
import { useAgentController } from '@/hooks/useAgentController';

const STARTER_PROMPTS = [
  'Help me find peace in anxiety',
  'Grief and loss are heavy today',
  'Discerning a difficult decision',
  'I feel distant from God lately',
  'Help me pray right now',
];

function getStepsHeading(intent?: string): string {
  if (intent === 'examen') return 'Five Steps of the Examen';
  if (intent === 'sermon_outline') return 'Sermon Movements';
  return 'Guided Steps';
}

export default function GuidancePage() {
  const agent = useAgentController();
  const navigate = useNavigate();

  function handleSelectStarter(prompt: string) {
    agent.setInput(prompt);
  }

  const handlePresenceTap = () => {
    if (agent.agentMode === 'speaking') {
      agent.stopSpeaking();
      return;
    }
    if (agent.result) {
      const spokenText =
        agent.result.intent === 'prayer' && agent.result.prayer
          ? agent.result.prayer
          : agent.result.pastoralFraming;
      agent.speakText(spokenText);
    }
  };

  const isJournalSaved = Boolean(
    agent.result && (agent.savedToJournal || agent.result.journalEntryId),
  );

  return (
    <AppShell>
      <div
        data-in-progress={Boolean(agent.result) || agent.loading || agent.isListening || undefined}
        className="px-5 pt-8 pb-10 space-y-6 max-w-2xl mx-auto"
      >
        <div className="text-center space-y-2">
          <div
            onClick={handlePresenceTap}
            className="cursor-pointer"
            title={agent.agentMode === 'speaking' ? 'Stop speaking' : 'Read aloud'}
          >
            <AgentPresence size="sm" className="mx-auto" mode={agent.agentMode} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-foreground">Guidance</h1>
          <p className="text-sm text-muted-foreground">
            Share what is on your heart. Scripture appears first, then reflection.
          </p>
          {agent.activeContext && (
            <p className="text-xs text-muted-foreground">{agent.activeContext}</p>
          )}
        </div>

        {/* Quick Starter Prompts */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
            Quick Starters
          </p>
          <div className="flex flex-wrap gap-1.5">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSelectStarter(prompt)}
                className="rounded-full border border-border/80 bg-secondary/50 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Textarea
            value={agent.input}
            onChange={(e) => agent.setInput(e.target.value)}
            placeholder="What is weighing on you today?"
            className="min-h-[100px] resize-none bg-card text-sm"
            maxLength={500}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                agent.handleSubmit();
              }
            }}
          />

          {agent.safetyMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/10 p-3">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-sm text-primary">{agent.safetyMessage}</p>
            </div>
          )}

          {agent.voiceMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-3">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">{agent.voiceMessage}</p>
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={() => agent.toggleListening()}
              variant={agent.isListening ? 'destructive' : 'outline'}
              className="shrink-0"
              disabled={agent.loading}
              title={agent.isListening ? 'Stop listening' : 'Use microphone'}
            >
              {agent.isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Button
              onClick={agent.toggleSpeech}
              variant="outline"
              className="shrink-0"
              title={agent.isSpeechEnabled ? 'Mute voice' : 'Enable voice'}
            >
              {agent.isSpeechEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
            <Button
              onClick={agent.replay}
              variant="outline"
              className="shrink-0"
              disabled={!agent.result}
              title="Replay reflection"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              onClick={agent.handleSubmit}
              disabled={agent.loading || !agent.input.trim()}
              className="w-full gap-2"
            >
              <Send className="h-4 w-4" />
              {agent.loading ? 'Finding light...' : 'Seek Guidance'}
            </Button>
          </div>
        </div>

        {agent.result && (
          <div className="space-y-5 animate-slide-up">
            {(agent.result.title || agent.result.source === 'local') && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                {agent.result.title ? (
                  <h2 className="text-lg font-serif font-semibold text-foreground">
                    {agent.result.title}
                  </h2>
                ) : (
                  <span />
                )}
                {agent.result.source === 'local' && (
                  <span
                    data-testid="offline-library-badge"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    <BookOpen className="h-3 w-3 text-primary" />
                    Offline library
                  </span>
                )}
              </div>
            )}

            {!agent.result.hidePassage && (
              <ScriptureCard
                passage={agent.result.passage}
                onSave={() => agent.handleSave()}
                saved={agent.saved}
              />
            )}

            <ReflectionBlock
              label={agent.result.sectionLabel || 'Pastoral Reflection'}
              content={agent.result.pastoralFraming}
              variant="reflection"
            />

            {agent.result.steps && agent.result.steps.length > 0 && (
              <div
                data-testid="guidance-steps"
                className="rounded-xl border border-border bg-card p-4 space-y-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {getStepsHeading(agent.result.intent)}
                </p>
                <ol className="space-y-2.5">
                  {agent.result.steps.map((step, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground">{step.title}</p>
                        <p className="mt-0.5 text-muted-foreground leading-relaxed">{step.prompt}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {agent.result.reflectionQuestions && agent.result.reflectionQuestions.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Sit With These
                </p>
                <ul className="space-y-1.5">
                  {agent.result.reflectionQuestions.map((q, i) => (
                    <li key={i} className="flex gap-2 text-sm text-foreground">
                      <span className="shrink-0 text-primary font-medium">{i + 1}.</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {agent.result.prayer && (
              <ReflectionBlock label="Prayer" content={agent.result.prayer} variant="prayer" />
            )}

            {/* Save to Journal and contextual action link */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                variant="outline"
                className="flex-1 gap-2 text-xs py-4"
                onClick={() => agent.handleSaveToJournal()}
                disabled={isJournalSaved}
              >
                {isJournalSaved ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <PenLine className="h-3.5 w-3.5 text-primary" />
                )}
                <span>{isJournalSaved ? 'Saved to Journal' : 'Save to Journal'}</span>
              </Button>
              {agent.result.actionLink ? (
                <Button
                  variant="outline"
                  className="flex-1 gap-2 text-xs py-4"
                  onClick={() => navigate(agent.result!.actionLink!.to)}
                >
                  <span>{agent.result.actionLink.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-primary" />
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="flex-1 gap-2 text-xs py-4"
                  onClick={() => navigate('/sermon')}
                >
                  <BookOpen className="h-3.5 w-3.5 text-primary" />
                  <span>Explore Full Expository Sermons</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
