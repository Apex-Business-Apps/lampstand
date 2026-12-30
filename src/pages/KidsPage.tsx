import { AppShell } from '@/components/AppShell';
import { KIDS_STORIES } from '@/data/kidsStories';
import { ListenButton } from '@/components/ListenButton';
import { useReadAloud } from '@/hooks/useReadAloud';
import { inRotation } from '@/lib/rotation';
import { kidsReading } from '@/lib/voice/readings';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Heart, Star, RefreshCw } from 'lucide-react';

export default function KidsPage() {
  const [storyIndex, setStoryIndex] = useState(() => KIDS_STORIES.indexOf(inRotation(KIDS_STORIES)[0]));
  const current = KIDS_STORIES[storyIndex];
  const listening = useReadAloud(kidsReading(current), 'Kids Corner');

  function nextStory() {
    setStoryIndex((storyIndex + 1) % KIDS_STORIES.length);
  }

  return (
    <AppShell kidsMode enclosed>
      <div data-in-progress className="px-5 pt-8 pb-6 space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center gap-2">
            <Star className="h-6 w-6 text-sacred-gold animate-glow-pulse" />
            <Sparkles className="h-6 w-6 text-primary" />
            <Heart className="h-6 w-6 text-ember" />
          </div>
          <h1 className="text-2xl font-serif font-semibold">Kids Corner</h1>
          <p className="text-sm text-muted-foreground">Stories and adventures from the Bible!</p>
          <p className="text-xs text-muted-foreground">For a grown-up and a child to read together.</p>
        </div>

        <div className="glow-card rounded-2xl p-6 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Today's Story</p>
            <ListenButton {...listening} label="Listen to the story" />
          </div>
          <p className="scripture-text text-base">{current?.passage?.text ?? ''}</p>
          <p className="text-xs text-muted-foreground">- {current?.passage?.reference ?? ''}</p>
        </div>

        <div className="rounded-xl bg-secondary/50 p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-sacred-gold">What does this mean?</p>
          <p className="text-sm text-foreground leading-relaxed">{current.story}</p>
        </div>

        <div className="rounded-xl bg-accent/40 p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-sage">Try This!</p>
          <p className="text-sm text-foreground leading-relaxed">{current.activity}</p>
        </div>

        <Button variant="outline" className="w-full gap-2" onClick={nextStory}>
          <RefreshCw className="h-4 w-4" /> Another Story!
        </Button>
      </div>
    </AppShell>
  );
}
