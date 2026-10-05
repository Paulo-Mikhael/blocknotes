import Link from "next/link";
import { DashboardIcon } from "../../dashboard/UI/DashboardIcon";

const notesNavigation = [
  { label: "Notas", icon: "file" as const, active: true },
  { label: "Atividades", icon: "calendar" as const },
  { label: "Classroom", icon: "classes" as const },
  { label: "Configurações", icon: "grid" as const },
];

export default function NotebookSidebar() {
  return (
    <aside className="flex w-[58px] shrink-0 flex-col border-r border-border bg-surface px-1.5 py-4 sm:w-[190px] sm:px-3 xl:w-[220px] xl:px-4">
      <Link
        href="/dashboard"
        className="mb-7 flex items-center justify-center gap-2 px-1 text-[14px] font-bold tracking-[-0.03em] sm:justify-start sm:px-2"
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-[9px] bg-primary text-xs text-primary-contrast">
          ✎
        </span>
        <span className="hidden sm:inline">BlockNotes</span>
      </Link>

      <Link
        href="/dashboard/notebooks"
        className="mb-5 flex h-8 items-center justify-center gap-2 rounded-control px-2 text-[11px] text-foreground-muted transition hover:bg-surface-muted sm:justify-start"
        aria-label="Minhas anotações"
      >
        <DashboardIcon name="classes" size={15} />
        <span className="hidden sm:inline">Minhas anotações</span>
      </Link>

      <Link
        href="/notebook"
        className="mb-2 flex h-9 items-center justify-center gap-2 rounded-control bg-primary-soft px-2 text-[11px] font-semibold text-primary sm:justify-start sm:px-2.5"
        aria-label="Banco de Dados"
      >
        <DashboardIcon name="database" size={15} />
        <span className="hidden truncate sm:inline">Banco de Dados</span>
      </Link>

      <nav aria-label="Navegação do caderno" className="space-y-1">
        {notesNavigation.map((item) => (
          <Link
            key={item.label}
            href="#"
            aria-current={item.active ? "page" : undefined}
            aria-label={item.label}
            className={`flex h-8 items-center justify-center gap-2 rounded-control px-2 text-[11px] transition sm:justify-start ${
              item.active
                ? "bg-background-soft font-medium text-primary"
                : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
            }`}
          >
            <DashboardIcon name={item.icon} size={14} />
            <span className="hidden sm:inline">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
