# Changelog

## v4.5.3 (2026-12-06) — Stricter Runtime Security Boundary
- Removed third-party GitHub discovery URLs from `fngg-companion.user.js` so the browser userscript only reads `sprites-config.json` from `andreisugu/fngg-companion` (100% GreasyFork-clean, zero third-party repo calls at runtime)
- Kept third-party Sprite module UUID discovery strictly inside the PR-only GitHub Action (`.github/workflows/sync-sprites-config.yml`) and upgraded its schedule to daily (`06:17 UTC`) for faster PR turnaround on new seasons

## v4.5.2 (2026-12-06) — GreasyFork Header Compliance
- Removed hardcoded `@updateURL` and `@downloadURL` metadata tags so GreasyFork GitHub sync can inject its own canonical update URLs while direct GitHub installs continue to auto-update cleanly

## v4.5.1 (2026-12-06) — Native Compression Fallback & Weekly Sprites Auto-Sync
- Added: Native browser `CompressionStream('deflate-raw')` fallback for Locker import so blocking `cdnjs.cloudflare.com` (`pako`) no longer breaks imports
- Added: Weekly PR-only GitHub Action (`.github/workflows/sync-sprites-config.yml` + `scripts/sync-sprites-config.mjs`) to propose newly published Epic Sprite Magpie module UUIDs for `sprites-config.json` via pull request (zero third-party npm dependencies, strict UUIDv4/denylist/size caps)

## v4.5.0 (2026-12-06) — Rebrand to Fortnite.gg Companion
- Renamed project and userscript to **Fortnite.gg Companion** (`fngg-companion.user.js`) and GitHub repository to `andreisugu/fngg-companion`
- Updated `@name`, `@namespace`, `@homepageURL`, `@supportURL`, `@updateURL`, `@downloadURL`, `SPRITES_CONFIG_URL`, `LOCALES_BASE`, panel titles, and debug report headers to `Fortnite.gg Companion`
- Complete rewrite of `README.md`, `SECURITY.md`, and `GREASYFORK-DESCRIPTION.md` covering Locker import, direct Epic Sprites sync, Free Cosmetics auto-complete, Wishlist tools, Account Stats, and Filter Presets

## v4.4.0 (2026-12-06) — Future-Proof Sprites Lookup, Safe Auto-Discovery & Parallel Sync
- Added: Direct same-origin `fortnite.gg/api/sprites.json` lookup (with DOM fallback) so future mid-season sprites and brand-new variant names map accurately with zero script updates
- Added: [`sprites-config.json`](sprites-config.json) remote config + on-demand, zero-credential community UUIDv4 discovery (runs only when `fortnite.gg/sprites` displays a newer uncovered season; strictly denylist-filtered, capped at 12 UUIDs / 200 KB, prototype-safe, and never allowed to wipe seasons under Exact Sync)
- Improved: Switched Sprites `POST /sprites` syncing from sequential to a bounded 4-worker adaptive pool (~4–5× faster on big syncs) that automatically throttles down to sequential backoff on `429`/`5xx` and aborts immediately on Cloudflare challenges

## v4.3.0 (2026-12-06) — Free Cosmetics Auto-Complete
- Added: One-click **Auto-mark owned as completed** button on `fortnite.gg/free-cosmetics` (both inline below `Show completed` and in the floating panel) using your `fortnite.gg` locker
- Added: Persistent **Include partials** toggle to also mark challenges where you own at least one listed cosmetic
- Safely skips boxes with zero trackable cosmetic IDs, never un-marks already completed challenges, and triggers `fortnite.gg`'s native `.mark-completed` handler so `localStorage.fngg_freecosmetics` stays 100% in sync

## v4.2.2 (2026-12-06)
- Removed the floating bottom-right `#fngg-watermark` overlay from fortnite.gg pages

