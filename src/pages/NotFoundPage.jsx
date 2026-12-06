import { Button, Typography } from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <Typography className="eyebrow">OFF SCRIPT</Typography>
      <Typography variant="h1" component="h1">404</Typography>
      <Typography variant="h4" component="h2">This scene isn’t in the series.</Typography>
      <Typography color="text.secondary">The page may have moved, or that route never existed.</Typography>
      <Button component={RouterLink} to="/" variant="contained" startIcon={<HomeRoundedIcon />}>Back to home</Button>
    </section>
  );
}
