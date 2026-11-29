import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint, detailCard } from '../styles/volga';
import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import { rooftopOpexData } from '../data/services';
import {
  TrendingDown,
  Clock,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Check,
  Building,
} from 'lucide-react';

export default function RooftopOPEX() {
  const benefitIcons = [DollarSign, TrendingDown, ShieldCheck, Clock];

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
                <Building className="w-3.5 h-3.5" />
                <span>{rooftopOpexData.title}</span>
              </span>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
                Zero Capital Solar Energy
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
                {rooftopOpexData.intro}
              </p>

              <p className="text-base text-neutral-600 leading-relaxed font-normal">
                {rooftopOpexData.subIntro}
              </p>
            </AnimatedSection>

            <AnimatedSection as="div" direction="right" margin="-60px"
              className="lg:col-span-6"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 group relative">
                <img
                  src="/images/rooftop-opex.jpg"
                  alt="Commercial Rooftop Solar OPEX Installation"
                  className="w-full h-72 sm:h-80 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* How It Works (3 Steps) */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Process"
            title="How It Works"
            highlight="How It Works"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={150} margin="-60px"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {rooftopOpexData.howItWorks.map((step, idx) => (
              <div
                key={idx}
                className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-black font-mono text-primary">
                      0{idx + 1}
                    </span>
                    <span className={`
                      text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 bg-neutral-100 border border-neutral-200
                      px-3 py-1 rounded-full
                    `}>
                      Step 0{idx + 1}
                    </span>
                  </div>

                  <p className="text-lg font-bold text-neutral-950 leading-snug">
                    {step}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-200 flex items-center gap-2 text-xs font-mono font-semibold text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Volga Handled</span>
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
            {rooftopOpexData.benefits.map((benefit, idx) => {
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
                    <span>OPEX Advantage</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>
    </div>
  );
}
