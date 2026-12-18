"use client";

import { useState, useTransition } from "react";
import { setCourseAction } from "@/app/actions";
import { CURRICULA, type Curriculum } from "@/lib/levels";
import { BookOpen, Compass, type IosIcon } from "@/components/ui/IosIcons";

const LOOK: Record<Curriculum, { icon: IosIcon; note: string; thumb: string; tile: string }> = {
  navigate: {
    icon: Compass,
    note: "Oxford · A1–B2",
    thumb: "from-azure-500 via-azure-600 to-azure-700 shadow-azure-600/30",
    tile: "bg-azure-50 text-azure-600 dark:bg-azure-500/15 dark:text-azure-300",
  },
  englishfile: {
    icon: BookOpen,
    note: "Oxford · A1–C1",
    thumb: "from-gold-400 via-gold-500 to-gold-600 shadow-gold-500/30",
    tile: "bg-gold-50 text-gold-600 dark:bg-gold-500/15 dark:text-gold-300",
  },
};

/** Ikkala kurs bo'yicha dars o'tadigan o'qituvchi uchun kurs almashtirgichi.
 *  Tanlov cookie'da saqlanadi (setCourseAction): Darslar, Baholar, Reyting va
 *  o'qituvchi paneli faqat shu kurs darajalari va o'quvchilarini ko'rsatadi. */
export function CourseSwitch({ courses, active }: { courses: Curriculum[]; active: Curriculum }) {
  const [shown, setShown] = useState(active);
  const [pending, startTransition] = useTransition();
  if (courses.length < 2) return null;
  const index = Math.max(0, courses.indexOf(shown));

  return (
    <div className="mb-5 flex justify-center sm:justify-start">
      <div
        role="tablist"
        aria-label="Kurs"
        aria-busy={pending}
        className="relative grid w-full grid-cols-2 rounded-[1.35rem] bg-white/80 p-1.5 shadow-sm ring-1 ring-ink-950/5 backdrop-blur-sm sm:w-[26rem] dark:bg-white/5 dark:ring-white/10"
      >
        {/* Sirpanuvchi fon: tanlangan kurs rangida. */}
        <span
          aria-hidden
          className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-2xl bg-gradient-to-br shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${LOOK[shown].thumb}`}
          style={{ transform: `translateX(${index * 100}%)` }}
        />
        {courses.map((c) => {
          const selected = c === shown;
          const { icon: Icon, note, tile } = LOOK[c];
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={selected}
              disabled={pending}
              onClick={() => {
                if (selected) return;
                setShown(c);
                // Cookie o'rnatilgach sahifa server tomonda qayta chiziladi.
                startTransition(() => setCourseAction(c));
              }}
              className="btn-press relative z-10 flex min-w-0 items-center gap-2.5 rounded-2xl px-3 py-2 text-left disabled:cursor-wait"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                  selected ? "bg-white/20 text-white" : tile
                }`}
              >
                <Icon size={18} className={selected && pending ? "animate-pulse" : undefined} />
              </span>
              <span className="min-w-0 leading-tight">
                <span
                  className={`block truncate text-sm font-bold transition-colors duration-300 ${
                    selected ? "text-white" : "text-ink-900 dark:text-ink-100"
                  }`}
                >
                  {CURRICULA[c].title}
                </span>
                <span
                  className={`block truncate text-[11px] font-medium transition-colors duration-300 ${
                    selected ? "text-white/80" : "text-ink-500 dark:text-ink-400"
                  }`}
                >
                  {note}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
