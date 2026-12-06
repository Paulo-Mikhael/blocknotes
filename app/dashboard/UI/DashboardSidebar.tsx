import Link from "next/link";
import {
  CalendarDays,
  Cloud,
  FileSearch,
  GraduationCap,
  Home,
  PanelsTopLeft,
  UserRound,
} from "lucide-react";
import BlockNotesMark from "@/public/svg/BlockNotesMark";

const primaryNavigation = [
  { label: "Início", href: "/dashboard#inicio", icon: Home, active: true },
  { label: "Minhas turmas", href: "/dashboard#turmas", icon: PanelsTopLeft },
  { label: "Calendário", href: "/dashboard#agenda", icon: CalendarDays },
  { label: "Pesquisar", href: "/dashboard#atividades", icon: FileSearch },
];

const integrations = [
  { label: "Google Classroom", icon: GraduationCap, color: "text-emerald-600" },
  { label: "Google Calendar", icon: CalendarDays, color: "text-blue-600" },
  { label: "Google Drive", icon: Cloud, color: "text-green-600" },
];

export default function DashboardSidebar() {
  return (
    <aside className="z-10 flex w-full shrink-0 flex-col border-b border-border-default bg-sidebar md:fixed md:inset-y-0 md:left-0 md:w-[218px] md:border-r md:border-b-0">
      <Link
        href="/dashboard"
        className="flex h-[62px] shrink-0 items-center gap-2.5 px-5 text-[15px] font-bold tracking-[-0.03em] text-text"
      >
        <span className="grid size-7 place-items-center rounded-[8px] bg-main text-white shadow-sm">
          <BlockNotesMark />
        </span>
        <span>BlockNotes</span>
      </Link>

      <nav aria-label="Navegação principal" className="px-3 pb-3 md:pt-3">
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {primaryNavigation.map(({ label, href, icon: Icon, active }) => (
            <li key={label} className="shrink-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-[8px] px-3 py-2 text-[12px] transition-colors ${
                  active
                    ? "bg-nav-active text-nav-active-text"
                    : "text-nav-text hover:bg-nav-hover"
                }`}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div id="integracoes" className="hidden px-3 pt-3 md:block">
        <p className="px-3 pb-2 text-[11px] font-medium text-text-muted">
          Integrações
        </p>
        <ul className="space-y-1">
          {integrations.map(({ label, icon: Icon, color }) => (
            <li key={label}>
              <Link
                href="/dashboard#integracoes"
                className="flex items-center gap-3 rounded-[8px] px-3 py-2 text-[12px] text-nav-text transition-colors hover:bg-nav-hover"
              >
                <Icon aria-hidden="true" className={`size-4 shrink-0 ${color}`} />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto hidden items-center gap-3 border-t border-border-default px-4 py-4 md:flex">
        <span className="grid size-9 place-items-center rounded-full bg-main text-[11px] font-semibold text-white">
          PV
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[11px] font-semibold text-text">
            Paulo Victor
          </span>
          <span className="block truncate text-[10px] text-text-muted">
            paulo@exemplo.com
          </span>
        </span>
        <UserRound aria-hidden="true" className="ml-auto size-4 text-icon" />
      </div>
    </aside>
  );
}
