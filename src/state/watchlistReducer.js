export const WATCH_STATUSES = ['Planning', 'Watching', 'Completed', 'Dropped'];

export function watchlistReducer(entries, action) {
  switch (action.type) {
    case 'show/added': {
      if (entries.some((entry) => entry.show.id === action.show.id)) return entries;
      return [
        {
          show: action.show,
          status: action.status || 'Planning',
          watchedEpisodeIds: [],
          totalEpisodes: action.totalEpisodes || 0,
          addedAt: new Date().toISOString(),
        },
        ...entries,
      ];
    }
    case 'status/changed':
      if (!WATCH_STATUSES.includes(action.status)) return entries;
      return entries.map((entry) =>
        entry.show.id === action.showId ? { ...entry, status: action.status } : entry,
      );
    case 'episode/toggled':
      return entries.map((entry) => {
        if (entry.show.id !== action.showId) return entry;
        const watched = entry.watchedEpisodeIds.includes(action.episodeId);
        return {
          ...entry,
          watchedEpisodeIds: watched
            ? entry.watchedEpisodeIds.filter((id) => id !== action.episodeId)
            : [...entry.watchedEpisodeIds, action.episodeId],
        };
      });
    case 'episodes/count-set':
      return entries.map((entry) =>
        entry.show.id === action.showId
          ? { ...entry, totalEpisodes: action.totalEpisodes }
          : entry,
      );
    case 'season/toggled': {
      const { showId, episodeIds, watched } = action;
      return entries.map((entry) => {
        if (entry.show.id !== showId) return entry;
        const ids = new Set(entry.watchedEpisodeIds);
        episodeIds.forEach((id) => (watched ? ids.add(id) : ids.delete(id)));
        return { ...entry, watchedEpisodeIds: [...ids] };
      });
    }
    case 'show/removed':
      return entries.filter((entry) => entry.show.id !== action.showId);
    default:
      return entries;
  }
}
