function DiagramBlock({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-3 sm:grid-cols-[1fr_1fr_1.05fr] ${className}`}>
      <div className="rounded-control border border-border bg-surface p-3 shadow-[0_2px_7px_rgba(30,55,100,0.04)]">
        <h2 className="mb-2 border-b border-border pb-1.5 text-[11px] font-semibold text-foreground">
          Cliente
        </h2>
        <p className="space-y-1 text-[10px] leading-[1.6] text-foreground-muted">
          id_cliente
          <br />
          nome
          <br />
          email
        </p>
      </div>
      <div className="relative rounded-control border border-border bg-surface p-3 shadow-[0_2px_7px_rgba(30,55,100,0.04)]">
        <span
          aria-hidden="true"
          className="absolute -left-3 top-1/2 hidden w-3 border-t border-primary/50 sm:block"
        />
        <span
          aria-hidden="true"
          className="absolute -right-3 top-1/2 hidden w-3 border-t border-primary/50 sm:block"
        />
        <h2 className="mb-2 border-b border-border pb-1.5 text-[11px] font-semibold text-foreground">
          Pedido
        </h2>
        <p className="text-[10px] leading-[1.6] text-foreground-muted">
          id_pedido
          <br />
          id_cliente
          <br />
          data
        </p>
      </div>
      <div className="flex min-h-[112px] items-center justify-center overflow-hidden rounded-control bg-[#101a42] p-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 180 100"
          className="h-full max-h-[112px] w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="db-cylinder"
              x1="79"
              y1="20"
              x2="111"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#55C8FF" />
              <stop offset="1" stopColor="#3862F4" />
            </linearGradient>
            <linearGradient
              id="db-floor"
              x1="43"
              y1="63"
              x2="140"
              y2="105"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#483CC8" stopOpacity=".15" />
              <stop offset="1" stopColor="#31A9FF" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <path d="m16 75 68-38 81 41-66 21-83-24Z" fill="url(#db-floor)" />
          <path
            d="m33 69 53-30 63 33-53 29-63-32Z"
            stroke="#6684FF"
            strokeOpacity=".4"
          />
          <path
            d="m48 62 38-21 47 25-39 21-46-25Z"
            stroke="#6684FF"
            strokeOpacity=".28"
          />
          <path
            d="M75 31v31c0 7 9 12 20 12s20-5 20-12V31"
            fill="url(#db-cylinder)"
          />
          <path
            d="M75 31v31c0 7 9 12 20 12s20-5 20-12V31"
            stroke="#74D8FF"
            strokeWidth="1.5"
          />
          <ellipse cx="95" cy="31" rx="20" ry="9" fill="#5ACBFF" />
          <ellipse cx="95" cy="31" rx="20" ry="9" fill="#4A72FF" />
          <path
            d="M75 42c0 5 9 9 20 9s20-4 20-9M75 53c0 5 9 9 20 9s20-4 20-9"
            stroke="#91E4FF"
            strokeOpacity=".8"
          />
          <circle cx="95" cy="31" r="2" fill="#B8F2FF" />
        </svg>
      </div>
    </div>
  );
}

export default DiagramBlock;
