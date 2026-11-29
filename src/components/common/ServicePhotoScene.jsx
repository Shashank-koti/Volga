import { useId, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { RotateCcw } from 'lucide-react';

const placementDelays = ['[--scene-delay:0ms]', '[--scene-delay:460ms]', '[--scene-delay:920ms]'];
const conduitDelays = ['[--scene-delay:1450ms]', '[--scene-delay:1670ms]', '[--scene-delay:1890ms]', '[--scene-delay:2110ms]'];

const scenes = {
  asset: {
    image: '/images/solar-asset-inspection.jpg',
    width: 1200,
    height: 896,
    view: '0 88 1200 675',
    label: 'Technicians measuring output at a solar installation',
    caption: 'Inspect and monitor plant performance',
    scan: ['M286 383 L515 345 L469 465 L305 555 Z', 'M470 560 L540 545 L558 604 L484 620 Z'],
    areas: ['M470 560 L540 545 L558 604 L484 620 Z'],
  },
  capex: {
    image: '/images/rooftop-assembly.jpg',
    width: 1376,
    height: 768,
    label: 'Installers fitting solar modules onto steel rooftop rails',
    caption: 'Fit solar modules onto the rooftop rails',
    tiles: [
      'M666 415 L838 353 L918 385 L830 468 Z',
      'M535 481 L657 418 L817 471 L711 578 Z',
      'M728 576 L815 502 L1009 542 L973 629 Z',
    ],
  },
  opex: {
    image: '/images/rooftop-opex-clean.jpg',
    width: 1376,
    height: 768,
    label: 'A commercial facility equipped with rooftop solar',
    caption: 'Use rooftop solar power on site',
    conduit: 'M815 323 L694 397 L623 439 L552 513 L498 548 L498 599 L429 556 L355 513',
    areas: [
      'M355 477 L402 505 L402 534 L355 506 Z',
      'M409 509 L454 536 L454 568 L409 540 Z',
      'M461 541 L491 558 L491 591 L461 574 Z',
    ],
  },
  bess: {
    image: '/images/bess-storage-system.jpg',
    width: 1376,
    height: 768,
    label: 'Battery storage cabinets connected by cable conduits',
    caption: 'Charge storage cabinets in sequence',
    conduit: 'M744 508 L761 527 Q765 549 791 556 Q833 567 806 579 L613 660 Q555 690 523 682 Q495 675 479 648',
    areas: [
      'M205 387 L227 380 L227 384 L205 391 Z',
      'M261 417 L290 407 L290 412 L261 423 Z',
      'M319 461 L353 450 L353 455 L319 467 Z',
      'M460 537 L613 490 L613 496 L460 543 Z',
    ],
  },
};

export default function ServicePhotoScene({ kind }) {
  const frame = useRef(null);
  const id = useId();
  const visible = useInView(frame, { once: true, amount: 0.3 });
  const [replay, setReplay] = useState(0);
  const { image, width, height, view, label, caption, scan, tiles, conduit, areas } = scenes[kind];

  return (
    <figure className={`
      [border:1px_solid_var(--brand-line)] rounded-[11px] overflow-hidden bg-white shadow-[0_12px_35px_#2b141414]
      [&_figcaption]:flex [&_figcaption]:items-center [&_figcaption]:justify-between [&_figcaption]:gap-2.5
      [&_figcaption]:[padding:7px_12px_7px_14px] [&_figcaption]:text-heading [&_figcaption]:text-[length:.875rem]
      [&_figcaption]:font-[750] [&[data-kind='bess']_.scene-lit-area]:fill-[#d9ffd1]
      [&[data-kind='bess']_.scene-lit-area]:stroke-[#f1ffe8]
    `} data-kind={kind} ref={frame}>
      <svg className="block w-full h-auto aspect-[16/9] bg-[#e6ded9]" viewBox={view || `0 0 ${width} ${height}`} role="img" aria-label={label}>
        <defs>
          <linearGradient id={id + '-scan'}>
            <stop offset="0" stopColor="#fff6d9" stopOpacity="0" />
            <stop offset=".65" stopColor="#fff6d9" stopOpacity=".28" />
            <stop offset="1" stopColor="#fff6d9" />
          </linearGradient>
          {scan && <clipPath id={id + '-target'}>{scan.map((shape) => <path key={shape} d={shape} />)}</clipPath>}
          {tiles?.map((shape, index) => <clipPath key={shape} id={id + '-panel-' + index}><path d={shape} /></clipPath>)}
        </defs>
        <image href={image} width={width} height={height} />
        {(visible || replay > 0) && (
          <g className="motion-reduce:hidden" key={replay} aria-hidden="true">
            {scan && (
              <g clipPath={`url(#${id}-target)`}>
                <rect className="animate-scene-scan" x="70" y="320" width="148" height="325" fill={`url(#${id}-scan)`} />
              </g>
            )}
            {tiles?.map((shape, index) => (
              <g key={shape} className={placementDelays[index]}>
                <path className="fill-[#182534] animate-scene-tile-bed" d={shape} />
                <g className="animate-scene-place-panel">
                  <image href={image} width={width} height={height} clipPath={`url(#${id}-panel-${index})`} />
                </g>
                <path className="fill-none stroke-[#fff0ce] [stroke-width:4] animate-scene-panel-edge" d={shape} pathLength="100" />
              </g>
            ))}
            {conduit && (
              <>
                <path className="fill-none [stroke-linejoin:round] [stroke-linecap:round] stroke-[#f2cf88] [stroke-width:7] animate-scene-cable" d={conduit} pathLength="100" />
                <path className={`
                  fill-none [stroke-linejoin:round] [stroke-linecap:round] stroke-[#fff6d5] [stroke-width:9]
                  [stroke-dasharray:9_91] [filter:drop-shadow(0_0_6px_#e09a35)] animate-scene-flow
                `} d={conduit} pathLength="100" />
              </>
            )}
            {areas?.map((shape, index) => (
              <path
                className={`scene-lit-area fill-[#ffdb9c] stroke-[#fff1c5] [stroke-width:1.8] animate-scene-light ${conduit ? conduitDelays[index] : '[--scene-delay:850ms]'}`}
                key={shape}
                d={shape}
              />
            ))}
          </g>
        )}
      </svg>
      <figcaption>
        <span>{caption}</span>
        <button className={`
          inline-flex items-center gap-[5px] min-h-9 px-2 rounded-[5px] text-primary-deep text-[length:.875rem]
          hover:bg-[#fcf0ef] motion-reduce:hidden
        `} type="button" aria-label="Replay scene animation" onClick={() => setReplay((value) => value + 1)}>
          <RotateCcw size={15} aria-hidden="true" /> Replay
        </button>
      </figcaption>
    </figure>
  );
}
