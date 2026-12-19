/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pine: {
          50: "#F0F5F1",
          100: "#DDEAE1",
          200: "#BED6C8",
          300: "#93B9A6",
          400: "#649780",
          500: "#3E7861",
          600: "#285D4A",
          700: "#1B483A",
          800: "#12372D",
          900: "#0B2922",
          950: "#061A16",
        },
        paper: {
          50: "#FDFBF6",
          100: "#F8F3E8",
          200: "#EFE6D4",
          300: "#DFD0B6",
          400: "#C3AF8E",
        },
        clay: {
          50: "#FDF5F2",
          100: "#FAE9E4",
          200: "#F2C9BF",
          300: "#E5A093",
          400: "#D57666",
          500: "#BD5143",
          600: "#9D3C32",
          700: "#7B2E27",
        },
        gold: {
          100: "#F6ECD5",
          200: "#EAD7AD",
          300: "#D9BB7D",
          400: "#BF995B",
          500: "#9D7842",
        },
        ink: {
          300: "#8D9990",
          400: "#5D6B62",
          500: "#4E6056",
          600: "#3A4B42",
          700: "#2A3A31",
          800: "#1B2B23",
          900: "#111E18",
        },
      },
      fontFamily: {
        body: ['"IBM Plex Sans Arabic"', '"Tajawal"', '"Segoe UI"', "sans-serif"],
        display: ['"Amiri"', '"Noto Naskh Arabic"', "Georgia", "serif"],
        french: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      maxWidth: {
        container: "1320px",
        narrow: "760px",
      },
      boxShadow: {
        card: "0 30px 70px -40px rgba(6, 26, 22, 0.35)",
        lift: "0 36px 80px -42px rgba(6, 26, 22, 0.45)",
        gold: "0 16px 42px -18px rgba(191, 153, 91, 0.55)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "soft-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.4s ease-out both",
        "soft-spin": "soft-spin 36s linear infinite",
      },
    },
  },
  plugins: [],
};
