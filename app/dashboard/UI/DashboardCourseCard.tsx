import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
} from "react";
import Link from "next/link";
import {
  DashboardIcon,
  type DashboardIconName,
} from "./DashboardIcon";

type CourseTone = "blue" | "purple" | "teal" | "green";

const iconTones: Record<CourseTone, string> = {
  blue: "bg-[#e8f0ff] text-[#2164e8]",
  purple: "bg-[#f0e8ff] text-[#8b4ee8]",
  teal: "bg-[#e2f8f8] text-[#0b9fa5]",
  green: "bg-[#e4f7eb] text-[#25a45b]",
};

function CourseCardRoot({
  children,
  className = "",
  href = "#course",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={href}
      className={`block rounded-card border border-border bg-surface p-3 transition hover:-translate-y-0.5 hover:shadow-card sm:p-3.5 ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

function CourseCardIcon({
  name,
  tone = "blue",
}: {
  name: DashboardIconName;
  tone?: CourseTone;
}) {
  return (
    <span
      className={`mb-2.5 flex size-9 items-center justify-center rounded-[10px] ${iconTones[tone]}`}
    >
      <DashboardIcon name={name} size={19} />
    </span>
  );
}

function CourseCardTitle(props: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      {...props}
      className={`truncate text-[12px] font-semibold ${props.className ?? ""}`}
    />
  );
}

function CourseCardMeta(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`mt-1.5 text-[10px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

const DashboardCourseCard = Object.assign(CourseCardRoot, {
  Icon: CourseCardIcon,
  Title: CourseCardTitle,
  Meta: CourseCardMeta,
});

export default DashboardCourseCard;
