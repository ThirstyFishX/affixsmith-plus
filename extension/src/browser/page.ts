import { HEADERS, mayGo, type Answer, type Ask } from '../plus/ways.ts'

/** Next to the page of the trade site: sends what the player asked for in the app, from this page and with the login the browser has here, and hands on what watch.ts heard. */
declare const chrome: any
let live = 0
const up = (m: object) => { try { void chrome.runtime.sendMessage(m).catch(() => {}) } catch { /* the extension was updated; this page belongs to the old one */ } }
addEventListener('message', (e) => {
  const m = e.source === window && e.origin === location.origin ? e.data?.affixsmith : null
  if (m?.t === 'live' && Number.isInteger(m.count)) { live = m.count; up({ t: 'live', count: live }) }
  else if (m?.t === 'seen' && typeof m.url === 'string' && typeof m.status === 'number') up({ t: 'seen', url: m.url, status: m.status, headers: m.headers ?? {} })
  else if (m?.t === 'news' && typeof m.body === 'string') up({ t: 'news', body: m.body })
})
async function go(a: Ask): Promise<Answer | null> {
  if (!mayGo(a)) return null
  const r = await fetch(a.url, { method: a.method, credentials: 'include', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15_000), headers: { Accept: 'application/json', ...(a.body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(a.url.endsWith('/whisper') ? { 'X-Requested-With': 'XMLHttpRequest' } : {}) }, ...(a.body === undefined ? {} : { body: a.body }) })
  return { status: r.status, headers: Object.fromEntries([...r.headers].filter(([k]) => HEADERS.test(k))), body: await r.text() }
}
chrome.runtime.onMessage.addListener((m: any, from: any, done: (x: unknown) => void) => {
  if (from.id !== chrome.runtime.id) return false
  if (m?.t === 'there') { done({ live }); return false }
  if (m?.t === 'go') { void go(m.ask).then(done, () => done(null)); return true }
  return false
})
up({ t: 'live', count: 0 })
