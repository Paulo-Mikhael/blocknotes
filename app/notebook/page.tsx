"use client";

import Link from "next/link";
import { DashboardIcon } from "../dashboard/UI/DashboardIcon";
import NotebookDocument from "./UI/NotebookDocument";
import NotebookSidebar from "./UI/NotebookSidebar";

export default function NotebookPage() {
  return (
    <main className="flex min-h-screen bg-background text-foreground">
      <NotebookSidebar />

      <div className="min-w-0 flex-1">
        <header className="flex min-h-[58px] flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-control bg-primary-soft text-primary">
              <DashboardIcon name="database" size={16} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-[12px] font-semibold">
                Banco de Dados
              </h1>
              <p className="text-[9px] text-foreground-subtle">
                Notas <span className="px-1">·</span> 30 de setembro de 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-8 items-center rounded-full border border-border bg-surface px-1 text-[10px] text-foreground-muted">
              <button
                aria-label="Nota anterior"
                className="size-6 rounded-full hover:bg-surface-muted"
              >
                ‹
              </button>
              <span className="min-w-10 text-center font-medium">12 / 48</span>
              <button
                aria-label="Próxima nota"
                className="size-6 rounded-full hover:bg-surface-muted"
              >
                ›
              </button>
            </div>
            <button className="hidden h-8 items-center gap-1.5 rounded-full border border-border px-2.5 text-[10px] text-foreground-muted sm:flex">
              30 de set. 2026 <span aria-hidden="true">⌄</span>
            </button>
            <button
              aria-label="Mais opções"
              className="flex size-8 items-center justify-center rounded-full border border-border text-foreground-muted hover:bg-surface-muted"
            >
              ···
            </button>
          </div>
        </header>

        <div className="flex min-h-[calc(100vh-58px)] bg-background-soft">
          <section className="min-w-0 flex-1 overflow-auto px-3 py-4 sm:px-6 sm:py-6 lg:px-10">
            <NotebookDocument>
              <NotebookDocument.Date>
                30 de setembro de 2026
              </NotebookDocument.Date>
              <NotebookDocument.Title>
                Introdução ao modelo relacional
              </NotebookDocument.Title>
              <NotebookDocument.Paragraph>
                O modelo relacional é a base para a maioria dos sistemas de
                banco de dados atuais. Ele organiza os dados em tabelas, onde
                cada tabela representa uma entidade do mundo real.
              </NotebookDocument.Paragraph>

              <NotebookDocument.Callout>
                <p className="text-[11px] font-medium text-foreground">
                  Um requisito deve ser verificável.
                </p>
                <NotebookDocument.Callout.Author>
                  — Professor
                </NotebookDocument.Callout.Author>
              </NotebookDocument.Callout>

              <NotebookDocument.Diagram />
              <NotebookDocument.AddBlock />
            </NotebookDocument>
          </section>

          <aside className="hidden w-11 shrink-0 flex-col items-center gap-1 border-l border-border bg-surface py-3 sm:flex">
            {["search", "file", "grid", "calendar", "classes"].map(
              (icon, index) => (
                <Link
                  key={icon}
                  href="#"
                  aria-label={`Ferramenta ${index + 1}`}
                  className="flex size-8 items-center justify-center rounded-control text-foreground-subtle transition hover:bg-primary-soft hover:text-primary"
                >
                  <DashboardIcon
                    name={
                      icon as
                        | "search"
                        | "file"
                        | "grid"
                        | "calendar"
                        | "classes"
                    }
                    size={15}
                  />
                </Link>
              ),
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