## v4.2.1 (2026-12-06) — Fork Metadata & Docs Update
- Updated userscript metadata (`@namespace`, `@author`, `@homepageURL`, `@supportURL`, `@updateURL`, `@downloadURL`), share links, locale base URL, and update checks to point to `andreisugu/fngg-locker-importer`
- Removed unused `@connect greasyfork.org` permission
- Updated `README.md`, `SECURITY.md`, `GREASYFORK-DESCRIPTION.md`, and `LICENSE` to accurately document the fork and its Epic Magpie / EOS endpoints while crediting upstream `ItsReepze`

## v4.2.0 (2026-12-06) — Sprites Importer Fork
- Added: Native **Sprites Importer** on `fortnite.gg/sprites` (`IS_SPRITES`) using Epic Games' official Magpie inventory API directly (`Switch → PC → EOS → Magpie`) with zero paid/third-party relay APIs
- Added: Full support for Chapter 7 Season 3 (`41`), Chapter 7 Season 4 (`42`), Chapter 7 Mini-Season (`43`), and Chapter 8 Season 1 (`44`), matching owned (`level=1`) and mastered (`level=5`) states with 100% catalog coverage (359/359)
- Added: Settings for Sprites season scope (`All Seasons` vs `Active Season Filter`), opt-in `Exact sync (remove missing)` with unfetched-module protection, and `Extra Magpie module IDs` (`season:uuid`) for future seasons
- Added: Polite rate-limited same-origin `POST /sprites` syncing with live DOM updates, Cloudflare `cf-mitigated` detection, Debug Console stats/reports, and quick Locker ↔ Sprites panel switcher
- Security: Immediately revokes the temporary Epic PC session token in `finally`, and revokes the Switch session token on explicit/auto logout; removed upstream Greasyfork `@updateURL`/`@downloadURL` so upstream updates do not overwrite the fork

