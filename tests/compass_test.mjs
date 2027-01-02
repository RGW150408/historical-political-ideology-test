/* Checks the compass averages. Run: node tests/compass_test.mjs */
import assert from 'node:assert/strict';
import { AXES, axisScore, compassHTML } from '../js/compass.js';

const s = { Economics: -3, 'Resource Management': -1, 'Political Economy': -2, Authority: 2, 'Social Control': 1, 'Territorial Organization': 0, 'Governance and Democracy': 5 };
assert.equal(axisScore(s, AXES.economic), -2);
assert.equal(axisScore(s, AXES.authority), -0.5);   // popular rule counts as less authoritarian
assert.equal(axisScore(s, AXES.cultural), null);
assert.match(compassHTML(s), /compass-dot" cx="60" cy="110"/);
assert.match(compassHTML(s), /Not enough answers/);
assert.doesNotMatch(compassHTML({}), /compass-dot|culture-dot/);
console.log('OK: compass checks passed.');
