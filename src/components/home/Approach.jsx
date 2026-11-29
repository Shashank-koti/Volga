import { pageWidth, sectionSpacing, sectionBar, button } from '../../styles/volga';
import { quoteFormHash } from '../../data/navigation';
import { ChartNoAxesCombined, ScanLine, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';

const principles = [
  { title: 'Predict', icon: ChartNoAxesCombined, description: 'Data-driven and practical experience-based decision-making models to predict project performance.' },
  { title: 'Prevent', icon: ScanLine, description: 'Identify potential performance issues and operational risks through proactive monitoring and data-driven insights.' },
  { title: 'Preserve', icon: ShieldCheck, description: 'Protect asset performance and long-term value through effective management and continuous optimisation.' },
];

export default function Approach({
  heading = 'Our Approach',
  subtitle = 'We focus on three core principles:',
  showNumbering = false,
  showQuoteCta = true,
}) {
  const steps = useRef(null);
  const inView = useInView(steps, { once: true, amount: 0.25 });

  return (
    <section className="bg-surface [border-block:1px_solid_var(--brand-line)] [&_.section-bar_p]:mt-[9px]" id="our-approach" aria-labelledby="approach-title">
      <div className={`${pageWidth} ${sectionSpacing}`}>
        <div className={sectionBar}>
          <div><h2 id="approach-title">{heading}</h2><p>{subtitle}</p></div>
          {showQuoteCta && (
            <a className={button} href={quoteFormHash} aria-haspopup="dialog">Request a Quote</a>
          )}
        </div>
        <div className={`
          [&_h3]:font-extrabold [&_h3]:leading-[1.18] [&_h3]:text-[length:var(--card-title-size)] [--step-top:24px]
          [--step-size:50px] relative grid grid-cols-3 [border:1px_solid_var(--brand-line)] rounded-lg bg-white
          [&_article]:relative [&_article]:grid [&_article]:justify-items-center [&_article]:grid-rows-[auto_1fr]
          [&_article]:gap-3.5 [&_article]:[padding:var(--step-top)_clamp(15px,2.6vw,33px)_24px] [&_article]:text-center
          [&_p]:[margin:7px_auto_0] [&_p]:max-w-[33ch] [&_article:nth-child(2)]:[--step-delay:.33s]
          [&_article:nth-child(3)]:[--step-delay:.66s] before:content-[''] before:absolute before:pointer-events-none
          after:content-[''] after:absolute after:pointer-events-none [&_article:not(:last-child)::before]:content-['']
          [&_article:not(:last-child)::before]:absolute [&_article:not(:last-child)::before]:pointer-events-none
          [&_article:not(:last-child)::after]:content-[''] [&_article:not(:last-child)::after]:absolute
          [&_article:not(:last-child)::after]:pointer-events-none before:bg-[#e6c9c8] [&_article::before]:bg-[#e6c9c8]
          after:[background:linear-gradient(90deg,var(--brand-red),#e89144)]
          [&_article::after]:[background:linear-gradient(90deg,var(--brand-red),#e89144)]
          md:before:top-[calc(var(--step-top)_+_var(--step-size)_/_2)] md:before:[inset-inline:16.67%] md:before:h-0.5
          md:after:top-[calc(var(--step-top)_+_var(--step-size)_/_2)] md:after:[inset-inline:16.67%] md:after:h-0.5
          md:after:origin-left compact:[&_article:not(:last-child)::before]:top-[calc(16px_+_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::before]:bottom-[calc(-16px_-_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::before]:left-[calc(14px_+_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::before]:w-0.5
          compact:[&_article:not(:last-child)::after]:top-[calc(16px_+_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::after]:bottom-[calc(-16px_-_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::after]:left-[calc(14px_+_var(--step-size)_/_2)]
          compact:[&_article:not(:last-child)::after]:w-0.5 compact:[&_article::after]:origin-top
          compact:[&_article::after]:[background:linear-gradient(var(--brand-red),#e89144)]
          motion-safe:[&[data-in-view='false']::after]:[transform:scaleX(0)]
          motion-safe:[&[data-in-view='true']::after]:animate-approach-flow-x
          motion-safe:[&[data-in-view='false']_article::after]:[transform:scaleY(0)]
          motion-safe:[&[data-in-view='true']_article::after]:animate-approach-flow-y
          motion-safe:[&[data-in-view='true']_.approach-icon]:animate-approach-accent compact:grid-cols-1
          compact:[--step-size:43px] compact:[&_article]:grid-cols-[auto_1fr] compact:[&_article]:grid-rows-[auto]
          compact:[&_article]:justify-items-start compact:[&_article]:text-left compact:[&_article]:[padding:16px_14px]
          compact:[&_p]:mx-0 compact:[&_p]:max-w-none
        `} ref={steps} data-in-view={inView}>
          {principles.map(({ title, icon: Icon, description }, idx) => (
            <article key={title}>
              <div className={`
                approach-icon relative z-[1] grid place-items-center w-[var(--step-size)] h-[var(--step-size)] bg-[#fff6f3]
                [border:1px_solid_#efc8c6] rounded-full text-primary
              `}><Icon size={25} strokeWidth={1.55} aria-hidden="true" /></div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
