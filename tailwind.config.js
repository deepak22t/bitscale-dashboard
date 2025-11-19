/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#2563eb',
          green: '#10b981',
        },
        accent: {
          yellow: '#fbbf24',
          orange: '#f97316',
        },
      },
    },
  },
  corePlugins: {
    // Ensure all Tailwind utilities are available
  },
  plugins: [],
}

