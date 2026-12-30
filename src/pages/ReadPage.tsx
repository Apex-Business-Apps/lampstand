import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Check, ChevronDown, ChevronLeft, ChevronRight, Link2, Search, Share2, X } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BiblePicker } from '@/components/BiblePicker';
import { BibleSearchResults } from '@/components/BibleSearchResults';
import { RelatedVerses } from '@/components/RelatedVerses';
import { Button } from '@/components/ui/button';
import { relatedVerses } from '@/lib/crossReferences';
import { lastPlace, neighbors, pathFromQuery, placeFromAddress, placeLabel, readerPath, type Place, type SearchScope } from '@/lib/reader';
import { recordSignal } from '@/lib/resonance/ResonanceEngine';
import { buildPassage, loadBook } from '@/lib/scripture';
import { getPracticePreferences, getSavedPassages, savePassage, savePracticePreferences, saveReadingPlace, type PracticePreferences } from '@/lib/storage';

type TextSize = PracticePreferences['textSize'];

const TEXT_SIZES: Array<{ id: TextSize; label: string; button: string; verse: string }> = [
  { id: 'compact', label: 'Small text', button: 'text-xs', verse: 'text-base leading-relaxed' },
  { id: 'standard', label: 'Medium text', button: 'text-sm', verse: 'text-lg leading-relaxed' },
  { id: 'large', label: 'Large text', button: 'text-lg', verse: 'text-2xl leading-relaxed' },
];

/**
 * What someone searches Scripture for can be as private as a prayer. It travels in the browser's
 * history, never in the address: addresses reach the server on reload and as the referrer of every
 * file the page loads. Back, forward, and reload still work.
 */
interface SearchState {
  q: string;
  in: SearchScope;
}

function searchFrom(state: unknown): SearchState | null {
  const { q, in: scope } = (state ?? {}) as Partial<Record<keyof SearchState, unknown>>;
  if (typeof q !== 'string' || !q.trim()) return null;
  return { q: q.trim(), in: scope === 'old' || scope === 'new' ? scope : 'all' };
}

export default function ReadPage() {
  const { book, chapter } = useParams();
  const [params] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const place = book ? placeFromAddress(book, chapter) : null;
  const search = book ? null : searchFrom(state);
  const query = search?.q ?? '';
  const scope = search?.in ?? 'all';
  const [draft, setDraft] = useState(query);
  useEffect(() => setDraft(query), [query]);

  // An address with no such chapter, or none at all, opens where they last read.
  if (!query && !place) return <Navigate to={readerPath(lastPlace())} replace />;

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    const wanted = draft.trim();
    if (!wanted) return;
    const path = pathFromQuery(wanted);
    if (path) navigate(path);
    else navigate('/read', { state: { q: wanted, in: scope } satisfies SearchState });
  }

  return (
    <AppShell>
      <div className="px-5 pt-8 pb-10 space-y-6 max-w-2xl mx-auto">
        <form onSubmit={handleSearch} role="search" className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              // A search that was made lives in the browser's history, so a reload brings it back.
              data-kept={draft.trim() === query || undefined}
              enterKeyHint="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="A word, or John 3:16"
              aria-label="Search the Bible"
              className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-base md:text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <Button type="submit" className="h-10" disabled={!draft.trim()}>Search</Button>
        </form>

        {query ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-2xl font-serif font-semibold">Search the Scriptures</h1>
              <Button asChild variant="ghost" size="sm" className="shrink-0 gap-1.5 text-xs text-muted-foreground">
                <Link to={readerPath(lastPlace())}><ChevronLeft className="h-3.5 w-3.5" /> {placeLabel(lastPlace())}</Link>
              </Button>
            </div>
            <BibleSearchResults
              query={query}
              scope={scope}
              onScope={(next) => navigate('/read', { replace: true, state: { q: query, in: next } satisfies SearchState })}
            />
          </>
        ) : (
          <Chapter key={`${place!.book.code}-${place!.chapter}`} place={place!} wantedVerses={params.get('verse')} />
        )}

        <p className="text-center text-xs text-muted-foreground">
          World English Bible, Catholic edition. Public domain. Searching keeps the whole Bible on this device for offline reading.
        </p>
      </div>
    </AppShell>
  );
}

interface Selection {
  start: number;
  end: number;
}

const rangeOf = ({ start, end }: Selection) => (end > start ? `${start}-${end}` : `${start}`);

function selectionFrom(wanted: string | null, verseCount: number): Selection | null {
  const match = wanted?.match(/^(\d{1,3})(?:-(\d{1,3}))?$/);
  if (!match) return null;
  const start = Number(match[1]);
  const end = Math.min(verseCount, Math.max(start, Number(match[2] ?? start)));
  return start >= 1 && start <= verseCount ? { start, end } : null;
}

