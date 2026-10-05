"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";

export type DiagramAsset =
  | { id: string; type: "table"; name: string; fields: string[] }
  | {
      id: string;
      type: "image";
      name: string;
      src?: string;
      visual?: "database";
    };

type NewDiagramImage = { name: string; src: string };

type ManagerContextValue = {
  onClose: () => void;
  onAddTable: () => void;
  onAddImage: (image: NewDiagramImage) => void;
  onRemove: (id: string) => void;
  openImagePicker: () => void;
};

const ManagerContext = createContext<ManagerContextValue | null>(null);

function useManager() {
  const context = useContext(ManagerContext);
  if (!context) {
    throw new Error("DiagramManager components must be used inside its root.");
  }
  return context;
}

type ManagerRootProps = {
  open: boolean;
  onClose: () => void;
  onAddTable: () => void;
  onAddImage: (image: NewDiagramImage) => void;
  onRemove: (id: string) => void;
  children: ReactNode;
};

function ManagerRoot({
  open,
  onClose,
  onAddTable,
  onAddImage,
  onRemove,
  children,
}: ManagerRootProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function openImagePicker() {
    inputRef.current?.click();
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onAddImage({ name: file.name, src: reader.result });
      }
    };
    reader.readAsDataURL(file);
    event.currentTarget.value = "";
  }

  const context = {
    onClose,
    onAddTable,
    onAddImage,
    onRemove,
    openImagePicker,
  };

  return (
    <ManagerContext.Provider value={context}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213b]/30 p-4 backdrop-blur-[2px]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {children}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          aria-label="Selecionar imagem"
          onChange={handleImageChange}
        />
      </div>
    </ManagerContext.Provider>
  );
}

function ManagerPanel(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagram-manager-title"
      className={`w-full max-w-[540px] overflow-hidden rounded-panel border border-border bg-surface shadow-panel ${props.className ?? ""}`}
    />
  );
}

function ManagerHeader(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex items-center justify-between border-b border-border px-5 py-4 ${props.className ?? ""}`}
    />
  );
}

function ManagerTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      id="diagram-manager-title"
      {...props}
      className={`text-sm font-semibold text-foreground ${props.className ?? ""}`}
    />
  );
}

function ManagerClose(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useManager();
  return (
    <button
      type="button"
      aria-label="Fechar gerenciador"
      {...props}
      onClick={onClose}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-control text-lg text-foreground-subtle transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      ×
    </button>
  );
}

function ManagerDescription(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`px-5 pt-4 text-xs leading-5 text-foreground-muted ${props.className ?? ""}`}
    />
  );
}

function ManagerActions(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex flex-wrap gap-2 px-5 py-4 ${props.className ?? ""}`}
    />
  );
}

function AddTableButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onAddTable } = useManager();
  return (
    <button
      type="button"
      {...props}
      onClick={onAddTable}
      className={`flex h-9 cursor-pointer items-center gap-2 rounded-control bg-primary px-3 text-xs font-medium text-primary-contrast shadow-primary transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      <span aria-hidden="true" className="text-base leading-none">＋</span>
      Adicionar tabela
    </button>
  );
}

function AddImageButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openImagePicker } = useManager();
  return (
    <button
      type="button"
      {...props}
      onClick={openImagePicker}
      className={`flex h-9 cursor-pointer items-center gap-2 rounded-control border border-border-strong bg-surface px-3 text-xs font-medium text-foreground transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      <span aria-hidden="true">▧</span>
      Adicionar imagem
    </button>
  );
}

function ManagerAssetList(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`max-h-[min(48vh,360px)] space-y-2 overflow-y-auto border-t border-border bg-surface-muted/50 p-4 ${props.className ?? ""}`}
    />
  );
}

function ManagerEmpty(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`rounded-control border border-dashed border-border-strong px-4 py-8 text-center text-xs text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function ManagerAsset({ asset }: { asset: DiagramAsset }) {
  const { onRemove } = useManager();
  const isImage = asset.type === "image";

  return (
    <div className="flex items-center gap-3 rounded-control border border-border bg-surface p-2.5">
      {isImage && asset.src ? (
        <Image
          src={asset.src}
          alt=""
          width={64}
          height={48}
          unoptimized
          className="size-12 shrink-0 rounded-control border border-border object-cover"
        />
      ) : (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-primary-soft text-primary">
          {isImage ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3.5" y="4" width="17" height="16" rx="2" />
              <circle cx="9" cy="9" r="1.5" />
              <path d="m5 17 5-5 3 3 2-2 4 4" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <path d="M4 9h16M10 9v11M10 14h10" />
            </svg>
          )}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-foreground">
          {asset.name}
        </span>
        <span className="mt-0.5 block text-[10px] text-foreground-subtle">
          {isImage ? "Imagem" : "Tabela"}
        </span>
      </span>
      <button
        type="button"
        aria-label={`Remover ${asset.name}`}
        onClick={() => onRemove(asset.id)}
        className="flex h-8 cursor-pointer items-center rounded-control px-2 text-[11px] font-medium text-error transition hover:bg-error/10 focus-visible:outline-2 focus-visible:outline-error"
      >
        Remover
      </button>
    </div>
  );
}

const DiagramManagerModal = Object.assign(ManagerRoot, {
  Panel: ManagerPanel,
  Header: ManagerHeader,
  Title: ManagerTitle,
  Close: ManagerClose,
  Description: ManagerDescription,
  Actions: ManagerActions,
  AddTable: AddTableButton,
  AddImage: AddImageButton,
  AssetList: ManagerAssetList,
  Empty: ManagerEmpty,
  Asset: ManagerAsset,
});

export default DiagramManagerModal;
