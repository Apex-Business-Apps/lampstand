/** Opens the JSON files that ship with the app. Each is loaded once, and only when it is asked for. */
const files = new Map<string, Promise<unknown[] | null>>();

/** The list in the file, or null when it cannot be opened right now. */
export function openShippedList<T>(path: string): Promise<T[] | null> {
  let file = files.get(path);
  if (!file) {
    file = fetch(path)
      .then((res) => (res.ok ? res.json() : null))
      .then((list: unknown) => (Array.isArray(list) ? list : null))
      .catch(() => null);
    files.set(path, file);
    // A failed load is forgotten, so the next ask tries again once the connection is back.
    void file.then((list) => {
      if (!list) files.delete(path);
    });
  }
  return file as Promise<T[] | null>;
}
