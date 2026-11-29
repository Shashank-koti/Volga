import { pageWidth, sectionSpacing, eyebrow } from '../../styles/volga';
export default function PageHero({ title, highlight, description }) {
  const index = highlight ? title.toLowerCase().indexOf(highlight.toLowerCase()) : -1;

  return (
    <header className="bg-surface [border-bottom:1px_solid_var(--brand-line)] [&_h1_span]:text-primary">
      <div className={`
        ${pageWidth} ${sectionSpacing} page-intro [&>p:last-child]:[margin:19px_0_23px] [&>p:last-child]:max-w-[62ch]
        [&>p:last-child]:text-[length:1.05rem] [&>p:last-child]:mb-0
      `}>
        <p className={eyebrow}>Volga Solar Solutions</p>
        <h1>
          {index < 0 ? title : (
            <>
              {title.slice(0, index)}
              <span>{title.slice(index, index + highlight.length)}</span>
              {title.slice(index + highlight.length)}
            </>
          )}
        </h1>
        {description && <p>{description}</p>}
      </div>
    </header>
  );
}
