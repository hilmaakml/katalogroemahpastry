/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette from the shop's reference image: brown, tan, cream, accent (green).
        // Palette brown on cream is only 4.42:1 and on accent 3.56:1, so text uses `ink`, a darker shade of the
        // same brown: 7.78:1 on cream, 6.27:1 on accent, 9.75:1 with white.
        brown: '#8c491a',
        tan: '#A77F60', // card borders, dividers, decoration; never text (2.86:1 on cream)
        cream: '#f5ead8',
        accent: '#CCD67F', // primary CTA, tags, inactive chips, Info Toko background
        ink: '#201e1d',
        wa: {
          // White on #25D366 is 1.98:1, below the 3:1 needed for the icon, so every WA surface uses the dark green (5.07:1).
          DEFAULT: '#56633f',
          dark: '#3d472b',
        },
      },
      fontFamily: {
        heading: ['Figtree', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 8px 24px rgba(122, 61, 33, 0.16)',
        lifted: '0 16px 40px rgba(122, 61, 33, 0.3)',      },
    },
  },
  plugins: [],
}
