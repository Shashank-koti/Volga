import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint, pageWidth, sectionSpacing } from '../styles/volga';
import React from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';
import {
  Sun,
  Wrench,
  Briefcase,
  BarChart3,
  CheckCircle2,
  Compass,
} from 'lucide-react';

export default function Careers({ onNavigate }) {
  const careerAreas = [
    {
      title: 'Solar Engineering',
      icon: Sun,
      desc: 'Be part of the engineering side of renewable energy projects.',
    },
    {
      title: 'Operations & Maintenance',
      icon: Wrench,
      desc: 'Contribute to renewable energy operations and maintenance activities.',
    },
    {
      title: 'Project Management',
      icon: Briefcase,
      desc: 'Be involved in managing renewable energy projects.',
    },
    {
      title: 'Energy Analytics',
      icon: BarChart3,
      desc: 'Work with data and analytics in the renewable energy sector.',
    },
    {
      title: 'Other Opportunities',
      icon: Compass,
      desc: 'Explore opportunities across other areas of the organisation.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-neutral-950">
      {/* 01. Work on What Powers the Future. */}
      <section className={`${detailSection} bg-stone-50 border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
              Careers at Volga Solar Solutions
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950">
              Work on What Powers the Future.
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Renewable energy is shaping the way the world thinks about power, sustainability and infrastructure. At Volga Solar Solutions, professionals have opportunities to be part of this evolving sector through work across renewable energy projects, engineering and operations.
            </p>
          </div>
        </Container>
      </section>

      {/* 03. Find Your Place in the Energy Sector. */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 overflow-hidden text-neutral-950`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <SectionHeading
            badge="Career Areas"
            title="Find Your Place in the Energy Sector."
            highlight="Energy Sector."
            subtitle="Volga Solar Solutions offers opportunities across different areas of renewable energy and engineering."
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={100} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            {careerAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className={`motion-safe:hover:[translate:0_-6px]
                    p-8 rounded-3xl bg-white border border-neutral-200 shadow-xl hover:shadow-2xl hover:border-primary/50
                    transition-all flex flex-col justify-between group
                  `}
                >
                  <div>
                    <div className={`
                      w-14 h-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary
                      group-hover:text-white transition-colors duration-200
                    `}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider block mb-2">
                      0{idx + 1}. Career Area
                    </span>
                    <h3 className="text-xl font-bold text-neutral-950 group-hover:text-primary transition-colors mb-2">
                      {area.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-mono text-primary font-semibold">
                    <span>Volga Solar Solutions</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* 04. Explore Open Positions + 05. Your Next Opportunity Could Start Here. */}
      <section className={`
        ${pageWidth} ${sectionSpacing} grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start
        gap-[clamp(24px,5vw,65px)] [&_h2]:[text-wrap:initial] [&>div>p]:[margin:14px_0] compact:grid-cols-1
      `} id="apply" aria-labelledby="careers-form-title">
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
            Explore Open Positions
          </span>
          <h2 id="careers-form-title">Your Next Opportunity Could Start Here.</h2>
          <p>
            Discover opportunities to become part of Volga Solar Solutions. Even if you don&apos;t find a suitable opening, you can still express your interest in joining Volga Solar Solutions.
          </p>
          <p>
            We welcome applications from professionals who are passionate about renewable energy and engineering innovation.
          </p>
        </div>
        <EnquiryForm career />
      </section>
    </div>
  );
}
