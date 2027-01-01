import { createLive } from '../plus/live.ts'
import { HEADERS } from '../plus/ways.ts'

/**
 * Runs inside the page of the trade site and only listens: it notes that a live search is open, and what the page itself loads from the trade API. It sends
 * nothing to the site, changes no answer and presses nothing. page.ts, next to it, passes on what it says.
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
const get = window.fetch
window.fetch = function (this: unknown, ...a: Parameters<typeof fetch>) {
  const p = get.apply(this as Window, a), url = full(a[0])
  if (isApi(url)) { const id = `f${++nth}`; live.asked(id, url); p.then((r) => { const c = r.clone(); came(id, url, r.status, r.headers, () => c.text()) }, () => live.wants(id)) }
  return p
}
const { open, send } = XMLHttpRequest.prototype, where = new WeakMap<XMLHttpRequest, string>()
XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, ...a: unknown[]) { where.set(this, full(a[1])); return (open as (...x: unknown[]) => void).apply(this, a) } as typeof open
XMLHttpRequest.prototype.send = function (this: XMLHttpRequest, body) {
  const url = where.get(this) ?? ''
  if (isApi(url)) {
    const id = `x${++nth}`; live.asked(id, url)
    this.addEventListener('loadend', () => came(id, url, this.status, this.getAllResponseHeaders().split(/\r?\n/).filter(Boolean).map((l): [string, string] => { const i = l.indexOf(':'); return [l.slice(0, i).toLowerCase(), l.slice(i + 1).trim()] }), () => (this.responseType === 'json' ? JSON.stringify(this.response) : this.responseType === '' || this.responseType === 'text' ? this.responseText : '')), { once: true })
  }
  return send.call(this, body)
}
window.WebSocket = new Proxy(window.WebSocket, { construct(Real, a, made) {
  const s = Reflect.construct(Real, a, made) as WebSocket, id = `s${++nth}`, count = () => tell({ t: 'live', count: live.count() })
  if (live.opened(id, s.url)) { count(); s.addEventListener('message', (e) => live.message(id, typeof e.data === 'string' ? e.data : '')); s.addEventListener('close', () => { if (live.closed(id)) count() }) }
  return s
} })
