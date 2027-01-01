import { LINK, PORTS, mayGo, type Answer, type Ask, type Down, type Up } from '../plus/ways.ts'

/**
 * The extension's own side: keeps the line to Affixsmith Plus+ on this PC open and gives each request to a page of the trade site. The two know each other by
 * a secret that the app hands over once, after the player has agreed to it there; from then on each proves that it has it. No cookie or password is read.
 */
declare const chrome: any
const PAGE = 'https://pathofexile2.com/trade', bytes = new TextEncoder()
let line: WebSocket | null = null, sure = false, trying = false, nonce = '', signed = false
/** Live searches, by tab. */
const lives = new Map<number, number>()
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map((x) => x.toString(16).padStart(2, '0')).join('')
const fresh = () => hex(crypto.getRandomValues(new Uint8Array(16)))
const proof = async (secret: string, text: string) => hex(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', bytes.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), bytes.encode(text)))
const stored = async (): Promise<{ secret?: string; signed?: boolean; off?: boolean }> => chrome.storage.local.get(['secret', 'signed', 'off'])
const up = (m: Up) => { if (line?.readyState === WebSocket.OPEN) line.send(JSON.stringify(m)) }
const sum = () => up({ t: 'live', count: [...lives.values()].reduce((a, b) => a + b, 0) })
/** Switched off by the player in the small window: no line to the app, no request, and nothing of the site is passed on. Until it is read from the storage, it counts as off. */
let off = true
const known = stored().then((s) => { off = s.off === true; badge() })
const badge = () => { void chrome.action.setBadgeText({ text: off ? 'off' : sure ? 'on' : '' }); void chrome.action.setBadgeBackgroundColor({ color: off ? '#8a4a3d' : '#5d8f58' }) }
async function turn(to: boolean): Promise<void> {
  await known; await chrome.storage.local.set({ off: to }); off = to; if (off) { lives.clear(); line?.close(); line = null; sure = false }
  badge(); if (!off) await connect()
}

/** More than a player can press; a fault in the app can't get past it. */
let gone: number[] = []
const full = () => { const t = Date.now(); gone = gone.filter((x) => x > t - 60_000); if (gone.length >= 60) return true; gone.push(t); return false }

const tabs = async (): Promise<any[]> => chrome.tabs.query({ url: `${PAGE}*`, discarded: false, status: 'complete' })
const there = async (id: number): Promise<{ live: number } | null> => Promise.race([chrome.tabs.sendMessage(id, { t: 'there' }).catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), 1500))])
/** An open page of the trade site; if there is none, one is opened in the background. */
async function page(): Promise<number | null> {
  for (const t of await tabs()) if (await there(t.id)) return t.id
  const t = await chrome.tabs.create({ url: PAGE, active: false }); await chrome.tabs.update(t.id, { autoDiscardable: false }).catch(() => {})
  for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 250)); if (await there(t.id)) return t.id }
  return null
}
async function answer(a: Ask): Promise<Answer | null> {
  if (off || !mayGo(a) || full()) return null
  const id = await page(); return id === null || off ? null : await chrome.tabs.sendMessage(id, { t: 'go', ask: a }).catch(() => null)
}
async function heard(m: Down): Promise<void> {
  const own = line; if (off) return
  if (m.t === 'hi') {
    if (m.ext && m.ext !== chrome.runtime.getManifest().version && (await chrome.storage.local.get('tried')).tried !== m.ext) { await chrome.storage.local.set({ tried: m.ext }); chrome.runtime.reload(); return } // the app was updated and brought a newer extension: once, from its folder
    const s = await stored(); signed = s.signed === true; nonce = fresh()
    const mine = s.secret ? await proof(s.secret, `browser ${m.nonce}`) : null
    if (own === line) up({ t: 'hello', v: LINK, version: chrome.runtime.getManifest().version, nonce, proof: mine, signed })
  } else if (m.t === 'pair') {
    if ((await stored()).secret || !/^[0-9a-f]{64}$/.test(m.secret)) return // one that is known isn't replaced; the player can forget it in the small window of the extension
    await chrome.storage.local.set({ secret: m.secret }); sure = true; up({ t: 'paired' }); badge(); void greet()
  } else if (m.t === 'ok') {
    const s = (await stored()).secret; if (!s || m.proof !== await proof(s, `app ${nonce}`)) { own?.close(); return }
    sure = true; badge(); void greet()
  } else if (m.t === 'wipe' && sure) await wipe()
  else if (m.t === 'ask' && sure) { const a = await answer({ url: m.url, method: m.method, ...(m.body === undefined ? {} : { body: m.body }) }).catch(() => null); if (own === line) up({ t: 'answer', id: m.id, answer: a }) }
}
/** Everything that belongs to Plus+ in this browser: the login at the trade site with its cookies, what the extension has stored, and the extension itself. */
async function wipe(): Promise<void> {
  await chrome.browsingData.remove({ origins: ['https://pathofexile2.com', 'https://www.pathofexile.com'] }, { cookies: true, localStorage: true, indexedDB: true, cacheStorage: true, serviceWorkers: true }).catch(() => {})
  await chrome.storage.local.clear(); line?.close(); chrome.management.uninstallSelf()
}
async function greet(): Promise<void> { lives.clear(); for (const t of await tabs()) { const x = await there(t.id); if (x?.live) lives.set(t.id, x.live) } sum() }

