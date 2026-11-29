import React, { useState, useEffect } from 'react';
import Container from '../common/Container';
import {
  Sun,
  BatteryCharging,
  Coins,
  BadgePercent,
  Building2,
  ArrowRight,
} from 'lucide-react';

/**
 * ConnectedEcosystemSection (Section 05)
 *
 * Full-screen interconnected energy and financing ecosystem:
 * - Full-width interactive microgrid canvas with flowing energy and financing conduits
 * - Strictly 4 core pillars: Solar, BESS, CAPEX, OPEX converging on your facility
 * - Clean, punchy cards below explaining simply and clearly what Volga will do
 */
export default function ConnectedEcosystemSection({ onNavigate }) {
  const [selectedPillar, setSelectedPillar] = useState('all'); // 'all' | 'solar' | 'bess' | 'capex' | 'opex'
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const pillars = [
    {
      id: 'solar',
      name: 'Solar Asset Management',
      short: 'Asset Mgmt',
      tag: 'PERFORMANCE',
      icon: Sun,
      color: '#E25121',
      indicatorClass: 'bg-accent',
      accentBg: 'bg-[#E25121]/15 text-[#E25121]',
      borderActive: 'border-[#E25121]/90 shadow-[0_0_24px_rgba(226,81,33,0.3)]',
      x: 220,
      y: 160,
      summary: 'We help businesses and asset owners maximise renewable energy performance through engineering expertise, operational excellence, and performance-driven management.',
      page: 'asset-management',
    },
    {
      id: 'bess',
      name: 'Battery Energy Storage',
      short: 'BESS',
      tag: 'ENERGY STORAGE',
      icon: BatteryCharging,
      color: '#19ABCF',
      indicatorClass: 'bg-secondary',
      accentBg: 'bg-[#19ABCF]/15 text-[#19ABCF]',
      borderActive: 'border-[#19ABCF]/90 shadow-[0_0_24px_rgba(25,171,207,0.3)]',
      x: 220,
      y: 440,
      summary: 'Energy storage solutions supporting renewable integration, peak load management, backup power, and modern grid reliability.',
      page: 'bess',
    },
    {
      id: 'capex',
      name: 'Rooftop Solar – CAPEX',
      short: 'CAPEX',
      tag: 'ASSET OWNERSHIP',
      icon: Coins,
      color: '#C0020F',
      indicatorClass: 'bg-primary',
      accentBg: 'bg-[#C0020F]/15 text-[#C0020F]',
      borderActive: 'border-[#C0020F]/90 shadow-[0_0_24px_rgba(192,2,15,0.3)]',
      x: 980,
      y: 160,
      summary: 'End-to-end EPC services for commercial and industrial rooftop solar installations where customer owns the asset and benefits from long-term energy savings.',
      page: 'rooftop-capex',
    },
    {
      id: 'opex',
      name: 'Rooftop Solar – OPEX',
      short: 'OPEX',
      tag: 'ZERO INVESTMENT',
      icon: BadgePercent,
      color: '#19ABCF',
      indicatorClass: 'bg-secondary',
      accentBg: 'bg-[#19ABCF]/15 text-[#19ABCF]',
      borderActive: 'border-[#19ABCF]/90 shadow-[0_0_24px_rgba(25,171,207,0.3)]',
      x: 980,
      y: 440,
      summary: 'Zero-investment solar power solutions enabling businesses to adopt renewable energy with predictable electricity costs and zero maintenance responsibility.',
      page: 'rooftop-opex',
    },
  ];

  const flowOffset = (tick * 3.5) % 80;

  return (
    <section
      id="connected-ecosystem"
      className="relative py-12 sm:py-16 lg:py-20 bg-[#070A0F] text-white overflow-hidden"
    >
      {/* Background Architectural Blueprint & Ambient Lighting */}
      <div className={`
        absolute inset-0 [background-size:48px_48px]
        [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
        opacity-35 pointer-events-none
      `} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#C0020F]/15 blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#19ABCF]/12 blur-[160px] pointer-events-none rounded-full" />

      <Container size="2xl" className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* ============================================================== */}
        {/* 1. SECTION HEADER                                              */}
        {/* ============================================================== */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3">
            Integrated Renewable{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0020F] via-[#E25121] to-[#19ABCF]">
              Energy Services
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Volga Solar Solutions provides integrated renewable energy services across the lifecycle of solar power assets, enhancing plant performance, operational reliability, and long-term asset value.
          </p>
        </div>

        {/* ============================================================== */}
        {/* 2. COMPACT ANIMATION CANVAS                                    */}
        {/* ============================================================== */}
        <div className="relative max-w-4xl mx-auto mb-10 sm:mb-12">
          {/* Ambient Glow behind canvas */}
          <div className={`
            absolute -inset-1 bg-gradient-to-r from-[#C0020F]/20 via-[#E25121]/20 to-[#19ABCF]/20 rounded-2xl blur-lg
            opacity-60 pointer-events-none
          `} />

          {/* Main Viewport */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0F17] shadow-[0_15px_40px_rgba(0,0,0,0.8)] select-none">
            <div className="relative w-full aspect-[2/1] sm:aspect-[2.2/1] max-h-[360px] sm:max-h-[400px] bg-[#070A0F] overflow-hidden">
              <svg viewBox="0 0 1200 600" className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="ecoHubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C0020F" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#E25121" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#070A0F" stopOpacity="0" />
                  </radialGradient>

                  <filter id="ecoNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Digital Blueprint Background Grid */}
                <g stroke="#1E293B" strokeWidth="0.8" opacity="0.35">
                  {Array.from({ length: 17 }).map((_, i) => (
                    <line key={`vx-${i}`} x1={i * 75} y1="0" x2={i * 75} y2="600" strokeDasharray="3 4" />
                  ))}
                  {Array.from({ length: 9 }).map((_, i) => (
                    <line key={`hy-${i}`} x1="0" y1={i * 75} x2="1200" y2={i * 75} strokeDasharray="3 4" />
                  ))}
                </g>

                {/* Central Concentric Energy Pulse Rings around Enterprise */}
                <circle cx="600" cy="300" r="260" fill="none" stroke="#19ABCF" strokeWidth="1" strokeDasharray="4 8" opacity="0.25" />
                <circle cx="600" cy="300" r="180" fill="none" stroke="#E25121" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.35" />
                <circle cx="600" cy="300" r="220" fill="url(#ecoHubGlow)" />

                {/* 4 Connected Conduits (Beziers to Center 600, 300) */}
                {pillars.map((p) => {
                  const isHighlighted = selectedPillar === 'all' || selectedPillar === p.id;
                  const isLeft = p.x < 600;
                  const isTop = p.y < 300;

                  // Smooth S-curve to central hub
                  const ctrlX1 = isLeft ? p.x + 160 : p.x - 160;
                  const ctrlY1 = p.y;
                  const ctrlX2 = isLeft ? 520 : 680;
                  const ctrlY2 = isTop ? 240 : 360;

                  const pathD = `M ${p.x} ${p.y} C ${ctrlX1} ${ctrlY1}, ${ctrlX2} ${ctrlY2}, 600 300`;

                  return (
                    <g key={`conduit-${p.id}`}>
                      {/* Base Track */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isHighlighted ? p.color : '#1E293B'}
                        strokeWidth={isHighlighted ? '3.5' : '1.5'}
                        strokeOpacity={isHighlighted ? '0.75' : '0.25'}
                      />

                      {/* Animated Flowing Pulse Stream */}
                      {isHighlighted && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="4"
                          strokeDasharray="14 28"
                          strokeDashoffset={-flowOffset}
                          strokeLinecap="round"
                          filter="url(#ecoNeonGlow)"
                        />
                      )}
                    </g>
                  );
                })}

                {/* 4 SATELLITE PILLAR NODES */}
                {pillars.map((p) => {
                  const isSelected = selectedPillar === p.id;
                  const isDimmed = selectedPillar !== 'all' && !isSelected;
                  const Icon = p.icon;

                  return (
                    <g
                      key={`pillar-node-${p.id}`}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => setSelectedPillar(selectedPillar === p.id ? 'all' : p.id)}
                      opacity={isDimmed ? 0.35 : 1}
                    >
                      {/* Outer Glow Halo */}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isSelected ? 58 : 46}
                        fill="#0B0F17"
                        stroke={isSelected ? '#FFFFFF' : p.color}
                        strokeWidth={isSelected ? 3 : 1.8}
                        filter="url(#ecoNeonGlow)"
                      />

                      {/* Inner Ring */}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isSelected ? 44 : 35}
                        fill="#0E131F"
                        stroke={p.color}
                        strokeWidth="1"
                        strokeDasharray={isSelected ? '4 3' : 'none'}
                      />

                      {/* Icon Container */}
                      <g transform={`translate(${p.x - 14}, ${p.y - 14})`}>
                        <Icon size={28} color={isSelected ? '#FFFFFF' : p.color} strokeWidth={2.2} />
                      </g>

                      {/* Node Text Label */}
                      <text
                        x={p.x}
                        y={p.y > 300 ? p.y + 64 : p.y - 54}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="14"
                        fontWeight="bold"
                        fontFamily="monospace"
                        letterSpacing="0.04em"
                      >
                        {p.short ? p.short.toUpperCase() : p.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* CENTRAL HUB: YOUR FACILITY / VOLGA ECOSYSTEM (600, 300) */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedPillar('all')}
                >
                  {/* Outer Core */}
                  <circle cx="600" cy="300" r="82" fill="#0B0F17" stroke="#C0020F" strokeWidth="2.8" />
                  <circle cx="600" cy="300" r="70" fill="#0E131F" stroke="#E25121" strokeWidth="1.2" strokeDasharray="5 4" />
                  <circle cx="600" cy="300" r="58" fill="#18080C" />

                  {/* Factory / Enterprise Icon */}
                  <g transform={`translate(585, 275)`}>
                    <Building2 size={30} color="#C0020F" strokeWidth={2} />
                  </g>

                  {/* Center Text */}
                  <text x="600" y="325" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold" fontFamily="monospace">
                    VOLGA
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. FOUR CLEAR CARDS MATCHING THE ANIMATION                     */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {pillars.map((p) => {
            const isSelected = selectedPillar === p.id;
            const Icon = p.icon;

            return (
              <div
                key={p.id}
                onClick={() => setSelectedPillar(p.id)}
                className={`relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${isSelected
                  ? `bg-[#0E131F]/95 ${p.borderActive}`
                  : 'bg-[#0B0F17]/65 border-white/10 hover:border-white/20 hover:bg-[#0E131F]/75'
                  }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${p.accentBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {p.tag && (
                      <span className="text-[10px] font-mono uppercase font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {p.tag}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white mb-2">
                    {p.name}
                  </h3>

                  {/* What Volga Will Do (Simple & Punchy) */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {p.summary}
                  </p>
                </div>

                {/* Outcome Benefit & Action */}
                <div className="pt-3 border-t border-white/5 mt-auto">

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onNavigate) onNavigate(p.page);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-white font-semibold hover:text-[#19ABCF] transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Active Indicator Bar */}
                {isSelected && (
                  <div
                    className={`absolute left-0 top-3 bottom-3 w-1.5 rounded-r-full ${p.indicatorClass}`}
                  />
                )}
              </div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}
