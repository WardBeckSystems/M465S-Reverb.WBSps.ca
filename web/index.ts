/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The REVERB rack (PROCESSORS): reverbs and delays as inserts on the inputs of the router.
 *
 * The DSP (Digital Signal Processing) is in Ward-Beck-Plugin-Core/inserts (reverb.rs, delay.rs). The WebAssembly in the browser and the racks of
 * the TAP use the same DSP. One rack of ten: two M465S stereo springs, two M465P plates, two M423K delays, two
 * M400F defective modules and two M459S SONIC distortions. Their ids stay RBX30, REMT, DLY-1K, RMA-404 and SONIC.
 *
 * Why: the user asked for it (user, 2026-12-09: "a new rack of Processors").
 *
 * Used by: the XTM (Ward-Beck XTM console) src/views/reverb-view.ts (REVERB_FACES, REVERB_TAPES, taped: rack 1 of the REVERB view); ReverbView
 * draws this rack alone.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { RBX30 } from './RBX30';
import { REMT } from './REMT';
import { delayFace } from './DLY1K';
import { RMA404 } from './RMA404';
import { SONIC } from '../../src/modules/fx-faces';
import { editTape, maskingTape, tapeStore } from '../../src/modules/masking-tape';
export { m465m, m465t, wheelDrag } from './M465M';

/**
 * The masking tapes of the modules. The user can write, colour or draw on them. Why: user, 2026-12-10: "masking tape
 * on each of these". Exported: the shell's REVERB view (XTM src/views/reverb-view.ts) puts other modules' faces in
 * rack 2 with the same tapes.
 */
export const REVERB_TAPES = tapeStore('xtm.reverb');
const tapes = REVERB_TAPES;
/**
 * Gives `face` with its tapes: each html part with a key that starts with "tape" gets its own piece, by module id.
 * Why: each module of the rack has masking tape. Exported for the faces the shell adds to the rack.
 */
export const taped = (face: InsertFace): InsertFace => ({
  ...face,
  html: (settings) => {
    const parts = face.html?.(settings) ?? {};
    for (const item of face.panel?.items ?? []) if (item.kind === 'html' && item.key.startsWith('tape')) parts[item.key] = maskingTape(tapes, `${face.id}.${item.key}`, '', { className: parts.plate ? 'fx-tape pm-tape' : 'fx-tape' }); // a plate's tape: five lines
    return parts;
  },
});

/** Gives the id of copy `copy` of module `id` (RBX30, RBX30.2). Why: the rack holds two of each module. */
const at = (id: string, copy: number) => (copy === 1 ? id : `${id}.${copy}`);
/** All the faces of the REVERB rack, in rack order. Why: the rack draws them in this order. */
export const REVERB_FACES: InsertFace[] = ([
  ...[1, 2].map((copy) => ({ ...RBX30, id: at('RBX30', copy) })),
  ...[1, 2].map((copy) => ({ ...REMT, id: at('REMT', copy) })),
  delayFace('DLY-1K'), delayFace('DLY-1K.2'),
  { ...RMA404 }, { ...RMA404, id: 'RMA-404.2' },
  // SONIC, the distortion (DIST.WBSps.ca, through the shell; user, 2026-12-09).
  { ...SONIC }, { ...SONIC, id: 'SONIC.2' },
] as InsertFace[]).map(taped);

/** The REVERB view. Why: src/app.ts builds each footer view through one class with `build()`. */
export class ReverbView {
  constructor(private element: HTMLElement) {}
  /** Draws the rack and opens the tape editor on a click on a tape. Why: the tapes are not controls of InsertRack. */
  build(): this {
    new InsertRack(this.element, REVERB_FACES, 'FX').build();
    this.element.addEventListener('click', (clickEvent) => {
      const tape = (clickEvent.target as HTMLElement).closest<HTMLElement>('.fx-tape[data-mtape]');
      if (tape) { clickEvent.stopPropagation(); editTape(tape, tapes, () => {}, 12); }
    }, true);
    return this;
  }
}
