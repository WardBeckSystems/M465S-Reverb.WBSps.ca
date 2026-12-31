/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The face of the M465M, the mono plate (user, 2026-12-17: "a new PLATE module that is 2 module wide. it is a mono
 * plate", a photograph of the plate's handwheel "this is the only control", "each turn of the crank removes an amount
 * of baffle", then their mock-up: an open three-spoke handwheel over a steel plate screwed to particle board,
 * "Reverberation time / f = 500 cps", one full turn of the wheel from the 4 second stop to the 1 second stop).
 *
 * - The handwheel: drag it round. Clockwise takes baffle out of the plate: 4 seconds → 1 second in one turn, a stop at
 *   each end.
 * - The pointer under the wheel reads the reverberation time on the scale (4, 3, 2, 1 `sec`, from the left).
 * - The wheel is heavy (user, 2026-12-17: "these had physics and bounce and mechanics"): flung, it coasts on and
 *   slows; it bounces back off each stop; the pointer hangs on a spring linkage, so it lags the wheel and settles.
 * - Each plate its own scratches (user: "each and every one deserves unique scratches"), seeded by its module id.
 * - No keys: the plate is always in, MIX 30 percent (the defaults of the DSP (Digital Signal Processing)). Masking tape on the particle board, five lines
 *   big (user: "the masking tape should be 5 lines big").
 * - M465T (user: "the last 2 are stereo plates"): the same face over a plate a side (Reverb::stereo_plate).
 *
 * The DSP: Ward-Beck-Plugin-Core inserts/src/reverb.rs (Reverb::mono_plate / stereo_plate, the setting `rt`, 1 … 4
 * seconds).
 *
 * Why a separate file: each module face has its own file. Used by: index.ts (the face, wheelDrag).
 */

import type { InsertFace, Panel } from '../../src/modules/insert-rack';
import { racks } from '../../src/audio/engine/racks';

/** Two module widths, millimetres, and the centre line. */
const PANEL_WIDTH = 2 * 55.49, CENTRE = PANEL_WIDTH / 2;
/** The art's frame (viewBox) and the wheel's pivot in it. */
const ART_WIDTH = 420, ART_HEIGHT = 600, PIVOT_HORIZONTAL = 228, PIVOT_VERTICAL = 236;
/** The pointer's angle at the 4 second stop and at the 1 second stop (the scale drawn for these). */
const POINTER_AT_4_SECONDS = 43, POINTER_AT_1_SECOND = -22;
/** The reverberation time at each end of the wheel's one turn. */
const LONGEST_TIME = 4, SHORTEST_TIME = 1;

/** The wheel's angle for a time: 0° at 4 seconds, 360° (one turn clockwise) at 1 second. */
const wheelDegrees = (reverberationTime: number) => ((LONGEST_TIME - reverberationTime) / (LONGEST_TIME - SHORTEST_TIME)) * 360;
/** The pointer's angle for a time. */
const pointerDegrees = (reverberationTime: number) =>
  POINTER_AT_4_SECONDS + ((LONGEST_TIME - reverberationTime) / (LONGEST_TIME - SHORTEST_TIME)) * (POINTER_AT_1_SECOND - POINTER_AT_4_SECONDS);

/** Where each wheel was left without a TAP (the page's own, until the TAP has it). */
const here = new Map<string, number>();
/** The time a module's wheel is at: the TAP's setting (`rt`), else where it was left, else 2.5 seconds. */
const reverberationTimeOf = (id: string, settings: Record<string, unknown>) => {
  const time = Number(racks.live(id)?.settings?.rt ?? here.get(id) ?? settings.rt ?? 2.5);
  return Math.max(SHORTEST_TIME, Math.min(LONGEST_TIME, Number.isFinite(time) ? time : 2.5));
};

/** The scale: [seconds, big tick, label] along the pointer's arc. */
const SCALE: [number, boolean, string][] = [
  [4.3, false, ''], [4, true, '4'], [3.5, false, ''], [3, true, '3'], [2.5, false, ''], [2, true, '2'],
  [1.67, false, ''], [1.33, false, ''], [1, true, '1'], [0.8, false, ''],
];

