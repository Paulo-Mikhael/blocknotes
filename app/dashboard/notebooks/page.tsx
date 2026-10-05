import Link from "next/link";
import DashboardAnnotationCard from "../UI/DashboardAnnotationCard";
import { dashboardCourses } from "../UI/dashboard-data";

export default function AnnotationsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[760px] px-4 py-5 sm:px-6 sm:py-7">
        <header className="flex items-center gap-3">
          <Link
            href="/dashboard"
            aria-label="Voltar ao dashboard"
            className="flex size-8 items-center justify-center rounded-full text-foreground-muted transition hover:bg-surface-muted hover:text-foreground"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              ←
            </span>
          </Link>
          <h1 className="text-[16px] font-semibold tracking-[-0.02em]">
            Minhas anotações
          </h1>
        </header>

        <div className="mt-5 flex items-center gap-2">
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-control border border-border bg-surface px-3 text-foreground-subtle focus-within:border-primary">
            <svg
              aria-hidden="true"
              className="size-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              aria-label="Pesquisar anotações"
              placeholder="Pesquisar anotações..."
              className="min-w-0 flex-1 bg-transparent text-[11px] text-foreground outline-none placeholder:text-foreground-subtle"
            />
          </label>
          <Link
            href="/notebook"
            className="flex h-9 w-fit shrink-0 items-center justify-center gap-1.5 rounded-control bg-primary px-3 text-[11px] font-semibold text-primary-contrast shadow-primary transition hover:bg-primary-hover"
          >
            <span aria-hidden="true" className="text-base leading-none">
              ＋
            </span>
            <span className="hidden sm:inline">Nova anotação</span>
            <span className="sm:hidden">Nova</span>
          </Link>
        </div>

        <section aria-label="Lista de anotações" className="mt-4 space-y-2.5">
          {dashboardCourses.map((course) => (
            <DashboardAnnotationCard key={course.name}>
              <DashboardAnnotationCard.Icon
                name={course.icon}
                tone={course.tone}
              />
              <DashboardAnnotationCard.Content>
                <DashboardAnnotationCard.Heading>
                  <DashboardAnnotationCard.Title>
                    {course.name}
                  </DashboardAnnotationCard.Title>
                  <DashboardAnnotationCard.Source>
                    Classroom
                  </DashboardAnnotationCard.Source>
                </DashboardAnnotationCard.Heading>
                <DashboardAnnotationCard.Owner>
                  {course.owner}
                </DashboardAnnotationCard.Owner>
                <DashboardAnnotationCard.Meta>
                  Modificado da última vez: {course.last}
                </DashboardAnnotationCard.Meta>
              </DashboardAnnotationCard.Content>
              <DashboardAnnotationCard.Menu
                label={`Mais opções para ${course.name}`}
              />
            </DashboardAnnotationCard>
          ))}
        </section>
      </div>
    </main>
  );
}
