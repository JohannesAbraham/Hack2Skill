/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.{js,jsx,ts,tsx}",  
    "./app/**/*.{js,jsx,ts,tsx}",   // ✅ include your app directory
    "./components/**/*.{js,jsx,ts,tsx}",  
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}
