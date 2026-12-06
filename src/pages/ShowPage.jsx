import { useEffect, useMemo, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Alert, Button, Checkbox, Chip, FormControlLabel, Stack, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { ErrorState, LoadingState } from '../components/Feedback.jsx';
import { Poster } from '../components/ShowCard.jsx';
import ShowProgress from '../components/ShowProgress.jsx';
import { getEpisodes, getShow } from '../data/tvmaze.js';
import { useWatchlist } from '../state/WatchlistContext.jsx';
import { summaryToText } from '../utils/summary.js';
import { getProgress } from '../utils/progress.js';

function formatSchedule(schedule = {}) {
  const days = schedule.days?.join(', ');
  if (!days && !schedule.time) return 'Schedule not announced';
  return [days, schedule.time].filter(Boolean).join(' · ');
}

function formatEpisode(episode) {
  const number = episode.number ? `E${String(episode.number).padStart(2, '0')}` : 'Special';
  return `S${String(episode.season || 0).padStart(2, '0')} ${number}`;
}

export default function ShowPage() {
  const { showId } = useParams();
  const [detail, setDetail] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const { entries, addShow, setEpisodeCount, changeStatus, toggleEpisode, toggleSeason } = useWatchlist();
  const numericId = Number(showId);
  const entry = entries.find((item) => item.show.id === numericId);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');
    Promise.all([
      getShow(showId, controller.signal),
      getEpisodes(showId, controller.signal),
    ])
      .then(([show, episodes]) => {
        setDetail({ show, episodes });
        setEpisodeCount(show.id, episodes.length);
        setStatus('success');
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'This series could not be loaded.');
        setStatus('error');
      });
    return () => controller.abort();
  }, [showId, attempt]);

  const groupedEpisodes = useMemo(() => {
    if (!detail) return [];
    const groups = new Map();
    [...detail.episodes]
      .sort((a, b) => (a.season || 0) - (b.season || 0) || (a.number || 0) - (b.number || 0))
      .forEach((episode) => {
        const key = episode.season || 0;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(episode);
      });
    return [...groups.entries()];
  }, [detail]);

  if (status === 'loading') return <LoadingState label="Loading series and episodes…" />;
  if (status === 'error') {
    return (
      <div className="detail-feedback">
        <ErrorState message={error} onRetry={() => setAttempt((value) => value + 1)} />
        <Button component={RouterLink} to="/discover" startIcon={<ArrowBackRoundedIcon />}>Back to discover</Button>
      </div>
    );
  }
  if (!detail) return null;

  const { show, episodes } = detail;
  const { watched, total, percent } = getProgress(entry?.watchedEpisodeIds, episodes);
  const summary = summaryToText(show.summary) || 'No summary is available for this series.';

  return (
    <>
      <Button component={RouterLink} to="/discover" startIcon={<ArrowBackRoundedIcon />} className="back-link">Back to discover</Button>
      <section className="detail-hero">
        <Poster show={show} className="detail-poster" />
        <div className="detail-copy">
          <div className="detail-kickers">
            {show.type && <Chip label={show.type} size="small" />}
            {show.language && <Chip label={show.language} size="small" />}
            {show.rating?.average != null && <span className="rating"><StarRoundedIcon fontSize="inherit" /> {show.rating.average} / 10</span>}
          </div>
          <Typography variant="h1" component="h1" className="detail-title">{show.name}</Typography>
          <Stack direction="row" gap={0.75} flexWrap="wrap" className="detail-genres">
            {show.genres?.map((genre) => <Chip key={genre} label={genre} size="small" color="secondary" variant="outlined" />)}
          </Stack>
          <Typography color="text.secondary" className="detail-summary">{summary}</Typography>
          <div className="detail-facts">
            <div><span>Status</span><strong>{show.status || 'Unknown'}</strong></div>
            <div><span>Schedule</span><strong>{formatSchedule(show.schedule)}</strong></div>
            <div><span>Network</span><strong>{show.network?.name || show.webChannel?.name || 'Not listed'}</strong></div>
          </div>
          <div className="detail-actions">
            {entry ? (
              <FormControlLabel
                control={
                  <select
                    className="native-status-select"
                    aria-label={`Watchlist status for ${show.name}`}
                    value={entry.status}
                    onChange={(event) => changeStatus(show.id, event.target.value)}
                  >
                    {['Planning', 'Watching', 'Completed', 'Dropped'].map((option) => <option key={option}>{option}</option>)}
                  </select>
                }
                label="Your status"
                labelPlacement="start"
              />
            ) : (
              <Button variant="contained" size="large" startIcon={<AddRoundedIcon />} onClick={() => addShow(show, 'Planning', episodes.length)}>
                Add to planning
              </Button>
            )}
            {entry && <span className="tracked-label"><CheckRoundedIcon fontSize="small" /> In your watchlist</span>}
          </div>
        </div>
      </section>

      <section className="episode-section" aria-labelledby="episodes-title">
        <div className="section-heading episode-heading">
          <div>
            <Typography className="eyebrow">YOUR PROGRESS</Typography>
            <Typography variant="h2" component="h2" id="episodes-title">Episodes</Typography>
            <Typography color="text.secondary">{episodes.length} episodes across {groupedEpisodes.length} {groupedEpisodes.length === 1 ? 'season' : 'seasons'}</Typography>
          </div>
          {entry && (
            <div className="episode-progress-summary">
              <strong>{percent}%</strong>
              <span>{watched} / {total} watched</span>
            </div>
          )}
        </div>
        {entry && <ShowProgress watched={watched} total={total} />}
        {!entry && (
          <Alert severity="info" className="episode-hint">Add this series to your watchlist to start tracking episodes.</Alert>
        )}
        {episodes.length === 0 ? (
          <Alert severity="info">No episode information is available for this series yet.</Alert>
        ) : (
          <div className="season-list">
            {groupedEpisodes.map(([season, seasonEpisodes]) => {
              const ids = seasonEpisodes.map((episode) => episode.id);
              const allWatched = Boolean(entry) && ids.every((id) => entry.watchedEpisodeIds.includes(id));
              const seasonTitle = season === 0 ? 'Specials' : `Season ${season}`;
              return (
                <section key={season} className="season-block" aria-labelledby={`season-${season}`}>
                  <div className="season-heading">
                    <div>
                      <Typography variant="h5" component="h3" id={`season-${season}`}>{seasonTitle}</Typography>
                      <Typography variant="body2" color="text.secondary">{seasonEpisodes.length} {seasonEpisodes.length === 1 ? 'episode' : 'episodes'}</Typography>
                    </div>
                    {entry && (
                      <Button
                        size="small"
                        onClick={() => toggleSeason(show.id, ids, !allWatched)}
                      >
                        {allWatched ? 'Mark season unwatched' : 'Mark season watched'}
                      </Button>
                    )}
                  </div>
                  <div className="episode-list">
                    {seasonEpisodes.map((episode) => (
                      <div className={`episode-row${entry?.watchedEpisodeIds.includes(episode.id) ? ' episode-watched' : ''}`} key={episode.id}>
                        <Checkbox
                          checked={entry?.watchedEpisodeIds.includes(episode.id) || false}
                          disabled={!entry}
                          onChange={() => toggleEpisode(show.id, episode.id)}
                          inputProps={{ 'aria-label': `Mark ${episode.name} watched` }}
                        />
                        <div className="episode-info">
                          <Typography variant="caption" className="episode-number">{formatEpisode(episode)}</Typography>
                          <Typography component="h4" variant="body1">{episode.name || 'Untitled episode'}</Typography>
                          {episode.airdate && <Typography variant="caption" color="text.secondary">{episode.airdate}</Typography>}
                        </div>
                        {episode.runtime && <Typography variant="caption" color="text.secondary">{episode.runtime} min</Typography>}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
