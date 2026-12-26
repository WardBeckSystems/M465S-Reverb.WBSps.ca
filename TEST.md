# Test: REVERB bucket

The M465S, M465P, M465M, M465T, M423K, M400F and M459S SONIC modules as inserts on the inputs of the router.

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs Reverb.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` goes to a heading. |
| The XTM, headless, on EFFECTS → REVERB | Min. 10 modules. The M465S, M465P, M423K and M400F show. No part is outside its module. No script error. |
| `GET /api/racks` (only when the Tap answers on :8467) | Status 200, JSON with the keys `modules` and `racks` |

Exit 0: each check passed or was skipped. On a failure, the reason is below the summary table. The screenshot is in
the scratch folder.

The DSP tests are in [Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core). Run `cargo test -p wbs-inserts` there.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open EFFECTS → REVERB. On the RECEIVER of a module, pick an input of the router.
2. M465S: turn DECAY LEFT (L) and RIGHT (R), 2 … 4.5 s. Make sure that the tail of each side changes and that its
   meter shows the return.
3. M465P: push LONG, then SHORT. Make sure that the lamp of the key comes on and that the tail changes.
4. M423K: change the digits with ▲ / ▼, or turn TIME. Push TAP two times. Make sure that the time between the
   pushes becomes the delay. Push IN to put the delay in.
5. M400F: push NOISE, BUZZ, HUM, FLUTTER and CROSSTALK, one at a time. Make sure that each lamp comes on and that
   you hear the fault. Set the 60 / 50 Hz mains.
6. M465M and M465T (fourth bucket): turn the handwheel from stop to stop. Make sure that the pointer goes from 4 s
   to 1 s and that the tail becomes shorter.

Last test by hand: not recorded.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, each pull request
and each week (two at a time; a 429 counts as a pass). To check outside links too, add `--external` to the command
above.
