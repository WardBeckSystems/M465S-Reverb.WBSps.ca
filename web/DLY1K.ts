/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M423K, a delay of 1 … 1000 ms (user, 2026-12-09: "I would like a DLY-1k this is a delay this is
 * dialable from 1-1000 miliseconds", "it should have dot matrix for each digit", "and a tap feature", "I want two of
 * those on the rack").
 *
 * The id stays DLY-1K (the insert, its flows, its settings). Only the number on the face is M423K.
 *
 * - Four red dot-matrix digits. Each has its ▲ / ▼ keys (1000, 100, 10, 1).
 * - The TIME knob sweeps the delay.
 * - TAP: push it two times. The time between the two pushes is the delay.
 * - The red key (in / out) is at the bottom.
 * - Below the digits, the delay shows as a distance: how far sound goes in that time (343 m/s, 20 °C), in metres and
 *   feet. Three rings around the TIME knob show the same marks in ms, metres and feet (user, 2026-12-11: "this should
 *   show the feet meters conversion on the fly and the knob should have 3 time rings").
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, Setting } from '../../src/modules/insert-rack';
import { dotName } from '../../src/views/xtm/lib/dot-name';

/** The width of the panel and its centre line, mm. */
const W = 55.49, C = W / 2;

/** The M423K panel: digits, distance, rings, TIME, TAP, tape and IN. */
const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'digits', at: [C, 160], w: 52 },
    { kind: 'html', key: 'dist', at: [C, 140], w: 52 },
    // The two outer rings (m, ft), at the marks of the ms ring, around the knob.
    { kind: 'html', key: 'rings', at: [C, 112], w: 50 },
    { kind: 'knob', key: 'ms', label: 'TIME', at: [C, 112], d: 18, barrel: true, min: 1, max: 1000, step: 1, log: true, unit: 'ms', ticks: 7, scale: [[1, '1'], [10, '10'], [100, '100'], [1000, '1k']] },
    { kind: 'html', key: 'tap', at: [C, 74], w: 24 },
    // A piece of masking tape. IN is next to its key, a little lower (user, 2026-12-10).
    { kind: 'html', key: 'tape', at: [C, 54], w: 44 },
    { kind: 'push', key: 'insert', label: 'IN (lit: delayed)', at: [C, 34], d: 9, colour: 'red' },
    { kind: 'text', at: [C + 9, 30], s: 'IN', size: 2.4 },
  ],
};

/** The step of each digit, left to right, in ms. Why: each digit has its own ▲ / ▼ keys. */
const STEPS = [1000, 100, 10, 1];
/** The speed of sound in m/s (20 °C), and the feet in one metre. Why: the face shows the delay as a distance. */
const C_AIR = 343, FT = 3.28084;
/** Gives a short legend for a distance (1.2k, 343, 34.3, 3.43). Why: the rings and the distance line have little space. */
const num = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1).replace(/\.0$/, '') : v.toFixed(2).replace(/0$/, ''));
/** The ms marks of the rings (1 · 10 · 100 · 1k, on the log law of the knob over 300°). The ms ring is the scale of the knob. */
const MARKS = [1, 10, 100, 1000];
/** Draws the m and ft rings around the TIME knob, as SVG. Why: user, 2026-12-11: "the knob should have 3 time rings". */
function rings(): string {
  const R = 25, ang = (ms: number) => ((-150 + 300 * (Math.log10(ms) / 3)) * Math.PI) / 180;
  const ring = (r: number, unit: string, f: (ms: number) => number) => MARKS.map((ms) => {
    const a = ang(ms), x = r * Math.sin(a), y = -r * Math.cos(a);
    return `<text x="${x.toFixed(2)}" y="${(y + 0.8).toFixed(2)}" text-anchor="middle">${num(f(ms))}</text>`;
  }).join('') + `<text x="0" y="${(r + 0.9).toFixed(2)}" text-anchor="middle" class="dly-ring-u">${unit}</text>`;
  return `<svg class="dly-rings" viewBox="${-R} ${-R} ${2 * R} ${2 * R}" aria-hidden="true">`
    + `<circle r="16.2" class="dly-ring-line"/><circle r="20.2" class="dly-ring-line"/>`
    + ring(18.2, 'm', (ms) => (ms / 1000) * C_AIR) + ring(22.2, 'ft', (ms) => (ms / 1000) * C_AIR * FT) + '</svg>';
}
/** Draws one ▲ or ▼ key that changes the delay by `by` ms. Why: each digit has its own keys. */
const step = (id: string, by: number, sign: string) =>
  `<button type="button" class="dly-step" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="step" data-ir-step="${by}" data-ir-min="1" data-ir-max="1000" title="${sign}${Math.abs(by)} ms" aria-label="${sign}${Math.abs(by)} ms">${by > 0 ? '▲' : '▼'}</button>`;

/** Makes an M423K face with id `id`. Why: index.ts puts two in the rack. */
export function dly1k(id: string): InsertFace {
  return {
    id, model: 'M423K', label: 'DELAY', groups: [], panel: PANEL,
    html: (s: Record<string, Setting>) => {
      const ms = String(Math.round(+(s.ms ?? 100))).padStart(4, '0');
      return {
        digits: `<div class="dly-digits">${STEPS.map((by, i) => `<div class="dly-dig">${step(id, by, '+')}${dotName(ms[i], 1, 'dly-dm')}${step(id, -by, '−')}</div>`).join('')}</div>`,
        // The delay as a distance, updated with each change.
        dist: `<div class="dly-dist" title="how far sound travels in ${+ms} ms (343 m/s)">ms · ${num((+ms / 1000) * C_AIR)} m · ${num((+ms / 1000) * C_AIR * FT)} ft</div>`,
        rings: rings(),
        tap: `<button type="button" class="dly-tap" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="tap" data-ir-min="1" data-ir-max="1000" title="TAP: press twice, the time between is the delay">TAP</button>`,
      };
    },
  };
}
