import type { DailyLight } from '@/types';
import { DAILY_LIGHT_LIBRARY } from '@/data/contentLibrary';
import { getSeasonalReference } from '@/lib/churchSeason';
import { formatLocalDate } from '@/lib/date';
import { inRotation } from '@/lib/rotation';
import { getCachedDaily, setCachedDaily } from '@/lib/storage';
import { supabase } from '@/integrations/supabase/client';
import { rankCandidates, loadFingerprint } from '@/lib/resonance/ResonanceEngine';

type DailyTemplate = (typeof DAILY_LIGHT_LIBRARY)[number];

/** How many passages a personal choice is made from each day. */
const PERSONAL_CHOICES = 12;

const rotation = (date: Date, perDay: number) => inRotation<DailyTemplate>(DAILY_LIGHT_LIBRARY, date, perDay);

/** Christmas, Easter, and the days around them keep their own reading. */
function seasonalEntry(date: Date): DailyTemplate | undefined {
  const reference = getSeasonalReference(date);
  return reference ? DAILY_LIGHT_LIBRARY.find((e) => e.passage.reference === reference) : undefined;
}

/**
 * Get today's daily light, avoiding recently-seen passages for authenticated users.
 * Falls back to deterministic local rotation for guests, but uses the local
 * Resonance fingerprint to personalize even guest selections.
 */
export function getDailyLight(date = new Date()): DailyLight {
  const localDate = formatLocalDate(date);
  const cached = getCachedDaily();
  if (cached?.date === localDate && cached?.passage?.reference) return cached;

  const fp = loadFingerprint();
  // With enough signal, Resonance chooses among today's group. Before that, the rotation decides.
  const template =
    seasonalEntry(date) ??
    (fp.signalCount > 0 ? rankCandidates(rotation(date, PERSONAL_CHOICES), fp)[0]?.candidate : undefined) ??
    rotation(date, 1)[0];

  const passage = template.passage;
  const daily: DailyLight = {
    id: `daily-${passage.id}-${localDate}`,
    date: localDate,
    ...template,
    passage,
  };

  setCachedDaily(daily);
  return daily;
}

/**
 * Enhanced version: checks Supabase history to avoid repeats for authenticated users
 * and applies Resonance ranking for personalized selection.
 */
export async function getDailyLightWithHistory(userId: string, date = new Date()): Promise<DailyLight> {
  const localDate = formatLocalDate(date);
  const cached = getCachedDaily();
  if (cached?.date === localDate && cached?.passage?.reference) return cached;

  // Fetch recent history (last 30 days) to avoid repeats
  const recentRefs = new Set<string>();
  try {
    const { data } = await supabase
      .from('daily_light_history')
      .select('passage_ref')
      .eq('user_id', userId)
      .order('shown_date', { ascending: false })
      .limit(30);
    if (data) {
      for (const row of data) {
        if (row.passage_ref) recentRefs.add(row.passage_ref);
      }
    }
  } catch (error) {
    console.warn('[daily-light] history fetch failed:', error);
    // Fall through to local-only selection
  }

  const fp = loadFingerprint();

  // Filter out anything seen in the last 30 days unless that would empty today's group.
  const pool = rotation(date, PERSONAL_CHOICES);
  const unseen = pool.filter((e) => !recentRefs.has(e.passage.reference));
  const eligible = unseen.length > 0 ? unseen : pool;

  // Rank the eligible pool with the Resonance Engine.
  const selected = seasonalEntry(date) ?? rankCandidates(eligible, fp)[0]?.candidate ?? eligible[0];
  const passage = selected.passage;

  const daily: DailyLight = {
    id: `daily-${passage.id}-${localDate}`,
    date: localDate,
    ...selected,
    passage,
  };

  setCachedDaily(daily);

  // Record in history (awaited for reliability in serverless environments)
  try {
    const { error } = await supabase
      .from('daily_light_history')
      .upsert({
        user_id: userId,
        passage_ref: passage.reference,
        theme: selected.theme,
        shown_date: localDate,
      }, { onConflict: 'user_id,shown_date' });

    if (error) {
      console.warn('[daily-light] history write failed:', error.message);
    }
  } catch (error) {
    console.warn('[daily-light] history upsert error:', error);
  }

  return daily;
}
