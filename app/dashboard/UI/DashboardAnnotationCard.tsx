import type { HTMLAttributes } from "react";
import {
  DashboardIcon,
  type DashboardIconName,
} from "./DashboardIcon";

type AnnotationTone = "blue" | "purple" | "teal" | "green";

const iconTones: Record<AnnotationTone, string> = {
  blue: "bg-[#e8f0ff] text-[#2164e8]",
  purple: "bg-[#f0e8ff] text-[#8b4ee8]",
  teal: "bg-[#e2f8f8] text-[#0b9fa5]",
  green: "bg-[#e4f7eb] text-[#25a45b]",
};

function AnnotationCardRoot({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={`flex min-h-[78px] items-center gap-3 rounded-card border border-border bg-surface px-3 py-2.5 transition hover:shadow-card sm:px-4 ${className}`}
      {...props}
    >
      {children}
    </article>
  );
}

function AnnotationCardIcon({
  name,
  tone = "blue",
}: {
  name: DashboardIconName;
  tone?: AnnotationTone;
}) {
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] ${iconTones[tone]}`}
    >
      <DashboardIcon name={name} size={19} />
    </span>
  );
}

function AnnotationCardContent(props: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`min-w-0 flex-1 ${props.className ?? ""}`} />;
}

function AnnotationCardHeading(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`flex min-w-0 items-center gap-1.5 ${props.className ?? ""}`}
    />
  );
}

function AnnotationCardTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      {...props}
      className={`truncate text-[11px] font-semibold ${props.className ?? ""}`}
    />
  );
}

function AnnotationCardSource(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`shrink-0 rounded-full bg-primary-soft px-1.5 py-0.5 text-[8px] font-medium leading-none text-primary ${props.className ?? ""}`}
    />
  );
}

function AnnotationCardOwner(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`mt-0.5 truncate text-[10px] text-foreground-muted ${props.className ?? ""}`}
    />
  );
}

function AnnotationCardMeta(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`mt-1 text-[9px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function AnnotationCardMenu({
  label = "Mais opções",
  ...props
}: HTMLAttributes<HTMLButtonElement> & { label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-7 shrink-0 items-center justify-center rounded-full text-foreground-subtle transition hover:bg-surface-muted hover:text-foreground"
      {...props}
    >
      <span aria-hidden="true" className="text-lg leading-none">⋮</span>
    </button>
  );
}

const DashboardAnnotationCard = Object.assign(AnnotationCardRoot, {
  Icon: AnnotationCardIcon,
  Content: AnnotationCardContent,
  Heading: AnnotationCardHeading,
  Title: AnnotationCardTitle,
  Source: AnnotationCardSource,
  Owner: AnnotationCardOwner,
  Meta: AnnotationCardMeta,
  Menu: AnnotationCardMenu,
});

export default DashboardAnnotationCard;
