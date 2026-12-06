import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import App from './App.jsx';
import { WatchlistProvider } from './state/WatchlistContext.jsx';
import { theme } from './theme.js';
import './styles.css';

if (window.location.search.startsWith('?/')) {
  const path = window.location.search.slice(1).replace(/~and~/g, '&');
  window.history.replaceState(
    null,
    '',
    `${import.meta.env.BASE_URL}${path}${window.location.hash}`,
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <WatchlistProvider>
          <App />
        </WatchlistProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
