import { pageWidth, eyebrow, button, outlineButton } from '../../styles/volga';
import { quoteFormHash } from '../../data/navigation';

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#141111] text-white min-h-[clamp(480px,74vh,680px)] flex items-center"
      aria-labelledby="home-title"
    >
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center pointer-events-none"
        autoPlay
        loop
        muted
        playsInline
        poster="/videos/hero-poster.jpg"
        aria-hidden="true"
      >
        <source src="/videos/heroBG.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120e0ecc] via-[#120e0ea6] to-[#120e0e73] pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`
          ${pageWidth} py-[clamp(48px,7vw,92px)] [&_h1]:text-white [&_h1]:text-[length:var(--hero-title-size)]
          [&_h1]:font-extrabold [&_h1]:leading-[1.15] [&_h1]:tracking-[-.04em] [&_h1]:[text-wrap:initial]
          [&_h1_span]:block [&_h1_span]:text-primary compact:py-[44px]
          compact:[&_h1]:text-[length:clamp(1.9rem,6.8vw,2.7rem)]
        `}
      >
        <div
          className={`
            max-w-[62ch] [&>p:not(.brand-kicker)]:text-[#f2ebea] [&>p:not(.brand-kicker)]:leading-[1.72]
            [&>p:not(.brand-kicker)]:[margin:17px_0_24px] [&>p:not(.brand-kicker)]:max-w-[52ch]
            [&>p:not(.brand-kicker)]:text-[length:clamp(1rem,1.16vw,1.12rem)]
          `}
        >
          <p className={`${eyebrow} !text-[#ff9b95]`}>Volga Solar Solutions</p>
          <h1 id="home-title ">
            Reliable Renewable <span className='text-primary'>Energy Solutions</span>
          </h1>
          <p>
            Volga Solar Solutions is a renewable energy services company specialising in solar asset management, rooftop
            solar solutions, and battery energy storage systems (BESS).
          </p>
        </div>
      </div>
    </section>
  );
}
