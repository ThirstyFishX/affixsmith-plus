/**
 * What the app and the extension in the player's browser (src/browser) say to each other, and where a request may go. Both sides check it by themselves.
 */
/** Made from the "key" in the manifest: only this extension is let in. A web page or another extension can't claim to be it. */
export const EXTENSION = 'chrome-extension://cgcmnchiokmejcpgdnbjejhkplofgjmh'
export const PORTS = [38211, 38212, 38213] as const
export const LINK = 1
/** One request for the trade site. */
export interface Ask { url: string; method: 'GET' | 'POST'; body?: string }
/** Its answer: the status, the few headers about limits, and the text. */
export interface Answer { status: number; headers: Record<string, string>; body: string }
const API = 'https://pathofexile2.com/api/trade/'
const WAYS: readonly (readonly ['GET' | 'POST', RegExp])[] = [
  ['POST', /^(?:search|exchange)\/poe2\/[^/?#]+$/], ['GET', /^fetch\/[\w,.-]+(?:\?query=[\w%=-]+)?$/], ['GET', /^history\/poe2\/[^/?#]+$/], ['POST', /^whisper$/],
]
export const mayGo = (a: Ask): boolean => a.url.startsWith(API) && !a.url.includes('..') && WAYS.some(([m, r]) => m === a.method && r.test(a.url.slice(API.length))) && (a.body ?? '').length < 200_000 && (a.method === 'POST') === (a.body !== undefined)
/** The headers that are passed on. */
export const HEADERS = /^(?:x-rate-limit-[\w-]+|retry-after|content-type|cf-mitigated)$/
/** app -> extension */
export type Down = { t: 'hi'; v: number; nonce: string; /** The version of the extension that came with the app. */ ext?: string } | { t: 'pair'; secret: string } | { t: 'ok'; proof: string } | ({ t: 'ask'; id: number } & Ask) | { t: 'pong' } | /** Delete everything that belongs to Plus+ in the browser. */ { t: 'wipe' }
/** extension -> app. seen: something the page of the site asked for by itself; only its address, status and limits. news: an answer with what a live search found. */
export type Up = { t: 'hello'; v: number; version: string; nonce: string; /** null: never met. */ proof: string | null; signed: boolean } | { t: 'paired' } | { t: 'answer'; id: number; answer: Answer | null } | { t: 'ping' } | { t: 'live'; count: number } | { t: 'seen'; url: string; status: number; headers: Record<string, string> } | { t: 'news'; body: string } | /** The player has asked for that in the browser: now the PC too. */ { t: 'wipe' }
