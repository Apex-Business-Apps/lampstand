/** What a phone shows on its lock screen while something is being read. */
export function updateMediaSession(title = 'Scripture Reflection') {
  if (typeof navigator !== 'undefined' && 'mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: 'TheLampStand',
        album: 'Scripture Companion',
        artwork: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      });
      navigator.mediaSession.playbackState = 'playing';
    } catch {
      // Ignored in unsupported or restricted environments
    }
  }
}

export function clearMediaSession() {
  if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
    try {
      navigator.mediaSession.playbackState = 'none';
    } catch {
      // Ignored
    }
  }
}
