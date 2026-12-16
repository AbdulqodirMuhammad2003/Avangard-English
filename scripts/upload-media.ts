/**
 * Litsenziyalangan audio/videoni Cloudflare R2'ning yopiq bucket'iga
 * yuklaydi (lib/r2.ts). Kalitlar .env.local dan: R2_ENDPOINT,
 * R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY.
 *
 *   npm run media:upload -- <papka> <bucket ichidagi papka> [--apply]
 *   npm run media:upload -- "C:/…/Navigate A2 Audio" navigate-a2/audio --apply
 *   npm run media:upload -- "C:/…/Navigate B2 CB Audio" navigate-b2/audio --apply
 *   npm run media:upload -- "C:/…/Navigate B2 WB Audio" navigate-b2/workbook-audio --apply
 *
 * Papkadagi .mp3/.mp4 fayllar (ichki papkalar ham) qisqa nomlar bilan
 * yuklanadi: Track_1.2.mp3 → 1.2.mp3, GR/Track_GR_1.1a.mp3 → gr-1.1a.mp3,
 * report_u01_olb.mp4 → report-01.mp4, voxpops_video_11_1.mp4 → voxpops-11-1.mp4.
 * Bor fayl ustidan yoziladi. --apply siz faqat ro'yxat ko'rsatiladi.
 *
 * Bitta fayl (masalan, kitob PDF) — ikkinchi argument uning to'liq manzili:
 *   npm run media:upload -- "C:/…/Navigate A1.pdf" books/navigate-a1.pdf --apply
 */
import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { MEDIA_BUCKET } from "../lib/media";
import { r2Url } from "../lib/r2";

const [srcDir, destDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const apply = process.argv.includes("--apply");
if (!srcDir || !destDir) {
  console.error("Foydalanish: npm run media:upload -- <papka> <bucket ichidagi papka> [--apply]");
  process.exit(1);
}

const shortName = (file: string) =>
  file
    // Navigate A1: Track_01_05.mp3 → 1.5.mp3, Track_GR_02_01A.mp3 → gr-2.1a.mp3,
    // nav_a1_report_unit3_olb.mp4 → report-03.mp4, nav_a1_voxpops_unit1_2_olb.mp4 → voxpops-1-2.mp4.
    // Navigate B2: t_1_1.mp3 → 1.1.mp3, gr_1_1.mp3 → gr-1.1.mp3 (workbook: Track_1_1.mp3 → 1.1.mp3).
    .replace(/^t_(\d+)_(\d+)\./, "$1.$2.")
    .replace(/^gr_(\d+)_(\d+)\./, "gr-$1.$2.")
    .replace(/^Track_GR_(\d+)_(\d+)([A-Za-z]?)\./,(_, u, t, s) => `gr-${+u}.${+t}${s.toLowerCase()}.`)
    .replace(/^Track_(\d+)_(\d+)([A-Za-z]?)\./, (_, u, t, s) => `${+u}.${+t}${s.toLowerCase()}.`)
    .replace(/^nav_a1_report_unit(\d+)_olb/, (_, u) => `report-${String(u).padStart(2, "0")}`)
    .replace(/^nav_a1_voxpops_unit([\d_]+)_olb/, (_, u) => `voxpops-${u}`)
    // Navigate B2 Report Unit 1.mp4 → report-01.mp4, … Voxpops Unit 12.mp4 → voxpops-12.mp4.
    .replace(/^Navigate B2 (Report|Voxpops) Unit (\d+)/, (_, k, u) => `${k.toLowerCase()}-${u.padStart(2, "0")}`)
    .replace(/^Track_GR_/, "gr-")
    .replace(/^Track_/, "")
    .replace(/^report_u(\d+)_olb/, "report-$1")
    .replace(/^voxpops_video_/, "voxpops-")
    .replace(/_/g, "-");

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listFiles(path) : /\.(mp3|mp4)$/i.test(name) ? [path] : [];
  });
}

async function main() {
  const single = statSync(srcDir).isFile();
  const files = single ? [srcDir] : listFiles(srcDir).sort();
  const targets = single
    ? [{ file: srcDir, dest: destDir }]
    : files.map((f) => ({ file: f, dest: `${destDir}/${shortName(f.split(/[\\/]/).pop()!)}` }));
  const dupes = targets.filter((t, i) => targets.findIndex((u) => u.dest === t.dest) !== i);
  if (dupes.length) throw new Error(`Bir xil nomlar: ${dupes.map((d) => d.dest).join(", ")}`);

  const mb = files.reduce((s, f) => s + statSync(f).size, 0) / 1e6;
  console.log(`${files.length} ta fayl, ${mb.toFixed(1)} MB → ${MEDIA_BUCKET}/${destDir}`);
  if (!apply) {
    for (const t of targets.slice(0, 10)) console.log(`  ${relative(srcDir, t.file)} → ${t.dest}`);
    console.log("Sinov rejimi. Yuklash uchun --apply qo'shing.");
    return;
  }

  let done = 0;
  for (const t of targets) {
    const type = t.dest.endsWith(".mp4") ? "video/mp4" : t.dest.endsWith(".pdf") ? "application/pdf" : "audio/mpeg";
    const url = r2Url("PUT", t.dest, 3600);
    if (!url) throw new Error(".env.local da R2_ENDPOINT, R2_ACCESS_KEY_ID va R2_SECRET_ACCESS_KEY kerak.");
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": type, "Cache-Control": "private, max-age=31536000" },
      body: readFileSync(t.file),
    });
    if (!res.ok) throw new Error(`${t.dest}: ${res.status} ${await res.text()}`);
    if (++done % 20 === 0 || done === targets.length) console.log(`  ${done}/${targets.length}`);
  }
  console.log("Tayyor.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
