export const pageWidth = `
  w-[min(100%_-_64px,1180px)] mx-auto nav-compact:w-[min(100%_-_48px,1180px)] compact:w-[calc(100%_-_32px)]
`.trim()

export const sectionSpacing = `
  py-[clamp(43px,5.5vw,74px)] [&_h1]:text-heading [&_h1]:text-[length:var(--page-title-size)]
  [&_h1]:font-extrabold [&_h1]:leading-[1.15] [&_h1]:tracking-[-.04em] [&_h1]:text-balance [&_h2]:text-heading
  [&_h2]:text-[length:var(--section-title-size)] [&_h2]:font-extrabold [&_h2]:leading-[1.15]
  [&_h2]:tracking-[-.04em] [&_h2]:text-balance [&_h2_span]:text-primary [&_p:not(.brand-kicker)]:text-copy
  [&_p:not(.brand-kicker)]:leading-[1.72] compact:py-[42px]
`.trim()

export const eyebrow = `
  brand-kicker flex items-center gap-2.5 mb-3.5 text-primary text-[length:.78rem] font-extrabold
  tracking-[.14em] uppercase before:content-[''] before:w-[23px] before:h-0.5 before:bg-current
`.trim()

const buttonLayout = `
  inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-md border px-[17px] py-[9px]
  text-[length:.9rem] font-extrabold leading-[1.2] no-underline transition-colors duration-200
`.trim()

export const button = `${buttonLayout} border-primary bg-primary text-white hover:border-primary-deep hover:bg-primary-deep`

export const outlineButton = `${buttonLayout} border-[#d9d3d1] bg-white text-heading hover:border-[#e6a7ad] hover:bg-[#fdf2f3] hover:text-primary-deep`

export const textLink = `
  text-primary-deep font-[750] underline [text-underline-offset:4px]
`.trim()

export const detailSection = `
  detail-section py-[clamp(43px,5.5vw,74px)] [&_h2]:text-heading [&_h2]:text-[length:var(--section-title-size)]
  [&_h2]:font-extrabold [&_h2]:leading-[1.15] [&_h2]:tracking-[-.04em] [&_h2]:text-balance
  [&_:is(h3,h4):not(.text-base)]:text-[length:clamp(1.03rem,1.28vw,1.15rem)] compact:py-[42px]
`.trim()

export const detailCard = `
  relative [padding:clamp(17px,2vw,24px)] overflow-hidden [border:1px_solid_var(--brand-line)] rounded-[10px]
  bg-white shadow-[0_5px_14px_#31191908] transition-[translate,box-shadow,border-color] duration-[250ms]
  before:content-['']
  before:absolute before:[inset:0_0_auto] before:h-0.5 before:[transform:scaleX(0)] before:origin-left
  before:[background:linear-gradient(90deg,var(--brand-red),#e89144)] before:[transition:transform_.35s_ease]
  hover:border-[#e0b3b1] hover:shadow-[0_10px_24px_#31191916] [&:hover::before]:[transform:scaleX(1)]
`.trim()

export const blueprint = `
  [background-size:40px_40px]
  [background-image:linear-gradient(to_right,rgba(192,2,15,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(192,2,15,0.08)_1px,transparent_1px)]
`.trim()

export const sectionBar = `
  section-bar flex items-end justify-between gap-[18px] mb-[25px] compact:items-start compact:flex-col
  compact:gap-[13px]
`.trim()

export const heroStepDuration = 5400
