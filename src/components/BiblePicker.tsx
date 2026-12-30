import { useState } from 'react';
import { NEW_TESTAMENT, OLD_TESTAMENT, type BibleBook } from '@/data/bibleBooks';
import { ChevronLeft } from 'lucide-react';
import type { Place } from '@/lib/reader';

interface BiblePickerProps {
  place: Place;
  onPick: (place: Place) => void;
}

const TESTAMENTS = [
  { title: 'Old Testament', books: OLD_TESTAMENT },
  { title: 'New Testament', books: NEW_TESTAMENT },
];

/** Choose a book, then a chapter. Books with a single chapter open at once. */
export function BiblePicker({ place, onPick }: BiblePickerProps) {
  const [book, setBook] = useState<BibleBook | null>(null);

  const tile = (isCurrent: boolean) =>
    `rounded-lg border px-2 py-2 text-xs transition-colors ${
      isCurrent
        ? 'border-primary/30 bg-primary/15 font-semibold text-primary'
        : 'border-border bg-background/60 text-foreground hover:border-primary/40'
    }`;

  if (book) {
    return (
      <div className="rounded-xl border border-primary/20 bg-card p-4 space-y-3 animate-fade-in shadow-lg">
        <button
          type="button"
          onClick={() => setBook(null)}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> All books
        </button>
        <h2 className="text-lg font-serif font-semibold text-foreground">{book.name}</h2>
        <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
          {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chapter) => (
            <button
              key={chapter}
              type="button"
              aria-label={`Chapter ${chapter}`}
              onClick={() => onPick({ book, chapter })}
              className={tile(book === place.book && chapter === place.chapter)}
            >
              {chapter}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-primary/20 bg-card p-4 space-y-5 animate-fade-in shadow-lg">
      {TESTAMENTS.map(({ title, books }) => (
        <div key={title} className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {books.map((b) => (
              <button
                key={b.code}
                type="button"
                onClick={() => (b.chapters === 1 ? onPick({ book: b, chapter: 1 }) : setBook(b))}
                className={`text-left ${tile(b === place.book)}`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
