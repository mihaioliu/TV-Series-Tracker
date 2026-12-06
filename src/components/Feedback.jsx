import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';

export function LoadingState({ label = 'Loading…' }) {
  return (
    <Box className="loading-state" role="status">
      <CircularProgress size={26} />
      <Typography color="text.secondary">{label}</Typography>
    </Box>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <Alert severity="error" className="feedback-alert" action={onRetry ? <Button color="inherit" size="small" onClick={onRetry}>Try again</Button> : undefined}>
      {message}
    </Alert>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <Box className="empty-state">
      <span className="empty-icon"><SearchOffRoundedIcon /></span>
      <Typography variant="h5" component="h2">{title}</Typography>
      <Typography color="text.secondary">{description}</Typography>
      {action}
    </Box>
  );
}