/** The scale under the wheel, ticks on the pointer's arc (radius 150 … 180, the big ones to 186), figures beyond. */
function scaleSvg(): string {
  const at = (degrees: number, radius: number) => {
    const radians = (degrees * Math.PI) / 180;
    return [(-Math.sin(radians) * radius).toFixed(1), (Math.cos(radians) * radius).toFixed(1)];
  };
  return SCALE.map(([seconds, big, label]) => {
    const angle = pointerDegrees(seconds);
    const [innerHorizontal, innerVertical] = at(angle, 152), [outerHorizontal, outerVertical] = at(angle, big ? 184 : 170);
    const tick = `<line x1="${innerHorizontal}" y1="${innerVertical}" x2="${outerHorizontal}" y2="${outerVertical}" stroke-width="${big ? 4 : 2.4}"${big ? ' stroke-linecap="square"' : ''}/>`;
    if (!label) return tick;
    const [figureHorizontal, figureVertical] = at(angle, 208);
    return `${tick}<text x="${figureHorizontal}" y="${+figureVertical + 10}">${label}</text>`;
  }).join('') + (() => { const [unitHorizontal, unitVertical] = at(pointerDegrees(1) - 11, 210); return `<text class="pm-sec" x="${unitHorizontal}" y="${+unitVertical + 9}">sec</text>`; })();
}

/** A small random number source, the same for the same seed. Why: a plate's scratches stay its own after a redraw. */
function randomSource(seed: string): () => number {
  let hash = 2166136261;
  for (const character of seed) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return () => { hash = Math.imul(hash ^ (hash >>> 15), 2246822507); hash = Math.imul(hash ^ (hash >>> 13), 3266489909); return ((hash ^= hash >>> 16) >>> 0) / 4294967296; };
}

/** The scratches of plate `id`: long faint drags, short bright nicks, a curl or two, a couple of dings (all its own). */
function scratchesSvg(id: string): string {
  const random = randomSource(`scratch:${id}`), randomHorizontal = () => 34 + random() * (ART_WIDTH - 68), randomVertical = () => 34 + random() * (ART_HEIGHT - 68);
  const out: string[] = [];
  const scratchCount = 5 + Math.floor(random() * 7);
  for (let scratchIndex = 0; scratchIndex < scratchCount; scratchIndex++) {
    const startHorizontal = randomHorizontal(), startVertical = randomVertical(), direction = random() * Math.PI * 2, length = 18 + random() * (random() < 0.3 ? 140 : 60);
    let endHorizontal = startHorizontal + Math.cos(direction) * length, endVertical = startVertical + Math.sin(direction) * length;
    endHorizontal = Math.max(30, Math.min(ART_WIDTH - 30, endHorizontal)); endVertical = Math.max(30, Math.min(ART_HEIGHT - 30, endVertical));
    const light = random() < 0.45, strokeWidth = (0.4 + random() * 1.1).toFixed(2), opacity = (0.18 + random() * 0.35).toFixed(2);
    const colour = light ? '#eef0e8' : '#4d4c44';
    if (random() < 0.25) {
      const bendHorizontal = (startHorizontal + endHorizontal) / 2 + (random() - 0.5) * 40, bendVertical = (startVertical + endVertical) / 2 + (random() - 0.5) * 40;
      out.push(`<path d="M${startHorizontal.toFixed(1)},${startVertical.toFixed(1)} Q${bendHorizontal.toFixed(1)},${bendVertical.toFixed(1)} ${endHorizontal.toFixed(1)},${endVertical.toFixed(1)}" stroke="${colour}" stroke-width="${strokeWidth}" opacity="${opacity}" fill="none"/>`);
    } else out.push(`<line x1="${startHorizontal.toFixed(1)}" y1="${startVertical.toFixed(1)}" x2="${endHorizontal.toFixed(1)}" y2="${endVertical.toFixed(1)}" stroke="${colour}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`);
    // a nick of brighter metal beside some of them
    if (random() < 0.35) out.push(`<line x1="${(startHorizontal + 3).toFixed(1)}" y1="${(startVertical + 2).toFixed(1)}" x2="${(startHorizontal + 3 + Math.cos(direction) * length * 0.3).toFixed(1)}" y2="${(startVertical + 2 + Math.sin(direction) * length * 0.3).toFixed(1)}" stroke="#fbfcf6" stroke-width="0.5" opacity="0.4"/>`);
  }
  const dings = Math.floor(random() * 4);
  for (let dingIndex = 0; dingIndex < dings; dingIndex++) out.push(`<circle cx="${randomHorizontal().toFixed(1)}" cy="${randomVertical().toFixed(1)}" r="${(0.8 + random() * 1.8).toFixed(2)}" fill="#3e3d36" opacity="${(0.25 + random() * 0.3).toFixed(2)}"/>`);
  return `<g class="pm-scratch" stroke-linecap="round" pointer-events="none">${out.join('')}</g>`;
}

