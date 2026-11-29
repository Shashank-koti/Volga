import { pageWidth, sectionSpacing, eyebrow, outlineButton, detailCard } from '../styles/volga';
import PortfolioMap from '../components/common/PortfolioMap';
import Approach from '../components/home/Approach';
import SunlitMedia from '../components/common/SunlitMedia';
import AnimatedSection from '../components/common/AnimatedSection';
import { ArrowRight, BarChart3, Building2, ClipboardList, Cog, Factory, HardHat, Landmark, Wrench } from 'lucide-react';

const ecosystemAreas = [
  {
    title: 'Solar Asset Management',
    description: 'Maximising renewable energy asset performance.',
    image: '/images/solar-farm-aerial.jpg',
    links: [{ label: 'Explore Asset Management', href: '#/asset-management' }],
    primaryHref: '#/asset-management',
  },
  {
    title: 'Rooftop Solar',
    description: 'Solar solutions through CAPEX and OPEX models.',
    image: '/images/rooftop-capex.jpg',
    links: [
      { label: 'Rooftop CAPEX', href: '#/rooftop-capex' },
      { label: 'Rooftop OPEX', href: '#/rooftop-opex' },
    ],
    primaryHref: '#/rooftop-capex',
  },
  {
    title: 'Battery Energy Storage',
    description: 'Design, integration and management of BESS solutions.',
    image: '/images/bess-storage-system.jpg',
    links: [{ label: 'Explore BESS', href: '#/bess' }],
    primaryHref: '#/bess',
  },
];

const expertiseAreas = [
  { number: '01', title: 'Engineering', description: 'Technical expertise supporting renewable energy solutions.', icon: Wrench },
  { number: '02', title: 'Project Management', description: 'Expertise in managing renewable energy projects.', icon: ClipboardList },
  { number: '03', title: 'Operations', description: 'Operational expertise focused on plant performance and reliability.', icon: Cog },
  { number: '04', title: 'AI-Driven Analytics', description: 'Advanced analytics supporting performance-driven management.', icon: BarChart3 },
];

const stakeholders = [
  { title: 'Asset Owners', icon: Building2 },
  { title: 'Lenders', icon: Landmark },
  { title: 'EPC Companies', icon: HardHat },
  { title: 'Industries', icon: Factory },
];

