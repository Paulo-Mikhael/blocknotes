"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

type TableEditorContextValue = {
  name: string;
  fields: string[];
  onNameChange: (name: string) => void;
  onFieldChange: (index: number, value: string) => void;
  onAddField: () => void;
  onRemoveField: (index: number) => void;
  onClose: () => void;
  onSave: () => void;
};

const TableEditorContext = createContext<TableEditorContextValue | null>(null);

function useTableEditor() {
  const context = useContext(TableEditorContext);
  if (!context) {
    throw new Error("TableEditorModal components must be used inside its root.");
  }
  return context;
}

type TableEditorRootProps = TableEditorContextValue & {
  open: boolean;
  children: ReactNode;
};

function TableEditorRoot({ open, children, ...context }: TableEditorRootProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") context.onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, context.onClose]);

  if (!open) return null;

  return (
    <TableEditorContext.Provider value={context}>
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#14213b]/30 p-4 backdrop-blur-[2px]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) context.onClose();
        }}
      >
        {children}
      </div>
    </TableEditorContext.Provider>
  );
}

function TableEditorPanel(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="dialog"
      aria-modal="true"
      aria-labelledby="table-editor-title"
      className={`w-full max-w-[480px] overflow-hidden rounded-panel border border-border bg-surface shadow-panel ${props.className ?? ""}`}
    />
  );
}

function TableEditorHeader(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex items-center justify-between border-b border-border px-5 py-4 ${props.className ?? ""}`}
    />
  );
}

function TableEditorTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      id="table-editor-title"
      {...props}
      className={`text-sm font-semibold text-foreground ${props.className ?? ""}`}
    />
  );
}

function TableEditorClose(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useTableEditor();
  return (
    <button
      type="button"
      aria-label="Fechar editor de tabela"
      {...props}
      onClick={onClose}
      className={`flex size-8 cursor-pointer items-center justify-center rounded-control text-lg text-foreground-subtle transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      ×
    </button>
  );
}

function TableEditorName(props: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const { name, onNameChange } = useTableEditor();
  return (
    <label className="block px-5 pt-5">
      <span className="mb-1.5 block text-xs font-medium text-foreground">
        Nome da tabela
      </span>
      <input
        {...props}
        autoFocus
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        placeholder="Ex.: Cliente"
        className={`h-10 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground outline-none transition placeholder:text-foreground-subtle focus:border-primary focus:ring-2 focus:ring-primary/15 ${props.className ?? ""}`}
      />
    </label>
  );
}

function TableEditorFields(props: HTMLAttributes<HTMLDivElement>) {
  const { fields } = useTableEditor();
  return (
    <section
      {...props}
      aria-label="Campos da tabela"
      className={`px-5 pt-5 ${props.className ?? ""}`}
    >
      <h3 className="mb-2 text-xs font-medium text-foreground">Campos</h3>
      <div className="max-h-[min(36vh,280px)] space-y-2 overflow-y-auto">
        {fields.map((field, index) => (
          <TableEditorField key={index} index={index} value={field} />
        ))}
      </div>
      <TableEditorAddField />
    </section>
  );
}

function TableEditorField({
  index,
  value,
}: {
  index: number;
  value: string;
}) {
  const { onFieldChange, onRemoveField } = useTableEditor();
  return (
    <div className="flex items-center gap-2">
      <input
        value={value}
        onChange={(event) => onFieldChange(index, event.target.value)}
        aria-label={`Nome do campo ${index + 1}`}
        placeholder={`Campo ${index + 1}`}
        className="h-9 min-w-0 flex-1 rounded-control border border-border bg-surface px-3 text-xs text-foreground outline-none transition placeholder:text-foreground-subtle focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
      <button
        type="button"
        aria-label={`Remover campo ${index + 1}`}
        onClick={() => onRemoveField(index)}
        className="flex size-8 cursor-pointer items-center justify-center rounded-control text-base text-foreground-subtle transition hover:bg-error/10 hover:text-error focus-visible:outline-2 focus-visible:outline-error"
      >
        ×
      </button>
    </div>
  );
}

function TableEditorAddField(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onAddField } = useTableEditor();
  return (
    <button
      type="button"
      {...props}
      onClick={onAddField}
      className={`mt-3 flex h-8 cursor-pointer items-center gap-1.5 rounded-control px-2 text-xs font-medium text-primary transition hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      <span aria-hidden="true">＋</span>
      Adicionar campo
    </button>
  );
}

function TableEditorFooter(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`mt-5 flex justify-end gap-2 border-t border-border bg-surface-muted/50 px-5 py-3 ${props.className ?? ""}`}
    />
  );
}

function TableEditorCancel(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onClose } = useTableEditor();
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

function TableEditorSave(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { onSave } = useTableEditor();
  return (
    <button
      type="button"
      {...props}
      onClick={onSave}
      className={`h-9 cursor-pointer rounded-control bg-primary px-4 text-xs font-semibold text-primary-contrast shadow-primary transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${props.className ?? ""}`}
    >
      Salvar tabela
    </button>
  );
}

const TableEditorModal = Object.assign(TableEditorRoot, {
  Panel: TableEditorPanel,
  Header: TableEditorHeader,
  Title: TableEditorTitle,
  Close: TableEditorClose,
  Name: TableEditorName,
  Fields: TableEditorFields,
  Footer: TableEditorFooter,
  Cancel: TableEditorCancel,
  Save: TableEditorSave,
});

export default TableEditorModal;
