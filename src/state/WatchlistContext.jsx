import { createContext, useContext, useMemo, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { watchlistReducer } from './watchlistReducer.js';

const WatchlistContext = createContext(null);
const STORAGE_KEY = 'reelwise-watchlist-v1';

export function WatchlistProvider({ children }) {
  const [savedEntries, setSavedEntries, storageError] = useLocalStorage(STORAGE_KEY, []);
  const [entries, dispatch] = useReducer(watchlistReducer, savedEntries);

  const update = (action) => {
    const nextEntries = watchlistReducer(entries, action);
    dispatch(action);
    setSavedEntries(nextEntries);
  };

  const value = useMemo(
    () => ({
      entries,
      storageError,
      addShow: (show, status, totalEpisodes) =>
        update({ type: 'show/added', show, status, totalEpisodes }),
      setEpisodeCount: (showId, totalEpisodes) =>
        update({ type: 'episodes/count-set', showId, totalEpisodes }),
      changeStatus: (showId, status) => update({ type: 'status/changed', showId, status }),
      toggleEpisode: (showId, episodeId) =>
        update({ type: 'episode/toggled', showId, episodeId }),
      toggleSeason: (showId, episodeIds, watched) =>
        update({ type: 'season/toggled', showId, episodeIds, watched }),
      removeShow: (showId) => update({ type: 'show/removed', showId }),
    }),
    [entries, storageError],
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error('useWatchlist must be used within WatchlistProvider.');
  return context;
}
