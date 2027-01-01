import { FETCH_SEED, askedWait, learn, readyAt, spend, type Limits, type Tier } from '../core/limits.ts'

/**
 * Keeps a live search within the limit of the site. The page of the trade site loads every new listing with a request of its own, as fast as they come in, and
 * goes on asking while the site says no: with an item many people list, that closes the site for five minutes, for searches by hand, too. Here such a request
 * waits for its turn. None is added and no answer is changed. The newest goes first, and what had to wait follows as soon as there is room, so no row of the page
 * stays at "Loading..." for good (0.37.10 let them go). What the player loads by hand never waits.
 * The first ones go right away. Then the rest of a long limit is spread over the time until it has room again: using it up in two minutes would leave the search
 * standing still for three.
 */
export const isListing = (url: string): boolean => /\/api\/trade2?\/fetch\//.test(url)
/** So many can wait; for each one more, the oldest is let go. Such a row is far down on the page. */
export const MOST = 200
/** After waiting so long (ms) a listing isn't news any more: it takes only half of the turns, so that a new one finds room. */
export const STALE = 30_000
/** Added (ms) to the end of a wait, since the site's clock and ours don't agree to the second. */
const MORE = 2000
/** From this window on (ms) a limit is a long one, and from HOURS on one of hours. */
const LONG = 60_000, HOURS = 3_600_000
/** The part of a long limit that a live search may use, the rest is for what is loaded by hand; and the part that goes without spreading. */
const PART = 0.85, AT_ONCE = 0.2, AT_ONCE_HOURS = 0.5
/**
 * After the page was loaded anew, or when something else asks the site, too, we only know how many requests it has counted, not when they were sent. Taking them
 * all for new would stop the search for five minutes (0.37.10 did). So one goes every so often (ms, at least), and its answer says how many are left; up to NEAR of the limit.
 */
const PROBE = 20_000, PROBE_MOST = 60_000, NEAR = 0.95

/** When the next one may go by a long limit. last: when the last one went. slow: so many times the distance. */
function turn(t: Tier, now: number, last: number, slow: number): number {
  const all = [...t.hits, ...(t.theirs ?? [])].filter((h) => h > now - t.window).sort((a, b) => a - b), cap = Math.max(1, Math.floor(t.max * PART)), left = cap - all.length
  const hours = t.window >= HOURS, unsure = (t.theirs ?? []).some((h) => h > now - t.window), near = Math.floor(t.max * NEAR) - all.length
  if (left <= 0) return unsure && near > 0 ? last + slow * Math.max(PROBE, hours ? t.window / near : Math.min(PROBE_MOST, t.window / near)) : all[-left]! + t.window
  if (all.length < cap * (hours ? AT_ONCE_HOURS : AT_ONCE)) return 0
  const gap = Math.max(0, all[0]! + t.window - last) / left
  return last + slow * (unsure && !hours ? Math.min(gap, PROBE) : gap)
}

export function createPace<W>(now: () => number) {
  const seed = FETCH_SEED()
  let limits: Limits = { ...seed, tiers: [...seed.tiers, { rule: 'Account', max: 6, window: 4000, hits: [] }] } // what the site wrote on 1 January 2027; its answers replace it
  let open = 0, last = -Infinity, line: { w: W; at: number }[] = []
  const until = (slow = 1) => {
    const t = now(), long = limits.tiers.filter((x) => x.window >= LONG)
    const at = Math.max(readyAt({ tiers: limits.tiers.filter((x) => x.window < LONG), until: limits.until }, t), ...long.map((x) => turn(x, t, last, slow)))
    return at > t ? at : 0
  }
  /** Until when the newest one that waits has to. */
  const mine = () => until(now() - line.at(-1)!.at < STALE ? 1 : 2)
  return {
    /** Does a new listing have to wait, for the limit or for those before it? */
    full: (): boolean => line.length > 0 || until() > 0,
    /** Hands back the one that is let go for it, if there is one. */
    wait(w: W): W | null { line.push({ w, at: now() }); return line.length > MOST ? line.shift()!.w : null },
    /** Nobody waits for them any more: the search was closed. */
    drop(): W[] { const all = line.map((x) => x.w); line = []; return all },
    /** How long (ms) until the next one that waits may go; null if none does. */
    left: (): number | null => (line.length ? Math.max(0, mine() - now()) : null),
    /** The next one that may go now, the newest first. */
    next: (): W | null => (line.length && !mine() ? line.pop()!.w : null),
    /** A request for listings goes out, whoever wanted it. */
    sent(): void { open++; last = now(); limits = spend(limits, last) },
    /** It was answered; status 0: it wasn't. */
    answered(status: number, get: (name: string) => string | null): void {
      open = Math.max(0, open - 1); if (!status) return
      const t = now(), had = limits.until; limits = learn(limits, (n) => get(n.toLowerCase()), t, open)
      if (limits.until > had) limits.until += MORE
      if (status === 429) limits.until = Math.max(limits.until, t + askedWait(get('retry-after'), t) + MORE)
    },
  }
}
