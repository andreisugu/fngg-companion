<div align="center">

# 🎒 Fortnite.gg Locker & Sprites Importer

**Import your entire Fortnite locker and Sprites collection (owned + mastered across seasons) to [fortnite.gg](https://fortnite.gg) with one click.**

[![Install](https://img.shields.io/badge/Install-Userscript-22c55e?style=for-the-badge)](https://raw.githubusercontent.com/andreisugu/fngg-locker-importer/main/fngg-locker-importer.user.js)
[![Version](https://img.shields.io/badge/Version-4.4.0-f0db4f?style=for-the-badge)](CHANGELOG.md)
[![License](https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge)](LICENSE)

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/andreisugu)

Fork of [ItsReepze/fngg-locker-importer](https://github.com/ItsReepze/fngg-locker-importer) adding direct, 100% free Epic Games Sprites syncing.

No downloads. No `.exe` files. No password sharing. No paid third-party APIs. Runs entirely in your browser.

</div>

## ✨ Features

### Sprites Importer (added in this fork)
- **One-click Sprites sync (100% free, direct to Epic):** Reads your Sprites directly from Epic Games' Magpie inventory service using the exact same Epic Device Code login — no paid API keys, no relay servers
- **Owned + Mastered across all seasons:** Full support for **C7 S3 (`41`)**, **C7 S4 (`42`)**, **C7 MS (`43`)**, and **C8 S1 (`44`)**, syncing both Owned (`level=1`) and Mastered (`level=5`) status using `fortnite.gg`'s official `/api/sprites.json` map (with DOM fallback)
- **Low-maintenance future-season support:** Automatically picks up new mid-season sprites & variant names via `/api/sprites.json`; when a brand-new Fortnite season appears on `fortnite.gg/sprites`, checks [`sprites-config.json`](sprites-config.json) and safely extracts any newly published UUIDv4 module IDs from public community trackers (read-only, zero credentials sent), plus a manual **Extra Magpie module IDs** override in Settings
- **Fast, polite adaptive syncing:** Syncs changed sprites with a bounded 4-worker pool that automatically throttles down to sequential backoff on `429`/`5xx` and stops immediately on Cloudflare checks
- **Safe defaults & flexible settings:** Defaults to **Upgrade only** (adds missing owned sprites and upgrades owned → mastered without deleting manual edits), with an opt-in **Exact sync (remove missing)** toggle and **All Seasons / Active Season Filter** scope
- **Works anywhere on `/sprites`:** Handles your own `/sprites` page, Compare mode, and shared `/sprites?id=...` links, with live card updates, Cloudflare challenge protection, and a quick `Locker ↔ Sprites` panel switcher

### Free Cosmetics Auto-Complete (added in this fork)
- **One-click auto-mark on [`fortnite.gg/free-cosmetics`](https://fortnite.gg/free-cosmetics):** Adds an **Auto-mark owned as completed** button (both right under `Show completed` and in the side panel) that checks your `fortnite.gg` locker and marks every challenge where you already own all listed cosmetics
- **Include partials option:** Optional **Include partials** checkbox to also mark challenges where you own at least 1 of the listed cosmetics (safely skips challenges with no trackable cosmetic IDs and never un-marks already completed items)

### Locker & Site Tools (from upstream `ItsReepze/fngg-locker-importer`)
- **One-click locker import (8,000+ items):** Skins, pickaxes, emotes, wraps, banners, instruments, cars, LEGO kits, kicks, pets, and more — sorted by type and rarity
- **Locker comparison:** See how many items are new since your last import
- **Account stats panel:** V-Bucks, lifetime wins, account level, season history, purchases, gifts, Save the World, and Creative info
- **Selective import filter:** Exclude specific cosmetic types, rarities, or series
- **Filter presets:** Save, export, and reapply fortnite.gg filter views across Cosmetics, Locker, Most Used, and Wishlist
- **Clickable chapter filter:** Toggle all seasons of a chapter at once
- **Background locker check:** Optional notification when new cosmetics are detected
- **Wishlist tools:** Highlights owned items on your wishlist, clears owned items in one click, and alerts when a wishlisted item enters the shop
- **13 languages** (auto-detected from fortnite.gg), guided tour, built-in diagnostics & debug reports, and automatic token cleanup

## 🚀 Installation

1. **Install a userscript manager** (one-time setup):
   - Chrome / Edge / Brave: [Tampermonkey](https://www.tampermonkey.net/)
   - Firefox: [Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) or [Violentmonkey](https://violentmonkey.github.io/)
2. **Install this fork:** [Click here and press "Install"](https://raw.githubusercontent.com/andreisugu/fngg-locker-importer/main/fngg-locker-importer.user.js)
   *(If you previously installed upstream `ItsReepze/fngg-locker-importer`, disable or remove it so you don't see two panels.)*
3. **Open [fortnite.gg/locker](https://fortnite.gg/locker) or [fortnite.gg/sprites](https://fortnite.gg/sprites?season=all)** and follow the panel on the right side.

> **Chrome users:** If the panel does not appear, open the Tampermonkey extension settings and enable **"Allow User Scripts"** (required on Chrome Manifest V3), then reload the page.

> **Note:** Desktop browsers only (Windows, Mac, Linux). Mobile browsers do not reliably support userscript managers.

## ⚡ How it works

1. Open your **Locker** (`/locker`) or **Sprites** (`/sprites`) page while signed into fortnite.gg
2. Click **"Connect Epic Account"** in the panel and approve the login on **Epic's official website**
3. Click **"Import Locker"** or **"Import Sprites"**
4. Done! Your collection on fortnite.gg is updated

- **Locker import** reads your `athena` and `common_core` profiles directly from Epic, matches IDs against fortnite.gg's item map, compresses the diff, and opens fortnite.gg's native `?import=` flow.
- **Sprites import** exchanges your Epic session temporarily for an EOS token, queries Epic's Magpie inventory directly across all Sprite season modules, revokes the temporary PC session immediately in `finally`, diffs against your current `fortnite.gg/sprites` state, and sends polite same-origin `POST /sprites` updates for only the sprites that changed.

## 🔐 Is this safe?

Yes — see [SECURITY.md](SECURITY.md) for the full endpoint breakdown:

| | This script | Typical `.exe` tools |
|---|---|---|
| Download required | ❌ None, runs in your browser | ✔️ Runs an executable on your PC |
| Source code readable | ✔️ Single unobfuscated JS file | ❓ Often compiled or obfuscated |
| Password handling | ✔️ Never sees it (official Epic Device Code login) | ❓ Varies |
| Epic account permissions | ✔️ Read-only (zero write actions on Epic) | ❓ Varies |
| Data collection / third-party relays | ✔️ None, nothing leaves your browser to third parties | ❓ Varies |
| Session cleanup | ✔️ Temp PC token revoked immediately; Switch token revoked on logout / auto-logout | ❓ Varies |

⚠️ **Only install from this repository** (`andreisugu/fngg-locker-importer`) or the original upstream repository (`ItsReepze/fngg-locker-importer` for locker-only).

## ❓ FAQ

**Why does a big first-time Sprites import take a few seconds?**
Unlike `/locker`, `fortnite.gg/sprites` does not have a bulk `?import=` endpoint — each updated sprite has to be saved via its own `POST /sprites` request. The script uses a polite 4-worker pool with automatic backoff on rate limits (`429`/`5xx`) so a big initial catch-up takes ~5–15 seconds, and subsequent syncs only send changed sprites (~1 second).

**The Sprites import says Cloudflare verification is required.**
Toggle any single Sprite checkbox manually on `fortnite.gg/sprites`, complete the quick Cloudflare check if prompted, and click **Import Sprites** again.

**A new Fortnite season added Sprites before this script updated — can I sync them?**
Yes! Open **⚙ Settings → Sprites → Extra Magpie module IDs** and paste `season:uuid` (for example `45:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).

**The panel does not show up.**
Make sure Tampermonkey / Violentmonkey is installed and enabled, install from the raw link above, and reload fortnite.gg. On Chrome, enable **"Allow User Scripts"** in extension settings.

**The Epic login page did not open.**
Your popup blocker stopped it. Click the *"Login page didn't open? Click here"* link in the panel.

**The import button says the compression library is blocked.**
Allow `cdnjs.cloudflare.com` in your adblocker/network filter and reload.

**On Chrome it fails with a 403 or "fortnite.gg blocked the request".**
Open `chrome://extensions`, turn on **Developer mode** (top right), and reload fortnite.gg (or use Firefox).

**Why does the debug console show "backend items skipped" on Locker import?**
Your Epic profile contains quest trackers, tokens, and internal backend entries that aren't lockable cosmetics on fortnite.gg. That's completely normal.

**Something else is wrong.**
Open the debug console (**🐛 tab**), click **Run Diagnostics** and **📋 Copy report**, and paste it into a [GitHub issue](https://github.com/andreisugu/fngg-locker-importer/issues).

## 🙏 Credits

- **[ItsReepze](https://github.com/ItsReepze/fngg-locker-importer)** — original creator of `fngg-locker-importer` (MIT)
- **[thororen1234](https://github.com/thororen1234)** — locker comparison via `LockerItems`

## ❤️ Support

This tool is and stays 100% free and open source. If it saved you time, a ⭐ on this repository or a coffee on [Ko-fi](https://ko-fi.com/andreisugu) is always appreciated!

## 📜 License & Disclaimer

Released under the [MIT License](LICENSE).

This project is not affiliated with, endorsed by, or connected to Epic Games, Inc. or fortnite.gg. It is an unofficial, fan-made tool. Use at your own risk.
