import Link from "next/link";
import { DashboardIcon, IntegrationMark } from "./DashboardIcon";

const navigation = [
  { label: "Início", icon: "home" as const, active: true },
  {
    label: "Minhas anotações",
    icon: "classes" as const,
    href: "/dashboard/notebooks",
  },
  { label: "Calendário", icon: "calendar" as const },
];

export default function DashboardSidebar() {
  return (
    <aside className="hidden w-[190px] shrink-0 flex-col border-r border-border bg-surface-muted px-3 py-5 md:flex xl:w-[220px] xl:px-4">
      <Link
        href="/dashboard"
        className="mb-8 flex items-center gap-2.5 px-2 text-[15px] font-bold tracking-[-0.03em]"
      >
        <span className="flex size-7 items-center justify-center rounded-[9px] bg-primary text-xs text-primary-contrast">
          ✎
        </span>
        BlockNotes
      </Link>

      <nav aria-label="Navegação principal" className="space-y-1">
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href ?? "#"}
            className={`flex h-9 items-center gap-3 rounded-control px-2.5 text-[12px] transition ${
              item.active
                ? "bg-primary-soft font-semibold text-primary"
                : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
            }`}
          >
            <DashboardIcon name={item.icon} size={16} />
            {item.label}
          </Link>
        ))}
      </nav>

      <p className="mb-2 mt-7 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground-subtle">
        Integrações
      </p>
      <nav aria-label="Integrações" className="space-y-1">
        <Link
          href="#"
          className="flex h-8 items-center gap-2.5 rounded-control px-2.5 text-[11px] text-foreground-muted hover:bg-surface-muted"
        >
          <IntegrationMark kind="classroom" /> Google Classroom
        </Link>
        <Link
          href="#"
          className="flex h-8 items-center gap-2.5 rounded-control px-2.5 text-[11px] text-foreground-muted hover:bg-surface-muted"
        >
          <IntegrationMark kind="calendar" /> Google Calendar
        </Link>
        <Link
          href="#"
          className="flex h-8 items-center gap-2.5 rounded-control px-2.5 text-[11px] text-foreground-muted hover:bg-surface-muted"
        >
          <IntegrationMark kind="drive" /> Google Drive
        </Link>
      </nav>

      <div className="mt-auto flex items-center gap-2.5 border-t border-border pt-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-contrast">
          PM
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[11px] font-semibold">
            Paulo Miguel
          </span>
          <span className="mt-0.5 block truncate text-[9px] text-foreground-subtle">
            paulo@exemplo.com
          </span>
        </span>
      </div>
    </aside>
  );
}
