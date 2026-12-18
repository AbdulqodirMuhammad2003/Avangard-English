import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getAllUnitsDetailed, getCourses, getCurricula, getUserStats } from "@/lib/data";
import { CourseSwitch } from "@/components/CourseSwitch";
import { currentUnitOf } from "@/lib/progress";
import { AnimatedWordmark, ContinueButton } from "@/components/HeaderBrand";
import { getCertificates } from "@/lib/exam";
import { Sidebar } from "@/components/Sidebar";
import { EditableAvatar } from "@/components/EditableAvatar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SoundToggle } from "@/components/SoundToggle";
import { CommandPalette } from "@/components/CommandPalette";
import { MobileNav } from "@/components/MobileNav";
import { InstallAppBanner } from "@/components/InstallAppBanner";
import { LogoMark } from "@/components/Logo";
import { logoutAction } from "@/app/actions";
import { LogOut } from "@/components/ui/IosIcons";
import { LangProvider } from "@/components/LangProvider";
import { langForLevel, localizeLabel, translator } from "@/lib/i18n";
import { levelLabel } from "@/lib/levels";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const [user, certificates, units, courses, [activeCourse]] = await Promise.all([
    getUserStats(session.userId),
    getCertificates(session.userId),
    getAllUnitsDetailed(session.userId),
    getCourses(session.userId),
    getCurricula(session.userId),
  ]);
  if (!user) redirect("/login");
  const lang = langForLevel(user.level);
  const t = translator(lang);
  // O'qituvchida «Davom etish» kerak emas — u darslarni o'quvchi sifatida o'tmaydi.
  const current = user.role === "teacher" ? null : currentUnitOf(units, user.level);

  return (
    <LangProvider lang={lang}>
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden">
      <Sidebar isTeacher={user.role === "teacher"} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-ink-100 bg-white/80 px-4 py-2.5 backdrop-blur-sm sm:px-6 lg:static lg:px-8 lg:py-3 dark:border-white/10 dark:bg-[#13100e]/75">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            <LogoMark size={34} className="shrink-0 lg:hidden" />
            <AnimatedWordmark />
            {current && (
              <ContinueButton
                href={`/lessons?unit=${current.id}`}
                label={t("Davom etish", "Continue")}
                detail={`${levelLabel(current.level_code)} · ${localizeLabel(lang, current.title)} · ${current.percent}%`}
                percent={current.percent}
              />
            )}
            {/* Qidiruv tugmasi ko'rinmaydi — faqat Ctrl/⌘+K bilan ochiladi. */}
            <CommandPalette trigger={false} />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <SoundToggle />
            <ThemeToggle />

            <div className="mx-1 hidden h-6 w-px bg-ink-100 sm:block dark:bg-white/10" />

            <EditableAvatar
              name={user.name}
              avatarUrl={user.avatar_url}
              size={38}
              triggerClassName="gap-3"
              certificates={certificates}
            >
              <div className="hidden leading-tight sm:block">
                <p className="text-sm font-semibold text-ink-950 dark:text-ink-50">{user.name}</p>
                <p className="text-xs text-ink-600/70 dark:text-ink-300/60">{levelLabel(user.level)}</p>
              </div>
            </EditableAvatar>

            {/* Katta ekranda "Chiqish" yon panelda turadi. */}
            <form action={logoutAction} className="lg:hidden">
              <button
                type="submit"
                aria-label={t("Chiqish", "Log out")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-rose-500 dark:text-ink-400 dark:hover:bg-white/10"
              >
                <LogOut size={18} />
              </button>
            </form>
          </div>
        </header>
        <main className="min-w-0 flex-1 overflow-x-hidden px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-8 lg:pt-6">
          <InstallAppBanner />
          {user.role === "teacher" && <CourseSwitch courses={courses} active={activeCourse} />}
          {children}
        </main>
      </div>
      <MobileNav isTeacher={user.role === "teacher"} />
    </div>
    </LangProvider>
  );
}
