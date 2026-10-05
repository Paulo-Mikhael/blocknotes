"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type BlockPickerContextValue = { onClose: () => void };
const BlockPickerContext = createContext<BlockPickerContextValue | null>(null);

function useBlockPicker() {
  const context = useContext(BlockPickerContext);
  if (!context) {
    throw new Error(
      "BlockPickerModal components must be used inside its root.",
    );
  }
  return context;
}

type BlockPickerRootProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

function BlockPickerRoot({ open, onClose, children }: BlockPickerRootProps) {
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

  return (
    <BlockPickerContext.Provider value={{ onClose }}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213b]/25 p-4 backdrop-blur-[2px]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {children}
      </div>
    </BlockPickerContext.Provider>
  );
}

function BlockPickerPanel(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="dialog"
      aria-modal="true"
      aria-labelledby="block-picker-title"
      className={`w-full max-w-[460px] rounded-control border border-border bg-surface p-3 shadow-panel sm:p-4 ${props.className ?? ""}`}
    />
  );
}

function BlockPickerHeader(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`mb-3 flex items-center justify-between px-1 ${props.className ?? ""}`}
    />
  );
}

function BlockPickerTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      id="block-picker-title"
      {...props}
      className={`text-[14px] font-semibold tracking-[-0.02em] text-foreground ${props.className ?? ""}`}
    />
  );
}

function BlockPickerClose(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useBlockPicker();
  return (
    <button
      type="button"
      aria-label="Fechar"
      {...props}
      onClick={onClose}
      className={`flex size-7 cursor-pointer items-center justify-center rounded-control text-[19px] leading-none text-foreground-subtle transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      ×
    </button>
  );
}

function BlockPickerList(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`max-h-[min(72vh,540px)] space-y-0.5 overflow-y-auto rounded-control border border-border p-1.5 ${props.className ?? ""}`}
    />
  );
}

const iconGlyphs: Record<string, string> = {
  text: "A",
  image: "▧",
  activity: "▣",
  date: "▦",
  file: "♧",
  event: "▣",
  checklist: "☑",
  code: "‹/›",
  link: "↗",
  table: "▦",
};

const iconColors: Record<string, string> = {
  text: "bg-[#edf1ff] text-[#4775f5]",
  image: "bg-[#f3e5ff] text-[#a24ce7]",
  activity: "bg-[#f0f1f4] text-[#4e5869]",
  date: "bg-[#ddf8f0] text-[#13aa83]",
  file: "bg-[#f0e5ff] text-[#9957e8]",
  event: "bg-[#fff0df] text-[#ff8a2a]",
  checklist: "bg-[#dff9f5] text-[#16ae9d]",
  code: "bg-[#e6efff] text-[#4378ef]",
  link: "bg-[#e5edff] text-[#416de7]",
  table: "bg-[#e8edfa] text-[#405b9a]",
};

type BlockPickerOptionProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: keyof typeof iconGlyphs;
  label: string;
  description: string;
};

function BlockPickerOption({
  icon,
  label,
  description,
  className = "",
  onClick,
  ...props
}: BlockPickerOptionProps) {
  const { onClose } = useBlockPicker();

  return (
    <button
      type="button"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onClose();
      }}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-control px-2.5 py-2 text-left transition hover:bg-background-soft focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <span
        aria-hidden="true"
        className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-[15px] font-semibold ${iconColors[icon]}`}
      >
        {iconGlyphs[icon]}
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-medium leading-4 text-foreground">
          {label}
        </span>
        <span className="block text-[9px] leading-4 text-foreground-subtle">
          {description}
        </span>
      </span>
    </button>
  );
}

const BlockPickerModal = Object.assign(BlockPickerRoot, {
  Panel: BlockPickerPanel,
  Header: BlockPickerHeader,
  Title: BlockPickerTitle,
  Close: BlockPickerClose,
  List: BlockPickerList,
  Option: BlockPickerOption,
});

export default BlockPickerModal;
