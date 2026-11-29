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
    image: '/images/project-utility-solar.jpg',
    category: 'Utility-Scale Solar',
    highlights: 'Volga Solar Solutions has supported projects in the utility-scale solar power segment.',
  },
  {
    title: 'Commercial & Industrial Rooftop Solar Systems',
    icon: Building2,
    image: '/images/project-ci-rooftop.jpg',
    category: 'C&I Rooftop Solar',
    highlights: 'Our portfolio includes commercial and industrial rooftop solar projects.',
  },
  {
    title: 'Transmission Line Projects',
    icon: Cable,
    image: '/images/project-transmission.jpg',
    category: 'Transmission Lines',
    highlights: 'Our experience also includes transmission line projects.',
  },
];

const focusIcons = [Gauge, Zap, ShieldCheck];

export default function Projects({ onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(0);

  return (
    <div className="flex flex-col min-h-screen bg-white text-neutral-950">
      <section className={`${detailSection} border-b border-neutral-200 bg-white`} aria-labelledby="projects-title">
        <Container>
          <div className="max-w-3xl space-y-3">
            <h1 id="projects-title" className="text-[length:var(--page-title-size)] font-extrabold leading-tight">
              {projectsPageData.title}
            </h1>
            <p className="font-bold text-heading">{projectsPageData.headline}</p>
            <p>{projectsPageData.intro}</p>
            <p>{projectsPageData.subIntro}</p>
          </div>
        </Container>
      </section>

      {/* 02. Diverse Projects. One Energy Vision. */}
      <section className={`${detailSection} bg-stone-50 text-neutral-950 relative overflow-hidden border-b border-neutral-200`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <SectionHeading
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

      <section className={`${detailSection} border-b border-neutral-200 bg-surface`} aria-labelledby="projects-presence-title">
        <Container className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
          <div className="max-w-lg">
            <h2 id="projects-presence-title">{projectsPageData.presence.title}</h2>
            <p className="mt-3">{projectsPageData.presence.description}</p>
          </div>
          <PortfolioMap />
        </Container>
      </section>

      {/* 04. Our Customers */}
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
    </div>
  );
}
