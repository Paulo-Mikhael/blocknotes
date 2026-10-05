import type { HTMLAttributes } from "react";

function CalloutBlock({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-control border-l-2 border-warning bg-[#fff8e4] px-4 py-3 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CalloutAuthor(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`mt-1 text-[10px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

export default CalloutBlock;
