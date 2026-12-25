/** Mazmuni tayyor darslar: unit kodi → lug'at bosqichlari va mashqlar.
 *  Yangi dars qo'shilganda shu ro'yxatga qo'shiladi. */
import { mixAnswers, type SeedExercise } from "../seed-exercises";
import type { VocabSeed } from "./types";
import { A1_00_EXERCISES, A1_00_ROUNDS } from "./a1-00-alphabet";
import { A1_01_EXERCISES, A1_01_ROUNDS } from "./a1-01-hello";
import { A1_02_EXERCISES, A1_02_ROUNDS } from "./a1-02-where-from";
import { A1_03_EXERCISES, A1_03_ROUNDS } from "./a1-03-spell";
import { A1_04_EXERCISES, A1_04_ROUNDS } from "./a1-04-what-is-this";
import { A1_05_EXERCISES, A1_05_ROUNDS } from "./a1-05-jobs";
import { A1_06_EXERCISES, A1_06_ROUNDS } from "./a1-06-where-time";
import { A1_07_EXERCISES, A1_07_ROUNDS } from "./a1-07-neighbours";
import { A1_08_EXERCISES, A1_08_ROUNDS } from "./a1-08-things";
import { A1_09_EXERCISES, A1_09_ROUNDS } from "./a1-09-family";
import { A1_10_EXERCISES, A1_10_ROUNDS } from "./a1-10-about-me";
import { A1_11_EXERCISES, A1_11_ROUNDS } from "./a1-11-journeys";
import { A1_12_EXERCISES, A1_12_ROUNDS } from "./a1-12-my-day";
import { A1_13_EXERCISES, A1_13_ROUNDS } from "./a1-13-clothes";
import { A1_14_EXERCISES, A1_14_ROUNDS } from "./a1-14-buildings";
import { A1_15_EXERCISES, A1_15_ROUNDS } from "./a1-15-style";
import { A1_16_EXERCISES, A1_16_ROUNDS } from "./a1-16-my-town";
import { A1_17_EXERCISES, A1_17_ROUNDS } from "./a1-17-hotel";
import { A1_18_EXERCISES, A1_18_ROUNDS } from "./a1-18-home";
import { A1_19_EXERCISES, A1_19_ROUNDS } from "./a1-19-abilities";
import { A1_20_EXERCISES, A1_20_ROUNDS } from "./a1-20-requests";
import { A1_21_EXERCISES, A1_21_ROUNDS } from "./a1-21-hobbies";
import { A1_22_EXERCISES, A1_22_ROUNDS } from "./a1-22-childhood";
import { A1_23_EXERCISES, A1_23_ROUNDS } from "./a1-23-past-lives";
import { A1_24_EXERCISES, A1_24_ROUNDS } from "./a1-24-special-moments";
import { A1_25_EXERCISES, A1_25_ROUNDS } from "./a1-25-memories";
import { A1_26_EXERCISES, A1_26_ROUNDS } from "./a1-26-excuses";
import { A1_27_EXERCISES, A1_27_ROUNDS } from "./a1-27-news";
import { A1_28_EXERCISES, A1_28_ROUNDS } from "./a1-28-plans";
import { A1_29_EXERCISES, A1_29_ROUNDS } from "./a1-29-new-life";
import { A1_30_EXERCISES, A1_30_ROUNDS } from "./a1-30-cafe";
import { A1_T_EXERCISES, A1_T_ROUNDS } from "./a1-t-review";
import { A2_01_EXERCISES, A2_01_ROUNDS } from "./a2-01-multicultural";
import { A2_02_EXERCISES, A2_02_ROUNDS } from "./a2-02-family";
import { A2_03_EXERCISES, A2_03_ROUNDS } from "./a2-03-scientist";
import { A2_04_EXERCISES, A2_04_ROUNDS } from "./a2-04-space";
import { A2_05_EXERCISES, A2_05_ROUNDS } from "./a2-05-arrangements";
import { A2_06_EXERCISES, A2_06_ROUNDS } from "./a2-06-jobs";
import { A2_07_EXERCISES, A2_07_ROUNDS } from "./a2-07-work";
import { A2_08_EXERCISES, A2_08_ROUNDS } from "./a2-08-requests";
import { A2_10_EXERCISES, A2_10_ROUNDS } from "./a2-10-home";
import { A2_11_EXERCISES, A2_11_ROUNDS } from "./a2-11-directions";
import { A2_12_EXERCISES, A2_12_ROUNDS } from "./a2-12-shopping";
import { A2_13_EXERCISES, A2_13_ROUNDS } from "./a2-13-wearing";
import { A2_14_EXERCISES, A2_14_ROUNDS } from "./a2-14-in-a-shop";
import { A2_15_EXERCISES, A2_15_ROUNDS } from "./a2-15-dont-give-up";
import { A2_16_EXERCISES, A2_16_ROUNDS } from "./a2-16-stories";
import { A2_17_EXERCISES, A2_17_ROUNDS } from "./a2-17-healthy";
import { A2_18_EXERCISES, A2_18_ROUNDS } from "./a2-18-sporting-heroes";
import { A2_19_EXERCISES, A2_19_ROUNDS } from "./a2-19-holidays";
import { A2_20_EXERCISES, A2_20_ROUNDS } from "./a2-20-journeys";
import { A2_21_EXERCISES, A2_21_ROUNDS } from "./a2-21-food";
import { A2_22_EXERCISES, A2_22_ROUNDS } from "./a2-22-kitchen";
import { A2_23_EXERCISES, A2_23_ROUNDS } from "./a2-23-weather";
import { A2_24_EXERCISES, A2_24_ROUNDS } from "./a2-24-natural-wonders";
import { A2_25_EXERCISES, A2_25_ROUNDS } from "./a2-25-community";
import { A2_26_EXERCISES, A2_26_ROUNDS } from "./a2-26-challenges";
import { A2_27_EXERCISES, A2_27_ROUNDS } from "./a2-27-technology";
import { A2_28_EXERCISES, A2_28_ROUNDS } from "./a2-28-artistic";
import { A2_29_EXERCISES, A2_29_ROUNDS } from "./a2-29-movies";
import { A2_30_EXERCISES, A2_30_ROUNDS } from "./a2-30-arts-phone";
import { A2_09_EXERCISES, A2_09_ROUNDS } from "./a2-09-places";
import { B2_01_EXERCISES, B2_01_ROUNDS } from "./b2-01-conversation";
import { B2_02_EXERCISES, B2_02_ROUNDS } from "./b2-02-letters";
import { B2_03_EXERCISES, B2_03_ROUNDS } from "./b2-03-phone-email";
import { B2_04_EXERCISES, B2_04_ROUNDS } from "./b2-04-comfort-zone";
import { B2_05_EXERCISES, B2_05_ROUNDS } from "./b2-05-escape";
import { B2_06_EXERCISES, B2_06_ROUNDS } from "./b2-06-travel-stories";
import { B2_07_EXERCISES, B2_07_ROUNDS } from "./b2-07-future-jobs";
import { B2_08_EXERCISES, B2_08_ROUNDS } from "./b2-08-time-money";
import { B2_09_EXERCISES, B2_09_ROUNDS } from "./b2-09-gold-predictions";
import { B2_10_EXERCISES, B2_10_ROUNDS } from "./b2-10-inventions";
import { B2_11_EXERCISES, B2_11_ROUNDS } from "./b2-11-creative-offices";
import { B2_12_EXERCISES, B2_12_ROUNDS } from "./b2-12-yarn-bombing";
import { B2_13_EXERCISES, B2_13_ROUNDS } from "./b2-13-memories";
import { B2_14_EXERCISES, B2_14_ROUNDS } from "./b2-14-bored";
import { B2_15_EXERCISES, B2_15_ROUNDS } from "./b2-15-brain-solutions";
import { B2_16_EXERCISES, B2_16_ROUNDS } from "./b2-16-cultures";
import { B2_17_EXERCISES, B2_17_ROUNDS } from "./b2-17-alone-together";
import { B2_18_EXERCISES, B2_18_ROUNDS } from "./b2-18-online-communities";
import { B2_19_EXERCISES, B2_19_ROUNDS } from "./b2-19-finders-keepers";
import { B2_20_EXERCISES, B2_20_ROUNDS } from "./b2-20-rules-at-work";
import { B2_21_EXERCISES, B2_21_ROUNDS } from "./b2-21-carrot-stick";
import { B2_22_EXERCISES, B2_22_ROUNDS } from "./b2-22-internet-of-things";
import { B2_23_EXERCISES, B2_23_ROUNDS } from "./b2-23-generations";
import { B2_24_EXERCISES, B2_24_ROUNDS } from "./b2-24-food-festival";
import { B2_25_EXERCISES, B2_25_ROUNDS } from "./b2-25-dark-days";
import { B2_26_EXERCISES, B2_26_ROUNDS } from "./b2-26-sleep";
import { B2_27_EXERCISES, B2_27_ROUNDS } from "./b2-27-moon-interrupting";
import { B2_28_EXERCISES, B2_28_ROUNDS } from "./b2-28-believe-your-eyes";
import { B2_29_EXERCISES, B2_29_ROUNDS } from "./b2-29-sense-of-humour";
import { B2_30_EXERCISES, B2_30_ROUNDS } from "./b2-30-taste-and-sound";
import { B2_31_EXERCISES, B2_31_ROUNDS } from "./b2-31-binge-watching";
import { B2_32_EXERCISES, B2_32_ROUNDS } from "./b2-32-positive-news";
import { B2_33_EXERCISES, B2_33_ROUNDS } from "./b2-33-listicles-viral";
import { B2_34_EXERCISES, B2_34_ROUNDS } from "./b2-34-nearest-dearest";
import { B2_35_EXERCISES, B2_35_ROUNDS } from "./b2-35-regrets";
import { B2_36_EXERCISES, B2_36_ROUNDS } from "./b2-36-hipsters-hindsight";
import { B1_01_EXERCISES, B1_01_ROUNDS } from "./b1-01-time-types";
import { B1_02_EXERCISES, B1_02_ROUNDS } from "./b1-02-free-time";
import { B1_03_EXERCISES, B1_03_ROUNDS } from "./b1-03-weather-photos";
import { B1_04_EXERCISES, B1_04_ROUNDS } from "./b1-04-street-life";
import { B1_05_EXERCISES, B1_05_ROUNDS } from "./b1-05-home-life";
import { B1_06_EXERCISES, B1_06_ROUNDS } from "./b1-06-city-directions";
import { B1_07_EXERCISES, B1_07_ROUNDS } from "./b1-07-fell-to-earth";
import { B1_08_EXERCISES, B1_08_ROUNDS } from "./b1-08-lift-nightmare";
import { B1_09_EXERCISES, B1_09_ROUNDS } from "./b1-09-telling-stories";
import { B1_10_EXERCISES, B1_10_ROUNDS } from "./b1-10-changing-directions";
import { B1_11_EXERCISES, B1_11_ROUNDS } from "./b1-11-without-internet";
import { B1_12_EXERCISES, B1_12_ROUNDS } from "./b1-12-challenges-invitations";
import { B1_13_EXERCISES, B1_13_ROUNDS } from "./b1-13-objects";
import { B1_14_EXERCISES, B1_14_ROUNDS } from "./b1-14-money";
import { B1_15_EXERCISES, B1_15_ROUNDS } from "./b1-15-living-with-less";
import { B1_16_EXERCISES, B1_16_ROUNDS } from "./b1-16-character";
import { B1_17_EXERCISES, B1_17_ROUNDS } from "./b1-17-long-way-home";
import { B1_18_EXERCISES, B1_18_ROUNDS } from "./b1-18-manners-news";
import { B1_21_EXERCISES, B1_21_ROUNDS } from "./b1-21-cold-city-hotel";
import { B1_19_EXERCISES, B1_19_ROUNDS } from "./b1-19-on-the-move";
import { B1_20_EXERCISES, B1_20_ROUNDS } from "./b1-20-getting-away";
import { B1_22_EXERCISES, B1_22_ROUNDS } from "./b1-22-human-brain";
import { B1_23_EXERCISES, B1_23_ROUNDS } from "./b1-23-education";
import { B1_24_EXERCISES, B1_24_ROUNDS } from "./b1-24-make-do-clarify";
import { B1_25_EXERCISES, B1_25_ROUNDS } from "./b1-25-greetings";
import { B1_26_EXERCISES, B1_26_ROUNDS } from "./b1-26-back-to-nature";
import { B1_27_EXERCISES, B1_27_ROUNDS } from "./b1-27-advice";
import { B1_28_EXERCISES, B1_28_ROUNDS } from "./b1-28-taste";
import { B1_29_EXERCISES, B1_29_ROUNDS } from "./b1-29-canned-food";
import { B1_30_EXERCISES, B1_30_ROUNDS } from "./b1-30-restaurant";
import { B1_31_EXERCISES, B1_31_ROUNDS } from "./b1-31-better-world";
import { B1_32_EXERCISES, B1_32_ROUNDS } from "./b1-32-news";
import { B1_33_EXERCISES, B1_33_ROUNDS } from "./b1-33-opinions";
import { B1_34_EXERCISES, B1_34_ROUNDS } from "./b1-34-working-environment";
import { B1_35_EXERCISES, B1_35_ROUNDS } from "./b1-35-changing-work";
import { B1_36_EXERCISES, B1_36_ROUNDS } from "./b1-36-job-interview";
import { EF_ELE_01_EXERCISES, EF_ELE_01_ROUNDS } from "./ef-ele-01-welcome";
import { EF_ELE_02_EXERCISES, EF_ELE_02_ROUNDS } from "./ef-ele-02-one-world";
import { EF_ELE_03_EXERCISES, EF_ELE_03_ROUNDS } from "./ef-ele-03-email";
import { EF_ELE_04_EXERCISES, EF_ELE_04_ROUNDS } from "./ef-ele-04-tidy";
import { EF_ELE_05_EXERCISES, EF_ELE_05_ROUNDS } from "./ef-ele-05-america";
import { EF_ELE_06_EXERCISES, EF_ELE_06_ROUNDS } from "./ef-ele-06-slow-down";
import { EF_ELE_07_EXERCISES, EF_ELE_07_ROUNDS } from "./ef-ele-07-britain";
import { EF_ELE_08_EXERCISES, EF_ELE_08_ROUNDS } from "./ef-ele-08-nine-to-five";
import { EF_ELE_09_EXERCISES, EF_ELE_09_ROUNDS } from "./ef-ele-09-love-my-dog";
import { EF_ELE_10_EXERCISES, EF_ELE_10_ROUNDS } from "./ef-ele-10-family";
import { EF_ELE_11_EXERCISES, EF_ELE_11_ROUNDS } from "./ef-ele-11-morning-to-night";
import { EF_ELE_12_EXERCISES, EF_ELE_12_ROUNDS } from "./ef-ele-12-blue-zones";
import { EF_ELE_13_EXERCISES, EF_ELE_13_ROUNDS } from "./ef-ele-13-vote-for-me";
import { EF_ELE_14_EXERCISES, EF_ELE_14_ROUNDS } from "./ef-ele-14-quiet-life";
import { EF_ELE_15_EXERCISES, EF_ELE_15_ROUNDS } from "./ef-ele-15-all-seasons";
import { EF_ELE_16_EXERCISES, EF_ELE_16_ROUNDS } from "./ef-ele-16-glass-bottle";
import { EF_ELE_17_EXERCISES, EF_ELE_17_ROUNDS } from "./ef-ele-17-third-friday";
import { EF_ELE_18_EXERCISES, EF_ELE_18_ROUNDS } from "./ef-ele-18-making-music";
import { EF_ELE_19_EXERCISES, EF_ELE_19_ROUNDS } from "./ef-ele-19-selfies";
import { EF_ELE_20_EXERCISES, EF_ELE_20_ROUNDS } from "./ef-ele-20-wrong-place";
import { EF_ELE_21_EXERCISES, EF_ELE_21_ROUNDS } from "./ef-ele-21-new-year";
import { EF_ELE_22_EXERCISES, EF_ELE_22_ROUNDS } from "./ef-ele-22-murder-mystery";
import { EF_ELE_23_EXERCISES, EF_ELE_23_ROUNDS } from "./ef-ele-23-house-history";
import { EF_ELE_24_EXERCISES, EF_ELE_24_ROUNDS } from "./ef-ele-24-room-333";
import { EF_ELE_25_EXERCISES, EF_ELE_25_ROUNDS } from "./ef-ele-25-dinner-last-night";
import { EF_ELE_26_EXERCISES, EF_ELE_26_ROUNDS } from "./ef-ele-26-white-gold";
import { EF_ELE_27_EXERCISES, EF_ELE_27_ROUNDS } from "./ef-ele-27-facts-figures";
import { EF_ELE_28_EXERCISES, EF_ELE_28_ROUNDS } from "./ef-ele-28-dangerous-place";
import { EF_ELE_29_EXERCISES, EF_ELE_29_ROUNDS } from "./ef-ele-29-five-continents";
import { EF_ELE_30_EXERCISES, EF_ELE_30_ROUNDS } from "./ef-ele-30-fortune-teller";
import { EF_ELE_31_EXERCISES, EF_ELE_31_ROUNDS } from "./ef-ele-31-culture-shock";
import { EF_ELE_32_EXERCISES, EF_ELE_32_ROUNDS } from "./ef-ele-32-bucket-list";
import { EF_ELE_33_EXERCISES, EF_ELE_33_ROUNDS } from "./ef-ele-33-smart-phone";
import { EF_ELE_34_EXERCISES, EF_ELE_34_ROUNDS } from "./ef-ele-34-seen-it";
import { EF_ELE_35_EXERCISES, EF_ELE_35_ROUNDS } from "./ef-ele-35-been-everywhere";
import { EF_ELE_36_EXERCISES, EF_ELE_36_ROUNDS } from "./ef-ele-36-interview";
import { A1_RULES } from "./rules/a1";
import { A2_RULES } from "./rules/a2";
import { B1_RULES } from "./rules/b1";
import { B2_RULES } from "./rules/b2";
import { EF_ELE_RULES } from "./rules/ef-ele";

