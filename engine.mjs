// Inputs are whole milliseconds. Never use a formatted value to make a decision.
function ms(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new RangeError('Expected non-negative integer milliseconds');
  return value;
}

export function caption(text, {startMs, durationMs, nextStartMs, markerMs}) {
  if (typeof text !== 'string' || !text.trim()) throw new TypeError('Expected a non-empty caption');
  const endMs = ms(ms(startMs) + ms(durationMs));
  if (!durationMs || ms(nextStartMs) < startMs) throw new RangeError('Invalid cue timing');
  const points = Array.from(text.normalize('NFC')).length;
  const gapMs = nextStartMs - endMs;
  return {
    points, endMs,
    perSecond: points * 1000 / durationMs,
    pastMarkerMs: endMs - ms(markerMs),
    gapMs,
    overlaps: gapMs < 0
  };
}

// A timeline with inserted freezes only. Times refer to the unedited source.
export function insertPauses(pauses) {
  let offset = 0, previous = -1;
  return pauses.map(({sourceMs, durationMs}) => {
    if (ms(sourceMs) <= previous || !ms(durationMs)) throw new RangeError('Expected increasing source times and positive pauses');
    previous = sourceMs;
    const startMs = ms(sourceMs + offset);
    offset = ms(offset + durationMs);
    return {sourceMs, startMs, resumeMs: ms(startMs + durationMs)};
  });
}

// Opaque sRGB on white. Compare raw luminances before any display rounding.
export function onWhite(hex) {
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) throw new TypeError('Expected #RRGGBB');
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const ratio = 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
  return {ratio, atLeast3: ratio >= 3, atLeast4_5: ratio >= 4.5};
}
