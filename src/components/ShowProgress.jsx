import { Box, LinearProgress, Typography } from '@mui/material';

export default function ShowProgress({ watched, total, compact = false }) {
  const percent = total ? Math.round((watched / total) * 100) : 0;
  return (
    <Box className={`progress-block${compact ? ' compact' : ''}`}>
      <Box className="progress-label">
        <Typography variant="body2">{total ? `${watched} of ${total} episodes` : 'Episode count unavailable'}</Typography>
        {total > 0 && <Typography variant="body2" color="text.secondary">{percent}%</Typography>}
      </Box>
      <LinearProgress
        variant="determinate"
        value={percent}
        aria-label={total ? `${percent}% of episodes watched` : 'Episode progress unavailable'}
        aria-valuetext={total ? `${watched} of ${total} episodes watched` : 'Episode count unavailable'}
      />
    </Box>
  );
}
