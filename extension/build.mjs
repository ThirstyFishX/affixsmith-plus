// npm install, then npm run build: makes the folder "built". It is the same, byte for byte, as browser-extension in the folder of the installed app.
import fs from 'node:fs'
import esbuild from 'esbuild'

await Promise.all(['worker', 'page', 'watch', 'popup'].map((f) => esbuild.build({ bundle: true, logLevel: 'warning', sourcemap: false, entryPoints: [`src/browser/${f}.ts`], outfile: `built/${f}.js`, platform: 'browser', format: 'iife', target: 'chrome120' })))
for (const f of ['manifest.json', 'popup.html']) fs.copyFileSync(`src/browser/${f}`, `built/${f}`)
fs.copyFileSync('icon.png', 'built/icon.png')
