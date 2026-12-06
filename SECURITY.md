# Security Policy

## What this script can and cannot do

- **Official Epic login only:** Authentication happens exclusively on Epic's website via the official Device Code flow (`epicgames.com/activate`). This script never sees or stores your Epic password.
- **Read-only on Epic Games:** The script only reads your Fortnite locker (`athena` / `common_core`), account stats, and Sprites collection (Epic Magpie inventory). It performs zero write actions on your Epic account — it cannot make purchases, gift items, or modify Epic account settings.
- **Short-lived tokens with active revocation:**
  - The temporary Epic PC session used to request an EOS token for Magpie Sprites is revoked immediately in a `finally` block (`DELETE /account/api/oauth/sessions/kill/...`), even if a request fails.
  - Your Epic Switch session expires automatically after ~2 hours and is revoked and cleared on manual logout or auto-logout (enabled by default).
- **Scoped writes on fortnite.gg only:** Writes on `fortnite.gg` only happen when you explicitly click a button:
  - **Import Locker** opens fortnite.gg's `?import=` flow for your locker.
  - **Import Sprites** sends same-origin `POST /sprites` updates for your Sprites collection.
  - **Clear owned** (in Account Stats) removes already-owned items from your fortnite.gg wishlist after confirmation.
- **No third-party relays or analytics:** Nothing leaves your browser to any paid API or third-party backend. Network requests go strictly to:
  - **Epic Games** (`account-public-service-prod.ol.epicgames.com`, `fortnite-public-service-prod11.ol.epicgames.com`, `lightswitch-public-service-prod.ol.epicgames.com`, `api.epicgames.dev`, `fngw-svc-gc-livefn.ol.epicgames.com`)
  - **fortnite.gg** (`fortnite.gg`, `www.fortnite.gg`)
  - **fortnite-api.com** (public cosmetics catalog metadata)
  - **cdnjs.cloudflare.com** (`pako` compression library for locker import URLs)
  - **raw.githubusercontent.com** (optional UI translation JSON files and version check from `andreisugu/fngg-locker-importer`)

## Verifying the script yourself

The entire userscript is a single unobfuscated file ([`fngg-locker-importer.user.js`](fngg-locker-importer.user.js)). You can inspect every line directly or paste it into any security/AI reviewer.

## Official sources

Only install this fork from:
- https://github.com/andreisugu/fngg-locker-importer
- https://raw.githubusercontent.com/andreisugu/fngg-locker-importer/main/fngg-locker-importer.user.js

(For the original locker-only upstream project, see https://github.com/ItsReepze/fngg-locker-importer.)

## Reporting a vulnerability

If you find a security issue, please open a GitHub issue on https://github.com/andreisugu/fngg-locker-importer/issues or contact the maintainer via GitHub.
