"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type RefObject,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

type EditorContextValue = {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
  format: (prefix: string, suffix?: string) => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
};

const EditorContext = createContext<EditorContextValue | null>(null);

function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("NotebookTextEditor components must be used inside its root.");
  }
  return context;
}

type EditorRootProps = {
  open: boolean;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
  children: ReactNode;
};

function EditorRoot({
  open,
  value,
  onChange,
  onClose,
  onSave,
  children,
}: EditorRootProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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

  function format(prefix: string, suffix = prefix) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || "texto";
    const nextValue =
      value.slice(0, start) + prefix + selected + suffix + value.slice(end);
    onChange(nextValue);

    requestAnimationFrame(() => {
      textarea.focus();
      const selectionStart = start + prefix.length;
      textarea.setSelectionRange(selectionStart, selectionStart + selected.length);
    });
  }

  const context = { value, onChange, onClose, onSave, format, textareaRef };

  return (
    <EditorContext.Provider value={context}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213b]/30 p-4 backdrop-blur-[2px]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {children}
      </div>
    </EditorContext.Provider>
  );
}

function EditorPanel(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-text-editor-title"
      className={`w-full max-w-[640px] overflow-hidden rounded-panel border border-border bg-surface shadow-panel ${props.className ?? ""}`}
    />
  );
}

function EditorHeader(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex items-center justify-between border-b border-border px-5 py-4 ${props.className ?? ""}`}
    />
  );
}

function EditorTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      id="notebook-text-editor-title"
      {...props}
      className={`text-sm font-semibold text-foreground ${props.className ?? ""}`}
    />
  );
}

function EditorClose(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useEditor();
  return (
    <button
      type="button"
      aria-label="Fechar editor"
      {...props}
      onClick={onClose}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-control text-lg text-foreground-subtle transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      ×
    </button>
  );
}

function EditorToolbar(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="toolbar"
      aria-label="Formatação de texto"
      className={`flex flex-wrap items-center gap-1 border-b border-border bg-surface-muted/70 px-4 py-2 ${props.className ?? ""}`}
    />
  );
}

type EditorActionProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  prefix: string;
  suffix?: string;
};

function EditorAction({
  label,
  prefix,
  suffix,
  children,
  className = "",
  ...props
}: EditorActionProps) {
  const { format } = useEditor();
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => format(prefix, suffix)}
      className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-control px-2 text-xs font-semibold text-foreground-muted transition hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      {children}
    </button>
  );
}

function EditorTextarea(
  props: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange">,
) {
  const { value, onChange, textareaRef } = useEditor();
  return (
    <textarea
      {...props}
      ref={textareaRef}
      autoFocus
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Texto da anotação"
      placeholder="Escreva sua anotação..."
      className={`min-h-[240px] w-full resize-y bg-surface px-5 py-4 text-[13px] leading-7 text-foreground outline-none placeholder:text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function EditorFooter(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex items-center justify-between border-t border-border bg-surface-muted/50 px-5 py-3 ${props.className ?? ""}`}
    />
  );
}

function EditorHint(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`text-[10px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function EditorCancel(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useEditor();
  return (
    <button
      type="button"
      {...props}
      onClick={onClose}
      className={`h-9 cursor-pointer rounded-control px-3 text-xs font-medium text-foreground-muted transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      Cancelar
    </button>
  );
}

function EditorSave({
  children = "Salvar alterações",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onSave } = useEditor();
  return (
    <button
      type="button"
      {...props}
      onClick={onSave}
      className={`h-9 cursor-pointer rounded-control bg-primary px-4 text-xs font-semibold text-primary-contrast shadow-primary transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

const NotebookTextEditor = Object.assign(EditorRoot, {
  Panel: EditorPanel,
  Header: EditorHeader,
  Title: EditorTitle,
  Close: EditorClose,
  Toolbar: EditorToolbar,
  Action: EditorAction,
  Textarea: EditorTextarea,
  Footer: EditorFooter,
  Hint: EditorHint,
  Cancel: EditorCancel,
  Save: EditorSave,
});

export default NotebookTextEditor;
