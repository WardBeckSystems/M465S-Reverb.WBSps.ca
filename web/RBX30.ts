/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M465S, the remote of the stereo spring reverb (user, 2026-12-09: "RBX30 this is a stereo remote
 * control for a LEFT and right", "a red glowing light in the middle", "elma knobs").
 *
 * The id stays RBX30 (the insert, its flows, its settings). Only the number on the face is M465S.
 *
 * It is the remote box, turned on its end as a module:
 * - DECAY TIME LEFT at the top and RIGHT below (2 … 4.5 seconds, with the legends of the box: 2 · 2,5 · 3 · 3,5 · 4 · 4,5).
 * - A square meter above each knob: the return of that side.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { Cap, InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';

/** The width of the panel and its centre line, millimetres. */
const PANEL_WIDTH = 55.49, CENTRE = PANEL_WIDTH / 2;
/** The DECAY scale in seconds, with the legends of the box. */
const DECAY_SCALE: [number, string][] = [[2, '2'], [2.5, '2,5'], [3, '3'], [3.5, '3,5'], [4, '4'], [4.5, '4,5']];
/**
 * The size of the square meters, millimetres: as large as two fit on the panel.
 *
 * - The caps: LEFT red, RIGHT green (user, 2026-12-10).
 * - Above each knob, a square mini meter shows the return of its side (user, 2026-12-10: "2 square mini meters for
 *   each reverb return … decay time can go away").
 * - The meters are two times larger (user, 2026-12-11: "2X meter size tap on top of mter bezel").
 * - The tape is below the needle and above the knob, on the dark bottom of the bezel (user, 2026-12-11: "below the
 *   needle above the knob on top of the meter").
 */
const METER_SIZE = 42;
/** Makes one side: its meter, its tape, its DECAY knob and its legends. Why: LEFT and RIGHT have the same layout. */
const decay = (key: string, label: string, knobHeight: number, side: string, cap: Cap, meter: string): PanelItem[] => [
  { kind: 'vu', at: [CENTRE, knobHeight + 40], width: METER_SIZE, height: METER_SIZE, meter, square: true },
  { kind: 'html', key: `tape_${side.toLowerCase()}`, at: [CENTRE, knobHeight + 40 - METER_SIZE / 2 + 4], width: 40 },
  { kind: 'knob', key, label: `DECAY ${label}`, at: [CENTRE, knobHeight], diameter: 20, barrel: true, minimum: 2, maximum: 4.5, step: 0.1, unit: 's', ticks: 6, scale: DECAY_SCALE, cap },
  { kind: 'text', at: [CENTRE - 20, knobHeight - 15], text: 'sec', size: 2.6 },
  { kind: 'text', at: [CENTRE + 20, knobHeight - 15], text: side, size: 3.4 },
];

/** The M465S panel. */
const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    ...decay('decay_l', 'LEFT', 132, 'L', 'red', 'ret_l'),
    ...decay('decay_r', 'RIGHT', 48, 'R', 'green', 'ret_r'),
    // no IN lamp key and no DRY / WET mix (user, 2026-12-14: "no in light, no dry wet mix")
  ],
};

/** The M465S face. Why: index.ts puts two in the rack. */
export const RBX30: InsertFace = { id: 'RBX30', model: 'M465S', label: 'SPRING', groups: [], panel: PANEL };
