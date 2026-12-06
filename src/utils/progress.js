export function getProgress(watchedEpisodeIds = [], episodes = []) {
  const total = Array.isArray(episodes) ? episodes.length : episodes;
  const watched = Array.isArray(episodes)
    ? episodes.reduce(
      (count, episode) => count + (watchedEpisodeIds.includes(episode.id) ? 1 : 0),
      0,
    )
    : Math.min(watchedEpisodeIds.length, total);
  return { watched, total, percent: total ? Math.round((watched / total) * 100) : 0 };
}
