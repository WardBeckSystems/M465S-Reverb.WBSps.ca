/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M465P, the remote of the plate reverb (user, 2026-12-09: "REMT that is a plate reverb that has a long
 * and short button").
 *
 * The id stays REMT (the insert, its flows, its settings). Only the number on the face is M465P.
 *
 * - A vertical VU shows the damping: the position of the damper. The needle moves while the damper moves.
 * - LONG (4.5 s) and SHORT (1.8 s). Only one is in at a time. Each has its lamp.
 * - The red lamp key: the plate is in (push: out).
 * - MIX at the bottom.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';

/** The width of the panel and its centre line, mm. */
const W = 55.49, C = W / 2;

/** The M465P panel. */
const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    // The VU of the damper (user, 2026-12-09: "the remt needs a vertical vu meter showing the amount of dampening").
    // Left: open (LONG). Right: against the plate (SHORT). The needle moves while the motor moves the damper, approx.
    // 3 s from end to end. LONG and SHORT are to the left of the meter (user, 2026-12-10).
    { kind: 'vu', at: [38, 150], w: 22, h: 80, meter: 'vu' },
    { kind: 'text', at: [38, 106], s: 'DAMPING', size: 2.4 },
    { kind: 'led', label: 'LONG', at: [13, 184], colour: 'amber', meter: 'long', size: 4.5 },
    { kind: 'push', key: 'length', label: 'LONG (4.5 s: the damper open)', at: [13, 172], d: 11, colour: 'white', value: 1 },
    { kind: 'text', at: [13, 162], s: 'LONG', size: 2.6 },
    { kind: 'led', label: 'SHORT', at: [13, 140], colour: 'amber', meter: 'short', size: 4.5 },
    { kind: 'push', key: 'length', label: 'SHORT (1.8 s: the damper against the plate)', at: [13, 128], d: 11, colour: 'white', value: 0 },
    { kind: 'text', at: [13, 118], s: 'SHORT', size: 2.6 },
    // IN is next to its key, a little lower. A piece of masking tape (user, 2026-12-10).
    { kind: 'push', key: 'insert', label: 'IN (the lamp: lit, the plate in)', at: [C, 88], d: 10, colour: 'red' },
    { kind: 'text', at: [C + 9.5, 84], s: 'IN', size: 2.4 },
    { kind: 'html', key: 'tape', at: [C, 68], w: 44 },
    { kind: 'knob', key: 'mix', label: 'MIX', at: [C, 46], d: 10, min: 0, max: 100, step: 1, unit: '%', ticks: 5, scale: [[0, 'DRY'], [100, 'WET']] },
    { kind: 'text', at: [C, 30], s: 'MIX', size: 2.4 },
  ],
};

/** The M465P face. Why: index.ts puts two in the rack. */
export const REMT: InsertFace = { id: 'REMT', model: 'M465P', label: 'PLATE', groups: [], panel: PANEL };
