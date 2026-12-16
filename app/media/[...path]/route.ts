import { getSession } from "@/lib/auth";
import { sql } from "@/lib/db";
import { MEDIA_BUCKET } from "@/lib/media";
import { r2Url } from "@/lib/r2";

/** Imzolangan havola shuncha soniya amal qiladi — video uchun yetarli. */
const SIGNED_URL_SECONDS = 60 * 60;

/**
 * Siqilgan audio bazadagi `media_files` jadvalidan beriladi
 * (scripts/audio-to-db.ts). Safari audio uchun Range so'rovini talab qiladi.
 * Fayl jadvalda bo'lmasa — null (Storage'dan qidiriladi).
 */
async function audioFromDb(path: string, range: string | null) {
  const [file] = await sql<{ content_type: string; data: Buffer }[]>`
    SELECT content_type, data FROM media_files WHERE path = ${path}
  `;
  if (!file) return null;

  const size = file.data.length;
  const headers: Record<string, string> = {
    "Content-Type": file.content_type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=2592000",
  };
  const m = range?.match(/^bytes=([0-9]*)-([0-9]*)$/);
  if (!m || (!m[1] && !m[2])) {
    return new Response(new Uint8Array(file.data), { headers: { ...headers, "Content-Length": String(size) } });
  }
  // "bytes=-500" — oxirgi 500 bayt.
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(new Uint8Array(file.data.subarray(start, end + 1)), {
    status: 206,
    headers: { ...headers, "Content-Length": String(end - start + 1), "Content-Range": `bytes ${start}-${end}/${size}` },
  });
}

/**
 * Yopiq audio/videoni faqat tizimga kirgan foydalanuvchiga beradi: audio avval
 * bazadan (audioFromDb), topilmasa va qolgan fayllar uchun — Cloudflare R2
 * ning (lib/r2.ts) qisqa muddatli imzolangan havolasiga yo'naltiradi. R2
 * kalitlari kiritilmagan bo'lsa, eski ombor — Supabase Storage ishlatiladi.
 * Kalitlar faqat serverda.
 */
export async function GET(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!(await getSession())) return new Response("Avval tizimga kiring.", { status: 401 });

  const { path } = await params;
  if (path.some((p) => p === ".." || p === "")) return new Response("Noto'g'ri manzil.", { status: 400 });

  if (path.at(-1)!.endsWith(".mp3")) {
    const audio = await audioFromDb(path.join("/"), req.headers.get("range"));
    if (audio) return audio;
  }

  const r2 = r2Url("GET", path.join("/"), SIGNED_URL_SECONDS);
  if (r2) {
    return new Response(null, { status: 302, headers: { Location: r2, "Cache-Control": "private, max-age=600" } });
  }

  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !key) return new Response("Media ombori sozlanmagan.", { status: 503 });

  const objectPath = path.map(encodeURIComponent).join("/");
  const res = await fetch(`${base}/storage/v1/object/sign/${MEDIA_BUCKET}/${objectPath}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ expiresIn: SIGNED_URL_SECONDS }),
    cache: "no-store",
  });
  if (!res.ok) return new Response("Fayl topilmadi.", { status: 404 });
  const { signedURL } = (await res.json()) as { signedURL: string };

  return new Response(null, {
    status: 302,
    headers: {
      Location: `${base}/storage/v1${signedURL}`,
      // Brauzer yo'naltirishni biroz eslab qoladi (imzo muddatidan qisqa).
      "Cache-Control": "private, max-age=600",
    },
  });
}
