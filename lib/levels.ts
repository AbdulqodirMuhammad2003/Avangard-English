/**
 * Darajalar: CEFR (A1–B2) va oxirida IELTS'ga tayyorlov. Har bir darajaning
 * taxminiy IELTS bali ko'rsatiladi. Seed (lib/seed-data.ts), darslar sahifasi,
 * sertifikat va qo'llanmalar shu ro'yxatdan foydalanadi.
 */
export interface LevelInfo {
  /** Bazadagi kod (levels.code, users.level). English File darajalari — EF- bilan. */
  code: string;
  /** Saytda ko'rinadigan qisqa nom (bo'lmasa — code). */
  label?: string;
  /** O'zbekcha nomi. */
  uz: string;
  /** Inglizcha (CEFR) nomi. */
  en: string;
  /** Taxminiy IELTS bali, masalan "4.0–5.0". */
  ielts: string;
  description: string;
  /** Inglizcha tavsif (A2 va undan yuqori darajadagi o'quvchilar uchun). */
  descriptionEn: string;
}

export const LEVEL_INFO: LevelInfo[] = [
  {
    code: "A1",
    uz: "Boshlang'ich daraja",
    en: "Beginner",
    ielts: "2.0–3.0",
    description: "Ingliz tilini noldan boshlaymiz: alifbo, salomlashish, oila, sonlar va kundalik so'zlar.",
    descriptionEn: "English from zero: the alphabet, greetings, family, numbers and everyday words.",
  },
  {
    code: "A2",
    uz: "Elementar daraja",
    en: "Elementary",
    ielts: "3.0–4.0",
    description: "Oddiy suhbatlar, o'tgan va kelasi zamon, kengroq so'z boyligi.",
    descriptionEn: "Simple conversations, the past and the future, and a bigger vocabulary.",
  },
  {
    code: "B1",
    uz: "O'rta daraja",
    en: "Intermediate",
    ielts: "4.0–5.0",
    description: "Murakkabroq grammatika va erkin muloqot ko'nikmalari.",
    descriptionEn: "More complex grammar and the skills to speak freely.",
  },
  {
    code: "B2",
    uz: "Yuqori o'rta daraja",
    en: "Upper-Intermediate",
    ielts: "5.5–6.5",
    description: "Ilg'or grammatika, rasmiy nutq va o'z fikrini asoslab bayon qilish.",
    descriptionEn: "Advanced grammar, formal speech and giving reasons for your opinions.",
  },
  {
    code: "IELTS",
    uz: "IELTS'ga tayyorlov",
    en: "IELTS Preparation",
    ielts: "6.0–7.5",
    description: "Imtihonning to'rt qismi: Listening, Reading, Writing va Speaking strategiyalari.",
    descriptionEn: "All four parts of the exam: strategies for Listening, Reading, Writing and Speaking.",
  },
  // ---------- English File kursi (lib/levels.ts: CURRICULA) ----------
  {
    code: "EF-BEG",
    label: "A1",
    uz: "Boshlang'ich daraja",
    en: "English File Beginner",
    ielts: "2.0–3.0",
    description: "Ingliz tilini noldan boshlaymiz: salomlashish, oila, sonlar va kundalik so'zlar.",
    descriptionEn: "English from zero: greetings, family, numbers and everyday words.",
  },
  {
    code: "EF-ELE",
    label: "A2",
    uz: "Elementar daraja",
    en: "English File Elementary",
    ielts: "3.0–4.0",
    description: "Oddiy suhbatlar, o'tgan va kelasi zamon, kengroq so'z boyligi.",
    descriptionEn: "Simple conversations, the past and the future, and a bigger vocabulary.",
  },
  {
    code: "EF-PRE",
    label: "A2+",
    uz: "O'rtadan quyi daraja",
    en: "English File Pre-intermediate",
    ielts: "3.5–4.5",
    description: "Kundalik mavzularda erkinroq gapirish va asosiy zamonlarni mustahkamlash.",
    descriptionEn: "Speaking more freely about everyday topics and practising the main tenses.",
  },
  {
    code: "EF-INT",
    label: "B1",
    uz: "O'rta daraja",
    en: "English File Intermediate",
    ielts: "4.0–5.0",
    description: "Murakkabroq grammatika va erkin muloqot ko'nikmalari.",
    descriptionEn: "More complex grammar and the skills to speak freely.",
  },
  {
    code: "EF-UPP",
    label: "B2",
    uz: "Yuqori o'rta daraja",
    en: "English File Upper-intermediate",
    ielts: "5.5–6.5",
    description: "Ilg'or grammatika, rasmiy nutq va o'z fikrini asoslab bayon qilish.",
    descriptionEn: "Advanced grammar, formal speech and giving reasons for your opinions.",
  },
  {
    code: "EF-ADV",
    label: "C1",
    uz: "Ilg'or daraja",
    en: "English File Advanced",
    ielts: "6.5–7.5",
    description: "Murakkab matnlar, nozik ma'no farqlari va akademik nutq.",
    descriptionEn: "Complex texts, fine differences in meaning and academic English.",
  },
];

