/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M423K, a delay of 1 … 1000 milliseconds (user, 2026-12-09: "I would like a DLY-1k this is a delay this
 * is dialable from 1-1000 miliseconds", "it should have dot matrix for each digit", "and a tap feature", "I want two of
 * those on the rack").
 *
 * The id stays DLY-1K (the insert, its flows, its settings). Only the number on the face is M423K.
 *
 * - Four red dot-matrix digits. Each has its ▲ / ▼ keys (1000, 100, 10, 1).
 * - The TIME knob sweeps the delay.
 * - TAP: push it two times. The time between the two pushes is the delay.
 * - The red key (in / out) is at the bottom.
 * - Below the digits, the delay shows as a distance: how far sound goes in that time (343 metres a second, 20 °C), in
 *   metres and feet. Three rings around the TIME knob show the same marks in milliseconds, metres and feet (user, 2026-12-11: "this should
 *   show the feet meters conversion on the fly and the knob should have 3 time rings").
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, Setting } from '../../src/modules/insert-rack';
import { dotName } from '../../src/views/xtm/lib/dot-name';

/** The width of the panel and its centre line, millimetres. */
const PANEL_WIDTH = 55.49, CENTRE = PANEL_WIDTH / 2;

/** The M423K panel: digits, distance, rings, TIME, TAP, tape and IN. */
const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'digits', at: [CENTRE, 160], width: 52 },
    { kind: 'html', key: 'dist', at: [CENTRE, 140], width: 52 },
    // The two outer rings (metres, feet), at the marks of the milliseconds ring, around the knob.
    { kind: 'html', key: 'rings', at: [CENTRE, 112], width: 50 },
    { kind: 'knob', key: 'ms', label: 'TIME', at: [CENTRE, 112], diameter: 18, barrel: true, minimum: 1, maximum: 1000, step: 1, log: true, unit: 'ms', ticks: 7, scale: [[1, '1'], [10, '10'], [100, '100'], [1000, '1k']] },
    { kind: 'html', key: 'tap', at: [CENTRE, 74], width: 24 },
    // A piece of masking tape. IN is next to its key, a little lower (user, 2026-12-10).
    { kind: 'html', key: 'tape', at: [CENTRE, 54], width: 44 },
    { kind: 'push', key: 'insert', label: 'IN (lit: delayed)', at: [CENTRE, 34], diameter: 9, colour: 'red' },
    // IN reads from its key to the lamp on the right (user, 2026-12-23)
    { kind: 'text', at: [CENTRE + 7.4, 34], text: 'IN', size: 2.4 },
    { kind: 'led', label: 'IN', at: [CENTRE + 13.5, 34], colour: 'red', when: ['insert'] },
  ],
};

/** The step of each digit, left to right, in milliseconds. Why: each digit has its own ▲ / ▼ keys. */
const STEPS = [1000, 100, 10, 1];
/** The speed of sound in metres a second (20 °C), and the feet in one metre. Why: the face shows the delay as a distance. */
const SPEED_OF_SOUND = 343, FEET_PER_METRE = 3.28084;
/** Gives a short legend for a distance (1.2k, 343, 34.3, 3.43). Why: the rings and the distance line have little space. */
const legend = (distance: number) => (distance >= 1000 ? `${(distance / 1000).toFixed(distance >= 10000 ? 0 : 1)}k` : distance >= 100 ? distance.toFixed(0) : distance >= 10 ? distance.toFixed(1).replace(/\.0$/, '') : distance.toFixed(2).replace(/0$/, ''));
/** The millisecond marks of the rings (1 · 10 · 100 · 1000, on the logarithmic law of the knob over 300°). The milliseconds ring is
 * the scale of the knob. */
const MARKS = [1, 10, 100, 1000];
/** Draws the metre and feet rings around the TIME knob, as SVG (Scalable Vector Graphics). Why: user, 2026-12-11: "the knob should have 3 time rings". */
function rings(): string {
  const HALF_SIZE = 25, angle = (milliseconds: number) => ((-150 + 300 * (Math.log10(milliseconds) / 3)) * Math.PI) / 180;
  const ring = (radius: number, unit: string, distanceOf: (milliseconds: number) => number) => MARKS.map((milliseconds) => {
    const markAngle = angle(milliseconds), horizontal = radius * Math.sin(markAngle), vertical = -radius * Math.cos(markAngle);
    return `<text x="${horizontal.toFixed(2)}" y="${(vertical + 0.8).toFixed(2)}" text-anchor="middle">${legend(distanceOf(milliseconds))}</text>`;
  }).join('') + `<text x="0" y="${(radius + 0.9).toFixed(2)}" text-anchor="middle" class="dly-ring-u">${unit}</text>`;
  return `<svg class="dly-rings" viewBox="${-HALF_SIZE} ${-HALF_SIZE} ${2 * HALF_SIZE} ${2 * HALF_SIZE}" aria-hidden="true">`
    + `<circle r="16.2" class="dly-ring-line"/><circle r="20.2" class="dly-ring-line"/>`
    + ring(18.2, 'm', (milliseconds) => (milliseconds / 1000) * SPEED_OF_SOUND) + ring(22.2, 'ft', (milliseconds) => (milliseconds / 1000) * SPEED_OF_SOUND * FEET_PER_METRE) + '</svg>';
}
/** Draws one ▲ or ▼ key that changes the delay by `by` milliseconds. Why: each digit has its own keys. */
const step = (id: string, by: number, sign: string) =>
  `<button type="button" class="dly-step" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="step" data-ir-step="${by}" data-ir-min="1" data-ir-max="1000" title="${sign}${Math.abs(by)} ms" aria-label="${sign}${Math.abs(by)} ms">${by > 0 ? '▲' : '▼'}</button>`;

/** Makes an M423K face with id `id`. Why: index.ts puts two in the rack. */
export function delayFace(id: string): InsertFace {
  return {
    id, model: 'M423K', label: 'DELAY', groups: [], panel: PANEL,
    html: (settings: Record<string, Setting>) => {
      const digits = String(Math.round(+(settings.ms ?? 100))).padStart(4, '0');
      return {
        digits: `<div class="dly-digits">${STEPS.map((by, digitIndex) => `<div class="dly-dig">${step(id, by, '+')}${dotName(digits[digitIndex], 1, 'dly-dm')}${step(id, -by, '−')}</div>`).join('')}</div>`,
        // The delay as a distance, updated with each change.
        dist: `<div class="dly-dist" title="how far sound travels in ${+digits} ms (343 m/s)">ms · ${legend((+digits / 1000) * SPEED_OF_SOUND)} m · ${legend((+digits / 1000) * SPEED_OF_SOUND * FEET_PER_METRE)} ft</div>`,
        rings: rings(),
        tap: `<button type="button" class="dly-tap" data-ir-mod="${id}" data-ir-key="ms" data-ir-kind="tap" data-ir-min="1" data-ir-max="1000" title="TAP: press twice, the time between is the delay">TAP</button>`,
      };
    },
  };
}
