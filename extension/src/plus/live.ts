import { readListing, type Listing } from '../core/listings.ts'

/**
 * A live search runs on the page of the trade site, where the player switched it on. The app sends nothing for it and asks nothing: it only looks at what the
 * page has received. The site says over an open line that there is something new, the page then loads the listing, and that answer is what the alert shows.
 */
export const isLine = (url: string): boolean => /^wss:\/\/(?:[\w-]+\.)*pathofexile2?\.com\/api\/trade2?\/live\//.test(url)
const isPage = (url: string): boolean => /^https:\/\/(?:[\w-]+\.)*pathofexile2?\.com\/api\/trade2?\/fetch\//.test(url)
/** So long (ms) after a message on the line a loaded page of listings belongs to it. */
const SOON = 8000

export function createLive(now: () => number) {
  const lines = new Set<string>(), pages = new Set<string>(), seen = new Set<string>()
  let told = -Infinity
  return {
    count: (): number => lines.size,
    opened(id: string, url: string): boolean { if (!isLine(url)) return false; lines.add(id); return true },
    closed: (id: string): boolean => lines.delete(id),
    /** A message on a line. Only that there was one is used, not what it says. */
    message(id: string, text: string): void { if (lines.has(id) && !/^\s*\{"auth"/.test(text)) told = now() }, // the first one only says that the login is fine
    /** The page loads something. true: it is the news of a live search. */
    asked(id: string, url: string): boolean { if (!lines.size || !isPage(url) || now() - told >= SOON) return false; pages.add(id); if (pages.size > 200) pages.delete(pages.values().next().value!); return true }, // one that was let go while it waited is never answered
    /** Is the answer to this request the news of a live search? */
    wants: (id: string): boolean => pages.delete(id),
    /** The listings in it that weren't shown yet. */
    news(body: unknown): Listing[] {
      const all = (body as { result?: unknown } | null)?.result, out: Listing[] = []
      for (const r of Array.isArray(all) ? all.slice(0, 20) : []) { const l = readListing(r); if (l && !l.gone && !seen.has(l.id)) { seen.add(l.id); out.push(l) } }
      while (seen.size > 1000) seen.delete(seen.values().next().value!)
      return out
    },
    reset(): void { lines.clear(); pages.clear(); told = -Infinity },
  }
}
