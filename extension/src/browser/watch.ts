import { createLive } from '../plus/live.ts'
import { createPace, isListing } from '../plus/pace.ts'
import { HEADERS } from '../plus/ways.ts'

/**
 * Runs inside the page of the trade site and listens: it notes that a live search is open, and what the page itself loads from the trade API. It sends
 * nothing of its own, changes no answer and presses nothing. The one thing it does: what a live search of the page loads waits while the limit of the site is
 * full (pace.ts). page.ts, next to it, passes on what it says.
 */
const live = createLive(() => performance.now()), tell = (m: object) => window.postMessage({ affixsmith: m }, location.origin)
let nth = 0
const isApi = (url: string) => url.startsWith(`${location.origin}/api/trade/`)
const full = (u: unknown): string => { try { return new URL(u instanceof Request ? u.url : String(u), location.href).href } catch { return '' } }
/** Something from the API has arrived. */
function came(id: string, url: string, status: number, headers: Iterable<[string, string]>, text: () => Promise<string> | string): void {
  tell({ t: 'seen', url: url.slice(0, 300), status, headers: Object.fromEntries([...headers].filter(([k]) => HEADERS.test(k))) })
  if (live.wants(id) && status === 200) void Promise.resolve(text()).then((body) => { if (body.length < 2_000_000) tell({ t: 'news', body }) }).catch(() => {})
}
/** What a live search of the page wants to load while the limit of the site is full: it waits here for its turn. */
const pace = createPace<{ go: () => void; drop: () => void }>(() => performance.now())
let timer: ReturnType<typeof setTimeout> | undefined
function go(): void {
  clearTimeout(timer)
  for (let w = pace.next(); w; w = pace.next()) w.go()
  const ms = pace.left(); if (ms !== null) timer = setTimeout(go, Math.max(50, ms))
}
const hold = (send: () => void, drop = () => {}): void => { pace.wait({ go: send, drop })?.drop(); go() }
/** The page gives each request 15 seconds. That time starts when it is sent, or one that had to wait longer would be lost at its turn. */
const OWN = 15_000
const later = (a: Parameters<typeof fetch>): Parameters<typeof fetch> => (a[1]?.signal ? [a[0], { ...a[1], signal: AbortSignal.timeout(OWN) }] : a)
/** The page itself has no use for it any more, other than that the time was up. */
const unwanted = (a: Parameters<typeof fetch>): boolean => !!a[1]?.signal?.aborted && a[1].signal.reason?.name !== 'TimeoutError'
const get = window.fetch
window.fetch = function (this: unknown, ...a: Parameters<typeof fetch>) {
  const url = full(a[0]); if (!isApi(url)) return get.apply(this as Window, a)
  const id = `f${++nth}`, news = live.asked(id, url), list = isListing(url)
  const send = (a: Parameters<typeof fetch>) => {
    if (list) pace.sent()
    const p = get.apply(this as Window, a)
    p.then((r) => { if (news && r.ok) live.came(url); if (list) pace.answered(r.status, (n) => r.headers.get(n)); const c = news && r.ok ? r.clone() : null; came(id, url, r.status, r.headers, () => c?.text() ?? '') }, () => { if (list) pace.answered(0, () => null); live.wants(id) })
    return p
  }
  return news && pace.full() ? new Promise<Response>((ok, no) => { const end = () => { live.wants(id); no(new DOMException('let go while it waited', 'AbortError')) }; hold(() => { if (unwanted(a)) end(); else void send(later(a)).then(ok, no) }, end) }) : send(a)
}
const { open, send } = XMLHttpRequest.prototype, where = new WeakMap<XMLHttpRequest, { url: string; later: boolean }>()
XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, ...a: unknown[]) { where.set(this, { url: full(a[1]), later: a[2] !== false }); return (open as (...x: unknown[]) => void).apply(this, a) } as typeof open
XMLHttpRequest.prototype.send = function (this: XMLHttpRequest, body) {
  const at = where.get(this), url = at?.url ?? ''
  if (!at || !isApi(url)) return send.call(this, body)
  const id = `x${++nth}`, news = live.asked(id, url), list = isListing(url)
  const real = () => {
    if (list) pace.sent()
    this.addEventListener('loadend', () => {
      if (list) pace.answered(this.status, (n) => this.getResponseHeader(n))
      if (news && this.status === 200) live.came(url)
      came(id, url, this.status, this.getAllResponseHeaders().split(/\r?\n/).filter(Boolean).map((l): [string, string] => { const i = l.indexOf(':'); return [l.slice(0, i).toLowerCase(), l.slice(i + 1).trim()] }), () => (this.responseType === 'json' ? JSON.stringify(this.response) : this.responseType === '' || this.responseType === 'text' ? this.responseText : ''))
    }, { once: true })
    send.call(this, body)
  }
  if (news && at.later && pace.full()) hold(() => { if (where.get(this) === at && this.readyState === 1) real() }) // unless the page has used it for something else since
  else real()
}
window.WebSocket = new Proxy(window.WebSocket, { construct(Real, a, made) {
  const s = Reflect.construct(Real, a, made) as WebSocket, id = `s${++nth}`, count = () => tell({ t: 'live', count: live.count() })
  if (live.opened(id, s.url)) { count(); s.addEventListener('message', (e) => live.message(id, typeof e.data === 'string' ? e.data : '')); s.addEventListener('close', () => { if (live.closed(id)) { count(); if (!live.count()) for (const w of pace.drop()) w.drop() } }) }
  return s
} })
