"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type RefObject,
  type ReactNode,
} from "react";

interface DialogContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
  titleId: string;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(componentName: string) {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(`${componentName} must be used inside <Dialog.Root>.`);
  }

  return context;
}

interface DialogRootProps {
  children: ReactNode;
  defaultOpen?: boolean;
}

function DialogRoot({ children, defaultOpen = false }: DialogRootProps) {
  const [open, setOpen] = useState(defaultOpen);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <DialogContext.Provider value={{ open, setOpen, dialogRef, titleId }}>
      {children}
    </DialogContext.Provider>
  );
}

type DialogTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

function DialogTrigger({
  children,
  onClick,
  className = "",
  ...buttonProps
}: DialogTriggerProps) {
  const { setOpen } = useDialogContext("<Dialog.Trigger>");

  return (
    <button
      {...buttonProps}
      type="button"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(true);
      }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

interface DialogContentProps extends DialogHTMLAttributes<HTMLDialogElement> {
  children: ReactNode;
}

function DialogContent({
  children,
  className = "fixed inset-0 m-0 h-full max-h-full w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 backdrop:bg-slate-900/40",
  onClose,
  onCancel,
  onClick,
  ...dialogProps
}: DialogContentProps) {
  const { dialogRef, setOpen, titleId } = useDialogContext("<Dialog.Content>");

  return (
    <dialog
      {...dialogProps}
      ref={dialogRef}
      aria-labelledby={dialogProps["aria-labelledby"] ?? titleId}
      onClose={(event) => {
        onClose?.(event);
        setOpen(false);
      }}
      onCancel={(event) => {
        onCancel?.(event);
        setOpen(false);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.target === event.currentTarget) setOpen(false);
      }}
      className={className}
    >
      <div
        className="flex min-h-full items-center justify-center p-3 sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        {children}
      </div>
    </dialog>
  );
}

interface DialogTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

function DialogTitle({ children, ...headingProps }: DialogTitleProps) {
  const { titleId } = useDialogContext("<Dialog.Title>");

  return (
    <h2 {...headingProps} id={titleId}>
      {children}
    </h2>
  );
}

type DialogCloseProps = ButtonHTMLAttributes<HTMLButtonElement>;

function DialogClose({
  children,
  onClick,
  className = "",
  ...buttonProps
}: DialogCloseProps) {
  const { setOpen } = useDialogContext("<Dialog.Close>");

  return (
    <button
      {...buttonProps}
      type="button"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOpen(false);
      }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

const Dialog = {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Content: DialogContent,
  Title: DialogTitle,
  Close: DialogClose,
};

export default Dialog;
