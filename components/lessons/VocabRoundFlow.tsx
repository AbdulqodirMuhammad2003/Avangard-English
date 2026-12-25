"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { WordPicture } from "@/components/WordPicture";
import { createPortal } from "react-dom";
import {
  X,
  Volume2,
  Mic,
  Check,
  RotateCcw,
  Sparkles,
  Trophy,
  ArrowRight,
  Delete,
} from "@/components/ui/IosIcons";
import type { VocabRoundWithWords, VocabWord } from "@/lib/data";
import { setWordStagePassed, type VocabStage } from "@/app/actions";
import {
  matchesPronunciation,
  normalizeAnswer as normalize,
  pronunciationTargets,
  speak,
  SPEECH_ERRORS,
  SPEECH_ERRORS_EN,
  SPEECH_LANG,
} from "@/lib/english-speech";
import { formatTranscription } from "@/lib/transcription";
import { localizeLabel, localizePos } from "@/lib/i18n";
import { useLang, useT } from "../LangProvider";
import { buzz, celebrate } from "@/lib/celebrate";
import { correctSound, wrongSound } from "@/lib/sfx";

// ---------- Yordamchi funksiyalar ----------

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Javobdan keyin: to'g'ri/xato xabari va «Keyingisi» tugmasi — o'quvchi
 *  bosmaguncha keyingi savolga o'tilmaydi. */
