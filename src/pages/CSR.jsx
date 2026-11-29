import AnimatedSection from '../components/common/AnimatedSection';
import { detailSection, blueprint } from '../styles/volga';
import { contactInfo } from '../data/navigation';
import React, { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import { Leaf, Sun, Users, GraduationCap, ArrowRight, Quote } from 'lucide-react';

const contributions = [
  {
    pillar: 'Nature',
    title: 'Environmental Stewardship',
    image: '/images/solar-water-ecology.jpg',
    description: 'We have planted over 5,000 trees till date, and by 2025 we aim to plant and take care of over 100,000 trees.',
  },
  {
    pillar: 'People',
    title: 'Empowering Young Lives',
    image: '/images/women-solar-engineers.jpg',
    description: 'We are supporting the kids at the Desire Society to ensure that we instill life values in them.',
  },
  {
    pillar: 'Animals',
    title: 'Care for Living Beings',
    image: '/images/csr-goshala-care.jpg',
    description: "We are sponsoring towards the wellbeing of cows at the 'Iskcon' goshala.",
  },
];

const focusAreas = [
  {
    title: 'Environmental Sustainability',
    description: 'Supporting environmental responsibility and a greener future.',
    icon: Leaf,
  },
  {
    title: 'Renewable Energy Awareness',
    description: 'Encouraging awareness about renewable energy and sustainable practices.',
    icon: Sun,
  },
  {
    title: 'Community Development',
    description: 'Supporting initiatives that contribute positively to society.',
    icon: Users,
  },
  {
    title: 'Educational Support',
    description: 'Supporting educational initiatives and opportunities.',
    icon: GraduationCap,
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
      <section className="relative overflow-hidden border-b border-neutral-200 bg-gradient-to-br from-white via-[#fdfaf9] to-[#f8f3f1] py-[clamp(44px,5.5vw,84px)] text-neutral-950">
        <div className={`absolute inset-0 ${blueprint} opacity-25 pointer-events-none`} />

        <div className="relative z-10 w-full px-[clamp(20px,4vw,64px)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <AnimatedSection
              as="div"
              direction="left"
              margin="-60px"
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >

              <h1 className="text-[length:clamp(1rem,1.5vw,2rem)] font-extrabold text-heading tracking-[-0.035em] leading-[1.1]">
                Creating a Positive Impact <span className="text-primary">Beyond Energy.</span>
              </h1>

              <blockquote className="rounded-2xl border border-[#eadfd9] border-l-4 border-l-primary bg-white p-2 sm:p-4 shadow-[0_8px_28px_rgba(33,20,20,0.05)]">
                <Quote className=" h-5 w-5 text-primary" aria-hidden="true" />
                <p className="text-lg sm:text-xl font-bold text-heading leading-snug">
                  &ldquo;In a free enterprise, the community is not just another stakeholder, but is in fact the very purpose of its existence.&rdquo;
                </p>
                <footer className="mt-3 text-sm font-bold text-primary">&mdash; Jamsetji Tata</footer>
              </blockquote>

              <div className="space-y-3 text-base sm:text-[1.06rem] text-copy leading-[1.75]">
                <p>
                  At Volga Solar Solutions, sustainability extends beyond renewable energy generation. We believe in contributing positively to society and supporting community development initiatives.
                </p>
                <p>
                  At Volga Solar Solutions, we believe that meaningful progress goes beyond business. It also means caring for the environment, supporting communities and contributing to the wellbeing of living beings.
                </p>
                <p>
                  Our CSR initiatives reflect our commitment to making a positive difference.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection
              as="div"
              direction="right"
              margin="-60px"
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-3xl overflow-hidden border border-[#e6dcd9] bg-stone-100 shadow-[0_20px_50px_rgba(33,20,20,0.12)] group">
                <img
                  src="/images/csr-belief.jpg"
                  alt="Community members planting saplings near solar panels"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>
            </AnimatedSection>
          </div>
        </div>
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
                    rounded-3xl bg-white border border-neutral-200 p-7 shadow-sm hover:shadow-xl
                    hover:border-primary/50 transition-all flex flex-col justify-between group
                  `}
                >
                  <div>
                    <div className={`
                      w-12 h-12 rounded-2xl bg-[#fbf6f5] text-primary border border-[#eee4e1] flex items-center
                      justify-center shadow-sm mb-5 group-hover:bg-primary group-hover:text-white transition-colors
                    `}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-neutral-600 uppercase tracking-wider block mb-1.5">
                      Pillar 0{idx + 1}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-950 group-hover:text-primary transition-colors leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
                      {area.description}
                    </p>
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
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#e8dad7] bg-white shadow-[0_18px_48px_rgba(45,22,22,0.07)] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-b border-[#eee4e1] bg-[#fbf6f5] p-[clamp(24px,3.5vw,42px)] lg:border-b-0 lg:border-r">
              <div className="space-y-4">
                <div />
                <h2 id="csr-proposal-title" className="text-2xl sm:text-3xl font-extrabold text-heading leading-tight">
                  Have an Initiative That Can Make a Difference?
                </h2>
                <p className="text-sm sm:text-base text-copy leading-relaxed">
                  We are committed to increasing our contribution towards society. If you have a proposal or initiative that aligns with our CSR focus areas, we invite you to share it with us.
                </p>
              </div>

              <div className="rounded-2xl border border-[#eadfd9] bg-white/80 p-4 space-y-2.5">
                <span className="block text-xs font-bold uppercase tracking-wider text-heading">Focus Areas</span>
                <div className="flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <span
                      key={area.title}
                      className="rounded-full border border-[#e6dcd9] bg-white px-3 py-1 text-xs font-semibold text-copy"
                    >
                      {area.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-[clamp(24px,3.5vw,42px)]">
              <div className="mb-6">
                <h3 className="text-[1.35rem] font-extrabold tracking-tight text-heading sm:text-[1.5rem]">
                  Submit Your CSR Proposal
                </h3>
                <p className="mt-1 text-sm text-copy">
                  Tell us about your initiative and how it can contribute towards society.
                </p>
              </div>

              <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleProposalSubmit} onChange={() => setProposalDraft('')}>
                <label className="grid gap-1.5">
                  <span className="text-[13px] font-semibold tracking-[-0.01em] text-heading">Name *</span>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full min-h-[46px] rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-2.5 text-sm font-medium text-heading placeholder:font-normal placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-[13px] font-semibold tracking-[-0.01em] text-heading">Phone *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full min-h-[46px] rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-2.5 text-sm font-medium text-heading placeholder:font-normal placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                </label>
                <label className="grid gap-1.5 sm:col-span-2">
                  <span className="text-[13px] font-semibold tracking-[-0.01em] text-heading">Proposal Overview *</span>
                  <textarea
                    name="overview"
                    rows={4}
                    required
                    placeholder="Briefly describe your proposal and intended community impact..."
                    className="w-full min-h-[112px] resize-y rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-3 text-sm font-medium text-heading placeholder:font-normal placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                </label>
                <label className="grid gap-1.5 sm:col-span-2">
                  <span className="text-[13px] font-semibold tracking-[-0.01em] text-heading">Proposal Deck (If Any)</span>
                  <input
                    name="deck"
                    type="url"
                    placeholder="Optional document or presentation link"
                    className="w-full min-h-[46px] rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-2.5 text-sm font-medium text-heading placeholder:font-normal placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                </label>
                <div className="sm:col-span-2 pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-copy">Opens a pre-filled email draft to our CSR team.</p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-extrabold text-white shadow-[0_6px_18px_rgba(192,2,15,0.2)] transition-colors hover:bg-primary-deep"
                  >
                    <span>Share Your Proposal</span>
                    <ArrowRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
                {proposalDraft && (
                  <p role="status" className="sm:col-span-2 text-xs text-copy">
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
