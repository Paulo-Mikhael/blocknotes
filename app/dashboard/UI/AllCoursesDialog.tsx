"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Code2,
  Database,
  EllipsisVertical,
  HardDrive,
  PanelsTopLeft,
  Plus,
  Search,
} from "lucide-react";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import TextField from "@/components/TextField";

const courses = [
  {
    name: "Banco de Dados",
    teacher: "João Silva",
    count: "6 notas",
    lastActivity: "Última: hoje",
    icon: Database,
    color: "bg-blue-500 text-white",
  },
  {
    name: "Engenharia de Software",
    teacher: "Maria Oliveira",
    count: "4 notas",
    lastActivity: "Última: ontem",
    icon: PanelsTopLeft,
    color: "bg-violet-500 text-white",
  },
  {
    name: "Programação Web",
    teacher: "Carlos Souza",
    count: "3 notas",
    lastActivity: "Última: 28/09",
    icon: Code2,
    color: "bg-emerald-500 text-white",
  },
  {
    name: "Sistemas Operacionais",
    teacher: "Ana Paula",
    count: "2 notas",
    lastActivity: "Última: 27/09",
    icon: HardDrive,
    color: "bg-orange-500 text-white",
  },
];

export default function AllCoursesDialog() {
  const [query, setQuery] = useState("");
  const visibleCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");

    return courses.filter((course) =>
      `${course.name} ${course.teacher}`
        .toLocaleLowerCase("pt-BR")
        .includes(normalizedQuery),
    );
  }, [query]);

  return (
    <Dialog.Root>
      <Dialog.Trigger className="text-[11px] font-medium text-main hover:underline">
        Ver todas
      </Dialog.Trigger>

      <Dialog.Content>
        <section className="flex max-h-[calc(100vh-1.5rem)] w-full max-w-[760px] flex-col overflow-hidden rounded-[14px] border border-border-default bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]">
          <header className="flex h-[60px] shrink-0 items-center gap-3 border-b border-divider px-4 sm:px-5">
            <Dialog.Close
              aria-label="Fechar turmas"
              className="grid size-8 place-items-center rounded-full text-icon transition-colors hover:bg-hover hover:text-text focus-visible:outline-2 focus-visible:outline-main"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Dialog.Close>
            <Dialog.Title className="text-[15px] font-bold tracking-[-0.02em] text-text">
              Minhas turmas
            </Dialog.Title>
          </header>

          <div className="flex shrink-0 items-center gap-2.5 px-4 py-3 sm:px-5">
            <TextField.Root
              id="courses-search"
              type="search"
              className="min-w-0 flex-1"
            >
              <TextField.Label className="sr-only">
                Pesquisar turmas
              </TextField.Label>
              <TextField.Control>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
                />
                <TextField.Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Pesquisar turmas..."
                  className="h-10 w-full rounded-[8px] border border-border-default bg-white pr-3 pl-9 text-[12px] text-text outline-none placeholder:text-text-muted focus:border-main focus:ring-2 focus:ring-main/10"
                />
              </TextField.Control>
            </TextField.Root>

            <Button.Root className="mt-0 flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-main px-3 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-main-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main">
              <Button.Icon>
                <Plus className="size-3.5" />
              </Button.Icon>
              <Button.Label className="hidden sm:inline">Nova turma</Button.Label>
              <Button.Label className="sm:hidden">Nova</Button.Label>
            </Button.Root>
          </div>

          <ul className="min-h-0 space-y-2 overflow-y-auto px-4 pb-4 sm:px-5 sm:pb-5">
            {visibleCourses.map(
              ({ name, teacher, count, lastActivity, icon: Icon, color }) => (
                <li
                  key={name}
                  className="flex min-h-[76px] items-center gap-3 rounded-[10px] border border-border-default bg-white px-3 py-3 transition-colors hover:border-border-hover sm:px-4"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-[9px] shadow-sm ${color}`}
                  >
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-[12px] font-semibold text-text">
                        {name}
                      </span>
                      <span className="rounded-full bg-main-light px-2 py-0.5 text-[9px] font-medium text-main">
                        Classroom
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-text-secondary">
                      {teacher}
                    </span>
                    <span className="mt-1.5 block truncate text-[10px] text-text-muted">
                      {count} <span className="px-1">·</span> {lastActivity}
                    </span>
                  </span>

                  <Button.Root
                    aria-label={`Mais opções para ${name}`}
                    className="mt-0 grid size-8 shrink-0 place-items-center rounded-full text-icon transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-main"
                  >
                    <Button.Icon>
                      <EllipsisVertical aria-hidden="true" className="size-4" />
                    </Button.Icon>
                  </Button.Root>
                </li>
              ),
            )}
            {visibleCourses.length === 0 && (
              <li className="rounded-[10px] border border-dashed border-border-default px-4 py-8 text-center text-[12px] text-text-secondary">
                Nenhuma turma encontrada.
              </li>
            )}
          </ul>
        </section>
      </Dialog.Content>
    </Dialog.Root>
  );
}