## v4.1.1 (2026-11-04)
- Project status: no longer actively developed, since Epic Games removed the Support-A-Creator code that was the project's only income. Bug fixes only if something breaks completely
- Fixed: the 403 error on Chrome with Tampermonkey, even with Developer Mode and "Allow User Scripts" enabled. The fortnite.gg item list is now loaded with the browser's normal fetch, which sends the page's cookies. The old method stays as a fallback. Thanks to Josh Reed on Greasyfork for finding this
- Improved: "fortnite.gg not reachable" now shows the reason in brackets (timeout, no connection, HTTP status or unexpected response), so it's clear whether it's a connection problem or fortnite.gg itself
- Fixed: a timeout or network error while loading the fortnite.gg item list no longer ends in the generic "Import failed" message
- Fixed: if fortnite.gg returns a Cloudflare check page instead of the item list, the import now stops with a clear message instead of continuing with garbage data
- Fixed: car skin paint variants (carskin_...), gift boxes (gb_...), V-Bucks bonus entries (mtxgiveaway, mtxpurchasebonus, mtxcomplimentary) and story quest unlocks no longer show up as "Unrecognized items" in the debug console. They are backend data and not lockable on fortnite.gg (#5)
- Docs: FAQ entries for Mac, the "not reachable" error, missing items, and a note that you don't need to download anything from GitHub

## v4.1.0 (2026-08-04)
- Removed: the Creator Code system. The code is not active anymore, so the support prompt after an import, the code button in the panel footer, the "Support me" info section, the Creator Code part of the account stats and the hidden dev tool are all gone
- Improved: with the code gone the script no longer writes anything to your Epic account at all. It only reads data now
- Cleaned: leftover Creator Code strings removed from all 13 languages

## v4.0.3 (2026-06-29)
- Improved: the Debug console now shows an "Imported by type" breakdown and a clear warning when an import filter is active, so it is obvious why an item count might look low
- Improved: the "Copy report" button now includes full diagnostics: fortnite.gg item-list size, Epic profile item counts, active import filter, imported-by-type counts, every skip category, and the complete list of unmapped backend IDs

## v4.0.2 (2026-06-29)
- Fixed: the Debug console's "Last Import" stats now follow the selected language instead of staying frozen in whatever language was active during the import
- Improved: the script version is read from the userscript header in a single place, so the footer, the diagnostics report and the update check can never show a stale number again
- Improved: the update notice clears itself automatically once you are on the latest version, and ignores malformed version data


## v4.0.1 (2026-06-17)
- Fixed: language files now refresh automatically after an update, so the interface is no longer stuck on a previously cached translation
- Fixed: the Epic API error message and the share "Copy" tooltip are now translated in every language
- Fixed: the version number shown in the panel footer


## v4.0 (2026-06-17): Chapter Update
The biggest release so far.

### New
- Account stats panel: V-Bucks, lifetime wins, account level, season history, purchases, gifts, Save the World and Creative info, in its own tab
- Collection breakdown: your owned cosmetics counted by rarity and type
- Selective import filter: pick which cosmetic types, rarities and series get imported
- Filter presets: save fortnite.gg filter views and reapply them in one click; shared across Cosmetics, Locker, Most Used and Wishlist; export and import to back up or share; saved in your browser so they survive script updates
- Clickable chapter filter: click a chapter title on the season filter to toggle all of its seasons
- Background locker check: optional notification when you own new items since your last import (configurable threshold and interval)
- Wishlist tools: see how many wishlisted items you already own (with a clickable list), clear the owned ones in one click, owned items glow on your wishlist page, and a shop alert when one of your wishlisted items is in the item shop
- 13 languages, auto-detected from the fortnite.gg page (was English and German)

### Improved
- Major UI restructure: compact Info modal, Account Stats and Debug as their own edge tabs, cleaner settings
- More robust networking: per-request timeouts, automatic quiet retries on transient errors, and Epic rate-limit handling during login
- Cosmetics database caching no longer forces a full refetch on every release

### Fixed
- Background check no longer resurfaces the "new items" notice right after an import
- Stats panel no longer reloads twice or overwrites the import button while busy
- Login no longer keeps polling after a fatal error
- Various smaller correctness and translation fixes


## v3.8 (2026-06-15)
- Fixed: Chrome users hitting a 403 from fortnite.gg now get a clear message explaining the Tampermonkey Developer Mode fix, plus an automatic www fallback that resolves it in many cases (thanks @Venndia for the report)
- Improved: Diagnostics explains the 403 case directly instead of just showing the error code


## v3.7 (2026-06-11)
- New: Guided onboarding tour from first visit to finished import, restartable in settings
- New: Share your locker from the done dialog (X, Reddit, WhatsApp, copy link)
- New: One-time toast after the script updates to a new version
- New: Live session countdown with real automatic logout when the token expires
- New: A little hidden feature for the curious
- Improved: Skipped-item categories now recognize LEGO quests, banner colors, founders packs and other backend data (thanks to real-world debug reports)
- Improved: Security texts now state precisely what the script reads and writes
- Fixed: Header version was out of sync with the script version
- Fixed: Account data panels reset cleanly on logout

## v3.6
- New: Locker comparison shows how many items are new and how many were already in your fortnite.gg locker (thanks @thororen1234 for the LockerItems idea)
- New: Done dialog now appears for everyone, including supporters
- New: Compact dockable debug console with its own edge tab
- Changed: License switched to MIT, LICENSE file added
- Removed: All special dash characters from UI texts

## v3.5
- New: Full English and German localization, auto-detected from the fortnite.gg page language
- New: Settings panel (auto-logout toggle, language, tour restart)
- New: Built-in diagnostics and copyable debug report
- New: Update check against Greasyfork (once per day)
- New: Token lifetime shown in the connected status
- New: Warning when very few items match (signals that the script may need an update)

## v3.4
- New: Update notifications, copy report button, import diff, onboarding hint
- New: Permanent footer with Creator Code and share link
- Fixed: "To My Locker" now uses the real locker link from the page menu

## v3.3
- New: Panel is visible on all fortnite.gg pages with a "To My Locker" shortcut
- New: Mobile devices get a clear "Desktop only" notice
- New: Retry button on every error
- New: Cosmetics database is cached for 24 hours (much faster repeat imports)
- Improved: Debug console groups skipped items by category

## v3.2
- Fixed: Debug panel no longer opens by default for new users
- Fixed: Login polling now times out cleanly instead of running forever
- Fixed: Cosmetics cache 