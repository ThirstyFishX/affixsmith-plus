/**
 * Travel to Hideout and messages. With a login the site sends a signed ticket with every listing; its own page sends that ticket back when the player presses
 * the button, and the site does the rest: it moves the character or writes to the seller. The app does the same, once per press and never by itself.
 * Tickets stay in the main process. The window only knows the number of a listing.
 */
export type Deal = 'travel' | 'message'
export type DealAnswer = { ok: true } | { ok: false; why: 'old' | /** Switched off for everybody by the note (updates.ts). */ 'off' | /** The note couldn't be read for days. */ 'unread' | /** The live search found it only just now. */ 'early' | /** More presses in a minute than the app lets through. */ 'fast' | /** Many want it: the site asks for a second press. */ 'demand' | 'wait' | 'again' | 'login' | 'check' | 'refused' | /** The site doesn't allow it (403); the reason is only in its text. */ 'barred' | 'error' | 'press'; /** What the site wrote. */ text?: string; until?: number }
const FIELD: Record<Deal, string> = { travel: 'hideout_token', message: 'whisper_token' }
type Any = Record<string, any>
const isTicket = (x: unknown): x is string => typeof x === 'string' && x.length > 20 && x.length < 4000 && /^[\w.=+/-]+$/.test(x)
export const canDo = (listing: Any | undefined): Deal[] => (['travel', 'message'] as const).filter((k) => isTicket(listing?.[FIELD[k]]))
/** When a ticket runs out (ms), if it says so itself. */
const ends = (t: string): number => { try { const e = Number(JSON.parse(Buffer.from(t.split('.')[1] ?? '', 'base64url').toString('utf8')).exp); return e > 0 ? e * 1000 : Infinity } catch { return Infinity } }

export const DEALS_LONGEST = 21_600_000
/**
 * The app's own brake, far below the site: a player looks at a listing before going there, a program that presses by itself doesn't. Whoever presses more often
 * than this in a minute waits for REST.
 */
const QUICK = 5, REST = 5 * 60_000
export function createBrake(now: () => number) {
  let mine: number[] = [], until = 0
  return {
    /** When the next press goes through; 0: now. The press that is too much starts the rest, and pressing on doesn't make it longer. */
    held(): number { const t = now(); if (until > t) return until; mine = mine.filter((x) => x > t - 60_000); if (mine.length < QUICK) return 0; return until = t + REST },
    sent(): void { mine.push(now()) },
  }
}
/** A new listing of a live search can only be pressed after this time, a different one each time (ms). Long enough to see what it is. */
export const LOOK = [1200, 2600] as const

/** The site: 15 in a minute, 75 in ten, 300 in an hour, 900 in six (1 January 2027). Presses on its own page count there, too. */
const LIMITS: readonly (readonly [max: number, ms: number])[] = [[12, 60_000], [60, 600_000], [250, 3_600_000], [750, DEALS_LONGEST]]
export function dealFree(sent: readonly number[], now: number): number {
  let until = 0
  for (const [max, ms] of LIMITS) { const inside = sent.filter((t) => t > now - ms).sort((a, b) => a - b); if (inside.length >= max) until = Math.max(until, inside[inside.length - max]! + ms + 1000) }
  return until
}
const MOST = 400, AGAIN = 10_000
export function createDeals(now: () => number) {
  const tickets = new Map<string, Partial<Record<Deal, string>>>(), done = new Map<string, number>(), again = new Map<string, string>()
  return {
    /** An answer of the site with listings in it. */
    note(result: unknown): void {
      if (!Array.isArray(result)) return
      for (const r of result as (Any | null)[]) {
        if (typeof r?.id !== 'string' || !r.listing) continue
        const own = Object.fromEntries(canDo(r.listing).map((k) => [k, r.listing[FIELD[k]]])); tickets.delete(r.id); for (const k of ['travel', 'message']) again.delete(`${k} ${r.id}`); if (Object.keys(own).length) tickets.set(r.id, own)
      }
      while (tickets.size > MOST) tickets.delete(tickets.keys().next().value!)
    },
    /** The ticket for one press. The same press twice in ten seconds counts once. */
    take(id: string, kind: Deal): { ticket: string; /** From the answer to the first press, if the site asked for a second one. */ more?: string } | { why: 'old' | 'again' } {
      const t = tickets.get(id)?.[kind], key = `${kind} ${id}`
      if (!t || ends(t) < now() + 1000) return { why: 'old' }
      const more = again.get(key); again.delete(key)
      if (!more && now() - (done.get(key) ?? -Infinity) < AGAIN) return { why: 'again' }
      done.set(key, now()); return more ? { ticket: t, more } : { ticket: t }
    },
    /** The site asked for a second press; the player makes it or doesn't. */
    second(id: string, kind: Deal, more: string): void { again.set(`${kind} ${id}`, more) },
    clear(): void { tickets.clear(); done.clear(); again.clear() },
  }
}
