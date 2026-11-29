import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint, detailCard } from '../styles/volga';
import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import { assetManagementData } from '../data/services';
import {
  Activity,
  Wrench,
  Users,
  BarChart3,
  FileCheck2,
  Receipt,
  Scale,
  ClipboardList,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Gauge
} from 'lucide-react';

export default function AssetManagement() {
  const technicalIcons = [Activity, Wrench, Users, BarChart3];
  const commercialIcons = [FileCheck2, Receipt, Scale, ClipboardList];

  return (
    <div className={`
      [&>.detail-section:nth-of-type(even)]:bg-surface [&_.font-mono]:[font-family:inherit] flex flex-col
      min-h-screen bg-white text-neutral-950
    `}>
      {/* Approach Summary Banner */}
      <section className={`${detailSection} bg-white border-b border-neutral-200 relative overflow-hidden`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
              Solar Services &mdash; {assetManagementData.title}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950">
              Our Asset Management Approach
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-3xl mx-auto">
              {assetManagementData.intro}
            </p>
            <p className="text-base text-neutral-600 leading-relaxed max-w-3xl mx-auto">
              Our asset management approach combines <span className="text-neutral-950 font-semibold">technical expertise</span>, <span className="text-neutral-950 font-semibold">operational oversight</span>, and <span className="text-neutral-950 font-semibold">performance analytics</span>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className={`
                p-6 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center gap-3 text-neutral-950
                font-bold text-sm shadow-xl hover:border-primary/50 transition-colors
              `}>
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <span>Technical Expertise</span>
              </div>
              <div className={`
                p-6 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center gap-3 text-neutral-950
                font-bold text-sm shadow-xl hover:border-primary/50 transition-colors
              `}>
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span>Operational Oversight</span>
              </div>
              <div className={`
                p-6 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center gap-3 text-neutral-950
                font-bold text-sm shadow-xl hover:border-primary/50 transition-colors
              `}>
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span>Performance Analytics</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 1. Technical Asset Management */}
      <section className={`${detailSection} bg-stone-50 relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Technical Oversight"
            title={assetManagementData.technical.title}
            highlight="Technical Asset"
            subtitle={assetManagementData.technical.intro}
            align="left"
            className="mb-9 max-w-2xl"
          />

          <AnimatedSection as="div" stagger={100} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {assetManagementData.technical.items.map((item, idx) => {
              const Icon = technicalIcons[idx] || Activity;
              return (
                <div
                  key={idx}
                  className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-600 block mb-2">
                      Service 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors leading-snug">
                      {item}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Technical Standard</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* 2. Commercial Asset Management */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <div className="max-w-3xl mb-9">
            <div className={`
              inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
              bg-primary/20 text-primary mb-4 font-mono
            `}>
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Commercial Governance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-tight">
              {assetManagementData.commercial.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
              {assetManagementData.commercial.intro}
            </p>
            <p className="mt-2 text-sm font-semibold text-primary font-mono">
              {assetManagementData.commercial.servicesIntro}
            </p>
          </div>

          <AnimatedSection as="div" stagger={100} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {assetManagementData.commercial.items.map((item, idx) => {
              const Icon = commercialIcons[idx] || FileCheck2;
              return (
                <div
                  key={idx}
                  className={`motion-safe:hover:[translate:0_-6px] ${detailCard} flex flex-col justify-between group`}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-600 block mb-2">
                      Service 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors leading-snug">
                      {item}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Commercial Standard</span>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* 3. Performance Optimization & Solar Project Management Services */}
      <section className={`${detailSection} bg-stone-50 relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-neutral-200 p-8 sm:p-12 shadow-xl">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-primary font-mono">
                <Gauge className="w-3.5 h-3.5" />
                <span>{assetManagementData.optimization.subtitle}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
                {assetManagementData.optimization.title}
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                {assetManagementData.optimization.desc}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
