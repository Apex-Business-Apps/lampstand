/** The writing that accompanies one passage in Daily Light and in Sermon Mode. */
export interface YearNote {
  reference: string;
  theme: string;
  title: string;
  /** Daily Light reflection: two or three sentences. */
  daily: string;
  /** Sermon Mode: where the passage comes from and what it is doing. */
  reflection: string;
  /** Sermon Mode: why this matters today. */
  relevance: string;
  prayer: string;
}

export function note(
  reference: string,
  theme: string,
  title: string,
  daily: string,
  reflection: string,
  relevance: string,
  prayer: string,
): YearNote {
  return { reference, theme, title, daily, reflection, relevance, prayer };
}
