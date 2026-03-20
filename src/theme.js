import { createTheme } from '@mui/material/styles';
import { alpha } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#0f172a' }, // deep slate
    secondary: { main: '#fbbf24' }, // warm gold
    background: {
      default: '#070A12',
      paper: '#070A12',
    },
    text: {
      primary: '#E5E7EB',
      secondary: '#A3AAB7',
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      "'Roboto', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: { fontWeight: 800, letterSpacing: '-0.05em' },
    h2: { fontWeight: 750, letterSpacing: '-0.04em' },
    h3: { fontWeight: 700, letterSpacing: '-0.03em' },
    body1: { lineHeight: 1.75 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '::selection': {
          backgroundColor: alpha('#fbbf24', 0.25),
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: 'none',
          fontWeight: 700,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${alpha('#94a3b8', 0.22)}`,
          backgroundImage:
            'radial-gradient(1200px circle at 0% 0%, rgba(251,191,36,0.08), transparent 40%), radial-gradient(900px circle at 100% 0%, rgba(59,130,246,0.10), transparent 45%)',
          backgroundColor: alpha('#020617', 0.5),
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
      },
    },
  },
});

export default theme;