export default function About() {
  return (
    <>
      {/* 01. Energy Is the Asset. Performance Is the Purpose. */}
      <section className={`${pageWidth} ${sectionSpacing}`} aria-labelledby="purpose-title">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[clamp(26px,5vw,68px)] compact:grid-cols-1">
          <AnimatedSection as="div" direction="left" margin="-40px" className="space-y-4">
            <p className={eyebrow}>About Us</p>
            <h2 id="purpose-title">Energy Is the Asset. <span className="text-primary">Performance Is the Purpose.</span></h2>
            <p>
              Volga Solar Solutions is a renewable energy services company specialising in solar asset management,
              rooftop solar solutions, and battery energy storage systems (BESS).
            </p>
            <p>
              We deliver innovative, sustainable and integrated renewable energy solutions tailored to the needs of
              businesses and industries.
            </p>
            <p>
              Our focus goes beyond energy generation. We work towards enhancing plant performance, operational
              reliability and the long-term value of renewable energy assets.
            </p>
          </AnimatedSection>
          <SunlitMedia className="aspect-[1.55] rounded-[7px]">
            <img src="/images/about-preview.jpg" alt="Volga Solar Solutions solar infrastructure" loading="lazy" />
          </SunlitMedia>
        </div>
      </section>

      {/* 03. Three Areas. One Integrated Energy Ecosystem. */}
      <section className="bg-surface [border-block:1px_solid_var(--brand-line)] py-[clamp(42px,5.5vw,74px)]" aria-labelledby="ecosystem-title">
        <div className={pageWidth}>
          <div className="mb-8 max-w-[66ch]">
            <p className={eyebrow}>Volga Solar Solutions</p>
            <h2 id="ecosystem-title" className="text-[length:var(--section-title-size)] font-extrabold tracking-[-.03em] text-heading">
              Three Areas. One Integrated <span>Energy Ecosystem.</span>
            </h2>
            <p className="mt-3 text-copy leading-[1.72]">
              Our solutions focus on three key areas of the renewable energy sector, bringing together asset management,
              rooftop solar and battery energy storage.
            </p>
          </div>
          <AnimatedSection as="div" stagger={100} margin="-40px" className="grid grid-cols-3 gap-[clamp(14px,2vw,24px)] compact:grid-cols-1">
            {ecosystemAreas.map(({ title, description, image, links, primaryHref }) => (
              <div
                key={title}
                className="group flex flex-col overflow-hidden rounded-xl border border-[var(--brand-line)] bg-white shadow-[0_6px_20px_#2d16160a] transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
              >
                <a href={primaryHref} className="block aspect-[1.45] overflow-hidden bg-surface">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-heading">
                      <a href={primaryHref} className="hover:text-primary transition-colors">
                        {title}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm text-copy leading-relaxed">{description}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--brand-line)] pt-3">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary-deep hover:text-primary transition-colors"
                      >
                        {link.label} <ArrowRight size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* 04. The Expertise Behind Our Energy Solutions. */}
      <section className={`${pageWidth} ${sectionSpacing}`} aria-labelledby="expertise-title">
        <div className="mb-8 max-w-[66ch]">
          <p className={eyebrow}>Our Capabilities</p>
          <h2 id="expertise-title">The Expertise Behind <span>Our Energy Solutions.</span></h2>
          <p className="mt-3">
            Our team combines expertise in project management, engineering and operations with advanced AI-driven
            analytics. Together, these capabilities support informed decision-making, operational oversight and
            performance-driven management across renewable energy assets.
          </p>
        </div>
        <AnimatedSection as="div" stagger={100} margin="-40px" className="grid grid-cols-4 gap-5 portfolio-tablet:grid-cols-2 portfolio-phone:grid-cols-1">
          {expertiseAreas.map(({ number, title, description, icon: Icon }) => (
            <div key={number} className={`${detailCard} flex flex-col justify-between`}>
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold text-heading">{title}</h3>
                </div>

                <p className="mt-2 text-sm text-copy leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </AnimatedSection>
      </section>

      {/* 05. Renewable Energy Is a Shared Responsibility. */}
      <section className="bg-surface [border-block:1px_solid_var(--brand-line)] py-[clamp(42px,5.5vw,74px)]" aria-labelledby="shared-title">
        <div className={pageWidth}>
          <div className="mb-8 max-w-[64ch]">
            <p className={eyebrow}>Stakeholder Ecosystem</p>
            <h2 id="shared-title" className="text-[length:var(--section-title-size)] font-extrabold tracking-[-.03em] text-heading">
              Renewable Energy Is a <span>Shared Responsibility.</span>
            </h2>
            <p className="mt-3 text-copy leading-[1.72]">
              Volga Solar Solutions works with stakeholders across the renewable energy ecosystem, supporting their
              pursuit of reliable, efficient and sustainable clean energy solutions.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--brand-line)] bg-white p-[clamp(20px,3.5vw,38px)] shadow-[0_8px_28px_#2d16160a]">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-primary text-center shadow-[0_8px_24px_rgba(192,2,15,0.22)]">
                <span className="text-sm font-black tracking-wide text-white">VOLGA</span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-white/90">Solar Solutions</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-copy">Connected through renewable energy</p>
            </div>
            <AnimatedSection as="div" stagger={90} margin="-40px" className="grid grid-cols-2 gap-4 compact:grid-cols-1">
              {stakeholders.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--brand-line)] bg-surface px-5 py-6 text-center"
                >
                  <Icon size={24} className="text-primary" aria-hidden="true" />
                  <h3 className="text-base font-extrabold text-heading">{title}</h3>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 06. Present in 13 States. Growing Across India. */}
      <section className="bg-white [border-bottom:1px_solid_var(--brand-line)]" aria-labelledby="states-title">
        <div className={`${pageWidth} ${sectionSpacing} grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[clamp(26px,5vw,68px)] compact:grid-cols-1`}>
          <div className="space-y-4">
            <h2 id="states-title">Present in <span>13 States.</span> Growing Across India.</h2>
            <p>
              With an established presence across 13 states in India, Volga Solar Solutions is working towards expanding
              its reach nationwide, bringing integrated and sustainable renewable energy solutions to businesses and
              industries across the country.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a className={outlineButton} href="#/projects">Explore Our Projects</a>
            </div>
          </div>
          <PortfolioMap />
        </div>
      </section>

      {/* 07. Our Philosophy: Performance at Every Stage. */}
      <Approach
        heading="Our Philosophy: Performance at Every Stage."
        subtitle="We focus on three core principles that guide our approach to renewable energy asset performance."
        showNumbering
        showQuoteCta={false}
      />
    </>
  );
}
