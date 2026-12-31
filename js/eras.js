/* Which ideology each historical era shows. No page code, so that the
   validation script can use it too. */
import { findClosest } from './matching.js';
import { people, isMatchable, closestPeople } from './people.js';

export const ERA_CAP = 2;

/* The rule used before the cap, kept for sessions saved by these versions. */
const UNCAPPED_VERSIONS = ['0.5.0'];

const EPSILON = 1e-9;

/* Closest first; equal distances in order of ideology id. */
const closestFirst = (a, b) => Math.abs(a.dist - b.dist) > EPSILON ? a.dist - b.dist : (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/* ranked[i] lists era i's eligible matches, closest first. Chooses one per era
   so that, in this order of priority:
     1. appearances beyond the cap are as few as possible (none, if the eras
        have enough alternatives);
     2. the total distance is as small as possible;
     3. among equal totals, earlier eras get their closer choice.
   Each era needs only its first few candidates: the other eras can fill at
   most that many ideologies to the cap, less one. */
export function selectWithCap(ranked, cap = ERA_CAP) {
  const depth = Math.floor((ranked.length - 1) / cap) + 1;
  const picks = [];
  const used = new Map();
  let best = null;

  (function search(era, excess, total) {
    if (best && (excess > best.excess || (excess === best.excess && total >= best.total - EPSILON))) return;
    if (era === ranked.length) { best = { excess, total, picks: [...picks] }; return; }
    for (const match of ranked[era].slice(0, depth)) {
      const count = (used.get(match.id) ?? 0) + 1;
      used.set(match.id, count);
      picks.push(match);
      search(era + 1, excess + (count > cap ? 1 : 0), total + match.dist);
      picks.pop();
      used.set(match.id, count - 1);
    }
  })(0, 0, 0);

  return best;
}

/* One result per period, in period order:
     match     the ideology shown;
     closest   the closest eligible ideology, ignoring the cap;
     replaced  closer ideologies passed over because they already appear
               the maximum number of times (empty if match is the closest);
     overCap   true if the match appears more than the cap allows, which only
               happens when the eras lack alternatives. */
export function eraMatches(scores, ideologies, periods, method) {
  const eligible = periods.map(p => ideologies.filter(i => i.eras.includes(p.key)));
  if (UNCAPPED_VERSIONS.includes(method)) {
    return eligible.map((candidates, i) => {
      const match = findClosest(scores, candidates);
      return { period: periods[i], match, closest: match, replaced: [], overCap: false };
    });
  }

  const ranked = eligible.map(candidates =>
    [findClosest(scores, candidates, candidates.length)].flat().filter(Boolean).sort(closestFirst));
  const chosen = ranked.filter(r => r.length);
  const { picks } = selectWithCap(chosen);
  const times = new Map();
  for (const p of picks) times.set(p.id, (times.get(p.id) ?? 0) + 1);

  let next = 0;
  return periods.map((period, i) => {
    if (!ranked[i].length) return { period, match: null, closest: null, replaced: [], overCap: false };
    const match = picks[next++];
    const closer = ranked[i].slice(0, ranked[i].findIndex(m => m.id === match.id));
    return { period, match, closest: ranked[i][0], replaced: closer, overCap: times.get(match.id) > ERA_CAP };
  });
}

/* The sentence shown under a result that the cap affected, or "". */
export function eraNote({ replaced, overCap }) {
  if (overCap) return 'Shown more than twice: this era has no other eligible ideology that could take its place.';
  if (!replaced.length) return '';
  const names = replaced.map(m => m.name);
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  const verb = names.length === 1 ? 'is at least as close a match here but already appears' : 'are at least as close matches here but already appear';
  return `Shown instead of ${list}, which ${verb} twice in other eras. Each ideology is shown at most twice, in the combination that stays closest to your answers overall.`;
}

/* Only people classed as philosophers or political thinkers ("proposed") with
   enough of their own domain scores take part. A person's profile is never
   filled in from an ideology's. */
export const isEraThinker = p => p.philosopher === 'proposed' && isMatchable(p);

/* One thinker per period, chosen by the same whole-timeline rule as ideologies
   and counted separately from them. The cap here is absolute: where an era has
   no one left, it shows no thinker rather than someone a third time.
     match     the thinker shown, or null;
     closest   the closest eligible thinker, ignoring the cap;
     replaced  closer thinkers passed over because of the cap. */
export function eraThinkers(scores, periods, list = people) {
  const ranked = periods.map(period =>
    closestPeople(scores, list.length, list.filter(p => isEraThinker(p) && p.eras.includes(period.key))));
  const empty = { dist: 1e6 };   // far beyond any real distance, so used only when forced
  const { picks } = selectWithCap(ranked.map((r, i) => [...r, { ...empty, id: `~none-${i}` }]), ERA_CAP);
  return periods.map((period, i) => {
    const match = picks[i].id.startsWith('~none-') ? null : picks[i];
    const at = match ? ranked[i].findIndex(p => p.id === match.id) : ranked[i].length;
    return { period, match, closest: ranked[i][0] ?? null, replaced: ranked[i].slice(0, at) };
  });
}

/* The sentence shown under a thinker that the cap affected, or "". */
export function thinkerNote({ match, replaced }) {
  if (!replaced.length) return '';
  if (!match) return 'No thinker is shown: everyone eligible for this era already appears twice elsewhere.';
  const names = replaced.map(p => p.name);
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  const verb = names.length === 1 ? 'is at least as close a match here but already appears' : 'are at least as close matches here but already appear';
  return `Shown instead of ${list}, who ${verb} twice in other eras. Each thinker is shown at most twice.`;
}
