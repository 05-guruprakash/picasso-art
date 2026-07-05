import { createTheme } from '@mui/material/styles';

const ACCENT = '#C8FF00';

const baseTypography = {
  fontFamily: '"Syne", "Inter", sans-serif',
  h1: { fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 0.9 },
  h2: { fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.95 },
  h3: { fontWeight: 700, letterSpacing: '-0.03em' },
  h4: { fontWeight: 700, letterSpacing: '-0.02em' },
  h5: { fontWeight: 600, letterSpacing: '-0.01em' },
  h6: { fontWeight: 600 },
  body1: { fontFamily: '"Inter", sans-serif', fontWeight: 400, letterSpacing: '0' },
  body2: { fontFamily: '"Inter", sans-serif', fontWeight: 400 },
  caption: { fontFamily: '"Inter", sans-serif' },
  overline: { fontFamily: '"Syne", sans-serif', fontWeight: 600, letterSpacing: '0.18em' },
  button: {
    fontFamily: '"Syne", sans-serif',
    fontWeight: 700,
    letterSpacing: '0.01em',
    textTransform: 'none' as const,
  },
};

const baseShape = { borderRadius: 16 };

const baseComponents = {
  MuiButton: {
    styleOverrides: {
      root: {
        textTransform: 'none' as const,
        fontFamily: '"Syne", sans-serif',
        fontWeight: 700,
        borderRadius: 100,
        letterSpacing: '0',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        fontFamily: '"Syne", sans-serif',
        fontWeight: 600,
        borderRadius: 6,
        letterSpacing: '0',
      },
    },
  },
  MuiPaper: {
    styleOverrides: { root: { borderRadius: 20 } },
  },
};

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: ACCENT, contrastText: '#0A0A0A' },
    secondary: { main: '#555555' },
    background: { default: '#0A0A0A', paper: '#111111' },
    text: { primary: '#F0F0E8', secondary: '#666666' },
    divider: '#1A1A1A',
  },
  typography: baseTypography,
  shape: baseShape,
  components: {
    ...baseComponents,
    MuiCssBaseline: {
      styleOverrides: {
        ':root': { '--accent': ACCENT },
        '::selection': { background: ACCENT, color: '#0A0A0A' },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0A0A0A', contrastText: '#F0F0E8' },
    secondary: { main: '#888888' },
    background: { default: '#F5F5F2', paper: '#FFFFFF' },
    text: { primary: '#0A0A0A', secondary: '#666666' },
    divider: '#E5E5E2',
  },
  typography: baseTypography,
  shape: baseShape,
  components: {
    ...baseComponents,
    MuiCssBaseline: {
      styleOverrides: {
        ':root': { '--accent': ACCENT },
        '::selection': { background: '#0A0A0A', color: '#F0F0E8' },
      },
    },
  },
});
