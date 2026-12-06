import { useMemo, useState } from 'react';
import { Button, Card, CardContent, Chip, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { Link as RouterLink } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import ShowProgress from '../components/ShowProgress.jsx';
import { EmptyState } from '../components/Feedback.jsx';
import { useWatchlist } from '../state/WatchlistContext.jsx';
import { WATCH_STATUSES } from '../state/watchlistReducer.js';
import { getProgress } from '../utils/progress.js';

export default function WatchlistPage() {
  const [filter, setFilter] = useState('All shows');
  const { entries, changeStatus, removeShow } = useWatchlist();
  const shownEntries = useMemo(
    () => filter === 'All shows' ? entries : entries.filter((entry) => entry.status === filter),
    [entries, filter],
  );

  return (
    <>
      <PageIntro
        eyebrow="YOUR PERSONAL COLLECTION"
        title="My watchlist."
        description="Every series you are planning, watching, or have wrapped up."
      >
        <FormControl className="filter-control" size="small">
          <InputLabel id="watchlist-filter-label">Show</InputLabel>
          <Select
            labelId="watchlist-filter-label"
            id="watchlist-filter"
            value={filter}
            label="Show"
            onChange={(event) => setFilter(event.target.value)}
          >
            <MenuItem value="All shows">All shows ({entries.length})</MenuItem>
            {WATCH_STATUSES.map((status) => (
              <MenuItem key={status} value={status}>{status} ({entries.filter((entry) => entry.status === status).length})</MenuItem>
            ))}
          </Select>
        </FormControl>
      </PageIntro>

      {entries.length === 0 ? (
        <EmptyState
          title="Nothing on your list yet"
          description="Find a show that sounds good and add it to Planning."
          action={<Button component={RouterLink} to="/discover" variant="contained">Discover shows</Button>}
        />
      ) : shownEntries.length === 0 ? (
        <EmptyState title={`No ${filter.toLowerCase()} shows`} description="Choose another category or update a show's status." />
      ) : (
        <div className="watchlist-grid">
          {shownEntries.map((entry) => {
            const progress = getProgress(entry.watchedEpisodeIds, entry.totalEpisodes || 0);
            return (
              <div key={entry.show.id}>
                <Card className="watchlist-card">
                  <CardContent>
                    <div className="watchlist-card-top">
                      {entry.show.image?.medium ? (
                        <img className="watchlist-poster" src={entry.show.image.medium} alt={`${entry.show.name} poster`} loading="lazy" />
                      ) : (
                        <div className="watchlist-poster poster-placeholder" aria-hidden="true">{entry.show.name.slice(0, 1)}</div>
                      )}
                      <div className="watchlist-info">
                        <Typography variant="h6" component="h2">{entry.show.name}</Typography>
                        <Chip size="small" label={entry.status} className={`status-chip status-${entry.status.toLowerCase()}`} />
                        {entry.show.genres?.length > 0 && (
                          <Typography variant="body2" color="text.secondary">{entry.show.genres.slice(0, 2).join(' · ')}</Typography>
                        )}
                      </div>
                    </div>
                    <ShowProgress watched={progress.watched} total={progress.total} compact />
                    <FormControl fullWidth size="small" className="status-select">
                      <InputLabel id={`status-label-${entry.show.id}`}>Status</InputLabel>
                      <Select
                        labelId={`status-label-${entry.show.id}`}
                        value={entry.status}
                        label="Status"
                        onChange={(event) => changeStatus(entry.show.id, event.target.value)}
                      >
                        {WATCH_STATUSES.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                      </Select>
                    </FormControl>
                    <Stack direction="row" justifyContent="space-between" className="watchlist-actions">
                      <Button component={RouterLink} to={`/show/${entry.show.id}`} size="small" endIcon={<OpenInNewRoundedIcon />}>Episodes</Button>
                      <Button
                        size="small"
                        color="error"
                        startIcon={<DeleteOutlineRoundedIcon />}
                        onClick={() => removeShow(entry.show.id)}
                        aria-label={`Remove ${entry.show.name} from watchlist`}
                      >
                        Remove
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
