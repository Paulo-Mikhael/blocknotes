"use client";

import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  Bell,
  Bookmark,
  BookOpenText,
  Link2,
  MessageSquareText,
  Share2,
} from "lucide-react";
import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import Button from "@/components/Button";

interface NotebookContextValue {
  page: number;
  pageCount: number;
  setPage: (page: number) => void;
  activeTool: string | null;
  setActiveTool: (tool: string | null) => void;
}

const NotebookContext = createContext<NotebookContextValue | null>(null);

function useNotebookContext(componentName: string) {
  const context = useContext(NotebookContext);

  if (!context) {
    throw new Error(`${componentName} must be used inside <Notebook.Root>.`);
  }

  return context;
}

interface NotebookRootProps {
  children: ReactNode;
  initialPage?: number;
  pageCount?: number;
}

function NotebookRoot({
  children,
  initialPage = 12,
  pageCount = 48,
}: NotebookRootProps) {
  const [page, setPage] = useState(initialPage);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  return (
    <NotebookContext.Provider
      value={{ page, pageCount, setPage, activeTool, setActiveTool }}
    >
      {children}
    </NotebookContext.Provider>
  );
}

function NotebookToolbar() {
  const { page, pageCount, setPage } = useNotebookContext("<Notebook.Toolbar>");

  return (
    <header className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-divider bg-white px-4 py-2.5 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-main-light text-main">
          <BookOpenText aria-hidden="true" className="size-[18px]" />
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-[13px] font-bold text-text">
            Banco de Dados
          </h1>
          <p className="mt-0.5 truncate text-[10px] text-text-muted">
            Notas · 30 de setembro de 2026
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label={`Página ${page} de ${pageCount}`}
          className="flex h-9 items-center rounded-full border border-border-default bg-white p-0.5"
        >
          <Button.Root
            type="button"
            aria-label="Página anterior"
            disabled={page <= 1}
            onClick={() => setPage(Math.max(1, page - 1))}
            className="grid size-7 place-items-center rounded-full text-icon transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-main disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Button.Icon>
              <ChevronLeft className="size-4" />
            </Button.Icon>
          </Button.Root>
          <span className="min-w-[55px] text-center text-[10px] font-semibold text-text-secondary">
            {page} <span className="px-0.5 text-text-muted">/</span> {pageCount}
          </span>
          <Button.Root
            type="button"
            aria-label="Próxima página"
            disabled={page >= pageCount}
            onClick={() => setPage(Math.min(pageCount, page + 1))}
            className="grid size-7 place-items-center rounded-full text-icon transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-main disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Button.Icon>
              <ChevronRight className="size-4" />
            </Button.Icon>
          </Button.Root>
        </div>

        <Button.Root
          type="button"
          className="hidden h-9 items-center gap-1.5 rounded-full border border-border-default bg-white px-3 text-[10px] font-medium text-text-secondary transition-colors hover:bg-background-secondary sm:flex"
        >
          <Button.Icon>
            <CalendarDays className="size-3.5" />
          </Button.Icon>
          <Button.Label>30 de set. 2026</Button.Label>
          <Button.Icon>
            <ChevronDown className="size-3" />
          </Button.Icon>
        </Button.Root>

        <Button.Root
          type="button"
          aria-label="Mais opções"
          className="grid size-9 place-items-center rounded-full border border-border-default bg-white text-icon transition-colors hover:bg-hover"
        >
          <Button.Icon>
            <Ellipsis className="size-4" />
          </Button.Icon>
        </Button.Root>
      </div>
    </header>
  );
}

type NotebookCanvasProps = HTMLAttributes<HTMLDivElement>;

function NotebookCanvas({
  className = "",
  ...canvasProps
}: NotebookCanvasProps) {
  const { page, activeTool } = useNotebookContext("<Notebook.Canvas>");

  return (
    <div
      {...canvasProps}
      data-active-tool={activeTool ?? undefined}
      className={`relative min-h-[420px] min-w-0 flex-1 md:bg-contain bg-cover overflow-hidden bg-white shadow-sm md:min-h-0 ${className}`}
      style={{
        backgroundImage: "url('/notebook-paper.png')",
        backgroundPosition: "left top",
        backgroundRepeat: "no-repeat",
        ...canvasProps.style,
      }}
    >
      <textarea
        aria-label={`Conteúdo da anotação, página ${page}`}
        className="absolute inset-0 size-full resize-none border-0 bg-transparent py-7 pr-7 pl-24 text-[14px] leading-7 text-text outline-none placeholder:text-text-muted focus:ring-0"
      />
    </div>
  );
}

interface NotebookActionRailProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

function NotebookActionRail({
  children,
  className = "flex shrink-0 items-center gap-2 pr-2 pl-2 border-l border-divider bg-white py-2",
  ...railProps
}: NotebookActionRailProps) {
  useNotebookContext("<Notebook.ActionRail>");

  return (
    <aside
      {...railProps}
      aria-label="Ferramentas da anotação"
      className={className}
    >
      {children}
    </aside>
  );
}

interface NotebookActionProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  value: string;
  label: string;
  children: ReactNode;
}

function NotebookAction({
  value,
  label,
  children,
  className = "grid size-9 place-items-center rounded-[8px] text-icon transition-colors hover:bg-hover focus-visible:outline-2 focus-visible:outline-main",
  onClick,
  ...buttonProps
}: NotebookActionProps) {
  const { activeTool, setActiveTool } = useNotebookContext("<Notebook.Action>");
  const isActive = activeTool === value;

  return (
    <Button.Root
      {...buttonProps}
      type="button"
      aria-label={label}
      aria-pressed={isActive}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        setActiveTool(isActive ? null : value);
      }}
      className={`${className}${isActive ? " bg-nav-active text-main" : ""}`}
    >
      <Button.Icon>{children}</Button.Icon>
    </Button.Root>
  );
}

const Notebook = {
  Root: NotebookRoot,
  Toolbar: NotebookToolbar,
  Canvas: NotebookCanvas,
  ActionRail: NotebookActionRail,
  Action: NotebookAction,
};

function NotebookWorkspace() {
  return (
    <Notebook.Root>
      <main className="flex min-h-[calc(100vh-112px)] min-w-0 flex-1 flex-col bg-background-secondary md:ml-[218px] md:min-h-screen">
        <Notebook.Toolbar />
        <div className="flex flex-col min-h-0 flex-1 gap-3 p-3 sm:gap-4 sm:p-4">
          <Notebook.ActionRail>
            <Notebook.Action value="reminders" label="Lembretes">
              <Bell className="size-4" />
            </Notebook.Action>
            <Notebook.Action value="comments" label="Comentários">
              <MessageSquareText className="size-4" />
            </Notebook.Action>
            <Notebook.Action value="bookmark" label="Favoritar anotação">
              <Bookmark className="size-4" />
            </Notebook.Action>
            <Notebook.Action value="links" label="Links relacionados">
              <Link2 className="size-4" />
            </Notebook.Action>
            <Notebook.Action value="share" label="Compartilhar anotação">
              <Share2 className="size-4" />
            </Notebook.Action>
          </Notebook.ActionRail>
          <Notebook.Canvas />
        </div>
      </main>
    </Notebook.Root>
  );
}

export default NotebookWorkspace;
