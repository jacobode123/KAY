/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        spinah: {
          50: '#ecf8fe',
          100: '#d2effa',
          200: '#a3dbf2',
          300: '#71c4ea',
          400: '#4ab0e0',
          500: '#329ccc',
          600: '#2b86ad',
          700: '#236f8e',
          800: '#1d5870',
          900: '#174356',
          950: '#0c2532',
        },
        navy: {
          800: '#1a2332',
          900: '#0f1720',
          950: '#0a1018',
        },
      },
      fontFamily: {
        display: ['Cal Sans', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
