import Button from "../src/components/button";
import DashboardSidebar from "./UI/DashboardSidebar";
import DashboardHeader from "./UI/DashboardHeader";
import DashboardCourseCard from "./UI/DashboardCourseCard";
import DashboardActivityRow from "./UI/DashboardActivityRow";
import DashboardScheduleRow from "./UI/DashboardScheduleRow";
import { DashboardIcon, type DashboardIconName } from "./UI/DashboardIcon";

const courses: {
  name: string;
  notes: number;
  last: string;
  icon: DashboardIconName;
  tone: "blue" | "purple" | "teal" | "green";
}[] = [
  {
    name: "Banco de Dados",
    notes: 6,
    last: "Hoje",
    icon: "database",
    tone: "blue",
  },
  {
    name: "Engenharia de Software",
    notes: 4,
    last: "ontem",
    icon: "code",
    tone: "purple",
  },
  {
    name: "Programação Web",
    notes: 3,
    last: "29/09",
    icon: "web",
    tone: "teal",
  },
  {
    name: "Sistemas Operacionais",
    notes: 2,
    last: "27/09",
    icon: "chart",
    tone: "green",
  },
];

const activities: {
  title: string;
  course: string;
  date: string;
  icon: DashboardIconName;
  tone: "coral" | "amber" | "purple";
}[] = [
  {
    title: "Exercícios SQL",
    course: "Banco de Dados",
    date: "02/10",
    icon: "file",
    tone: "coral",
  },
  {
    title: "Trabalho de Engenharia",
    course: "Engenharia de Software",
    date: "05/10",
    icon: "file",
    tone: "amber",
  },
  {
    title: "Prova de Banco de Dados",
    course: "Banco de Dados",
    date: "15/10",
    icon: "file",
    tone: "purple",
  },
];

const todaySchedule: {
  title: string;
  time: string;
  date: string;
  tone: "teal" | "amber" | "purple";
}[] = [
  {
    title: "Aula de Banco de Dados",
    time: "08:00 – 10:00",
    date: "30/09",
    tone: "teal",
  },
  {
    title: "Estudar para a prova",
    time: "14:00 – 16:00",
    date: "30/09",
    tone: "amber",
  },
  {
    title: "Reunião de grupo",
    time: "19:00 – 20:00",
    date: "30/09",
    tone: "purple",
  },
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
                  <DashboardCourseCard key={course.name} href="#course">
                    <DashboardCourseCard.Icon
                      name={course.icon}
                      tone={course.tone}
                    />
                    <DashboardCourseCard.Title>
                      {course.name}
                    </DashboardCourseCard.Title>
                    <DashboardCourseCard.Meta>
                      Modificado da última vez: {course.last}
                    </DashboardCourseCard.Meta>
                  </DashboardCourseCard>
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
                  {activities.map((activity) => (
                    <DashboardActivityRow key={activity.title} href="#activity">
                      <DashboardActivityRow.Icon
                        name={activity.icon}
                        tone={activity.tone}
                      />
                      <DashboardActivityRow.Details>
                        <DashboardActivityRow.Title>
                          {activity.title}
                        </DashboardActivityRow.Title>
                        <DashboardActivityRow.Course>
                          {activity.course}
                        </DashboardActivityRow.Course>
                      </DashboardActivityRow.Details>
                      <DashboardActivityRow.Date>
                        {activity.date}
                      </DashboardActivityRow.Date>
                    </DashboardActivityRow>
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
                    <DashboardScheduleRow key={event.title}>
                      <DashboardScheduleRow.Marker tone={event.tone} />
                      <DashboardScheduleRow.Details>
                        <DashboardScheduleRow.Title>
                          {event.title}
                        </DashboardScheduleRow.Title>
                        <DashboardScheduleRow.Time>
                          {event.time}
                        </DashboardScheduleRow.Time>
                      </DashboardScheduleRow.Details>
                      <DashboardScheduleRow.Date>
                        {event.date}
                      </DashboardScheduleRow.Date>
                    </DashboardScheduleRow>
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
