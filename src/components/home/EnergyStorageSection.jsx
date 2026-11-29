import React from 'react';
import Container from '../common/Container';
import {
  BatteryCharging,
  Zap,
  ArrowRight,
} from 'lucide-react';

/**
 * EnergyStorageSection (Section 04)
 *
 * Battery Energy Storage: Battery charges from solar surplus and powers facility.
 * Simple, meaningful layout:
 * - Top: Centered section heading matching Volga home sections
 * - Left: Compact, photographic BESS installation image
 * - Right: Clear narrative, concise key benefits, and direct navigation
 */
export default function EnergyStorageSection({ onNavigate }) {
  return (
    <section
      id="energy-storage"
      className="relative py-14 sm:py-18 lg:py-20 bg-[#070A0F] text-white overflow-hidden"
    >
      {/* Background Architectural Blueprint & Ambient Glows */}
      <div className={`
        absolute inset-0 [background-size:48px_48px]
        [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
        opacity-30 pointer-events-none
      `} />
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-[#C0020F]/15 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-[#19ABCF]/12 blur-[150px] pointer-events-none rounded-full" />

      <Container size="2xl" className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* TOP: Section Header                                            */}
        {/* ============================================================== */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-extrabold tracking-tight text-white mb-3">
            BATTERY ENERGY STORAGE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0020F] via-[#E25121] to-[#19ABCF]">
              (BESS)
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Battery Energy Storage Systems play a critical role in enabling the integration of renewable energy into modern power systems.
          </p>
        </div>

        {/* ============================================================== */}
        {/* CONTENT: Compact Image + Clean Value Points                    */}
        {/* ============================================================== */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* LEFT: Compact Photographic Image (Decreased Size) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group max-w-md mx-auto">
              {/* Luxury Ambient Glow Behind Visual Box */}
              <div className={`
                absolute -inset-1 bg-gradient-to-r from-[#C0020F]/20 via-[#E25121]/20 to-[#19ABCF]/20 rounded-2xl blur-lg
                opacity-75 pointer-events-none
              `} />

              {/* Viewport Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0F17] shadow-[0_16px_40px_rgba(0,0,0,0.7)]">
                {/* Compact Aspect Ratio Photographic Image */}
                <div className="relative w-full aspect-[4/3] bg-[#070A0F] overflow-hidden">
                  <img
                    src="/images/bess-storage-system.jpg"
                    alt="Volga BESS Commercial Battery Energy Storage Installation"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Gradient Vignette for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A0F]/80 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Simple, Meaningful Points & CTA */}
          <div className="lg:col-span-7 space-y-5 text-left order-1 lg:order-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                Design, Integration &amp; Management of BESS
              </h3>
              <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
                Volga Solar Solutions provides solutions for the design, integration, and management of battery energy storage systems, supporting renewable integration and grid reliability.
              </p>
            </div>

            {/* 2 Simple Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#0B0F17]/75 border border-white/10 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E25121]/15 text-[#E25121] flex items-center justify-center shrink-0">
                  <BatteryCharging className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Renewable Energy Integration
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                    Energy storage solutions supporting renewable integration and grid stabilization with uninterrupted power.
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F17]/75 border border-white/10 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#19ABCF]/15 text-[#19ABCF] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Peak Load Management &amp; Backup
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                    Delivers backup power solutions, peak load management, and advanced monitoring and control systems.
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Navigation Button */}
            <div className="pt-2">
              <button
                onClick={() => onNavigate && onNavigate('bess')}
                className={`
                  inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C0020F]
                  to-[#E25121] text-white font-bold text-sm shadow-[0_0_20px_rgba(192,2,15,0.3)]
                  hover:shadow-[0_0_28px_rgba(226,81,33,0.4)] transition-all duration-300
                `}
              >
                <span>Explore Battery Storage (BESS)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
