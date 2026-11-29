import { useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { BatteryCharging, IndianRupee, Pause, Play, Sun, Sunrise } from 'lucide-react';
import { heroStepDuration } from '../../styles/volga';

const steps = [
  {
    id: 'capture',
    label: 'Capture',
    icon: Sunrise,
    title: 'Capture the morning sun',
    description: 'Solar panels collect sunlight across rooftops and ground-mounted arrays.',
    image: '/images/hero-sunrise-4k.jpg',
    trace: 'M430 116 L395 142 H330 L296 168 H420 L445 186 H545',
    nodes: [[430, 116], [330, 142], [296, 168], [420, 168], [545, 186]],
  },
  {
    id: 'generate',
    label: 'Generate',
    icon: Sun,
    title: 'Generate power on site',
    description: 'Rooftop solar through CAPEX and OPEX models.',
    image: '/images/hero-rooftop-4k.jpg',
    trace: 'M48 79 H132 L184 129 H270 L310 95 H401 L427 72 H570',
    nodes: [[48, 79], [184, 129], [310, 95], [427, 72], [570, 72]],
  },
  {
    id: 'store',
    label: 'Store',
    icon: BatteryCharging,
    title: 'Make energy available when it’s needed',
    description: 'Battery energy storage for utilities and industry.',
    image: '/images/bess-storage-system.jpg',
    trace: 'M48 142 H121 L151 119 H321 L350 90 H435 L462 67 H570',
    nodes: [[48, 142], [151, 119], [321, 119], [435, 90], [570, 67]],
  },
  {
    id: 'sell',
    label: 'Sell',
    icon: IndianRupee,
    title: 'Earn from surplus power',
    description: 'Eligible projects can earn revenue by selling excess electricity to the grid.',
    image: '/images/hero-ecosystem-twilight-4k.jpg',
    trace: 'M452 177 H378 L352 151 H288 L250 111 H172 L145 83 H69',
    nodes: [[452, 177], [352, 151], [288, 151], [172, 111], [69, 83]],
  },
];

export default function HeroSystem() {
  const panel = useRef(null);
  const inView = useInView(panel, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [playOverride, setPlayOverride] = useState(null);
  const autoplay = playOverride ?? !reducedMotion;
  const running = autoplay && inView;
  const step = steps[active];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setReducedMotion(query.matches);
      setPlayOverride(null);
    };
    query.addEventListener('change', syncPreference);
    return () => query.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % steps.length), heroStepDuration);
    return () => window.clearTimeout(timer);
  }, [active, running]);

  function selectStep(index) {
    setActive(index);
    setPlayOverride(false);
  }

  return (
    <div className={`
      min-w-0 [container-type:inline-size] [border:1px_solid_var(--brand-line)] rounded-[10px] overflow-hidden
      bg-white shadow-[0_12px_34px_#321b1b14]
      motion-safe:[&[data-running='true']_.hero-scene[data-active='true']_img]:[animation-play-state:running]
      motion-safe:[&[data-running='true']_.hero-circuit-current]:animate-hero-current
      motion-safe:[&[data-running='true']_.hero-export-ring]:animate-hero-export-signal
      motion-safe:[&[data-running='true']_.hero-step-picker_button[aria-pressed='true']::after]:animate-hero-progress
    `} ref={panel} data-running={running}>
      <div className={`
        relative isolate overflow-hidden aspect-[1.76] bg-[#292724] after:content-[''] after:absolute after:[inset:0]
        after:z-[1] after:[background:linear-gradient(180deg,#18151214,#18151212_28%,#1613143b_51%,#141111f0_100%)]
        after:pointer-events-none
      `}>
        {steps.map(({ id, image }, index) => (
          <div key={id} className={`
            hero-scene absolute [inset:0] opacity-[0] [transition:opacity_.55s_ease] [&[data-active='true']]:opacity-[1]
            [&_img]:block [&_img]:w-full [&_img]:h-full [&_img]:object-cover
            motion-safe:[&[data-active='true']_img]:animate-hero-drift
          `} data-active={active === index} aria-hidden="true">
            <img src={image} alt="" width="1376" height="768" decoding="async" fetchPriority={index === 0 ? 'high' : undefined} />
          </div>
        ))}
        <svg key={step.id} className={`
          absolute [inset:4%_0_auto] w-full h-auto max-h-[71%] z-[2] overflow-visible
          [filter:drop-shadow(0_1px_3px_#3d190d)] pointer-events-none [&_path]:fill-none [&_path]:[stroke-linecap:round]
          [&_path]:[stroke-linejoin:round] [&_path]:[vector-effect:non-scaling-stroke] [&_circle]:fill-[#fff6de]
          [&_circle]:stroke-[#a74c22] [&_circle]:[stroke-width:1.3] [&_.hero-export-ring]:fill-none
          [&_.hero-export-ring]:stroke-[#ffd47a] [&_.hero-export-ring]:[transform-box:fill-box]
          [&_.hero-export-ring]:origin-center
        `} viewBox="0 0 620 200" aria-hidden="true">
          <path className="stroke-[#ffedc3] [stroke-width:1.4] opacity-[.78]" d={step.trace} />
          <path className="hero-circuit-current opacity-[0] stroke-[#ffd47a] [stroke-width:3] [stroke-dasharray:8_92]" d={step.trace} pathLength="100" />
          {step.nodes.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" />)}
          {step.id === 'sell' && <circle className="hero-export-ring" cx={step.nodes.at(-1)[0]} cy={step.nodes.at(-1)[1]} r="9" />}
        </svg>
        <div id="hero-stage-caption" className="absolute [inset:auto_clamp(13px,3vw,23px)_clamp(12px,3vw,21px)] z-[3] text-white" aria-live={autoplay ? 'off' : 'polite'} aria-atomic="true">
          <div className={`
            [&_strong]:block [&_strong]:text-[length:clamp(1rem,1.7vw,1.35rem)] [&_strong]:font-extrabold
            [&_strong]:leading-[1.2] [&_strong]:tracking-[-.02em] [&_p]:mt-1
            [&_p]:text-[length:clamp(.82rem,1.1vw,.93rem)] [&_p]:leading-[1.4] [&_p]:text-[#fff5f2]
            motion-safe:animate-hero-caption-in
          `} key={step.id}>
            <strong>{step.title}</strong>
            <p>{step.description}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_48px] [&_button:focus-visible]:[outline-offset:-4px] [&_button:focus-visible]:z-[1]">
        <div className={`
          hero-step-picker grid grid-cols-4 [&_button]:relative [&_button]:flex [&_button]:justify-center
          [&_button]:items-center [&_button]:min-h-[46px] [&_button]:gap-[7px] [&_button]:text-copy
          [&_button]:text-[length:.875rem] [&_button]:font-[750]
          [&_button+button]:[border-left:1px_solid_var(--brand-line)] [&_button:hover]:text-primary-deep
          [&_button:hover]:bg-surface [&_button[aria-pressed='true']]:text-primary-deep
          [&_button[aria-pressed='true']]:bg-[#fff2ef] [&_button[aria-pressed='true']::after]:content-['']
          [&_button[aria-pressed='true']::after]:absolute [&_button[aria-pressed='true']::after]:[inset:auto_0_0]
          [&_button[aria-pressed='true']::after]:h-0.5 [&_button[aria-pressed='true']::after]:bg-primary
          [&_button[aria-pressed='true']::after]:origin-left [&_svg]:flex-none narrow-panel:[&_button]:flex-col
          narrow-panel:[&_button]:gap-[3px] narrow-panel:[&_button]:min-h-[50px]
          narrow-panel:[&_button]:text-[length:.825rem] narrow-panel:[&_svg]:w-3.5 narrow-panel:[&_svg]:h-3.5
        `} role="group" aria-label="Explore Volga’s energy services" onFocus={() => setPlayOverride(false)}>
          {steps.map(({ id, label, icon: Icon }, index) => (
            <button key={id} type="button" aria-pressed={active === index} aria-controls="hero-stage-caption" onClick={() => selectStep(index)}>
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <button type="button" className={`
          relative flex justify-center items-center min-h-[46px] gap-[7px] text-copy text-[length:.875rem] font-[750]
          [border-left:1px_solid_var(--brand-line)] hover:text-primary-deep hover:bg-surface [&_svg]:flex-none
        `} onClick={() => setPlayOverride(!autoplay)} aria-label={autoplay ? 'Pause energy animation' : 'Play energy animation'}>
          {autoplay ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
