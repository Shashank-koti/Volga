import { pageWidth, sectionSpacing, eyebrow, outlineButton } from '../../styles/volga';
import PortfolioMap from './PortfolioMap';

export function AboutOverview({ fullPage = false }) {
  const Heading = fullPage ? 'h1' : 'h2';
  return (
    <section className="bg-surface [border-block:1px_solid_var(--brand-line)]" aria-labelledby="about-title">
      <div className={`
        ${pageWidth} ${sectionSpacing} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center
        gap-[clamp(26px,5vw,68px)] compact:grid-cols-1
      `}>
        <div className={`
          [&_h1]:[text-wrap:initial] [&_h2]:[text-wrap:initial] [&>p:not(.brand-kicker)]:mt-[13px]
          [&>p:not(.brand-kicker)]:max-w-[50ch]
        `}>
          <Heading id="about-title">Volga Solar Solutions</Heading>
          <p>Volga Solar Solutions delivers innovative, sustainable, and integrated renewable energy solutions tailored to your needs.</p>
          <p>We focus on delivering solutions that enhance plant performance, operational reliability, and long-term asset value.</p>
          <div className={`
            [border-top:1px_solid_#ded8d6] mt-[19px] pt-[15px] [&_p:first-child]:flex [&_p:first-child]:items-baseline
            [&_p:first-child]:flex-wrap [&_p:first-child]:gap-[8px_12px] [&_p:first-child]:mb-2.5 [&_strong]:text-primary
            [&_strong]:text-[length:clamp(2.25rem,3.65vw,3.35rem)] [&_strong]:font-extrabold [&_strong]:tracking-[-.065em]
            [&_strong]:leading-[1] [&_span]:text-heading [&_span]:font-extrabold [&_span]:text-[length:1.12rem]
          `}>
            <p><strong>13</strong> <span>states across India</span></p>
            <p>With an established presence across 13 states in India, Volga Solar Solutions is working towards expanding its reach nationwide, bringing integrated and sustainable renewable energy solutions to businesses and industries across the country.</p>
          </div>
          <a className={`${outlineButton} mt-5`} href={fullPage ? '#/projects' : '#/about'}>{fullPage ? 'View Our Portfolio' : 'More About Volga'}</a>
        </div>
        <PortfolioMap />
      </div>
    </section>
  );
}