/** The plate's art: particle board, the steel plate and its words, the scale, the pointer, the open handwheel. */
export function plateSvg(id: string, reverberationTime: number): string {
  const artKey = id.replace(/\W/g, '_'); // each copy its own gradients
  // each plate's screws left at their own angle, its particle board cut from its own part of the sheet
  const screwRandom = randomSource(`screws:${id}`), screwAngle = () => Math.round(screwRandom() * 180);
  const chips = `translate(${Math.round(screwRandom() * 60)} ${Math.round(screwRandom() * 60)})`;
  const screw = (horizontal: number, vertical: number, radius: number, angle: number) =>
    `<circle cx="${horizontal}" cy="${vertical}" r="${radius}" fill="url(#pmScrew${artKey})"/><line x1="${horizontal - radius * 0.75}" y1="${vertical}" x2="${horizontal + radius * 0.75}" y2="${vertical}" stroke="#121211" stroke-width="1.5" transform="rotate(${angle} ${horizontal} ${vertical})"/>`;
  return `<svg class="pm-art" viewBox="0 0 ${ART_WIDTH} ${ART_HEIGHT}" role="img" aria-label="Reverberation time ${reverberationTime.toFixed(1)} seconds: drag the handwheel round">
  <defs>
    <pattern id="pmChips${artKey}" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="${chips}"><rect width="60" height="60" fill="#a87948"/>
      <rect x="3" y="5" width="7" height="3" rx="1" fill="#8b5e32" transform="rotate(18 6 6)"/><rect x="18" y="2" width="6" height="2.5" rx="1" fill="#c19462" transform="rotate(-25 21 3)"/>
      <rect x="32" y="9" width="8" height="3" rx="1" fill="#7c5128" transform="rotate(35 36 10)"/><rect x="47" y="4" width="6" height="3" rx="1" fill="#ba8b58" transform="rotate(-12 50 5)"/>
      <rect x="8" y="19" width="5" height="3" rx="1" fill="#c49a68" transform="rotate(42 10 20)"/><rect x="22" y="24" width="9" height="3" rx="1" fill="#875a2f" transform="rotate(-8 26 25)"/>
      <rect x="42" y="21" width="6" height="2.5" rx="1" fill="#6f4620" transform="rotate(28 45 22)"/><rect x="52" y="31" width="7" height="3" rx="1" fill="#be905c" transform="rotate(-38 55 32)"/>
      <rect x="4" y="38" width="8" height="3" rx="1" fill="#83572d" transform="rotate(-18 8 39)"/><rect x="20" y="43" width="6" height="2.5" rx="1" fill="#c89e6d" transform="rotate(15 23 44)"/>
      <rect x="35" y="39" width="7" height="3" rx="1" fill="#7a4e26" transform="rotate(52 38 40)"/><rect x="12" y="53" width="6" height="2.5" rx="1" fill="#b48350" transform="rotate(-30 15 54)"/>
      <rect x="29" y="54" width="8" height="3" rx="1" fill="#8e6236" transform="rotate(22 33 55)"/><rect x="46" y="49" width="7" height="3" rx="1" fill="#c69c6a" transform="rotate(-14 49 50)"/>
      <circle cx="14" cy="12" r="1.2" fill="#5e3a18" opacity="0.65"/><circle cx="39" cy="17" r="1.4" fill="#d4ad7d" opacity="0.6"/><circle cx="26" cy="33" r="1.3" fill="#5e3a18" opacity="0.6"/>
    </pattern>
    <linearGradient id="pmPlate${artKey}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ccc3"/><stop offset="0.4" stop-color="#aeb1a7"/><stop offset="0.78" stop-color="#92958b"/><stop offset="1" stop-color="#7c7f76"/></linearGradient>
    <radialGradient id="pmRim${artKey}" cx="38%" cy="32%" r="60%"><stop offset="0" stop-color="#c6cad0"/><stop offset="0.38" stop-color="#8a9097"/><stop offset="0.72" stop-color="#555a60"/><stop offset="1" stop-color="#363a3e"/></radialGradient>
    <linearGradient id="pmSpoke${artKey}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#858b92"/><stop offset="0.45" stop-color="#4e545a"/><stop offset="1" stop-color="#222528"/></linearGradient>
    <radialGradient id="pmHub${artKey}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#282c30"/><stop offset="0.55" stop-color="#454b51"/><stop offset="0.85" stop-color="#6b727a"/><stop offset="1" stop-color="#8f969e"/></radialGradient>
    <radialGradient id="pmScrew${artKey}" cx="35%" cy="35%" r="65%"><stop offset="0" stop-color="#595a55"/><stop offset="1" stop-color="#1c1d1b"/></radialGradient>
    <mask id="pmBore${artKey}"><rect x="-60" y="-60" width="120" height="120" fill="#fff"/><circle r="16" fill="#000"/></mask>
    <filter id="pmWheelSh${artKey}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="-10" dy="18" stdDeviation="10" flood-opacity="0.58"/></filter>
    <filter id="pmPtrSh${artKey}" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="-3" dy="7" stdDeviation="3.5" flood-opacity="0.5"/></filter>
  </defs>
  <rect width="${ART_WIDTH}" height="${ART_HEIGHT}" fill="url(#pmChips${artKey})"/>
  <rect x="1.5" y="1.5" width="${ART_WIDTH - 3}" height="${ART_HEIGHT - 3}" fill="none" stroke="#5a3918" stroke-width="3" opacity="0.65"/>
  <rect x="22" y="22" width="${ART_WIDTH - 44}" height="${ART_HEIGHT - 44}" rx="4" fill="url(#pmPlate${artKey})" stroke="#444845" stroke-width="2"/>
  <rect x="25" y="25" width="${ART_WIDTH - 50}" height="${ART_HEIGHT - 50}" rx="2" fill="none" stroke="#e0e3db" stroke-width="1" opacity="0.4"/>
  ${scratchesSvg(id)}
  ${screw(40, 40, 6.5, screwAngle())}${screw(ART_WIDTH - 40, 40, 6.5, screwAngle())}${screw(40, ART_HEIGHT - 40, 6.5, screwAngle())}${screw(ART_WIDTH - 40, ART_HEIGHT - 40, 6.5, screwAngle())}
  <g class="pm-words"><text x="${ART_WIDTH / 2}" y="${ART_HEIGHT - 112}">Reverberation time</text><text class="pm-small" x="${ART_WIDTH / 2}" y="${ART_HEIGHT - 80}">f = 500 cps</text></g>
  <g class="pm-scale" transform="translate(${PIVOT_HORIZONTAL} ${PIVOT_VERTICAL})">${scaleSvg()}</g>
  <g transform="translate(${PIVOT_HORIZONTAL} ${PIVOT_VERTICAL})" filter="url(#pmPtrSh${artKey})"><g class="pm-pointer" transform="rotate(${pointerDegrees(reverberationTime).toFixed(2)})">
    <path d="M -15,0 L -6,168 L 0,181 L 6,168 L 15,0 Z" fill="#181a1d"/><polygon points="0,181 6,168 15,0 2,0" fill="#2e3338"/></g></g>
  <g class="pm-wheel" data-pm-wheel="${id}" transform="translate(${PIVOT_HORIZONTAL} ${PIVOT_VERTICAL})" filter="url(#pmWheelSh${artKey})"><g class="pm-rotor" transform="rotate(${wheelDegrees(reverberationTime).toFixed(2)})">
    <circle r="130" fill="transparent"/>
    <g fill="url(#pmSpoke${artKey})" stroke="#181a1d" stroke-width="2.2">
      <path d="M -19,-15 L -92,-72 L -77,-91 L -8,-25 Z"/><path d="M -17,-17 L -87,-74 L -83,-78 L -13,-22 Z" fill="#9aa1a8" opacity="0.32" stroke="none"/>
      <path d="M 17,-19 L 72,-92 L 91,-77 L 25,-8 Z"/><path d="M 17,-21 L 74,-87 L 78,-83 L 22,-13 Z" fill="#9aa1a8" opacity="0.28" stroke="none"/>
      <path d="M -13,21 L -11,105 L 15,105 L 13,21 Z"/><path d="M -9,24 L -7,101 L -2,101 L -4,24 Z" fill="#9aa1a8" opacity="0.26" stroke="none"/>
    </g>
    <path d="M 0,-130 A 130,130 0 1,0 0,130 A 130,130 0 1,0 0,-130 Z M 0,-96 A 96,96 0 1,1 0,96 A 96,96 0 1,1 0,-96 Z" fill="url(#pmRim${artKey})" fill-rule="evenodd" stroke="#222528" stroke-width="2.5"/>
    <circle cy="-113" r="3.8" fill="#d6dce2" stroke="#222528" stroke-width="1" opacity="0.85"/>
    <circle r="97" fill="none" stroke="#181a1d" stroke-width="3" opacity="0.55"/>
    <g mask="url(#pmBore${artKey})"><circle r="39" fill="url(#pmHub${artKey})" stroke="#181a1d" stroke-width="2.4"/><circle r="26" fill="none" stroke="#1c1f22" stroke-width="2" opacity="0.7"/></g>
    <circle r="16" fill="none" stroke="#141618" stroke-width="2"/>
  </g><path d="M -88,-73 A 115,115 0 0,1 79,-83" fill="none" stroke="#e8edf2" stroke-width="3.8" opacity="0.5" stroke-linecap="round" pointer-events="none"/></g>
</svg>`;
}

