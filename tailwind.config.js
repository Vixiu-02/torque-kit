/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blueprint: '#0E1A2B',
        panel: '#152439',
        line: '#233854',
        ink: '#E7EEF7',
        muted: '#7C93B3',
        signal: '#FF7A1A',
        ok: '#3DDC97',
      },
      fontFamily: {
        display: ['"IBM Plex Mono"', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
