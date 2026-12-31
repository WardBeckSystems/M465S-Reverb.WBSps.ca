# M465S-Reverb.WBSps.ca: the REVERB bucket

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M465S Stereo Spring Reverb** | SPRING REVERB, LEFT AND RIGHT DECAY | [#reverb](https://xtm.wbsps.ca/#reverb) | new; from [M465](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M465-Reverb-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M465P Plate Reverb** | PLATE REVERB, LONG OR SHORT | [#reverb](https://xtm.wbsps.ca/#reverb) | new; from [M465](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M465-Reverb-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M465M Mono Plate Reverb** | MONO PLATE, ITS HANDWHEEL THE ONLY CONTROL | [#reverb](https://xtm.wbsps.ca/#reverb) | new; from [M465](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M465-Reverb-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M465T Stereo Plate Reverb** | STEREO PLATE: A PLATE A SIDE, ITS HANDWHEEL THE ONLY CONTROL | [#reverb](https://xtm.wbsps.ca/#reverb) | new; from [M465](https://github.com/WardBeckSystems/MODULES.DYNAMICS.M465-Reverb-Module) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M423K Delay** | DELAY OF 1 TO 1000 MS | [#reverb](https://xtm.wbsps.ca/#reverb) | new module | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M400F Defective Module** | NOISE, BUZZ, HUM, FLUTTER AND CROSSTALK | [#reverb](https://xtm.wbsps.ca/#reverb) | new; from [M400](https://github.com/WardBeckSystems/MODULES.UNSORTED.M400-Test-Jig) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
<!-- /made:top -->

This repository holds the reverb and delay faces of the Ward-Beck XTM. All are inserts on the inputs of the router.

- The first bucket of ten holds M465S, M465P, M423K, M400F and M459S modules.
- The fourth bucket holds three M465M mono plates and two M465T stereo plates.

- The XTM shows it under **EFFECTS → REVERB** (the PROCESSORS drop-up of the footer).
- The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) runs the DSP (`/api/racks`).

