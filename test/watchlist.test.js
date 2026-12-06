import test from 'node:test';
import assert from 'node:assert/strict';
import { getProgress } from '../src/utils/progress.js';
import { watchlistReducer } from '../src/state/watchlistReducer.js';

const show = { id: 8, name: 'Example Show' };

test('progress counts only known watched episodes and handles no episode list', () => {
  const episodes = [{ id: 1 }, { id: 2 }, { id: 3 }];
  assert.deepEqual(getProgress([1, 3, 99], episodes), { watched: 2, total: 3, percent: 67 });
  assert.deepEqual(getProgress([1, 2], 0), { watched: 0, total: 0, percent: 0 });
  assert.deepEqual(getProgress([1, 2], 4), { watched: 2, total: 4, percent: 50 });
});

test('reducer adds a show once and updates status immutably', () => {
  const initial = [];
  const added = watchlistReducer(initial, { type: 'show/added', show });
  assert.equal(initial.length, 0);
  assert.equal(added[0].status, 'Planning');
  assert.equal(watchlistReducer(added, { type: 'show/added', show }), added);

  const changed = watchlistReducer(added, {
    type: 'status/changed',
    showId: 8,
    status: 'Watching',
  });
  assert.equal(changed[0].status, 'Watching');
  assert.equal(added[0].status, 'Planning');
  assert.equal(
    watchlistReducer(changed, { type: 'status/changed', showId: 8, status: 'Invalid' }),
    changed,
  );
});

test('episode and season actions keep watched episode IDs unique', () => {
  let entries = watchlistReducer([], { type: 'show/added', show });
  entries = watchlistReducer(entries, { type: 'season/toggled', showId: 8, episodeIds: [1, 2], watched: true });
  entries = watchlistReducer(entries, { type: 'episode/toggled', showId: 8, episodeId: 2 });
  assert.deepEqual(entries[0].watchedEpisodeIds, [1]);

  entries = watchlistReducer(entries, { type: 'season/toggled', showId: 8, episodeIds: [2, 3], watched: true });
  assert.deepEqual(entries[0].watchedEpisodeIds, [1, 2, 3]);
  entries = watchlistReducer(entries, { type: 'show/removed', showId: 8 });
  assert.deepEqual(entries, []);
});
