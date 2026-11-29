import React, { useState } from 'react';
import Container from '../common/Container';
import {
  Coins,
  BadgePercent,
  CheckCircle2,
} from 'lucide-react';

/**
 * CapexVsOpexSection (Section 05)
 *
 * Clean, visual comparison of CAPEX vs OPEX with high-res imagery.
 * Concise, uncluttered, and directly focused on the core financial differences.
 */
export default function CapexVsOpexSection({ onNavigate: _onNavigate } = {}) {
  const [model, setModel] = useState('capex'); // 'capex' | 'opex'

  const models = [
    {
      id: 'capex',
      title: 'Rooftop Solar – CAPEX Model',
      desc: 'Under the CAPEX model, Volga Solar Solutions designs and installs rooftop solar systems where the customer owns the asset and benefits from long-term energy savings.',
      icon: Coins,
      accentBg: 'bg-[#C0020F]/15 text-[#C0020F]',
      activeBorder: 'border-[#C0020F]/90 shadow-[0_0_24px_rgba(192,2,15,0.25)]',
      indicatorGrad: 'from-[#C0020F] to-[#E25121]',
      pointColor: 'text-[#C0020F]',
      image: '/images/capex-model.jpg',
      imageAlt: 'CAPEX Rooftop Solar Facility Asset',
      badge: 'ASSET OWNERSHIP',
      points: [
        'Reduced electricity costs',
        'Attractive long-term return on investment',
        'Clean and sustainable energy generation & cost stability',
      ],
      ctaPage: 'rooftop-capex',
    },
    {
      id: 'opex',
      title: 'Rooftop Solar – OPEX Model',
      desc: 'The OPEX model allows businesses to adopt solar power without investing capital in the solar installation. Volga installs and owns the plant while the customer purchases electricity generated.',
      icon: BadgePercent,
      accentBg: 'bg-[#19ABCF]/15 text-[#19ABCF]',
      activeBorder: 'border-[#19ABCF]/90 shadow-[0_0_24px_rgba(25,171,207,0.28)]',
      indicatorGrad: 'from-[#19ABCF] to-[#E25121]',
      pointColor: 'text-[#19ABCF]',
      image: '/images/opex-model.jpg',
      imageAlt: 'OPEX RESCO Solar Operations & Maintenance',
      badge: 'ZERO INVESTMENT',
      points: [
        'No upfront investment (zero capital required)',
        'Immediate electricity cost savings',
        'Zero maintenance responsibility & predictable long-term costs',
      ],
      ctaPage: 'rooftop-opex',
    },
  ];

  const active = models.find((m) => m.id === model) || models[0];

  return (
    <section
      id="capex-vs-opex"
      className="relative py-14 sm:py-18 lg:py-20 bg-[#070A0F] text-white overflow-hidden"
    >
      {/* Background Subtle Ambient Glows */}
      <div className={`
        absolute inset-0 [background-size:48px_48px]
        [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
        opacity-30 pointer-events-none
      `} />
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#C0020F]/15 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-[#19ABCF]/12 blur-[150px] pointer-events-none rounded-full" />

      <Container size="2xl" className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            Rooftop Solar:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0020F] via-[#E25121] to-[#19ABCF]">
              CAPEX vs. OPEX
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Solar rooftop is not a requirement but an essential for reduced power bills. Choose full asset ownership or zero-investment solar power solutions.
          </p>
        </div>

        {/* Side-by-Side: Cards on Left, Image Showcase on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left: Model Selector Cards */}
          <div className="lg:col-span-5 space-y-4">
            {models.map((m) => {
              const isActive = model === m.id;
              const Icon = m.icon;

              return (
                <div
                  key={m.id}
                  onClick={() => setModel(m.id)}
                  className={`relative p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${isActive
                    ? `bg-[#0E131F]/95 ${m.activeBorder}`
                    : 'bg-[#0B0F17]/60 border-white/10 hover:border-white/20 hover:bg-[#0E131F]/70'
                    }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isActive ? m.accentBg : 'bg-white/5 text-slate-400'
                        }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className={`text-base font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                          {m.title}
                        </h3>
                      </div>

                      <p className="text-xs text-slate-400 mb-3 leading-relaxed">
                        {m.desc}
                      </p>

                      <div className="space-y-1.5 pt-1 border-t border-white/5">
                        {m.points.map((pt, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 ${isActive ? m.pointColor : 'text-slate-500'
                                }`}
                            />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {isActive && (
                    <div className={`absolute left-0 top-3 bottom-3 w-1.5 rounded-r-full bg-gradient-to-b ${m.indicatorGrad}`} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Photographic Image Viewport */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 bg-[#0B0F17] shadow-[0_20px_50px_rgba(0,0,0,0.8)]">

              {/* 16:9 Image Viewport with Dynamic Transition */}
              <div className="relative w-full aspect-video bg-[#070A0F] overflow-hidden">
                  <div
                    key={model}
                    className="motion-safe:animate-reveal-frame absolute inset-0"
                  >
                    <img
                      src={active.image}
                      alt={active.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />

                    {/* Gradient Vignette for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070A0F] via-[#070A0F]/30 to-transparent" />
                  </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side Benefits Table (4 Rows) */}
        <div className="mt-10 sm:mt-12 rounded-2xl border border-white/10 bg-[#0B0F17]/80 backdrop-blur-xl p-4 sm:p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[11px]">
                  <th className="py-2.5 px-3 w-1/4">Key Comparison</th>
                  <th className="py-2.5 px-3 w-[37.5%] text-[#C0020F] font-bold">
                    CAPEX Model
                  </th>
                  <th className="py-2.5 px-3 w-[37.5%] text-[#19ABCF] font-bold">
                    OPEX Model
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  {
                    feature: 'Initial Investment',
                    capex: 'Customer owns the asset with attractive long-term ROI',
                    opex: 'No upfront investment (zero-investment solar solution)',
                  },
                  {
                    feature: 'Plant Ownership',
                    capex: 'Customer owns the asset; Volga delivers end-to-end EPC',
                    opex: 'Volga Solar Solutions installs, owns, and operates the system',
                  },
                  {
                    feature: 'Electricity Cost Impact',
                    capex: 'Reduced electricity costs with clean energy cost stability',
                    opex: 'Immediate electricity cost savings & predictable electricity costs',
                  },
                  {
                    feature: 'Maintenance & Responsibility',
                    capex: 'End-to-end EPC engineering and high-quality equipment',
                    opex: 'Zero maintenance responsibility for the customer',
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-3 font-semibold text-slate-200">
                      {row.feature}
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C0020F] shrink-0" />
                        <span>{row.capex}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#19ABCF] shrink-0" />
                        <span>{row.opex}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </Container>
    </section>
  );
}
