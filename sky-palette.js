/**
 * SOLAGA — Procedural Sky & Sunlight Palette Helper
 * Tiny standalone time-of-day color interpolation example
 * used for rendering atmospheric sky gradients.
 *
 * (c) 2026 Astraven Games. All rights reserved.
 */

const SKY_KEYS = [
  { t: 0.00, top: [10, 14, 34],   horizon: [22, 28, 56] },   // midnight
  { t: 0.25, top: [46, 64, 118],  horizon: [232, 138, 92] }, // dawn
  { t: 0.50, top: [63, 111, 168], horizon: [198, 224, 245] },// noon
  { t: 0.75, top: [48, 42, 92],   horizon: [228, 118, 72] }, // dusk
  { t: 1.00, top: [10, 14, 34],   horizon: [22, 28, 56] }    // midnight
];

function lerpChannel(a, b, k) {
  return Math.round(a + (b - a) * k);
}

export function sampleSkyColors(timeOfDay) {
  const t = ((timeOfDay % 1) + 1) % 1;
  let prev = SKY_KEYS[0];
  let next = SKY_KEYS[SKY_KEYS.length - 1];

  for (let i = 0; i < SKY_KEYS.length - 1; i++) {
    if (t >= SKY_KEYS[i].t && t <= SKY_KEYS[i + 1].t) {
      prev = SKY_KEYS[i];
      next = SKY_KEYS[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.t - prev.t);
  const k = (t - prev.t) / span;
  const mix = (c1, c2) => `rgb(${lerpChannel(c1[0], c2[0], k)}, ${lerpChannel(c1[1], c2[1], k)}, ${lerpChannel(c1[2], c2[2], k)})`;

  return {
    top: mix(prev.top, next.top),
    horizon: mix(prev.horizon, next.horizon)
  };
}
