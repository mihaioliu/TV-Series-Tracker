# Project Plan: TV Series Tracker

## Initial idea

People who watch several television series often lose track of what they planned to watch, what they are currently following, and which episodes they have seen. This application is for viewers who want a lightweight, private tracker alongside a way to discover and inspect shows. It was selected because it combines a useful real-world journey with the Year 3 topics of routing, API requests, forms, reusable components, shared state, and accessible responsive UI.

## Scope

### Must have

- Search TVMaze for shows and display useful result cards.
- Open a nested show detail route with its genres, rating, status, schedule, summary, and episodes.
- Add shows to Planning, Watching, Completed, or Dropped; edit their status and remove them.
- Track watched episodes locally and calculate progress against the episode list.
- Keep user changes in localStorage; treat TVMaze as read-only programme information.
- Include loading, empty, success, and error feedback, plus a useful not-found route.

### Optional

- Search suggestions and small dashboard summaries, provided they support the main journey.
- Season-level actions that make episode tracking quicker.

### Deliberately excluded

- Authentication, payments, chat, recommendations, streaming-provider integration, and a custom backend.
- More than one primary public API, user-editable show metadata, and highly configurable screens.

## User journey

1. Start on a dashboard that summarizes the local watchlist and offers a clear route to discover shows.
2. Search by show name and review result cards.
3. Open a result to inspect its programme information and episode list.
4. Add it to a watchlist category and mark individual episodes or a whole season watched.
5. Return to the watchlist to filter by category, change a show's status, or remove it.

## Application structure

### Proposed routes

- `/` — dashboard and a small view of the local tracker.
- `/discover` — controlled show search and results.
- `/show/:showId` — show information, schedule, episodes, and local progress.
- `/watchlist` — local shows grouped or filtered by status.
- `*` — accessible not-found page.

### Proposed responsibilities

- `App` and the app shell — theme, navigation, shared state provider, and route table.
- Route screens — dashboard, discovery, show detail, watchlist, and not found.
- Reusable components — show cards, status selector, progress display, loading/error/empty states, and navigation.
- Data and state — a small TVMaze API module, a localStorage hook, and reducer/context for the shared watchlist.

## Data model

TVMaze show data is read-only and includes `id`, `name`, `image`, `genres`, `rating.average`, `status`, `schedule`, and HTML `summary`. Summary markup will be converted to readable text rather than inserted into the page as HTML.

Each local watchlist entry will contain:

```js
{
  show: { id, name, image, genres, rating, status, schedule, summary },
  status: "Planning" | "Watching" | "Completed" | "Dropped",
  watchedEpisodeIds: [101, 102],
  addedAt: "ISO-8601 timestamp"
}
```

The show ID is the stable key. Watched episode IDs must be unique and belong to that show; progress is watched episode count divided by known episode count. Status is required and must be one of the four supported values.

## Data source and storage

- Primary API: TVMaze public API at `https://api.tvmaze.com`.
- Search: `/search/shows?q=...`; detail: `/shows/:id`; episodes: `/shows/:id/episodes`.
- Search and detail requests need loading, empty, and error states. API absence or failure must not erase the local watchlist.
- Watchlist and episode progress are stored in browser localStorage through a reusable hook/reducer integration. There is no account sync.

## Interface plan

- Material UI theme with a dark ink/indigo foundation and warm accent; responsive app bar/navigation and card grid.
- Desktop: constrained content column and multi-column discovery/watchlist cards. Mobile: one-column cards, compact navigation, and full-width controls.
- Use clear page titles, concise metadata chips, poster artwork when supplied, visible search and watchlist actions, and progress indicators.
- Proposed Material UI components include `AppBar`, `Container`, `Card`, `Chip`, `TextField`, `Button`, `Select`, `Checkbox`, `LinearProgress`, `Alert`, `Skeleton`, and `Typography`.
- Wireframes (early layout): dashboard = welcome + discovery action + category counts + recent tracked shows; discovery = title/search field + result grid; detail = poster/title/facts + summary + season episode list; watchlist = title + category filters + tracked cards.

## Accessibility plan

- All actions are keyboard-operable and use visible focus styles.
- Inputs, icon buttons, status selectors, checkboxes, and progress indicators have accessible names or labels.
- Use semantic headings and landmarks, meaningful poster alt text, sufficient contrast, and text in addition to colour for status.
- Associate validation and request feedback with the relevant form or page; announce updates where appropriate.

## Testing plan

- Verify API summary text conversion does not expose markup as executable page content.
- Exercise status changes, entry removal, episode toggles, season toggles, and progress calculations, including empty/unknown episode lists.
- Check search validation, successful results, no results, and network error feedback.
- Check refresh persistence for status and watched episodes.
- Build the production bundle and manually inspect dashboard, discovery, detail, watchlist, mobile layout, and not-found route.

## Task breakdown

1. Record this plan and establish the Vite/React/MUI project foundation.
2. Implement routes, theme, shared local watchlist state, and storage.
3. Implement TVMaze search and show details with request states and safe summary handling.
4. Implement watchlist management and episode/season progress controls.
5. Add documentation, run the production build and focused checks, and capture desktop/mobile completion evidence.

## Changes during development

- The interface is branded as Reelwise and uses a dark, poster-focused visual system instead of the neutral early sketch. This gives the application a coherent identity without expanding its feature scope.
- Episode totals are cached with each local entry after a detail request. This lets dashboard and watchlist progress remain meaningful without adding episode tracking to search-result responses.
- Show summaries are parsed to plain text, with script/style nodes removed, rather than rendered as HTML. This keeps TVMaze content readable without treating API markup as trusted page markup.
- The project uses Node's built-in test runner for the pure reducer and progress logic; no additional test framework or runtime service was necessary.

## Completion evidence

The finished application follows the planned four main screens and not-found route. The dashboard, search, watchlist, show-detail episode tracker, shared reducer, local storage, and API error states are implemented. The main deviation from the sketch is the more distinctive Reelwise visual treatment; the original single-journey scope and data model remain intact.

Desktop dashboard:

![Reelwise dashboard at desktop width](screenshots/desktop.png)

Mobile dashboard:

![Reelwise dashboard at mobile width](screenshots/mobile.png)

Browser validation used a mocked TVMaze response because the browser environment could not resolve `api.tvmaze.com`; this exercised search cards, detail and episode rendering, HTML-summary handling, season marking, local persistence, and status changes. The screenshots show the clean local-data state and were captured at 1440px and 390px widths.
