import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint, detailCard } from '../styles/volga';
import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { bessData } from '../data/services';
import {
  BatteryCharging,
  Layers,
  TrendingUp,
  Shield,
  Cpu,
  ArrowRight,
  Boxes,
  Activity,
  Sliders,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Fuel,
  Gauge,
} from 'lucide-react';

export default function BESS({ onNavigate }) {
  const applicationIcons = [Layers, TrendingUp, Shield, Cpu, Fuel, Gauge];
  const capabilityIcons = [Cpu, Boxes, Activity, Sliders];

  return (
    <div className={`
      [&>.detail-section:nth-of-type(even)]:bg-surface [&_.font-mono]:[font-family:inherit] flex flex-col
      min-h-screen bg-white text-neutral-950
    `}>
      {/* Subintro & Featured Video Section */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 overflow-hidden text-neutral-950`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Left Content Column */}
            <AnimatedSection as="div" direction="left" margin="-60px"
              className="lg:col-span-6 space-y-6"
            >
              <div className={`
                inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
                bg-primary/20 text-primary border border-primary/30 font-mono
              `}>
                <BatteryCharging className="w-3.5 h-3.5" />
                <span>Advanced Storage Systems</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 tracking-tight leading-tight">
                Battery Energy <span className="text-primary">Storage Systems</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
                {bessData.intro}
              </p>
              <p className="text-base text-neutral-600 leading-relaxed font-normal">
                {bessData.subIntro}
              </p>

              {/* Feature Highlights Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-neutral-200 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-950 block">Grid Resiliency</span>
                    <span className="text-xs text-neutral-600">Rapid response &amp; backup power</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-neutral-200 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-neutral-950 block">Asset Protection</span>
                    <span className="text-xs text-neutral-600">Intelligent thermal control</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  onClick={() => onNavigate('contact')}
                >
                  Consult Our Storage Engineers
                </Button>
              </div>
            </AnimatedSection>

            {/* Right Video Column */}
            <AnimatedSection as="div" direction="right" margin="-60px"
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 group">
                <video
                  src="/videos/batteryPage.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Applications Section */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Use Cases"
            title="Applications"
            highlight="Applications"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={100} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {bessData.applications.map((app, idx) => {
              const Icon = applicationIcons[idx] || Layers;
              return (
                <div
                  key={idx}
                  className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-600 block mb-2">
                      Application 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors">
                      {app}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>BESS Application</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* Our Capabilities Section */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Core Expertise"
            title="Our Capabilities"
            highlight="Capabilities"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {bessData.capabilities.map((cap, idx) => {
              const Icon = capabilityIcons[idx] || Cpu;
              return (
                <div
                  key={idx}
                  className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-600 block mb-2">
                      Capability 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors">
                      {cap}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Engineering Focus</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* Our Offering (CAPEX & OPEX) */}
      <section className={`${detailSection} bg-stone-50 relative text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Engagement Models"
            title="Our Offering"
            highlight="Offering"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {bessData.offerings.map((offering) => (
              <div
                key={offering.title}
                className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between`}
              >
                <div>
                  <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-mono font-bold text-primary mb-4">
                    {offering.title}
                  </span>
                  <h3 className="text-2xl font-extrabold text-neutral-950 mb-3">
                    {offering.title} Model
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {offering.description}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </Container>
      </section>
    </div>
  );
}
