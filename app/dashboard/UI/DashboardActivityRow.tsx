import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
} from "react";
import Link from "next/link";
import {
  DashboardIcon,
  type DashboardIconName,
} from "./DashboardIcon";

type ActivityTone = "coral" | "amber" | "purple";

const iconTones: Record<ActivityTone, string> = {
  coral: "bg-[#fff0ec] text-[#f06442]",
  amber: "bg-[#fff7e5] text-[#e0a916]",
  purple: "bg-[#f4edff] text-[#9256e8]",
};

function ActivityRowRoot({
  children,
  className = "",
  href = "#activity",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={href}
      className={`flex min-h-[59px] items-center gap-3 border-t border-border px-3.5 py-2.5 transition first:border-t-0 hover:bg-surface-muted ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

function ActivityIcon({
  name,
  tone = "coral",
}: {
  name: DashboardIconName;
  tone?: ActivityTone;
}) {
  return (
    <span
      className={`flex size-8 shrink-0 items-center justify-center rounded-[9px] ${iconTones[tone]}`}
    >
      <DashboardIcon name={name} size={17} />
    </span>
  );
}

function ActivityDetails(props: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`min-w-0 flex-1 ${props.className ?? ""}`} />;
}

function ActivityTitle(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`block truncate text-[11px] font-medium ${props.className ?? ""}`}
    />
  );
}

function ActivityCourse(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`mt-1 block truncate text-[10px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function ActivityDate(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`shrink-0 text-[10px] text-foreground-muted ${props.className ?? ""}`}
    />
  );
}

const DashboardActivityRow = Object.assign(ActivityRowRoot, {
  Icon: ActivityIcon,
  Details: ActivityDetails,
  Title: ActivityTitle,
  Course: ActivityCourse,
  Date: ActivityDate,
});

export default DashboardActivityRow;