export interface LessonContent {
  code: string;
  rounds: { title: string; words: VocabSeed[] }[];
  exercises: SeedExercise[];
}

/** Mualliflik qulayligi uchun to'g'ri javob ko'pincha birinchi yoziladi —
 *  bu yerda u har bir savolda boshqa o'ringa ko'chiriladi. Qat'iy tartibli
 *  variantlar to'plamidan foydalanadigan mashqlar (am/is/are, in/on/at, a/an —
 *  bir yoki ikki to'plam, har biri bir necha savolda) va tartibi muhim turlar
 *  (match, stress, truefalse) tegilmaydi. */
const MIXED_KINDS = new Set([
  "listen", "dialog", "picture", "situation", "choice", "reading", "audiotext", "rule",
]);

function withMixedAnswers(exercises: SeedExercise[]): SeedExercise[] {
  return exercises.map((e) => {
    if (!MIXED_KINDS.has(e.kind)) return e;
    const setUse = new Map<string, number>();
    for (const q of e.questions) {
      const key = (q.options ?? []).join("|");
      setUse.set(key, (setUse.get(key) ?? 0) + 1);
    }
    const fixedSets = setUse.size <= 2 && [...setUse.values()].every((n) => n >= 3);
    return fixedSets ? e : { ...e, questions: mixAnswers(e.questions) };
  });
}

