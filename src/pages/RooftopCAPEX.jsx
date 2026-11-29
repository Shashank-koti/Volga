import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint, detailCard, button, outlineButton } from '../styles/volga';
import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import { rooftopCapexData, rooftopCallout } from '../data/services';
import {
  Zap,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Check,
  ArrowRight,
} from 'lucide-react';

export default function RooftopCAPEX() {
  const benefitIcons = [TrendingDown, TrendingUp, ShieldCheck, Zap];

  return (
    <div className={`
      [&>.detail-section:nth-of-type(even)]:bg-surface [&_.font-mono]:[font-family:inherit] flex flex-col
      min-h-screen bg-white text-neutral-950
    `}>
      {/* Model Overview Section */}
      <section className={`${detailSection} bg-white border-b border-neutral-200 relative overflow-hidden`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <AnimatedSection as="div" direction="left" margin="-60px"
              className="lg:col-span-6 space-y-5"
            >
              <span className={`
                inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
                bg-primary/20 text-primary border border-primary/30 font-mono
              `}>
                {rooftopCapexData.title}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
                Turnkey EPC Solutions
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
                {rooftopCapexData.intro}
              </p>
              <p className="text-base text-neutral-600 leading-relaxed font-normal">
                {rooftopCapexData.subIntro}
              </p>
            </AnimatedSection>

            <AnimatedSection as="div" direction="right" margin="-60px"
              className="lg:col-span-6"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-neutral-200">
                <video
                  src="/videos/capexPage.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-72 sm:h-80 object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Our EPC Scope */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Execution Framework"
            title="Our EPC Scope"
            highlight="EPC Scope"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={100} margin="-60px"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {rooftopCapexData.scope.map((item, idx) => (
              <div
                key={idx}
                className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex items-start gap-4`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary font-bold flex items-center justify-center shrink-0 font-mono">
                  0{idx + 1}
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-neutral-600 block mb-1">
                    Stage 0{idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-neutral-950 leading-snug">
                    {item}
                  </h3>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </Container>
      </section>

      {/* Benefits */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Advantages"
            title="Benefits"
            highlight="Benefits"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {rooftopCapexData.benefits.map((benefit, idx) => {
              const Icon = benefitIcons[idx] || Check;
              return (
                <div
                  key={idx}
                  className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors">
                      {benefit}
                    </h3>
                  </div>
                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
                    <Check className="w-4 h-4" />
                    <span>CAPEX Benefit</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* Rooftop Solar Solutions Options */}
      <section className={`${detailSection} bg-stone-50 text-neutral-950`}>
        <Container>
          <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-neutral-200 p-8 sm:p-12 text-center shadow-xl space-y-5">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/15 text-primary">
              {rooftopCallout.action}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950">
              {rooftopCallout.title}
            </h2>
            <p className="text-lg font-semibold text-primary">
              {rooftopCallout.tagline}
            </p>
            <p className="text-base text-neutral-600 max-w-2xl mx-auto">
              {rooftopCallout.instructions}
            </p>
            <div className="pt-3 flex flex-wrap justify-center gap-4">
              {rooftopCallout.options.map((opt) => (
                <a
                  key={opt.link}
                  href={`#/${opt.link}`}
                  className={opt.link === 'rooftop-capex' ? button : outlineButton}
                >
                  {opt.title} <ArrowRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
