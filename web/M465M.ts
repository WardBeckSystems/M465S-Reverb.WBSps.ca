/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M465M, the mono plate (user, 2026-12-17: "a new PLATE module that is 2 module wide. it is a mono
 * plate", a photograph of the plate's handwheel "this is the only control", "each turn of the crank removes an amount
 * of baffle", then their mock-up: an open three-spoke handwheel over a steel plate screwed to particle board,
 * "Reverberation time / f = 500 cps", one full turn of the wheel from the 4 s stop to the 1 s stop).
 *
 * - The handwheel: drag it round. Clockwise takes baffle out of the plate: 4 s → 1 s in one turn, a stop at each end.
 * - The pointer under the wheel reads the reverberation time on the scale (4, 3, 2, 1 sec, from the left).
 * - No keys: the plate is always in, MIX 30 % (the DSP's defaults). Masking tape on the particle board.
 *
 * The DSP: Ward-Beck-Plugin-Core inserts/src/reverb.rs (Reverb::mono_plate, its setting `rt`, 1 … 4 s).
 *
 * Why a separate file: each module face has its own file. Used by: index.ts (the face, wheelDrag).
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { racks } from '../../src/audio/engine/racks';

/** Two module widths, mm, and the centre line. */
const W = 2 * 55.49, C = W / 2;
/** The art's frame (viewBox) and the wheel's pivot in it. */
const VW = 420, VH = 600, PX = 228, PY = 236;
/** The pointer's angle at the 4 s stop and at the 1 s stop (the scale drawn for these). */
const AT_4 = 43, AT_1 = -22;
/** The reverberation time at each end of the wheel's one turn. */
const RT_MAX = 4, RT_MIN = 1;

/** The wheel's angle for a time: 0° at 4 s, 360° (one turn clockwise) at 1 s. */
const wheelDeg = (rt: number) => ((RT_MAX - rt) / (RT_MAX - RT_MIN)) * 360;
/** The pointer's angle for a time. */
const pointerDeg = (rt: number) => AT_4 + ((RT_MAX - rt) / (RT_MAX - RT_MIN)) * (AT_1 - AT_4);

/** Where each wheel was left without a TAP (the page's own, until the TAP has it). */
const here = new Map<string, number>();
/** The time a module's wheel is at: the TAP's setting, else where it was left, else 2.5 s. */
const rtOf = (id: string, s: Record<string, unknown>) => {
  const v = Number(racks.live(id)?.settings?.rt ?? here.get(id) ?? s.rt ?? 2.5);
  return Math.max(RT_MIN, Math.min(RT_MAX, Number.isFinite(v) ? v : 2.5));
};

/** The scale: [seconds, big tick, label] along the pointer's arc. */
const SCALE: [number, boolean, string][] = [
  [4.3, false, ''], [4, true, '4'], [3.5, false, ''], [3, true, '3'], [2.5, false, ''], [2, true, '2'],
  [1.67, false, ''], [1.33, false, ''], [1, true, '1'], [0.8, false, ''],
];

/** The scale under the wheel, ticks on the pointer's arc (r 150 … 180, the big ones to 186), figures beyond. */
function scaleSvg(): string {
  const at = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return [(-Math.sin(a) * r).toFixed(1), (Math.cos(a) * r).toFixed(1)];
  };
  return SCALE.map(([sec, big, label]) => {
    const d = pointerDeg(sec);
    const [x1, y1] = at(d, 152), [x2, y2] = at(d, big ? 184 : 170);
    const tick = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${big ? 4 : 2.4}"${big ? ' stroke-linecap="square"' : ''}/>`;
    if (!label) return tick;
    const [tx, ty] = at(d, 208);
    return `${tick}<text x="${tx}" y="${+ty + 10}">${label}</text>`;
  }).join('') + (() => { const [x, y] = at(pointerDeg(1) - 11, 210); return `<text class="pm-sec" x="${x}" y="${+y + 9}">sec</text>`; })();
}

