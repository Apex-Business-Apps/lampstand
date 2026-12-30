// Every page chunk of the current build, written by scripts/inject-modulepreload.mjs into dist/.
// It lives outside sw.js so that sw.js ships exactly as written. Browsers compare imported scripts
// when they look for a new service worker, so a new build still refreshes the offline library.
self.BUILD_ASSETS = [];
self.BUILD_ID = '';
