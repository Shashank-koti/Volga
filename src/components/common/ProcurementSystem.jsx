import { procurementData } from '../../data/services';

const solarCircuit = 'M170 216h39l24-14v-23';
const storageCircuit = 'M258 176h20l26 15h41v19';

export default function ProcurementSystem() {
  return (
    <aside className="min-w-0 bg-[#fbf2ef] px-5 pb-7 pt-5 sm:px-8 min-[900px]:pt-0">
      <svg aria-hidden="true" className="mx-auto block w-full max-w-[460px]" viewBox="0 0 420 295" fill="none">
        <defs>
          <linearGradient id="procurement-sun" x2="0" y2="1">
            <stop stopColor="#ffdc96" />
            <stop offset="1" stopColor="#cd342c" />
          </linearGradient>
          <radialGradient id="procurement-glow">
            <stop stopColor="#ffc078" stopOpacity=".58" />
            <stop offset="1" stopColor="#ffc078" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="procurement-modules" x2="1" y2="1">
            <stop stopColor="#59353c" />
            <stop offset="1" stopColor="#271e23" />
          </linearGradient>
          <pattern id="procurement-grid" width="14" height="15" patternUnits="userSpaceOnUse">
            <path d="M14 0H0v15" stroke="#ffcabd" strokeWidth="1" strokeOpacity=".46" />
          </pattern>
        </defs>

        <g stroke="#cba4a3" strokeOpacity=".5">
          <path d="m8 225 118-68h132l154 71-88 51H111z" fill="#f3deda" fillOpacity=".52" />
          <path d="m37 242 143-83m-108 101 156-91m-102 110 157-94m-106 94 153-72m-96 72 137-53M39 206l140 73M80 183l186 96m-143-119 216 111m-156-114 193 92" />
        </g>
        <circle cx="118" cy="101" r="77" fill="url(#procurement-glow)" />
        <circle cx="118" cy="101" r="53" stroke="#cf6153" strokeOpacity=".42" strokeDasharray="2 6" />
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-[spin_36s_linear_infinite]">
          <path d="M118 58v8m0 70v8m-43-43h8m70 0h8m-73-30 6 6m48 48 6 6m0-60-6 6m-48 48-6 6" stroke="#ba502e" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle cx="118" cy="101" r="28" fill="url(#procurement-sun)" stroke="#fff4dc" strokeWidth="2" />
        <path d="M99 101c0-8 5-15 12-18" stroke="#fff3d5" strokeWidth="2" strokeLinecap="round" />
        <path d="m109 132-48 61h34l26-60m7 1 8 58h33l-34-62" fill="#f5b269" fillOpacity=".25" />

        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={solarCircuit} stroke="#80494a" strokeWidth="6" />
          <path d={storageCircuit} stroke="#80494a" strokeWidth="6" />
          <path d={solarCircuit} stroke="#ffd48a" strokeWidth="2.5" strokeDasharray="15 85" pathLength="100" className="motion-safe:animate-diagram-flow" />
          <path d={storageCircuit} stroke="#ffd48a" strokeWidth="2.5" strokeDasharray="18 82" pathLength="100" className="motion-safe:animate-diagram-flow motion-safe:[animation-delay:.55s]" />
          <path d="M48 224v21m52-21v21m58-21v21" stroke="#563539" strokeWidth="3" />
        </g>

        <g transform="matrix(.93 0 -.53 .72 68 177)" strokeLinejoin="round">
          <path d="M0 6h151v83H0z" fill="#3f2e33" />
          <rect width="151" height="82" fill="url(#procurement-modules)" />
          <rect width="151" height="82" fill="url(#procurement-grid)" />
          <path d="M0 0h151v82H0zm50 0v82m51-82v82" stroke="#e9aea5" strokeWidth="2" />
        </g>

        <g stroke="#77464a" strokeWidth="1.7" strokeLinejoin="round">
          <path d="m211 137 10-8h43l-10 8z" fill="#fff5ef" />
          <path d="m254 137 10-8v45l-10 8z" fill="#c69692" />
          <rect x="211" y="137" width="43" height="45" rx="4" fill="#f6ded7" />
          <path d="M220 156c3-8 9-8 13 0s9 8 13 0" stroke="#aa2630" strokeWidth="2" strokeLinecap="round" />
          <path d="M221 171h9m4 0h4" strokeLinecap="round" />
          <path d="m300 137 17-14h67l-17 14z" fill="#fff2eb" />
          <path d="m367 137 17-14v80l-17 14z" fill="#ad7778" />
          <rect x="300" y="137" width="67" height="80" rx="3" fill="#f5d8cd" />
          <path d="M344 142v70m9-62h7m-7 5h7m-7 6h7m-7 39h7m-7 5h7" strokeLinecap="round" />
          <path d="M309 165h24v19h-24zm24 6h4v7h-4" />
        </g>
        <rect x="312" y="168" width="18" height="13" rx="1" fill="#c92727" className="motion-safe:animate-pulse-subtle" />
        <path d="m320 169-3 6h4l-2 5 7-7h-4l2-4z" fill="#ffede1" />
      </svg>
      <div className="rounded-xl border border-[#e9d5d0] bg-white/65 px-4 py-4">
        <h2 className="text-sm font-extrabold">Equipment we source</h2>
        <ul className="mt-2.5 grid gap-x-2 gap-y-2 text-xs font-semibold text-copy min-[410px]:grid-cols-2">
          {procurementData.categories.map((category) => (
            <li key={category} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary/70" />
              {category}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