/** The wheel's angle for a time, and back. */
const reverberationTimeOfDegrees = (degrees: number) => Math.round((LONGEST_TIME - (degrees / 360) * (LONGEST_TIME - SHORTEST_TIME)) * 100) / 100;

/**
 * The mechanics of one wheel: its angle and speed (degrees, degrees a second), and the pointer on its spring linkage
 * (angle, speed). Why: a handwheel is heavy; it coasts, it bounces off its stops, and the pointer's linkage gives a
 * little.
 */
interface Mechanics {
  degrees: number;
  speed: number;
  pointer: number;
  pointerSpeed: number;
  held: boolean;
  animationFrame: number;
  sent: number;
  last: number;
}
const mechanicsById = new Map<string, Mechanics>();
/** Friction of the coasting wheel (per second), the bounce kept off a stop, the linkage's spring and damping. */
const FRICTION = 2.6, BOUNCE = 0.38, SPRING = 170, DAMP = 13;

/** The plate's drawn art for wheel `id` now (the rack may have drawn it again). */
const svgOf = (id: string) => document.querySelector<SVGGElement>(`[data-pm-wheel="${CSS.escape(id)}"]`)?.ownerSVGElement ?? null;

function mechanicsOf(id: string): Mechanics {
  let mechanics = mechanicsById.get(id);
  if (!mechanics) {
    const degrees = wheelDegrees(reverberationTimeOf(id, {}));
    mechanics = { degrees, speed: 0, pointer: pointerDegrees(reverberationTimeOfDegrees(degrees)), pointerSpeed: 0, held: false, animationFrame: 0, sent: 0, last: 0 };
    mechanicsById.set(id, mechanics);
  }
  return mechanics;
}

