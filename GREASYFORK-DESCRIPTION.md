Import your Fortnite **locker** and **Sprites collection** (owned + mastered across seasons) to fortnite.gg with **one click**. Free, open source (MIT), no downloads, no `.exe`, no password sharing, and no paid third-party APIs.

Fork of ItsReepze's `fngg-locker-importer`, extended with direct Epic Games Sprites syncing.

## What it does

- **Locker Import:** Imports all your cosmetics (skins, pickaxes, emotes, wraps, banners, instruments, cars, LEGO kits, kicks, pets, and more) to your fortnite.gg locker, sorted by type and rarity, with new-item comparison and selective filters.
- **Sprites Import:** Reads your Fortnite Sprites directly from Epic Games' Magpie inventory (C7 S3, C7 S4, C7 MS, C8 S1 + custom future-season module UUIDs in Settings) and syncs both Owned and Mastered status to `fortnite.gg/sprites`. Defaults to safe upgrade-only mode with an optional exact-sync toggle.
- **Free Cosmetics Auto-Complete:** Adds an **Auto-mark owned as completed** button (plus an **Include partials** toggle) on `fortnite.gg/free-cosmetics` to mark challenges where you already own all (or any) of the listed cosmetics.
- **Extras:** Account stats panel (V-Bucks, wins, season history), filter presets, clickable chapter filters, background locker check, wishlist tools, and 13 languages.

## Is this safe?

Yes. Login happens on Epic's **official** website (Device Code flow) — the script never sees your password.

- Strictly read-only on your Epic account (zero write actions).
- Temporary Epic PC tokens used for Sprites are revoked immediately after the fetch; Switch tokens expire in ~2 hours and are revoked on logout / auto-logout.
- No telemetry or third-party relay servers.
- Single unobfuscated file — every line is readable and auditable.

## How to use

1. Install this userscript in Tampermonkey or Violentmonkey
2. Open `fortnite.gg/locker` or `fortnite.gg/sprites` while signed into fortnite.gg
3. Click **Connect Epic Account**, approve on Epic, then click **Import Locker** or **Import Sprites**

Desktop browsers only (Chrome, Firefox, Edge, Brave on Windows, Mac, or Linux).

## Problems?

Open the debug console (🐛 tab), click **Run Diagnostics**, copy the report, and open an issue: https://github.com/andreisugu/fngg-locker-importer/issues

## Support

This tool is 100% free and open source. If it saved you time, you can support the fork on Ko-fi: https://ko-fi.com/andreisugu
