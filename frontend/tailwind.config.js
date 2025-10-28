// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {
//       colors: {
//         background: "#0f172a",
//         foreground: "#e2e8f0",
//         card: "#1e293b",
//         primary: "#00C6FF",
//         secondary: "#334155",
//         muted: "#475569",
//       },
//       fontFamily: {
//         mono: ["JetBrains Mono", "Courier New", "monospace"],
//       },
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        foreground: "#e2e8f0",
        card: "#1e293b",
        primary: "#00C6FF",
        secondary: "#334155",
        muted: "#475569",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
