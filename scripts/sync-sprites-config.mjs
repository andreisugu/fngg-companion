#!/usr/bin/env node
// Safely syncs newly published Epic Sprite Magpie module UUIDs into sprites-config.json.
// Zero third-party dependencies, strict UUIDv4 + denylist + size/count caps, never removes known modules.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG_PATH = path.join(ROOT, 'sprites-config.json');

const SOURCES = [
  {
    name: 'DuszkiFortnite',
    url: 'https://raw.githubusercontent.com/Czekoloczek/DuszkiFortnite/main/pocketbase/pb_hooks/duszki_epic.js',
  },
  {
    name: 'penny-launcher',
    url: 'https://raw.githubusercontent.com/ahmed5939/penny-launcher/main/src/config/fortnite/sprite-modules.ts',
  },
  {
    name: 'FortniteSpriteTracker',
    url: 'https://raw.githubusercontent.com/RTantrumR/FortniteSpriteTracker/main/data/sprites.json',
  },
];

const UUIDV4_RE = /\b[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/gi;
const MAX_BYTES = 200_000;
const MAX_NEW_PER_RUN = 6;

const NON_SPRITE_UUIDS = new Set([
  '62a9473a-2dca-46b2-9ccf-17577fcf42d7', // FN deployment ID
  '0a2449a2-001a-451e-afec-3e812901c4d7', // Switch client secret
  'e1f31c21-1f28-4131-8626-2d37a13fc84d', // PC client secret
  'b35fc221-941d-4641-a545-38bbefea8184', // Sprite Wishlist module
  '97ad4850-cf08-4c28-86cc-9a2dc01450ab', // BrightCalm persistence module
  '8b991104-a282-4fa3-a5ba-3242cec8e739', // Gizmos module
]);

async function fetchTextSafe(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10_000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    const text = await res.text();
    if (text.length > MAX_BYTES) return null;
    return text;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const cfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  if (!Array.isArray(cfg.modules)) {
    throw new Error('Invalid sprites-config.json: modules must be an array');
  }

  const known = new Set(cfg.modules.map((m) => String(m.id).toLowerCase()));
  const added = [];

  for (const src of SOURCES) {
    const text = await fetchTextSafe(src.url);
    if (!text) {
      console.log(`[skip] ${src.name}: unavailable or oversized`);
      continue;
    }
    const matches = text.match(UUIDV4_RE) || [];
    for (const raw of matches) {
      if (added.length >= MAX_NEW_PER_RUN) break;
      const id = raw.toLowerCase();
      if (NON_SPRITE_UUIDS.has(id) || known.has(id)) continue;
      known.add(id);
      const entry = { season: '*', label: 'Auto-discovered', id };
      cfg.modules.push(entry);
      added.push({ id, source: src.name });
      console.log(`[new] ${id} (from ${src.name})`);
    }
  }

  if (added.length === 0) {
    console.log('[ok] sprites-config.json is already up to date.');
    return;
  }

  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
  console.log(`[updated] Added ${added.length} new module UUID(s) to sprites-config.json.`);
}

main().catch((err) => {
  console.error('[error]', err.message);
  process.exit(1);
});
