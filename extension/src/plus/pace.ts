import { FETCH_SEED, askedWait, learn, readyAt, spend, type Limits } from '../core/limits.ts'

/**
 * Keeps a live search within the limit of the site. The page of the trade site loads every new listing with a request of its own, as fast as they come in, and
 * goes on asking while the site says no: with an item many people list, that closes the site for five minutes, for searches by hand, too. Here such a request
 * waits for its turn. None is added and no answer is changed; of those that have to wait, only the newest are still sent. What the player loads by hand never waits.
 */
export const isListing = (url: string): boolean => /\/api\/trade2?\/fetch\//.test(url)
/** So many can wait; for each one more, the oldest is let go. */
export const MOST = 5
/** After waiting so long (ms) a listing is most likely sold. It is let go if a newer one waits, too. */
export const STALE = 30_000
/** Added (ms) to the end of a wait, since the site's clock and ours don't agree to the second. */
const MORE = 2000

export function createPace<W>(now: () => number) {
  const seed = FETCH_SEED()
  let limits: Limits = { ...seed, tiers: [...seed.tiers, { rule: 'Account', max: 6, window: 4000, hits: [] }] } // what the site wrote on 1 January 2027; its answers replace it
  let open = 0, line: { w: W; at: number }[] = []
  const until = () => { const at = readyAt(limits, now()); return at > now() ? at : 0 }
  return {
    /** Does a new listing have to wait, for the limit or for those before it? */
    full: (): boolean => line.length > 0 || until() > 0,
    wait(w: W): void { line.push({ w, at: now() }); if (line.length > MOST) line.shift() },
    /** How long (ms) until the next one that waits may go; null if none does. */
    left: (): number | null => (line.length ? Math.max(0, until() - now()) : null),
    /** The next one that may go now, the newest first. */
    next(): W | null {
      if (!line.length || until()) return null
      const last = line.pop()!; line = line.filter((x) => now() - x.at < STALE); return last.w
    },
    /** A request for listings goes out, whoever wanted it. */
    sent(): void { open++; limits = spend(limits, now()) },
    /** It was answered; status 0: it wasn't. */
    answered(status: number, get: (name: string) => string | null): void {
      open = Math.max(0, open - 1); if (!status) return
      const t = now(), had = limits.until; limits = learn(limits, (n) => get(n.toLowerCase()), t, open)
      if (limits.until > had) limits.until += MORE
      if (status === 429) limits.until = Math.max(limits.until, t + askedWait(get('retry-after'), t) + MORE)
    },
  }
}
