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
          ink: { value: '#182322' },
          muted: { value: '#62716e' },
          paper: { value: '#f5f7f3' },
          line: { value: '#dce3dc' },
          green: { value: '#176b55' },
          mint: { value: '#d9eee3' },
          coral: { value: '#e4775c' },
          yellow: { value: '#f1c75b' },
        },
        fonts: { body: { value: 'Inter, ui-sans-serif, system-ui, sans-serif' }, heading: { value: 'Inter, ui-sans-serif, system-ui, sans-serif' } },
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
