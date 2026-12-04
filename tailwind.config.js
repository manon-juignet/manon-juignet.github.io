// Les couleurs sont définies une seule fois, en variables CSS, dans
// src/assets/styles.css. Ici on ne fait que les brancher dans Tailwind.
const role = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        page: role('page'),
        surface: role('surface'),
        ink: role('ink'),
        title: role('title'),
        muted: role('muted'),
        line: role('line'),
        primary: role('primary'),
        'on-primary': role('on-primary'),
        link: role('link'),
        tag: role('tag'),
        'tag-ink': role('tag-ink'),
        paper: role('paper'),
        wine: role('wine'),
        'on-wine': role('on-wine'),
        blush: role('blush'),
        sand: role('sand'),
        rose: role('rose'),
        trace: role('trace'),
        but1: role('but1'),
        'but1-soft': role('but1-soft'),
        but2: role('but2'),
        'but2-soft': role('but2-soft'),
        but3: role('but3'),
        'on-but3': role('on-but3'),
        pro: role('pro'),
        'pro-ink': role('pro-ink'),
        perso: role('perso'),
        'perso-ink': role('perso-ink'),
        cours: role('cours'),
        'cours-ink': role('cours-ink'),
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
      },
      height: {
        nav: 'var(--nav-h)',
      },
    },
  },
  plugins: [],
}
