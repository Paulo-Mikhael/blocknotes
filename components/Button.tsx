import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

const defaultStyle =
  "mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-main px-4 text-[13px] font-medium text-white shadow-[0_2px_5px_rgba(37,99,235,0.24)] transition-colors hover:bg-main-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main";

export default function Button({
  children,
  className = defaultStyle,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`cursor-pointer ${className}`} {...props}>
      {children}
    </button>
  );
}