export const levelInfo = (code: string): LevelInfo | undefined => LEVEL_INFO.find((l) => l.code === code);

/** Daraja nomi saytda: «A1», English File'da ham «A1», «A2+» … */
export const levelLabel = (code: string | null | undefined): string =>
  code ? levelInfo(code)?.label ?? code : "";

/** Kurslar (darsliklar). O'qituvchiga bittasi yoki ikkalasi biriktiriladi
 *  (users.curriculum, COURSE_SETS), o'quvchining kursi esa uning darajasidan
 *  kelib chiqadi. */
export type Curriculum = "navigate" | "englishfile";
export const CURRICULA: Record<Curriculum, { title: string }> = {
  navigate: { title: "Navigate" },
  englishfile: { title: "English File" },
};
export const DEFAULT_CURRICULUM: Curriculum = "navigate";

export const curriculumOfLevel = (code: string | null | undefined): Curriculum =>
  code?.startsWith("EF-") ? "englishfile" : "navigate";

export const asCurriculum = (value: string | null | undefined): Curriculum =>
  value === "englishfile" ? "englishfile" : DEFAULT_CURRICULUM;

/** O'qituvchining kurslari: users.curriculum da bitta kurs yoki vergul bilan ikkalasi. */
export type CourseSet = "navigate" | "englishfile" | "navigate,englishfile";
export const COURSE_SETS: Record<CourseSet, { title: string; courses: Curriculum[] }> = {
  navigate: { title: "Navigate", courses: ["navigate"] },
  englishfile: { title: "English File", courses: ["englishfile"] },
  "navigate,englishfile": { title: "Navigate + English File", courses: ["navigate", "englishfile"] },
};
export const asCourseSet = (value: string | null | undefined): CourseSet =>
  value && value in COURSE_SETS ? (value as CourseSet) : DEFAULT_CURRICULUM;

/** Ikkala kursli o'qituvchi hozir qaysi kursni ko'rayotgani (cookie,
 *  components/CourseSwitch.tsx). Darslar, Baholar, Reyting va o'qituvchi
 *  paneli faqat shu kurs bo'yicha ko'rsatiladi. */
export const COURSE_COOKIE = "avangard_course";

/** Kurslar to'plamidan hozir ko'rsatiladigani: cookie'dagi kurs to'plamda
 *  bo'lsa — o'sha, aks holda birinchisi. */
export const pickCourse = (courses: Curriculum[], chosen: string | null | undefined): Curriculum =>
  courses.find((c) => c === chosen) ?? courses[0] ?? DEFAULT_CURRICULUM;

/** Ikki kursning darajalari bir ro'yxatda bo'lsa (A1 ikkalasida ham bor),
 *  English File darajasiga «EF» qo'shiladi. */
export const levelLabelAmong = (code: string, codes: string[]): string =>
  new Set(codes.map(curriculumOfLevel)).size > 1 && curriculumOfLevel(code) === "englishfile"
    ? `EF ${levelLabel(code)}`
    : levelLabel(code);

/** Kursning birinchi darajasi (yangi o'quvchi shu yerdan boshlaydi). */
export const firstLevelOf = (c: Curriculum): string => (c === "englishfile" ? "EF-BEG" : "A1");
