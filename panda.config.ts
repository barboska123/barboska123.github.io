import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  preflight: true,
  include: ['./src/**/*.js'],
  exclude: ['./src/styled-system/**'],
  outdir: 'src/styled-system',
  theme: {
    extend: {
      breakpoints: { sm: '540px', md: '768px', lg: '992px', xl: '1200px' },
      tokens: {
        colors: {
          ink: { value: '#f1f6fc' },
          muted: { value: '#adbdce' },
          dim: { value: '#90a5bb' },
          paper: { value: '#0a101a' },
          panel: { value: '#101b29' },
          raised: { value: '#152435' },
          line: { value: '#253448' },
          accent: { value: '#5ee5c1' },
          hoverMint: { value: '#89f5d6' },
          accentInk: { value: '#052920' },
          sea: { value: '#102d30' },
        },
        fonts: {
          body: { value: 'Manrope, system-ui, sans-serif' },
        },
      },
    },
  },
  globalFontface: {
    Manrope: [
      {
        src: 'url("assets/fonts/manrope-cyrillic-wght-normal.woff2") format("woff2")',
        fontDisplay: 'swap',
        fontWeight: '200 800',
        unicodeRange: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
      },
      {
        src: 'url("assets/fonts/manrope-latin-wght-normal.woff2") format("woff2")',
        fontDisplay: 'swap',
        fontWeight: '200 800',
        unicodeRange: 'U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212',
      },
    ],
  },
  globalCss: {
    '.skip': {
      position: 'fixed',
      top: '10px',
      left: '10px',
      zIndex: '40',
      py: '2',
      px: '4',
      bg: 'panel',
      transform: 'translateY(-160%)',
      _focus: { transform: 'none' },
    },
    '@media (scripting: none) and (max-width: 991.98px)': {
      '.header': { position: 'static !important' },
      '.toggle': { display: 'none !important' },
      '.bar, .nav': { display: 'flex !important', flexWrap: 'wrap', gap: '8px 16px !important' },
      '.bar': { py: '3' },
    },
    html: { colorScheme: 'dark', scrollPaddingTop: '94px' },
    body: { bg: 'paper', color: 'ink', fontFamily: 'body', lineHeight: 1.65 },
    'a, button': { cursor: 'pointer' },
    ':focus-visible': { outline: '3px solid token(colors.accent)', outlineOffset: '4px' },
    '::selection': { bg: 'accent', color: 'accentInk' },
    'h1, h2, h3': { fontWeight: '750', lineHeight: 1.2, letterSpacing: '-0.025em' },
    h2: { fontSize: { base: '24px', md: '30px' } },
    h3: { fontSize: '20px' },
    svg: { flexShrink: '0' },
    strong: { fontWeight: '750', color: 'ink' },
    'p, li, dd': { overflowWrap: 'anywhere' },
  },
})
