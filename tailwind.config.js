/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#080808",
        foreground: "#EFEBE5",
        card: "#101111",
        "card-foreground": "#EFEBE5",
        popover: "#131415",
        "popover-foreground": "#EFEBE5",
        primary: "#FF6D2D",
        "primary-foreground": "#FFF8F4",
        secondary: "#151616",
        "secondary-foreground": "#EFEBE5",
        muted: "#111111",
        "muted-foreground": "#A59D93",
        accent: "#191A1A",
        "accent-foreground": "#FFF4E8",
        destructive: "#E15430",
        "destructive-foreground": "#FFF5F1",
        border: "rgba(255,255,255,0.08)",
        input: "rgba(255,255,255,0.03)",
        ring: "rgba(255,109,45,0.32)",
      },
      fontFamily: {
        brand: ["Sora_700Bold"],
        heading: ["Sora_600SemiBold"],
        body: ["SpaceGrotesk_400Regular"],
        medium: ["SpaceGrotesk_500Medium"],
        semibold: ["SpaceGrotesk_500Medium"],
        bold: ["SpaceGrotesk_700Bold"],
        mono: ["SpaceMono_400Regular"],
      },
      boxShadow: {
        glow: "0px 0px 24px rgba(255,109,45,0.14)",
      },
      letterSpacing: {
        premium: "0.22em",
      },
    },
  },
  plugins: [],
};
