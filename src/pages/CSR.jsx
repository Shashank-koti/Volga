import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint } from '../styles/volga';
import { contactInfo } from '../data/navigation';
import React, { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import { Leaf, Sun, Users, GraduationCap, Heart, CheckCircle2, ArrowRight, Quote } from 'lucide-react';

const contributions = [
  {
    pillar: 'Nature',
    title: 'Environmental Stewardship',
    image: '/images/csr-nature.jpg',
    description: 'We have planted over 5,000 trees till date, and by 2025 we aim to plant and take care of over 100,000 trees.',
  },
  {
    pillar: 'People',
    title: 'Empowering Young Lives',
    image: '/images/csr-people.jpg',
    description: 'We are supporting the kids at the Desire Society to ensure that we instill life values in them.',
  },
  {
    pillar: 'Animals',
    title: 'Care for Living Beings',
    image: '/images/csr-animals.jpg',
    description: "We are sponsoring towards the wellbeing of cows at the 'Iskcon' goshala.",
  },
];

const focusAreas = [
  {
    title: 'Environmental Sustainability',
    description: 'Supporting environmental responsibility and a greener future.',
    icon: Leaf,
    image: '/images/solar-water-ecology.jpg',
  },
  {
    title: 'Renewable Energy Awareness',
    description: 'Encouraging awareness about renewable energy and sustainable practices.',
    icon: Sun,
    image: '/images/about-preview.jpg',
  },
  {
    title: 'Community Development',
    description: 'Supporting initiatives that contribute positively to society.',
    icon: Users,
    image: '/images/csr-community.jpg',
  },
  {
    title: 'Educational Support',
    description: 'Supporting educational initiatives and opportunities.',
    icon: GraduationCap,
    image: '/images/women-solar-engineers.jpg',
  },
];

export default function CSR({ onNavigate }) {
  const [proposalDraft, setProposalDraft] = useState('');

  function handleProposalSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = [
      ['Name', form.get('name')],
      ['Phone', form.get('phone')],
      ['Proposal Overview', form.get('overview')],
      ['Proposal Deck', form.get('deck')],
    ].filter(([, val]) => String(val || '').trim());

    const body = fields.map(([label, val]) => `${label}: ${String(val).trim()}`).join('\r\n\r\n');
    const draft = `mailto:${contactInfo.email}?subject=${encodeURIComponent('CSR Proposal')}&body=${encodeURIComponent(body)}`;
    setProposalDraft(draft);
    window.location.href = draft;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-neutral-950">
      {/* 01. Our Belief */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 overflow-hidden text-neutral-950`}>
        <div className={`absolute inset-0 ${blueprint} opacity-30 pointer-events-none`} />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <AnimatedSection as="div" direction="left" margin="-60px"
              className="lg:col-span-6 space-y-6"
            >
              <div className={`
                inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-bold
                uppercase tracking-wider font-mono border border-primary/30
              `}>
                <Heart className="w-3.5 h-3.5" />
                <span>Our Belief</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 tracking-tight leading-tight">
                Creating a Positive Impact <span className="text-primary">Beyond Energy.</span>
              </h1>

              <blockquote className="rounded-2xl border-l-4 border-primary bg-stone-50 p-6 shadow-sm">
                <Quote className="mb-2 h-5 w-5 text-primary" aria-hidden="true" />
                <p className="text-lg sm:text-xl font-bold text-neutral-950 leading-snug">
                  &ldquo;In a free enterprise, the community is not just another stakeholder, but is in fact the very purpose of its existence.&rdquo;
                </p>
                <footer className="mt-2 text-sm font-semibold text-primary">&mdash; Jamsetji Tata</footer>
              </blockquote>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
                At Volga Solar Solutions, we believe that meaningful progress goes beyond business. It also means caring for the environment, supporting communities and contributing to the wellbeing of living beings.
              </p>

              <p className="text-base text-neutral-600 leading-relaxed">
                Our CSR initiatives reflect our commitment to making a positive difference.
              </p>

              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-neutral-600">
                <span className="flex items-center gap-1.5 text-neutral-950 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Community Empowerment
                </span>
                <span className="flex items-center gap-1.5 text-neutral-950 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Sustainable Impact
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection as="div" direction="right" margin="-60px"
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 group">
                <img
                  src="/images/csr-community.jpg"
                  alt="Community Development"
                  className="w-full h-[400px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 pointer-events-none" />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* 03. Three Ways We Make a Difference. (Nature, People, Animals) */}
      <section className={`${detailSection} bg-stone-50 relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Our Contribution"
            title="Three Ways We Make a Difference."
            highlight="Make a Difference."
            subtitle="Our commitment to social responsibility comes to life through initiatives focused on Nature, People and Animals."
            align="center"
            className="mb-9"
          />

          <AnimatedSection
            as="div"
            stagger={120}
            margin="-60px"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {contributions.map((item) => (
              <article
                key={item.pillar}
                className="motion-safe:hover:[translate:0_-6px] rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-xl hover:shadow-2xl hover:border-primary/50 transition-all flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={`${item.pillar} — ${item.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-xs font-mono font-bold uppercase tracking-widest text-[#ff9b95]">
                    {item.pillar}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-neutral-950 group-hover:text-primary transition-colors">
                    {item.pillar} &mdash; {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </AnimatedSection>
        </Container>
      </section>

      {/* 04. Our Commitment Goes Further. (4 Focus Areas) */}
      <section className={`${detailSection} bg-white relative border-b border-neutral-200 text-neutral-950`}>
        <Container>
          <SectionHeading
            badge="Our CSR Focus Areas"
            title="Our Commitment Goes Further."
            highlight="Goes Further."
            subtitle="Beyond our existing initiatives, our CSR focus areas include:"
            align="center"
            className="mb-9"
          />

          <AnimatedSection as="div" stagger={120} margin="-60px"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className={`motion-safe:hover:[translate:0_-6px]
                    rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-xl hover:shadow-2xl
                    hover:border-primary/50 transition-all flex flex-col group
                  `}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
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
                      <span className="text-[11px] font-mono font-bold text-neutral-600 uppercase tracking-wider block mb-1">
                        Pillar 0{idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors leading-snug">
                        {area.title}
                      </h3>
                      <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </Container>
      </section>

      {/* 05. Have an Initiative That Can Make a Difference? + Submit Your CSR Proposal */}
      <section className={`${detailSection} bg-stone-50 text-neutral-950`} aria-labelledby="csr-proposal-title">
        <Container>
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary block">
                CSR Partnerships
              </span>
              <h2 id="csr-proposal-title" className="text-3xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
                Have an Initiative That Can Make a Difference?
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                We are committed to increasing our contribution towards society. If you have a proposal or initiative that aligns with our CSR focus areas, we invite you to share it with us.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[var(--brand-line)] bg-white p-6 sm:p-8 text-heading shadow-[0_12px_36px_#2d16160c]">
              <h3 className="text-xl font-extrabold text-heading">Submit Your CSR Proposal</h3>
              <p className="mt-1 text-sm text-copy">
                Tell us about your initiative and how it can contribute towards society.
              </p>
              <form className="mt-6 grid gap-4" onSubmit={handleProposalSubmit} onChange={() => setProposalDraft('')}>
                <label className="grid gap-1.5 text-sm font-bold text-heading">
                  <span>Name *</span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="min-h-11 rounded-lg border border-[#d6cfcd] bg-[#fcfaf9] px-4 text-sm font-normal text-heading placeholder:text-[#746b6a] focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-bold text-heading">
                  <span>Phone *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="Enter your phone number"
                    className="min-h-11 rounded-lg border border-[#d6cfcd] bg-[#fcfaf9] px-4 text-sm font-normal text-heading placeholder:text-[#746b6a] focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-bold text-heading">
                  <span>Proposal Overview *</span>
                  <textarea
                    name="overview"
                    rows={4}
                    required
                    placeholder="Briefly describe your proposal..."
                    className="rounded-lg border border-[#d6cfcd] bg-[#fcfaf9] p-4 text-sm font-normal text-heading placeholder:text-[#746b6a] focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-bold text-heading">
                  <span>Proposal Deck (If Any)</span>
                  <input
                    name="deck"
                    type="url"
                    placeholder="Optional document / deck link"
                    className="min-h-11 rounded-lg border border-[#d6cfcd] bg-[#fcfaf9] px-4 text-sm font-normal text-heading placeholder:text-[#746b6a] focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-primary-deep"
                >
                  Share Your Proposal <ArrowRight size={16} aria-hidden="true" />
                </button>
                {proposalDraft && (
                  <p role="status" className="text-xs text-copy">
                    If your email draft did not open, <a href={proposalDraft} className="text-primary-deep underline">try opening it again</a> or email <a href={`mailto:${contactInfo.email}`} className="text-primary-deep underline">{contactInfo.email}</a>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
