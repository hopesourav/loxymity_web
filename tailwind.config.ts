import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — "Graphite & Cobalt" (2026-12-24), the app's scheme
        // (src/lib/palette.ts + theme.ts dark mode in the app repo): near-black graphite
        // surfaces, paper-white type, and ONE cobalt.
        //   primary        = palette.primaryOnDark: cobalt for text, links, rings and dots on
        //                    graphite (6.3:1 on dark.bg).
        //   primary-solid  = palette.primarySolid: filled buttons, always with WHITE text (5.3:1).
        //   primary-dark   = the filled button's hover (white text 6.7:1).
        //   primary-soft   = a lighter cobalt for small labels (eyebrows, chips).
        // Before 2026-12-24: indigo #7C88FF on midnight navy (and gold #C9A227 before that).
        primary: '#4C8FFE',
        'primary-solid': '#0B63E5',
        'primary-dark': '#0A55C4',
        'primary-soft': '#67A0FE',
        accent: {
          cyan:   '#14A0B4', // the app's place colour (palette.place)
          orange: '#9A6A19', // palette.warningSolid
          gold:   '#B8D3FC', // key kept for existing classes: a pale cobalt, not gold
        },
        dark: {
          bg:      '#0A0A0B',
          surface: '#161618',
          border:  '#303032',
          text:    '#F5F5F7',
          muted:   '#A3A3A5',
        },
        // Text, dots and 10 % tints. A filled control with white text uses `*-solid`.
        brand: {
          success: '#1F9E6A',
          danger:  '#E5484D',
          warning: '#E39B12',
          'danger-solid': '#D4363F', // white text 4.8:1
        },
        // The app's semantic hues (palette.success / danger / warning). Text/icon use only.
        status: {
          ok:   '#1F9E6A',
          sos:  '#E5484D',
          warn: '#E39B12',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        hud: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        // The logo's face (Instrument Serif). Public pages use it for ONE accent word per heading.
        serif: ['var(--font-instrument)', 'Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
