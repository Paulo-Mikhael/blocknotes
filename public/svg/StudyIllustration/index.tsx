export default function StudyIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 330 260"
      fill="none"
      className="h-auto w-full max-w-[350px]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="back-page"
          x1="63"
          y1="52"
          x2="183"
          y2="199"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#F4F7FF" />
        </linearGradient>
        <linearGradient
          id="front-page"
          x1="94"
          y1="31"
          x2="199"
          y2="171"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#D4DEFF" />
          <stop offset="1" stopColor="#B9C9FF" />
        </linearGradient>
        <filter
          id="page-shadow"
          x="73"
          y="22"
          width="151"
          height="172"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <ellipse
        cx="154"
        cy="216"
        rx="112"
        ry="15"
        fill="#DAE2FA"
        fillOpacity=".35"
      />

      {/* Loose sheets and spiral notebook behind the note */}
      <path
        d="m57 60 101-15c8-1 15 4 16 12l14 116c1 8-4 15-12 16l-99 15c-8 1-15-4-16-12L47 76c-1-8 4-15 10-16Z"
        fill="url(#back-page)"
      />
      <path
        d="m72 77 23-4M75 92l44-7M77 108l45-7M79 124l46-7"
        stroke="#86A1F8"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="m54 60 13-2 17 140-13 2L54 60Z" fill="#F9FAFF" />
      <path
        d="m62 65 14 119"
        stroke="#758FF0"
        strokeWidth="2"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />
      <g fill="#5877E8">
        <circle cx="59" cy="70" r="2.1" />
        <circle cx="61" cy="80" r="2.1" />
        <circle cx="62" cy="90" r="2.1" />
        <circle cx="63" cy="100" r="2.1" />
        <circle cx="65" cy="110" r="2.1" />
        <circle cx="66" cy="120" r="2.1" />
        <circle cx="67" cy="130" r="2.1" />
        <circle cx="68" cy="140" r="2.1" />
        <circle cx="70" cy="150" r="2.1" />
        <circle cx="71" cy="160" r="2.1" />
        <circle cx="72" cy="170" r="2.1" />
        <circle cx="73" cy="180" r="2.1" />
      </g>
      <path
        d="m55 59 11-2 17 140-11 2L55 59Z"
        stroke="#748CF0"
        strokeWidth="1.5"
      />

      {/* Soft shadow and the blue note card */}
      <rect
        x="80"
        y="25"
        width="125"
        height="157"
        rx="12"
        fill="#A9BCFF"
        fillOpacity=".5"
        filter="url(#page-shadow)"
      />
      <rect
        x="91"
        y="30"
        width="105"
        height="134"
        rx="10"
        fill="url(#front-page)"
      />
      <path
        d="M114 67h57M114 86h57M114 105h55M114 124h31"
        stroke="#91A8F5"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* Google badge */}
      <circle cx="256" cy="41" r="32" fill="#fff" fillOpacity=".82" />
      <path
        d="M273.5 41.4c0-1.3-.1-2.5-.4-3.7h-17.2v7.1h9.9a8.5 8.5 0 0 1-3.7 5.6v4.5h6c3.5-3.3 5.4-8 5.4-13.5Z"
        fill="#4285F4"
      />
      <path
        d="M256 59c5 0 9.2-1.7 12.2-4.4l-6-4.6c-1.6 1.1-3.7 1.8-6.2 1.8-4.8 0-8.9-3.3-10.3-7.6h-6.2v4.7A18.2 18.2 0 0 0 256 59Z"
        fill="#34A853"
      />
      <path
        d="M245.7 44.2a10.9 10.9 0 0 1 0-6.9v-4.7h-6.2a18.2 18.2 0 0 0 0 16.3l6.2-4.7Z"
        fill="#FBBC05"
      />
      <path
        d="M256 30.4c2.7 0 5.2.9 7.1 2.8l5.4-5.4A17.2 17.2 0 0 0 256 23a18.2 18.2 0 0 0-16.5 9.6l6.2 4.7c1.4-4.3 5.5-7.6 10.3-7.6Z"
        fill="#EA4335"
      />

      {/* Cloud badge */}
      <circle cx="281" cy="151" r="34" fill="#fff" fillOpacity=".86" />
      <path
        d="M261 158.5a8.6 8.6 0 0 1 8.6-8.6c.7-7.8 7.1-13.9 15.1-13.9 6.7 0 12.4 4.4 14.3 10.5a9.9 9.9 0 0 1-.9 19.7h-27.6a8.5 8.5 0 0 1-9.5-7.7Z"
        fill="#7192F5"
      />
      <path
        d="M270 156c2.4-1.6 5.7-1.1 7.4 1.2l4.5 5.6 12.3-14.3a6 6 0 0 1 8.7-.4l.5.5a9.9 9.9 0 0 1-9.3 7.5h-22.8c-.5 0-.9 0-1.3-.1Z"
        fill="#4C75EA"
        fillOpacity=".45"
      />

      {/* Floating paper confetti */}
      <path d="m117 218 10-9 10 9-10 10-10-10Z" fill="#C5D2FF" />
      <path
        d="m46 180 7-7 7 7-7 7-7-7ZM218 132l7-7 7 7-7 7-7-7Z"
        fill="#D7E0FF"
      />
      <circle cx="220" cy="174" r="3" fill="#D2DCFF" />
      <circle cx="230" cy="82" r="2.5" fill="#E0E7FF" />

      {/* Pencil */}
      <g transform="rotate(-23 67 151)">
        <rect x="61" y="103" width="8" height="99" rx="4" fill="#30236F" />
        <rect
          x="62.5"
          y="111"
          width="2.5"
          height="79"
          rx="1.2"
          fill="#6557BD"
        />
        <path d="M61 105a4 4 0 0 1 8 0v7h-8v-7Z" fill="#F0B9AE" />
        <path d="m61 198 4 11 4-11H61Z" fill="#E0BE94" />
        <path d="m63.2 205.5 1.8 3.7 1.8-3.7h-3.6Z" fill="#35304B" />
      </g>
    </svg>
  );
}
