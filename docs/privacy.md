# Does Affixsmith Plus+ collect my data?

No. There is no server of ours, and nothing about you is sent to us. Plus+ does work with your account on the trade site, so here is exactly how. [Türkçe](privacy.tr.md)

## How it uses your login

You log in on the official site, in your own browser. A small extension there takes what you ask for in the app, a search or a press on Travel to Hideout, and sends it from an open page of the trade site. The answer goes back to the app. The password and the cookies stay in the browser; the extension doesn't read them.

- It works on `pathofexile2.com` only and talks to no other computer. The app and the extension find each other on your own PC (`127.0.0.1`) and prove with a shared secret that they belong together.
- It passes on a fixed set of requests: search, listings, history, and Travel or message. Nothing else gets through.
- While a page of the trade site is open, it notes which limits the site names and whether a live search of yours found something.
- It can delete the cookies of the trade site, but only when you press the button for that and confirm it.

## What is kept on your PC

In `%APPDATA%\affixsmith-plus`: your key and settings, the secret that connects the browser, when searches and other requests were sent in the last hours, craft data, price lists and item pictures.

Not kept: your password, cookies, what you searched for, listings, names of sellers, your sales. The log in the settings is only in memory and is gone when the app closes.

## Deleting it

Settings > Log > "Delete all logs and data" removes the key, the settings and all data. In a connected browser it also logs you out of the trade site, deletes its cookies and removes the extension. The small window of the extension has the same button. Two things stay: the times of your last searches, for up to six hours, so that the limit of the site holds, and passwords that the browser itself has saved.

## Keys

A key holds the name we were given for you, a date and the code of your PC. That code is worked out from a number Windows gave itself; the number can't be worked out from it, and the app sends it nowhere. You pass it on yourself. The app checks the key on your PC.

With the number of the newest version, the app also reads which keys were taken back. That list has checksums only, no keys and no names. If it can't be read for 30 days, the app stays closed until it can. Keys are not stored on GitHub, and neither is the secret half that makes them. Every change is checked for both before it is uploaded.
