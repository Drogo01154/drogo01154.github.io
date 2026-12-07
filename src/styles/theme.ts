export const theme = {
  colors: {
    primary: '#0E2A2B',      // deep ink-teal
    secondary: '#18403F',    // lifted teal for panels
    accent: '#E9B44C',       // saffron
    light: '#F4E3B8',        // pale saffron tint (was identical to accent)
    highlight: '#E4572E',    // coral, for alerts, hover states, key moments
    sage: '#9DB8A0',         // soft supporting tone
    text: '#F3EFE6',         // warm off-white instead of pure white
    textLight: '#B9C4BC',    // muted body text
    textDark: '#0E2A2B',
    glass: {
      background: 'rgba(243, 239, 230, 0.04)',
      border: 'rgba(233, 180, 76, 0.18)', // visible hairline, not transparent
      card: 'rgba(14, 42, 43, 0.6)',
    },
    gradient: {
      main: 'radial-gradient(120% 80% at 10% 0%, #1F4B49 0%, #0E2A2B 55%, #081819 100%)',
      accent: 'linear-gradient(120deg, #E9B44C 0%, #E4572E 100%)',
      glass: 'linear-gradient(160deg, rgba(243, 239, 230, 0.08) 0%, rgba(243, 239, 230, 0.02) 100%)',
    },
    overlay: {
      light: 'rgba(243, 239, 230, 0.08)',
      dark: 'rgba(8, 24, 25, 0.5)',
    },
  },
  fonts: {
    body: "'DM Sans', sans-serif",
    heading: "'Fraunces', Georgia, serif",
    mono: "'JetBrains Mono', monospace", // for labels, numbers, tags
  },
  radii: {
    sm: '4px',
    md: '12px',
    lg: '28px',
    blob: '60% 40% 55% 45% / 45% 55% 45% 55%', // organic shape for avatars/images
  },
  shadows: {
    // hard offset shadow gives a tactile, print-like feel
    card: '6px 6px 0 rgba(233, 180, 76, 0.25)',
    glow: '0 0 40px rgba(233, 180, 76, 0.25)',
  },
    texture: {
    // subtle film grain overlay; apply to body::before
    grain: `url("data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='.06'/></svg>`
    )}")`,
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '2rem',
    xl: '4rem',
  },
  transitions: {
    default: '0.3s ease',
    spring: '0.5s cubic-bezier(0.34, 1.56, 0.64, 1)', // slight overshoot for hovers
  },
};

export type Theme = typeof theme;