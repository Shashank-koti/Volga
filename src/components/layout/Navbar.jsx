import { useEffect, useRef, useState } from 'react';
import { Activity, BatteryCharging, ChevronDown, Menu, Sun, X, Zap } from 'lucide-react';
import { navLinks, quoteFormHash } from '../../data/navigation';

const shortLabels = { projects: 'Portfolio', careers: 'Careers' };
const serviceIcons = { Activity, Sun, Zap, BatteryCharging };

export default function Navbar({ currentPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    function closeOnPointer(event) {
      if (!header.current?.contains(event.target)) {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    }
    document.addEventListener('pointerdown', closeOnPointer);
    return () => document.removeEventListener('pointerdown', closeOnPointer);
  }, [mobileOpen, servicesOpen]);

  function closeMenu() {
    setMobileOpen(false);
    setServicesOpen(false);
  }

  function handleEscape(event) {
    if (event.key !== 'Escape') return;
    if (servicesOpen) {
      setServicesOpen(false);
      return;
    }
    if (!mobileOpen) return;
    closeMenu();
    menuButton.current?.focus();
  }

  return (
    <header className={`
      sticky top-0 z-[40] bg-[#fffffff7] [backdrop-filter:blur(16px)] [border-bottom:1px_solid_var(--brand-line)]
      shadow-[0_5px_24px_#2819190a]
    `} ref={header} onKeyDown={handleEscape} onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}>
      <div className={`
        w-full min-h-[68px] px-[clamp(16px,2.8vw,52px)] flex items-center justify-between gap-[clamp(16px,2.1vw,36px)]
        nav-compact:min-h-[61px]
      `}>
        <a className="inline-flex flex-none items-center" href="#/home" onClick={closeMenu} aria-label="Volga Solar Solutions home">
          <img className="h-auto w-[116px]" src="/navImg.png" width="484" height="184" alt="Volga Solar Solutions" />
        </a>
        <button type="button" className={`
          hidden place-items-center w-11 min-h-11 [border:1px_solid_var(--brand-line)] rounded-md text-heading
          bg-surface hover:bg-[#f8e9e9] hover:text-primary-deep nav-compact:grid
        `} onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="main-navigation" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} ref={menuButton}>
          {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" className={`
          flex items-center justify-end gap-[clamp(14px,2.2vw,33px)] flex-1 nav-compact:hidden nav-compact:absolute
          nav-compact:[inset:100%_0_auto] nav-compact:w-full nav-compact:[padding:10px_clamp(16px,3vw,32px)_14px]
          nav-compact:bg-white nav-compact:[border-bottom:1px_solid_var(--brand-line)]
          nav-compact:rounded-[0_0_12px_12px] nav-compact:max-h-[calc(100dvh_-_62px)] nav-compact:overflow-y-auto
          nav-compact:shadow-[0_18px_42px_#24141422] nav-compact:[&[data-open='true']]:block
          nav-compact:[&[data-open='true']]:animate-nav-panel-in
        `} data-open={mobileOpen} aria-label="Main navigation">
          <ul className={`
            [--nav-line-y:39px] flex flex-1 items-stretch justify-center gap-2
            nav-compact:grid nav-compact:grid-cols-2 nav-compact:auto-rows-[minmax(54px,auto)] nav-compact:gap-[5px]
          `}>
            {navLinks.map(({ name, path, children }) => {
              const isCurrent = currentPage === path || children?.some((child) => child.path === currentPage);
              const hasDropdown = Boolean(children?.length);

              return (
                <li
                  className={`
                    relative z-[1] flex justify-center [&[data-current='true']::before]:content-['']
                    [&[data-current='true']::before]:absolute [&[data-current='true']::before]:top-[var(--nav-line-y)]
                    [&[data-current='true']::before]:h-0.5 [&[data-current='true']::before]:pointer-events-none
                    [&[data-current='true']::before]:bg-[#e5b4b3]
                    [&[data-current='true']::before]:[background-image:linear-gradient(var(--flow-angle),transparent_10%,#c0020f_62%,transparent_90%)]
                    [&[data-current='true']::before]:[background-size:24px_100%] [&[data-current='true']::after]:content-['']
                    [&[data-current='true']::after]:absolute [&[data-current='true']::after]:top-[var(--nav-line-y)]
                    [&[data-current='true']::after]:h-0.5 [&[data-current='true']::after]:pointer-events-none
                    [&[data-current='true']::after]:bg-[#e5b4b3]
                    [&[data-current='true']::after]:[background-image:linear-gradient(var(--flow-angle),transparent_10%,#c0020f_62%,transparent_90%)]
                    [&[data-current='true']::after]:[background-size:24px_100%] [&[data-current='true']::before]:left-0
                    [&[data-current='true']::before]:right-[calc(50%_+_10px)]
                    [&[data-current='true']::before]:[--flow-angle:270deg]
                    [&[data-current='true']::before]:[--flow-distance:-24px]
                    [&[data-current='true']::after]:left-[calc(50%_+_10px)] [&[data-current='true']::after]:right-0
                    [&[data-current='true']::after]:[--flow-angle:90deg] [&[data-current='true']::after]:[--flow-distance:24px]
                    motion-safe:[&[data-current='true']::before]:animate-nav-solar-flow
                    motion-safe:[&[data-current='true']::after]:animate-nav-solar-flow [&>a]:flex [&>a]:flex-col
                    [&>a]:items-center [&>a]:justify-start [&>a]:gap-[5px] [&>a]:min-h-[55px]
                    [&>a]:[padding:5px_clamp(6px,.9vw,14px)_4px] [&>a]:text-heading [&>a]:text-[length:.875rem] [&>a]:font-[750]
                    [&>a]:leading-[20px] [&>a]:whitespace-nowrap [&[data-current='true']>a]:text-primary-deep
                    [&>a:hover]:text-primary-deep [&[data-current='true']_.nav-sun]:text-primary
                    [&[data-current='true']_.nav-sun]:bg-[#fff1ef] [&[data-current='true']_.nav-sun]:shadow-[0_0_0_3px_#c0020f14]
                    [&>a:is(:hover,:focus-visible)_.nav-sun]:text-primary [&>a:is(:hover,:focus-visible)_.nav-sun]:bg-[#fff1ef]
                    [&>a:is(:hover,:focus-visible)_.nav-sun]:shadow-[0_0_0_3px_#c0020f14]
                    nav-compact:flex-col nav-compact:justify-stretch
                    nav-compact:[&>a]:flex-1 nav-compact:[&>a]:min-h-11 nav-compact:[&>a]:px-[7px] nav-compact:[&>a]:rounded-md
                    nav-compact:[&>a]:whitespace-normal nav-compact:[&>a]:text-[length:.92rem]
                    ${hasDropdown && servicesOpen ? 'nav-compact:col-span-2' : ''}
                  `}
                  key={path}
                  data-current={isCurrent}
                  onMouseEnter={hasDropdown ? () => setServicesOpen(true) : undefined}
                  onMouseLeave={hasDropdown ? () => setServicesOpen(false) : undefined}
                >
                  {hasDropdown ? (
                    <>
                      <div className="relative flex items-start justify-center nav-compact:w-full nav-compact:items-center nav-compact:justify-between">
                        <a
                          href={'#/' + path}
                          onClick={closeMenu}
                          aria-current={currentPage === path ? 'page' : undefined}
                          className={`
                            flex flex-col items-center justify-start gap-[5px] min-h-[55px]
                            [padding:5px_22px_4px_clamp(10px,1vw,16px)] text-[length:.875rem] font-[750]
                            leading-[20px] whitespace-nowrap transition-colors
                            ${isCurrent ? 'text-primary-deep' : 'text-heading hover:text-primary-deep'}
                            [&:is(:hover,:focus-visible)_.nav-sun]:text-primary [&:is(:hover,:focus-visible)_.nav-sun]:bg-[#fff1ef]
                            [&:is(:hover,:focus-visible)_.nav-sun]:shadow-[0_0_0_3px_#c0020f14]
                            nav-compact:flex-1 nav-compact:flex-row nav-compact:min-h-11 nav-compact:px-[7px] nav-compact:gap-2 nav-compact:text-[length:.92rem]
                          `}
                        >
                          <span>{shortLabels[path] || name}</span>
                          <span className="nav-sun grid place-items-center flex-none w-5 h-5 rounded-full text-[#a25853] bg-white nav-compact:hidden" aria-hidden="true">
                            <Sun size={14} strokeWidth={1.85} />
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((open) => !open)}
                          aria-expanded={servicesOpen}
                          aria-controls="services-submenu"
                          aria-label="Toggle services submenu"
                          className={`
                            absolute right-0 top-[4px] grid h-6 w-5 place-items-center rounded text-heading transition-colors
                            hover:bg-[#fff1ef] hover:text-primary-deep
                            nav-compact:static nav-compact:h-9 nav-compact:w-9 nav-compact:border nav-compact:border-[var(--brand-line)]
                          `}
                        >
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-primary-deep' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {servicesOpen && (
                        <div
                          id="services-submenu"
                          className={`
                            absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2
                            nav-compact:static nav-compact:translate-x-0 nav-compact:pt-1
                          `}
                        >
                          <ul className={`
                            min-w-[268px] rounded-xl border border-[var(--brand-line)] bg-white p-2
                            shadow-[0_14px_34px_#28191916]
                            nav-compact:min-w-0 nav-compact:grid nav-compact:grid-cols-2 nav-compact:gap-1 nav-compact:bg-surface nav-compact:shadow-none
                          `}>
                            {children.map((child) => {
                              const ChildIcon = serviceIcons[child.icon] || Sun;
                              const childActive = currentPage === child.path;
                              return (
                                <li key={child.path}>
                                  <a
                                    href={'#/' + child.path}
                                    onClick={closeMenu}
                                    aria-current={childActive ? 'page' : undefined}
                                    className={`
                                      flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[length:.86rem] font-bold transition-colors
                                      ${childActive
                                        ? 'bg-[#fff1ef] text-primary-deep'
                                        : 'text-heading hover:bg-[#fff1ef] hover:text-primary-deep'}
                                    `}
                                  >
                                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                                      <ChildIcon size={15} strokeWidth={1.85} aria-hidden="true" />
                                    </span>
                                    <span className="leading-snug">{child.name}</span>
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <a href={'#/' + path} onClick={closeMenu} aria-current={currentPage === path ? 'page' : undefined}>
                      <span>{shortLabels[path] || name}</span>
                      <span className="nav-sun grid place-items-center flex-none w-5 h-5 rounded-full text-[#a25853] bg-white" aria-hidden="true"><Sun size={14} strokeWidth={1.85} /></span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <a className={`
            relative isolate inline-flex items-center justify-center gap-[9px] min-h-11 flex-none whitespace-nowrap
            [padding:6px_15px_6px_8px] border-0 rounded-lg overflow-hidden
            [background:linear-gradient(115deg,#37292b,#211b1c_65%,#292022)] text-white text-[length:.875rem]
            font-extrabold shadow-[0_3px_10px_#26171826,inset_0_1px_0_#ffffff21]
            [&:is(:hover,:focus-visible)]:[background:linear-gradient(115deg,#493236,#292022_74%)]
            motion-safe:before:content-[''] motion-safe:before:absolute motion-safe:before:z-[-1]
            motion-safe:before:[inset:0]
            motion-safe:before:[background:linear-gradient(108deg,transparent_28%,#ffd2a84d_48%,#fff8e427_54%,transparent_71%)]
            motion-safe:before:[transform:translateX(-105%)] motion-safe:before:pointer-events-none
            motion-safe:after:content-[''] motion-safe:after:absolute motion-safe:after:z-[-1] motion-safe:after:[inset:0]
            motion-safe:after:[background:linear-gradient(108deg,transparent_28%,#ffd2a84d_48%,#fff8e427_54%,transparent_71%)]
            motion-safe:after:[transform:translateX(-105%)] motion-safe:after:pointer-events-none
            motion-safe:before:animate-nav-quote-sweep
            motion-safe:[&:is(:hover,:focus-visible)::after]:[transform:translateX(105%)]
            motion-safe:[&:is(:hover,:focus-visible)::after]:[transition:transform_.85s_ease-out] nav-compact:flex
            nav-compact:w-full nav-compact:mt-[9px]
          `} href={quoteFormHash} aria-haspopup="dialog" onClick={() => {
            if (mobileOpen) menuButton.current?.focus();
            closeMenu();
          }}>
            <span className="grid place-items-center w-7 h-7 rounded-[5px] text-[#ffd2a8] bg-[#fff3e31a]" aria-hidden="true"><Zap size={16} strokeWidth={1.8} /></span>
            <span>Request a Quote</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
