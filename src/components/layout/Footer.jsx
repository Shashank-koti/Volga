import { pageWidth, textLink } from '../../styles/volga';
import { footerLinks, contactInfo, quoteFormHash } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="pt-9 bg-surface [border-top:1px_solid_var(--brand-line)]">
      <div className={pageWidth}>
        <div className={`
          grid grid-cols-[1.45fr_1fr_.85fr] gap-[25px] pb-[25px] [&_p]:[margin:14px_0] [&_p]:text-copy
          [&_p]:max-w-[29ch] [&_h2]:font-extrabold [&_h2]:text-[length:1rem] [&_h2]:mb-3 [&_ul]:grid [&_ul]:gap-2
          [&_ul]:text-copy [&_ul]:text-[length:.9rem] [&_a:hover]:text-primary-deep [&_a:hover]:underline
          [&_a:hover]:[text-underline-offset:4px] compact:grid-cols-2 compact:[&>div:first-child]:col-span-full
        `}>
          <div>
            <a className="inline-flex flex-none items-center [&_img]:w-[116px] [&_img]:h-auto" href="#/home" aria-label="Volga Solar Solutions home"><img src="/navImg.png" width="484" height="184" alt="Volga Solar Solutions" /></a>
            <p>Solar asset management, rooftop solar and battery energy storage systems.</p>
            <a className={textLink} href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>
          </div>
          <div>
            <h2><a href="#/services">Our Services</a></h2>
            <ul>{footerLinks.services.map(({ name, path }) => <li key={path}><a href={'#/' + path}>{name}</a></li>)}</ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>{footerLinks.company.map(({ name, path }) => <li key={path}><a href={'#/' + path}>{name}</a></li>)}</ul>
          </div>
        </div>
        <div className={`
          [&_a:hover]:text-primary-deep [&_a:hover]:underline [&_a:hover]:[text-underline-offset:4px]
          [border-top:1px_solid_var(--brand-line)] py-3.5 text-copy flex flex-wrap justify-between gap-2.5
          text-[length:.875rem]
        `}>
          <span>&copy; {new Date().getFullYear()} Volga Solar Solutions</span>
          <a href={quoteFormHash} aria-haspopup="dialog">Request a Quote</a>
        </div>
      </div>
    </footer>
  );
}
