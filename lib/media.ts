/**
 * Litsenziyalangan video va kitoblar Cloudflare R2'ning yopiq bucket'ida
 * (lib/r2.ts), audio esa bazada (media_files) saqlanadi. Saytda ular faqat `/media/…`
 * orqali ochiladi: app/media/[...path]/route.ts tizimga kirganini tekshirib,
 * qisqa muddatli imzolangan havolaga yo'naltiradi.
 *
 * Mashq savolidagi `audio_text` yoki darsning `clip_url` i `media:` bilan
 * boshlansa — bu matn emas, shu bucket'dagi fayl:
 *   media:navigate-a2/audio/1.2.mp3
 */
export const MEDIA_BUCKET = "course-media";
const PREFIX = "media:";

export const isMediaRef = (value: string | null | undefined): value is string => !!value?.startsWith(PREFIX);

/** Mashqning `audio_text` i YouTube havolasi bo'lsa — mashq ustida video
 *  ko'rsatiladi (o'qib berilmaydi), savollar shu video bo'yicha. */
export const isYouTubeRef = (value: string | null | undefined): value is string =>
  !!value && /^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//.test(value);

/** `media:a/b.mp3` → `/media/a/b.mp3` (brauzer uchun manzil). */
export const mediaUrl = (ref: string) => `/media/${ref.slice(PREFIX.length)}`;

/** Har bir darajaning darsligi (litsenziyalangan Navigate kitobi). Supabase
 *  bepul tarifida fayl 50 MB dan oshmasligi kerak, shuning uchun kitob
 *  qismlarga bo'lingan (scripts/upload-media.ts bilan yuklangan). */
export const LEVEL_BOOKS: Record<string, { title: string; parts: string[] }> = {
  A1: { title: "Navigate A1 Beginner", parts: ["media:books/navigate-a1-1.pdf", "media:books/navigate-a1-2.pdf"] },
  A2: {
    title: "Navigate A2 Elementary",
    parts: ["media:books/navigate-a2-1.pdf", "media:books/navigate-a2-2.pdf", "media:books/navigate-a2-3.pdf"],
  },
  B2: {
    title: "Navigate B2 Upper-intermediate",
    parts: ["media:books/navigate-b2-1.pdf", "media:books/navigate-b2-2.pdf", "media:books/navigate-b2-3.pdf"],
  },
};

/** Turli YouTube havola shakllarini (watch?v=, youtu.be/, shorts/) o'rnatib
 *  ko'rsatish uchun `/embed/VIDEO_ID` ko'rinishiga o'giradi, parchaning
 *  boshi/oxirini (soniyalarda) qo'shadi. Havola tushunarsiz bo'lsa `null`. */
export function toYouTubeEmbedUrl(
  url: string,
  start: number | null,
  end: number | null
): string | null {
  try {
    const u = new URL(url);
    let id: string | null = null;
    if (u.hostname.includes("youtu.be")) {
      id = u.pathname.slice(1);
    } else if (u.hostname.includes("youtube.com")) {
      if (u.pathname === "/watch") id = u.searchParams.get("v");
      else if (u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2];
      else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2];
    }
    if (!id) return null;
    const params = new URLSearchParams({ rel: "0", hl: "en", cc_lang_pref: "en" });
    if (start) params.set("start", String(start));
    if (end) params.set("end", String(end));
    return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
  } catch {
    return null;
  }
}
