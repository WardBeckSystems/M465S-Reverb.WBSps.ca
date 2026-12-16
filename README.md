# Reverb.WBSps.ca: the REVERB bucket

The REVERB bucket of the Ward-Beck XTM. It holds reverbs, a delay, a defective module and a distortion, as inserts on
the inputs of the router. One bucket of ten.

- The XTM shows it under **EFFECTS → REVERB** (the PROCESSORS drop-up of the footer).
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP (`/api/racks`).

| Module | What it is | On its face |
|---|---|---|
| **RBX30** ×2 | Remote of the stereo spring reverb | A square meter with tape for each return, DECAY LEFT and RIGHT (2 … 4.5 s, Elma knobs), the red lamp key between them (on: in), MIX |
| **REMT** ×2 | Remote of the plate reverb | A vertical VU (the damping), LONG (4.5 s) and SHORT (1.8 s) keys with their lamps, the red lamp key (on: in), tape, MIX |
| **DLY-1K** ×2 | Delay, 1 … 1000 ms | Four red dot-matrix digits, each with ▲ / ▼; the delay in m and ft; the TIME knob with ms, m and ft rings; TAP (push two times: the time between is the delay); tape; IN |
| **RMA-404** ×2 | The defective module | A key and a lamp for each fault: NOISE (−50 dBFS pink), BUZZ (−46 dBFS), HUM (−40 dBFS, 2nd + 3rd harmonics), FLUTTER (0.6 Hz wow + 7 Hz), CROSSTALK (−30 dB, more at high frequencies); 60 / 50 Hz mains; IN; the FAULT lamp |
| **SONIC** ×2 | Distortion ([DIST.WBSps.ca](https://github.com/WardBeckSystems/DIST.WBSps.ca)) | MAGIC, the HEAT lamp, tape, IN |

The DSP is in Ward-Beck-Plugin-Core `inserts/src/reverb.rs` and `delay.rs`. The browser (WebAssembly) and the buckets
of the Audio Tap run the same Rust.

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Below each module. Picks the MXL flow that the module takes. |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Red IN key | Puts the module in or out. |
| Masking tape | Click it to write, colour or draw a name on it. This browser keeps it (`xtm.reverb`). |

## API

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Files

| File | Job |
|---|---|
| `web/index.ts` | The rack of ten (`REVERB_FACES`), the masking tapes, and `ReverbView` |
| `web/RBX30.ts` | The RBX30 face |
| `web/REMT.ts` | The REMT face |
| `web/DLY1K.ts` | The DLY-1K face (`dly1k`): digits, distance and rings |
| `web/RMA404.ts` | The RMA-404 face |
| `web/reverb.css` | The styles of the faces (digits, rings, tapes) |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

`web/index.ts` gets the SONIC face from the shell (`src/modules/fx-faces.ts`), not from DIST.WBSps.ca.

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
