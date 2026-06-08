/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'unilorin-brown': '#8B5E3C'
      }
    },
  },
  // Ensure commonly used utility classes are available during processing
  safelist: [
    'bg-stone-50', 'text-stone-800', 'border-stone-200', 'border-stone-300', 'text-stone-700',
    'bg-amber-900', 'text-white', 'bg-amber-800', 'hover:bg-amber-900', 'focus:ring-amber-800',
    'bg-red-50', 'text-red-700', 'border-red-200', 'bg-green-50', 'border-green-200', 'text-green-900'
  ],
  plugins: [],
}
