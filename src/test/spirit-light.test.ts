import { beforeEach, describe, expect, it } from 'vitest';
import { spiritLevel, tendSpiritLight } from '@/lib/spiritLight';
import { getKnowledge, getPresenceScore, saveConsentState, saveProfile, updateKnowledge } from '@/lib/storage';
import { formatLocalDate, getRelativeLocalDate } from '@/lib/date';
import type { UserProfile } from '@/types';

const profile = { firstName: 'Ana', onboardingComplete: true, hideStreakVisuals: false } as UserProfile;
const root = document.documentElement;
const light = () => Number(root.style.getPropertyValue('--spirit'));
const isFull = () => root.hasAttribute('data-spirit-full');
const lastSeen = (streak: number, daysAgo: number) => updateKnowledge({ streak, lastStreakDate: getRelativeLocalDate(-daysAgo) });

beforeEach(() => {
  localStorage.clear();
  root.removeAttribute('style');
  saveProfile(profile);
});

describe('the seven-day light', () => {
  it('climbs evenly from the ordinary dark and stops at seven days', () => {
    expect(spiritLevel(0)).toBe(0);
    expect(spiritLevel(1)).toBe(0);
    expect(spiritLevel(4)).toBe(0.5);
    expect(spiritLevel(7)).toBe(1);
    expect(spiritLevel(400)).toBe(1);
    expect(spiritLevel(Number.NaN)).toBe(0);
  });

  it('starts dark on the first day', () => {
    tendSpiritLight('/app');
    expect(getKnowledge().streak).toBe(1);
    expect(light()).toBe(0);
    expect(isFull()).toBe(false);
  });

  it('counts a return on any page, once a day', () => {
    lastSeen(6, 1);
    tendSpiritLight('/journal');
    tendSpiritLight('/daily');
    expect(getKnowledge()).toMatchObject({ streak: 7, lastStreakDate: formatLocalDate() });
    expect(light()).toBe(1);
    expect(isFull()).toBe(true);
  });

  it('returns to the ordinary dark after one missed day', () => {
    lastSeen(30, 2);
    tendSpiritLight('/app');
    expect(getKnowledge().streak).toBe(1);
    expect(light()).toBe(0);
    expect(isFull()).toBe(false);
  });

  it('stays still in Gentle Mode', () => {
    saveProfile({ ...profile, hideStreakVisuals: true });
    lastSeen(9, 1);
    tendSpiritLight('/app');
    expect(light()).toBe(0);
  });

  it('counts nothing and shows nothing without consent to local memory', () => {
    lastSeen(9, 1);
    saveConsentState({ localAdaptiveMemory: false });
    const before = getPresenceScore().score;
    tendSpiritLight('/app');
    expect(getKnowledge().streak).toBe(9);
    expect(getPresenceScore().score).toBe(before);
    expect(light()).toBe(0);
  });

  it('leaves the public pages alone', () => {
    lastSeen(9, 1);
    tendSpiritLight('/');
    expect(getKnowledge().streak).toBe(9);
    expect(light()).toBe(0);
  });
});
