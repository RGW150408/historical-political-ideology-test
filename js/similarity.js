/* Describes how a person's profile compares with the user's scores. It reads
   the same numbers as matching and changes nothing about it. No page code. */
import { scaleLabel } from '../data/domains.js';

export const NEAR = 1.25;  // domain scores this close count as alike
export const APART = 2.5;  // and this far apart as a real difference

/* 100 = identical on every shared domain; 0 = opposite ends on all of them. */
export const similarity = dist => Math.round(Math.max(0, Math.min(1, 1 - dist / 10)) * 100);

export function compareProfile(scores, person) {
  const shared = Object.keys(person.profile).filter(d => scores[d] !== undefined).map(domain => {
    const you = scores[domain], them = person.profile[domain];
    return {
      domain, you, them, gap: Math.abs(you - them),
      estimated: person.notes?.[domain]?.[0] === 'E',
      youLabel: scaleLabel(domain, you), themLabel: scaleLabel(domain, them)
    };
  });
  const near = shared.filter(s => s.gap <= NEAR);
  /* Agreement on a clear position says more than agreement in the middle, so
     those come first. Estimates are never offered as the reason. */
  const strength = s => Math.min(Math.abs(s.you), Math.abs(s.them));
  const alike = near.filter(s => !s.estimated).sort((a, b) => strength(b) - strength(a) || a.gap - b.gap).slice(0, 3);
  const apart = shared.filter(s => s.gap >= APART && !s.estimated).sort((a, b) => b.gap - a.gap).slice(0, 2);
  return { shared: shared.length, near: near.length, alike, apart };
}

const list = names => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

export function shortReason({ alike, apart }) {
  return [alike.length ? `Alike: ${alike.slice(0, 2).map(s => s.domain).join(', ')}` : '',
    apart.length ? `Apart: ${apart[0].domain}` : ''].filter(Boolean).join(' · ');
}

export function longReason({ shared, near, alike, apart }, other = 'them') {
  const parts = [`Within ${NEAR} points of you on ${near} of ${shared} shared domains.`];
  if (alike.length) parts.push(`Closest on ${list(alike.map(s => `${s.domain} (${s.themLabel.toLowerCase()})`))}.`);
  if (apart.length) parts.push(`Furthest apart on ${list(apart.map(s => `${s.domain} (you: ${s.youLabel.toLowerCase()}; ${other}: ${s.themLabel.toLowerCase()})`))}.`);
  return parts.join(' ');
}
