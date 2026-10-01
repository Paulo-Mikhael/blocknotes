import type { HTMLAttributes } from "react";

type ScheduleTone = "teal" | "amber" | "purple";

const markerTones: Record<ScheduleTone, string> = {
  teal: "bg-[#438277]",
  amber: "bg-[#e7b82e]",
  purple: "bg-[#7056d8]",
};

function ScheduleRowRoot({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex min-h-[47px] items-center gap-3 py-1.5 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

function ScheduleMarker({ tone = "teal" }: { tone?: ScheduleTone }) {
  return (
    <span
      aria-hidden="true"
      className={`my-0.5 w-[3px] self-stretch shrink-0 rounded-full ${markerTones[tone]}`}
    />
  );
}

function ScheduleDetails(props: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`min-w-0 flex-1 ${props.className ?? ""}`} />;
}

function ScheduleTitle(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`text-[11px] font-medium ${props.className ?? ""}`}
    />
  );
}

function ScheduleTime(props: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      {...props}
      className={`mt-1 text-[10px] text-foreground-subtle ${props.className ?? ""}`}
    />
  );
}

function ScheduleDate(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`shrink-0 text-[10px] text-foreground-muted ${props.className ?? ""}`}
    />
  );
}

const DashboardScheduleRow = Object.assign(ScheduleRowRoot, {
  Marker: ScheduleMarker,
  Details: ScheduleDetails,
  Title: ScheduleTitle,
  Time: ScheduleTime,
  Date: ScheduleDate,
});

export default DashboardScheduleRow;
