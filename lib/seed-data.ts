/**
 * Baza ma'lumotlarini namunaviy kontent bilan to'ldirish uchun umumiy mantiq.
 * Platforma o'zbek o'quvchilariga ingliz tilini o'rgatadi.
 *
 * Bu fayl faqat `scripts/seed.ts` orqali, qo'lda (`npm run db:seed`)
 * ishga tushiriladi — Supabase (Postgres) doimiy baza bo'lgani uchun
 * (avvalgi SQLite versiyasidan farqli o'laroq) serverning har bir sovuq
 * boshlanishida avtomatik ishlamaydi. Ishlab turgan bazaga yangi darslarni
 * qo'shish uchun — `npm run db:add-lessons` (scripts/add-lessons.ts).
 */
import bcrypt from "bcryptjs";
import { sql } from "./db";
import type { SeedExercise } from "./seed-exercises";
import { LESSON_CONTENT } from "./seed-lessons";
import type { VocabSeed } from "./seed-lessons/types";
import { LEVEL_INFO } from "./levels";

/** Mashqlarni savollari bilan birga darsga qo'shadi (tartib raqami
 *  darsdagi mavjud mashqlardan keyin davom etadi). Seed va bir martalik
 *  migratsiya skriptlari ikkalasi ham ishlatadi. */
export async function insertExercises(
  db: typeof sql,
  unitId: number,
  exercises: SeedExercise[]
) {
  const [{ max }] = await db<{ max: number }[]>`
    SELECT COALESCE(MAX(order_index), 0)::int AS max FROM exercises WHERE unit_id = ${unitId}
  `;
  for (const [i, ex] of exercises.entries()) {
    const [row] = await db<{ id: number }[]>`
      INSERT INTO exercises (unit_id, title, skill_label, kind, instructions, order_index)
      VALUES (${unitId}, ${ex.title}, ${ex.skill}, ${ex.kind}, ${ex.instructions}, ${max + i + 1})
      RETURNING id
    `;
    const rows = ex.questions.map((q, qi) => ({
      exercise_id: row.id,
      prompt: q.prompt,
      options_json: JSON.stringify(q.options ?? []),
      correct_index: q.correct ?? 0,
      order_index: qi + 1,
      audio_text: q.audio ?? null,
      answer_text: q.answer ?? null,
      explanation: q.explanation ?? null,
    }));
    await db`INSERT INTO exercise_questions ${db(rows)}`;
  }
}

/** Lug'at bosqichini so'zlari bilan qo'shadi. */
export async function insertRound(
  db: typeof sql,
  unitId: number,
  title: string,
  order: number,
  words: VocabSeed[]
) {
  const [round] = await db<{ id: number }[]>`
    INSERT INTO vocabulary_rounds (unit_id, title, order_index) VALUES (${unitId}, ${title}, ${order})
    RETURNING id
  `;
  // postgres.js'ning ko'p qatorli INSERT yordamchisi — har bir so'z uchun
  // alohida so'rov yubormaslik uchun (tezroq, Supabase'ga kam murojaat).
  await db`INSERT INTO vocabulary_words ${db(
    words.map((w, i) => ({
      round_id: round.id,
      emoji: w.emoji,
      word: w.word,
      transcription: w.transcription,
      part_of_speech: w.pos,
      translation_uz: w.uz,
      definition: w.def,
      example_sentence: w.ex,
      example_translation: w.exUz,
      order_index: i + 1,
    }))
  )}`;
}

/** Darsni (unit) qo'shadi va id sini qaytaradi. */
export async function insertUnit(db: typeof sql, levelId: number, orderIndex: number, u: UnitSeed) {
  const [row] = await db<{ id: number }[]>`
    INSERT INTO units (level_id, code, title, subtitle, color, icon, order_index, locked, date_label,
      clip_url, clip_title, clip_kind, clip_start, clip_end)
    VALUES (
      ${levelId}, ${u.code}, ${u.title}, ${u.subtitle}, ${u.color}, ${u.icon},
      ${orderIndex}, ${u.locked}, ${u.date},
      ${u.clip?.url ?? null}, ${u.clip?.title ?? null}, ${u.clip?.kind ?? null},
      ${u.clip?.start ?? null}, ${u.clip?.end ?? null}
    )
    RETURNING id
  `;
  return row.id;
}

export async function resetDatabase() {
  const tables = [
    "exam_attempts",
    "extra_lesson_bookings",
    "extra_lessons",
    "ranking_entries",
    "marks",
    "user_unit_progress",
    "user_question_progress",
    "user_exercise_progress",
    "exercise_questions",
    "exercises",
    "user_daily_activity",
    "user_word_review",
    "user_word_stage_progress",
    "user_word_progress",
    "vocabulary_words",
    "vocabulary_rounds",
    "units",
    "levels",
    "users",
  ];
  for (const t of tables) {
    // Jadval nomlari shu yerdagi qattiq kodlangan ro'yxatdan kelgani uchun
    // (foydalanuvchi kiritmasi emas) to'g'ridan-to'g'ri qo'yish xavfsiz.
    await sql.unsafe(`DELETE FROM ${t}`);
  }
}

