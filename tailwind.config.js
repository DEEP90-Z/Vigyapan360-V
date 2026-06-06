/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warmWhite: "#FAF8F5",
        champagneGold: {
          DEFAULT: "#D4AF37",
          light: "#E5D5C5",
          dark: "#C59B27",
        },
        royalBlue: {
          DEFAULT: "#0F4C81",
          light: "#D0E1FD",
          dark: "#0c3f6b",
        },
        // Specific colors extracted from the logo
        logoGreen: "#10b060",
        logoRed: "#f04030",
        logoPurple: "#a060e0",
        logoBlue: "#4080f0",
        logoYellow: "#f0d030",
      },
      borderRadius: {
        '3xl': '24px',
      },
      boxShadow: {
        lux: "0 10px 50px -15px rgba(0, 0, 0, 0.04)",
      },
      maxWidth: {
        'lux': '1600px',
      },
    },
  },
  plugins: [],
}
