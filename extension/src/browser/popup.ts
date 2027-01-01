/** The small window behind the extension's button: is it connected, and a way to forget the connection. */
declare const chrome: any
const tr = navigator.language.startsWith('tr'), T = (en: string, own: string) => (tr ? own : en), at = (id: string) => document.getElementById(id)!
async function draw(): Promise<void> {
  const s = await chrome.runtime.sendMessage({ t: 'state' })
  toggle.checked = !s.off; at('turn').firstElementChild!.textContent = s.off ? T('Extension: off', 'Eklenti: kapalı') : T('Extension: on', 'Eklenti: açık')
  at('head').textContent = s.off ? T('Switched off', 'Kapatıldı') : s.on ? T('Connected to Affixsmith Plus+', 'Affixsmith Plus+ bağlı') : T('Not connected', 'Bağlı değil')
  at('text').textContent = s.off ? T('Does nothing until you switch it on again. Affixsmith Plus+ has no Travel, History or live search until then.', 'Yeniden açana kadar hiçbir şey yapmaz. O zamana kadar Affixsmith Plus+ içinde Travel, History ve live search çalışmaz.') : s.on ? T('Your password and cookies stay in the browser.', 'Şifren ve çerezlerin tarayıcıda kalır.') : T('Open Affixsmith Plus+ and go to "Connect your browser".', 'Affixsmith Plus+ programını aç, "Tarayıcını bağla" sayfasına git.')
  const b = at('forget') as HTMLButtonElement; b.hidden = s.on || !s.met; b.textContent = T('Forget the connection', 'Bağlantıyı unut')
}
const toggle = document.querySelector<HTMLInputElement>('#turn input')!
toggle.onchange = () => void chrome.runtime.sendMessage({ t: 'turn', off: !toggle.checked }).then(draw)
at('forget').onclick = () => void chrome.runtime.sendMessage({ t: 'forget' }).then(draw)
const wipe = at('wipe') as HTMLButtonElement, name = T('Delete login, cookies and everything', 'Girişi, çerezleri ve her şeyi sil'); wipe.textContent = name
let sure = false
wipe.onclick = async () => {
  if (!sure) {
    sure = true; const s = await chrome.runtime.sendMessage({ t: 'state' }); wipe.textContent = T('Yes, delete everything', 'Evet, hepsini sil'); at('sure').hidden = false
    at('sure').textContent = T('You are logged out of the trade site in this browser, its cookies are deleted and this extension removes itself. ', 'Bu tarayıcıda pazar sitesinden çıkarsın, sitenin çerezleri silinir, eklenti kendini kaldırır. ') + (s.on ? T('Affixsmith Plus+ on this PC deletes your settings and data too.', 'Bilgisayardaki Affixsmith Plus+ da ayarlarını ve verilerini siler.') : T('Affixsmith Plus+ is not open, so nothing is deleted on the PC. Open it first for that.', 'Affixsmith Plus+ açık değil, bilgisayardakiler silinmez. Onlar için önce programı aç.'))
  } else { wipe.disabled = true; void chrome.runtime.sendMessage({ t: 'wipe' }) }
}
at('version').textContent = `${T('Extension', 'Eklenti')} ${chrome.runtime.getManifest().version}`
void draw()
export {}