/** The plate's art: particle board, the steel plate and its words, the scale, the pointer, the open handwheel. */
export function plateSvg(id: string, rt: number): string {
  const k = id.replace(/\W/g, '_'); // each copy its own gradients
  const screw = (x: number, y: number, r: number, a: number) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#pmScrew${k})"/><line x1="${x - r * 0.75}" y1="${y}" x2="${x + r * 0.75}" y2="${y}" stroke="#121211" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`;
  return `<svg class="pm-art" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Reverberation time ${rt.toFixed(1)} seconds: drag the handwheel round">
  <defs>
    <pattern id="pmChips${k}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#a87948"/>
      <rect x="3" y="5" width="7" height="3" rx="1" fill="#8b5e32" transform="rotate(18 6 6)"/><rect x="18" y="2" width="6" height="2.5" rx="1" fill="#c19462" transform="rotate(-25 21 3)"/>
      <rect x="32" y="9" width="8" height="3" rx="1" fill="#7c5128" transform="rotate(35 36 10)"/><rect x="47" y="4" width="6" height="3" rx="1" fill="#ba8b58" transform="rotate(-12 50 5)"/>
      <rect x="8" y="19" width="5" height="3" rx="1" fill="#c49a68" transform="rotate(42 10 20)"/><rect x="22" y="24" width="9" height="3" rx="1" fill="#875a2f" transform="rotate(-8 26 25)"/>
      <rect x="42" y="21" width="6" height="2.5" rx="1" fill="#6f4620" transform="rotate(28 45 22)"/><rect x="52" y="31" width="7" height="3" rx="1" fill="#be905c" transform="rotate(-38 55 32)"/>
      <rect x="4" y="38" width="8" height="3" rx="1" fill="#83572d" transform="rotate(-18 8 39)"/><rect x="20" y="43" width="6" height="2.5" rx="1" fill="#c89e6d" transform="rotate(15 23 44)"/>
      <rect x="35" y="39" width="7" height="3" rx="1" fill="#7a4e26" transform="rotate(52 38 40)"/><rect x="12" y="53" width="6" height="2.5" rx="1" fill="#b48350" transform="rotate(-30 15 54)"/>
      <rect x="29" y="54" width="8" height="3" rx="1" fill="#8e6236" transform="rotate(22 33 55)"/><rect x="46" y="49" width="7" height="3" rx="1" fill="#c69c6a" transform="rotate(-14 49 50)"/>
      <circle cx="14" cy="12" r="1.2" fill="#5e3a18" opacity="0.65"/><circle cx="39" cy="17" r="1.4" fill="#d4ad7d" opacity="0.6"/><circle cx="26" cy="33" r="1.3" fill="#5e3a18" opacity="0.6"/>
    </pattern>
    <linearGradient id="pmPlate${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ccc3"/><stop offset="0.4" stop-color="#aeb1a7"/><stop offset="0.78" stop-color="#92958b"/><stop offset="1" stop-color="#7c7f76"/></linearGradient>
    <radialGradient id="pmRim${k}" cx="38%" cy="32%" r="60%"><stop offset="0" stop-color="#c6cad0"/><stop offset="0.38" stop-color="#8a9097"/><stop offset="0.72" stop-color="#555a60"/><stop offset="1" stop-color="#363a3e"/></radialGradient>
    <linearGradient id="pmSpoke${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#858b92"/><stop offset="0.45" stop-color="#4e545a"/><stop offset="1" stop-color="#222528"/></linearGradient>
    <radialGradient id="pmHub${k}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#282c30"/><stop offset="0.55" stop-color="#454b51"/><stop offset="0.85" stop-color="#6b727a"/><stop offset="1" stop-color="#8f969e"/></radialGradient>
    <radialGradient id="pmScrew${k}" cx="35%" cy="35%" r="65%"><stop offset="0" stop-color="#595a55"/><stop offset="1" stop-color="#1c1d1b"/></radialGradient>
    <mask id="pmBore${k}"><rect x="-60" y="-60" width="120" height="120" fill="#fff"/><circle r="16" fill="#000"/></mask>
    <filter id="pmWheelSh${k}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="-10" dy="18" stdDeviation="10" flood-opacity="0.58"/></filter>
    <filter id="pmPtrSh${k}" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="-3" dy="7" stdDeviation="3.5" flood-opacity="0.5"/></filter>
  </defs>
  <rect width="${VW}" height="${VH}" fill="url(#pmChips${k})"/>
  <rect x="1.5" y="1.5" width="${VW - 3}" height="${VH - 3}" fill="none" stroke="#5a3918" stroke-width="3" opacity="0.65"/>
  <rect x="22" y="22" width="${VW - 44}" height="${VH - 44}" rx="4" fill="url(#pmPlate${k})" stroke="#444845" stroke-width="2"/>
  <rect x="25" y="25" width="${VW - 50}" height="${VH - 50}" rx="2" fill="none" stroke="#e0e3db" stroke-width="1" opacity="0.4"/>
  <g stroke="#5a584f" stroke-width="0.9" opacity="0.35"><line x1="60" y1="300" x2="88" y2="375"/><line x1="70" y1="470" x2="120" y2="505"/><line x1="320" y1="480" x2="365" y2="535"/></g>
  ${screw(40, 40, 6.5, 30)}${screw(VW - 40, 40, 6.5, -30)}${screw(40, VH - 40, 6.5, 20)}${screw(VW - 40, VH - 40, 6.5, 30)}
  <g class="pm-words"><text x="${VW / 2}" y="${VH - 112}">Reverberation time</text><text class="pm-small" x="${VW / 2}" y="${VH - 80}">f = 500 cps</text></g>
  <g class="pm-scale" transform="translate(${PX} ${PY})">${scaleSvg()}</g>
  <g transform="translate(${PX} ${PY})" filter="url(#pmPtrSh${k})"><g class="pm-pointer" transform="rotate(${pointerDeg(rt).toFixed(2)})">
    <path d="M -15,0 L -6,168 L 0,181 L 6,168 L 15,0 Z" fill="#181a1d"/><polygon points="0,181 6,168 15,0 2,0" fill="#2e3338"/></g></g>
  <g class="pm-wheel" data-pm-wheel="${id}" transform="translate(${PX} ${PY})" filter="url(#pmWheelSh${k})"><g class="pm-rotor" transform="rotate(${wheelDeg(rt).toFixed(2)})">
    <circle r="130" fill="transparent"/>
    <g fill="url(#pmSpoke${k})" stroke="#181a1d" stroke-width="2.2">
      <path d="M -19,-15 L -92,-72 L -77,-91 L -8,-25 Z"/><path d="M -17,-17 L -87,-74 L -83,-78 L -13,-22 Z" fill="#9aa1a8" opacity="0.32" stroke="none"/>
      <path d="M 17,-19 L 72,-92 L 91,-77 L 25,-8 Z"/><path d="M 17,-21 L 74,-87 L 78,-83 L 22,-13 Z" fill="#9aa1a8" opacity="0.28" stroke="none"/>
      <path d="M -13,21 L -11,105 L 15,105 L 13,21 Z"/><path d="M -9,24 L -7,101 L -2,101 L -4,24 Z" fill="#9aa1a8" opacity="0.26" stroke="none"/>
    </g>
    <path d="M 0,-130 A 130,130 0 1,0 0,130 A 130,130 0 1,0 0,-130 Z M 0,-96 A 96,96 0 1,1 0,96 A 96,96 0 1,1 0,-96 Z" fill="url(#pmRim${k})" fill-rule="evenodd" stroke="#222528" stroke-width="2.5"/>
    <circle cy="-113" r="3.8" fill="#d6dce2" stroke="#222528" stroke-width="1" opacity="0.85"/>
    <circle r="97" fill="none" stroke="#181a1d" stroke-width="3" opacity="0.55"/>
    <g mask="url(#pmBore${k})"><circle r="39" fill="url(#pmHub${k})" stroke="#181a1d" stroke-width="2.4"/><circle r="26" fill="none" stroke="#1c1f22" stroke-width="2" opacity="0.7"/></g>
    <circle r="16" fill="none" stroke="#141618" stroke-width="2"/>
  </g><path d="M -88,-73 A 115,115 0 0,1 79,-83" fill="none" stroke="#e8edf2" stroke-width="3.8" opacity="0.5" stroke-linecap="round" pointer-events="none"/></g>
</svg>`;
}

