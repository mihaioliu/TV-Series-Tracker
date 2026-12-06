import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import PlaylistAddCheckRoundedIcon from '@mui/icons-material/PlaylistAddCheckRounded';
import { Link as RouterLink } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import ShowProgress from '../components/ShowProgress.jsx';
import { EmptyState } from '../components/Feedback.jsx';
import { useWatchlist } from '../state/WatchlistContext.jsx';
import { getProgress } from '../utils/progress.js';

const categories = [
  { title: 'Planning', color: 'lime', description: 'On your radar' },
  { title: 'Watching', color: 'violet', description: 'In rotation' },
  { title: 'Completed', color: 'blue', description: 'All caught up' },
  { title: 'Dropped', color: 'rose', description: 'Not for now' },
];

export default function HomePage() {
  const { entries } = useWatchlist();

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <Chip icon={<AutoAwesomeRoundedIcon />} label="Your personal TV companion" className="hero-chip" />
          <Typography variant="h1" component="h1" className="hero-title">
            A better way to<br /><span>keep your place.</span>
          </Typography>
          <Typography color="text.secondary" className="hero-description">
            Find your next favorite, keep every show organized, and pick up right where you left off.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} className="hero-actions">
            <Button component={RouterLink} to="/discover" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />}>
              Find a series
            </Button>
            <Button component={RouterLink} to="/watchlist" variant="outlined" size="large">
              Open my watchlist
            </Button>
          </Stack>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-disc"><span>RW</span></div>
          <div className="floating-tag tag-top">Next episode?</div>
          <div className="floating-tag tag-bottom">Right where you left off</div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="overview-heading">
        <div className="section-heading">
          <div>
            <Typography className="eyebrow">YOUR COLLECTION</Typography>
            <Typography variant="h2" component="h2" id="overview-heading">Your watchlist, at a glance</Typography>
          </div>
          <Button component={RouterLink} to="/watchlist" endIcon={<ArrowForwardRoundedIcon />}>View all</Button>
        </div>
        <div className="stat-grid">
          {categories.map(({ title, color, description }) => {
            const count = entries.filter((entry) => entry.status === title).length;
            return (
              <Card key={title} className={`stat-card stat-${color}`}>
                <CardContent>
                  <Typography color="text.secondary">{description}</Typography>
                  <Typography variant="h3" component="p">{count.toString().padStart(2, '0')}</Typography>
                  <Typography variant="body2">{title}</Typography>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section-block" aria-labelledby="continue-heading">
        <div className="section-heading">
          <div>
            <Typography className="eyebrow">PICK UP WHERE YOU LEFT OFF</Typography>
            <Typography variant="h2" component="h2" id="continue-heading">Recently in your list</Typography>
          </div>
        </div>
        {entries.length === 0 ? (
          <EmptyState
            title="Your next story starts here"
            description="Search the TVMaze catalogue and add a show to your Planning list."
            action={<Button component={RouterLink} to="/discover" variant="contained">Discover shows</Button>}
          />
        ) : (
          <Box className="recent-grid">
            {entries.slice(0, 3).map((entry) => {
              const { watched, total } = getProgress(entry.watchedEpisodeIds, entry.totalEpisodes || 0);
              return (
                <Card key={entry.show.id} className="recent-card">
                  <CardContent>
                    <div className="recent-title-row">
                      <div>
                        <Typography variant="h6" component="h3">{entry.show.name}</Typography>
                        <Chip size="small" label={entry.status} className="status-chip" />
                      </div>
                      <PlaylistAddCheckRoundedIcon color="primary" />
                    </div>
                    <ShowProgress watched={watched} total={total} compact />
                    <Button component={RouterLink} to={`/show/${entry.show.id}`} endIcon={<ArrowForwardRoundedIcon />}>
                      View series
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        )}
      </section>
    </>
  );
}
