import type { ButtonHTMLAttributes } from "react";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "size"> & {
  variant?: "primary" | "secondary";
  size?: "small" | "default" | "large";
  fullWidth?: boolean;
};

const buttonVariants = {
  primary:
    "bg-primary text-primary-contrast shadow-primary hover:bg-primary-hover ",
  secondary:
    "border border-border-strong bg-surface text-foreground hover:bg-surface-muted",
};

const buttonSizes = {
  small: "h-9",
  default: "h-11",
  large: "h-[52px]",
};

export default function Button({
  variant = "primary",
  size = "default",
  fullWidth = true,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`flex cursor-pointer ${buttonSizes[size]} ${fullWidth ? "w-full" : "w-fit"} items-center justify-center rounded-control px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
}
