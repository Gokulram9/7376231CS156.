import React, { useMemo } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import Layout from './components/Layout';
import NotificationList from './components/NotificationList';
import { useNotifications } from './hooks/useNotifications';
import logger from './services/logger';

function App() {
  // Define a premium dark theme
  const theme = useMemo(() => createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#4dabf7', // Bright blue
        light: '#74c0fc',
        dark: '#339af0',
      },
      secondary: {
        main: '#ff6b6b', // Coral
      },
      background: {
        default: '#0b0e14',
        paper: '#151921',
      },
      text: {
        primary: '#e9ecef',
        secondary: '#adb5bd',
      },
      divider: 'rgba(255, 255, 255, 0.08)',
    },
    typography: {
      fontFamily: '"Outfit", "Inter", "Roboto", sans-serif',
      h4: {
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h6: {
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          },
        },
      },
    },
  }), []);

  const notificationProps = useNotifications();

  React.useEffect(() => {
    logger.success('Application initialized');
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Layout {...notificationProps}>
          <NotificationList {...notificationProps} />
        </Layout>
      </Box>
    </ThemeProvider>
  );
}

export default App;
