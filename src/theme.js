import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#c4f06a', contrastText: '#171a11' },
    secondary: { main: '#a69bff' },
    background: { default: '#11131b', paper: '#191c27' },
    text: { primary: '#f3f1ec', secondary: '#a5a7b3' },
    error: { main: '#ff8585' },
    success: { main: '#9de3a1' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", sans-serif',
    h1: { fontWeight: 750, letterSpacing: '-0.045em' },
    h2: { fontWeight: 720, letterSpacing: '-0.04em' },
    h3: { fontWeight: 700, letterSpacing: '-0.03em' },
    button: { textTransform: 'none', fontWeight: 650 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(255,255,255,0.07)',
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});
