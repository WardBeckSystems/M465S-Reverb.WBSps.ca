/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M465P, the remote of the plate reverb (user, 2026-12-09: "REMT that is a plate reverb that has a long
 * and short button").
 *
 * The id stays REMT (the insert, its flows, its settings). Only the number on the face is M465P.
 *
 * - The reverberation time scale of the plate's remote (`min`, 1 … 5 seconds, `max`): its pointer moves while the damper moves.
 * - LONG (4.5 seconds) and SHORT (1.8 seconds), square keys lit while in. Only one is in at a time.
 * - The red lamp key: the plate is in (push: out).
 * - MIX at the bottom.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';

/** The width of the panel and its centre line, millimetres. */
const PANEL_WIDTH = 55.49, CENTRE = PANEL_WIDTH / 2;

/** The M465P panel. */
const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    // The reverberation time, as the plate's remote shows it (user, 2026-12-17: "this is the scale", their photo):
    // `min`, 1 … 5 seconds, `max`, the pointer at 4.5 seconds (LONG) or 1.8 seconds (SHORT), moving as the damper's
    // motor (3 seconds from end to end). Was a vertical VU (Volume Unit) meter of the damper (2026-12-09). LONG and SHORT left of it (2026-12-10), square keys lit while in
    // (user, 2026-12-17: "square long and short buttons"): their own lamps, no LEDs beside them.
    { kind: 'vu', at: [38, 150], width: 22, height: 80, meter: 'vu', reverberationTime: 'length' },
    { kind: 'text', at: [38, 106], text: 'REVERB TIME', size: 2.4 },
    { kind: 'push', key: 'length', label: 'LONG (4.5 s: the damper open)', at: [13, 172], diameter: 11, colour: 'white', value: 1, square: true },
    { kind: 'text', at: [13, 162], text: 'LONG', size: 2.6 },
    { kind: 'push', key: 'length', label: 'SHORT (1.8 s: the damper against the plate)', at: [13, 128], diameter: 11, colour: 'white', value: 0, square: true },
    { kind: 'text', at: [13, 118], text: 'SHORT', size: 2.6 },
    // IN is next to its key, a little lower. A piece of masking tape (user, 2026-12-10).
    { kind: 'push', key: 'insert', label: 'IN (the lamp: lit, the plate in)', at: [CENTRE, 88], diameter: 10, colour: 'red' },
    { kind: 'text', at: [CENTRE + 9.5, 84], text: 'IN', size: 2.4 },
    { kind: 'html', key: 'tape', at: [CENTRE, 68], width: 44 },
    { kind: 'knob', key: 'mix', label: 'MIX', at: [CENTRE, 46], diameter: 10, minimum: 0, maximum: 100, step: 1, unit: '%', ticks: 5, scale: [[0, 'DRY'], [100, 'WET']] },
    { kind: 'text', at: [CENTRE, 30], text: 'MIX', size: 2.4 },
  ],
};

/** The M465P face. Why: index.ts puts two in the rack. */
export const REMT: InsertFace = { id: 'REMT', model: 'M465P', label: 'PLATE', groups: [], panel: PANEL };
