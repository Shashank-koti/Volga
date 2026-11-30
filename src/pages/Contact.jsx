import { pageWidth, sectionSpacing, textLink, detailCard } from '../styles/volga';
import EnquiryForm from '../components/common/EnquiryForm';
import AnimatedSection from '../components/common/AnimatedSection';
import { contactInfo } from '../data/navigation';
import { ArrowRight, BatteryCharging, Mail, PanelsTopLeft, Phone, Sun } from 'lucide-react';

const exploreSolutions = [
  {
    title: 'Ground-Mount Solar',
    description: 'Project and asset management services.',
    href: '#/asset-management',
    icon: Sun,
  },
  {
    title: 'Rooftop Solar',
    description: 'CAPEX and OPEX solutions.',
    href: '#/services#rooftop',
    icon: PanelsTopLeft,
  },
  {
    title: 'BESS',
    description: 'Battery energy storage systems.',
    href: '#/bess',
    icon: BatteryCharging,
  },
];

export default function Contact() {
  return (
    <>
      {/* 01. Let's Start a Conversation. */}
      <section className="bg-surface [border-bottom:1px_solid_var(--brand-line)] [&_h1_span]:text-primary" aria-labelledby="contact-title">
        <div className={`${pageWidth} ${sectionSpacing} text-center`}>
          <div className="mx-auto max-w-[62ch]">
            <h1 id="contact-title">
              Let&apos;s Start a <span>Conversation.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-copy leading-relaxed">
              For project inquiries, partnerships, or service requests, please reach out to our team.
            </p>
          </div>
        </div>
      </section>

      {/* 02. Main Contact Section + Inquiry Form */}
      <section className={`${pageWidth} ${sectionSpacing}`} aria-labelledby="contact-details-title">
        <div className="overflow-hidden rounded-3xl border border-[#e8dad7] bg-white shadow-[0_18px_48px_rgba(45,22,22,0.07)] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-b border-[#eee4e1] bg-[#fbf6f5] p-[clamp(24px,3.5vw,42px)] lg:border-b-0 lg:border-r">
            <div className="space-y-4">
              <h2 id="contact-details-title" className="text-2xl sm:text-3xl font-extrabold leading-tight text-heading">
                {contactInfo.companyName}
              </h2>
              <p className="text-sm sm:text-base text-copy leading-relaxed">
                Reach us directly by email or phone, or submit your enquiry through the form.
              </p>

              <div className="grid gap-3 pt-2">
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#eadfd9] bg-white p-4 shadow-[0_2px_10px_rgba(33,20,20,0.03)]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-copy">Email</span>
                    <a className={`${textLink} text-sm break-all`} href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#eadfd9] bg-white p-4 shadow-[0_2px_10px_rgba(33,20,20,0.03)]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-copy">Phone</span>
                    <span className="text-sm font-bold text-heading">{contactInfo.phoneDisplay}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-[clamp(24px,3.5vw,42px)]">
            <div className="mb-6">
              <h2 className="text-[1.35rem] font-extrabold tracking-tight text-heading sm:text-[1.5rem]">
                Inquiry Form
              </h2>
              <p className="mt-1 text-sm text-copy">
                Share your details and our team will get back to you promptly.
              </p>
            </div>
            <EnquiryForm contact embedded />
          </div>
        </div>
      </section>

      {/* 04. Explore Our Solutions. */}
      <section className="bg-surface [border-top:1px_solid_var(--brand-line)]" aria-labelledby="explore-solutions-title">
        <div className={`${pageWidth} ${sectionSpacing}`}>
          <div className="mb-8">
            <h2 id="explore-solutions-title">Explore Our <span>Solutions.</span></h2>
          </div>
          <AnimatedSection as="div" stagger={100} margin="-40px" className="grid grid-cols-3 gap-5 compact:grid-cols-1">
            {exploreSolutions.map(({ title, description, href, icon: Icon }) => (
              <a key={title} href={href} className={`${detailCard} group flex flex-col justify-between`}>
                <div>
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-extrabold text-heading group-hover:text-primary transition-colors">{title}</h3>
                  <p className="mt-2 text-sm text-copy leading-relaxed">{description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary-deep">
                  Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
