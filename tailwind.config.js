/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070b14", 
        surface: "#0f172a",    
        border: "#1e293b",     
        text: { main: "#f8fafc", muted: "#94a3b8", subtle: "#475569" },
        status: { danger: "#ef4444", warning: "#eab308", success: "#22c55e", info: "#3b82f6" }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"], 
      },
    },
  },
  plugins: [],
}