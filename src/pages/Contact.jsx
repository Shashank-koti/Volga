import { pageWidth, sectionSpacing, textLink, button, outlineButton, detailCard, eyebrow } from '../styles/volga';
import EnquiryForm from '../components/common/EnquiryForm';
import AnimatedSection from '../components/common/AnimatedSection';
import { contactInfo, quoteFormHash } from '../data/navigation';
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
      {/* 01. Main Contact Section + 02. Inquiry Form */}
      <section
        className={`
          ${pageWidth} ${sectionSpacing} grid grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-start
          gap-[clamp(24px,5vw,65px)] [&_h1]:[text-wrap:initial] compact:grid-cols-1
        `}
        aria-labelledby="contact-title"
      >
        <div className="space-y-6">
          <div>
            <p className={eyebrow}>Get in Touch</p>
            <h1 id="contact-title">{contactInfo.companyName}</h1>
            <p className="mt-3">
              For project inquiries, partnerships, or service requests, please reach out to our team.
            </p>
          </div>

          <div className="grid gap-3 rounded-xl border border-[var(--brand-line)] bg-surface p-5">
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-primary shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-copy">Email</span>
                <a className={textLink} href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={18} className="text-primary shrink-0" aria-hidden="true" />
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-copy">Phone</span>
                <span className="font-semibold text-heading">{contactInfo.phoneDisplay}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 [padding:clamp(18px,2.5vw,28px)] [border:1px_solid_var(--brand-line)] rounded-[7px] bg-white">
            <h3 className="text-lg font-extrabold">Quick Actions</h3>
            <p className="text-sm text-copy">Request a tailored project quotation or explore career opportunities.</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a className={button} href={quoteFormHash} aria-haspopup="dialog">Request a Quote</a>
              <a className={outlineButton} href="#/careers#apply">Job Enquiry</a>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-extrabold text-heading">Inquiry Form</h3>
          <EnquiryForm contact />
        </div>
      </section>

      {/* 04. Explore Our Solutions. */}
      <section className="bg-surface [border-top:1px_solid_var(--brand-line)]" aria-labelledby="explore-solutions-title">
        <div className={`${pageWidth} ${sectionSpacing}`}>
          <div className="mb-8">
            <p className={eyebrow}>Our Services</p>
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