/** Is the app open? A line that finds nobody is listed by the browser as an error of the extension, a plain question isn't. */
const open = (port: number): Promise<boolean> => fetch(`http://127.0.0.1:${port}/`, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(2000) }).then(() => true, () => false)
function attempt(port: number): Promise<WebSocket | null> {
  return new Promise((ok) => { let s: WebSocket; try { s = new WebSocket(`ws://127.0.0.1:${port}/affixsmith-plus`) } catch { ok(null); return } s.onopen = () => ok(s); s.onerror = () => ok(null); setTimeout(() => { if (s.readyState === WebSocket.CONNECTING) { s.close(); ok(null) } }, 2000) })
}
async function connect(): Promise<void> {
  await known; if (off || line || trying) return
  trying = true
  try {
    for (const p of PORTS) {
      const s = await open(p) ? await attempt(p) : null; if (!s) continue
      if (off) { s.close(); break }
      line = s; sure = false; const beat = setInterval(() => up({ t: 'ping' }), 20_000)
      s.onmessage = (e) => { let m: Down; try { m = JSON.parse(String(e.data)) as Down } catch { return } void heard(m) }
      s.onclose = () => { clearInterval(beat); if (line === s) { line = null; sure = false; badge() } }
      up({ t: 'ping' }); break
    }
  } finally { trying = false }
}
chrome.runtime.onMessage.addListener((m: any, from: any, done: (x: unknown) => void) => {
  if (from.id !== chrome.runtime.id) return false
  const ours = String(from.url).startsWith(chrome.runtime.getURL('')) // the small window, not a page of the site
  if (m?.t === 'state') { void known.then(stored).then((s) => done({ on: sure, met: !!s.secret, off })); void connect(); return true }
  if (m?.t === 'turn' && ours) { void turn(m.off === true).then(() => done(null)); return true }
  if (m?.t === 'forget' && ours) { void chrome.storage.local.remove(['secret', 'signed', 'tried']).then(() => { line?.close(); done(null) }); return true }
  if (m?.t === 'wipe' && ours) { const on = sure; up({ t: 'wipe' }); setTimeout(() => void wipe(), 400); done({ on }); return false }
  if (ours || !from.tab || off) return false
  void connect()
  if (m?.t === 'live') { if (m.count) lives.set(from.tab.id, m.count); else lives.delete(from.tab.id); if (sure) sum() }
  else if (m?.t === 'seen') { const on = m.status === 401 ? false : m.headers['x-rate-limit-account'] ? true : signed; if (on !== signed) { signed = on; void chrome.storage.local.set({ signed }) } if (sure) up({ t: 'seen', url: m.url, status: m.status, headers: m.headers }) }
  else if (m?.t === 'news' && sure) up({ t: 'news', body: m.body })
  return false
})
chrome.tabs.onRemoved.addListener((id: number) => { if (lives.delete(id) && sure) sum() })
chrome.alarms.create('line', { periodInMinutes: 0.5 }); chrome.alarms.onAlarm.addListener(() => void connect())
chrome.runtime.onStartup.addListener(() => void connect()); chrome.runtime.onInstalled.addListener(() => void connect())
void connect()
