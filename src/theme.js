import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0476F2', contrastText: '#000000' },
    secondary: { main: '#a69bff' },
    background: { default: '#F3F1EC', paper: '#F3F1EC' },
    text: { primary: '#11131B', secondary: '#11131B' },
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
          border: '1px solid  rgba(4,118,242,...)',
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});
