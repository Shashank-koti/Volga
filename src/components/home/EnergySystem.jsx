import { pageWidth, sectionSpacing, eyebrow, outlineButton } from '../../styles/volga';
import { useEffect, useRef, useState } from 'react';
import { BatteryCharging, Factory, Pause, Play, RadioTower, Sun, Wind } from 'lucide-react';

const energyStages = [
  { name: 'Conventional Energy', icon: Factory, x: 347, y: 437, detail: 'Conventional generation supplies electricity to the grid alongside renewables.' },
  { name: 'Wind Energy', icon: Wind, x: 717, y: 274, detail: 'Wind turbines turn moving air into electricity, adding another source of renewable generation.' },
  { name: 'Solar Energy', icon: Sun, x: 1080, y: 578, detail: 'Solar panels generate electricity on rooftops and at utility-scale plants.' },
  { name: 'Transmission and Distribution', icon: RadioTower, x: 1444, y: 349, detail: 'The grid carries electricity from generators and storage systems to the places that need it.' },
  { name: 'BESS', icon: BatteryCharging, x: 1829, y: 490, detail: 'Battery energy storage systems store electricity and release it when demand rises or generation drops.' },
];

export default function EnergySystem() {
  const section = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [inView, setInView] = useState(false);
  const animating = playing && inView;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(section.current);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPlaying(!motion.matches);
    motion.addEventListener('change', syncMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!animating) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % energyStages.length), 3200);
    return () => window.clearInterval(timer);
  }, [animating]);

  function selectStage(index) {
    setActive(index);
    setPlaying(false);
  }

  return (
    <section ref={section} className={`${pageWidth} ${sectionSpacing} pt-[clamp(36px,4.6vw,66px)] [border-top:1px_solid_var(--brand-line)]`} aria-labelledby="energy-title">
      <div className={`
        flex items-end justify-between gap-[18px] mb-[25px] [&_h2]:[text-wrap:initial] [&_p:not(.brand-kicker)]:mt-3
        compact:items-start compact:flex-col compact:gap-[13px]
      `}>
        <div>
          <p className={eyebrow}>Smart Energy Solutions</p>
          <h2 id="energy-title">Energy Takes Many Forms.<span>We Bring Them Together.</span></h2>
        </div>
      </div>
      <div className="[border:1px_solid_var(--brand-line)] rounded-lg overflow-hidden shadow-[0_5px_22px_#2c131309]">
        <div className={`
          relative isolate [&_img]:block [&_img]:w-full [&_img]:h-auto
          [&[data-running='true']_.energy-pulse.selected]:animate-diagram-pulse
          [&[data-running='true']_.energy-current]:animate-diagram-flow
          [&[data-running='true']_.energy-current-lower]:[animation-delay:-.85s]
          [&[data-running='true'][data-stage='0']_.stage-conventional]:animate-diagram-accent
          [&[data-running='true'][data-stage='1']_.stage-wind]:animate-diagram-accent
          [&[data-running='true'][data-stage='2']_.stage-solar]:animate-diagram-accent
          [&[data-running='true'][data-stage='4']_.stage-storage]:animate-diagram-accent
          [&[data-stage='2']_.solar-illumination]:opacity-[.32]
          [&[data-running='true'][data-stage='2']_.solar-illumination]:animate-solar-illumination compact:mx-[-6%]
        `} data-running={animating} data-stage={active}>
          <img src="/images/energy-system.png" width="2170" height="725" loading="lazy" alt="" />
          <svg className="absolute [inset:0] w-full h-full pointer-events-none overflow-visible" viewBox="0 0 2170 725" aria-hidden="true">
            <path className="energy-current fill-none stroke-[#d40916] [stroke-width:5] [stroke-linecap:round] [stroke-dasharray:4_96] opacity-[0]" d="M721 284 C830 451 1150 458 1444 350" pathLength="100" />
            <path className={`
              energy-current energy-current-lower fill-none stroke-[#d40916] [stroke-width:3]
              [stroke-linecap:round] [stroke-dasharray:4_96] opacity-0
            `} d="M347 659 H1829" pathLength="100" />
            <g className="stage-conventional fill-none stroke-[#9c9998] [stroke-width:5] [stroke-linecap:round] opacity-0">
              <path d="M453 465 C428 441 484 422 465 393 M489 475 C472 453 525 438 505 413" />
            </g>
            <g className="fill-none stroke-primary [stroke-width:5] [stroke-linecap:round] opacity-[0] stage-wind">
              <path d="M560 232 Q604 211 650 234 M548 257 Q600 237 636 251" />
            </g>
            <g className="solar-illumination opacity-[0] mix-blend-screen">
              <path fill="#f5b654" d="M936 555 H1225 L1282 637 H882 Z" />
              <path fill="#fff4d6" d="M1000 555 H1025 L980 637 H950 Z" />
            </g>
            <g className="fill-none stroke-primary [stroke-width:5] [stroke-linecap:round] opacity-[0] stage-solar">
              <path d="M918 579 H1244 M898 608 H1263" />
            </g>
            <g className="stage-storage fill-[#ff2837] stroke-none opacity-0">
              <path d="M1787 518 L1759 566 L1779 562 L1763 600 L1804 545 L1780 551 Z" />
            </g>
            {energyStages.map(({ name, x, y }, index) => (
              <circle key={name} className={`
                energy-pulse fill-white stroke-[#c0020f] [stroke-width:6] opacity-[0] [transform-box:fill-box] origin-center
                [&.selected]:opacity-[1] ${active === index ? 'selected' : ''}
              `} cx={x} cy={y} r="19" />
            ))}
          </svg>
        </div>
        <div className={`
          grid grid-cols-5 [border-block:1px_solid_var(--brand-line)] [&_button]:flex [&_button]:items-center
          [&_button]:gap-2.5 [&_button]:min-h-[56px] [&_button]:[padding:8px_clamp(8px,1.25vw,17px)]
          [&_button]:[border-top:2px_solid_transparent] [&_button]:bg-white [&_button]:text-copy
          [&_button]:text-[length:.875rem] [&_button]:leading-[1.25] [&_button]:font-[750] [&_button]:text-left
          [&_button]:[transition:background_.2s,color_.2s,border-color_.2s]
          [&_button+button]:[border-left:1px_solid_var(--brand-line)] [&_button:hover]:text-primary-deep
          [&_button:hover]:bg-[#fcf0f1] [&_button[aria-pressed='true']]:text-primary-deep
          [&_button[aria-pressed='true']]:bg-[#fcf0f1]
          [&_button[aria-pressed='true']]:[border-top-color:var(--brand-red)] [&_button_svg]:flex-none
          [&_button:focus-visible]:[outline-offset:-4px] compact:flex compact:flex-wrap compact:gap-[5px]
          compact:[padding:7px] compact:[&_button]:[flex:1_1_120px] compact:[&_button]:min-h-[43px]
          compact:[&_button]:[border:1px_solid_var(--brand-line)] compact:[&_button]:rounded
          compact:[&_button]:text-[length:.81rem] compact:[&_button]:gap-1.5 compact:[&_button+button]:[flex:1_1_120px]
          compact:[&_button+button]:min-h-[43px] compact:[&_button+button]:[border:1px_solid_var(--brand-line)]
          compact:[&_button+button]:rounded compact:[&_button+button]:text-[length:.81rem]
          compact:[&_button+button]:gap-1.5 compact:[&_button_svg]:w-4 compact:[&_button_svg]:h-4
        `} role="group" aria-label="Explore the energy system">
          {energyStages.map(({ name, icon: Icon }, index) => (
            <button key={name} type="button" onClick={() => selectStage(index)} aria-pressed={active === index}>
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <div className={`
          grid grid-cols-[minmax(170px,.35fr)_1fr] items-baseline gap-[8px_20px] [padding:14px_19px] min-h-[64px]
          [&_strong]:text-heading compact:grid-cols-1 compact:min-h-[108px] compact:[padding:13px_14px]
        `} aria-live={playing ? 'off' : 'polite'}>
          <strong>{energyStages[active].name}</strong>
          <p>{energyStages[active].detail}</p>
        </div>
      </div>
    </section>
  );
}
