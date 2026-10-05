import type { HTMLAttributes } from "react";

function DateBlock(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`flex items-center gap-2 text-[11px] font-medium text-foreground-muted ${props.className ?? ""}`}
    >
      <svg
        aria-hidden="true"
        className="size-4 text-primary"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
      </svg>
      {props.children}
    </p>
  );
}

export default DateBlock;
