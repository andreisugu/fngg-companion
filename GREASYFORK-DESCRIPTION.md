**Fortnite.gg Companion** — an all-in-one, 100% free browser companion for fortnite.gg. Import your **Locker**, sync your **Sprites** (owned + mastered across seasons) directly from Epic Games, auto-complete **Free Cosmetics**, manage your **Wishlist**, view **Account Stats**, and save **Filter Presets**.

Open source (MIT), no `.exe` downloads, no password sharing, and no paid third-party APIs. Based on ItsReepze's `fngg-locker-importer`.

## What it does

- **Locker Import (`/locker`):** Imports all your cosmetics (skins, pickaxes, emotes, wraps, banners, instruments, cars, LEGO kits, kicks, pets, and more) directly from Epic, sorted by type and rarity, with new-item comparison and selective filters.
- **Sprites Import (`/sprites`):** Reads your Fortnite Sprites directly from Epic Games' Magpie inventory (C7 S3, C7 S4, C7 MS, C8 S1 + automatic future-season support via `/api/sprites.json`, `sprites-config.json`, and safe community UUIDv4 discovery) and syncs both Owned and Mastered status with a fast adaptive 4-worker pool.
- **Free Cosmetics Auto-Complete (`/free-cosmetics`):** Adds a 1-click **Auto-mark owned as completed** button (plus an **Include partials** toggle) to mark challenges where you already own all (or any) of the listed cosmetics.
- **Extras:** Account stats panel (V-Bucks, wins, season history), filter presets, clickable chapter filters, background locker check, wishlist tools, and 13 languages.

## Is this safe?

Yes. Login happens on Epic's **official** website (Device Code flow) — the script never sees your password.

- Strictly read-only on your Epic account (zero write actions).
- Temporary Epic PC tokens used for Sprites are revoked immediately after the fetch; Switch tokens expire in ~2 hours and are revoked on logout / auto-logout.
- No telemetry or third-party relay servers.
- Single unobfuscated file — every line is readable and auditable.

## How to use

1. Install this userscript in Tampermonkey or Violentmonkey
2. Open `fortnite.gg/locker`, `fortnite.gg/sprites`, or `fortnite.gg/free-cosmetics` while signed into fortnite.gg
3. Connect your Epic account (only needed for Locker & Sprites) and click **Import Locker**, **Import Sprites**, or **Auto-mark owned as completed**

Desktop browsers only (Chrome, Firefox, Edge, Brave on Windows, Mac, or Linux).

## Problems?

Open the debug console (🐛 tab), click **Run Diagnostics**, copy the report, and open an issue: https://github.com/andreisugu/fngg-companion/issues

## Support

100% free and open source. If it saved you time, you can support the project on Ko-fi: https://ko-fi.com/andreisugu