/** Draws wheel `id` and its pointer where the mechanics have them. */
function draw(id: string, mechanics: Mechanics): void {
  const svg = svgOf(id);
  if (!svg) return;
  const reverberationTime = reverberationTimeOfDegrees(mechanics.degrees);
  svg.querySelector('.pm-rotor')?.setAttribute('transform', `rotate(${mechanics.degrees.toFixed(2)})`);
  svg.querySelector('.pm-pointer')?.setAttribute('transform', `rotate(${mechanics.pointer.toFixed(2)})`);
  svg.setAttribute('aria-label', `Reverberation time ${reverberationTime.toFixed(1)} seconds: drag the handwheel round`);
}

/** Sends the wheel's time to the TAP: at most every 60 milliseconds, or `now`. */
function send(id: string, mechanics: Mechanics, now: boolean): void {
  const reverberationTime = reverberationTimeOfDegrees(mechanics.degrees), time = performance.now();
  here.set(id, reverberationTime);
  if (now || time - mechanics.sent > 60) { mechanics.sent = time; racks.set(id, { rt: reverberationTime }); }
}

/** One step of the mechanics: the coasting wheel (not while held), its stops, the pointer's spring. */
function run(id: string): void {
  const mechanics = mechanicsOf(id);
  if (mechanics.animationFrame) return;
  mechanics.last = performance.now();
  const step = (time: number) => {
    const elapsedSeconds = Math.min(0.05, (time - mechanics.last) / 1000);
    mechanics.last = time;
    if (!mechanics.held && mechanics.speed) {
      mechanics.degrees += mechanics.speed * elapsedSeconds;
      mechanics.speed *= Math.exp(-FRICTION * elapsedSeconds);
      if (mechanics.degrees < 0 || mechanics.degrees > 360) {
        mechanics.degrees = mechanics.degrees < 0 ? -mechanics.degrees * BOUNCE : 360 - (mechanics.degrees - 360) * BOUNCE;
        mechanics.speed = -mechanics.speed * BOUNCE;
      }
      if (Math.abs(mechanics.speed) < 6) mechanics.speed = 0;
      send(id, mechanics, !mechanics.speed);
    }
    // the pointer: a spring toward where the wheel puts it
    const wanted = pointerDegrees(reverberationTimeOfDegrees(mechanics.degrees));
    mechanics.pointerSpeed += (SPRING * (wanted - mechanics.pointer) - DAMP * mechanics.pointerSpeed) * elapsedSeconds;
    mechanics.pointer += mechanics.pointerSpeed * elapsedSeconds;
    draw(id, mechanics);
    if (mechanics.held || mechanics.speed || Math.abs(wanted - mechanics.pointer) > 0.02 || Math.abs(mechanics.pointerSpeed) > 0.05) mechanics.animationFrame = requestAnimationFrame(step);
    else { mechanics.pointer = wanted; mechanics.pointerSpeed = 0; draw(id, mechanics); mechanics.animationFrame = 0; }
  };
  mechanics.animationFrame = requestAnimationFrame(step);
}

