/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M400F, the defective module (user, 2026-12-09: "a RMA-404 this is a defective module. This module
 * generates noises, buzzes, hums. it also generates flutter and cross talk each needs a switch").
 *
 * The id stays RMA-404 (the insert, its flows, its settings). Only the number on the face is M400F.
 *
 * - One key for each fault, with its red lamp on a wire next to it: NOISE, BUZZ, HUM, FLUTTER, CROSSTALK.
 * - 60: the mains frequency for BUZZ and HUM (out: 50 hertz).
 * - The red IN key at the bottom.
 * - The amber FAULT lamp is on while one or more faults are in.
 *
 * Why a separate file: each module face has its own file. Used by: index.ts.
 */

import type { InsertFace, Panel, PanelItem } from '../../src/modules/insert-rack';

/** The width of the panel, millimetres. */
const PANEL_WIDTH = 55.49;
/** Makes the row of one fault: label, key, wire and lamp. Why: the five faults have the same layout. */
const row = (key: string, label: string, rowHeight: number, what: string): PanelItem[] => [
  { kind: 'text', at: [PANEL_WIDTH / 2, rowHeight + 8.5], text: label, size: 2.6 },
  { kind: 'wire', from: [17, rowHeight], to: [40, rowHeight] },
  { kind: 'push', key, label: `${label}: ${what}`, at: [17, rowHeight], diameter: 9.5, colour: 'white' },
  { kind: 'led', label, at: [40, rowHeight], colour: 'red', when: ['insert', key] },
];

/** The M400F panel. */
const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    { kind: 'led', label: 'FAULT (any defect in)', at: [PANEL_WIDTH / 2, 184], colour: 'amber', meter: 'fault', size: 5.5 },
    ...row('noise', 'NOISE', 160, 'hiss, pink, −50 dBFS'),
    ...row('buzz', 'BUZZ', 136, 'a ground-loop buzz at twice the mains, −46 dBFS'),
    ...row('hum', 'HUM', 112, 'mains hum and its 2nd and 3rd harmonics, −40 dBFS'),
    ...row('flutter', 'FLUTTER', 88, 'wow 0.6 Hz and flutter 7 Hz, about 0.25 %'),
    ...row('crosstalk', 'CROSSTALK', 64, 'each channel −30 dB of its neighbours, rising with frequency'),
    { kind: 'push', key: 'hz60', label: '60 Hz mains (out: 50 Hz)', at: [17, 42], diameter: 7, colour: 'black' },
    { kind: 'text', at: [17, 35], text: '60', size: 2.4 },
    // IN is next to its key, a little lower (user, 2026-12-10). A piece of masking tape at the bottom.
    { kind: 'html', key: 'tape', at: [PANEL_WIDTH / 2, 25], width: 44 },
    { kind: 'push', key: 'insert', label: 'IN', at: [40, 42], diameter: 9, colour: 'red' },
    // IN reads from its key to the lamp on the right (user, 2026-12-23)
    { kind: 'text', at: [47, 42], text: 'IN', size: 2.4 },
    { kind: 'led', label: 'IN', at: [51.5, 42], colour: 'red', when: ['insert'] },
  ],
};

/** The M400F face. Why: index.ts puts two in the rack. */
export const RMA404: InsertFace = { id: 'RMA-404', model: 'M400F', label: 'DEFECTS', groups: [], panel: PANEL };
