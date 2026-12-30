# Free Improvements Roadmap

*Researched December 2026. Everything here is free to use and adds no ads, no paid tier, and no tracking.*

Sources were read on 29 December 2026. Items marked **confirm** need one more check before work starts.

## Done on this branch
- The whole Bible in public domain text, ready to be read offline.
- 376 days of Daily Light without a repeated verse, and a church year.
- A companion that hears the person, and never shows an unchecked quotation.

## Next, in order

| # | Improvement | Why it matters here | Free source | Size |
|---|---|---|---|---|
| 1 | **Read the Bible**: a page for any book and chapter, with search | A Scripture study app has no place to simply read. The text and the loader already ship | World English Bible, public domain: https://ebible.org/eng-web-c/copyright.htm | Small |
| 2 | **Cross references** beside each verse | The heart of study: Scripture opening Scripture | About 340,000 links, CC BY: https://www.openbible.info/labs/cross-references/ | Small |
| 3 | **Reminders that arrive when the app is closed** | Today's reminder works only while the app is open | Web Push, including Safari 18.4 and later: https://openpwa.net/reference/notifications/ios-safari-push/ | Medium |
| 4 | **Hebrew and Greek behind a word**: tap a word to see its root and meaning | Depth that is usually sold | STEPBible data, CC BY 4.0: https://github.com/STEPBible/STEPBible-Data | Medium |
| 5 | **Visio Divina**: pray with a painting of the day's passage | Beautiful, quiet, and rare in Bible apps | The Met Open Access, 492,000+ works, CC0: https://www.metmuseum.org/openaccess | Small |
| 6 | **Learn a verse by heart**, reviewed at widening intervals | Spaced review has good evidence for learning in general (effect size 0.74 across 29 studies, not specific to verses): https://link.springer.com/10.1007/s10648-020-09572-8 | No outside data needed | Small |
| 7 | **Reading plans at four days a week** | Kinder than a daily demand. The link between four or more days and life change is a correlation, not proof: https://www.backtothebible.org/research | No outside data needed | Medium |
| 8 | **Circle guides**: a shared passage and three questions for a Prayer Circle each week | Study together, which is what community means | The year library already holds the material | Medium |
| 9 | **Spanish, French, Tagalog, and more** | Serves people the app cannot reach today | Public domain Bibles: https://github.com/seven1m/open-bibles (**confirm** the licence of each text) | Medium |
| 10 | **Maps and places** | Makes the Gospels and Acts easier to picture | https://github.com/openbibleinfo/Bible-Geocoding-Data (**confirm** the licence) | Medium |
| 11 | **Dictation that never leaves the device** | Replaces a 23.5 MB runtime with a browser feature where it exists | https://developer.mozilla.org/docs/Web/API/SpeechRecognition/processLocally | Small |

## What the evidence says about the companion
- 14% of people in the American Bible Society's 2026 survey agreed that AI can help them understand the Bible, and 48% disagreed: https://www.americanbible.org/news/press-releases/articles/state-of-the-bible-2026-chapter-three/. The companion should stay a servant of the text, with the reading page at the center.
- One study found that unassisted language models misquote Scripture at least 15% of the time, and that looking up the reference instead gives exact text: https://apologistproject.org/scripture-quotation-in-generative-ai. That is how the companion now works.
- The Groq free tier lists 100 requests a day for each GPT-OSS model, for all users together: https://console.groq.com/docs/rate-limits. The offline companion will often be the one people meet.

## Owner decisions
1. **Analytics beacon.** The live site loads Cloudflare Web Analytics on every page while promising zero telemetry. Turn it off in the Cloudflare dashboard, or change the promise.
2. **NABRE and ESV text.** Both publishers set conditions and require a notice: https://www.usccb.org/offices/new-american-bible/permissions and https://www.crossway.org/permissions/. Ask for written permission, or move those entries to the public domain text. This needs qualified legal review.
3. **LICENSE file.** The site says open source. The public repository has no licence, so by default no one may reuse it.
4. **Streaks.** `MISSION.md` calls them strictly opt-in. The counter and the seven-day light are on by default, with Gentle Mode to turn them off.
5. **Ages.** The policy sets 13 and over, and Kids Corner invites children. Say that a parent uses it with them, or review the policy.

## What we will not do
No paid tier, no ads, no badges or leaderboards, no guilt after a missed day, and no verse that cannot be checked.
