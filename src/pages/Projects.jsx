import AnimatedSection from '../components/common/AnimatedSection';
import PortfolioMap from '../components/common/PortfolioMap';
import { detailSection, blueprint } from '../styles/volga';
import React, { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { portfolioProjects, projectsPageData } from '../data/projects';
import {
  Sun,
  Building2,
  Zap,
  ShieldCheck,
  Gauge,
  ArrowRight,
  CheckCircle2,
  Cable,
} from 'lucide-react';

const reference = '/images/volga-portfolio-reference.jpeg';

const capabilityDetails = [
  {
    title: 'Utility-Scale Solar Power Plants',
    icon: Sun,
    image: '/images/solar-farm-aerial.jpg',
    category: 'Utility-Scale Solar',
    highlights: 'Volga Solar Solutions has supported projects in the utility-scale solar power segment.',
  },
  {
    title: 'Commercial & Industrial Rooftop Solar Systems',
    icon: Building2,
    image: '/images/commercial-rooftop.jpg',
    category: 'C&I Rooftop Solar',
    highlights: 'Our portfolio includes commercial and industrial rooftop solar projects.',
  },
  {
    title: 'Transmission Line Projects',
    icon: Cable,
    image: '/images/solar-engineer.jpg',
    category: 'Transmission Lines',
    highlights: 'Our experience also includes transmission line projects.',
  },
];

const focusIcons = [Gauge, Zap, ShieldCheck];

export default function Projects({ onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(0);

  return (
    <div className="flex flex-col min-h-screen bg-white text-neutral-950">
      {/* 01. Diverse Projects. One Energy Vision. (Interactive Switcher) */}
      <section className={`${detailSection} bg-stone-50 text-neutral-950 relative overflow-hidden border-b border-neutral-200`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            badge="Project Capabilities"
            title={projectsPageData.capabilities.subtitle}
            highlight="One Energy Vision."
            subtitle={projectsPageData.capabilities.intro}
            align="center"
            className="mb-9"
          />

          {/* Interactive Project Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {capabilityDetails.map((cap, idx) => (
              <button
                key={cap.title}
                onClick={() => setSelectedProject(idx)}
                className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all ${selectedProject === idx
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-950'
                  }`}
              >
                {cap.category}
              </button>
            ))}
          </div>

          {/* Active Project Cinematic Card */}
          <div className="max-w-6xl mx-auto rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[460px] overflow-hidden group">
                <img
                  src={capabilityDetails[selectedProject].image}
                  alt={capabilityDetails[selectedProject].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {capabilityDetails[selectedProject].title}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold block mb-2">
                    Segment {capabilityDetails[selectedProject].number}
                  </span>
                  <h4 className="text-2xl font-extrabold text-neutral-950">
                    {capabilityDetails[selectedProject].title}
                  </h4>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                    {capabilityDetails[selectedProject].highlights}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-neutral-200">
                  <span className="text-xs font-mono text-neutral-600 uppercase font-semibold block">
                    Execution Highlights
                  </span>
                  <div className="flex items-center gap-2 text-xs text-neutral-600">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Rigorous engineering and safety standards</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-600">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Optimized generation and lifecycle support</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="primary"
                    size="md"
                    icon={ArrowRight}
                    onClick={() => onNavigate('contact')}
                  >
                    Discuss This Capability
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Project Capabilities Grid (All 3 Items) */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Experience Areas"
            title={projectsPageData.capabilities.title}
            highlight="Capabilities"
            subtitle={projectsPageData.capabilities.intro}
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {projectsPageData.capabilities.items.map((item, idx) => {
              const meta = capabilityDetails[idx % capabilityDetails.length];
              const Icon = meta.icon;
              return (
                <div
                  key={item.title}
                  className={`motion-safe:hover:[translate:0_-6px]
                    rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-xl hover:shadow-2xl
                    hover:border-primary/50 transition-all flex flex-col group
                  `}
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={meta.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className={`
                        w-10 h-10 rounded-xl bg-white backdrop-blur-md text-primary border border-neutral-200 flex items-center
                        justify-center shadow-sm
                      `}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-primary text-neutral-950 group-hover:transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* 04. Our Customers (Logos only - no capacity numbers or locations) */}
      <section className={`${detailSection} bg-white border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Trusted Partners"
            title={projectsPageData.customers.title}
            highlight="Customers"
            subtitle={projectsPageData.customers.description}
            align="center"
            className="mb-9"
          />

          <AnimatedSection
            as="ul"
            stagger={70}
            margin="-40px"
            className="grid grid-cols-3 gap-4 max-w-5xl mx-auto portfolio-tablet:grid-cols-2 portfolio-phone:grid-cols-1"
          >
            {portfolioProjects.map(({ name, logo }) => {
              const [x, y, width, height] = logo;
              const scale = Math.min(160 / width, 64 / height, 1.35);
              return (
                <li
                  key={name}
                  className="flex min-h-[120px] items-center justify-center rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
                >
                  <svg
                    className="block overflow-hidden"
                    viewBox={`${x} ${y} ${width} ${height}`}
                    width={Math.round(width * scale)}
                    height={Math.round(height * scale)}
                    role="img"
                    aria-label={name}
                  >
                    <image href={reference} width="870" height="495" />
                  </svg>
                </li>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* Project Focus Section */}
      <section className={`${detailSection} bg-stone-50 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Engineering Standards"
            title={projectsPageData.focus.title}
            highlight="Focus"
            subtitle={projectsPageData.focus.intro}
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {projectsPageData.focus.items.map((item, idx) => {
              const Icon = focusIcons[idx % focusIcons.length];
              return (
                <div
                  key={item}
                  className={`
                    p-8 rounded-3xl bg-white border border-neutral-200 text-center shadow-xl hover:shadow-2xl
                    hover:border-primary/50 transition-all group
                  `}
                >
                  <div className={`
                    w-14 h-14 rounded-2xl bg-primary/20 text-primary mx-auto flex items-center justify-center mb-6
                    group-hover:bg-primary group-hover:text-white transition-colors duration-200
                  `}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono font-bold text-neutral-600 uppercase tracking-widest block mb-2">
                    Priority 0{idx + 1}
                  </span>
                  <h4 className="text-xl font-bold text-neutral-950 group-hover:text-primary transition-colors">
                    {item}
                  </h4>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>
    </div>
  );
}