| Module | What it is | On its face |
|---|---|---|
| **M465S** ×2 | Stereo spring reverb | A square meter with tape for each return, DECAY LEFT (L, red) and RIGHT (R, green), 2 … 4.5 s |
| **M465P** ×2 | Plate reverb | A REVERB TIME scale (1 … 5 s), square LONG (4.5 s) and SHORT (1.8 s) keys, the red lamp key (lit: in), tape, MIX |
| **M465M** ×3 | Mono plate reverb, two modules wide | A handwheel is the only control: 4 s to 1 s in one turn. A pointer, a scale, tape |
| **M465T** ×2 | Stereo plate reverb, two modules wide | The face of the M465M, with a plate for each side |
| **M423K** ×2 | Delay, 1 … 1000 ms | Four red dot-matrix digits, each with ▲ / ▼; the delay in m and ft; the TIME knob with ms, m and ft rings; TAP (push two times: the time between is the delay); tape; IN |
| **M400F** ×2 | The defective module | A key and a lamp for each fault: NOISE (−50 dBFS pink), BUZZ (−46 dBFS), HUM (−40 dBFS, 2nd + 3rd harmonics), FLUTTER (0.6 Hz wow + 7 Hz), CROSSTALK (−30 dB, more at high frequencies); 60 / 50 Hz mains; IN; the FAULT lamp |
| **M459S** SONIC ×2 | Distortion ([DIST.WBSps.ca](https://github.com/WardBeckSystems/M459S-SONIC.WBSps.ca)) | MAGIC, the HEAT lamp, tape, IN |

The inserts, their flows and their settings keep their first ids:

| On the face | Insert id | DSP in Ward-Beck-Plugin-Core |
|---|---|---|
| M465S | `RBX30` | `inserts/src/reverb.rs`, `Reverb::spring()` |
| M465P | `REMT` | `inserts/src/reverb.rs`, `Reverb::plate()` |
| M465M | `M465M` | `inserts/src/reverb.rs`, `Reverb::mono_plate()` |
| M465T | `M465T` | `inserts/src/reverb.rs`, `Reverb::stereo_plate()` |
| M423K | `DLY-1K` | `inserts/src/delay.rs`, `Delay::new()` |
| M400F | `RMA-404` | `inserts/src/rma404.rs`, `Rma404::new()` |

The DSP is in Ward-Beck-Plugin-Core `inserts/src/reverb.rs`, `delay.rs` and `rma404.rs`. The browser (WebAssembly) and the buckets
of the Audio Tap run the same Rust.

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

- M465S Stereo Spring Reverb
- M465P Plate Reverb
- M465M Mono Plate Reverb
- M465T Stereo Plate Reverb
- M423K Delay
- M400F Defective Module

### M465S Stereo Spring Reverb

#### What it is for

The M465S adds the sound of a spring reverb, with a separate length for left and right. Use it on a vocal or a guitar.

#### How it works

The Audio Tap runs the M465S as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Reverbed at the end; the source flow does not change. The odd channels use the LEFT spring and the even channels use the RIGHT spring. The module mixes 30 % of the reverb with the source. It has no key to put it out and no mix knob.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Reverbed, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **VU meter** | Two meters, the upper for left and the lower for right. Each shows the level of the reverb, not of the source. |
| 3 | **Masking tape** | A strip on each meter to write on. Click it to write, to colour it or to draw on it. |
| 4 | **DECAY LEFT** | The red knob sets the length of the left reverb, from 2 to 4.5 s. It starts at 3 s. |
| 5 | **DECAY RIGHT** | The green knob sets the length of the right reverb, from 2 to 4.5 s. It starts at 3 s. |

#### How to put a spring reverb on a vocal

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Turn the red L knob to 3.
3. Turn the green R knob to 3.
4. Look that the two meters move after each word.
5. At an M470W, pick the .Reverbed flow at HEADPHONE and push LISTEN.

**Result:** The vocal has a reverb of 3 s on both sides.

#### How to make the reverb wider

1. Turn the red L knob to 2,5.
2. Turn the green R knob to 3,5.
3. Listen on two loudspeakers.

**Result:** The end of the reverb moves to the right side.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The meters rest while the source plays. | The module has no source, or the source is silent. | Look at the IN bars in the drawer, and pick the source at RECEIVER. |
| You hear no reverb. | You listen to the source flow. | Pick the .Reverbed flow at the listener. |
| There is too much reverb. | The mix is fixed at 30 %. | Use an M465P, which has a MIX knob. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- Pick — none — at RECEIVER to stop the module.

### M465P Plate Reverb

#### What it is for

The M465P adds the sound of a reverb plate with two lengths, LONG and SHORT, and a MIX knob. A plate is a big sheet of steel that rings like a room. Use it on a voice or an orchestra.

#### How it works

The Audio Tap runs the M465P as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Reverbed at the end; the source flow does not change. LONG and SHORT move a damper toward or away from the plate. The damper needs about 3 s from end to end, and the reverb changes with it.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Reverbed, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **LONG** | Selects a reverb of 4.5 s. The key lights while it is in. The module starts here. |
| 3 | **SHORT** | Selects a reverb of 1.8 s. The key lights while it is in. |
| 4 | **REVERB TIME** | The pointer shows the length of the reverb, from min over 1 to 5 s to max. It moves while the damper moves. |
| 5 | **IN** | The red key puts the module in or out. It starts in and lights while it is in. When it is out, the sound goes straight through. |
| 6 | **Masking tape** | A strip to write on. Click it to write, to colour it or to draw on it. |
| 7 | **MIX** | Sets the balance between the source and the reverb, from DRY to WET. It starts at 30 %. |

#### How to put a reverb on a voice

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push IN until it lights.
3. Push SHORT.
4. Wait until the pointer stands still.
5. Turn MIX until the reverb is loud enough.
6. At an M470W, pick the .Reverbed flow at HEADPHONE and push LISTEN.

**Result:** The voice has a reverb of 1.8 s.

#### How to feed a separate reverb return

1. Turn MIX to WET.
2. Push LONG.
3. Pick the .Reverbed flow at a free channel of the mixer.
4. Mix it with the source there.

**Result:** The .Reverbed flow has only reverb, and the mixer sets how much you hear.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The length does not change at once. | The damper needs about 3 s to move. | Wait until the pointer stands still. |
| You hear only reverb and no source. | MIX is at WET. | Turn MIX toward DRY. |
| The controls move, but the sound does not change. | You listen to the source flow, or IN is out. | Pick the .Reverbed flow at the listener, and push IN until its lamp lights. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M465M Mono Plate Reverb

#### What it is for

The M465M adds the sound of a mono reverb plate. A plate is a big sheet of steel that rings like a room. Its only control is a handwheel for the length of the reverb.

#### How it works

The Audio Tap runs the M465M as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Reverbed at the end; the source flow does not change. One plate works for all channels. It gets their sum and gives each channel the same reverb. The module mixes 30 % of the reverb with the source. It has no key to put it out and no mix knob.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Reverbed, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **Handwheel** | Sets the length of the reverb, from 4 s to 1 s. Drag it round: one full turn clockwise goes from 4 s to 1 s. It starts at 2.5 s. |
| 3 | **Scale and pointer** | Show the length of the reverb in seconds. |
| 4 | **Masking tape** | A strip to write on. Click it to write, to colour it or to draw on it. |

#### How to give a voice a short plate reverb

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Drag the handwheel clockwise.
3. Stop when the pointer is near 1.
4. At an M470W, pick the .Reverbed flow at HEADPHONE and push LISTEN.

**Result:** The voice has a short reverb of about 1 s.

#### How to give music a long reverb

1. Drag the handwheel counterclockwise.
2. Stop when the pointer is at 4.
3. Stop the music and listen to the end of the reverb.

**Result:** The reverb rings for about 4 s.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The wheel turns on after you let it go. | It is heavy and coasts, as a real handwheel does. | Hold the wheel still before you let it go. |
| The wheel does not turn farther. | It is at its stop, 4 s or 1 s. | Turn it the other way. |
| You hear no reverb. | You listen to the source flow. | Pick the .Reverbed flow at the listener. |
| The wheel turns, but there is no sound. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- Pick — none — at RECEIVER to stop the module.

### M465T Stereo Plate Reverb

#### What it is for

The M465T adds the sound of a stereo reverb plate. A plate is a big sheet of steel that rings like a room. Its only control is a handwheel for the length of the reverb.

#### How it works

The Audio Tap runs the M465T as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Reverbed at the end; the source flow does not change. Left and right each have their own plate, so the reverb is wide. The module mixes 30 % of the reverb with the source. It has no key to put it out and no mix knob.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Reverbed, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **Handwheel** | Sets the length of the reverb, from 4 s to 1 s. Drag it round: one full turn clockwise goes from 4 s to 1 s. It starts at 2.5 s. |
| 3 | **Scale and pointer** | Show the length of the reverb in seconds. |
| 4 | **Masking tape** | A strip to write on. Click it to write, to colour it or to draw on it. |

#### How to give a voice a short plate reverb

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Drag the handwheel clockwise.
3. Stop when the pointer is near 1.
4. At an M470W, pick the .Reverbed flow at HEADPHONE and push LISTEN.

**Result:** The voice has a short reverb of about 1 s.

#### How to give music a long reverb

1. Drag the handwheel counterclockwise.
2. Stop when the pointer is at 4.
3. Stop the music and listen to the end of the reverb.

**Result:** The reverb rings for about 4 s.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The wheel turns on after you let it go. | It is heavy and coasts, as a real handwheel does. | Hold the wheel still before you let it go. |
| The wheel does not turn farther. | It is at its stop, 4 s or 1 s. | Turn it the other way. |
| You hear no reverb. | You listen to the source flow. | Pick the .Reverbed flow at the listener. |
| The wheel turns, but there is no sound. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- Pick — none — at RECEIVER to stop the module.

### M423K Delay

#### What it is for

The M423K makes a sound late by 1 to 1000 ms. Use it to line up sound with a picture or with a loudspeaker that is far away.

#### How it works

The Audio Tap runs the M423K as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Delayed at the end; the source flow does not change. All channels are late by the same time. The digits, the knob and TAP all set the one delay.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Delayed, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **▲ and ▼** | Change one digit of the delay: thousands, hundreds, tens or ones of a millisecond. The delay starts at 100 ms. |
| 3 | **Digits** | Show the delay in ms. |
| 4 | **Distance line** | Shows how far sound travels in that time, in metres and in feet. |
| 5 | **TIME** | Sets the delay, from 1 to 1000 ms. The rings around the knob show ms, metres and feet. |
| 6 | **TAP** | Push it twice. The time between the two pushes becomes the delay. |
| 7 | **Masking tape** | A strip to write on. Click it to write, to colour it or to draw on it. |
| 8 | **IN** | The red key puts the module in or out. It starts in. The lamp at its right lights while it is in. When it is out, the sound goes straight through. |

#### How to line up a voice with a late picture

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push IN until its lamp lights.
3. Push ▼ on the hundreds until the digits are near the delay of the picture.
4. Look at the lips of a talker and listen to the .Delayed flow.
5. Push ▲ or ▼ on the tens and ones until lips and voice agree.

**Result:** The voice and the lips agree.

#### How to delay a loudspeaker that is nearer to the audience

1. Measure the distance between the front and the second loudspeaker.
2. Turn TIME until the distance line shows that distance.
3. Pick the .Delayed flow at the feed of the second loudspeaker.

**Result:** The sound of both loudspeakers arrives together.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| TAP does not change the delay. | The two pushes were more than 1 s apart. | Push TAP twice within 1 s. |
| You hear a click when you change the delay. | The module jumps to the new time at once. | Change the delay in a pause. |
| The delay does not go above 1000 ms. | This is the longest delay of the module. | Use an M423, which goes to 60 s. |
| The controls move, but the sound does not change. | You listen to the source flow, or IN is out. | Pick the .Delayed flow at the listener, and push IN until its lamp lights. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

### M400F Defective Module

#### What it is for

The M400F adds the faults of a bad signal path to a clean sound: hiss, buzz, hum, flutter and crosstalk. Use it to train ears or to test equipment that must find a fault.

#### How it works

The Audio Tap runs the M400F as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Defective at the end; the source flow does not change. Each fault has its own key, and several faults can work together. All faults start out.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Defective, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **FAULT** | The amber lamp at the top lights while any fault is in. |
| 3 | **NOISE** | Adds hiss at −50 dBFS. Its red lamp lights while it works. |
| 4 | **BUZZ** | Adds a buzz at twice the mains frequency, at −46 dBFS. |
| 5 | **HUM** | Adds mains hum with two harmonics, at −40 dBFS. |
| 6 | **FLUTTER** | Makes the pitch move, as on a bad tape machine. |
| 7 | **CROSSTALK** | Lets each channel hear its neighbours, 30 dB lower and stronger at high tones. |
| 8 | **60** | The black key sets the mains frequency for BUZZ and HUM: in for 60 Hz, out for 50 Hz. It starts in. |
| 9 | **IN** | The red key puts the module in or out. It starts in. The lamp at its right lights while it is in. When it is out, the sound goes straight through. |
| 10 | **Masking tape** | A strip to write on. Click it to write, to colour it or to draw on it. |

#### How to train a person to know mains hum

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push IN until its lamp lights.
3. Set 60 for the mains of your country.
4. At an M470W, pick the .Defective flow at HEADPHONE and push LISTEN.
5. Push HUM in and out.
6. Push BUZZ in and out, and compare the two.

**Result:** The person hears the difference between hum and buzz.

#### How to test a module that removes noise

1. Push NOISE and HUM in.
2. At the module under test, pick the .Defective flow.
3. Compare its output with the .Defective flow.
4. Push NOISE and HUM out.

**Result:** You hear how much of the faults the module removes.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| CROSSTALK does nothing. | The flow has only one channel. | Use a flow with two or more channels. |
| A lamp of a fault stays dark while its key is in. | IN is out. | Push IN until its lamp lights. |
| A programme has hum or hiss, and nobody knows why. | It takes the .Defective flow. | Pick the source flow, or push all fault keys out. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- Do not leave this module in a path to air.
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M465S Stereo Spring Reverb" height="420">
<img src="docs/front-m465p.png" alt="The front of the M465P Plate Reverb" height="420">
<img src="docs/front-m423k.png" alt="The front of the M423K Delay" height="420">
<img src="docs/front-m400f.png" alt="The front of the M400F Defective Module" height="420">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: REVERB in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number M465S for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#reverb](https://xtm.wbsps.ca/#reverb). The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) must run on the same computer.

**M465S Stereo Spring Reverb**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. TURN the red L knob: decay in sec.
5. TURN the green R knob: decay in sec.
6. WATCH the two meters show the reverb.

**M465P Plate Reverb**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH IN until it lights.
5. PUSH LONG or SHORT to set the tail.
6. TURN MIX towards WET for more reverb.
7. LISTEN to the .Reverbed flow at an M470W.

**M465M Mono Plate Reverb and M465T Stereo Plate Reverb**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. TURN the handwheel: 4 s to 1 s.
4. WATCH the time under the pointer.

**M423K Delay**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH IN until it lights.
5. PUSH ▲ or ▼ to set each digit.
6. PUSH TAP two times, in tempo.
7. LISTEN to the .Delayed flow at an M470W.

**M400F Defective Module**

1. PUSH the bottom screw.
2. PICK the source at RECEIVER.
3. PUSH the screw again to close it.
4. PUSH IN until it lights.
5. PUSH NOISE, BUZZ, HUM, FLUTTER or CROSSTALK.
6. PUSH 60 out for 50 Hz mains.
7. WATCH the amber lamp: a fault is in.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| RECEIVER | Push the bottom screw of a module to open it. Picks the MXL flow that the module takes. |
| Knobs | Turn with a drag, the wheel or the arrow keys. A double-click sets the default. |
| Red IN key | Puts the module in or out (M465P, M423K, M400F, M459S). A new module starts with IN pushed in. |
| Masking tape | Click it to write, colour or draw a name on it. This browser keeps it (`xtm.reverb`). |

## Ins and outs

<!-- made:io -->
| Module |  | Flow | Channels | Rate |
|---|---|---|---|---|
| RBX30 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| RBX30 | out | `wbs-rack-rbx30`, named `<source>.Reverbed` | as the input | as the input |
| REMT | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| REMT | out | `wbs-rack-remt`, named `<source>.Reverbed` | as the input | as the input |
| DLY-1K | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| DLY-1K | out | `wbs-rack-dly-1k`, named `<source>.Delayed` | as the input | as the input |
| RMA-404 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| RMA-404 | out | `wbs-rack-rma-404`, named `<source>.Defective` | as the input | as the input |

Control by a protocol: each line of [Parameters](#parameters) has the same path in NMOS IS-12, NMOS IS-07 (a tally), Ember+ and SMPTE ST 2138. By RPC, `racks/rbx30/mix` is `GetRacksRbx30Mix` and `SetRacksRbx30Mix`; by OSC, the address `/racks/rbx30/mix`.
<!-- /made:io -->

## API

<!-- made:api -->
The Tap answers on `http://localhost:8467`. The inserts of this repo (`RBX30`, `REMT`, `DLY-1K` and `RMA-404`) share one route; the example is the RBX30.

**`GET /api/racks`** gives each insert that runs: `{ "modules": […], "racks": { "<id>": { … } }, "max_channels": 64 }`. One entry of `racks`:

```json
{
  "id": "RBX30",
  "module": "RBX30",
  "on": true,
  "source": "wbs-flow-ref-tone",
  "source_label": "Ward-Beck POD-33 Precision Tone Flow (Float32 5.1)",
  "keyed": false,
  "key": "",
  "key_label": "",
  "key_dbfs": [],
  "key_db": 0,
  "channels": 6,
  "rate": 48000,
  "settings": {
    "insert": true,
    "mix": 30,
    "decay_l": 3,
    "decay_r": 3,
    "pre_gain_db": 0,
    "pre_drive": 0,
    "out_drive": 0,
    "out_db": 0
  },
  "…": "7 more keys",
  "in_dbfs": ["…"],
  "out_dbfs": ["…"]
}
```

**`POST /api/racks`** changes one module. The answer is its entry of `racks`.

```sh
curl -s localhost:8467/api/racks -d '{"id":"RBX30","source":"wbs-flow-ref-tone"}'   # the source
curl -s localhost:8467/api/racks -d '{"id":"RBX30","settings":{"mix":30}}'
curl -s localhost:8467/api/racks -d '{"id":"RBX30","on":false}'   # out: straight through
```
<!-- /made:api -->

The XTM's `src/modules/insert-rack.ts` sends the calls. This repo holds only the faces.

```
GET  /api/racks    {modules, racks}
POST /api/racks    the settings of one module (see src/audio/engine/racks.ts in the XTM)
```

## Parameters

<!-- made:params -->
<details>
<summary>RBX30: 9 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/rbx30/on` | M465S · IN | bool | true, false | – | – | get, set |
| `racks/rbx30/insert` | M465S · INSERT | bool | true, false | – | – | get, set |
| `racks/rbx30/mix` | M465S · MIX | number | – | – | – | get, set |
| `racks/rbx30/decay_l` | M465S · DECAY L | number | 2 … 4.5 | – | – | get, set |
| `racks/rbx30/decay_r` | M465S · DECAY R | number | 2 … 4.5 | – | – | get, set |
| `racks/rbx30/pre_gain_db` | M465S · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/rbx30/pre_drive` | M465S · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/rbx30/out_drive` | M465S · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/rbx30/out_db` | M465S · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>REMT: 8 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/remt/on` | M465P · IN | bool | true, false | – | – | get, set |
| `racks/remt/insert` | M465P · INSERT | bool | true, false | – | – | get, set |
| `racks/remt/mix` | M465P · MIX | number | 0 … 100 | – | – | get, set |
| `racks/remt/length` | M465P · LENGTH | number | – | – | – | get, set |
| `racks/remt/pre_gain_db` | M465P · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/remt/pre_drive` | M465P · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/remt/out_drive` | M465P · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/remt/out_db` | M465P · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>DLY-1K: 7 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/dly-1k/on` | M423K · IN | bool | true, false | – | – | get, set |
| `racks/dly-1k/insert` | M423K · INSERT | bool | true, false | – | – | get, set |
| `racks/dly-1k/ms` | M423K · MS | number | 1 … 1000 | – | – | get, set |
| `racks/dly-1k/pre_gain_db` | M423K · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/dly-1k/pre_drive` | M423K · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/dly-1k/out_drive` | M423K · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/dly-1k/out_db` | M423K · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>RMA-404: 12 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/rma-404/on` | M400F · IN | bool | true, false | – | – | get, set |
| `racks/rma-404/insert` | M400F · INSERT | bool | true, false | – | – | get, set |
| `racks/rma-404/noise` | M400F · NOISE | bool | true, false | – | – | get, set |
| `racks/rma-404/buzz` | M400F · BUZZ | bool | true, false | – | – | get, set |
| `racks/rma-404/hum` | M400F · HUM | bool | true, false | – | – | get, set |
| `racks/rma-404/flutter` | M400F · FLUTTER | bool | true, false | – | – | get, set |
| `racks/rma-404/crosstalk` | M400F · CROSSTALK | bool | true, false | – | – | get, set |
| `racks/rma-404/hz60` | M400F · HZ60 | bool | true, false | – | – | get, set |
| `racks/rma-404/pre_gain_db` | M400F · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/rma-404/pre_drive` | M400F · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/rma-404/out_drive` | M400F · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/rma-404/out_db` | M400F · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

The same names, without `racks/<id>/`, are the keys of `settings` in `POST /api/racks` (`on` is beside them). A range that is not here is not stated by the registry; the DSP refuses a value that is out of its range and says why.

All of them, with their values now: `GET /api/params`.
<!-- /made:params -->

## Hooks and handles

<!-- made:hooks -->
### DSP and engine

Crate [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src). The code states no latency.

<details>
<summary>65 public items</summary>

| Public item | What it does |
|---|---|
| `trait Dsp: Send` | One module's DSP behind a common face. |
| `struct ModuleDef` | A module that can be inserted. |
| `const MODULES: &[ModuleDef]` | – |
| `const RETIRED: &[(&str, &str)] = &[("M807", "redundant with the AUTOFADER (P1 …` | Modules that were retired with nothing in their place: a saved one loads as nothing (the audio passes) and says so. |
| `fn modules_json() -> Value` | – |
| `struct Insert` | – |
| `fn new(module: &str) -> Option<Insert>` (`Insert`) | – |
| `fn json(&self, meters: bool) -> Value` (`Insert`) | – |
| `struct Chains` | Chains of inserts by slot name. |
| `type Change = String` | What a `Chains::post` did, for a host's log. |
| `fn new(slots: &[&str]) -> Chains` (`Chains`) | – |
| `fn active(&self, slot: &str) -> bool` (`Chains`) | – |
| `fn process(&mut self, slot: &str, sample_rate: u32, chans: &mut [&mut [f32]])` (`Chains`) | – |
| `fn status(&self) -> Value` (`Chains`) | Every slot's chain, with meters, and the modules on offer. |
| `fn meters(&self) -> Value` (`Chains`) | Every slot's meters only (cheap to poll). |
| `fn save(&self) -> Value` (`Chains`) | The chains without meters: what a host saves. |
| `fn load(&mut self, saved: &Value)` (`Chains`) | Chains as `Chains::save` wrote them; unknown modules and bad settings are skipped, a retired one (RETIRED) with a line on stderr. |
| `fn post(&mut self, d: &Map<String, Value>) -> Result<Change, String>` (`Chains`) | Applies one command (the grammar above). |
| `struct Pre` | The preamp in front of every module and the trim after it: GAIN into the module, DRIVE IN a soft clip (tanh(k·x) / tanh(k), k = 10 × drive: none at 0, its … |
| `fn new(inner: Box<dyn Dsp>) -> Pre` (`Pre`) | – |
| `const C: f64 = 343.2` (`xtc`) | The speed of sound the Python uses, m/s. |
| `const THRESHOLD_DB: f64 = -70.0` (`xtc`) | `recursive_cancel`'s stop: a copy's peak under this, dB from the channel's peak. |
| `struct Geometry` (`xtc`) | Where the speakers and the listener are, metres (the Python's -s, -l, -e). |
| `const PYTHON: Geometry = Geometry` (`xtc`, `Geometry`) | The Python's defaults: laptop speakers a foot apart, 22 in away, a 21.5 cm head. |
| `struct Paths` (`xtc`) | What the geometry gives (`compute_geometry` and `cancel_crosstalk`'s first lines). |
| `fn delta_d(&self) -> f64` (`xtc`, `Paths`) | Δd, the extra path round the head, m |
| `fn delay_s(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's delay, s |
| `fn attenuation(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's level (inverse distance), as a gain |
| `fn geometry(g: Geometry) -> Paths` (`xtc`) | The Python's `compute_geometry`. |
| `fn headshadow(azimuth: f64, r: f64, sr: f64) -> (f64, f64, f64)` (`xtc`) | The Python's `headshadow_filter_coefficients` (Zölzer, DAFX 2011, pp. |
| `struct SpatialIntercom` (`xtc`) | Spatial Intercom's per-user XTC settings (`XTCSettings`, Admin › Users › user › XTC), centimetres. |
| `fn to_geometry(&self) -> Geometry` (`xtc`, `SpatialIntercom`) | – |
| `const ROOMS: [(&str, &str); 5] = [("A", "red"), ("B", "blue"), ("C", "green") …` (`xtc`) | The rooms, as Spatial Intercom names them, and their badge colours (its `roomcolors`). |
| `struct Room` (`xtc`) | One of Spatial Intercom's rooms (`RoomData`, Admin › Rooms › ROOM A … E; `rooms_defs.ts` `defaultRoom`). |
| `const WALLS: [&str; 6] = ["front", "back", "left", "right", "ceiling", "f …` (`xtc`) | The attenuation keys, in `Room::attn`'s order. |
| `fn new(letter: &str) -> Option<Room>` (`xtc`, `Room`) | `defaultRoom(letter)`; None for a letter that is not A … E. |
| `fn colour(&self) -> &'static str` (`xtc`, `Room`) | The badge colour (A red, B blue, C green, D pink, E amber). |
| `fn to_json(&self) -> serde_json::Value` (`xtc`, `Room`) | As Spatial Intercom sends it (`node.rooms`, `-rooms.modify`). |
| `fn set_json(&mut self, v: &serde_json::Value) -> Result<(), String>` (`xtc`, `Room`) | Changes from a Spatial Intercom `RoomData` (whole or in part), each value checked against its slider's range. |
| `fn filtfilt(b0: f64, b1: f64, a1: f64, x: &[f64]) -> Vec<f64>` (`xtc`) | scipy `filtfilt(b, a, x)` for a first-order filter: odd padding of 3 × max(len a, len b) = 6 samples, the steady-state start (`lfilter_zi`) scaled by the edge … |
| `fn cancel_crosstalk(signal: &[f64], p: Paths, hs: (f64, f64, f64), sr: f64) -> (Vec<f64>, Vec<f64>, usize)` (`xtc`) | `cancel_crosstalk`: (near-ear copies summed, far-ear copies summed) for one channel, and how many passes it took. |
| `fn cancel_file(left: &[f64], right: &[f64], sr: f64, g: Geometry) -> [Vec<f64>; 2]` (`xtc`) | The whole of the Python's `process_file` between reading and writing: a binaural pair in, the speaker feeds out (longer than the input by the cancelling tail … |
| `const HEAT_LIT: f32 = -60.0` (`sonic`) | dBFS of the distortion mixed in over which the HEAT lamp lights |
| `struct Sonic` (`sonic`) | – |
| `fn new() -> Sonic` (`sonic`, `Sonic`) | – |
| `fn set_magic(&mut self, m: f32)` (`sonic`, `Sonic`) | MAGIC, 0 … 1 (clamped) |
| `fn set_insert(&mut self, on: bool)` (`sonic`, `Sonic`) | – |
| `fn heat(&self) -> f32` (`sonic`, `Sonic`) | the distortion mixed in, dBFS (−120: none) |
| `fn heat_lit(insert: bool, heat: f32) -> bool` (`sonic`, `Sonic`) | the HEAT lamp: IN, and the distortion mixed in above HEAT_LIT dBFS (the plugin panel and the XTM face alike) |
| `const COEF: [[f32; 12]; 4]` (`truepeak`) | The 48 coefficients: `COEF[p][k]` = phase p, tap k (tap k multiplies the sample k back). |
| `const SPAN: usize = 12` (`truepeak`) | The span of one true peak, in samples: the samples n − SPAN + 1 … n make the peak found at n. |
| `struct TruePeak` (`truepeak`) | The interpolator of one channel: the last 12 samples, written twice so a window is always contiguous. |
| `fn step(&mut self, x: f32) -> f32` (`truepeak`, `TruePeak`) | Pushes one sample and gives its true peak magnitude (linear). |
| `fn dbtp(x: &[f32]) -> f64` (`truepeak`) | The true peak of a whole signal in dBTP (−200 at silence). |
| `const CEILING_DBTP: (f32, f32) = (-12.0, 0.0)` (`truepeak`) | The ranges of the controls. |
| `const LOOKAHEAD_MS: (f32, f32) = (0.5, 5.0)` (`truepeak`) | – |
| `const RELEASE_MS: (f32, f32) = (10.0, 1000.0)` (`truepeak`) | – |
| `const DRIVE_DB: (f32, f32) = (0.0, 20.0)` (`truepeak`) | – |
| `struct TpLimiter` (`truepeak`) | The true-peak look-ahead limiter of the M466L (TP in): its controls, the delay line, the detectors and the meters. |
| `fn new() -> TpLimiter` (`truepeak`, `TpLimiter`) | In, CEILING −1 dBTP (the usual delivery rule), LOOK-AHEAD 1.5 ms, RELEASE 100 ms, DRIVE 0, LINK in. |
| `fn lookahead_samples(&self, rate: u32) -> usize` (`truepeak`, `TpLimiter`) | The look-ahead in samples at `rate`: LOOK-AHEAD to the sample, at least one true peak's span. |
| `fn process(&mut self, sample_rate: u32, chans: &mut [&mut [f32]])` (`truepeak`, `TpLimiter`) | Limits `chans` in place (planar). |
| `fn settings(&self) -> Value` (`truepeak`, `TpLimiter`) | The controls as JSON. |
| `fn set(&mut self, c: &Map<String, Value>) -> Result<(), String>` (`truepeak`, `TpLimiter`) | Changes the controls named in `c`, each checked; nothing changes when one is wrong. |
| `fn meters(&self) -> Value` (`truepeak`, `TpLimiter`) | The meters: IN lamp, gain reduction (held, falling 20 dB/s), LIM (1 dB or more), the output's true peak, and the latency (the look-ahead, to the sample; 0 when out). |

</details>

Insert id: `RBX30`, `REMT`, `DLY-1K` and `RMA-404`, in the list `MODULES` of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). Each one has the same hooks there (`Dsp`): `process`, `settings`, `set`, `meters`.

### Face

| Export | File | What it is |
|---|---|---|
| `delayFace(id)` | [web/DLY1K.ts](web/DLY1K.ts) | Makes an M423K face with id `id`. |
| `plateSvg(id, reverberationTime)` | [web/M465M.ts](web/M465M.ts) | The plate's art: particle board, the steel plate and its words, the scale, the pointer, the open handwheel. |
| `wheelDrag(pointerEvent)` | [web/M465M.ts](web/M465M.ts) | Turns the wheel under a pointer that went down on it: the wheel follows the pointer's angle round the pivot, one turn from stop to stop; let go moving, it … |
| `const M465M` | [web/M465M.ts](web/M465M.ts) | The M465M face. |
| `const m465m` | [web/M465M.ts](web/M465M.ts) | Copy `id` of the M465M, its art keyed to it; `first`: it starts a bucket. |
| `const M465T` | [web/M465M.ts](web/M465M.ts) | The M465T, the stereo plate: the same face over a plate a side. |
| `const m465t` | [web/M465M.ts](web/M465M.ts) | Copy `id` of the M465T. |
| `const RBX30` | [web/RBX30.ts](web/RBX30.ts) | The M465S face. |
| `const REMT` | [web/REMT.ts](web/REMT.ts) | The M465P face. |
| `const RMA404` | [web/RMA404.ts](web/RMA404.ts) | The M400F face. |
| `const REVERB_TAPES` | [web/index.ts](web/index.ts) | The masking tapes of the modules. |
| `const taped` | [web/index.ts](web/index.ts) | Gives `face` with its tapes: each html part with a key that starts with "tape" gets its own piece, by module id. |
| `const REVERB_FACES` | [web/index.ts](web/index.ts) | All the faces of the REVERB bucket, in bucket order. |
| `class ReverbView` | [web/index.ts](web/index.ts) | The REVERB view. |

The bucket shell of the XTM (`src/modules/insert-rack.ts`) draws the panel and puts `data-ir-mod="<id>"` and `data-ir-key="<setting>"` on each control. The settings on this face: `decay_l`, `decay_r`, `length`, `insert`, `mix`, `ms`, `noise`, `buzz`, `hum`, `flutter`, `crosstalk`, `hz60`.

`data-*` handles (the code looks for them): `data-mtape`, `data-pm-wheel`.

`data-*` marks (the face writes them; the XTM's shell or CSS reads them): `data-ir-key`, `data-ir-kind`, `data-ir-max`, `data-ir-min`, `data-ir-mod`, `data-ir-step`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
In `Cargo.toml`:

```toml
[dependencies]
wbs-inserts = { git = "https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core" }
serde_json = "1"
```

The example [docs/example.rs](docs/example.rs):

```rust
use serde_json::json;

fn main() {
    let mut plate = wbs_inserts::Insert::new("REMT").expect("the M465P").dsp;
    plate.set(json!({"length": 0, "mix": 40}).as_object().unwrap()).unwrap(); // SHORT, MIX 40 %
    let (mut left, mut right) = (vec![0.5_f32; 480], vec![0.5_f32; 480]);
    plate.process(48_000, &mut [&mut left, &mut right]); // in place, one slice for each channel
    println!("{}", plate.meters()); // the DAMPING needle, the lamps, the level of the tail
}
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

Make a module by its insert id. Settings go in as JSON:

| Insert id | Settings |
|---|---|
| `RBX30` | `decay_l`, `decay_r` 2 … 4.5 s; `mix` 0 … 100 % (30 at the start, not on the face); `insert` |
| `REMT` | `length` 1 LONG, 0 SHORT; `mix` 0 … 100 %; `insert` |
| `M465M`, `M465T` | `rt` 1 … 4 s (the handwheel); `mix` 0 … 100 % (30 at the start, not on the face); `insert` |
| `DLY-1K` | `ms` 1 … 1000; `insert` |
| `RMA-404` | `noise`, `buzz`, `hum`, `flutter`, `crosstalk`, `hz60`, `insert` |

## Reuse it

<!-- made:reuse -->
- **As a crate**: the DSP is [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src), in its own repo.
- **As an insert**: `RBX30`, `REMT`, `DLY-1K` and `RMA-404` are ids of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). The Audio Tap runs it on any flow (`/api/racks`), and the same DSP runs in a browser as WebAssembly ([`web-dsp`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/web-dsp)).
- **As a face**: the XTM mounts this repo as `Reverb.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/views/reverb-view.ts`):

  ```ts
  import { REVERB_FACES, REVERB_TAPES, taped, m465m, m465t, wheelDrag } from '../../Reverb.WBSps.ca/web';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

- **In Rust:** the crate above. It has no I/O and no threads.
- **In the Audio Tap or the XTM:** the insert ids above (a second copy: `RBX30.2`).
- **The faces:** `RBX30`, `REMT`, `delayFace(id)`, `m465m(id)`, `m465t(id)` and `RMA404` in `web/` are data (`InsertFace`). The XTM's `InsertRack`
  draws them. `taped` adds the masking tape.

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs Reverb.WBSps.ca
```
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `web/index.ts` | The bucket of ten (`REVERB_FACES`), the masking tapes, and `ReverbView` |
| `web/RBX30.ts` | The M465S face |
| `web/REMT.ts` | The M465P face |
| `web/DLY1K.ts` | The M423K face (`delayFace`): digits, distance and rings |
| `web/M465M.ts` | The M465M and M465T faces and the handwheel drag (`wheelDrag`) |
| `docs/example.rs` | A small Rust program that uses the M465P insert |
| `web/RMA404.ts` | The M400F face |
| `web/reverb.css` | The styles of the faces (digits, rings, tapes) |
| `test/module-test.json` | The view, the models and the API keys that `tools/module-test.mjs` checks |

`web/index.ts` gets the SONIC face from the shell (`src/modules/fx-faces.ts`), not from DIST.WBSps.ca.

## MIDI 2.0

The MIDI (Musical Instrument Digital Interface) 2.0 profile is a draft: [midi/README.md](midi/README.md) and
[midi/profile.json](midi/profile.json). `tools/midi2_profiles.py` of the WBSps.ca workspace generates the two files. Do not edit them by hand.
The profile lists the parameters of the full `racks` plugin of the Audio Tap. The parameters of this module start with `racks/rbx30/`, `racks/remt/`, `racks/m465m/`, `racks/m465t/`, `racks/dly-1k/` or `racks/rma-404/`.

## Install

A module has no installer of its own. The DSP is part of the Audio Tap. The faces are part of the XTM.

1. Install the [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) from its latest release:
   - Linux: unpack `ward-beck-audio-tap-linux.tar.gz`. Then run `bash install.sh`.
   - macOS 14.2 or later (developer preview): unzip `ward-beck-audio-tap-macos.zip`. Then run `bash install.sh`.
   - Windows (developer preview): unzip `ward-beck-audio-tap-dos.zip`. Then start `WARD-BECK-TAP.bat`.
2. Open https://xtm.wbsps.ca. Allow the browser to reach devices on your network, if it asks.

A release holds a change to this module only if it was built after that change.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
