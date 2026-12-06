"use client";

import {
  createContext,
  useContext,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

interface ButtonContextValue {
  disabled: boolean;
  loading: boolean;
}

const ButtonContext = createContext<ButtonContextValue | null>(null);

function useButtonContext(componentName: string) {
  const context = useContext(ButtonContext);

  if (!context) {
    throw new Error(`${componentName} must be used inside <Button.Root>.`);
  }

  return context;
}

interface ButtonRootProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

const defaultStyle =
  "mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-main px-4 text-[13px] font-medium text-white shadow-[0_2px_5px_rgba(37,99,235,0.24)] transition-colors hover:bg-main-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main disabled:cursor-not-allowed disabled:opacity-60";

function ButtonRoot({
  children,
  className = defaultStyle,
  type = "button",
  disabled = false,
  loading = false,
  ...buttonProps
}: ButtonRootProps) {
  const contextValue = { disabled: disabled || loading, loading };

  return (
    <ButtonContext.Provider value={contextValue}>
      <button
        {...buttonProps}
        type={type}
        disabled={contextValue.disabled}
        aria-busy={loading || undefined}
        className={`cursor-pointer ${className}`}
      >
        {children}
      </button>
    </ButtonContext.Provider>
  );
}

interface ButtonPartProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

function ButtonIcon({ children, className = "", ...spanProps }: ButtonPartProps) {
  const { disabled, loading } = useButtonContext("<Button.Icon>");

  return (
    <span
      {...spanProps}
      aria-hidden="true"
      data-disabled={disabled || undefined}
      data-loading={loading || undefined}
      className={className}
    >
      {children}
    </span>
  );
}

function ButtonLabel({ children, className = "", ...spanProps }: ButtonPartProps) {
  const { loading } = useButtonContext("<Button.Label>");

  return (
    <span {...spanProps} data-loading={loading || undefined} className={className}>
      {children}
    </span>
  );
}

const Button = {
  Root: ButtonRoot,
  Icon: ButtonIcon,
  Label: ButtonLabel,
};

export default Button;
