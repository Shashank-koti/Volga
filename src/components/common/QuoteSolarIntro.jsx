const powerCable = 'M384 246H416C444 246 438 282 464 282H506V259';

export default function QuoteSolarIntro({ onComplete }) {
  return (
    <div
      className="grid min-h-56 place-items-center px-2 motion-safe:animate-quote-intro"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'quote-intro') onComplete();
      }}
      aria-hidden="true"
    >
      <svg className="w-full" viewBox="0 0 640 340" fill="none">
        <defs>
          <radialGradient id="quote-halo">
            <stop stopColor="#ffd583" stopOpacity=".84" />
            <stop offset=".5" stopColor="#ffa368" stopOpacity=".34" />
            <stop offset="1" stopColor="#fb775c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="quote-sun" x1="0" y1="0" x2=".38" y2="1">
            <stop stopColor="#fff9dc" />
            <stop offset=".44" stopColor="#ffc674" />
            <stop offset="1" stopColor="#c51d22" />
          </linearGradient>
          <linearGradient id="quote-panel" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#50383c" />
            <stop offset="1" stopColor="#231c21" />
          </linearGradient>
          <linearGradient id="quote-sunbeam" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fff1c4" stopOpacity=".76" />
            <stop offset="1" stopColor="#ffb471" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="quote-panel-light">
            <stop stopColor="#fd9e62" stopOpacity="0" />
            <stop offset=".54" stopColor="#fff1c6" stopOpacity=".94" />
            <stop offset="1" stopColor="#ff8057" stopOpacity="0" />
          </linearGradient>
          <pattern id="quote-panel-cells" width="24" height="25" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V25" stroke="#f1c4b1" strokeOpacity=".5" strokeWidth="2" />
          </pattern>
          <clipPath id="quote-panel-bounds">
            <path d="M0 0h282v100H0z" />
          </clipPath>
        </defs>

        <g className="motion-safe:animate-quote-sunrise">
          <circle cx="270" cy="117" r="122" fill="url(#quote-halo)" />
          <circle cx="270" cy="117" r="69" stroke="#fff3d8" strokeOpacity=".76" strokeDasharray="1 7" strokeLinecap="round" />
          <circle cx="270" cy="117" r="54" stroke="#fff2ce" strokeOpacity=".6" />
          <path d="M192 119a78 78 0 0 1 78-80m78 78a78 78 0 0 1-78 78" stroke="#b04b39" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M270 70v-10m47 57h10m-57 47v10m-47-57h-10m90-33 7-7m-7 73 7 7m-73-7-7 7m7-73-7-7" stroke="#ffe0a3" strokeWidth="2" strokeLinecap="round" />
          <circle cx="270" cy="117" r="36" fill="url(#quote-sun)" stroke="#fff6da" strokeWidth="1.5" />
          <path d="M243 120c0-13 8-23 20-27" stroke="#fffef2" strokeOpacity=".95" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d="m245 144-86 99h46l57-92m21-1 18 98h37l-42-106" fill="url(#quote-sunbeam)" className="motion-safe:animate-quote-sunbeams" />
        <ellipse cx="326" cy="292" rx="246" ry="15" fill="#582329" fillOpacity=".12" />

        <path d={powerCable} pathLength="1" stroke="#573639" strokeWidth="7" strokeLinecap="round" />
        <path d={powerCable} pathLength="1" stroke="#ffdd96" strokeWidth="3" strokeDasharray="1" strokeLinecap="round" className="motion-safe:animate-quote-energy-path" />
        <path d="M139 271v17m91-17v17m93-17v17" stroke="#35232a" strokeWidth="5" strokeLinecap="round" />
        <g transform="matrix(1 0 -.54 .74 159 199)">
          <path d="M0 9h282v100H0z" fill="#20191e" />
          <rect width="282" height="100" fill="url(#quote-panel)" />
          <rect width="282" height="100" fill="url(#quote-panel-cells)" />
          <g clipPath="url(#quote-panel-bounds)">
            <path d="M0 0h98v100H0z" fill="url(#quote-panel-light)" className="motion-safe:animate-quote-panel-charge" />
          </g>
          <path d="M0 0h282v100H0zM94 0v100M188 0v100" stroke="#eec7b8" strokeWidth="3" strokeLinejoin="round" />
        </g>

        <g strokeLinejoin="round">
          <path d="M481 196l14-11h69l-12 11z" fill="#f6d6c9" stroke="#72494b" strokeWidth="2" />
          <path d="M552 196l12-11v64l-12 12z" fill="#8e5a5b" stroke="#72494b" strokeWidth="2" />
          <rect x="481" y="196" width="71" height="65" rx="3" fill="#f9e7e0" stroke="#72494b" strokeWidth="2" />
          <path d="M499 218h25v22h-25zm25 6h4v10h-4" stroke="#72494b" strokeWidth="2" />
          <rect x="502" y="221" width="19" height="16" rx="1" fill="#ffae59" className="origin-left [transform-box:fill-box] motion-safe:animate-quote-charge-fill" />
          <path d="M541 208v16m-4-16v16m0 14h4" stroke="#a16e6d" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-quote-charge-flare">
          <path d="M565 173v14m-7-7h14m6 14v8m-4-4h8" stroke="#ffe7b0" strokeWidth="2" strokeLinecap="round" />
          <path d="m563 175 4 10m-7-7 10 4" stroke="#d7644f" strokeOpacity=".7" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
