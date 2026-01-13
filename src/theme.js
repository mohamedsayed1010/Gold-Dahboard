
import { createTheme } from "@mui/material/styles";

const darkTokens = {
  gold: {
    50: "#FFF9E6",
    100: "#FFF1BF",
    200: "#FFE58A",
    300: "#FFD84D",
    400: "#F2C94C",
    500: "#DEB928",
    600: "#C9A91E",
    700: "#A68C18",
    800: "#756A4B",
    900: "#514D38",
  },
  background: {
    DEFAULT: "#23200F",
    muted: "#292516",
    card: "#3E361C",
  },
  text: {
    primary: "#FFF9E6",
    secondary: "#DCD7BF",
    muted: "#7a7a78ff",
  },
  border: "#3E361C",
  success: "#4CAF50",
  danger: "#EF5350",
};

const lightTokens = {
  gold: {
    50: "#FFF9E6",
    100: "#FFF1BF",
    200: "#FFE58A",
    300: "#FFD84D",
    400: "#F2C94C",
    500: "#DEB928",
    600: "#C9A91E",
    700: "#A68C18",
    800: "#756A4B",
    900: "#514D38",
  },
  background: {
    DEFAULT: "#FFFDF7",
    muted: "#F5F2E8",
    card: "#FFFFFF",
  },
  text: {
    primary: "#211C0F",
    secondary: "#514D38",
    muted: "#8C897E",
  },
  border: "#E5DFC8", 
  success: "#2E7D32",
  danger: "#C62828",
};

export const tokens = (mode) => (mode === "dark" ? darkTokens : lightTokens);

export const themeSettings = (mode) => {
  const colors = tokens(mode);

  return createTheme({
    palette: {
      mode,
      primary: {
        main: colors.gold[500],
      },
      secondary: {
        main: colors.gold[200],
      },
      background: {
        default: colors.background.DEFAULT,
        paper: colors.background.card,
      },
      text: {
        primary: colors.text.primary,
        secondary: colors.text.secondary,
        disabled: colors.text.muted,
      },
      success: {
        main: colors.success,
      },
      error: {
        main: colors.danger,
      },
      divider: colors.border,
    },
  typography: {
  fontFamily: 'Source Sans Pro, sans-serif',
  fontSize: 12,

  h1: { fontSize: 40, fontWeight: 700 },
  h2: { fontSize: 32, fontWeight: 600 },
  h3: { fontSize: 24, fontWeight: 600 },
  h4: { fontSize: 20, fontWeight: 500 },
  h5: { fontSize: 16, fontWeight: 500 },
  h6: { fontSize: 14, fontWeight: 500 },
},
  });
};