/**
 * Turns the wheel under a pointer that went down on it: the wheel follows the pointer's angle round the pivot, one
 * turn from stop to stop; let go moving, it coasts on and bounces off a stop. The time goes to the TAP as it turns.
 * Returns false when the pointer is not on a wheel. Why: the rack's knobs drag up / down; a handwheel goes round.
 */
export function wheelDrag(pointerEvent: PointerEvent): boolean {
  const wheel = (pointerEvent.target as Element).closest<SVGGElement>('[data-pm-wheel]');
  const svg = wheel?.ownerSVGElement;
  if (!wheel || !svg) return false;
  pointerEvent.preventDefault();
  pointerEvent.stopPropagation();
  const id = wheel.dataset.pmWheel!;
  const angle = (event: PointerEvent) => {
    const screenMatrix = svg.getScreenCTM();
    if (!screenMatrix) return 0;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(screenMatrix.inverse());
    return (Math.atan2(point.y - PIVOT_VERTICAL, point.x - PIVOT_HORIZONTAL) * 180) / Math.PI;
  };
  const mechanics = mechanicsOf(id);
  if (!mechanics.animationFrame && !mechanics.speed) mechanics.degrees = wheelDegrees(reverberationTimeOf(id, {}));
  mechanics.held = true;
  mechanics.speed = 0; // a hand on the wheel stops it
  let last = angle(pointerEvent), at = performance.now(), handSpeed = 0;
  run(id);
  const move = (moveEvent: PointerEvent) => {
    const currentAngle = angle(moveEvent), time = performance.now();
    let turned = currentAngle - last;
    if (turned > 180) turned -= 360;
    if (turned < -180) turned += 360;
    last = currentAngle;
    const elapsedSeconds = Math.max(1, time - at) / 1000;
    at = time;
    handSpeed = 0.6 * handSpeed + 0.4 * (turned / elapsedSeconds); // the hand's speed, smoothed
    const was = mechanics.degrees;
    mechanics.degrees = Math.max(0, Math.min(360, mechanics.degrees + turned)); // the stops
    // run into a stop: the linkage takes the knock
    if ((mechanics.degrees === 0 || mechanics.degrees === 360) && was !== mechanics.degrees) {
      mechanics.pointerSpeed += (mechanics.degrees === 0 ? -1 : 1) * Math.min(160, Math.abs(handSpeed) * 0.4) * Math.sign(POINTER_AT_1_SECOND - POINTER_AT_4_SECONDS);
    }
    send(id, mechanics, false);
  };
  const up = () => {
    wheel.removeEventListener('pointermove', move); wheel.removeEventListener('pointerup', up); wheel.removeEventListener('pointercancel', up);
    mechanics.held = false;
    // let go moving: it coasts (a hand that stopped before letting go leaves it still)
    mechanics.speed = performance.now() - at < 80 && Math.abs(handSpeed) > 40 ? Math.max(-1440, Math.min(1440, handSpeed)) : 0;
    send(id, mechanics, !mechanics.speed);
    run(id);
  };
  try { wheel.setPointerCapture(pointerEvent.pointerId); } catch { /* a pointer that is already gone */ }
  wheel.addEventListener('pointermove', move);
  wheel.addEventListener('pointerup', up);
  wheel.addEventListener('pointercancel', up);
  return true;
}

