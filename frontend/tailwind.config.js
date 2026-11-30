/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        bg: {
          base: "#faf9f5",
          surface: "#ffffff",
          muted: "#f3f1ea",
          subtle: "#f7f5ef",
          sage: "#eef0e6",
          olive: "#dfe4c9",
        },
        border: {
          DEFAULT: "#e8e4d9",
          subtle: "#f0ece2",
          strong: "#cfc9b8",
        },
        text: {
          primary: "#14161a",
          secondary: "#4a4d55",
          muted: "#767a83",
          faint: "#a3a6ae",
        },
        accent: {
          DEFAULT: "#0f3a3f",
          hover: "#0a2c30",
          subtle: "#e4ecec",
          text: "#0f3a3f",
          ring: "rgba(15, 58, 63, 0.18)",
        },
        olive: {
          50:  "#f4f6ed",
          100: "#e8eddb",
          200: "#d3ddb9",
          300: "#b3c48c",
          400: "#92a961",
          500: "#748c47",
          600: "#5a6f37",
          700: "#475a2c",
          800: "#3a4a25",
          900: "#2f3c1e",
        },
        coral: {
          DEFAULT: "#e0704a",
          hover: "#c95a35",
          subtle: "#fbeae0",
          text: "#a13d1c",
          border: "#f0c9b5",
        },
        // Instagram-inspired accents (used sparingly)
        ig: {
          coral: "#f58529",
          amber: "#feda77",
          pink: "#dd2a7b",
          purple: "#8134af",
          blue: "#405de6",
        },
        scene: {
          shield: "#0d3438",
          shieldHighlight: "#1a5056",
          node: "#0a2c30",
          ring: "#7eb6ba",
          line: "#3d6468",
        },
        genuine: {
          DEFAULT: "#4d6b3f",
          subtle: "#e9eee2",
          text: "#365026",
          border: "#c4d1b6",
        },
        suspicious: {
          DEFAULT: "#a14a2c",
          subtle: "#f6e6de",
          text: "#7a3520",
          border: "#e2c1b1",
        },
        neutral: {
          DEFAULT: "#6b7280",
          subtle: "#f1f2f4",
          text: "#4b5563",
          border: "#dfe1e5",
        },
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "8px",
        lg: "10px",
        xl: "14px",
        full: "9999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 22, 26, 0.04)",
        elevated: "0 4px 12px rgba(20, 22, 26, 0.06)",
        hero: "0 30px 60px -30px rgba(15, 58, 63, 0.35)",
        focus: "0 0 0 3px rgba(15, 58, 63, 0.15)",
        ig: "0 8px 24px -8px rgba(221, 42, 123, 0.25)",
      },
      maxWidth: {
        content: "1120px",
        prose: "68ch",
      },
      backgroundImage: {
        "hero-gradient":
           "radial-gradient(ellipse 80% 60% at 30% 20%, #faf8f3 0%, #f4f1e8 45%, #ece9dd 100%)",
        "olive-band": "linear-gradient(135deg, #dfe4c9 0%, #e8eddb 100%)",
        "ig-ring":
          "conic-gradient(from 180deg, #f58529, #feda77, #dd2a7b, #8134af, #405de6, #f58529)",
        "ig-soft":
          "linear-gradient(135deg, #fbeae0 0%, #fce8ee 50%, #f0e6f5 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "spin-slow": "spin 6s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};