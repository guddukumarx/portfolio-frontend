// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./src/**/*.{js,jsx,ts,tsx}"],
//   darkMode: "class",
//   theme: {
//     extend: {
//       colors: {
//         primary: {
//           50: "#eff6ff",
//           100: "#dbeafe",
//           200: "#bfdbfe",
//           300: "#93c5fd",
//           400: "#60a5fa",
//           500: "#3b82f6",
//           600: "#2563eb",
//           700: "#1d4ed8",
//           800: "#1e40af",
//           900: "#1e3a8a",
//         },
//         dark: {
//           bg: "#0f172a",
//           card: "#1e293b",
//           text: "#f1f5f9",
//           accent: "#38bdf8",
//         },
//       },
//       animation: {
//         float: "float 6s ease-in-out infinite",
//         gradient: "gradient 8s linear infinite",
//         "fade-in": "fadeIn 0.5s ease-in-out",
//         "slide-up": "slideUp 0.5s ease-out",
//       },
//       keyframes: {
//         float: {
//           "0%, 100%": { transform: "translateY(0)" },
//           "50%": { transform: "translateY(-20px)" },
//         },
//         gradient: {
//           "0%, 100%": { backgroundPosition: "0% 50%" },
//           "50%": { backgroundPosition: "100% 50%" },
//         },
//         fadeIn: {
//           "0%": { opacity: "0" },
//           "100%": { opacity: "1" },
//         },
//         slideUp: {
//           "0%": { transform: "translateY(20px)", opacity: "0" },
//           "100%": { transform: "translateY(0)", opacity: "1" },
//         },
//       },
//     },
//   },
//   plugins: [],
// };

// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//     "./public/index.html",
//   ],
//   darkMode: "class",
//   theme: {
//     extend: {
//       colors: {
//         primary: {
//           50: "#eff6ff",
//           100: "#dbeafe",
//           200: "#bfdbfe",
//           300: "#93c5fd",
//           400: "#60a5fa",
//           500: "#3b82f6",
//           600: "#2563eb",
//           700: "#1d4ed8",
//           800: "#1e40af",
//           900: "#1e3a8a",
//         },

//         /* ===== Dark Mode Palette ===== */
//         "dark-bg": "#0f172a",
//         "dark-card": "#1e293b",
//         "dark-text": "#f1f5f9",
//         "dark-muted": "#94a3b8",
//         "dark-accent": "#38bdf8",
//       },

//       animation: {
//         float: "float 6s ease-in-out infinite",
//         gradient: "gradient 8s linear infinite",
//         "fade-in": "fadeIn 0.5s ease-in-out",
//         "slide-up": "slideUp 0.5s ease-out",
//       },

//       keyframes: {
//         float: {
//           "0%, 100%": { transform: "translateY(0)" },
//           "50%": { transform: "translateY(-12px)" },
//         },
//         gradient: {
//           "0%, 100%": { backgroundPosition: "0% 50%" },
//           "50%": { backgroundPosition: "100% 50%" },
//         },
//         fadeIn: {
//           "0%": { opacity: "0" },
//           "100%": { opacity: "1" },
//         },
//         slideUp: {
//           "0%": { transform: "translateY(24px)", opacity: "0" },
//           "100%": { transform: "translateY(0)", opacity: "1" },
//         },
//       },
//     },
//   },
//   plugins: [],
// };

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      /* ================= COLORS ================= */
      colors: {
        /* Brand / Primary (Skyline-style blue) */
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6", // main
          600: "#2563eb", // buttons
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },

        /* Accent (Tech cyan – highlights, links, gradients) */
        accent: {
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
        },

        /* ========= Dark Mode System ========= */
        "dark-bg": "#0b1220", // main background
        "dark-card": "#111827", // cards / navbar
        "dark-border": "#1f2937", // borders & dividers
        "dark-text": "#e5e7eb", // primary text
        "dark-muted": "#9ca3af", // secondary text
        "dark-accent": "#38bdf8", // links / highlights
      },

      /* ================= TYPOGRAPHY ================= */
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },

      /* ================= ANIMATIONS ================= */
      animation: {
        float: "float 6s ease-in-out infinite",
        gradient: "gradient 8s linear infinite",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
      },

      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(32px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },

      /* ================= UI POLISH ================= */
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
        dark: "0 10px 30px rgba(0,0,0,0.4)",
      },

      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
