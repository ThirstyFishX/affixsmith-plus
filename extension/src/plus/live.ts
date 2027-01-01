/**
 * A live search runs on the page of the trade site, where the player switched it on. The app sends nothing for it and asks nothing: it only looks at what the
 * page has received. The site says over an open line that there is something new, the page then loads the listing, and that answer is what the alert shows.
 */
export const isLine = (url: string): boolean => /^wss:\/\/(?:[\w-]+\.)*pathofexile2?\.com\/api\/trade2?\/live\//.test(url)
const isPage = (url: string): boolean => /^https:\/\/(?:[\w-]+\.)*pathofexile2?\.com\/api\/trade2?\/fetch\//.test(url)
/** So long (ms) after a message on the line a loaded page of listings belongs to it. */
const SOON = 8000

export function createLive(now: () => number) {
  const lines = new Set<string>(), pages = new Set<string>()
  /** Listings of a live search that haven't come yet: the page asks for one again when it fails, also long after the message. */
  const due = new Set<string>(), key = (url: string): string => /\/fetch\/([^?]*)/.exec(url)?.[1] ?? url
  let told = -Infinity
  return {
    count: (): number => lines.size,
    opened(id: string, url: string): boolean { if (!isLine(url)) return false; lines.add(id); return true },
    closed: (id: string): boolean => lines.delete(id),
    /** A message on a line. Only that there was one is used, not what it says. */
    message(id: string, text: string): void { if (lines.has(id) && !/^\s*\{"auth"/.test(text)) told = now() }, // the first one only says that the login is fine
    /** The page loads something. true: it is the news of a live search. */
    asked(id: string, url: string): boolean { if (!isPage(url) || !(due.has(key(url)) || (lines.size && now() - told < SOON))) return false; pages.add(id); due.add(key(url)); for (const s of [pages, due]) if (s.size > 500) s.delete(s.values().next().value!); return true }, // one that was let go while it waited is never answered
    /** It has come: asking for it once more is the player's doing. */
    came(url: string): void { due.delete(key(url)) },
    /** Is the answer to this request the news of a live search? */
    wants: (id: string): boolean => pages.delete(id),
    reset(): void { lines.clear(); pages.clear(); due.clear(); told = -Infinity },
  }
}
