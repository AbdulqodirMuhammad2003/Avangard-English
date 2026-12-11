/**
 * Siqilgan audio treklarni bazadagi `media_files` jadvaliga yozadi.
 * Supabase Storage bepul limitidan (1 GB) oshib bloklangani uchun darslardagi
 * audio bazadan beriladi (app/media/[...path]/route.ts avval shu jadvalga,
 * keyin Storage'ga qaraydi). Bazaning bepul limiti 500 MB — shuning uchun
 * fayllar oldindan siqilgan (mono, 48 kbit/s) bo'lishi kerak.
 *
 *   npm run media:audio-db -- <papka> [--apply]
 *
 * Papka ichidagi yo'l bucket'dagi bilan bir xil: navigate-a1/audio/1.5.mp3.
 * Bazada bor fayl ustidan yozilmaydi (--overwrite bilan yoziladi).
 */
import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { getDb } from "../lib/db";

const srcDir = process.argv.slice(2).find((a) => !a.startsWith("--"));
const apply = process.argv.includes("--apply");
const overwrite = process.argv.includes("--overwrite");
/** Baza 500 MB dan oshsa faqat o'qish rejimiga o'tadi — ancha oldin to'xtaymiz. */
const MAX_DB_MB = 400;

const listFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listFiles(path) : /\.mp3$/i.test(name) ? [path] : [];
  });

async function main() {
  if (!srcDir) throw new Error("Foydalanish: npm run media:audio-db -- <papka> [--apply]");
  const sql = getDb();
  const files = listFiles(srcDir).map((file) => ({ file, path: relative(srcDir, file).split(sep).join("/") }));
  const mb = files.reduce((s, f) => s + statSync(f.file).size, 0) / 1048576;
  const [{ db }] = await sql<{ db: number }[]>`SELECT (pg_database_size(current_database()) / 1048576.0)::float AS db`;
  console.log(`${files.length} ta fayl, ${mb.toFixed(1)} MB. Baza hozir ${db.toFixed(1)} MB.`);
  if (db + mb > MAX_DB_MB) throw new Error(`Baza ${MAX_DB_MB} MB dan oshib ketadi.`);
  if (!apply) {
    console.log("Sinov rejimi. Yozish uchun --apply qo'shing.");
    await sql.end();
    return;
  }

  await sql`CREATE TABLE IF NOT EXISTS media_files (
    path TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BYTEA NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  await sql`ALTER TABLE media_files ENABLE ROW LEVEL SECURITY`;

  const have = new Set((await sql<{ path: string }[]>`SELECT path FROM media_files`).map((r) => r.path));
  let done = 0;
  for (const f of files) {
    if (overwrite || !have.has(f.path)) {
      await sql`
        INSERT INTO media_files (path, content_type, data) VALUES (${f.path}, 'audio/mpeg', ${readFileSync(f.file)})
        ON CONFLICT (path) DO UPDATE SET data = EXCLUDED.data, content_type = EXCLUDED.content_type
      `;
    }
    if (++done % 50 === 0 || done === files.length) console.log(`  ${done}/${files.length}`);
  }
  await sql.end();
  console.log("Tayyor.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
