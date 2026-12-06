<div align="center">

# 🎮 Fortnite.gg Companion

**An all-in-one, 100% free browser companion for [fortnite.gg](https://fortnite.gg) — 1-click Locker import, direct Epic Sprites sync, Free Cosmetics auto-complete, Wishlist tools, Account Stats, and Filter Presets.**

[![Install from GreasyFork](https://img.shields.io/badge/Install-GreasyFork-670000?style=for-the-badge)](https://greasyfork.org/en/scripts/609431-fortnite-gg-companion)
[![Install Direct](https://img.shields.io/badge/Install-GitHub%20Raw-22c55e?style=for-the-badge)](https://raw.githubusercontent.com/andreisugu/fngg-companion/main/fngg-companion.user.js)
[![Version](https://img.shields.io/badge/Version-4.5.3-f0db4f?style=for-the-badge)](CHANGELOG.md)
[![License](https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge)](LICENSE)

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/andreisugu)

No `.exe` downloads · No password sharing · No paid third-party APIs · Single readable JavaScript file

</div>

---

## 📋 Overview

| Page on `fortnite.gg` | What Fortnite.gg Companion adds | Epic login needed? |
|---|---|---|
| **`/locker`** | 1-click full locker import (8,000+ cosmetics + banners), new-item diff, selective import filters, background check, Account Stats panel | Yes (Epic Device Code) |
| **`/sprites`** | Direct-to-Epic Sprites sync (Owned + Mastered across all seasons), adaptive fast sync, future-season auto-discovery | Yes (same Epic session) |
| **`/free-cosmetics`** | 1-click **Auto-mark owned as completed** button + **Include partials** option using your `fortnite.gg` locker | No (`fortnite.gg` login only) |
| **`/wishlist` & `/shop`** | Highlights owned items on your wishlist, clears owned wishlist items in 1 click, shop alerts for wishlisted items | Optional |
| **Cosmetics / Locker / Most Used / Wishlist** | Saveable & exportable Filter Presets + clickable Chapter headers to toggle all seasons at once | No |

---

## 🚀 Installation

1. **Install a userscript manager** (desktop Chrome, Firefox, Edge, or Brave):
   - Chrome / Edge / Brave: [Tampermonkey](https://www.tampermonkey.net/)
   - Firefox: [Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) or [Violentmonkey](https://violentmonkey.github.io/)
2. **Install Fortnite.gg Companion:**
   - [**Install from GreasyFork**](https://greasyfork.org/en/scripts/609431-fortnite-gg-companion) *(recommended)*
   - or [**Install directly from GitHub**](https://raw.githubusercontent.com/andreisugu/fngg-companion/main/fngg-companion.user.js)
3. **Open [fortnite.gg](https://fortnite.gg)** while signed into your `fortnite.gg` account — the Companion panel appears on the right (and inline tools appear automatically on `/free-cosmetics`).

> [!IMPORTANT]
> - **Upgrading from `fngg-locker-importer`?** Disable or uninstall the old script so you don't see two floating panels.
> - **Chrome / Edge / Brave users:** Enable **"Allow User Scripts"** (or **Developer mode**) in your Tampermonkey extension settings, then reload `fortnite.gg`.
> - **Desktop only:** Mobile browsers do not reliably support userscript managers.

---

## ✨ Features

### 🎒 Locker Importer (`/locker`)
- **Direct to Epic:** Reads your `athena` (cosmetics) and `common_core` (banners) profiles straight from Epic Games using the official Device Code login (`epicgames.com/activate`).
- **Smart sorting & filtering:** Automatically sorts cosmetics by type and rarity, lets you exclude specific types, rarities, or series before importing, and shows `+N new` vs already-in-locker counts.
- **Background locker check:** Optionally checks for newly unlocked cosmetics while `/locker` is open.

### ✨ Sprites Importer (`/sprites`)
- **100% free & direct to Epic Magpie:** Uses your existing Epic session (exchanged briefly for an EOS token, with the temporary PC token revoked immediately in `finally`) — zero paid API keys and zero third-party relay servers.
- **Owned + Mastered across all seasons:** Syncs **C7 S3 (`41`)**, **C7 S4 (`42`)**, **C7 MS (`43`)**, and **C8 S1 (`44`)** using `fortnite.gg`'s official `/api/sprites.json` map (with DOM fallback).
- **Safe defaults & flexible settings (`⚙`):**
  - **Seasons to sync:** `All Seasons` (default) or `Active Season Filter`.
  - **Upgrade only** (default) adds missing sprites and upgrades Owned → Mastered without touching manual ticks; opt-in **Exact sync** mirrors Epic completely (and never wipes seasons that failed to fetch).
  - **Fast adaptive sync:** Runs a bounded 4-worker `POST /sprites` pool that automatically throttles down on `429`/`5xx` and stops immediately if Cloudflare requests a check.
- **Built for low maintenance:** New mid-season sprites and brand-new variant names map automatically via `/api/sprites.json`. A daily PR-only GitHub Action checks for newly published season UUIDs and opens a PR against [`sprites-config.json`](sprites-config.json) for 1-click review — the userscript itself only reads your own `sprites-config.json` (zero third-party repos contacted at runtime), and you can also paste `season:uuid` directly into **Settings → Extra Magpie module IDs**.

### 🎁 Free Cosmetics Auto-Complete (`/free-cosmetics`)
- **One-click completion:** Adds an **Auto-mark owned as completed** button right under `Show completed` (and in the Companion side panel).
- **Include partials toggle:** By default marks challenges where you own **100%** of the listed cosmetics; toggle **Include partials** to also mark challenges where you own at least 1 cosmetic.
- **Native state sync:** Clicks `fortnite.gg`'s own `.mark-completed` handlers so `localStorage.fngg_freecosmetics` stays completely in sync, skips non-cosmetic boxes safely, and never un-marks already completed items.

### 📊 Account Stats, Wishlist & Quality-of-Life Tools
- **Account Stats panel (`📊`):** V-Bucks balance & estimated spend, lifetime wins, account level, season history, recent purchases, gifts, Save the World, and Creative island stats.
- **Wishlist tools:** Highlights already-owned items on `/wishlist`, lets you clear owned wishlist items in one click, and alerts when a wishlisted item is in the Item Shop.
- **Filter Presets (`📑`) & Chapter Toggle:** Save, import/export, and reapply `fortnite.gg` filter views; click any Chapter header on `fortnite.gg` filters to toggle all its seasons at once.
- **13 languages** (auto-detected from `fortnite.gg`), guided tour, and a **Debug Console (`🐛`)** with 1-click diagnostics & copyable bug reports.

---

## 🔐 Security & Privacy

Security comes first — see [SECURITY.md](SECURITY.md) for the complete endpoint & permission audit.

| Guarantee | Details |
|---|---|
| **Official Epic login only** | Uses Epic's Device Code flow on `epicgames.com` — the script never sees your password. |
| **Read-only on Epic Games** | Performs **zero write actions** on your Epic account (cannot buy items, gift, or edit settings). |
| **Active session revocation** | Temporary Epic PC tokens (used for Sprites) are revoked immediately in `finally`; Switch tokens expire in ~2 hours and are revoked on logout / auto-logout. |
| **No third-party relays** | Your Epic tokens and account IDs **only** go to `*.epicgames.com` and `api.epicgames.dev`. |
| **Hardened external reads** | Remote config reads only `andreisugu/fngg-companion/sprites-config.json` (zero credentials, zero third-party repos contacted by the browser script, strict UUIDv4 + denylist + null-prototype validation). |
| **100% auditable** | Everything lives in a single unobfuscated file: [`fngg-companion.user.js`](fngg-companion.user.js). |

> [!WARNING]
> Only install from [GreasyFork (`609431`)](https://greasyfork.org/en/scripts/609431-fortnite-gg-companion) or [`andreisugu/fngg-companion`](https://github.com/andreisugu/fngg-companion) (or [`ItsReepze/fngg-locker-importer`](https://github.com/ItsReepze/fngg-locker-importer) for the original locker-only script).

---

## ❓ FAQ

<details>
<summary><strong>Why does a big first-time Sprites import take a few seconds?</strong></summary>

Unlike `/locker`, `fortnite.gg/sprites` has no bulk `?import=` endpoint — each updated sprite must be saved via its own `POST /sprites` request. Companion uses a polite 4-worker pool with automatic backoff on `429`/`5xx`, so a big initial catch-up takes ~5–15 seconds and future syncs only send changed sprites (~1 second).
</details>

<details>
<summary><strong>What if a Sprites import says Cloudflare verification is required?</strong></summary>

Toggle any single Sprite checkbox manually on `fortnite.gg/sprites`, complete the quick Cloudflare check if shown, and click **Import Sprites** again.
</details>

<details>
<summary><strong>What happens when Epic releases new Sprites or a new Fortnite season?</strong></summary>

- **Mid-season sprites & new variant names:** Work automatically via `fortnite.gg/api/sprites.json`.
- **New Fortnite season:** A daily PR-only GitHub Action checks for new season Magpie module UUIDs and opens a PR against [`sprites-config.json`](sprites-config.json) for 1-click approval (no userscript update needed once merged). You can also paste `season:uuid` manually in **⚙ Settings → Sprites → Extra Magpie module IDs** anytime.
</details>

<details>
<summary><strong>Does Free Cosmetics Auto-Complete need an Epic login?</strong></summary>

No — it reads your already-imported `fortnite.gg` locker (`LockerItems`). Just be signed into `fortnite.gg` with an up-to-date locker.
</details>

<details>
<summary><strong>Why does Locker Debug show "backend items skipped"?</strong></summary>

Your Epic profile contains internal quest trackers, tokens, and vehicle/system entries that aren't lockable items on `fortnite.gg`. That's normal.
</details>

<details>
<summary><strong>On Chrome it fails with a 403 or the panel doesn't show up.</strong></summary>

Open `chrome://extensions`, enable **Developer mode** and Tampermonkey's **"Allow User Scripts"** toggle, then reload `fortnite.gg` (Firefox works out of the box).
</details>

---

## 🐛 Reporting Bugs

1. Open the Debug Console (**🐛 tab** on the side panel)
2. Click **Run Diagnostics**, then **📋 Copy report**
3. [Open an issue](https://github.com/andreisugu/fngg-companion/issues) and paste the report

---

## 🙏 Credits

- **[ItsReepze](https://github.com/ItsReepze/fngg-locker-importer)** — creator of the original `fngg-locker-importer` (MIT) that this companion is built upon
- **[thororen1234](https://github.com/thororen1234)** — locker comparison via `LockerItems`

---

## ❤️ Support

Fortnite.gg Companion is and stays **100% free and open source**. If it saved you time, a ⭐ on GitHub or a coffee on [Ko-fi](https://ko-fi.com/andreisugu) is always appreciated!

---

## 📜 License & Disclaimer

Released under the [MIT License](LICENSE).

This project is not affiliated with, endorsed by, or connected to Epic Games, Inc. or fortnite.gg. It is an unofficial, fan-made tool — use at your own risk.
