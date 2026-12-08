<p align="center">
  <img src="icons/icon128.png" width="96" alt="LiveHop icon">
</p>

<h1 align="center">LiveHop – Scroll to Switch LIVEs</h1>

<p align="center">
  Hop between TikTok LIVE streams with your mouse wheel.<br>
  Works in Brave, Chrome, Edge and other Chromium browsers.
</p>

<p align="center">
  <img src="store/promo-marquee-1400x560.png" alt="LiveHop – switch TikTok LIVE streams with your mouse wheel">
</p>

## Why

On TikTok's LIVE discovery page (`tiktok.com/live`) the featured LIVE player has up/down arrows,
but the mouse wheel just scrolls the page behind it. LiveHop makes the wheel switch streams,
the way it already works in individual LIVE rooms.

## Features

- **Hover-only:** the wheel switches streams only while the cursor is over the featured LIVE player. Everywhere else the page scrolls normally.
- **Wheel down** = next LIVE, **wheel up** = previous LIVE.
- Works on the For You, Following and category tabs (`/live/...`).
- **One notch = one switch:** a 500 ms cooldown stops a fast flick from skipping several streams, and trackpad input is smoothed.
- Leaves native behavior alone: individual LIVE rooms (`/@user/live`), horizontal scrolling and `Ctrl` + wheel zoom are untouched.
- **Private and tiny:** no permissions beyond running on tiktok.com, no background script, no tracking, no network requests.
- English and Arabic UI.

![How it works](store/screenshot-1-how-it-works-1280x800.png)

## Install

### From a release (easiest)

1. Download `livehop-v1.1.0.zip` from the [latest release](../../releases/latest) and unzip it.
2. Open `brave://extensions` (or `chrome://extensions`, `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped folder.
5. Reload any open TikTok tab.

### From source

```bash
git clone https://github.com/LeerBox/livehop.git
```

Then follow steps 2–5 above and select the cloned `livehop` folder.

## Tuning

Edit the top of `content.js`:

| Setting       | Default | Meaning                                   |
| ------------- | ------- | ----------------------------------------- |
| `COOLDOWN_MS` | `500`   | Minimum time between two switches (ms)    |
| `THRESHOLD`   | `40`    | Wheel distance needed for one switch (px) |

After editing, click the reload icon on the extension card in your extensions page.

## How it works

`content.js` listens for wheel events in the capture phase. When the cursor is inside the featured
LIVE player, it cancels the page scroll and clicks TikTok's own previous/next arrow button.
The player is found by its structure (a column of two round arrow buttons inside the video box),
not by TikTok's auto-generated class names, so it survives most UI updates. A major redesign could
still break it. If that happens, please [open an issue](../../issues).

## Privacy

LiveHop collects no data at all. See the [privacy policy](https://leerbox.github.io/livehop/store/privacy-policy.html).

## License

[MIT](LICENSE)

---

LiveHop is an independent project and is not affiliated with, endorsed by, or sponsored by TikTok.
