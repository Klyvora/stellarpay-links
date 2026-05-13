module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sp: {
          bg: "#07090f", card: "#0e1219", border: "#1a2035",
          blue: "#3b82f6", indigo: "#6366f1", green: "#10b981",
          amber: "#f59e0b", red: "#ef4444", muted: "#64748b",
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
      },
    },
  },
  plugins: [],
};
