// Lantern Row 夜市找不同 — make.fun entry (Node 22, standard library only).
// Copies the playable game and its screenshots to the output directory and
// writes a dossier.json manifest describing the entry.
import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const here = new URL('.', import.meta.url).pathname;
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

function list(dir: string, prefix = ''): { path: string; bytes: number }[] {
  return readdirSync(join(here, dir)).sort().flatMap((name) => {
    const rel = prefix ? `${prefix}/${name}` : `${dir}/${name}`;
    const full = join(here, rel);
    return statSync(full).isDirectory()
      ? list(rel, rel)
      : [{ path: rel, bytes: statSync(full).size }];
  });
}

const dossier = {
  title: 'Lantern Row 夜市找不同',
  kind: 'spot-the-difference game',
  play: 'game/index.html',
  description:
    'A hand-drawn night-market spot-the-difference game: two near-identical ' +
    'canvas scenes side by side, 5 levels with 5-8 differences each, click ' +
    'to mark found differences on both pictures, remaining counter, timer, ' +
    'miss penalty, hint with cooldown, star-rated level results. Fully ' +
    'offline, zero external assets, WebAudio-synthesized sounds.',
  levels: 5,
  differencesPerLevel: '5-8',
  controls: 'click or tap to mark a difference on either picture',
  scoring: 'time, misses and hints feed a 1-3 star rating per level',
  offline: true,
  externalAssets: 0,
  screenshots: list('screenshots'),
  files: [...list('game'), ...list('screenshots')],
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`dossier.json written; game + ${dossier.screenshots.length} screenshots copied to ${out}`);
