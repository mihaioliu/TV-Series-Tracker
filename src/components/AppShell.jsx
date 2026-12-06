import { Alert, AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, NavLink, Outlet } from 'react-router-dom';
import LocalMoviesRoundedIcon from '@mui/icons-material/LocalMoviesRounded';
import { useWatchlist } from '../state/WatchlistContext.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/discover' },
  { label: 'My watchlist', to: '/watchlist' },
];

export default function AppShell() {
  const { entries, storageError } = useWatchlist();

  return (
    <>
      <AppBar position="sticky" elevation={0} className="app-bar">
        <Container maxWidth="lg">
          <Toolbar disableGutters className="toolbar">
            <Button component={RouterLink} to="/" className="brand" aria-label="Reelwise home">
              <span className="brand-mark"><LocalMoviesRoundedIcon /></span>
              <span>reelwise</span>
            </Button>
            <Box component="nav" aria-label="Main navigation" className="main-nav">
              {links.map(({ label, to }) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  {label}
                  {to === '/watchlist' && entries.length > 0 && (
                    <span className="nav-count">{entries.length}</span>
                  )}
                </NavLink>
              ))}
            </Box>
            <Typography variant="caption" className="private-note">
              Your list stays on this device
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="main" className="main-content">
        <Container maxWidth="lg">
          {storageError && <Alert severity="warning" className="storage-alert">{storageError}</Alert>}
          <Outlet />
        </Container>
      </Box>
      <footer className="site-footer">
        <Container maxWidth="lg">
          <span>Made for your next great series.</span>
          <span>Show information by TVMaze</span>
        </Container>
      </footer>
    </>
  );
}
