"use client";

import { Bell, Search } from "lucide-react";
import Button from "@/components/Button";

export default function DashboardHeader() {
  return (
    <header id="inicio" className="border-b border-divider pb-5">
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-[420px]">
          <Search
            aria-hidden="true"
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            aria-label="Pesquisar notas, materiais, atividades..."
            placeholder="Pesquisar notas, materiais, atividades..."
            className="h-10 w-full rounded-[9px] border border-border-default bg-white pl-9 pr-3 text-[12px] text-text outline-none placeholder:text-text-muted focus:border-main focus:ring-2 focus:ring-main/10"
          />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button.Root
            type="button"
            aria-label="Notificações"
            className="grid size-9 cursor-pointer place-items-center rounded-full text-icon transition-colors hover:bg-hover"
          >
            <Button.Icon>
              <Bell className="size-[17px]" />
            </Button.Icon>
          </Button.Root>
          <Button.Root
            type="button"
            aria-label="Perfil de Paulo Victor"
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-main-light text-main transition-colors hover:bg-main-active"
          >
            <Button.Label className="text-[10px] font-semibold">
              PV
            </Button.Label>
          </Button.Root>
        </div>
      </div>

      <div className="mt-5">
        <h1 className="text-[22px] leading-tight font-bold tracking-[-0.04em] text-text">
          Olá, Paulo!
        </h1>
        <p className="mt-1 text-[12px] text-text-secondary">
          Continue de onde parou ou acesse suas turmas.
        </p>
      </div>
    </header>
  );
}
