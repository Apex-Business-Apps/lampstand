import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  booksNamed,
  markTerms,
  placeLabel,
  readerPath,
  searchScripture,
  searchTerms,
  type SearchOutcome,
  type SearchScope,
} from '@/lib/reader';

const SHOWN_AT_ONCE = 40;

const SCOPES: Array<{ id: SearchScope; label: string }> = [
  { id: 'all', label: 'Whole Bible' },
  { id: 'old', label: 'Old Testament' },
  { id: 'new', label: 'New Testament' },
];

interface BibleSearchResultsProps {
  query: string;
  scope: SearchScope;
  onScope: (scope: SearchScope) => void;
}

export function BibleSearchResults({ query, scope, onScope }: BibleSearchResultsProps) {
  const [outcome, setOutcome] = useState<SearchOutcome | null>(null);
  const [share, setShare] = useState(0);
  const [shown, setShown] = useState(SHOWN_AT_ONCE);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setOutcome(null);
    setShare(0);
    setShown(SHOWN_AT_ONCE);
    void searchScripture(query, scope, (s) => isCurrent && setShare(s)).then((result) => isCurrent && setOutcome(result));
    return () => {
      isCurrent = false;
    };
  }, [query, scope, attempt]);

  const terms = searchTerms(query);
  const books = booksNamed(query);
  const count = outcome?.hits.length ?? 0;

  return (
    <section aria-label="Search results" className="space-y-4">
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {SCOPES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={scope === id}
            onClick={() => onScope(id)}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-all ${
              scope === id ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {books.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {books.map((book) => (
            <Button key={book.code} asChild variant="outline" size="sm" className="gap-1.5 text-xs">
              <Link to={readerPath({ book, chapter: 1 })}>
                <BookOpen className="h-3.5 w-3.5" /> Open {book.name}
              </Link>
            </Button>
          ))}
        </div>
      )}

      <div role="status" className="text-xs text-muted-foreground">
        {!outcome
          ? `Searching the Scriptures... ${Math.round(share * 100)}%`
          : count === 0
            ? outcome.unopened === 0 && 'No verse holds all of those words.'
            : `${count.toLocaleString('en-US')} ${count === 1 ? 'verse' : 'verses'}`}
      </div>

      {outcome && outcome.unopened > 0 && (
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <p className="text-sm text-foreground">
            {outcome.unopened} {outcome.unopened === 1 ? 'book' : 'books'} could not be opened, so this search is not complete.
          </p>
          <Button variant="outline" size="sm" onClick={() => setAttempt((a) => a + 1)}>Try Again</Button>
        </div>
      )}

      {outcome && count === 0 && outcome.unopened === 0 && (
        <p className="text-sm text-muted-foreground">
          This is the World English Bible, so a verse you know by heart may be worded differently. Try one or two of its strongest words.
        </p>
      )}

      <ol className="space-y-2">
        {outcome?.hits.slice(0, shown).map((hit) => (
          <li key={`${hit.book.code}-${hit.chapter}-${hit.verse}`}>
            <Link
              to={readerPath(hit, { start: hit.verse, end: hit.verse })}
              className="block rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <p className="text-sm font-medium text-primary">{placeLabel(hit)}:{hit.verse}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                {markTerms(hit.text, terms).map((part, i) =>
                  part.isMatch ? (
                    <mark key={i} className="rounded bg-primary/25 px-0.5 text-foreground">{part.text}</mark>
                  ) : (
                    part.text
                  ),
                )}
              </p>
            </Link>
          </li>
        ))}
      </ol>

      {count > shown && (
        <Button variant="outline" className="w-full" onClick={() => setShown((n) => n + SHOWN_AT_ONCE)}>
          Show More
        </Button>
      )}
    </section>
  );
}
