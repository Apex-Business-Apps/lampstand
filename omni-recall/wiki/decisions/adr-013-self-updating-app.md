# ADR-013: The App Updates Itself, and Never Interrupts

## Status: Accepted

## Decision
1. `vite.config.ts` gives each build an id, puts it in the code, and writes it to `/version.json`. That file, `/sw.js`, and `/precache-assets.js` are never cached.
2. `src/lib/pwa/appUpdates.ts` compares the two, brings the release in through the service worker, and reloads at a quiet moment.
3. Not quiet: any element marked `data-in-progress`, words in a field (unless it carries `data-kept`, because they are already saved), audio or speech, or a page read down more than 200 pixels. Leaving for another page ignores only the last.
4. One automatic reload per release every ten minutes, because a server may still send the old page while a release spreads.
5. A page of the older release keeps its files until a page of the newer one says it is running.
6. Recovery from a missing file replaces the app's code but never the saved books of the Bible, and removes nothing offline.

## Icons
Chrome on Android notices a changed icon address, may ask the person to confirm, and often waits for charging and Wi-Fi. iPhones keep the icon from the day the app was added. Sources, read as search extracts on 2026-12-30: https://developer.chrome.com/blog/improvements-to-web-app-updates, https://web.dev/articles/manifest-updates, https://bugs.webkit.org/show_bug.cgi?id=216197.

## Consequences
A new screen that holds something only in memory (a conversation, a draft without a field, a practice under way) must carry `data-in-progress` while it does. Store builds made with Capacitor carry their own files and update through the stores.
