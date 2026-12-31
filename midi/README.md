# MIDI 2.0 profile: Reverb.WBSps.ca

Draft, under the development manufacturer identifier 7D. Written by `midi2_profiles.py` of the site building tools; do not edit by hand.

## Profile messages (universal System Exclusive sub-ID 2)

| Sub-ID | Message |
|---|---|
| `20` | Profile Inquiry |
| `21` | Reply to Profile Inquiry |
| `22` | Set Profile On |
| `23` | Set Profile Off |
| `24` | Profile Enabled Report |
| `25` | Profile Disabled Report |

## racks (bucket CONTROL, 19)

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, X-State, X-ParameterList.

The order is that of every control protocol of the Tap: the inputs, then the named parameters, then bare numbered controls.

### Inputs (source connected, signal state, level)

| Parameter | Kind |
|---|---|
| `inputs/racks/dly-Nk-read-N/source` | text |
| `inputs/racks/dly-Nk-read-N/state` | enum |
| `inputs/racks/dly-Nk-read-N/level_db` | number |
| `inputs/racks/mNm-read-N/source` | text |
| `inputs/racks/mNm-read-N/state` | enum |
| `inputs/racks/mNm-read-N/level_db` | number |
| `inputs/racks/mNt-read-N/source` | text |
| `inputs/racks/mNt-read-N/state` | enum |
| `inputs/racks/mNt-read-N/level_db` | number |
| `inputs/racks/rbxN-read-N/source` | text |
| `inputs/racks/rbxN-read-N/state` | enum |
| `inputs/racks/rbxN-read-N/level_db` | number |
| `inputs/racks/remt-read-N/source` | text |
| `inputs/racks/remt-read-N/state` | enum |
| `inputs/racks/remt-read-N/level_db` | number |
| `inputs/racks/rma-N-read-N/source` | text |
| `inputs/racks/rma-N-read-N/state` | enum |
| `inputs/racks/rma-N-read-N/level_db` | number |

### Parameters

| Parameter | Kind |
|---|---|
| `racks/dly-1k/insert` | bool |
| `racks/dly-1k/ms` | number |
| `racks/dly-1k/on` | bool |
| `racks/dly-1k/out_db` | number |
| `racks/dly-1k/out_drive` | number |
| `racks/dly-1k/pre_drive` | number |
| `racks/dly-1k/pre_gain_db` | number |
| `racks/m465m/insert` | bool |
| `racks/m465m/mix` | number |
| `racks/m465m/on` | bool |
| `racks/m465m/out_db` | number |
| `racks/m465m/out_drive` | number |
| `racks/m465m/pre_drive` | number |
| `racks/m465m/pre_gain_db` | number |
| `racks/m465m/rt` | number |
| `racks/m465t/insert` | bool |
| `racks/m465t/mix` | number |
| `racks/m465t/on` | bool |
| `racks/m465t/out_db` | number |
| `racks/m465t/out_drive` | number |
| `racks/m465t/pre_drive` | number |
| `racks/m465t/pre_gain_db` | number |
| `racks/m465t/rt` | number |
| `racks/rbx30/decay_l` | number |
| `racks/rbx30/decay_r` | number |
| `racks/rbx30/insert` | bool |
| `racks/rbx30/mix` | number |
| `racks/rbx30/on` | bool |
| `racks/rbx30/out_db` | number |
| `racks/rbx30/out_drive` | number |
| `racks/rbx30/pre_drive` | number |
| `racks/rbx30/pre_gain_db` | number |
| `racks/remt/insert` | bool |
| `racks/remt/length` | number |
| `racks/remt/mix` | number |
| `racks/remt/on` | bool |
| `racks/remt/out_db` | number |
| `racks/remt/out_drive` | number |
| `racks/remt/pre_drive` | number |
| `racks/remt/pre_gain_db` | number |
| `racks/rma/buzz` | bool |
| `racks/rma/crosstalk` | bool |
| `racks/rma/flutter` | bool |
| `racks/rma/hum` | bool |
| `racks/rma/hz60` | bool |
| `racks/rma/insert` | bool |
| `racks/rma/noise` | bool |
| `racks/rma/on` | bool |
| `racks/rma/out_db` | number |
| `racks/rma/out_drive` | number |
| `racks/rma/pre_drive` | number |
| `racks/rma/pre_gain_db` | number |

An input reads `null` when nothing is connected, `connected` when the Tap does not measure it, `silent` or `active` when it does. A level is given only while the state is `active`.

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
