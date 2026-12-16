/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Algerian flag palette — الأخضر / الأبيض / الأحمر
        green: {
          50: "#f2faf5",
          100: "#e6f4ec",
          200: "#c2e5d0",
          300: "#93d0ae",
          400: "#4fb37d",
          500: "#1aa75a",
          600: "#12924a",
          700: "#0b7a3b",
          800: "#075c2a",
          900: "#042f18",
        },
        red: {
          50: "#fef3f4",
          100: "#fdeaec",
          200: "#f9c5cb",
          300: "#f29aa5",
          400: "#e6354f",
          500: "#d21034",
          600: "#b8122a",
          700: "#9b0f22",
          800: "#6d0a17",
          900: "#45060e",
        },
        ink: {
          50: "#f7f9fa",
          100: "#eaeff3",
          200: "#d8dfe6",
          300: "#b3bdc9",
          400: "#8592a1",
          500: "#5a6876",
          600: "#414f5e",
          700: "#2c3947",
          800: "#1b2530",
          900: "#10161a",
        },
        sand: "#f4f6f4",
      },
      fontFamily: {
        body: ['"Cairo"', "Segoe UI", "system-ui", "sans-serif"],
        heading: ['"Noto Kufi Arabic"', '"Cairo"', "Segoe UI", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1120px",
        narrow: "780px",
      },
      borderRadius: {
        lg: "22px",
      },
      boxShadow: {
        card: "0 6px 18px rgba(16, 22, 26, 0.08)",
        lift: "0 18px 44px rgba(16, 22, 26, 0.13)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};