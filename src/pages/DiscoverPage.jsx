import { useEffect, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import PageIntro from '../components/PageIntro.jsx';
import ShowCard from '../components/ShowCard.jsx';
import { EmptyState, ErrorState, LoadingState } from '../components/Feedback.jsx';
import { searchShows } from '../data/tvmaze.js';
import { useWatchlist } from '../state/WatchlistContext.jsx';

export default function DiscoverPage() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [validation, setValidation] = useState('');
  const [requestAttempt, setRequestAttempt] = useState(0);
  const { entries, addShow } = useWatchlist();

  useEffect(() => {
    if (!query) return undefined;
    const controller = new AbortController();
    setStatus('loading');
    setError('');
    searchShows(query, controller.signal)
      .then((data) => {
        setResults(data.map((result) => result.show));
        setStatus('success');
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'Something went wrong while searching.');
        setStatus('error');
      });
    return () => controller.abort();
  }, [query, requestAttempt]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) {
      setValidation('Enter a series title to search.');
      return;
    }
    setValidation('');
    setQuery(value);
    setRequestAttempt((attempt) => attempt + 1);
  };

  const handleAdd = (show) => {
    addShow(show, 'Planning');
  };

  return (
    <>
      <PageIntro
        eyebrow="THE SHOW FINDER"
        title="Find your next series."
        description="Search thousands of TV shows and keep the ones you love close."
      />
      <Box component="form" onSubmit={handleSubmit} className="search-panel" noValidate>
        <TextField
          fullWidth
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            if (validation) setValidation('');
          }}
          label="Series title"
          placeholder="Try “The Bear” or “Severance”"
          error={Boolean(validation)}
          helperText={validation || 'Search by the name of a TV series'}
          inputProps={{ 'aria-label': 'Series title' }}
        />
        <Button type="submit" variant="contained" size="large" startIcon={<SearchRoundedIcon />}>
          Search
        </Button>
      </Box>

      {status === 'idle' && (
        <div className="discovery-prompt">
          <span className="discovery-symbol"><SearchRoundedIcon /></span>
          <Typography variant="h5" component="h2">Your next watch is out there.</Typography>
          <Typography color="text.secondary">Search for a show to explore its details and episodes.</Typography>
        </div>
      )}
      {status === 'loading' && <LoadingState label={`Looking for “${query}”…`} />}
      {status === 'error' && <ErrorState message={error} onRetry={() => setRequestAttempt((attempt) => attempt + 1)} />}
      {status === 'success' && results.length === 0 && (
        <EmptyState
          title={`No shows found for “${query}”`}
          description="Try a different spelling or a shorter title."
        />
      )}
      {status === 'success' && results.length > 0 && (
        <section className="section-block results-section" aria-live="polite">
          <div className="section-heading">
            <div>
              <Typography className="eyebrow">SEARCH RESULTS</Typography>
              <Typography variant="h2" component="h2">{results.length} {results.length === 1 ? 'show' : 'shows'} for “{query}”</Typography>
            </div>
          </div>
          <div className="result-grid">
            {results.map((show) => (
              <div className="result-grid-item" key={show.id}>
                <ShowCard
                  show={show}
                  tracked={entries.some((entry) => entry.show.id === show.id)}
                  onAdd={handleAdd}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
