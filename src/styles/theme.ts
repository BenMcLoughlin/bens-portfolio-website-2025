import { createTheme } from "@mui/material/styles"

// Exact colors from the original Arter template
export const colors = {
  // Main colors
  primary: "#FFC107", // Main accent color (yellow)

  // Background colors
  appBackground: "#191923", // Main app background
  contentBackground: "#1e1e28", // Main content background
  sidebarBackground: "#20202a", // Sidebar background

  // Text colors
  primaryText: "#fafafc", // Main text color
  secondaryText: "#8c8c8e", // Secondary text color
  mutedText: "#646466", // Muted text color

  // Card and component backgrounds
  cardBackground: "#2d2d3a", // Used in gradients
  cardBackgroundAlt: "#2b2b35", // Used in gradients
  darkBackground: "#191923", // Dark elements

  // Gradient colors for overlays
  overlayDark: "rgba(30, 30, 40, 0.93)",
  overlayMedium: "rgba(30, 30, 40, 0.96)",
  overlayLight: "rgba(30, 30, 40, 0.99)",

  // Header/sidebar gradients
  headerGradientStart: "rgba(37, 37, 50, 0.98)",
  headerGradientEnd: "rgba(35, 35, 45, 0.98)",

  // Banner overlay gradients
  bannerOverlayStart: "rgba(45, 45, 58, 0.9)",
  bannerOverlayMid: "rgba(45, 45, 58, 0.7)",
  bannerOverlayEnd: "rgba(43, 43, 53, 0.7)",

  // Portfolio hover overlay
  portfolioOverlayStart: "rgba(45, 45, 58, 0.98)",
  portfolioOverlayEnd: "rgba(43, 43, 53, 0.98)",
}

// Common gradients used throughout the template
const gradients = {
  // Main card gradient (most common)
  card: `linear-gradient(159deg, ${colors.cardBackground} 0%, ${colors.cardBackgroundAlt} 100%)`,

  // Header/sidebar gradient
  header: `linear-gradient(159deg, ${colors.headerGradientStart} 0%, ${colors.headerGradientEnd} 100%)`,

  // Banner overlay gradient
  bannerOverlay: `linear-gradient(90deg, ${colors.bannerOverlayStart} 15%, ${colors.bannerOverlayMid} 50%, ${colors.bannerOverlayEnd} 100%)`,

  // Banner side overlay (for side layouts)
  bannerSideOverlay: `linear-gradient(90deg, ${colors.bannerOverlayStart} 15%, ${colors.bannerOverlayMid} 50%, rgba(43, 43, 53, 0) 100%)`,

  // Top background overlay
  topBackground: `linear-gradient(180deg, ${colors.overlayDark} 0%, ${colors.overlayMedium} 70%, ${colors.overlayLight} 80%, ${colors.contentBackground} 100%)`,

  // Portfolio item overlay
  portfolioOverlay: `linear-gradient(159deg, ${colors.portfolioOverlayStart} 0%, ${colors.portfolioOverlayEnd} 100%)`,

  // Hover overlay for portfolio items
  portfolioHover: `linear-gradient(159deg, rgba(45, 45, 58, 0.88) 0%, rgba(43, 43, 53, 0.88) 100%)`,
}

declare module "@mui/material/styles" {
  interface Theme {
    colors: typeof colors
    gradients: typeof gradients
  }
  interface ThemeOptions {
    colors?: typeof colors
    gradients?: typeof gradients
  }
}

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: colors.primary,
    },
    secondary: {
      main: colors.secondaryText,
    },
    background: {
      default: colors.contentBackground,
      paper: colors.sidebarBackground,
    },
    text: {
      primary: colors.primaryText,
      secondary: colors.secondaryText,
    },
    // Add custom color variants
    grey: {
      100: colors.primaryText,
      200: colors.secondaryText,
      300: colors.mutedText,
      400: colors.cardBackground,
      500: colors.cardBackgroundAlt,
      600: colors.sidebarBackground,
      700: colors.contentBackground,
      800: colors.darkBackground,
      900: colors.appBackground,
    },
  },
  typography: {
    fontFamily: "var(--font-poppins)",
    fontSize: 12, // Base font size from original
    h1: {
      fontSize: "52px",
      fontWeight: 800,
      color: colors.primaryText,
    },
    h4: {
      fontSize: "17px",
      fontWeight: 600,
      color: colors.primaryText,
    },
    h5: {
      fontSize: "14px",
      fontWeight: 600,
      color: colors.primaryText,
    },
    h6: {
      fontSize: "12px",
      fontWeight: 400,
      color: colors.primaryText,
    },
    body1: {
      fontSize: "12px",
      fontWeight: 300,
      letterSpacing: "0.5px",
      color: colors.secondaryText,
    },
    body2: {
      fontSize: "11px", // Small text variant
      fontWeight: 300,
      color: colors.secondaryText,
    },
  },
  // Add custom colors and gradients to theme
  colors,
  gradients,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "uppercase",
          fontWeight: 600,
          letterSpacing: "1.5px",
          boxShadow: "0 1px 4px 0 rgba(15, 15, 20, 0.1)",
          transition: "0.4s ease-in-out",
          "&:hover": {
            transform: "translateY(-2px)",
          },
        },
        contained: {
          background: colors.primary,
          color: "#20202a", // Dark text on yellow background
          "&:hover": {
            background: colors.primary,
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: gradients.card,
          boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
          transition: "0.55s ease-in-out",
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: "30px",
          paddingRight: "30px",
          "@media (max-width: 920px)": {
            paddingLeft: "15px",
            paddingRight: "15px",
          },
        },
      },
    },
    // Add custom link styling
    MuiLink: {
      styleOverrides: {
        root: {
          color: colors.secondaryText,
          textDecoration: "none",
          transition: "0.4s ease-in-out",
          "&:hover": {
            color: colors.primaryText,
            textShadow: "0 0 3px rgba(250, 250, 252, 0.4)",
          },
        },
      },
    },
    // Custom rating component styling
    MuiRating: {
      styleOverrides: {
        root: {
          color: colors.primary,
        },
        iconEmpty: {
          color: "rgba(43, 43, 53, 0.98)",
        },
      },
    },
  },
})

export default theme
