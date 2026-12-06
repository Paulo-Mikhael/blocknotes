import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  FileText,
  FlaskConical,
} from "lucide-react";

const activities = [
  {
    title: "Exercícios SQL",
    course: "Banco de Dados",
    date: "02/10",
    icon: FileText,
    color: "text-orange-500 bg-orange-50",
  },
  {
    title: "Trabalho de Engenharia",
    course: "Engenharia de Software",
    date: "05/10",
    icon: ClipboardList,
    color: "text-amber-500 bg-amber-50",
  },
  {
    title: "Prova de Banco de Dados",
    course: "Banco de Dados",
    date: "15/10",
    icon: FlaskConical,
    color: "text-violet-600 bg-violet-50",
  },
];

const schedule = [
  { title: "Aula de Banco de Dados", time: "08:00 – 10:00", color: "bg-teal-600" },
  { title: "Estudar para a prova", time: "14:00 – 16:00", color: "bg-lime-500" },
  { title: "Reunião de grupo", time: "19:00 – 20:00", color: "bg-violet-600" },
];

export default function ActivityAndSchedule() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.25fr_1fr]">
      <section id="atividades" aria-labelledby="activities-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2
            id="activities-heading"
            className="text-[15px] font-bold tracking-[-0.02em] text-text"
          >
            Próximas atividades
          </h2>
          <Link
            href="#atividades"
            className="text-[11px] font-medium text-main hover:underline"
          >
            Ver todas
          </Link>
        </div>

        <div className="overflow-hidden rounded-[10px] border border-border-default bg-white shadow-sm">
          {activities.map(({ title, course, date, icon: Icon, color }, index) => (
            <Link
              key={title}
              href="#agenda"
              className={`flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-background-secondary ${
                index < activities.length - 1 ? "border-b border-divider" : ""
              }`}
            >
              <span className={`grid size-8 shrink-0 place-items-center rounded-[8px] ${color}`}>
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-semibold text-text">
                  {title}
                </span>
                <span className="mt-0.5 block truncate text-[10px] text-text-muted">
                  {course}
                </span>
              </span>
              <span className="shrink-0 text-[10px] text-text-secondary">{date}</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="agenda"
        aria-labelledby="today-heading"
        className="rounded-[10px] border border-border-default bg-white p-4 shadow-sm"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2
              id="today-heading"
              className="text-[15px] font-bold tracking-[-0.02em] text-text"
            >
              Hoje
            </h2>
            <p className="mt-0.5 text-[10px] text-text-muted">30 set. 2026</p>
          </div>
          <CalendarDays aria-hidden="true" className="size-[18px] text-main" />
        </div>

        <ul className="space-y-3.5">
          {schedule.map(({ title, time, color }) => (
            <li key={title} className="flex gap-3">
              <span className={`w-[3px] shrink-0 rounded-full ${color}`} />
              <span>
                <span className="block text-[10px] font-medium text-text">
                  {title}
                </span>
                <span className="mt-0.5 block text-[10px] text-text-muted">
                  {time}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