/** The M465M panel: the plate's art over the panel (an html part is placed by its centre), the masking tape below it. */
const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'plate', at: [CENTRE, 118], width: PANEL_WIDTH - 6 },
    { kind: 'html', key: 'tape', at: [CENTRE, 31], width: PANEL_WIDTH - 16 },
  ],
};

/** The M465M face. Why: index.ts puts two in the rack. */
export const M465M: InsertFace = {
  id: 'M465M', model: 'M465M', label: 'MONO PLATE', groups: [], panel: PANEL, units: 2,
  html: (settings) => ({ plate: plateSvg('M465M', reverberationTimeOf('M465M', settings)) }),
};
/** Copy `id` of the M465M, its art keyed to it; `first`: it starts a rack. */
export const m465m = (id: string, first = false): InsertFace => ({ ...M465M, id, rackBreak: first || undefined, html: (settings) => ({ plate: plateSvg(id, reverberationTimeOf(id, settings)) }) });
/** The M465T, the stereo plate: the same face over a plate a side. */
export const M465T: InsertFace = { ...M465M, id: 'M465T', model: 'M465T', label: 'STEREO PLATE', html: (settings) => ({ plate: plateSvg('M465T', reverberationTimeOf('M465T', settings)) }) };
/** Copy `id` of the M465T. */
export const m465t = (id: string, first = false): InsertFace => ({ ...M465T, id, rackBreak: first || undefined, html: (settings) => ({ plate: plateSvg(id, reverberationTimeOf(id, settings)) }) });