// Yangi dars: lib/seed-lessons/<kod>.ts faylida ROUNDS va EXERCISES
// yoziladi va shu ro'yxatga qo'shiladi.
const LESSONS: LessonContent[] = [
  { code: "A1-00", rounds: A1_00_ROUNDS, exercises: A1_00_EXERCISES },
  { code: "A1-01", rounds: A1_01_ROUNDS, exercises: A1_01_EXERCISES },
  { code: "A1-02", rounds: A1_02_ROUNDS, exercises: A1_02_EXERCISES },
  { code: "A1-03", rounds: A1_03_ROUNDS, exercises: A1_03_EXERCISES },
  { code: "A1-04", rounds: A1_04_ROUNDS, exercises: A1_04_EXERCISES },
  { code: "A1-05", rounds: A1_05_ROUNDS, exercises: A1_05_EXERCISES },
  { code: "A1-06", rounds: A1_06_ROUNDS, exercises: A1_06_EXERCISES },
  { code: "A1-07", rounds: A1_07_ROUNDS, exercises: A1_07_EXERCISES },
  { code: "A1-08", rounds: A1_08_ROUNDS, exercises: A1_08_EXERCISES },
  { code: "A1-09", rounds: A1_09_ROUNDS, exercises: A1_09_EXERCISES },
  { code: "A1-10", rounds: A1_10_ROUNDS, exercises: A1_10_EXERCISES },
  { code: "A1-11", rounds: A1_11_ROUNDS, exercises: A1_11_EXERCISES },
  { code: "A1-12", rounds: A1_12_ROUNDS, exercises: A1_12_EXERCISES },
  { code: "A1-13", rounds: A1_13_ROUNDS, exercises: A1_13_EXERCISES },
  { code: "A1-14", rounds: A1_14_ROUNDS, exercises: A1_14_EXERCISES },
  { code: "A1-15", rounds: A1_15_ROUNDS, exercises: A1_15_EXERCISES },
  { code: "A1-16", rounds: A1_16_ROUNDS, exercises: A1_16_EXERCISES },
  { code: "A1-17", rounds: A1_17_ROUNDS, exercises: A1_17_EXERCISES },
  { code: "A1-18", rounds: A1_18_ROUNDS, exercises: A1_18_EXERCISES },
  { code: "A1-19", rounds: A1_19_ROUNDS, exercises: A1_19_EXERCISES },
  { code: "A1-20", rounds: A1_20_ROUNDS, exercises: A1_20_EXERCISES },
  { code: "A1-21", rounds: A1_21_ROUNDS, exercises: A1_21_EXERCISES },
  { code: "A1-22", rounds: A1_22_ROUNDS, exercises: A1_22_EXERCISES },
  { code: "A1-23", rounds: A1_23_ROUNDS, exercises: A1_23_EXERCISES },
  { code: "A1-24", rounds: A1_24_ROUNDS, exercises: A1_24_EXERCISES },
  { code: "A1-25", rounds: A1_25_ROUNDS, exercises: A1_25_EXERCISES },
  { code: "A1-26", rounds: A1_26_ROUNDS, exercises: A1_26_EXERCISES },
  { code: "A1-27", rounds: A1_27_ROUNDS, exercises: A1_27_EXERCISES },
  { code: "A1-28", rounds: A1_28_ROUNDS, exercises: A1_28_EXERCISES },
  { code: "A1-29", rounds: A1_29_ROUNDS, exercises: A1_29_EXERCISES },
  { code: "A1-30", rounds: A1_30_ROUNDS, exercises: A1_30_EXERCISES },
  { code: "A1-T", rounds: A1_T_ROUNDS, exercises: A1_T_EXERCISES },
  { code: "A2-01", rounds: A2_01_ROUNDS, exercises: A2_01_EXERCISES },
  { code: "A2-02", rounds: A2_02_ROUNDS, exercises: A2_02_EXERCISES },
  { code: "A2-03", rounds: A2_03_ROUNDS, exercises: A2_03_EXERCISES },
  { code: "A2-04", rounds: A2_04_ROUNDS, exercises: A2_04_EXERCISES },
  { code: "A2-05", rounds: A2_05_ROUNDS, exercises: A2_05_EXERCISES },
  { code: "A2-06", rounds: A2_06_ROUNDS, exercises: A2_06_EXERCISES },
  { code: "A2-07", rounds: A2_07_ROUNDS, exercises: A2_07_EXERCISES },
  { code: "A2-08", rounds: A2_08_ROUNDS, exercises: A2_08_EXERCISES },
  { code: "A2-10", rounds: A2_10_ROUNDS, exercises: A2_10_EXERCISES },
  { code: "A2-11", rounds: A2_11_ROUNDS, exercises: A2_11_EXERCISES },
  { code: "A2-12", rounds: A2_12_ROUNDS, exercises: A2_12_EXERCISES },
  { code: "A2-13", rounds: A2_13_ROUNDS, exercises: A2_13_EXERCISES },
  { code: "A2-14", rounds: A2_14_ROUNDS, exercises: A2_14_EXERCISES },
  { code: "A2-15", rounds: A2_15_ROUNDS, exercises: A2_15_EXERCISES },
  { code: "A2-16", rounds: A2_16_ROUNDS, exercises: A2_16_EXERCISES },
  { code: "A2-17", rounds: A2_17_ROUNDS, exercises: A2_17_EXERCISES },
  { code: "A2-18", rounds: A2_18_ROUNDS, exercises: A2_18_EXERCISES },
  { code: "A2-19", rounds: A2_19_ROUNDS, exercises: A2_19_EXERCISES },
  { code: "A2-20", rounds: A2_20_ROUNDS, exercises: A2_20_EXERCISES },
  { code: "A2-21", rounds: A2_21_ROUNDS, exercises: A2_21_EXERCISES },
  { code: "A2-22", rounds: A2_22_ROUNDS, exercises: A2_22_EXERCISES },
  { code: "A2-23", rounds: A2_23_ROUNDS, exercises: A2_23_EXERCISES },
  { code: "A2-24", rounds: A2_24_ROUNDS, exercises: A2_24_EXERCISES },
  { code: "A2-25", rounds: A2_25_ROUNDS, exercises: A2_25_EXERCISES },
  { code: "A2-26", rounds: A2_26_ROUNDS, exercises: A2_26_EXERCISES },
  { code: "A2-27", rounds: A2_27_ROUNDS, exercises: A2_27_EXERCISES },
  { code: "A2-28", rounds: A2_28_ROUNDS, exercises: A2_28_EXERCISES },
  { code: "A2-29", rounds: A2_29_ROUNDS, exercises: A2_29_EXERCISES },
  { code: "A2-30", rounds: A2_30_ROUNDS, exercises: A2_30_EXERCISES },
  { code: "A2-09", rounds: A2_09_ROUNDS, exercises: A2_09_EXERCISES },
  { code: "B2-01", rounds: B2_01_ROUNDS, exercises: B2_01_EXERCISES },
  { code: "B2-02", rounds: B2_02_ROUNDS, exercises: B2_02_EXERCISES },
  { code: "B2-03", rounds: B2_03_ROUNDS, exercises: B2_03_EXERCISES },
  { code: "B2-04", rounds: B2_04_ROUNDS, exercises: B2_04_EXERCISES },
  { code: "B2-05", rounds: B2_05_ROUNDS, exercises: B2_05_EXERCISES },
  { code: "B2-06", rounds: B2_06_ROUNDS, exercises: B2_06_EXERCISES },
  { code: "B2-07", rounds: B2_07_ROUNDS, exercises: B2_07_EXERCISES },
  { code: "B2-08", rounds: B2_08_ROUNDS, exercises: B2_08_EXERCISES },
  { code: "B2-09", rounds: B2_09_ROUNDS, exercises: B2_09_EXERCISES },
  { code: "B2-10", rounds: B2_10_ROUNDS, exercises: B2_10_EXERCISES },
  { code: "B2-11", rounds: B2_11_ROUNDS, exercises: B2_11_EXERCISES },
  { code: "B2-12", rounds: B2_12_ROUNDS, exercises: B2_12_EXERCISES },
  { code: "B2-13", rounds: B2_13_ROUNDS, exercises: B2_13_EXERCISES },
  { code: "B2-14", rounds: B2_14_ROUNDS, exercises: B2_14_EXERCISES },
  { code: "B2-15", rounds: B2_15_ROUNDS, exercises: B2_15_EXERCISES },
  { code: "B2-16", rounds: B2_16_ROUNDS, exercises: B2_16_EXERCISES },
  { code: "B2-17", rounds: B2_17_ROUNDS, exercises: B2_17_EXERCISES },
  { code: "B2-18", rounds: B2_18_ROUNDS, exercises: B2_18_EXERCISES },
  { code: "B2-19", rounds: B2_19_ROUNDS, exercises: B2_19_EXERCISES },
  { code: "B2-20", rounds: B2_20_ROUNDS, exercises: B2_20_EXERCISES },
  { code: "B2-21", rounds: B2_21_ROUNDS, exercises: B2_21_EXERCISES },
  { code: "B2-22", rounds: B2_22_ROUNDS, exercises: B2_22_EXERCISES },
  { code: "B2-23", rounds: B2_23_ROUNDS, exercises: B2_23_EXERCISES },
  { code: "B2-24", rounds: B2_24_ROUNDS, exercises: B2_24_EXERCISES },
  { code: "B2-25", rounds: B2_25_ROUNDS, exercises: B2_25_EXERCISES },
  { code: "B2-26", rounds: B2_26_ROUNDS, exercises: B2_26_EXERCISES },
  { code: "B2-27", rounds: B2_27_ROUNDS, exercises: B2_27_EXERCISES },
  { code: "B2-28", rounds: B2_28_ROUNDS, exercises: B2_28_EXERCISES },
  { code: "B2-29", rounds: B2_29_ROUNDS, exercises: B2_29_EXERCISES },
  { code: "B2-30", rounds: B2_30_ROUNDS, exercises: B2_30_EXERCISES },
  { code: "B2-31", rounds: B2_31_ROUNDS, exercises: B2_31_EXERCISES },
  { code: "B2-32", rounds: B2_32_ROUNDS, exercises: B2_32_EXERCISES },
  { code: "B2-33", rounds: B2_33_ROUNDS, exercises: B2_33_EXERCISES },
  { code: "B2-34", rounds: B2_34_ROUNDS, exercises: B2_34_EXERCISES },
  { code: "B2-35", rounds: B2_35_ROUNDS, exercises: B2_35_EXERCISES },

  { code: "B2-36", rounds: B2_36_ROUNDS, exercises: B2_36_EXERCISES },
  { code: "B1-01", rounds: B1_01_ROUNDS, exercises: B1_01_EXERCISES },
  { code: "B1-02", rounds: B1_02_ROUNDS, exercises: B1_02_EXERCISES },
  { code: "B1-03", rounds: B1_03_ROUNDS, exercises: B1_03_EXERCISES },
  { code: "B1-04", rounds: B1_04_ROUNDS, exercises: B1_04_EXERCISES },
  { code: "B1-05", rounds: B1_05_ROUNDS, exercises: B1_05_EXERCISES },
  { code: "B1-06", rounds: B1_06_ROUNDS, exercises: B1_06_EXERCISES },
  { code: "B1-07", rounds: B1_07_ROUNDS, exercises: B1_07_EXERCISES },
  { code: "B1-08", rounds: B1_08_ROUNDS, exercises: B1_08_EXERCISES },
  { code: "B1-09", rounds: B1_09_ROUNDS, exercises: B1_09_EXERCISES },
  { code: "B1-10", rounds: B1_10_ROUNDS, exercises: B1_10_EXERCISES },
  { code: "B1-11", rounds: B1_11_ROUNDS, exercises: B1_11_EXERCISES },
  { code: "B1-12", rounds: B1_12_ROUNDS, exercises: B1_12_EXERCISES },
  { code: "B1-13", rounds: B1_13_ROUNDS, exercises: B1_13_EXERCISES },
  { code: "B1-14", rounds: B1_14_ROUNDS, exercises: B1_14_EXERCISES },
  { code: "B1-15", rounds: B1_15_ROUNDS, exercises: B1_15_EXERCISES },
  { code: "B1-16", rounds: B1_16_ROUNDS, exercises: B1_16_EXERCISES },
  { code: "B1-17", rounds: B1_17_ROUNDS, exercises: B1_17_EXERCISES },
  { code: "B1-18", rounds: B1_18_ROUNDS, exercises: B1_18_EXERCISES },
  { code: "B1-19", rounds: B1_19_ROUNDS, exercises: B1_19_EXERCISES },
  { code: "B1-20", rounds: B1_20_ROUNDS, exercises: B1_20_EXERCISES },
  { code: "B1-21", rounds: B1_21_ROUNDS, exercises: B1_21_EXERCISES },
  { code: "B1-22", rounds: B1_22_ROUNDS, exercises: B1_22_EXERCISES },
  { code: "B1-23", rounds: B1_23_ROUNDS, exercises: B1_23_EXERCISES },
  { code: "B1-24", rounds: B1_24_ROUNDS, exercises: B1_24_EXERCISES },
  { code: "B1-25", rounds: B1_25_ROUNDS, exercises: B1_25_EXERCISES },
  { code: "B1-26", rounds: B1_26_ROUNDS, exercises: B1_26_EXERCISES },
  { code: "B1-27", rounds: B1_27_ROUNDS, exercises: B1_27_EXERCISES },
  { code: "B1-28", rounds: B1_28_ROUNDS, exercises: B1_28_EXERCISES },
  { code: "B1-29", rounds: B1_29_ROUNDS, exercises: B1_29_EXERCISES },
  { code: "B1-30", rounds: B1_30_ROUNDS, exercises: B1_30_EXERCISES },
  { code: "B1-31", rounds: B1_31_ROUNDS, exercises: B1_31_EXERCISES },
  { code: "B1-32", rounds: B1_32_ROUNDS, exercises: B1_32_EXERCISES },
  { code: "B1-33", rounds: B1_33_ROUNDS, exercises: B1_33_EXERCISES },
  { code: "B1-34", rounds: B1_34_ROUNDS, exercises: B1_34_EXERCISES },
  { code: "B1-35", rounds: B1_35_ROUNDS, exercises: B1_35_EXERCISES },
  { code: "B1-36", rounds: B1_36_ROUNDS, exercises: B1_36_EXERCISES },
  { code: "EF-ELE-01", rounds: EF_ELE_01_ROUNDS, exercises: EF_ELE_01_EXERCISES },
  { code: "EF-ELE-02", rounds: EF_ELE_02_ROUNDS, exercises: EF_ELE_02_EXERCISES },
  { code: "EF-ELE-03", rounds: EF_ELE_03_ROUNDS, exercises: EF_ELE_03_EXERCISES },
  { code: "EF-ELE-04", rounds: EF_ELE_04_ROUNDS, exercises: EF_ELE_04_EXERCISES },
  { code: "EF-ELE-05", rounds: EF_ELE_05_ROUNDS, exercises: EF_ELE_05_EXERCISES },
  { code: "EF-ELE-06", rounds: EF_ELE_06_ROUNDS, exercises: EF_ELE_06_EXERCISES },
  { code: "EF-ELE-07", rounds: EF_ELE_07_ROUNDS, exercises: EF_ELE_07_EXERCISES },
  { code: "EF-ELE-08", rounds: EF_ELE_08_ROUNDS, exercises: EF_ELE_08_EXERCISES },
  { code: "EF-ELE-09", rounds: EF_ELE_09_ROUNDS, exercises: EF_ELE_09_EXERCISES },
  { code: "EF-ELE-10", rounds: EF_ELE_10_ROUNDS, exercises: EF_ELE_10_EXERCISES },
  { code: "EF-ELE-11", rounds: EF_ELE_11_ROUNDS, exercises: EF_ELE_11_EXERCISES },
  { code: "EF-ELE-12", rounds: EF_ELE_12_ROUNDS, exercises: EF_ELE_12_EXERCISES },
  { code: "EF-ELE-13", rounds: EF_ELE_13_ROUNDS, exercises: EF_ELE_13_EXERCISES },
  { code: "EF-ELE-14", rounds: EF_ELE_14_ROUNDS, exercises: EF_ELE_14_EXERCISES },
  { code: "EF-ELE-15", rounds: EF_ELE_15_ROUNDS, exercises: EF_ELE_15_EXERCISES },
  { code: "EF-ELE-16", rounds: EF_ELE_16_ROUNDS, exercises: EF_ELE_16_EXERCISES },
  { code: "EF-ELE-17", rounds: EF_ELE_17_ROUNDS, exercises: EF_ELE_17_EXERCISES },
  { code: "EF-ELE-18", rounds: EF_ELE_18_ROUNDS, exercises: EF_ELE_18_EXERCISES },
  { code: "EF-ELE-19", rounds: EF_ELE_19_ROUNDS, exercises: EF_ELE_19_EXERCISES },
  { code: "EF-ELE-20", rounds: EF_ELE_20_ROUNDS, exercises: EF_ELE_20_EXERCISES },
  { code: "EF-ELE-21", rounds: EF_ELE_21_ROUNDS, exercises: EF_ELE_21_EXERCISES },
  { code: "EF-ELE-22", rounds: EF_ELE_22_ROUNDS, exercises: EF_ELE_22_EXERCISES },
  { code: "EF-ELE-23", rounds: EF_ELE_23_ROUNDS, exercises: EF_ELE_23_EXERCISES },
  { code: "EF-ELE-24", rounds: EF_ELE_24_ROUNDS, exercises: EF_ELE_24_EXERCISES },
  { code: "EF-ELE-25", rounds: EF_ELE_25_ROUNDS, exercises: EF_ELE_25_EXERCISES },
  { code: "EF-ELE-26", rounds: EF_ELE_26_ROUNDS, exercises: EF_ELE_26_EXERCISES },
  { code: "EF-ELE-27", rounds: EF_ELE_27_ROUNDS, exercises: EF_ELE_27_EXERCISES },
  { code: "EF-ELE-28", rounds: EF_ELE_28_ROUNDS, exercises: EF_ELE_28_EXERCISES },
  { code: "EF-ELE-29", rounds: EF_ELE_29_ROUNDS, exercises: EF_ELE_29_EXERCISES },
  { code: "EF-ELE-30", rounds: EF_ELE_30_ROUNDS, exercises: EF_ELE_30_EXERCISES },
  { code: "EF-ELE-31", rounds: EF_ELE_31_ROUNDS, exercises: EF_ELE_31_EXERCISES },
  { code: "EF-ELE-32", rounds: EF_ELE_32_ROUNDS, exercises: EF_ELE_32_EXERCISES },
  { code: "EF-ELE-33", rounds: EF_ELE_33_ROUNDS, exercises: EF_ELE_33_EXERCISES },
  { code: "EF-ELE-34", rounds: EF_ELE_34_ROUNDS, exercises: EF_ELE_34_EXERCISES },
  { code: "EF-ELE-35", rounds: EF_ELE_35_ROUNDS, exercises: EF_ELE_35_EXERCISES },
  { code: "EF-ELE-36", rounds: EF_ELE_36_ROUNDS, exercises: EF_ELE_36_EXERCISES },
];

/** Har bir darsning «Qoida» bo'limi (sodda tushuntirish + 10 ta test) —
 *  mashqlar ro'yxatining boshiga qo'yiladi. */
const RULES: Record<string, SeedExercise> = { ...A1_RULES, ...A2_RULES, ...B1_RULES, ...B2_RULES, ...EF_ELE_RULES };

export const LESSON_CONTENT: LessonContent[] = LESSONS.map((l) => ({
  ...l,
  exercises: withMixedAnswers(RULES[l.code] ? [RULES[l.code], ...l.exercises] : l.exercises),
}));
