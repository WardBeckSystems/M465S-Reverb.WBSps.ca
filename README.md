# Reverb.WBSps.ca: the REVERB bucket

The REVERB bucket of the Ward-Beck XTM. It holds reverbs, a delay, a defective module and a distortion, as inserts on
the inputs of the router. One bucket of ten.

- The XTM shows it under **EFFECTS → REVERB** (the PROCESSORS drop-up of the footer).
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP (`/api/racks`).

| Module | What it is | On its face |
|---|---|---|
| **M465S** ×2 | Stereo spring reverb | A square meter with tape for each return, DECAY LEFT (L, red) and RIGHT (R, green), 2 … 4.5 s |
| **M465P** ×2 | Plate reverb | A vertical VU (the damping), LONG (4.5 s) and SHORT (1.8 s) keys with their lamps, the red lamp key (on: in), tape, MIX |
| **M423K** ×2 | Delay, 1 … 1000 ms | Four red dot-matrix digits, each with ▲ / ▼; the delay in m and ft; the TIME knob with ms, m and ft rings; TAP (push two times: the time between is the delay); tape; IN |
| **M400F** ×2 | The defective module | A key and a lamp for each fault: NOISE (−50 dBFS pink), BUZZ (−46 dBFS), HUM (−40 dBFS, 2nd + 3rd harmonics), FLUTTER (0.6 Hz wow + 7 Hz), CROSSTALK (−30 dB, more at high frequencies); 60 / 50 Hz mains; IN; the FAULT lamp |
| **M459S** SONIC ×2 | Distortion ([DIST.WBSps.ca](https://github.com/WardBeckSystems/DIST.WBSps.ca)) | MAGIC, the HEAT lamp, tape, IN |

These are new modules, not copies of older ones. The numbers on the faces are new. The inserts, their flows and their
settings keep their first ids:

| On the face | Insert id | DSP in Ward-Beck-Plugin-Core |
|---|---|---|
| M465S | `RBX30` | `inserts/src/reverb.rs`, `Reverb::spring()` |
| M465P | `REMT` | `inserts/src/reverb.rs`, `Reverb::plate()` |
| M423K | `DLY-1K` | `inserts/src/delay.rs`, `Delay::new()` |
| M400F | `RMA-404` | `inserts/src/rma404.rs`, `Rma404::new()` |

The DSP is in Ward-Beck-Plugin-Core `inserts/src/reverb.rs`, `delay.rs` and `rma404.rs`. The browser (WebAssembly) and the buckets
of the Audio Tap run the same Rust.

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Push the bottom screw of a module to open it. Picks the MXL flow that the module takes. |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Red IN key | Puts the module in or out (M465P, M423K, M400F, M459S). A new module starts with IN pushed in. |
| Masking tape | Click it to write, colour or draw a name on it. This browser keeps it (`xtm.reverb`). |

## Build with it

The DSP is the crate `wbs-inserts` (Ward-Beck-Plugin-Core, `inserts/`). Add it to `Cargo.toml`:

```toml
wbs-inserts = { git = "https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core" }
serde_json = "1"
```

Make a module by its insert id. Settings go in as JSON:

```rust
use serde_json::json;

let mut plate = wbs_inserts::Insert::new("REMT").expect("the M465P").dsp;
plate.set(json!({"length": 0, "mix": 40}).as_object().unwrap()).unwrap(); // SHORT, MIX 40 %
let mut left = vec![0.0f32; 480];
let mut right = vec![0.0f32; 480];
plate.process(48_000, &mut [&mut left, &mut right]); // in place, one slice for each channel
println!("{}", plate.meters()); // the DAMPING needle, the lamps, the level of the tail
```

| Insert id | Settings |
|---|---|
| `RBX30` | `decay_l`, `decay_r` 2 … 4.5 s; `mix` 0 … 100 % (30 at the start, not on the face); `insert` |
| `REMT` | `length` 1 LONG, 0 SHORT; `mix` 0 … 100 %; `insert` |
| `DLY-1K` | `ms` 1 … 1000; `insert` |
| `RMA-404` | `noise`, `buzz`, `hum`, `flutter`, `crosstalk`, `hz60`, `insert` |

## Reuse it

- **In Rust:** the crate above. It has no I/O and no threads.
- **In the Audio Tap or the XTM:** the insert ids above (a second copy: `RBX30.2`).
- **The faces:** `RBX30`, `REMT`, `dly1k(id)` and `RMA404` in `web/` are data (`InsertFace`). The XTM's `InsertRack`
  draws them. `taped` adds the masking tape.

## API

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Files

| File | Job |
|---|---|
| `web/index.ts` | The bucket of ten (`REVERB_FACES`), the masking tapes, and `ReverbView` |
| `web/RBX30.ts` | The M465S face |
| `web/REMT.ts` | The M465P face |
| `web/DLY1K.ts` | The M423K face (`dly1k`): digits, distance and rings |
| `web/RMA404.ts` | The M400F face |
| `web/reverb.css` | The styles of the faces (digits, rings, tapes) |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

`web/index.ts` gets the SONIC face from the shell (`src/modules/fx-faces.ts`), not from DIST.WBSps.ca.

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
