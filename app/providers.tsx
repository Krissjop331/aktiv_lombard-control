'use client';

import { ReactNode } from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import './globals.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#c9a227' }, // gold
    background: { default: '#0f1115', paper: '#12151c' },
    text: { primary: '#ffffff' },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCard: {
      styleOverrides: { root: { border: '1px solid rgba(201,162,39,0.2)' } },
    },
  },
  typography: {
    // базовый размер (было ~14px)
    fontSize: 16,
    fontFamily: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Arial'].join(','),
    h3: { fontSize: '2.2rem', fontWeight: 900 },
    h4: { fontSize: '1.8rem', fontWeight: 800 },
    h5: { fontSize: '1.45rem', fontWeight: 800 },
    h6: { fontSize: '1.2rem', fontWeight: 700 },
    subtitle1: { fontSize: '1.15rem', fontWeight: 600 },
    body1: { fontSize: '1.05rem' },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
