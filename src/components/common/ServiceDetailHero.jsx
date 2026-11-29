import { pageWidth, sectionSpacing, button } from '../../styles/volga';
import { quoteFormHash } from '../../data/navigation';
import ServicePhotoScene from './ServicePhotoScene';

export default function ServiceDetailHero({ kind, title, highlight, description }) {
  const start = title.indexOf(highlight);

  return (
    <header className="[background:linear-gradient(115deg,#fff_24%,#f9f1f0)] [border-bottom:1px_solid_var(--brand-line)]">
      <div className={`
        ${pageWidth} ${sectionSpacing} grid grid-cols-[minmax(0,.94fr)_minmax(0,1.06fr)] items-center
        gap-x-[clamp(24px,5vw,65px)] gap-y-[18px] !pt-[clamp(17px,2.7vw,30px)] compact:grid-cols-1
      `}>
        <a className={`
          col-span-full justify-self-start inline-flex items-center gap-2 min-h-[38px] px-2.5 [border:1px_solid_#e8d5d4]
          rounded-[5px] text-primary-deep bg-white text-[length:.875rem] font-extrabold before:content-['']
          before:w-[11px] before:h-0.5 before:bg-current hover:bg-[#fcf0ef]
        `} href="#/services">Back to Services</a>
        <div className="[&_h1]:[text-wrap:initial] [&_h1_span]:text-primary [&_p]:max-w-[50ch] [&_p]:mt-[13px]">
          <h1>{start < 0 ? title : <>{title.slice(0, start)}<span>{highlight}</span>{title.slice(start + highlight.length)}</>}</h1>
          <p>{description}</p>
          <a className={`${button} mt-[18px]`} href={quoteFormHash} aria-haspopup="dialog">Request a Quote</a>
        </div>
        <ServicePhotoScene kind={kind} />
      </div>
    </header>
  );
}
