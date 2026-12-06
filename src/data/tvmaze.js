const API_BASE = 'https://api.tvmaze.com';

async function request(path, signal) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { signal });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('TVMaze could not be reached. Check your connection and try again.');
  }
  if (!response.ok) {
    if (response.status === 404) throw new Error('That show could not be found.');
    throw new Error('TVMaze could not load this information. Please try again.');
  }
  return response.json();
}

export function searchShows(query, signal) {
  return request(`/search/shows?q=${encodeURIComponent(query)}`, signal);
}

export function getShow(showId, signal) {
  return request(`/shows/${encodeURIComponent(showId)}`, signal);
}

export function getEpisodes(showId, signal) {
  return request(`/shows/${encodeURIComponent(showId)}/episodes`, signal);
}
