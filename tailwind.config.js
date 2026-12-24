/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#7D3BED',
          hover: '#6A2BD9',
          deep: '#5B21C8',
          soft: '#ECE8FD',
          tint: '#F7F5FB',
          surface: '#F4F2F9',
          rule: '#EAE8F3',
        },
        mint: {
          DEFAULT: '#5ECD9F',
          deep: '#17663E',
          soft: '#E4F6F2',
        },
        ink: {
          DEFAULT: '#1D1036',
          wordmark: '#1C1136',
          body: '#5E5871',
          muted: '#777287',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['Geist', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
