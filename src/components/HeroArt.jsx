export function HeroArt() {
  return (
    <div className="relative flex min-w-0 items-center justify-center">
      <svg className="block w-full max-w-[650px] drop-shadow-[0_16px_50px_#010f2840] max-[850px]:max-w-[460px]"
      viewBox="0 0 650 560"
     
      role="img"
      aria-label="A network of interconnected people, strategy, processes and intelligence converges around shared success"
    >
      <defs>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#398dff" stopOpacity=".24" />
          <stop offset="1" stopColor="#398dff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1E90FF" />
          <stop offset=".52" stopColor="#7B3FE4" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id="core" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1e4b83" />
          <stop offset="1" stopColor="#0b2d5b" />
        </linearGradient>
      </defs>
      <circle cx="325" cy="278" r="260" fill="url(#halo)" />
      <g fill="none" stroke="#a6ceff" opacity=".2">
        <circle cx="325" cy="278" r="243" strokeDasharray="3 9" />
        <circle cx="325" cy="278" r="210" />
        <circle cx="325" cy="278" r="174" />
        <ellipse
          cx="325"
          cy="278"
          rx="236"
          ry="92"
          transform="rotate(-30 325 278)"
        />
        <ellipse
          cx="325"
          cy="278"
          rx="236"
          ry="92"
          transform="rotate(30 325 278)"
        />
      </g>
      <g stroke="#91c6ff" opacity=".47" strokeWidth="1.5" fill="none">
        <path
          d="M325 278 167 125M325 278 483 125M325 278 167 429M325 278 483 429M325 278 325 56M325 278 325 504M325 278 73 278M325 278 577 278"
        />
        <path
          d="M167 125 325 56 483 125 577 278 483 429 325 504 167 429 73 278Z"
          strokeDasharray="3 7"
        />
      </g>
      <circle
        cx="325"
        cy="278"
        r="132"
        stroke="url(#ring)"
        strokeWidth="2"
        fill="none"
        opacity=".8"
        strokeDasharray="180 20 85 18"
      />
      <circle
        cx="325"
        cy="278"
        r="112"
        fill="url(#core)"
        stroke="#81b3ed"
        strokeOpacity=".6"
      />
      <circle
        cx="325"
        cy="278"
        r="103"
        stroke="#7eb2ff"
        opacity=".18"
        fill="none"
      />
      <g transform="translate(291 198) scale(1.06)">
        <circle cx="19" cy="12" r="6" fill="#1E90FF" />
        <path
          d="M6 36C7 22 15 18 24 23L39 36"
          stroke="#1E90FF"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M24 25L42 40"
          stroke="#7B3FE4"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="46" cy="51" r="6" fill="#D4AF37" />
        <path
          d="M57 29C56 42 48 47 39 41L28 32"
          stroke="#D4AF37"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M47 28h11v11"
          stroke="#D4AF37"
          strokeWidth="4"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </g>
      <text
        x="325"
        y="297"
        textAnchor="middle"
        fill="white"
        fontSize="24"
        fontWeight="700"
        fontFamily="Segoe UI,Arial"
      >
        Shared success
      </text>
      <text
        x="325"
        y="323"
        textAnchor="middle"
        fill="#c1d8f4"
        fontSize="11"
        letterSpacing="2.2"
        fontWeight="600"
        fontFamily="Segoe UI,Arial"
      >
        ONE CONNECTED SYSTEM
      </text>
      <g fontFamily="Segoe UI,Arial" textAnchor="middle">
        <g transform="translate(167 125)">
          <circle
            r="50"
            fill="#102f56"
            stroke="#54aaff"
            strokeWidth="1.5"
          />
          <circle r="42" fill="#1E90FF" fillOpacity=".08" />
          <g stroke="#8bc9ff" fill="none" strokeWidth="2.3">
            <circle cy="-9" r="8" />
            <path d="M-14 12c0-16 28-16 28 0" />
          </g>
          <text y="27" fill="#fff" fontSize="12" fontWeight="650">
            PEOPLE
          </text>
        </g>
        <g transform="translate(483 125)">
          <circle
            r="50"
            fill="#102f56"
            stroke="#c8aa69"
            strokeWidth="1.5"
          />
          <circle r="42" fill="#D4AF37" fillOpacity=".07" />
          <g stroke="#f1ce64" fill="none" strokeWidth="2">
            <circle cy="-5" r="15" />
            <circle cy="-5" r="8" />
            <circle cy="-5" r="2" />
          </g>
          <text y="27" fill="#fff" fontSize="12" fontWeight="650">
            STRATEGY
          </text>
        </g>
        <g transform="translate(167 429)">
          <circle
            r="50"
            fill="#102f56"
            stroke="#a886ff"
            strokeWidth="1.5"
          />
          <circle r="42" fill="#7B3FE4" fillOpacity=".13" />
          <g stroke="#b99bff" strokeWidth="2" fill="none">
            <rect x="-14" y="-18" width="11" height="11" rx="2" />
            <rect x="3" y="-18" width="11" height="11" rx="2" />
            <rect x="-5.5" y="0" width="11" height="11" rx="2" />
            <path d="M-8.5-7V-3h17v-4M0-3V0" />
          </g>
          <text y="27" fill="#fff" fontSize="12" fontWeight="650">
            PROCESSES
          </text>
        </g>
        <g transform="translate(483 429)">
          <circle
            r="50"
            fill="#102f56"
            stroke="#54aaff"
            strokeWidth="1.5"
          />
          <circle r="42" fill="#1E90FF" fillOpacity=".07" />
          <g stroke="#8bc9ff" fill="none" strokeWidth="2.2">
            <path d="M-15 9-5-3 3 3 15-13M7-13h8v8" />
            <path d="M-15 13h30" opacity=".5" />
          </g>
          <text y="27" fill="#fff" fontSize="12" fontWeight="650">
            INTELLIGENCE
          </text>
        </g>
      </g>
      <g fill="#D4AF37">
        <circle cx="325" cy="56" r="5" />
        <circle cx="325" cy="504" r="5" />
      </g>
      <g fill="#1E90FF">
        <circle cx="73" cy="278" r="6" />
        <circle cx="577" cy="278" r="6" />
      </g>
      <g fill="#a18aff">
        <circle cx="253" cy="88" r="3" />
        <circle cx="397" cy="467" r="3" />
      </g>
      <g fill="#9ccfff" opacity=".55">
        <circle cx="89" cy="161" r="2" />
        <circle cx="559" cy="184" r="2" />
        <circle cx="103" cy="395" r="2" />
        <circle cx="560" cy="390" r="2" />
      </g>
    </svg>
      <div className="absolute right-0 bottom-0 text-right text-[0.64rem] tracking-[0.14em] text-[#bdcfe7] uppercase max-[850px]:right-[6%] max-[850px]:bottom-[3%] max-[520px]:right-0 max-[520px]:text-[0.52rem]">
        Alignment by design / Impact by purpose
      </div>
    </div>
  )
}
