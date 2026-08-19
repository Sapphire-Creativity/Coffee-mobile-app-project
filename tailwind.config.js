/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#C67C4E",   // 01 - terracotta, buttons/actions
        tint: "#EDD6C8",      // 02 - blush, soft backgrounds/badges
        ink: "#313131",       // 03 - text/headings
        muted: "#E3E3E3",     // 04 - borders/dividers/disabled
        bg: "#F9F2ED",        // 05 - app background
      },
      borderRadius: {
        lg: 16,
        md: 12,
        sm: 8,
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#C67C4E",    
        tint: "#EDD6C8",      
        ink: "#313131",      
        muted: "#E3E3E3",    
        bg: "#F9F2ED",        
      },
      borderRadius: {
        lg: 16,
        md: 12,
        sm: 8,
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};