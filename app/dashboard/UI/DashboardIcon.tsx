export type DashboardIconName =
  | "home"
  | "classes"
  | "calendar"
  | "search"
  | "bell"
  | "grid"
  | "database"
  | "code"
  | "web"
  | "chart"
  | "file"
  | "plus";

export function DashboardIcon({
  name,
  size = 18,
}: {
  name: DashboardIconName;
  size?: number;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...common}
    >
      {name === "home" && <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9.5 20v-6h5v6" /></>}
      {name === "classes" && <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>}
      {name === "calendar" && <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" /><path d="M8 13h2M14 13h2M8 17h2" /></>}
      {name === "search" && <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.5 4.5" /></>}
      {name === "bell" && <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" /></>}
      {name === "grid" && <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" /></>}
      {name === "database" && <><ellipse cx="12" cy="5" rx="7.5" ry="3" /><path d="M4.5 5v14c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" /></>}
      {name === "code" && <><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" /></>}
      {name === "web" && <><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M3.5 8h17M7 6h.1M10 6h.1M8 12h8M8 16h5" /></>}
      {name === "chart" && <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 15v-3M12 15V8M16 15v-5" /></>}
      {name === "file" && <><path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V5a1.5 1.5 0 0 1 1.5-1.5Z" /><path d="M14 3.5V9h5M8.5 13h7M8.5 16.5h7" /></>}
      {name === "plus" && <><path d="M12 5v14M5 12h14" /></>}
    </svg>
  );
}

export function IntegrationMark({
  kind,
}: {
  kind: "classroom" | "calendar" | "drive";
}) {
  if (kind === "drive") {
    return <span className="flex size-5 items-center justify-center text-[17px] text-[#34a853]">▲</span>;
  }

  return (
    <span
      className={`flex size-5 items-center justify-center rounded-[5px] text-[11px] font-bold text-white ${kind === "calendar" ? "bg-[#4285f4]" : "bg-[#34a853]"}`}
    >
      {kind === "calendar" ? "31" : "▤"}
    </span>
  );
}
