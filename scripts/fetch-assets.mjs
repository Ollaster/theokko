// Downloads every image listed in src/data/assets.json from Framer's CDN
// into public/images/. Safe to re-run: files that already exist are skipped.
//
//   npm run fetch-assets
//
// Run this once on your own computer before your first build/deploy,
// while the Framer site is still published.

import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await readFile(join(root, "src/data/assets.json"), "utf8"));
const entries = Object.entries(manifest).filter(([k]) => !k.startsWith("_"));

let done = 0, skipped = 0, failed = 0;
for (const [local, url] of entries) {
  const out = join(root, "public/images", local);
  try {
    await access(out);
    skipped++;
    continue;
  } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    done++;
    console.log("✓", local);
  } catch (err) {
    failed++;
    console.error("✗", local, "-", err.message);
  }
}
console.log(`\n${done} downloaded, ${skipped} already there, ${failed} failed.`);
if (failed) process.exitCode = 1;
