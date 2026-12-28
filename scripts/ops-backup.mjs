/**
 * Quick local backup of the ops SQLite file (data/ops.db → data/backups/).
 * For a hosted libSQL database, use /ops/settings → "Download full JSON backup".
 */
import fs from 'node:fs';
import path from 'node:path';

const envUrl = process.env.OPS_DATABASE_URL;
let src = path.join(process.cwd(), 'data', 'ops.db');
if (envUrl && envUrl.startsWith('file:')) src = envUrl.slice('file:'.length);

if (!fs.existsSync(src)) {
  console.error(`Database file not found: ${src}`);
  process.exit(1);
}
const dir = path.join(process.cwd(), 'data', 'backups');
fs.mkdirSync(dir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const dest = path.join(dir, `ops-${stamp}.db`);
fs.copyFileSync(src, dest);
console.log(`Backup written: ${dest}`);
