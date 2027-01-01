<p align="center"><img src="assets/icon.png" alt="Affixsmith Plus+" width="112"></p>
<h1 align="center">Affixsmith Plus+</h1>
<p align="center"><b>Affixsmith with your own trade account.</b><br>Travel to Hideout, messages, your sales and live search, inside the app.</p>
<p align="center"><a href="#what-plus-adds">What it adds</a> · <a href="#set-it-up">Set it up</a> · <a href="#your-login-and-your-data">Your data</a> · <a href="#the-risk">The risk</a> · <a href="README.tr.md">Türkçe</a></p>

Plus+ is a separate edition for invited players. You need a key to open it, made for your PC. It costs nothing, and it isn't for sale.
Looking for the normal app, without a login and open to everybody? That is [Affixsmith](https://github.com/ThirstyFishX/affixsmith).

## What Plus+ adds

| | Affixsmith | Plus+ |
|---|---|---|
| Price check, crafting help, stash prices, loot filter, campaign guide | ✓ | ✓ |
| Searches the trade site allows in six hours | 300 | 600, with your login |
| Travel to Hideout and a message to the seller | on the website | in the app |
| History of your sales | on the website | in the app |
| A live search of yours finds something | on the website | a note over the game, with Travel to Hideout under it |
| Login | none | your own browser |

<p align="center"><img src="docs/plus-history.png" alt="The list of your sales, one of them opened" width="400"></p>

One press does one thing. Plus+ never travels, writes or buys on its own.
Everything the two editions share is explained in the [list of features](https://github.com/ThirstyFishX/affixsmith/blob/main/docs/features.md).

## Set it up

1. Download `Affixsmith-Plus-Setup.exe` from the [latest release](https://github.com/ThirstyFishX/affixsmith-plus/releases/latest), and install it. It shows the code of your PC. Send that to whoever invited you, and enter the key you get back.
2. Press the round button at the top right and follow the four steps. They add a small extension to Chrome, Edge or Brave.
3. Log in to the trade site in that browser, as always.

<p align="center"><img src="docs/plus-connect.png" alt="The page that connects the browser, step by step" width="400"></p>

If you use the normal Affixsmith already, your keys and settings are taken over. New versions install themselves, and the extension is updated along with the app.

**Turning it off:** click the extension in the browser and flip the switch. It does nothing until you switch it on again.

## Your login and your data

- Your password is typed on the official site only. Plus+ doesn't see it, and it doesn't read cookies.
- There is no server of ours. We don't receive your name, your searches, your sales or anything else, so there's nothing of yours to steal from us or from this page.
- The extension only works on `pathofexile2.com` and only talks to the app on your own PC.
- Settings > Log lists what is kept on your PC and what the app has done. One button there deletes all of it, your key and login included.
- Keys aren't stored here, and neither are names. A key that was taken back is listed by a checksum that says nothing about its owner.

### See for yourself

The extension is the only part that touches your login, so [its source is here](extension). Build it with `npm install` and `npm run build` and compare the result with the folder `browser-extension` of the installed app: it's the same, byte for byte. The source of the app itself isn't public. The normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith), which most of it comes from, is.

The app itself can only reach these addresses:

| Address | What for |
|---|---|
| `www.pathofexile.com` | Searches without your account |
| `web.poecdn.com` | Currency prices from GGG |
| `api.poe2scout.com` | Prices of uniques |
| `repoe-fork.github.io` | Pictures of items |
| `raw.githubusercontent.com` | Craft data, and the number of the newest version |
| `github.com` | A new version of the app |
| `release-assets.githubusercontent.com` | The same file, where GitHub keeps it |

More in [Privacy](docs/privacy.md).

## The risk

Plus+ uses your account through the same website you use yourself. GGG hasn't approved it, and nobody can promise that it has no consequences for an account. The app says so before you start, and you decide.
It reads no game memory, changes no game files and plays nothing for you.

---

<sub>The extension has the [MIT license](extension/LICENSE). What others made is listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). You get the program as it is, without any warranty. This product isn't affiliated with or endorsed by Grinding Gear Games in any way.</sub>