function StageNext({
  correct,
  answer,
  onNext,
}: {
  correct: boolean;
  answer: string;
  onNext: () => void;
}) {
  const t = useT();
  const [sent, setSent] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  // Javobni tekshirgan o'sha Enter / «keyingi» tugmasi shu tugmani ham bosib
  // yubormasin: paydo bo'lgandan keyin qisqa vaqt klaviaturadan kelgan
  // bosishni e'tiborsiz qoldiramiz (sichqoncha / barmoq bilan bosish ishlaydi).
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  // Javob chiqishi bilan: to'g'ri bo'lsa — konfetti, qisqa tebranish va ovoz.
  useEffect(() => {
    if (correct) {
      const r = nextRef.current?.getBoundingClientRect();
      celebrate({ origin: r ? { x: r.left + r.width / 2, y: r.top } : undefined, count: 16, spread: 0.7 });
      buzz(12);
      correctSound();
    } else {
      buzz([18, 60, 18]);
      wrongSound();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="flex animate-fade-up flex-col gap-3">
      <div
        className={`animate-pop-in rounded-2xl px-4 py-3.5 text-center text-sm ring-1 ${
          correct
            ? "bg-gradient-to-br from-mint-50 to-mint-100/70 text-mint-900 ring-mint-200 dark:from-mint-950/50 dark:to-mint-900/30 dark:text-mint-100 dark:ring-mint-800/50"
            : "bg-gradient-to-br from-rose-50 to-rose-100/60 text-rose-900 ring-rose-200 dark:from-rose-950/50 dark:to-rose-900/20 dark:text-rose-100 dark:ring-rose-900/50"
        }`}
      >
        <p className="font-display text-base font-bold">
          {correct ? (
            t("To'g'ri!", "Correct!")
          ) : (
            <>
              {t("To'g'ri javob:", "Correct answer:")} <span lang="en">{answer}</span>
            </>
          )}
        </p>
      </div>
      <button
        ref={nextRef}
        autoFocus
        onClick={(e) => {
          if (sent) return;
          if (e.detail === 0 && Date.now() - shownAt.current < 600) return;
          setSent(true);
          onNext();
        }}
        className={`btn-press rounded-full py-3.5 font-display text-base font-bold text-white ${
          correct ? "bg-mint-600 hover:bg-mint-500" : "bg-azure-600 hover:bg-azure-500"
        }`}
      >
        {t("Keyingisi", "Next")}
      </button>
    </div>
  );
}

function stagePassed(word: VocabWord, stage: VocabStage): boolean {
  switch (stage) {
    case "spelling":
      return !!word.stage_spelling;
    case "definition":
      return !!word.stage_definition;
    case "pronunciation":
      return !!word.stage_pronunciation;
    case "sentence":
      return !!word.stage_sentence;
  }
}

/** So'z gapdan butun so'z sifatida qidiriladi: «Hi» — «this» ichidan,
 *  «I» — birinchi uchragan «i» harfidan topilmasligi uchun. */
function splitSentenceOnWord(sentence: string, word: string) {
  if (!sentence) return { before: "", after: "", found: false };
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`(?<![A-Za-z'])${escaped}(?![A-Za-z'])`, "i").exec(sentence);
  const idx = match ? match.index : -1;
  if (idx === -1) return { before: sentence, after: "", found: false };
  return {
    before: sentence.slice(0, idx),
    after: sentence.slice(idx + word.length),
    found: true,
  };
}

const STAGES: { key: VocabStage; label: string; en: string }[] = [
  { key: "spelling", label: "Imlo", en: "Spelling" },
  { key: "definition", label: "Ta'rif", en: "Meaning" },
  { key: "pronunciation", label: "Talaffuz", en: "Pronunciation" },
  { key: "sentence", label: "Gap", en: "Sentence" },
];

type QueueItem = { word: VocabWord; attempt: number };
type MistakeItem = { word: VocabWord; stage: VocabStage };
type Phase =
  | "learn"
  | "learn-summary"
  | "check"
  | "round-summary"
  | "mistakes-review"
  | "mistakes-done";

// ---------- Asosiy komponent ----------

export function VocabRoundFlow({
  round,
  allWords,
  showPictures = false,
  onClose,
}: {
  round: VocabRoundWithWords;
  allWords: VocabWord[];
  /** Boshlang'ich darslarda gap bosqichida ham so'zning rasmi ko'rsatiladi
   *  (misollar ko'pincha «This is …» bo'lgani uchun rasm yordam beradi). */
  showPictures?: boolean;
  onClose: () => void;
}) {
  const t = useT();
  const lang = useLang();
  const [mounted, setMounted] = useState(false);
  // Saqlanayotgan javoblar: bosqich yopilganda hammasi tugashi kutiladi,
  // shundan keyingina sahifa yangilanadi (aks holda foiz eski holicha qoladi).
  const pendingSaves = useRef(new Set<Promise<unknown>>());
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);

  const [phase, setPhase] = useState<Phase>("learn");
  const [learnIndex, setLearnIndex] = useState(0);

  // Bosqich qisman o'tilgan bo'lsa (masalan 80%), boshidan boshlamasdan faqat
  // hali o'rganilmagan so'zlar qayta ko'rsatiladi; tekshiruv ham faqat ularning
  // o'tilmagan bosqichlarini so'raydi (buildQueueForStage). Bosqich ochilgandagi
  // ro'yxat saqlab qolinadi — tekshiruv paytida progress yangilansa ham o'zgarmaydi.
  // Har safar bosqichga kirilganda so'zlar yangi tartibda chiqadi.
  const [learnWords] = useState(() => {
    const pending = round.words.filter((w) => !w.learned);
    return shuffle(pending.length > 0 ? pending : round.words);
  });
  const resuming = learnWords.length < round.words.length;

  const [stageIdx, setStageIdx] = useState(0);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [score, setScore] = useState({ correctFirst: 0, totalFirst: 0 });
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [mistakeIdx, setMistakeIdx] = useState(0);
  const [fixedMistakes, setFixedMistakes] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function persistStage(wordId: number, stage: VocabStage, passed: boolean) {
    // Tarmoq/server xatosi bo'lsa ham UI o'z holicha davom etadi.
    const save = setWordStagePassed(wordId, stage, passed).catch(() => {});
    pendingSaves.current.add(save);
    save.finally(() => pendingSaves.current.delete(save));
  }

  /** Avval barcha javoblar saqlanadi, keyin oyna yopiladi va foiz yangilanadi. */
  async function close() {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    await Promise.all([...pendingSaves.current]);
    onClose();
  }

  function buildQueueForStage(stage: VocabStage): QueueItem[] {
    return shuffle(round.words.filter((w) => !stagePassed(w, stage))).map((w) => ({
      word: w,
      attempt: 0,
    }));
  }

  function startChecking() {
    for (let idx = 0; idx < STAGES.length; idx++) {
      const q = buildQueueForStage(STAGES[idx].key);
      if (q.length > 0) {
        setStageIdx(idx);
        setQueue(q);
        setPhase("check");
        return;
      }
    }
    // Barcha bosqichlar avval o'tilgan
    setPhase("round-summary");
  }

  function advanceStage(fromIdx: number) {
    for (let idx = fromIdx + 1; idx < STAGES.length; idx++) {
      const q = buildQueueForStage(STAGES[idx].key);
      if (q.length > 0) {
        setStageIdx(idx);
        setQueue(q);
        return;
      }
    }
    setPhase("round-summary");
  }

  function handleStageAnswer(correct: boolean) {
    const stage = STAGES[stageIdx].key;
    const item = queue[0];
    if (!item) return;
    const rest = queue.slice(1);

    if (item.attempt === 0) {
      setScore((s) => ({
        totalFirst: s.totalFirst + 1,
        correctFirst: s.correctFirst + (correct ? 1 : 0),
      }));
    }

    if (correct) {
      persistStage(item.word.id, stage, true);
      setQueue(rest);
      if (rest.length === 0) advanceStage(stageIdx);
    } else if (item.attempt === 0) {
      // Birinchi xato — savol shu bosqich navbatining oxiriga qo'shiladi
      setQueue([...rest, { word: item.word, attempt: 1 }]);
    } else {
      // Ikkinchi marta xato — round yakunlangach qayta ko'rib chiqiladi
      setMistakes((m) => [...m, { word: item.word, stage }]);
      setQueue(rest);
      if (rest.length === 0) advanceStage(stageIdx);
    }
  }

  function handleMistakeAnswer(correct: boolean) {
    const item = mistakes[mistakeIdx];
    if (correct) {
      persistStage(item.word.id, item.stage, true);
      setFixedMistakes((n) => n + 1);
    }
    if (mistakeIdx + 1 < mistakes.length) {
      setMistakeIdx(mistakeIdx + 1);
    } else {
      setPhase("mistakes-done");
    }
  }

  const percent =
    score.totalFirst > 0
      ? Math.round((score.correctFirst / score.totalFirst) * 100)
      : 100;

  if (round.words.length === 0) return null;

  const content = (
    <div className="fixed inset-0 z-[200] flex animate-fade-in flex-col bg-gradient-to-br from-[#f5f7fb] to-[#e9edf6] dark:from-[#16120f] dark:to-[#1b1714]">
      {/* Tepa panel */}
      <div className="flex items-center justify-between border-b border-ink-900/10 px-5 py-4 dark:border-white/10 sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
            {localizeLabel(lang, round.title)}
          </p>
          <p className="font-display text-lg font-bold text-ink-950 dark:text-ink-50">
            {phase === "learn" || phase === "learn-summary"
              ? resuming
                ? t(`Qolgan so'zlar (${learnWords.length} ta)`, `Words left (${learnWords.length})`)
                : t("So'zlarni o'rganish", "Learn the words")
              : phase === "check"
              ? t(STAGES[stageIdx].label + " bosqichi", STAGES[stageIdx].en)
              : t("Natija", "Result")}
          </p>
        </div>
        <button
          onClick={close}
          disabled={closing}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 disabled:animate-pulse text-ink-600 shadow-sm transition-colors hover:bg-white dark:bg-white/5 dark:text-ink-200 dark:hover:bg-white/15"
          aria-label={t("Yopish", "Close")}
        >
          <X size={20} />
        </button>
      </div>

      {/* Bosqich indikatorlari (faqat tekshiruv paytida) */}
      {phase === "check" && (
        <div className="flex items-center justify-center gap-2 px-5 pt-4">
          {STAGES.map((s, i) => (
            <div
              key={s.key}
              className={`h-1.5 flex-1 max-w-[6rem] rounded-full transition-colors duration-300 ${
                i < stageIdx
                  ? "bg-mint-500"
                  : i === stageIdx
                  ? "bg-gold-500"
                  : "bg-ink-900/10 dark:bg-white/10"
              }`}
            />
          ))}
        </div>
      )}

      <div className="flex flex-1 items-center justify-center overflow-y-auto px-4 py-6 sm:px-8">
        {phase === "learn" && (
          <LearnCard
            word={learnWords[learnIndex]}
            index={learnIndex}
            total={learnWords.length}
            onNext={() => {
              if (learnIndex + 1 < learnWords.length) {
                setLearnIndex(learnIndex + 1);
              } else {
                setPhase("learn-summary");
              }
            }}
          />
        )}

        {phase === "learn-summary" && (
          <div className="flex animate-pop-in flex-col items-center gap-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-lg shadow-gold-600/30">
              <Sparkles size={34} />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-ink-950 dark:text-ink-50">
                {t("Ajoyib!", "Great!")}
              </p>
              <p className="mt-1 text-sm text-ink-700/70 dark:text-ink-300/60">
                {resuming
                  ? t(
                      `Siz hali o'rganilmagan ${learnWords.length} ta so'zni qayta ko'rib chiqdingiz. Endi faqat shularni tekshiramiz.`,
                      `You looked at the ${learnWords.length} words you haven't learned yet. Now we'll check only these.`
                    )
                  : t(
                      `Siz ${learnWords.length} ta so'zni ko'rib chiqdingiz. Endi bilimingizni tekshirib ko'ramizmi?`,
                      `You looked at ${learnWords.length} words. Shall we check what you know now?`
                    )}
              </p>
            </div>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() => {
                  setLearnIndex(0);
                  setPhase("learn");
                }}
                className="btn-press flex items-center justify-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-50 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:bg-white/10"
              >
                <RotateCcw size={16} /> {t("Qayta o'rganish", "Learn again")}
              </button>
              <button
                onClick={startChecking}
                className="btn-press flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-azure-600 to-azure-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-azure-900/30 hover:from-azure-500 hover:to-azure-600"
              >
                {t("Tekshiruvni boshlash", "Start the check")} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {phase === "check" && queue.length > 0 && (
          <StageQuestion
            key={`${STAGES[stageIdx].key}-${queue[0].word.id}-${queue[0].attempt}`}
            stage={STAGES[stageIdx].key}
            word={queue[0].word}
            allWords={allWords}
            remaining={queue.length}
            showPicture={showPictures}
            onResult={handleStageAnswer}
          />
        )}

        {phase === "round-summary" && (
          <RoundSummary
            percent={percent}
            mistakeCount={mistakes.length}
            onReview={() => {
              setMistakeIdx(0);
              setPhase("mistakes-review");
            }}
            onFinish={close}
          />
        )}

        {phase === "mistakes-review" && mistakes[mistakeIdx] && (
          <div className="flex w-full flex-col items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-rose-600 dark:text-rose-300">
              {t("Oxirgi imkoniyat", "Last chance")} · {mistakeIdx + 1} / {mistakes.length}
            </p>
            <StageQuestion
              key={`mistake-${mistakes[mistakeIdx].word.id}-${mistakes[mistakeIdx].stage}-${mistakeIdx}`}
              stage={mistakes[mistakeIdx].stage}
              word={mistakes[mistakeIdx].word}
              allWords={allWords}
              remaining={mistakes.length - mistakeIdx}
              showPicture={showPictures}
              onResult={handleMistakeAnswer}
            />
          </div>
        )}

        {phase === "mistakes-done" && (
          <div className="flex animate-pop-in flex-col items-center gap-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-mint-600 to-mint-800 text-white shadow-lg shadow-mint-900/30">
              <Trophy size={34} />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-ink-950 dark:text-ink-50">
                {t("Round yakunlandi", "Round finished")}
              </p>
              <p className="mt-1 text-sm text-ink-700/70 dark:text-ink-300/60">
                {t(`${fixedMistakes} ta xato tuzatildi`, `You fixed ${fixedMistakes} mistakes`)}
                {mistakes.length - fixedMistakes > 0
                  ? t(
                      `, ${mistakes.length - fixedMistakes} tasi keyingi safar takrorlanadi.`,
                      `; ${mistakes.length - fixedMistakes} will come back next time.`
                    )
                  : "."}
              </p>
            </div>
            <button
              onClick={close}
              disabled={closing}
              className="btn-press rounded-full bg-gradient-to-b from-azure-600 to-azure-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-azure-900/30 hover:from-azure-500 hover:to-azure-600 disabled:opacity-70"
            >
              {closing ? t("Saqlanmoqda…", "Saving…") : t("Tugatish", "Finish")}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}

// ---------- O'rganish kartasi ----------

function LearnCard({
  word,
  index,
  total,
  onNext,
}: {
  word: VocabWord;
  index: number;
  total: number;
  onNext: () => void;
}) {
  const t = useT();
  const lang = useLang();
  if (!word) return null;
  return (
    <div
      key={word.id}
      className="flex w-full max-w-md animate-pop-in flex-col gap-4 rounded-3xl bg-white p-6 shadow-xl shadow-ink-900/5 dark:bg-[#201b17] dark:shadow-none"
    >
      <p className="text-center text-xs font-semibold text-ink-500 dark:text-ink-400">
        {t("So'z", "Word")} {index + 1} / {total}
      </p>
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-ink-50 to-gold-50 text-6xl dark:from-white/5 dark:to-gold-950/30">
        <WordPicture word={word.word} emoji={word.emoji} />
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-ink-50/70 p-4 dark:bg-white/5">
        <button
          onClick={() => speak(word.word)}
          className="btn-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-500 text-white shadow-sm shadow-gold-700/30 hover:bg-gold-400"
          aria-label={t("Talaffuzni eshitish", "Listen to the pronunciation")}
        >
          <Volume2 size={18} />
        </button>
        <div>
          <p className="font-display text-lg font-bold text-ink-950 dark:text-ink-50">
            {word.word}
          </p>
          <p className="text-sm text-ink-700/60 dark:text-ink-300/60">
            {formatTranscription(word.transcription)}
          </p>
        </div>
      </div>
      <div className="rounded-2xl bg-ink-50/70 p-4 dark:bg-white/5">
        <p className="mb-1 text-xs text-ink-500 dark:text-ink-400">{localizePos(lang, word.part_of_speech)}</p>
        <p className="mb-3 text-base font-bold text-ink-900 dark:text-ink-50">
          {word.translation_uz}
        </p>
        <p className="mb-1 text-xs text-ink-500 dark:text-ink-400">{t("Izoh:", "Meaning:")}</p>
        <p className="mb-3 text-sm text-ink-700 dark:text-ink-200/80">{word.definition}</p>
        {word.example_sentence && (
          <>
            <p className="mb-1 text-xs text-ink-500 dark:text-ink-400">{t("Misol:", "Example:")}</p>
            <p className="text-sm italic text-ink-700 dark:text-ink-200/80">
              {word.example_sentence}
            </p>
            {word.example_translation && (
              <p className="mt-1 text-sm text-ink-600/80 dark:text-ink-300/70">
                {word.example_translation}
              </p>
            )}
          </>
        )}
      </div>
      <button
        onClick={onNext}
        className="btn-press flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-azure-600 to-azure-700 py-2.5 text-sm font-bold text-white shadow-sm shadow-azure-900/30 hover:from-azure-500 hover:to-azure-600"
      >
        {index + 1 < total ? t("Keyingisi", "Next") : t("Tayyor", "Done")} <ArrowRight size={16} />
      </button>
    </div>
  );
}

// ---------- Round yakuni ----------

function RoundSummary({
  percent,
  mistakeCount,
  onReview,
  onFinish,
}: {
  percent: number;
  mistakeCount: number;
  onReview: () => void;
  onFinish: () => void;
}) {
  const t = useT();
  return (
    <div className="flex animate-pop-in flex-col items-center gap-4 text-center">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-mint-600 to-mint-900 text-white shadow-lg shadow-mint-900/30">
        <span className="font-display text-3xl font-bold">{percent}%</span>
      </div>
      <div>
        <p className="font-display text-2xl font-bold text-ink-950 dark:text-ink-50">
          {t("Round yakunlandi!", "Round finished!")}
        </p>
        <p className="mt-1 text-sm text-ink-700/70 dark:text-ink-300/60">
          {mistakeCount > 0
            ? t(
                `${mistakeCount} ta savolda ikkinchi marta xato qildingiz — ularni qayta ko'rib chiqishingiz mumkin.`,
                `You made a mistake twice in ${mistakeCount} questions — you can look at them again.`
              )
            : t("Barcha savollarga muvaffaqiyatli javob berdingiz.", "You answered all the questions correctly.")}
        </p>
      </div>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        {mistakeCount > 0 && (
          <button
            onClick={onReview}
            className="btn-press flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-rose-600 to-rose-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-rose-900/30 hover:from-rose-500 hover:to-rose-700"
          >
            {t("Xatolarni qayta ko'rish", "Look at the mistakes again")}
          </button>
        )}
        <button
          onClick={onFinish}
          className="btn-press rounded-full border border-ink-200 bg-white px-6 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-50 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:bg-white/10"
        >
          {t("Yakunlash", "Finish")}
        </button>
      </div>
    </div>
  );
}

// ---------- Bosqich savoli (router) ----------

function StageQuestion({
  stage,
  word,
  allWords,
  remaining,
  showPicture,
  onResult,
}: {
  stage: VocabStage;
  word: VocabWord;
  allWords: VocabWord[];
  remaining: number;
  showPicture: boolean;
  onResult: (correct: boolean) => void;
}) {
  const t = useT();
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="text-center text-xs font-semibold text-ink-500 dark:text-ink-400">
        {t("Qolgan savollar:", "Questions left:")} {remaining}
      </p>
      {stage === "spelling" && <SpellingStage word={word} onResult={onResult} />}
      {stage === "definition" && (
        <DefinitionStage word={word} allWords={allWords} onResult={onResult} />
      )}
      {stage === "pronunciation" && <PronunciationStage word={word} onResult={onResult} />}
      {stage === "sentence" && (
        <SentenceStage word={word} showPicture={showPicture} onResult={onResult} />
      )}
    </div>
  );
}

// ---------- 1-bosqich: Imlo (klaviaturadan yozish) ----------

/** Imloda qabul qilinadigan belgilar: harflar, raqamlar, apostrof va chiziqcha. */
const SPELL_CHAR = /[a-z0-9'’-]/i;
/** So'zdagi tinish belgilari (?, !, ., …) yozilmaydi: ular katak emas,
 *  oldindan qo'yilgan belgi bo'lib turadi (masalan, «Sorry?»). */
const isTypable = (ch: string) => SPELL_CHAR.test(ch);

function SpellingStage({
  word,
  onResult,
}: {
  word: VocabWord;
  onResult: (correct: boolean) => void;
}) {
  const t = useT();
  const target = word.word;
  const letterSlots = useMemo(() => target.split(""), [target]);
  // Yoziladigan belgilar soni (bo'shliq va tinish belgilarisiz) — kataklar shuncha.
  const letterCount = letterSlots.filter(isTypable).length;
  // Kataklar o'lchami eng uzun so'zga qarab tanlanadi — telefonda so'z bitta
  // qatorda qolishi uchun. Bir nechta so'zli ibora bo'shliqlarda bo'linadi.
  const longest = Math.max(...target.split(" ").map((w) => w.length));
  // Katak eni: odatda tileMax, lekin eng uzun so'z kartaga sig'masa hamma
  // kataklar bir tekis kichrayadi (container query birligi — cqw). Balandlik
  // enidan biroz katta, harf katakni to'ldirib turadi.
  const tileMax = longest <= 7 ? 2.75 : longest <= 9 ? 2.5 : 2.25; // rem
  const gapPx = longest <= 7 ? 6 : longest <= 10 ? 4 : 3;
  const tileVars = {
    "--tile": `min(${tileMax}rem, calc((100cqw - ${(longest - 1) * gapPx}px) / ${longest}))`,
    gap: `${gapPx}px`,
  } as CSSProperties;
  // So'zlar bo'yicha guruhlangan kataklar: [belgi, yoziladigan belgining
  // tartib raqami]; tinish belgisi — -1 (katak emas, oldindan qo'yilgan).
  const wordGroups = useMemo(() => {
    let pos = 0;
    return target.split(" ").map((w) => w.split("").map((ch) => [ch, isTypable(ch) ? pos++ : -1] as const));
  }, [target]);

  // O'quvchi yozgan harflar (bo'shliqlarsiz); kataklarga ketma-ket tushadi.
  const [typed, setTyped] = useState("");
  const typedRef = useRef("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const checkedRef = useRef(checked);
  useEffect(() => {
    checkedRef.current = checked;
  }, [checked]);
  const input = useRef<HTMLInputElement>(null);

  function commit(next: string) {
    typedRef.current = next;
    setTyped(next);
    // Oxirgi katak to'lishi bilan avtomatik tekshiriladi («Tekshirish» shart
    // emas); oxirgi harf ko'rinib ulgurishi uchun biroz kutiladi.
    if (next.length >= letterCount) setTimeout(check, 250);
  }

  // Hamma kataklar to'lgach — «Tekshirish» tugmasi yoki Enter (oxirgi
  // Oxirgi katak to'lganda commit() o'zi ham chaqiradi).
  function check() {
    const cur = typedRef.current;
    if (checkedRef.current !== null || cur.length < letterCount) return;
    let k = 0;
    const answer = letterSlots.map((ch) => (isTypable(ch) ? cur[k++] : ch)).join("");
    const ok = normalize(answer) === normalize(target);
    checkedRef.current = ok;
    setChecked(ok);
    input.current?.blur();
  }

  function typeChar(ch: string) {
    if (checkedRef.current !== null || typedRef.current.length >= letterCount) return;
    commit(typedRef.current + (ch === "’" ? "'" : ch));
  }

  function removeLast() {
    if (checkedRef.current !== null) return;
    commit(typedRef.current.slice(0, -1));
  }

  // Kompyuter: maydon fokusda bo'lmasa ham (masalan, sahifaning boshqa joyiga
  // bosilgan bo'lsa) harflar va Backspace ishlaydi. Enter — «Keyingisi» o'zi.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target === input.current) return;
      if (e.key === "Enter" && checkedRef.current === null) {
        e.preventDefault();
        check();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        removeLast();
      } else if (e.key.length === 1 && SPELL_CHAR.test(e.key)) {
        e.preventDefault();
        typeChar(e.key);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Telefon: kataklar ustidagi ko'rinmas maydon (bosilganda klaviatura
  // ochiladi). Unda doim bitta yashirin belgi turadi — shunda bo'sh maydonda
  // ham Backspace keladi (Android klaviaturalari aks holda yubormaydi).
  const SENTINEL = "​";
  // Maydon qiymati doim SENTINEL + yozilgan harflar — klaviatura nima
  // ko'rsatsa, maydonda ham o'sha turadi. Har harfdan keyin maydonni
  // tozalamaymiz: Android klaviaturasi tez yozilganda oldingi harfni hali
  // «tahrir» qilayotgan bo'ladi va tozalash keyingi harfni yutib yuborardi.
  function onInput(value: string) {
    if (checkedRef.current !== null) return;
    const rest = value.split(SENTINEL).join("");
    // Yashirin belgi o'chirildi — bo'sh maydonda Backspace bosildi.
    if (!value.startsWith(SENTINEL) && rest === "") {
      removeLast();
      return;
    }
    const letters = Array.from(rest)
      .filter((ch) => SPELL_CHAR.test(ch))
      .map((ch) => (ch === "’" ? "'" : ch))
      .join("")
      .slice(0, letterCount);
    commit(letters);
  }


  return (
    <div className="flex animate-pop-in flex-col gap-5 rounded-3xl bg-white p-6 shadow-xl shadow-ink-900/5 dark:bg-[#201b17] dark:shadow-none">
      <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-ink-50 to-gold-50 text-5xl dark:from-white/5 dark:to-gold-950/30">
        <WordPicture word={word.word} emoji={word.emoji} />
      </div>
      <p className="text-center text-base font-bold text-ink-900 dark:text-ink-50">
        {word.translation_uz}
      </p>

      <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-2" style={{ containerType: "inline-size" }}>
        {wordGroups.map((group, gi) => (
          <span key={gi} className="flex flex-nowrap justify-center" style={tileVars}>
            {group.map(([ch, pos], i) => {
              if (pos < 0) {
                return (
                  <span
                    key={`p${i}`}
                    style={{ height: "calc(var(--tile) * 1.2)", fontSize: "calc(var(--tile) * 0.6)" }}
                    className="flex shrink-0 items-end justify-center px-0.5 pb-1 font-bold text-ink-400 dark:text-ink-500"
                  >
                    {ch}
                  </span>
                );
              }
              const letter = typed[pos] ?? "";
              const isCursor = checked === null && pos === typed.length;
              return (
                <span
                  key={pos}
                  style={{
                    width: "var(--tile)",
                    height: "calc(var(--tile) * 1.2)",
                    fontSize: "calc(var(--tile) * 0.5)",
                  }}
                  className={`flex shrink-0 rounded-lg items-center justify-center border-2 font-bold uppercase transition-colors ${
                    checked === true
                      ? "border-mint-500 bg-mint-50 text-mint-800 dark:bg-mint-950/40 dark:text-mint-200"
                      : checked === false
                      ? "border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                      : letter
                      ? "border-ink-300 bg-ink-50 text-ink-900 dark:border-white/20 dark:bg-white/10 dark:text-ink-50"
                      : isCursor
                      ? "border-azure-500 bg-white dark:bg-white/5"
                      : "border-dashed border-ink-200 bg-white dark:border-white/15 dark:bg-white/5"
                  }`}
                >
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
        {/* Kataklar ustida, ko'rinmas: bosilganda telefon klaviaturasi ochiladi. */}
        {checked === null && (
          <input
            ref={input}
            value={SENTINEL + typed}
            onChange={(e) => onInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                check();
              }
            }}
            autoFocus
            aria-label={t("So'zni inglizcha yozing", "Write the word in English")}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            className="absolute inset-0 h-full w-full cursor-text opacity-0"
          />
        )}
      </div>

      <p className="text-center text-xs text-ink-500 dark:text-ink-400">
        {t(`So'zni inglizcha yozing · ${letterCount} ta belgi`, `Write the word in English · ${letterCount} letters`)}
      </p>

      <button
        onClick={removeLast}
        disabled={checked !== null || typed.length === 0}
        className="mx-auto flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-700 disabled:opacity-40 dark:text-ink-400 dark:hover:text-ink-200"
      >
        <Delete size={14} /> {t("Oxirgi harfni o'chirish", "Delete the last letter")}
      </button>
      {checked === null ? (
        <button
          onClick={check}
          disabled={typed.length < letterCount}
          className="btn-press rounded-full bg-azure-600 py-3 text-sm font-bold text-white hover:bg-azure-500 disabled:opacity-40"
        >
          Tekshirish
        </button>
      ) : (
        <StageNext correct={checked} answer={word.word} onNext={() => onResult(checked)} />
      )}
    </div>
  );
}

// ---------- 2-bosqich: Ta'rif bo'yicha tanlash ----------

function DefinitionStage({
  word,
  allWords,
  onResult,
}: {
  word: VocabWord;
  allWords: VocabWord[];
  onResult: (correct: boolean) => void;
}) {
  const t = useT();
  // Variantlar savol ochilganda bir marta aralashtiriladi. useMemo emas:
  // javob saqlangach sahifa ma'lumoti yangilanadi (revalidatePath) va
  // `allWords` yangi massiv bo'lib keladi — bu variantlarni savol ustida
  // turgan paytda qayta aralashtirib yuborardi.
  const [options] = useState(() => {
    const pool = shuffle(
      allWords.filter((w) => w.id !== word.id && w.word !== word.word)
    );
    const seen = new Set<string>();
    const distractors: string[] = [];
    for (const w of pool) {
      if (distractors.length >= 3) break;
      if (seen.has(w.word)) continue;
      seen.add(w.word);
      distractors.push(w.word);
    }
    return shuffle([word.word, ...distractors]);
  });

  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  function choose(opt: string) {
    if (checked !== null) return;
    setSelected(opt);
    const correct = opt === word.word;
    setChecked(correct);
  }

  return (
    <div className="flex animate-pop-in flex-col gap-5 rounded-3xl bg-white p-6 shadow-xl shadow-ink-900/5 dark:bg-[#201b17] dark:shadow-none">
      <p className="text-center text-xs font-semibold text-ink-500 dark:text-ink-400">
        {t("Ta'rifga mos so'zni tanlang", "Choose the word for this meaning")}
      </p>
      <p className="rounded-2xl bg-ink-50/70 p-4 text-center text-base font-semibold text-ink-900 dark:bg-white/5 dark:text-ink-50">
        {word.definition}
      </p>
      <div className="flex flex-col gap-2">
        {options.map((opt) => {
          const isSelected = selected === opt;
          const isCorrectOpt = opt === word.word;
          const showState = checked !== null && (isSelected || isCorrectOpt);
          return (
            <button
              key={opt}
              onClick={() => choose(opt)}
              disabled={checked !== null}
              className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all duration-150 ${
                showState && isCorrectOpt
                  ? "border-mint-500 bg-mint-50 text-mint-900 dark:bg-mint-950/40 dark:text-mint-100"
                  : showState && isSelected
                  ? "border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                  : "border-ink-100 bg-white hover:bg-ink-50/60 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:bg-white/10"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {checked !== null && <StageNext correct={checked} answer={word.word} onNext={() => onResult(checked)} />}
    </div>
  );
}

// ---------- 3-bosqich: Talaffuz ----------

const MAX_PRONUNCIATION_ATTEMPTS = 3;

function PronunciationStage({
  word,
  onResult,
}: {
  word: VocabWord;
  onResult: (correct: boolean) => void;
}) {
  const t = useT();
  const lang = useLang();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [unsupported, setUnsupported] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const gotResultRef = useRef(false);
  const targets = useMemo(() => pronunciationTargets(word.word), [word.word]);

  useEffect(() => {
    const SR =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    if (!SR) setUnsupported(true);
    return () => {
      recognitionRef.current?.abort?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish(correct: boolean) {
    setChecked(correct);
  }

  function startListening() {
    if (checked !== null) return;
    if (listening) {
      // Ikkinchi bosish — yozishni to'xtatib, eshitilganini tekshirish.
      recognitionRef.current?.stop?.();
      return;
    }
    const SR =
      (window as unknown as { SpeechRecognition?: new () => any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;
    if (!SR) {
      setUnsupported(true);
      return;
    }
    // Namuna ovozi hali yangrayotgan bo'lsa, mikrofon uni ham eshitib qoladi.
    window.speechSynthesis?.cancel();

    const recog = new SR();
    recog.lang = SPEECH_LANG;
    recog.interimResults = false;
    recog.continuous = false;
    recog.maxAlternatives = 5;
    gotResultRef.current = false;
    setError(null);
    setTranscript("");

    recog.onresult = (e: any) => {
      gotResultRef.current = true;
      const alts: string[] = Array.from(e.results[0]).map((r: any) => String(r.transcript));
      setTranscript(alts[0]?.trim() || "");
      setListening(false);
      if (alts.some((a) => matchesPronunciation(a, targets))) {
        finish(true);
        return;
      }
      const used = attempts + 1;
      setAttempts(used);
      if (used >= MAX_PRONUNCIATION_ATTEMPTS) finish(false);
    };
    recog.onerror = (e: any) => {
      setListening(false);
      if (e.error === "aborted") return;
      setError(
        (lang === "en" ? SPEECH_ERRORS_EN : SPEECH_ERRORS)[e.error] ??
          t("Ovozni tanib bo'lmadi. Qayta urinib ko'ring.", "We couldn't recognise your voice. Try again.")
      );
    };
    recog.onend = () => {
      setListening(false);
      if (!gotResultRef.current) {
        setError((prev) => prev ?? (lang === "en" ? SPEECH_ERRORS_EN : SPEECH_ERRORS)["no-speech"]);
      }
    };
    recognitionRef.current = recog;
    setListening(true);
    try {
      recog.start();
    } catch {
      setListening(false);
      setError(t("Mikrofonni ishga tushirib bo'lmadi. Sahifani yangilab, qayta urinib ko'ring.", "Couldn't start the microphone. Reload the page and try again."));
    }
  }

  const retriesLeft = MAX_PRONUNCIATION_ATTEMPTS - attempts;
  // Texnik xato (ruxsat, tarmoq, brauzer) bo'lsa, o'quvchi to'xtab qolmasligi
  // uchun natijani o'zi belgilash imkoni ham beriladi.
  const showManual =
    unsupported || (error !== null && error !== SPEECH_ERRORS["no-speech"] && error !== SPEECH_ERRORS_EN["no-speech"]);

  return (
    <div className="flex animate-pop-in flex-col items-center gap-5 rounded-3xl bg-white p-6 text-center shadow-xl shadow-ink-900/5 dark:bg-[#201b17] dark:shadow-none">
      <p className="text-xs font-semibold text-ink-500 dark:text-ink-400">
        {t("So'zni to'g'ri talaffuz qiling", "Say the word correctly")}
      </p>

      <button
        onClick={() => speak(targets[0] ?? word.word)}
        className="btn-press flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-white shadow-sm shadow-gold-700/30 hover:bg-gold-400"
        aria-label={t("Namunani eshitish", "Listen to the example")}
      >
        <Volume2 size={20} />
      </button>

      <div>
        <p className="font-display text-2xl font-bold text-ink-950 dark:text-ink-50">
          {word.word}
        </p>
        <p className="text-sm text-ink-700/60 dark:text-ink-300/60">{formatTranscription(word.transcription)}</p>
      </div>

      {!unsupported && (
        <>
          <button
            onClick={startListening}
            disabled={checked !== null}
            className={`btn-press flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg transition-all duration-200 ${
              checked === true
                ? "bg-mint-600 shadow-mint-700/30"
                : checked === false
                ? "bg-rose-600 shadow-rose-700/30"
                : listening
                ? "animate-pulse bg-gold-500 shadow-gold-600/40"
                : "bg-gradient-to-b from-azure-600 to-azure-800 shadow-azure-900/30 hover:from-azure-500 hover:to-azure-700"
            }`}
            aria-label={listening ? t("Yozishni to'xtatish", "Stop recording") : t("Yozib olish", "Record")}
          >
            {checked === true ? <Check size={30} /> : <Mic size={30} />}
          </button>
          <p className="min-h-[2.5rem] max-w-xs text-xs text-ink-500 dark:text-ink-400">
            {listening
              ? t("Tinglanmoqda… Gapirib bo'lgach, tugmani yana bossangiz ham bo'ladi.", "Listening… When you finish, you can tap the button again.")
              : checked === true
              ? t(`To'g'ri! ${transcript ? `Eshitildi: “${transcript}”` : ""}`, `Correct! ${transcript ? `We heard: “${transcript}”` : ""}`)
              : checked === false
              ? t(`Keyingi safar albatta chiqadi. Eshitildi: “${transcript}”`, `You'll get it next time. We heard: “${transcript}”`)
              : error
              ? error
              : transcript
              ? t(
                  `Eshitildi: “${transcript}”. Yana urinib ko'ring (${retriesLeft} ta imkoniyat qoldi).`,
                  `We heard: “${transcript}”. Try again (${retriesLeft} tries left).`
                )
              : t("Mikrofon tugmasini bosib, so'zni aniq ayting", "Tap the microphone and say the word clearly")}
          </p>
        </>
      )}

      {showManual && (
        <div className="flex flex-col items-center gap-2">
          <p className="max-w-xs text-xs text-ink-500 dark:text-ink-400">
            {unsupported
              ? t(
                  "Brauzeringiz ovozni tanib olishni qo'llab-quvvatlamaydi (Chrome yoki Edge tavsiya etiladi). ",
                  "Your browser can't recognise speech (try Chrome or Edge). "
                )
              : ""}
            {t("So'zni ovoz chiqarib ayting, so'ng natijani o'zingiz belgilang.", "Say the word out loud, then mark the result yourself.")}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => finish(true)}
              disabled={checked !== null}
              className="btn-press rounded-full bg-azure-600 px-4 py-2 text-xs font-bold text-white hover:bg-azure-500"
            >
              {t("To'g'ri aytdim", "I said it right")}
            </button>
            <button
              onClick={() => finish(false)}
              disabled={checked !== null}
              className="btn-press rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-500"
            >
              {t("Xato qildim", "I made a mistake")}
            </button>
          </div>
        </div>
      )}
      {checked !== null && <StageNext correct={checked} answer={word.word} onNext={() => onResult(checked)} />}
    </div>
  );
}

// ---------- 4-bosqich: Gapni to'ldirish ----------

function SentenceStage({
  word,
  showPicture,
  onResult,
}: {
  word: VocabWord;
  showPicture: boolean;
  onResult: (correct: boolean) => void;
}) {
  const t = useT();
  const { before, after, found } = useMemo(
    () => splitSentenceOnWord(word.example_sentence, word.word),
    [word.example_sentence, word.word]
  );
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);

  function submit() {
    if (checked !== null || !value.trim()) return;
    setChecked(normalize(value) === normalize(word.word));
  }

  return (
    <div className="flex animate-pop-in flex-col gap-5 rounded-3xl bg-white p-6 shadow-xl shadow-ink-900/5 dark:bg-[#201b17] dark:shadow-none">
      <p className="text-center text-xs font-semibold text-ink-500 dark:text-ink-400">
        {t("Bo'sh joyga mos so'zni yozing", "Write the missing word")}
      </p>
      {showPicture && (
        <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-ink-50 to-gold-50 text-5xl dark:from-white/5 dark:to-gold-950/30">
          <WordPicture word={word.word} emoji={word.emoji} credit={false} />
        </div>
      )}
      <p className="rounded-2xl bg-ink-50/70 p-4 text-center text-base leading-relaxed text-ink-900 dark:bg-white/5 dark:text-ink-50">
        {found ? (
          <>
            {before}
            <span className="mx-1 inline-block min-w-[4rem] border-b-2 border-dashed border-ink-400 align-bottom">
              &nbsp;
            </span>
            {after}
          </>
        ) : (
          word.example_sentence || word.definition
        )}
      </p>
      {checked !== null && word.example_translation && (
        <p className="-mt-2 text-center text-sm text-ink-600/80 dark:text-ink-300/70">
          {word.example_translation}
        </p>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        disabled={checked !== null}
        placeholder={t("So'zni yozing…", "Write the word…")}
        className={`w-full rounded-xl border-2 px-4 py-2.5 text-center text-sm font-semibold outline-none transition-colors ${
          checked === true
            ? "border-mint-500 bg-mint-50 text-mint-800 dark:bg-mint-950/40 dark:text-mint-200"
            : checked === false
            ? "border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
            : "border-ink-200 bg-white text-ink-900 focus:border-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
        }`}
      />
      {checked === null && (
        <button
          onClick={submit}
          disabled={!value.trim()}
          className="btn-press rounded-full bg-gradient-to-b from-azure-600 to-azure-700 py-2.5 text-sm font-bold text-white shadow-sm shadow-azure-900/30 hover:from-azure-500 hover:to-azure-600 disabled:opacity-40"
        >
          Tekshirish
        </button>
      )}
      {checked !== null && <StageNext correct={checked} answer={word.word} onNext={() => onResult(checked)} />}
    </div>
  );
}
