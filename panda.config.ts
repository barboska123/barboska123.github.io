import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  preflight: true,
  include: ['./src/**/*.{html,ts,js}'],
  exclude: [],
  outdir: 'src/styled-system',
  theme: {
    extend: {
      tokens: {
        colors: {
          ink: { value: '#e7edf2' },
          muted: { value: '#9ba9b5' },
          paper: { value: '#11171d' },
          line: { value: '#303b45' },
          green: { value: '#68b7a1' },
          mint: { value: '#20332f' },
          coral: { value: '#f09b83' },
          yellow: { value: '#f1c75b' },
        },
        fonts: { body: { value: 'Manrope, ui-sans-serif, system-ui, sans-serif' }, heading: { value: 'Manrope, ui-sans-serif, system-ui, sans-serif' } },
      },
    },
  },
  globalCss: {
    '*, *::before, *::after': { boxSizing: 'border-box' },
    'html': { scrollBehavior: 'smooth' },
    'body': { margin: 0, background: 'token(colors.paper)', color: 'token(colors.ink)', fontFamily: 'token(fonts.body)', lineHeight: 1.65 },
    'a': { color: 'inherit' },
    'img': { display: 'block', maxWidth: '100%' },
    ':focus-visible': { outline: '3px solid token(colors.coral)', outlineOffset: '3px' },
  },
})
