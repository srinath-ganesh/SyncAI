export const theme = {
  colors: {
    primary: {
      light: "#818CF8", // Light indigo - focus, intelligence
      DEFAULT: "#6366F1", // Indigo - innovation, technology
      dark: "#4F46E5", // Deep indigo - reliability, thoughtfulness
    },
    secondary: {
      light: "#A78BFA", // Light purple - creativity
      DEFAULT: "#8B5CF6", // Purple - wisdom, ambition
      dark: "#7C3AED", // Deep purple - inspiration
    },
    accent: {
      light: "#C4B5FD", // Lavender - calm, soothing
      DEFAULT: "#A78BFA", // Light purple - balance
      dark: "#8B5CF6", // Purple - growth
    },

    backgrounds: {
      light: "#F9FAFB", // Very light gray
      DEFAULT: "#F3F4F6", // Light gray
      white: "#FFFFFF", // White
      gray: "#E5E7EB", // Medium gray
      dark: "#1F2937", // Dark mode background
    },

    texts: {
      DEFAULT: "#374151", // Dark gray - better contrast
      secondary: "#6B7280", // Medium gray
      tertiary: "#9CA3AF", // Light gray
      disabled: "#D1D5DB", // Very light gray
      onDark: "#F9FAFB", // For text on dark backgrounds
    },

    semantic: {
      success: {
        light: "#34D399", // Light green
        base: "#10B981", // Green
        dark: "#059669", // Dark green
      },
      warning: {
        light: "#FBBF24", // Light yellow
        base: "#F59E0B", // Yellow
        dark: "#D97706", // Dark yellow
      },
      error: {
        light: "#F87171", // Light red
        base: "#EF4444", // Red
        dark: "#DC2626", // Dark red
      },
      info: {
        light: "#60A5FA", // Light blue
        base: "#3B82F6", // Blue
        dark: "#2563EB", // Dark blue
      },
    },
  },
  typography: {
    fonts: {
      base: "Inter, system-ui, sans-serif",
      mono: "JetBrains Mono, monospace",
    },
    weights: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },
    sizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
    },
  },
  spacing: {
    container: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    padding: {
      page: "2rem",
      card: "1rem",
      button: "0.5rem 1rem",
    },
  },
  borderRadius: {
    sm: "0.125rem",
    base: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    full: "9999px",
  },
};

export type Theme = typeof theme;
