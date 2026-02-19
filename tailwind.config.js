/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: "#e50914",
          black: "#0b0b0b"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0,0,0,.35)"
      }
    }
  },
  plugins: []
};

