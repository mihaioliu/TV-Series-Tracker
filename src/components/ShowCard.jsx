import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Link as RouterLink } from 'react-router-dom';
import { summaryToText } from '../utils/summary.js';

function Poster({ show, className = '' }) {
  return (
    <div className={`poster ${className}`}>
      {show.image?.medium ? (
        <img src={show.image.medium} alt={`${show.name} poster`} loading="lazy" />
      ) : (
        <div className="poster-fallback" aria-label={`No poster available for ${show.name}`}>
          <span>{show.name.slice(0, 1)}</span>
        </div>
      )}
    </div>
  );
}

export { Poster };

export default function ShowCard({ show, tracked, onAdd }) {
  const genres = show.genres?.slice(0, 2) || [];
  const summary = summaryToText(show.summary);

  return (
    <Card className="show-card">
      <RouterLink to={`/show/${show.id}`} className="show-card-link" aria-label={`View ${show.name}`}>
        <Poster show={show} />
        <CardContent className="show-card-content">
          <Stack direction="row" spacing={0.75} alignItems="center" className="show-card-meta">
            {show.rating?.average != null && (
              <span className="rating"><StarRoundedIcon fontSize="inherit" /> {show.rating.average}</span>
            )}
            {show.premiered && <span>{show.premiered.slice(0, 4)}</span>}
          </Stack>
          <Typography component="h2" variant="h6" className="show-card-title">{show.name}</Typography>
          {genres.length > 0 && (
            <Stack direction="row" gap={0.65} flexWrap="wrap" className="genre-list">
              {genres.map((genre) => <Chip key={genre} label={genre} size="small" />)}
            </Stack>
          )}
          {summary && <Typography color="text.secondary" className="show-card-summary">{summary}</Typography>}
        </CardContent>
      </RouterLink>
      <Box className="show-card-action">
        {tracked ? (
          <Button size="small" component={RouterLink} to="/watchlist" startIcon={<CheckRoundedIcon />}>
            In your list
          </Button>
        ) : (
          <Button size="small" onClick={() => onAdd(show)} startIcon={<AddRoundedIcon />}>
            Add to planning
          </Button>
        )}
      </Box>
    </Card>
  );
}
