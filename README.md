# Reelwise — TV Series Tracker

Reelwise is a small, responsive TV discovery and watchlist app. Search the TVMaze catalogue, inspect show details and episode schedules, then keep your watch status and episode progress privately in your browser.

## Features

- Search TV shows and view posters, genres, ratings, premiere years, and summaries.
- Inspect show status, schedule, network, and episode lists on a shareable detail route.
- Organize shows into Planning, Watching, Completed, and Dropped.
- Mark episodes or an entire season watched and view progress against the episode list.
- Keep watchlist edits and episode progress in localStorage; no account or backend is used.
- Keyboard-friendly navigation, labelled controls, responsive Material UI styling, and loading/error/empty states.

## Setup

Requirements: Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. No API key or environment variables are required. `.env.example` is included to make that explicit.

The production build is deployed through GitHub Actions to GitHub Pages at the repository subpath
`https://mihaioliu.github.io/TV-Series-Tracker/`. Direct `file://` opening of `index.html` will not load
the Vite application; use `npm run dev`, `npm run preview`, or the GitHub Pages deployment.

## Routes

- `/` — dashboard and local watchlist overview.
- `/discover` — controlled show search.
- `/show/:showId` — show information and episode tracking.
- `/watchlist` — filter, edit, and remove locally tracked shows.
- Any unknown path displays the not-found page.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Preview the production bundle locally. |
| `npm test` | Run focused reducer and progress-calculation tests. |

## Data source and storage

Programme information comes from the public [TVMaze API](https://www.tvmaze.com/api). Search results use `/search/shows`; show details and episodes use `/shows/:id` and `/shows/:id/episodes`. TVMaze summary HTML is parsed into plain text before it is rendered. The app does not modify or send data to TVMaze.

Tracked shows, status, episode IDs, and known episode totals are stored in the browser under `reelwise-watchlist-v1`. This data is private to the current browser profile and is not synchronized across devices.

## Known limitations

- The app requires an internet connection to search or load show/episode information; TVMaze availability and browser connectivity affect those screens.
- Watchlist data is local to one browser. Clearing site storage removes it, and there is no account-based backup or sync.
- TVMaze may omit posters, ratings, schedules, or episode data. Missing fields are shown as unavailable rather than inferred.
- Progress is episode-based; there is no half-episode tracking, recommendations, or streaming-provider availability.
