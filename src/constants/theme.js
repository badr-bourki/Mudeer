// Color palette configuration for tailwind
// Centralized for easy theme updates and maintainability
export const COLORS = {
  // Primary colors
  primary: '#f2ca50',
  'primary-container': '#d4af37',
  'primary-fixed': '#ffe088',
  'primary-fixed-dim': '#e9c349',
  'on-primary': '#3c2f00',
  'on-primary-container': '#554300',
  'on-primary-fixed': '#241a00',
  'on-primary-fixed-variant': '#574500',
  'inverse-primary': '#735c00',

  // Surface colors
  surface: '#131313',
  'surface-dim': '#131313',
  'surface-bright': '#3a3939',
  'surface-container': '#201f1f',
  'surface-container-low': '#1c1b1b',
  'surface-container-high': '#2a2a2a',
  'surface-container-highest': '#353534',
  'surface-container-lowest': '#0e0e0e',
  'surface-tint': '#e9c349',
  'inverse-surface': '#e5e2e1',

  // Secondary colors
  secondary: '#c8c6c5',
  'secondary-container': '#474747',
  'secondary-fixed': '#e4e2e1',
  'secondary-fixed-dim': '#c8c6c5',
  'on-secondary': '#303030',
  'on-secondary-container': '#b6b5b4',
  'on-secondary-fixed': '#1b1c1c',
  'on-secondary-fixed-variant': '#474747',

  // Tertiary colors
  tertiary: '#bfcdff',
  'tertiary-container': '#97b0ff',
  'tertiary-fixed': '#dbe1ff',
  'tertiary-fixed-dim': '#b4c5ff',
  'on-tertiary': '#082b72',
  'on-tertiary-container': '#254188',
  'on-tertiary-fixed': '#00174b',
  'on-tertiary-fixed-variant': '#27438a',

  // Error colors
  error: '#ffb4ab',
  'error-container': '#93000a',
  'on-error': '#690005',
  'on-error-container': '#ffdad6',

  // Text & outline colors
  'on-surface': '#e5e2e1',
  'on-surface-variant': '#d0c5af',
  'on-background': '#e5e2e1',
  outline: '#99907c',
  'outline-variant': '#4d4635',
  background: '#131313',
  'inverse-on-surface': '#313030',
};

export const TYPOGRAPHY = {
  headline: ['Manrope', 'sans-serif'],
  body: ['Inter', 'sans-serif'],
  label: ['Inter', 'sans-serif'],
};

export const BORDER_RADIUS = {
  DEFAULT: '0.25rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
};