/** Moves a drawn wheel and its pointer to a time, at once (the rack draws it again from the setting later). */
function show(svg: SVGSVGElement, rt: number): void {
  svg.querySelector('.pm-rotor')?.setAttribute('transform', `rotate(${wheelDeg(rt).toFixed(2)})`);
  svg.querySelector('.pm-pointer')?.setAttribute('transform', `rotate(${pointerDeg(rt).toFixed(2)})`);
  svg.setAttribute('aria-label', `Reverberation time ${rt.toFixed(1)} seconds: drag the handwheel round`);
}

/**
 * Turns the wheel under a pointer that went down on it: the wheel follows the pointer's angle round the pivot, one
 * turn from stop to stop, and the time goes to the TAP as it turns (at most every 60 ms) and when it is let go.
 * Returns false when the pointer is not on a wheel. Why: the rack's knobs drag up / down; a handwheel goes round.
 */
export function wheelDrag(e: PointerEvent): boolean {
  const g = (e.target as Element).closest<SVGGElement>('[data-pm-wheel]');
  const svg = g?.ownerSVGElement;
  if (!g || !svg) return false;
  e.preventDefault();
  e.stopPropagation();
  const id = g.dataset.pmWheel!;
  const angle = (ev: PointerEvent) => {
    const m = svg.getScreenCTM();
    if (!m) return 0;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    return (Math.atan2(p.y - PY, p.x - PX) * 180) / Math.PI;
  };
  let deg = wheelDeg(rtOf(id, {}));
  let last = angle(e);
  let sent = 0;
  const send = (now: boolean) => {
    const rt = Math.round((RT_MAX - (deg / 360) * (RT_MAX - RT_MIN)) * 100) / 100;
    here.set(id, rt);
    show(svg, rt);
    const t = performance.now();
    if (now || t - sent > 60) { sent = t; racks.set(id, { rt }); }
  };
  const move = (ev: PointerEvent) => {
    const a = angle(ev);
    let d = a - last;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    last = a;
    deg = Math.max(0, Math.min(360, deg + d)); // the stops
    send(false);
  };
  const up = () => { g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); send(true); };
  try { g.setPointerCapture(e.pointerId); } catch { /* a pointer that is already gone */ }
  g.addEventListener('pointermove', move);
  g.addEventListener('pointerup', up);
  g.addEventListener('pointercancel', up);
  return true;
}

/** The M465M panel: the plate's art over the panel (an html part is placed by its centre), the masking tape below it. */
const PANEL: Panel = {
  w: W, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'plate', at: [C, 118], w: W - 6 },
    { kind: 'html', key: 'tape', at: [C, 30], w: 60 },
  ],
};

/** The M465M face. Why: index.ts puts two in the rack. */
export const M465M: InsertFace = {
  id: 'M465M', model: 'M465M', label: 'MONO PLATE', groups: [], panel: PANEL, units: 2,
  html: (s) => ({ plate: plateSvg('M465M', rtOf('M465M', s)) }),
};
/** Copy `id` of the M465M, its art keyed to it; `first`: it starts a rack. */
export const m465m = (id: string, first = false): InsertFace => ({ ...M465M, id, rackBreak: first || undefined, html: (s) => ({ plate: plateSvg(id, rtOf(id, s)) }) });
