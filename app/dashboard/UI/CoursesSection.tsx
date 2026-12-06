"use client";

import Link from "next/link";
import { Code2, Database, HardDrive, Plus, Settings2 } from "lucide-react";
import Button from "@/components/Button";

const courses = [
  {
    name: "Banco de Dados",
    count: "6 notas",
    lastActivity: "Última: hoje",
    icon: Database,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Engenharia de Software",
    count: "4 notas",
    lastActivity: "Última: ontem",
    icon: Settings2,
    color: "bg-violet-100 text-violet-600",
  },
  {
    name: "Programação Web",
    count: "3 notas",
    lastActivity: "Última: 28/09",
    icon: Code2,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    name: "Sistemas Operacionais",
    count: "2 notas",
    lastActivity: "Última: 27/09",
    icon: HardDrive,
    color: "bg-green-100 text-green-600",
  },
];

export default function CoursesSection() {
  return (
    <section id="turmas" aria-labelledby="courses-heading">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2
          id="courses-heading"
          className="text-[15px] font-bold tracking-[-0.02em] text-text"
        >
          Minhas turmas
        </h2>
        <div className="flex items-center gap-3">
          <Link
            href="#turmas"
            className="hidden text-[11px] font-medium text-main hover:underline sm:inline"
          >
            Ver todas
          </Link>
          <Button.Root
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-main px-3.5 py-2 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-main-hover"
          >
            <Button.Icon>
              <Plus className="size-3.5" />
            </Button.Icon>
            <Button.Label>Nova turma</Button.Label>
          </Button.Root>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {courses.map(({ name, count, lastActivity, icon: Icon, color }) => (
          <Link
            key={name}
            href="#atividades"
            className="group rounded-[10px] border border-border-default bg-white p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-border-hover hover:shadow-md"
          >
            <span
              className={`mb-2.5 grid size-9 place-items-center rounded-[9px] ${color}`}
            >
              <Icon aria-hidden="true" className="size-[17px]" />
            </span>
            <span className="block truncate text-[12px] font-semibold text-text group-hover:text-main">
              {name}
            </span>
            <span className="mt-1.5 block truncate text-[10px] text-text-muted">
              {count} <span className="px-1">·</span> {lastActivity}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
