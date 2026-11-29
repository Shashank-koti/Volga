import plugin from 'tailwindcss/plugin.js';
import { heroStepDuration } from './src/styles/volga.js';

﻿/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C0020F',
          dark: '#96010B',
          light: '#E61E2C',
        },
        secondary: {
          DEFAULT: '#19ABCF',
          dark: '#1387A3',
          light: '#42C4E5',
        },
        accent: {
          DEFAULT: '#E25121',
          dark: '#B73D15',
          light: '#EA724A',
        },
        heading: '#171616',
        body: '#252222',
        copy: '#565152',
        'primary-deep': '#95000a',
        muted: '#625d5d',
        background: '#FFFFFF',
        surface: '#F7F5F4',
        dark: {
          DEFAULT: '#0B0F17',
          900: '#05070B',
          800: '#0B0F17',
          700: '#141A26',
          600: '#1F283A',
        },
        border: '#E6E1DF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        md: ['1rem', { lineHeight: '1.5rem' }],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(0, 0, 0, 0.04)',
        'premium': '0 10px 30px -10px rgba(17, 24, 39, 0.08)',
        'elevated': '0 20px 40px -15px rgba(17, 24, 39, 0.12)',
        'glow-red': '0 0 25px -5px rgba(192, 2, 15, 0.35)',
        'glow-blue': '0 0 25px -5px rgba(25, 171, 207, 0.35)',
        'glow-accent': '0 0 25px -5px rgba(226, 81, 33, 0.35)',
      },
      animation: {
        "reveal-up": "reveal-up .7s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-small": "reveal-small .7s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-left": "reveal-left .7s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-right": "reveal-right .7s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-scale": "reveal-scale .3s cubic-bezier(.22, 1, .36, 1) backwards",
        "quote-intro": "quote-intro 2s ease-in-out both",
        "quote-sunrise": "quote-sunrise .88s cubic-bezier(.22, 1, .36, 1) both",
        "quote-sunbeams": "quote-sunbeams .94s .16s ease-out both",
        "quote-panel-charge": "quote-panel-charge .82s .38s ease-in-out both",
        "quote-energy-path": "quote-energy-path .65s .86s ease-out both",
        "quote-charge-fill": "quote-charge-fill .34s 1.38s ease-out both",
        "quote-charge-flare": "quote-charge-flare .47s 1.4s ease-out both",
        "reveal-frame": "reveal-frame .3s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-fade": "reveal-fade .22s cubic-bezier(.22, 1, .36, 1) backwards",
        "reveal-drawer": "reveal-drawer .35s cubic-bezier(.22, 1, .36, 1) backwards",
        "nav-solar-flow": "nav-solar-flow 1.25s linear infinite",
        "nav-quote-sweep": "nav-quote-sweep .95s .36s ease-out both",
        "hero-drift": "hero-drift var(--hero-step-time) ease-out both paused",
        "hero-current": "hero-current 2.1s linear infinite",
        "hero-export-signal": "hero-export-signal 2.1s ease-out infinite",
        "hero-progress": `hero-progress ${heroStepDuration}ms linear both`,
        "hero-caption-in": "hero-caption-in .36s ease-out both",
        "sunlight-beam": "sunlight-beam 1.25s cubic-bezier(.42, 0, .24, 1) var(--sunlight-delay, 0s) both",
        "service-copy-in": "service-copy-in .58s ease-out calc(var(--sunlight-delay, 0s) + .24s) both",
        "sunlight-mask": "sunlight-mask 1.25s cubic-bezier(.42, 0, .24, 1) var(--sunlight-delay, 0s) both",
        "sunlight-fade": "sunlight-fade 1.25s ease-out var(--sunlight-delay, 0s) both",
        "diagram-pulse": "diagram-pulse 1.55s ease-out infinite",
        "diagram-flow": "diagram-flow 3.2s linear infinite",
        "diagram-accent": "diagram-accent 1.6s ease-in-out infinite",
        "solar-illumination": "solar-illumination 2s ease-in-out both",
        "approach-flow-x": "approach-flow-x .98s ease-out both",
        "approach-flow-y": "approach-flow-y .5s ease-out var(--step-delay, 0s) both",
        "approach-accent": "approach-accent .65s ease-out var(--step-delay, 0s) both",
        "nav-panel-in": "nav-panel-in .22s ease-out both",
        "scene-scan": "scene-scan 1.7s ease-in-out both",
        "scene-tile-bed": "scene-tile-bed .85s var(--scene-delay) ease both",
        "scene-place-panel": "scene-place-panel .85s var(--scene-delay) cubic-bezier(.24, .7, .32, 1) both",
        "scene-panel-edge": "scene-panel-edge .85s var(--scene-delay) ease both",
        "scene-cable": "scene-cable 2.65s ease both",
        "scene-flow": "scene-flow 2s .18s ease-in-out both",
        "scene-light": "scene-light 1.4s var(--scene-delay) ease both",
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'flow-line': 'flowLine 3s linear infinite',
        'radar-ping': 'radarPing 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        "reveal-up": {"from":{"opacity":"0","transform":"translateY(30px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
        "reveal-small": {"from":{"opacity":"0","transform":"translateY(12px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
        "reveal-left": {"from":{"opacity":"0","transform":"translateX(-30px)"},"to":{"opacity":"1","transform":"translateX(0)"}},
        "reveal-right": {"from":{"opacity":"0","transform":"translateX(30px)"},"to":{"opacity":"1","transform":"translateX(0)"}},
        "reveal-scale": {"from":{"opacity":"0","transform":"scale(.95)"},"to":{"opacity":"1","transform":"scale(1)"}},
        "quote-intro": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "12%, 88%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-5px)" },
        },
        "quote-sunrise": {
          from: { opacity: "0", transform: "translateY(55px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "quote-sunbeams": {
          "0%, 100%": { opacity: "0" },
          "26%, 60%": { opacity: "1" },
        },
        "quote-panel-charge": {
          from: { transform: "translateX(-98px)" },
          to: { transform: "translateX(282px)" },
        },
        "quote-energy-path": {
          from: { strokeDashoffset: "1" },
          to: { strokeDashoffset: "0" },
        },
        "quote-charge-fill": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        "quote-charge-flare": {
          "0%": { opacity: "0", transform: "scale(.4)" },
          "36%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scale(1.35)" },
        },
        "reveal-frame": {"from":{"opacity":"0","transform":"scale(1.02)"},"to":{"opacity":"1","transform":"scale(1)"}},
        "reveal-fade": {"from":{"opacity":"0"},"to":{"opacity":"1"}},
        "reveal-drawer": {"from":{"transform":"translateX(100%)"},"to":{"transform":"translateX(0)"}},
        "nav-solar-flow": {"from":{"background-position":"0 0"},"to":{"background-position":"var(--flow-distance) 0"}},
        "nav-quote-sweep": {"to":{"transform":"translateX(105%)"}},
        "nav-panel-in": {"from":{"opacity":"0","transform":"translateY(-5px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
        "hero-drift": {"to":{"transform":"scale(1.05)"}},
        "hero-export-signal": {"0%, 78%":{"opacity":".65","transform":"scale(.7)"},"100%":{"opacity":"0","transform":"scale(1.65)"}},
        "hero-current": {"0%":{"stroke-dashoffset":"0","opacity":"0"},"13%, 87%":{"opacity":"1"},"100%":{"stroke-dashoffset":"-100","opacity":"0"}},
        "hero-progress": {"from":{"transform":"scaleX(0)"},"to":{"transform":"scaleX(1)"}},
        "hero-caption-in": {"from":{"opacity":".6","transform":"translateY(5px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
        "sunlight-mask": {"to":{"clip-path":"polygon(124% 0, 100% 0, 100% 100%, 102% 100%)","visibility":"hidden"}},
        "sunlight-beam": {"0%":{"opacity":"0","transform":"skewX(-18deg) translateX(0)"},"22%, 58%":{"opacity":".85"},"100%":{"opacity":"0","transform":"skewX(-18deg) translateX(320%)"}},
        "sunlight-fade": {"from":{"filter":"grayscale(.94)"},"to":{"filter":"none"}},
        "service-copy-in": {"from":{"opacity":".6","transform":"translateY(7px)"},"to":{"opacity":"1","transform":"translateY(0)"}},
        "diagram-pulse": {"0%":{"transform":"scale(.65)","opacity":"1"},"95%, 100%":{"transform":"scale(2.2)","opacity":"0"}},
        "diagram-flow": {"0%, 100%":{"opacity":"0"},"12%, 88%":{"opacity":".85"},"100%":{"stroke-dashoffset":"-100"}},
        "diagram-accent": {"0%, 100%":{"opacity":"0"},"45%, 65%":{"opacity":".8"}},
        "solar-illumination": {"0%":{"opacity":".14"},"46%":{"opacity":".7"},"100%":{"opacity":".32"}},
        "approach-flow-x": {"from":{"transform":"scaleX(0)"},"to":{"transform":"scaleX(1)"}},
        "approach-flow-y": {"from":{"transform":"scaleY(0)"},"to":{"transform":"scaleY(1)"}},
        "approach-accent": {"45%":{"background":"#fee1d6","border-color":"#dd7770","box-shadow":"0 0 0 6px #c0020f12"},"100%":{"box-shadow":"0 0 0 0 #c0020f00"}},
        "scene-scan": {"0%":{"opacity":"0"},"20%, 76%":{"opacity":"1"},"100%":{"opacity":"0","transform":"translateX(525px)"}},
        "scene-tile-bed": {"0%":{"opacity":".58"},"72%, 100%":{"opacity":"0"}},
        "scene-place-panel": {"0%":{"opacity":"0","transform":"translateY(-65px)"},"25%, 70%":{"opacity":"1"},"80%, 100%":{"opacity":"1","transform":"translateY(0)"}},
        "scene-panel-edge": {"0%, 32%":{"opacity":"0"},"72%":{"opacity":".9"},"100%":{"opacity":"0"}},
        "scene-cable": {"0%, 100%":{"opacity":"0"},"38%, 72%":{"opacity":".53"}},
        "scene-flow": {"0%":{"opacity":"0","stroke-dashoffset":"11"},"14%, 86%":{"opacity":"1"},"100%":{"opacity":"0","stroke-dashoffset":"-100"}},
        "scene-light": {"0%, 100%":{"opacity":"0"},"30%, 60%":{"opacity":".64"}},
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flowLine: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        radarPing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '50%': { transform: 'scale(1.5)', opacity: '0' },
          '100%': { transform: 'scale(0.95)', opacity: '0' },
        }
      }
    },
  },
  plugins: [
    plugin(({ addBase, addVariant }) => {
      addBase([
        {
          '@font-face': {
            fontFamily: '"Plus Jakarta Sans"',
            src: 'url("/fonts/plus-jakarta-sans.ttf") format("truetype")',
            fontStyle: 'normal',
            fontWeight: '200 800',
            fontDisplay: 'swap',
          },
        },
        {
          '@font-face': {
            fontFamily: '"Plus Jakarta Sans"',
            src: 'url("/fonts/plus-jakarta-sans-italic.ttf") format("truetype")',
            fontStyle: 'italic',
            fontWeight: '200 800',
            fontDisplay: 'swap',
          },
        },
      ]);
      addBase({
        ":root": {
          "--primary": "#C0020F",
          "--primary-dark": "#96010B",
          "--primary-light": "rgba(192, 2, 15, 0.15)",
          "--secondary": "#19ABCF",
          "--secondary-dark": "#1387A3",
          "--secondary-light": "#42C4E5",
          "--accent": "#E25121",
          "--accent-dark": "#B73D15",
          "--accent-light": "#EA724A",
          "--heading": "#171616",
          "--text": "#252222",
          "--muted": "#625d5d",
          "--background": "#FFFFFF",
          "--surface": "#F7F5F4",
          "--dark": "#05070B",
          "--border": "#E6E1DF",
          "--brand-ink": "#171616",
          "--brand-copy": "#565152",
          "--brand-line": "#e6e1df",
          "--brand-wash": "#f7f5f4",
          "--brand-red": "#c0020f",
          "--brand-red-dark": "#95000a",
          "--hero-title-size": "clamp(2rem, 3.45vw, 3.15rem)",
          "--page-title-size": "clamp(1.9rem, 3.05vw, 2.75rem)",
          "--section-title-size": "clamp(1.55rem, 2.35vw, 2.15rem)",
          "--card-title-size": "clamp(1.1rem, 1.45vw, 1.25rem)"
        },
        "h1,h2,h3,h4,h5,h6": {
          "color": "var(--heading)",
          "letter-spacing": "-0.025em"
        },
        ":focus-visible": {
          "outline": "2px solid var(--brand-red)",
          "outline-offset": "4px"
        },
        "[id]": {
          "scroll-margin-top": "82px"
        },
        "::-webkit-scrollbar": {
          "width": "8px"
        },
        "::-webkit-scrollbar-track": {
          "background": "var(--surface)"
        },
        "::-webkit-scrollbar-thumb": {
          "background": "#C5BEBC",
          "border-radius": "4px"
        },
        "::-webkit-scrollbar-thumb:hover": {
          "background": "var(--primary)"
        },
        "@media (max-width: 1100px)": {
          "[id]": {
            "scroll-margin-top": "75px"
          }
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*,::before,::after": {
            "animation-duration": "0.01ms !important",
            "animation-iteration-count": "1 !important",
            "transition-duration": "0.01ms !important",
            "scroll-behavior": "auto !important"
          }
        }
      });
      addVariant('with-backdrop', '@supports ((backdrop-filter: grayscale(1)) or (-webkit-backdrop-filter: grayscale(1)))');
      addVariant('without-backdrop', '@supports not ((backdrop-filter: grayscale(1)) or (-webkit-backdrop-filter: grayscale(1)))');
      addVariant('narrow-panel', '@container (max-width: 400px)');
      addVariant('nav-compact', '@media (max-width: 1100px)');
      addVariant('portfolio-tablet', '@media (max-width: 900px)');
      addVariant('compact', '@media (max-width: 767px)');
      addVariant('portfolio-phone', '@media (max-width: 540px)');
      addVariant('form-phone', '@media (max-width: 420px)');
    }),
  ],
}