function Chapter({ place, wantedVerses }: { place: Place; wantedVerses: string | null }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [book, setBook] = useState<string[][] | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [showPicker, setShowPicker] = useState(false);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>(() => getPracticePreferences().textSize);
  // Undefined while they are being looked up, null when they cannot be opened right now.
  const [related, setRelated] = useState<string[] | null | undefined>();
  const wantedRef = useRef<HTMLParagraphElement>(null);
  const staysPut = useRef(false);

  const verses = book?.[place.chapter - 1] ?? [];
  const label = placeLabel(place);
  const { previous, next } = neighbors(place);
  const size = TEXT_SIZES.find((s) => s.id === textSize) ?? TEXT_SIZES[1];
  const wantedStart = selectionFrom(wantedVerses, verses.length)?.start;
  // The panel belongs to the verses in the address, so choosing others closes it, and Back reopens it.
  const showsRelated = Boolean(related?.length && selection && rangeOf(selection) === wantedVerses && (state as { related?: boolean } | null)?.related);
  const lastChosen = selection ? verses.slice(0, selection.end).reduce((last, text, i) => (text ? i + 1 : last), 0) : 0;

  useEffect(() => {
    let isCurrent = true;
    setStatus('loading');
    void loadBook(place.book.code).then((chapters) => {
      if (!isCurrent) return;
      setBook(chapters);
      setStatus(chapters?.[place.chapter - 1] ? 'ready' : 'failed');
    });
    return () => {
      isCurrent = false;
    };
  }, [place.book.code, place.chapter, attempt]);

  // Arriving at a chapter: remember it, then start at the top, or at the verse that was asked for.
  useEffect(() => {
    if (status !== 'ready') return;
    saveReadingPlace({ code: place.book.code, chapter: place.chapter });
    setSelection(selectionFrom(wantedVerses, book?.[place.chapter - 1]?.length ?? 0));
    if (staysPut.current) {
      staysPut.current = false;
      return;
    }
    if (wantedRef.current) wantedRef.current.scrollIntoView({ block: 'center' });
    else window.scrollTo({ top: 0 });
  }, [status, book, place.book.code, place.chapter, wantedVerses]);

  const passage =
    book && selection
      ? buildPassage(
          { book: place.book.name, code: place.book.code, chapter: place.chapter, verseStart: selection.start, verseEnd: selection.end },
          book,
          Infinity,
        )
      : null;
  const reference = passage?.reference;

  useEffect(() => {
    setCopied(false);
    setSaved(Boolean(reference) && getSavedPassages().some((s) => s.passage?.reference === reference));
  }, [reference]);

  const [start, end] = [selection?.start, selection?.end];
  useEffect(() => {
    setRelated(undefined);
    if (!start || !end) return;
    let isCurrent = true;
    void relatedVerses(place.book.code, place.chapter, { start, end }).then((found) => {
      if (isCurrent) setRelated(found);
    });
    return () => {
      isCurrent = false;
    };
  }, [place.book.code, place.chapter, start, end]);

  function toggleRelated() {
    if (!selection) return;
    // The verses move into the address without moving the page, so that Back returns to them.
    staysPut.current = wantedVerses !== rangeOf(selection);
    navigate(readerPath(place, selection), { replace: true, state: { related: !showsRelated } });
  }

  /** The first tap chooses a verse, the next one reaches to another, and a tap inside lets go. */
  function chooseVerse(verse: number) {
    setSelection((current) => {
      if (!current) return { start: verse, end: verse };
      if (verse >= current.start && verse <= current.end) return null;
      return { start: Math.min(current.start, verse), end: Math.max(current.end, verse) };
    });
  }

  function handleSave() {
    if (!passage || saved) return;
    savePassage({ id: crypto.randomUUID(), passage, savedAt: new Date().toISOString() });
    setSaved(true);
    recordSignal({ signal: 'saved', passage });
  }

  async function handleShare() {
    if (!passage) return;
    const text = `${passage.text}\n${passage.reference} (World English Bible)`;
    try {
      if (navigator.share) {
        await navigator.share({ title: passage.reference, text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
      recordSignal({ signal: 'shared', passage });
    } catch {
      /* they closed the share sheet, or the browser refused the clipboard */
    }
  }

  function handleTextSize(id: TextSize) {
    setTextSize(id);
    savePracticePreferences({ textSize: id });
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="min-w-0">
          <button
            type="button"
            aria-expanded={showPicker}
            title="Choose a book and chapter"
            onClick={() => setShowPicker(!showPicker)}
            className="flex items-center gap-2 text-left text-2xl sm:text-3xl font-serif font-semibold text-foreground transition-colors hover:text-primary"
          >
            {label}
            <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform ${showPicker ? 'rotate-180' : ''}`} />
          </button>
        </h1>
        <div role="group" aria-label="Text size" className="flex shrink-0 items-center rounded-lg bg-muted p-0.5">
          {TEXT_SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={s.label}
              aria-pressed={size.id === s.id}
              onClick={() => handleTextSize(s.id)}
              className={`flex h-8 w-8 items-center justify-center rounded-md font-serif transition-all ${s.button} ${
                size.id === s.id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              A
            </button>
          ))}
        </div>
      </div>

      {showPicker && (
        <BiblePicker
          place={place}
          onPick={(picked) => {
            setShowPicker(false);
            navigate(readerPath(picked));
          }}
        />
      )}

      {status === 'loading' && (
        <div className="flex justify-center py-16" role="status" aria-label={`Opening ${label}`}>
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {status === 'failed' && (
        <div className="text-center py-12 space-y-3">
          <p className="text-sm text-foreground">{place.book.name} cannot be opened right now.</p>
          <p className="text-xs text-muted-foreground">Books you have read before stay on this device. This one needs a connection the first time.</p>
          <Button variant="outline" size="sm" onClick={() => setAttempt((a) => a + 1)}>Try Again</Button>
        </div>
      )}

      {status === 'ready' && (
        <article aria-label={label} className="space-y-1">
          {verses.map((text, i) => {
            const verse = i + 1;
            // A few numbers have no verse in this edition, because older manuscripts do not have it.
            if (!text) return null;
            const isChosen = Boolean(selection && verse >= selection.start && verse <= selection.end);
            return (
              <Fragment key={verse}>
              <p
                ref={verse === wantedStart ? wantedRef : undefined}
                data-testid={`verse-${verse}`}
                onClick={() => {
                  if (!window.getSelection()?.toString()) chooseVerse(verse);
                }}
                className={`-mx-2 cursor-pointer rounded-lg px-2 py-1 text-foreground transition-colors ${size.verse} ${
                  isChosen ? 'bg-primary/15' : 'hover:bg-muted/50'
                }`}
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <button
                  type="button"
                  aria-label={`Choose verse ${verse}`}
                  aria-pressed={isChosen}
                  className="mr-2 align-super font-sans text-xs font-semibold text-primary"
                >
                  {verse}
                </button>
                {text}
              </p>
              {showsRelated && verse === lastChosen && <RelatedVerses to={reference ?? label} references={related ?? []} />}
              </Fragment>
            );
          })}
        </article>
      )}

      <nav aria-label="Chapters" className="grid grid-cols-2 gap-3">
        {previous ? (
          <Button asChild variant="outline" className="justify-start gap-1.5">
            <Link to={readerPath(previous)}><ChevronLeft className="h-4 w-4" /> {placeLabel(previous)}</Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button asChild variant="outline" className="justify-end gap-1.5">
            <Link to={readerPath(next)}>{placeLabel(next)} <ChevronRight className="h-4 w-4" /></Link>
          </Button>
        )}
      </nav>

      {passage && (
        <div className="fixed bottom-24 left-3 right-24 z-40 md:bottom-6 md:left-72 md:right-32">
          <div className="mx-auto max-w-md rounded-xl border border-primary/30 bg-card/95 p-2 shadow-lg backdrop-blur-md animate-fade-in">
          <div className="flex items-center gap-1 pl-2">
            <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground" role="status">{passage.reference}</p>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleSave} aria-label={saved ? 'Saved' : 'Save passage'} title={saved ? 'Saved' : 'Save passage'}>
              {saved ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleShare} aria-label={copied ? 'Copied' : 'Share passage'} title={copied ? 'Copied' : 'Share passage'}>
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setSelection(null)} aria-label="Let go of these verses" title="Close">
              <X className="h-4 w-4" />
            </Button>
          </div>
          {related === null && (
            <p className="px-2 pb-1 text-xs text-muted-foreground">Related verses need a connection the first time.</p>
          )}
          {related && related.length > 0 && (
            <Button variant="outline" size="sm" aria-expanded={showsRelated} onClick={toggleRelated} className="mt-1 h-9 w-full gap-1.5 text-xs">
              <Link2 className="h-3.5 w-3.5 text-primary" />
              {showsRelated ? 'Close related verses' : `${related.length} related ${related.length === 1 ? 'verse' : 'verses'}`}
            </Button>
          )}
          </div>
        </div>
      )}
    </>
  );
}
