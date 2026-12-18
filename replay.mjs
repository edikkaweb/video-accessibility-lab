import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {caption, insertPauses, onWhite} from './engine.mjs';

const data = JSON.parse(readFileSync(new URL('./examples.json', import.meta.url), 'utf8'));
assert.equal(data.synthetic, true);
assert.deepEqual(Object.keys(data.captions), ['fr', 'en']);

// Independent expected values. The last three columns use exact milliseconds.
const expected = [
  // duration, chars/s, end, difference from marker, gap to next cue, overlap
  [1000, 22,    11500,  750,  5000, false],
  [1200, 18.33, 11700,  950,  4800, false],
  [2000, 11,    12500, 1750,  4000, false],
  [5999, 3.67,  16499, 5749,     1, false],
  [6000, 3.67,  16500, 5750,     0, false],
  [6001, 3.67,  16501, 5751,    -1, true ],
  [8000, 2.75,  18500, 7750, -2000, true ]
];
assert.deepEqual(data.durationsMs, expected.map(row => row[0]));
for (const [locale, text] of Object.entries(data.captions)) {
  for (const [durationMs, speed, endMs, pastMarkerMs, gapMs, overlaps] of expected) {
    const c = caption(text, {...data.clock, durationMs});
    assert.deepEqual({...c, perSecond: +c.perSecond.toFixed(2)},
      {points: 22, perSecond: speed, endMs, pastMarkerMs, gapMs, overlaps});
    console.log(locale, durationMs, c.perSecond.toFixed(2), gapMs, overlaps);
  }
}

const options = {...data.clock, durationMs: 200};
assert.deepEqual(caption('e\u0301', options), caption('é', options));
assert.equal(caption('é', options).points, 1);
assert.equal(caption(' 🚋 ', options).points, 3);
assert.equal(caption('👩‍💻', options).points, 3);
assert.equal(caption('A', options).pastMarkerMs, -50);
for (const text of ['', '   ', null]) assert.throws(() => caption(text, options), TypeError);
for (const durationMs of [0, -1, 1.1, NaN, Infinity, Number.MAX_SAFE_INTEGER]) {
  assert.throws(() => caption('A', {...options, durationMs}), RangeError);
}
assert.throws(() => caption('A', {...options, nextStartMs: 5}), RangeError);

assert.deepEqual(insertPauses(data.pauses), [
  {sourceMs: 3000, startMs: 3000, resumeMs: 4500},
  {sourceMs: 7000, startMs: 8500, resumeMs: 11000},
  {sourceMs: 12000, startMs: 16000, resumeMs: 17000}
]);
assert.throws(() => insertPauses(data.pauses.toReversed()), RangeError);
assert.throws(() => insertPauses([{sourceMs: 0, durationMs: 0}]), RangeError);

const colours = data.colours.map(hex => {
  const {ratio, atLeast3, atLeast4_5} = onWhite(hex);
  return [hex, +ratio.toFixed(2), atLeast3, atLeast4_5];
});
assert.deepEqual(colours, [
  ['#FFFFFF', 1, false, false],
  ['#959595', 3, false, false], // 2.995346… rounds to 3.00, still below 3.
  ['#777777', 4.48, true, false],
  ['#767676', 4.54, true, true],
  ['#000000', 21, true, true]
]);
assert.throws(() => onWhite('#123'), TypeError);
console.log('OK · 2 × 7 caption timings · 3 pauses · 5 colours · Unicode and bounds');
