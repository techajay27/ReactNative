/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5", // Indigo 600
        secondary: "#F59E0B", // Amber 500
        background: "#F3F4F6", // Gray 200
        text: "#111827", // Gray 900
        border: "#D1D5DB", // Gray 300
        accent: "#10B981", // Emerald 500
        danger: "#EF4444", // Red 500
        success: "#34D399", // Green 500
        warning: "#FBBF24", // Yellow 500
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [],
}