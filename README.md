<p align="center"><img src="assets/icon.png" alt="Affixsmith Plus+" width="112"></p>
<h1 align="center">Affixsmith Plus+</h1>
<p align="center"><b>Affixsmith with your own trade account.</b><br>Travel to Hideout, messages, your sales and live search, inside the app.</p>
<p align="center"><a href="#what-plus-adds">What it adds</a> · <a href="#set-it-up">Set it up</a> · <a href="#your-login-and-your-data">Your data</a> · <a href="#the-risk">The risk</a> · <a href="README.tr.md">Türkçe</a></p>

Plus+ is a separate edition. So many of you asked for a login that there is one now. It's free, open to everybody, and isn't for sale.
**GGG hasn't approved it, and it can put your account at risk. You use it on your own responsibility; we take none for what happens to your account.** [Read about the risk](#the-risk) first.
Looking for the normal app, without a login? That is [Affixsmith](https://github.com/ThirstyFishX/affixsmith).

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

1. Download `Affixsmith-Plus-Setup.exe` from the [latest release](https://github.com/ThirstyFishX/affixsmith-plus/releases/latest), and install it. Or press **Switch to Plus+** on the first page of the normal Affixsmith, which does that for you. Read the text about the risk and tick the three boxes if you agree.
2. Press the round button at the top right and follow the four steps. They add a small extension to Chrome, Edge or Brave.
3. Log in to the trade site in that browser, as always.

<p align="center"><img src="docs/plus-connect.png" alt="The page that connects the browser, step by step" width="400"></p>

If you use the normal Affixsmith already, your keys and settings are taken over. New versions install themselves, and the extension is updated along with the app.

**Turning it off:** click the extension in the browser and flip the switch. It does nothing until you switch it on again.

**Going back:** Settings > General > **Back to the normal Affixsmith** deletes everything of Plus+ except your shortcuts, logs you out of the trade site in the connected browser, removes the extension and opens the normal app. Plus+ itself stays installed until you remove it in the Windows settings.

## Your login and your data

- Your password is typed on the official site only. Plus+ doesn't see it, and it doesn't read cookies.
- There is no server of ours. We don't receive your name, your searches, your sales or anything else, so there's nothing of yours to steal from us or from this page.
- The extension only works on `pathofexile2.com` and only talks to the app on your own PC.
- Settings > Log lists what is kept on your PC and what the app has done. One button there deletes all of it, your login included.

### See for yourself

The extension is the only part that touches your login, so [its source is here](extension). Build it with `npm install` and `npm run build` and compare the result with the folder `browser-extension` of the installed app: it's the same, byte for byte. The source of the app itself isn't public. The normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith), which most of it comes from, is.

The app itself can only reach these addresses:

| Address | What for |
|---|---|
| `www.pathofexile.com` | Searches without your account |
| `web.poecdn.com` | Currency prices from GGG |
| `api.poe2scout.com` | Prices of uniques |
| `repoe-fork.github.io` | Pictures of items |
| `raw.githubusercontent.com` | Craft data, and a small signed note: the newest version, and what is switched off |
| `github.com` | A new version of the app |
| `release-assets.githubusercontent.com` | The same file, where GitHub keeps it |

More in [Privacy](docs/privacy.md).

## The risk

Plus+ uses your account through the same website you use yourself. GGG hasn't approved it. Its terms don't allow other programs access to your account without its permission, and it can restrict or close an account for that. We think the risk is low, but it isn't zero, and the more people use Plus+, the more it gets noticed.

**What happens to your account is your own responsibility.** You decide to use Plus+, you get it as it is, and the people who make it take no responsibility for the consequences. The app asks you to agree to that before it starts. If you don't, the normal [Affixsmith](https://github.com/ThirstyFishX/affixsmith) works without your account.

**Don't let a macro or another program press the buttons.** GGG forbids automation, and it can cost you your account. The app makes that harder on purpose: one press does one thing, a new listing of a live search can't be pressed in the first moment, its button stands somewhere else each time, and after five presses of Travel or Message in a minute there is a break of five minutes.

**We can switch parts off.** If Travel, live search, History or the searches with your account turn out to be a danger, we can stop that part for everybody without a new version. Every copy reads a small signed note for that each quarter of an hour. The note can only switch parts off; it can't make the app do anything, and it tells us nothing about you. If the app can't read it for three days, the parts that use your account rest until it can.

It reads no game memory, changes no game files and plays nothing for you.

---

<sub>The extension has the [MIT license](extension/LICENSE). What others made is listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). You get the program as it is, without any warranty. This product isn't affiliated with or endorsed by Grinding Gear Games in any way.</sub>
