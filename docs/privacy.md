# Does Affixsmith Plus+ collect my data?

No. There is no server of ours, and nothing about you is sent to us. Plus+ does work with your account on the trade site, so here is exactly how. [Türkçe](privacy.tr.md)

## How it uses your login

You log in on the official site, in your own browser. A small extension there takes what you ask for in the app, a search or a press on Travel to Hideout, and sends it from an open page of the trade site. The answer goes back to the app. The password and the cookies stay in the browser; the extension doesn't read them.

- It works on `pathofexile2.com` only and talks to no other computer. The app and the extension find each other on your own PC (`127.0.0.1`) and prove with a shared secret that they belong together.
- It passes on a fixed set of requests: search, listings, history, and Travel or message. Nothing else gets through.
- While a page of the trade site is open, it notes which limits the site names and whether a live search of yours found something. While the site's limit is full, the new listings of a live search wait there before the page loads them. The extension adds no request for that.
- It can delete the cookies of the trade site, but only when you press the button for that and confirm it.

## What is kept on your PC

In `%APPDATA%\affixsmith-plus`: your settings, that you agreed to the text about the risk, what the last note said, the secret that connects the browser, when searches and other requests were sent in the last hours, craft data, price lists and item pictures.

Not kept: your password, cookies, what you searched for, listings, names of sellers, your sales. The log in the settings is only in memory and is gone when the app closes.

## Deleting it

Settings > Log > "Delete all logs and data" removes the settings and all data. In a connected browser it also logs you out of the trade site, deletes its cookies and removes the extension. The small window of the extension has the same button. Two things stay: the times of your last searches, for up to six hours, so that the limit of the site holds, and passwords that the browser itself has saved.

## Going back to the normal app

Settings > General > "Back to the normal Affixsmith" deletes the same things, with one difference: your shortcuts stay in `config.json`, so that you don't have to set them again if you return.

## The note the app reads

Every quarter of an hour the app reads one small file from GitHub: the newest version, and which parts that use your account are switched off for everybody. It is signed, so nobody else can write one. It can switch parts off and nothing more. The request tells GitHub your IP address, like any download, and tells us nothing. When the note can't be read for three days, those parts rest until it can.

There is no key and no registration. Versions up to 0.37.7 needed a key with a name in it; the new version deletes it from your PC when it starts.
