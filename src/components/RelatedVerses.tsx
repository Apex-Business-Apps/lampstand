import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { pathToReference } from '@/lib/reader';
import { openPassage } from '@/lib/scripture';

/** The verses themselves, not only their names, so that they can be read side by side. */
export function RelatedVerses({ to, references }: { to: string; references: string[] }) {
  const [texts, setTexts] = useState<Record<string, string | null>>({});

  useEffect(() => {
    let isCurrent = true;
    setTexts({});
    for (const reference of references) {
      void openPassage(reference).then((passage) => {
        if (!isCurrent) return;
        // A long passage opens only in part here, and says so, for those who hear it read as well.
        const text = passage && (passage.reference === reference ? passage.text : `${passage.text} ... continues to the end of ${reference}`);
        setTexts((all) => ({ ...all, [reference]: text }));
      });
    }
    return () => {
      isCurrent = false;
    };
  }, [references]);

  return (
    <section aria-label={`Verses related to ${to}`} className="my-3 rounded-xl border border-primary/20 bg-card p-4 space-y-3 animate-fade-in shadow-lg">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-primary">Scripture on Scripture</h2>
      <ul className="space-y-2">
        {references.map((reference) => (
          <li key={reference}>
            <Link
              to={pathToReference(reference) ?? '/read'}
              className="block rounded-lg border border-border bg-background/60 p-3 transition-colors hover:border-primary/40"
            >
              <p className="text-sm font-medium text-primary">{reference}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground line-clamp-4">
                {texts[reference] === undefined ? '...' : texts[reference] ?? 'This book needs a connection the first time it is opened.'}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        Links between verses from{' '}
        <a
          href="https://www.openbible.info/labs/cross-references/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          OpenBible.info
        </a>
        ,{' '}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          CC BY 4.0
        </a>
        . Only the strongest are shown.
      </p>
    </section>
  );
}
