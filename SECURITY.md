# Security Policy

## What Fortnite.gg Companion can and cannot do

- **Official Epic login only:** Authentication happens exclusively on Epic's website via the official Device Code flow (`epicgames.com/activate`). This script never sees or stores your Epic password.
- **Read-only on Epic Games:** The script only reads your Fortnite locker (`athena` / `common_core`), account stats, and Sprites collection (Epic Magpie inventory). It performs zero write actions on your Epic account — it cannot make purchases, gift items, or modify Epic account settings.
- **Short-lived tokens with active revocation:**
  - The temporary Epic PC session used to request an EOS token for Magpie Sprites is revoked immediately in a `finally` block (`DELETE /account/api/oauth/sessions/kill/...`), even if a request fails.
  - Your Epic Switch session expires automatically after ~2 hours and is revoked and cleared on manual logout or auto-logout (enabled by default).
- **Scoped writes on fortnite.gg only:** Writes on `fortnite.gg` only happen when you explicitly trigger them:
  - **Import Locker** opens `fortnite.gg`'s `?import=` flow for your locker.
  - **Import Sprites** sends same-origin `POST /sprites` updates for your Sprites collection.
  - **Auto-mark owned as completed** (on `/free-cosmetics`) clicks `fortnite.gg`'s own `.mark-completed` buttons to update `localStorage.fngg_freecosmetics`.
  - **Clear owned** (in Account Stats) removes already-owned items from your `fortnite.gg` wishlist after confirmation.
- **No third-party relays or analytics:** Your Epic tokens and account IDs **never** leave your browser to any third party. Network requests go strictly to:
  - **Epic Games** (`account-public-service-prod.ol.epicgames.com`, `fortnite-public-service-prod11.ol.epicgames.com`, `lightswitch-public-service-prod.ol.epicgames.com`, `api.epicgames.dev`, `fngw-svc-gc-livefn.ol.epicgames.com`)
  - **fortnite.gg** (`fortnite.gg`, `www.fortnite.gg` — including `/api/items.json` and `/api/sprites.json`)
  - **fortnite-api.com** (public cosmetics catalog metadata)
  - **cdnjs.cloudflare.com** (`pako` compression library for locker import URLs; automatically falls back to native browser `CompressionStream('deflate-raw')` if blocked)
  - **raw.githubusercontent.com** (strictly anonymous `GET` with zero credentials/cookies/tokens: UI translation files, version check, `sprites-config.json` from `andreisugu/fngg-companion`, and — **only** when `fortnite.gg/sprites` displays a brand-new season not yet covered by built-in/remote config — inert regex-only UUIDv4 extraction capped at 12 UUIDs / 200 KB from 3 public open-source Sprite tracker repos; discovered UUIDs are denylist-filtered, never executed, never trusted to delete entries under Exact Sync, and passed only to Epic's read-only Magpie endpoint)

## Verifying the script yourself

The entire userscript is a single unobfuscated file ([`fngg-companion.user.js`](fngg-companion.user.js)). You can inspect every line directly or paste it into any security/AI reviewer.

## Official sources

Only install Fortnite.gg Companion from:
- https://greasyfork.org/en/scripts/609431-fortnite-gg-companion
- https://github.com/andreisugu/fngg-companion
- https://raw.githubusercontent.com/andreisugu/fngg-companion/main/fngg-companion.user.js

(For the original locker-only upstream project, see https://github.com/ItsReepze/fngg-locker-importer.)

## Reporting a vulnerability

If you find a security issue, please open a GitHub issue on https://github.com/andreisugu/fngg-companion/issues or contact the maintainer via GitHub.
