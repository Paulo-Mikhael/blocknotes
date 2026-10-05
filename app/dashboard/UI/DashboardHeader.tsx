import Link from "next/link";
import { DashboardIcon } from "./DashboardIcon";

export default function DashboardHeader() {
  return (
    <header className="flex h-[68px] items-center justify-between gap-4 border-b border-border bg-surface px-5 sm:px-7 xl:px-9">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-sm font-bold md:hidden"
      >
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs text-primary-contrast">
          ✎
        </span>
        StudyNote
      </Link>
      <label className="ml-auto flex h-9 w-full max-w-[360px] items-center gap-2 rounded-control border border-border bg-surface px-3 text-foreground-subtle focus-within:border-primary">
        <DashboardIcon name="search" size={16} />
        <input
          aria-label="Pesquisar notas, turmas e atividades"
          placeholder="Pesquisar notas, turmas, atividades..."
          className="min-w-0 flex-1 bg-transparent text-[11px] text-foreground outline-none placeholder:text-foreground-subtle"
        />
      </label>
      <button
        aria-label="Notificações"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-foreground-muted hover:bg-surface-muted"
      >
        <DashboardIcon name="bell" size={17} />
      </button>
      <button
        aria-label="Perfil"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"
      >
        <span className="text-xs font-semibold">PV</span>
      </button>
    </header>
  );
}
