import Button from "../src/components/button";
import DashboardSidebar from "./UI/DashboardSidebar";
import DashboardHeader from "./UI/DashboardHeader";
import { DashboardIcon, type DashboardIconName } from "./UI/DashboardIcon";

const courses: {
  name: string;
  notes: number;
  last: string;
  icon: DashboardIconName;
  color: string;
  background: string;
}[] = [
  {
    name: "Banco de Dados",
    notes: 6,
    last: "Hoje",
    icon: "database",
    color: "#2164e8",
    background: "#e8f0ff",
  },
  {
    name: "Engenharia de Software",
    notes: 4,
    last: "ontem",
    icon: "code",
    color: "#8b4ee8",
    background: "#f0e8ff",
  },
  {
    name: "Programação Web",
    notes: 3,
    last: "29/09",
    icon: "web",
    color: "#0b9fa5",
    background: "#e2f8f8",
  },
  {
    name: "Sistemas Operacionais",
    notes: 2,
    last: "27/09",
    icon: "chart",
    color: "#25a45b",
    background: "#e4f7eb",
  },
];

const activities: {
  title: string;
  course: string;
  date: string;
  icon: DashboardIconName;
  color: string;
}[] = [
  {
    title: "Exercícios SQL",
    course: "Banco de Dados",
    date: "02/10",
    icon: "file",
    color: "#f06442",
  },
  {
    title: "Trabalho de Engenharia",
    course: "Engenharia de Software",
    date: "05/10",
    icon: "file",
    color: "#f0b323",
  },
  {
    title: "Prova de Banco de Dados",
    course: "Banco de Dados",
    date: "15/10",
    icon: "file",
    color: "#9256e8",
  },
];

const todaySchedule = [
  { title: "Aula de Banco de Dados", time: "08:00 – 10:00", color: "#438277" },
  { title: "Estudar para a prova", time: "14:00 – 16:00", color: "#e7b82e" },
  { title: "Reunião de grupo", time: "19:00 – 20:00", color: "#7056d8" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <DashboardSidebar />

        <div className="min-w-0 flex-1">
          <DashboardHeader />

          <div className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-7 xl:px-9">
            <section className="flex flex-wrap items-end justify-between gap-3 border-b border-border py-5">
              <div>
                <h1 className="text-[21px] font-semibold tracking-[-0.04em] sm:text-[23px]">
                  Olá, Paulo Miguel!
                </h1>
                <p className="mt-1 text-xs text-foreground-muted">
                  Continue de onde parou ou acesse suas anotações.
                </p>
              </div>
            </section>

            <section className="pt-5" aria-labelledby="courses-heading">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2
                  id="courses-heading"
                  className="text-[15px] font-semibold tracking-[-0.02em]"
                >
                  Minhas Anotações
                </h2>
                <div className="flex items-center gap-3 sm:gap-5">
                  <a
                    href="#courses"
                    className="text-[11px] font-medium text-primary hover:underline"
                  >
                    Ver todas
                  </a>
                  <Button
                    size="small"
                    fullWidth={false}
                    className="gap-1.5 rounded-full px-3 text-[11px]"
                  >
                    <DashboardIcon name="plus" size={15} /> Nova Anotação
                  </Button>
                </div>
              </div>
              <div
                id="courses"
                className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
              >
                {courses.map((course) => (
                  <a
                    key={course.name}
                    href="#course"
                    className="rounded-card border border-border bg-surface p-3 transition hover:-translate-y-0.5 hover:shadow-card sm:p-3.5"
                  >
                    <span
                      className="mb-2.5 flex size-9 items-center justify-center rounded-[10px]"
                      style={{
                        backgroundColor: course.background,
                        color: course.color,
                      }}
                    >
                      <DashboardIcon name={course.icon} size={19} />
                    </span>
                    <h3 className="truncate text-[12px] font-semibold">
                      {course.name}
                    </h3>
                    <p className="mt-1.5 text-[10px] text-foreground-subtle">
                      {course.notes} notas <span className="px-1">·</span>{" "}
                      Última: {course.last}
                    </p>
                  </a>
                ))}
              </div>
            </section>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.9fr]">
              <section aria-labelledby="activities-heading">
                <div className="mb-3 flex items-center justify-between">
                  <h2
                    id="activities-heading"
                    className="text-[15px] font-semibold tracking-[-0.02em]"
                  >
                    Próximas atividades
                  </h2>
                  <a
                    href="#activities"
                    className="text-[11px] font-medium text-primary hover:underline"
                  >
                    Ver todas
                  </a>
                </div>
                <div
                  id="activities"
                  className="overflow-hidden rounded-card border border-border bg-surface"
                >
                  {activities.map((activity, index) => (
                    <a
                      key={activity.title}
                      href="#activity"
                      className={`flex min-h-[59px] items-center gap-3 px-3.5 py-2.5 transition hover:bg-surface-muted ${index > 0 ? "border-t border-border" : ""}`}
                    >
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-[9px]"
                        style={{
                          backgroundColor: `${activity.color}18`,
                          color: activity.color,
                        }}
                      >
                        <DashboardIcon name={activity.icon} size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-medium">
                          {activity.title}
                        </span>
                        <span className="mt-1 block truncate text-[10px] text-foreground-subtle">
                          {activity.course}
                        </span>
                      </span>
                      <span className="text-[10px] text-foreground-muted">
                        {activity.date}
                      </span>
                    </a>
                  ))}
                </div>
              </section>

              <section aria-labelledby="today-heading">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h2
                      id="today-heading"
                      className="text-[15px] font-semibold tracking-[-0.02em]"
                    >
                      Hoje
                    </h2>
                    <p className="mt-0.5 text-[11px] text-foreground-subtle">
                      30 set. 2026
                    </p>
                  </div>
                  <button
                    aria-label="Abrir calendário"
                    className="flex size-8 items-center justify-center rounded-control text-primary hover:bg-primary-soft"
                  >
                    <DashboardIcon name="calendar" size={17} />
                  </button>
                </div>
                <div className="rounded-card border border-border bg-surface px-3.5 py-2.5">
                  {todaySchedule.map((event) => (
                    <div
                      key={event.title}
                      className="flex min-h-[47px] items-stretch gap-3 py-1.5"
                    >
                      <span
                        className="my-0.5 w-[3px] shrink-0 rounded-full"
                        style={{ backgroundColor: event.color }}
                      />
                      <div>
                        <p className="text-[11px] font-medium">{event.title}</p>
                        <p className="mt-1 text-[10px] text-foreground-subtle">
                          {event.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
