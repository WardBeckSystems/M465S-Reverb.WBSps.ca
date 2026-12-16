# Test: REVERB bucket

The RBX30, REMT, DLY-1K, RMA-404 and SONIC modules as inserts on the inputs of the router.

## Automated test

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs Reverb.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` goes to a heading. |
| The XTM, headless, on EFFECTS → REVERB | Min. 10 modules. The RBX30, REMT, DLY-1K and RMA-404 show. No part is outside its module. No script error. |
| `GET /api/racks` (only when the Tap answers on :8467) | Status 200, JSON with the keys `modules` and `racks` |

Exit 0: each check passed or was skipped. On a failure, the reason is below the summary table. The screenshot is in
the scratch folder.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Open EFFECTS → REVERB. On the RECEIVER of a module, pick an input of the router.
2. RBX30: turn DECAY LEFT / RIGHT (2 … 4.5 s) and MIX. Make sure that the red lamp is on while the reverb is in.
3. REMT: push LONG, then SHORT. Make sure that the lamp of the key comes on and that the tail changes.
4. DLY-1K: change the digits with ▲ / ▼, or turn TIME. Push TAP two times. Make sure that the time between the
   pushes becomes the delay. Push IN to put the delay in.
5. RMA-404: push NOISE, BUZZ, HUM, FLUTTER and CROSSTALK, one at a time. Make sure that each lamp comes on and that
   you hear the fault. Set the 60 / 50 Hz mains.

Last test by hand: not recorded.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, each pull request
and each week (two at a time; a 429 counts as a pass). To check outside links too, add `--external` to the command
above.