// ---------- Darajalar (A1, A2, B1, B2, IELTS) — lib/levels.ts ----------
export const LEVELS = LEVEL_INFO.map((l, i) => ({
  code: l.code,
  title: l.uz,
  description: l.description,
  locked: i === 0 ? 0 : 1,
}));

export interface UnitSeed {
  code: string;
  level: string;
  title: string;
  subtitle: string;
  color: string;
  icon: string;
  locked: number;
  date: string;
  clip: { url: string; title: string; kind: string; start: number | null; end: number | null } | null;
}

// ---------- Darslar (Units) ----------
// Kod: "<daraja>-<raqam>" (A1-01, A1-02, …), takror — "<daraja>-T". Darslar
// o'quvchi natijasiga qarab ochiladi (lib/data.ts — UNLOCK_THRESHOLD),
// `locked` bu yerda faqat boshlang'ich qiymat. Darsning tartib raqami —
// shu ro'yxatda o'z darajasi ichidagi o'rni. Matn, misol va mashqlar
// o'zimizniki — hech qanday darslikdan ko'chirilmaydi.
//
// "Inglizcha tomosha" — mashqlar tugatilgach ochiladigan haqiqiy inglizcha
// parcha (5-10 daqiqa), faqat rasmiy kanallardan va O'zbekistonda
// ochiladiganlari.
export const UNITS: UnitSeed[] = [
  // ---------- A1 — Beginner ----------
  { code: "A1-00", level: "A1", title: "0-dars", subtitle: "Alifbo va tovushlar", color: "green", icon: "headphones", locked: 0, date: "", clip: null },
  { code: "A1-01", level: "A1", title: "1-dars", subtitle: "Hello! Tanishuv", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "A1-02", level: "A1", title: "2-dars", subtitle: "Qayerdansiz? Mamlakatlar, 1–10", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "A1-03", level: "A1", title: "3-dars", subtitle: "Ismingiz qanday yoziladi?", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-01.mp4", title: "At the hotel", kind: "hujjatli", start: null, end: null } },
  { code: "A1-04", level: "A1", title: "4-dars", subtitle: "Bu nima? Buyumlar, 11–100", color: "green", icon: "chart", locked: 1, date: "", clip: null },
  { code: "A1-05", level: "A1", title: "5-dars", subtitle: "Kasbingiz nima?", color: "blue", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-1-2.mp4", title: "Vox pops 1–2: odamlar o‘zlari haqida", kind: "intervyu", start: null, end: null } },
  { code: "A1-06", level: "A1", title: "6-dars", subtitle: "Qayerda? Soat necha?", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-02.mp4", title: "Witney Antiques", kind: "hujjatli", start: null, end: null } },
  { code: "A1-07", level: "A1", title: "7-dars", subtitle: "Qo'shnilarim: have got", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "A1-08", level: "A1", title: "8-dars", subtitle: "Narsalarim: Have you got…?", color: "green", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-3.mp4", title: "Vox pops 3", kind: "intervyu", start: null, end: null } },
  { code: "A1-09", level: "A1", title: "9-dars", subtitle: "Oilam: my, his, her, 's", color: "orange", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-03.mp4", title: "A gadget-free life", kind: "hujjatli", start: null, end: null } },
  { code: "A1-10", level: "A1", title: "10-dars", subtitle: "Men haqimda: Present Simple", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-11", level: "A1", title: "11-dars", subtitle: "Yo'lda: don't / doesn't", color: "purple", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-4.mp4", title: "Vox pops 4", kind: "intervyu", start: null, end: null } },
  { code: "A1-12", level: "A1", title: "12-dars", subtitle: "Kun tartibim: Do you…?", color: "green", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-04.mp4", title: "A day in the life of a journalist", kind: "hujjatli", start: null, end: null } },
  { code: "A1-13", level: "A1", title: "13-dars", subtitle: "Kiyim: always, never", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-14", level: "A1", title: "14-dars", subtitle: "Binolar: Wh- savollar", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-5.mp4", title: "Vox pops 5", kind: "intervyu", start: null, end: null } },
  { code: "A1-15", level: "A1", title: "15-dars", subtitle: "Uslub va tana", color: "purple", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-05.mp4", title: "Architecture in Amsterdam", kind: "hujjatli", start: null, end: null } },
  { code: "A1-16", level: "A1", title: "16-dars", subtitle: "Shahrim: there is / there are", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-17", level: "A1", title: "17-dars", subtitle: "Mehmonxonada: Is there…?", color: "orange", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-6.mp4", title: "Vox pops 6", kind: "intervyu", start: null, end: null } },
  { code: "A1-18", level: "A1", title: "18-dars", subtitle: "Uy-joy: each / all the", color: "blue", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-06.mp4", title: "House searching", kind: "hujjatli", start: null, end: null } },
  { code: "A1-19", level: "A1", title: "19-dars", subtitle: "Qobiliyatlar: can / can't", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "A1-20", level: "A1", title: "20-dars", subtitle: "Yordam bera olasizmi?", color: "green", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-7.mp4", title: "Vox pops 7", kind: "intervyu", start: null, end: null } },
  { code: "A1-21", level: "A1", title: "21-dars", subtitle: "Sevimli mashg'ulotlar: like + -ing", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-07.mp4", title: "An unusual hobby", kind: "hujjatli", start: null, end: null } },
  { code: "A1-22", level: "A1", title: "22-dars", subtitle: "Bolaligimizda: was / were", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-23", level: "A1", title: "23-dars", subtitle: "O'tmishdagi hayot: -ed", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-8.mp4", title: "Vox pops 8", kind: "intervyu", start: null, end: null } },
  { code: "A1-24", level: "A1", title: "24-dars", subtitle: "Unutilmas lahzalar: me, him, them", color: "green", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-08.mp4", title: "The Wright siblings", kind: "hujjatli", start: null, end: null } },
  { code: "A1-25", level: "A1", title: "25-dars", subtitle: "Yaxshi xotiralar: went, saw, bought", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-26", level: "A1", title: "26-dars", subtitle: "Bahona: didn't / Did you…?", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-9.mp4", title: "Vox pops 9", kind: "intervyu", start: null, end: null } },
  { code: "A1-27", level: "A1", title: "27-dars", subtitle: "Yangiliklar va ob-havo: ago", color: "purple", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-09.mp4", title: "Whatever the weather", kind: "hujjatli", start: null, end: null } },
  { code: "A1-28", level: "A1", title: "28-dars", subtitle: "Rejalar: going to", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "A1-29", level: "A1", title: "29-dars", subtitle: "Yangi hayot: Are you going to…? · at / on / in", color: "orange", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a1/video/voxpops-10.mp4", title: "Vox pops 10", kind: "intervyu", start: null, end: null } },
  { code: "A1-30", level: "A1", title: "30-dars", subtitle: "Kafeda: would like", color: "blue", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a1/video/report-10.mp4", title: "A New York cafe", kind: "hujjatli", start: null, end: null } },
  { code: "A1-T", level: "A1", title: "Takrorlash", subtitle: "A1 darajasi bo'yicha umumiy takror", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "A2-01", level: "A2", title: "1-dars", subtitle: "Multicultural cities: to be, nationalities", color: "blue", icon: "chat", locked: 0, date: "", clip: { url: "media:navigate-a2/video/report-01.mp4", title: "Brighton language exchange", kind: "hujjatli", start: null, end: null } },
  { code: "A2-02", level: "A2", title: "2-dars", subtitle: "Family and me: my, his, 's", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-1.mp4", title: "Vox pops 1: oila haqida", kind: "intervyu", start: null, end: null } },
  { code: "A2-03", level: "A2", title: "3-dars", subtitle: "A scientist's day: present simple, hardly ever", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-2.mp4", title: "Vox pops 2: kundalik ishlar", kind: "intervyu", start: null, end: null } },
  { code: "A2-04", level: "A2", title: "4-dars", subtitle: "Life in space: don't / doesn't, the time", color: "green", icon: "chart", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-02.mp4", title: "The Menna family", kind: "hujjatli", start: null, end: null } },
  { code: "A2-05", level: "A2", title: "5-dars", subtitle: "Shall we meet? Invitations, and / but / because", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "A2-06", level: "A2", title: "6-dars", subtitle: "Unusual jobs: Is…? / Does…?", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "A2-07", level: "A2", title: "7-dars", subtitle: "The world of work: Wh- questions, -er", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-3.mp4", title: "Vox pops 3: ish haqida", kind: "intervyu", start: null, end: null } },
  { code: "A2-08", level: "A2", title: "8-dars", subtitle: "Requests and emails: Can I…? / Could you…?", color: "green", icon: "chart", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-03.mp4", title: "An Iranian doctor in the USA", kind: "hujjatli", start: null, end: null } },
  { code: "A2-09", level: "A2", title: "9-dars", subtitle: "Places in a town: there is / there are", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "A2-10", level: "A2", title: "10-dars", subtitle: "Where I live: a / an / the, above, below", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-4.mp4", title: "Vox pops 4: where I live", kind: "intervyu", start: null, end: null } },
  { code: "A2-11", level: "A2", title: "11-dars", subtitle: "Asking the way: turn left, don't…", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-04.mp4", title: "Almas Tower", kind: "hujjatli", start: null, end: null } },
  { code: "A2-12", level: "A2", title: "12-dars", subtitle: "Shopping then and now: can / could", color: "green", icon: "chart", locked: 1, date: "", clip: null },
  { code: "A2-13", level: "A2", title: "13-dars", subtitle: "What are you wearing? Present continuous", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-5.mp4", title: "Vox pops 5: clothes", kind: "intervyu", start: null, end: null } },
  { code: "A2-14", level: "A2", title: "14-dars", subtitle: "In a shop: adjectives and adverbs", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-05.mp4", title: "Camden Market", kind: "hujjatli", start: null, end: null } },
  { code: "A2-15", level: "A2", title: "15-dars", subtitle: "Don't give up! was / were", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-6.mp4", title: "Vox pops 6: the past", kind: "intervyu", start: null, end: null } },
  { code: "A2-16", level: "A2", title: "16-dars", subtitle: "Stories: past simple (-ed)", color: "green", icon: "chart", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-06.mp4", title: "Istanbul", kind: "hujjatli", start: null, end: null } },
  { code: "A2-17", level: "A2", title: "17-dars", subtitle: "My health, my business: irregular past", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-7.mp4", title: "Vox pops 7: health", kind: "intervyu", start: null, end: null } },
  { code: "A2-18", level: "A2", title: "18-dars", subtitle: "Sporting heroes: didn't, opinions", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-07.mp4", title: "Health and fitness in New York", kind: "hujjatli", start: null, end: null } },
  { code: "A2-19", level: "A2", title: "19-dars", subtitle: "I went to…: past simple questions", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-8.mp4", title: "Vox pops 8: holidays", kind: "intervyu", start: null, end: null } },
  { code: "A2-20", level: "A2", title: "20-dars", subtitle: "Journeys: should, have to", color: "green", icon: "chart", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-08.mp4", title: "Adventure holidays", kind: "hujjatli", start: null, end: null } },
  { code: "A2-21", level: "A2", title: "21-dars", subtitle: "Food and drink: some / any", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-9.mp4", title: "Vox pops 9: food", kind: "intervyu", start: null, end: null } },
  { code: "A2-22", level: "A2", title: "22-dars", subtitle: "In the kitchen: much / many / a lot of", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-09.mp4", title: "Making a pizza", kind: "hujjatli", start: null, end: null } },
  { code: "A2-23", level: "A2", title: "23-dars", subtitle: "The weather: comparatives", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-10.mp4", title: "The Grand Canyon", kind: "hujjatli", start: null, end: null } },
  { code: "A2-24", level: "A2", title: "24-dars", subtitle: "Natural wonders: superlatives", color: "green", icon: "chart", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-10.mp4", title: "Vox pops 10: natural wonders", kind: "intervyu", start: null, end: null } },
  { code: "A2-25", level: "A2", title: "25-dars", subtitle: "Community spirit: going to", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-11-1.mp4", title: "Vox pops 11: helping others", kind: "intervyu", start: null, end: null } },
  { code: "A2-26", level: "A2", title: "26-dars", subtitle: "New challenges: to + verb (purpose)", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-11.mp4", title: "Silicon Fen", kind: "hujjatli", start: null, end: null } },
  { code: "A2-27", level: "A2", title: "27-dars", subtitle: "Technology: strong adjectives and offers", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-a2/video/voxpops-11-2.mp4", title: "Vox pops 11: technology", kind: "intervyu", start: null, end: null } },
  { code: "A2-28", level: "A2", title: "28-dars", subtitle: "Artistic talent: present perfect, ever / never", color: "green", icon: "chart", locked: 1, date: "", clip: null },
  { code: "A2-29", level: "A2", title: "29-dars", subtitle: "At the movies: present perfect or past simple", color: "blue", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-a2/video/report-12.mp4", title: "Park Theatre", kind: "hujjatli", start: null, end: null } },
  { code: "A2-30", level: "A2", title: "30-dars", subtitle: "Bollywood and phone calls", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  // ---------- B1 — Pre-intermediate (Navigate B1: har unitdan 3 dars — x.1, x.2, x.3–5) ----------
  { code: "B1-01", level: "B1", title: "1-dars", subtitle: "Time types: daily life, question forms", color: "blue", icon: "chat", locked: 0, date: "", clip: null },
  { code: "B1-02", level: "B1", title: "2-dars", subtitle: "Free time: present simple, adverbs of frequency", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-03", level: "B1", title: "3-dars", subtitle: "Photos and weather: likes and dislikes, and / but / so", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-04", level: "B1", title: "4-dars", subtitle: "Street life: present simple and continuous", color: "green", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-05", level: "B1", title: "5-dars", subtitle: "Home life: who, which, that, where", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-06", level: "B1", title: "6-dars", subtitle: "City life: phrases with on, directions, text messages", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-07", level: "B1", title: "7-dars", subtitle: "The man who fell to Earth: past simple", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-08", level: "B1", title: "8-dars", subtitle: "One man's lift nightmare: past simple and continuous", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-09", level: "B1", title: "9-dars", subtitle: "Strangers and stories: adverbs of manner, telling a story", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-10", level: "B1", title: "10-dars", subtitle: "Changing directions: verbs with -ing and to", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-11", level: "B1", title: "11-dars", subtitle: "Living without the internet: future plans", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-12", level: "B1", title: "12-dars", subtitle: "Challenges and invitations: get, making arrangements", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-13", level: "B1", title: "13-dars", subtitle: "Your world in objects: articles", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-14", level: "B1", title: "14-dars", subtitle: "It's all about the money: quantifiers", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-15", level: "B1", title: "15-dars", subtitle: "Living with less: linkers, suffixes, returning a product", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-16", level: "B1", title: "16-dars", subtitle: "The quiet revolution: character and comparisons", color: "green", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-17", level: "B1", title: "17-dars", subtitle: "A long way home: family, present perfect and past simple", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-18", level: "B1", title: "18-dars", subtitle: "Good manners and good news: just, already, yet", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-19", level: "B1", title: "19-dars", subtitle: "On the move: transport, will and might", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-20", level: "B1", title: "20-dars", subtitle: "Getting away: holidays, something, anyone, nowhere", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-21", level: "B1", title: "21-dars", subtitle: "Extreme places and hotels: -ed and -ing adjectives", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-22", level: "B1", title: "22-dars", subtitle: "The amazing human brain: can, be able to", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-23", level: "B1", title: "23-dars", subtitle: "A successful education: must, have to, can", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-24", level: "B1", title: "24-dars", subtitle: "Words and bad connections: make and do", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-25", level: "B1", title: "25-dars", subtitle: "Greetings around the world: if + will / might", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-26", level: "B1", title: "26-dars", subtitle: "Health and fitness: when, as soon as, before + present", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-27", level: "B1", title: "27-dars", subtitle: "Doctors, letters and advice: verb + preposition", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-28", level: "B1", title: "28-dars", subtitle: "A question of taste: describing food, the -ing form", color: "green", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-29", level: "B1", title: "29-dars", subtitle: "Where food comes from: containers, the passive", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-30", level: "B1", title: "30-dars", subtitle: "Food waste and restaurants: problems and reviews", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-31", level: "B1", title: "31-dars", subtitle: "A better world: global issues, if + past + would", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-32", level: "B1", title: "32-dars", subtitle: "Breaking news: media and disasters, used to", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-33", level: "B1", title: "33-dars", subtitle: "Underwater art: phrasal verbs, giving opinions", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "B1-34", level: "B1", title: "34-dars", subtitle: "The working environment: jobs, for and since", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B1-35", level: "B1", title: "35-dars", subtitle: "The changing face of work: job tasks, to + infinitive", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B1-36", level: "B1", title: "36-dars", subtitle: "How (not) to get that job: linkers, CVs, interviews", color: "green", icon: "book", locked: 1, date: "", clip: null },
  // ---------- B2 — Upper-intermediate (Navigate B2: har unitdan 3 dars — x.1, x.2, x.3–5) ----------
  { code: "B2-01", level: "B2", title: "1-dars", subtitle: "The rules of conversation: question types", color: "blue", icon: "chat", locked: 0, date: "", clip: { url: "media:navigate-b2/video/voxpops-01.mp4", title: "Vox pops 1: conversation", kind: "intervyu", start: null, end: null } },
  { code: "B2-02", level: "B2", title: "2-dars", subtitle: "Letters and emails: present perfect simple and continuous", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-03", level: "B2", title: "3-dars", subtitle: "Whistles, phones and emails: verbs + prepositions", color: "purple", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-01.mp4", title: "Minority languages in the British Isles", kind: "hujjatli", start: null, end: null } },
  { code: "B2-04", level: "B2", title: "4-dars", subtitle: "Out of your comfort zone: narrative tenses", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-05", level: "B2", title: "5-dars", subtitle: "An extraordinary escape: past perfect, feelings", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-06", level: "B2", title: "6-dars", subtitle: "Travel stories: American English, complaints", color: "orange", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-02.mp4", title: "Learning holidays", kind: "hujjatli", start: null, end: null } },
  { code: "B2-07", level: "B2", title: "7-dars", subtitle: "Invest in your future: will, going to, present forms", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-08", level: "B2", title: "8-dars", subtitle: "Time and money: future continuous and perfect", color: "green", icon: "chart", locked: 1, date: "", clip: null },
  { code: "B2-09", level: "B2", title: "9-dars", subtitle: "Gold and predictions: noun suffixes, opinion essay", color: "blue", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-03.mp4", title: "The future of work", kind: "hujjatli", start: null, end: null } },
  { code: "B2-10", level: "B2", title: "10-dars", subtitle: "Inventive ideas: the passive, how things work", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-11", level: "B2", title: "11-dars", subtitle: "Creative environments: causative have and get", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-12", level: "B2", title: "12-dars", subtitle: "Yarn-bombing and good teachers: confused words, opinions", color: "green", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-04.mp4", title: "La Belle Époque", kind: "hujjatli", start: null, end: null } },
  { code: "B2-13", level: "B2", title: "13-dars", subtitle: "Childhood memories: verbs with -ing and infinitive", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-14", level: "B2", title: "14-dars", subtitle: "Bored! Other uses of -ing and to-infinitive", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-15", level: "B2", title: "15-dars", subtitle: "Right brain, left brain? Linkers, solutions, advice", color: "purple", icon: "chat", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-05.mp4", title: "Boredom", kind: "hujjatli", start: null, end: null } },
  { code: "B2-16", level: "B2", title: "16-dars", subtitle: "Crossing cultures: articles", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-17", level: "B2", title: "17-dars", subtitle: "Alone or together? Determiners and quantifiers", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-18", level: "B2", title: "18-dars", subtitle: "Online communities: collocations, strangers, data", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-19", level: "B2", title: "19-dars", subtitle: "Finders keepers? Present modal verbs, crime", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-20", level: "B2", title: "20-dars", subtitle: "Rules at work: past modals of deduction", color: "green", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-21", level: "B2", title: "21-dars", subtitle: "The carrot or the stick? Prefixes, agreeing and disagreeing", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-22", level: "B2", title: "22-dars", subtitle: "The Internet of Things: relative clauses", color: "orange", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-23", level: "B2", title: "23-dars", subtitle: "Gen X, Gen Y, Gen Z: participle clauses", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-24", level: "B2", title: "24-dars", subtitle: "Old World, New World: adjectives + prepositions, impressions", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-25", level: "B2", title: "25-dars", subtitle: "Dark days and white nights: adjectives and adverbs", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-26", level: "B2", title: "26-dars", subtitle: "Sleep: used to, would, be/get used to", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-27", level: "B2", title: "27-dars", subtitle: "Man and the moon: reference, synonyms, interrupting", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-28", level: "B2", title: "28-dars", subtitle: "Can you believe your eyes? Order of adjectives", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-29", level: "B2", title: "29-dars", subtitle: "Sense of humour: if, unless, in case, as soon as", color: "blue", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-30", level: "B2", title: "30-dars", subtitle: "Taste and sound: sense verbs, checking and clarifying", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-31", level: "B2", title: "31-dars", subtitle: "Extreme streaming: reported speech", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "B2-32", level: "B2", title: "32-dars", subtitle: "Positive news: reporting verbs", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "B2-33", level: "B2", title: "33-dars", subtitle: "Listicles and going viral: adjective suffixes, retelling news", color: "blue", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-34", level: "B2", title: "34-dars", subtitle: "Nearest and dearest: unreal conditionals", color: "orange", icon: "book", locked: 1, date: "", clip: { url: "media:navigate-b2/video/voxpops-12.mp4", title: "Vox pops 12: family", kind: "intervyu", start: null, end: null } },
  { code: "B2-35", level: "B2", title: "35-dars", subtitle: "If I could turn back time: wish and if only", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "B2-36", level: "B2", title: "36-dars", subtitle: "Hipsters and hindsight: vague language, compound adjectives", color: "blue", icon: "headphones", locked: 1, date: "", clip: { url: "media:navigate-b2/video/report-12.mp4", title: "Dynasty – the Churchills", kind: "hujjatli", start: null, end: null } },
  // ---------- EF-ELE — English File Elementary (har Filedan 3 dars — A, B, C; Practical English C darsida) ----------
  { code: "EF-ELE-01", level: "EF-ELE", title: "1-dars", subtitle: "Welcome to the class: be (+), days, numbers 0–20", color: "blue", icon: "chat", locked: 0, date: "", clip: null },
  { code: "EF-ELE-02", level: "EF-ELE", title: "2-dars", subtitle: "One world: countries, be (-) and (?), numbers 21–100", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "EF-ELE-03", level: "EF-ELE", title: "3-dars", subtitle: "What's your email? Possessive adjectives, checking into a hotel", color: "purple", icon: "book", locked: 1, date: "", clip: { url: "https://www.youtube.com/watch?v=HX0xSAvoiSc", title: "Practical English 1: checking in", kind: "film", start: null, end: null } },
  { code: "EF-ELE-04", level: "EF-ELE", title: "4-dars", subtitle: "Are you tidy or untidy? Things, plurals, in / on / under", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "EF-ELE-05", level: "EF-ELE", title: "5-dars", subtitle: "Made in America: colours, adjectives, very / really / quite", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-06", level: "EF-ELE", title: "6-dars", subtitle: "Slow down! Feelings, imperatives, let's", color: "orange", icon: "chat", locked: 1, date: "", clip: null },
  { code: "EF-ELE-07", level: "EF-ELE", title: "7-dars", subtitle: "Britain: the good and the bad — present simple (+) and (-)", color: "purple", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "EF-ELE-08", level: "EF-ELE", title: "8-dars", subtitle: "9 to 5 — jobs, present simple questions", color: "green", icon: "chat", locked: 1, date: "", clip: null },
  { code: "EF-ELE-09", level: "EF-ELE", title: "9-dars", subtitle: "Love me, love my dog — question words; buying a coffee", color: "orange", icon: "headphones", locked: 1, date: "", clip: { url: "https://www.youtube.com/watch?v=TaUrH4N0aGg", title: "Practical English 2: Rob and Jenny meet", kind: "film", start: null, end: null } },
  { code: "EF-ELE-10", level: "EF-ELE", title: "10-dars", subtitle: "Family photos — family, possessive 's, Whose", color: "purple", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-11", level: "EF-ELE", title: "11-dars", subtitle: "From morning to night — daily routine, at / in / on", color: "green", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "EF-ELE-12", level: "EF-ELE", title: "12-dars", subtitle: "Blue Zones — months, always / usually / never, How often", color: "blue", icon: "chart", locked: 1, date: "", clip: null },
  { code: "EF-ELE-13", level: "EF-ELE", title: "13-dars", subtitle: "Vote for me! — verb phrases, can / can't", color: "orange", icon: "headphones", locked: 1, date: "", clip: null },
  { code: "EF-ELE-14", level: "EF-ELE", title: "14-dars", subtitle: "A quiet life? — noise, present continuous", color: "purple", icon: "chat", locked: 1, date: "", clip: null },
  { code: "EF-ELE-15", level: "EF-ELE", title: "15-dars", subtitle: "A city for all seasons — weather, present simple or continuous; buying clothes", color: "green", icon: "book", locked: 1, date: "", clip: { url: "https://www.youtube.com/watch?v=YpeS4a9hYco", title: "Practical English 3: buying a shirt", kind: "film", start: null, end: null } },
  { code: "EF-ELE-16", level: "EF-ELE", title: "16-dars", subtitle: "A North African story — words in a story, object pronouns", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-17", level: "EF-ELE", title: "17-dars", subtitle: "The third Friday in June — ordinal numbers and dates, like + -ing", color: "orange", icon: "calendar", locked: 1, date: "", clip: null },
  { code: "EF-ELE-18", level: "EF-ELE", title: "18-dars", subtitle: "Making music — instruments and musicians, be or do?", color: "purple", icon: "music", locked: 1, date: "", clip: null },
  { code: "EF-ELE-19", level: "EF-ELE", title: "19-dars", subtitle: "Selfies — jobs (writer, artist), was / were", color: "yellow", icon: "camera", locked: 1, date: "", clip: null },
  { code: "EF-ELE-20", level: "EF-ELE", title: "20-dars", subtitle: "Wrong name, wrong place — past time expressions, past simple regular verbs", color: "orange", icon: "plane", locked: 1, date: "", clip: null },
  { code: "EF-ELE-21", level: "EF-ELE", title: "21-dars", subtitle: "Happy New Year? — irregular verbs, go / have / get; asking the way", color: "yellow", icon: "book", locked: 1, date: "", clip: { url: "https://www.youtube.com/watch?v=7EYOpQrIQVQ", title: "Practical English 4: asking the way", kind: "film", start: null, end: null } },
  { code: "EF-ELE-22", level: "EF-ELE", title: "22-dars", subtitle: "A murder mystery — past simple regular and irregular", color: "red", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-23", level: "EF-ELE", title: "23-dars", subtitle: "A house with a history — the house, there is / there are, some / any", color: "green", icon: "home", locked: 1, date: "", clip: null },
  { code: "EF-ELE-24", level: "EF-ELE", title: "24-dars", subtitle: "Room 333 — prepositions of place and movement, there was / there were", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-25", level: "EF-ELE", title: "25-dars", subtitle: "#mydinnerlastnight — food and drink, a / an, some / any", color: "red", icon: "food", locked: 1, date: "", clip: null },
  { code: "EF-ELE-26", level: "EF-ELE", title: "26-dars", subtitle: "White gold — food containers, how much / how many, quantifiers", color: "red", icon: "food", locked: 1, date: "", clip: null },
  { code: "EF-ELE-27", level: "EF-ELE", title: "27-dars", subtitle: "Facts and figures — comparatives, high numbers; at a restaurant", color: "red", icon: "chart", locked: 1, date: "", clip: { url: "https://www.youtube.com/watch?v=tc3HJGsZ-Ms", title: "Practical English 5: at a restaurant", kind: "film", start: null, end: null } },
  { code: "EF-ELE-28", level: "EF-ELE", title: "28-dars", subtitle: "The most dangerous place… — places and buildings, superlatives", color: "blue", icon: "home", locked: 1, date: "", clip: null },
  { code: "EF-ELE-29", level: "EF-ELE", title: "29-dars", subtitle: "Five continents in a day — be going to (plans), city holidays", color: "blue", icon: "plane", locked: 1, date: "", clip: null },
  { code: "EF-ELE-30", level: "EF-ELE", title: "30-dars", subtitle: "The fortune teller — verb phrases, be going to (predictions)", color: "blue", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-31", level: "EF-ELE", title: "31-dars", subtitle: "Culture shock — adverbs of manner and modifiers, money", color: "yellow", icon: "chat", locked: 1, date: "", clip: null },
  { code: "EF-ELE-32", level: "EF-ELE", title: "32-dars", subtitle: "Experiences or things? — verb + to + infinitive, bucket list", color: "yellow", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-33", level: "EF-ELE", title: "33-dars", subtitle: "How smart is your phone? — phones and the internet, the or no the; public transport", color: "yellow", icon: "chat", locked: 1, date: "", clip: null },
  { code: "EF-ELE-34", level: "EF-ELE", title: "34-dars", subtitle: "I've seen it ten times! — present perfect, irregular past participles", color: "green", icon: "book", locked: 1, date: "", clip: null },
  { code: "EF-ELE-35", level: "EF-ELE", title: "35-dars", subtitle: "He's been everywhere! — present perfect or past simple, irregular verbs", color: "green", icon: "food", locked: 1, date: "", clip: null },
  { code: "EF-ELE-36", level: "EF-ELE", title: "36-dars", subtitle: "The English File interview — revision: question formation", color: "green", icon: "chat", locked: 1, date: "", clip: null },
];

export async function seedDatabase() {
  // ---------- Foydalanuvchi (demo hisob) ----------
  const passwordHash = bcrypt.hashSync("demo1234", 10);

  const [demoUser] = await sql<{ id: number }[]>`
    INSERT INTO users (name, email, password_hash, avatar_url, course, level, coins, stars,
      branch_rank, group_rank, battle_wins, august_average, reading_pct, writing_pct, listening_pct, speaking_pct)
    VALUES (
      ${"Abdulqodir Xabibullayev"}, ${"demo@avangard-english.uz"}, ${passwordHash}, ${null},
      ${"Ingliz tili kursi"}, ${"A1"}, ${11130}, ${6006}, ${20}, ${5}, ${7}, ${78.98}, ${96}, ${100}, ${90}, ${100}
    )
    RETURNING id
  `;
  const userId = demoUser.id;

  await sql`
    INSERT INTO users (name, email, password_hash, avatar_url, course, level, coins, stars,
      branch_rank, group_rank, battle_wins, august_average, reading_pct, writing_pct, listening_pct, speaking_pct)
    VALUES (
      ${"Madina Yusupova"}, ${"madina@avangard-english.uz"}, ${passwordHash}, ${null},
      ${"Ingliz tili kursi"}, ${"A2"}, ${9820}, ${5210}, ${4}, ${2}, ${9}, ${81.2}, ${92}, ${95}, ${88}, ${97}
    )
  `;

  // ---------- Darajalar ----------
  const levelIds: Record<string, number> = {};
  for (let i = 0; i < LEVELS.length; i++) {
    const l = LEVELS[i];
    const [row] = await sql<{ id: number }[]>`
      INSERT INTO levels (code, title, description, order_index, locked)
      VALUES (${l.code}, ${l.title}, ${l.description}, ${i + 1}, ${l.locked})
      RETURNING id
    `;
    levelIds[l.code] = row.id;
  }

  // ---------- Darslar ----------
  const unitIds: Record<string, number> = {};
  const unitOrderByLevel: Record<string, number> = {};
  for (const u of UNITS) {
    unitOrderByLevel[u.level] = (unitOrderByLevel[u.level] || 0) + 1;
    unitIds[u.code] = await insertUnit(sql, levelIds[u.level], unitOrderByLevel[u.level], u);
  }

  // ---------- Lug'at va mashqlar ----------
  for (const lesson of LESSON_CONTENT) {
    for (const [i, round] of lesson.rounds.entries()) {
      await insertRound(sql, unitIds[lesson.code], round.title, i + 1, round.words);
    }
    await insertExercises(sql, unitIds[lesson.code], lesson.exercises);
  }

  // ---------- Baholar (Marks) ----------
  await sql`
    INSERT INTO marks (user_id, unit_id, subject, score, max_score, date)
    VALUES (${userId}, ${unitIds[UNITS[0]?.code] ?? null}, ${"Tinglab tushunish"}, ${96}, ${100}, ${"2026-08-11"})
  `;
  await sql`
    INSERT INTO marks (user_id, unit_id, subject, score, max_score, date)
    VALUES (${userId}, ${null}, ${"Sinov testi (A1 darajasi)"}, ${78}, ${100}, ${"2026-08-17"})
  `;

  // ---------- Qo'shimcha darslar (Extra lessons) ----------
  // Diqqat: `sql(rows)` helper'ining o'zi "(ustunlar) values (...)" qismini
  // to'liq generatsiya qiladi — shuning uchun ustunlar ro'yxati va "VALUES"
  // so'zini alohida yozish shart emas (aks holda ustunlar ikki marta
  // yozilib, "INSERT has more target columns than expressions" xatosi
  // chiqadi).
  await sql`
    INSERT INTO extra_lessons ${sql([
      {
        title: "Speaking Club — suhbat klubi",
        description: "Kundalik mavzularda kichik guruhlarda ingliz tilida erkin suhbat mashqi.",
        teacher: "Emily Carter",
        date_label: "21 avg",
        time_label: "18:00 - 19:00",
        seats_total: 12,
        seats_taken: 7,
      },
      {
        title: "Grammatika bo'yicha individual maslahat",
        description: "Zamonlar va artikllar bo'yicha o'qituvchi bilan yakka tartibda ishlash.",
        teacher: "James Wilson",
        date_label: "23 avg",
        time_label: "17:00 - 18:00",
        seats_total: 8,
        seats_taken: 8,
      },
      {
        title: "Tinglab tushunish mashg'uloti",
        description: "Ingliz tilidagi audio va videolarni tinglab tushunish amaliyoti (IELTS Listening uslubida).",
        teacher: "Sarah Kim",
        date_label: "25 avg",
        time_label: "19:00 - 20:00",
        seats_total: 15,
        seats_taken: 4,
      },
    ])}
  `;
}
