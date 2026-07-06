import { createTheme } from "@mui/material/styles";

const ACCENT = "#C8FF00";

const baseTypography = {
  fontFamily: '"Syne", "Inter", sans-serif',
  htmlFontSize: 16,
  fontSize: 14,
  h1: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
    letterSpacing: "-0.04em",
    lineHeight: 1,
  },
  h2: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
    letterSpacing: "-0.03em",
    lineHeight: 1.05,
  },
  h3: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
    letterSpacing: "-0.02em",
  },
  h4: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
    letterSpacing: "-0.01em",
  },
  h5: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
    letterSpacing: "-0.005em",
  },
  h6: {
    fontFamily: '"VT323", "Syne", monospace',
    fontWeight: 400,
  },
  body1: {
    fontFamily: '"Inter", sans-serif',
    fontWeight: 400,
    letterSpacing: "0",
    lineHeight: 1.7,
    fontSize: "0.95rem",
  },
  body2: {
    fontFamily: '"Inter", sans-serif',
    fontWeight: 400,
    lineHeight: 1.6,
    fontSize: "0.875rem",
  },
  caption: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
  overline: {
    fontFamily: '"Syne", sans-serif',
    fontWeight: 600,
    letterSpacing: "0.15em",
  },
  button: {
    fontFamily: "sans-serif",
    fontWeight: 700,
    letterSpacing: "0.01em",
    textTransform: "none" as const,
  },
};

const baseShape = { borderRadius: 16 };

const baseComponents = {
  MuiButton: {
    styleOverrides: {
      root: {
        textTransform: "none" as const,
        fontFamily: '"Syne", sans-serif',
        fontWeight: 700,
        borderRadius: 100,
        letterSpacing: "0",
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        fontFamily: '"Inter", sans-serif',
        fontWeight: 600,
        borderRadius: 6,
        letterSpacing: "0",
      },
    },
  },
  MuiPaper: {
    styleOverrides: { root: { borderRadius: 16 } },
  },
};

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: ACCENT, contrastText: "#0A0A0A" },
    secondary: { main: "#555555" },
    background: { default: "#0A0A0A", paper: "#111111" },
    text: { primary: "#F0F0E8", secondary: "#888888" },
    divider: "#1A1A1A",
  },
  typography: baseTypography,
  shape: baseShape,
  components: {
    ...baseComponents,
    MuiCssBaseline: {
      styleOverrides: {
        ":root": { "--accent": ACCENT },
        "::selection": { background: ACCENT, color: "#0A0A0A" },
        html: { scrollBehavior: "smooth" },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0A0A0A", contrastText: "#F5F5F2" },
    secondary: { main: "#666666" },
    background: { default: "#E8E8E5", paper: "#F5F5F2" },
    text: { primary: "#0A0A0A", secondary: "#555555" },
    divider: "#D0D0CD",
    action: { hover: "rgba(10, 10, 10, 0.04)" },
  },
  typography: baseTypography,
  shape: baseShape,
  components: {
    ...baseComponents,
    MuiCssBaseline: {
      styleOverrides: {
        ":root": { "--accent": ACCENT },
        "::selection": { background: "#0A0A0A", color: "#F5F5F2" },
        html: { scrollBehavior: "smooth" },
      },
    },
  },
});
