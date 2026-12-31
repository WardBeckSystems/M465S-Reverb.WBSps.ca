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

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, X-State, X-ParameterList, X-Blocks.

The order is that of every control protocol of the Tap: the inputs, then the named parameters, then bare numbered controls.

### Inputs (source connected, signal state, level)

| Parameter | Kind |
|---|---|
| `inputs/racks/mNm-read-N/source` | text |
| `inputs/racks/mNm-read-N/state` | enum |
| `inputs/racks/mNm-read-N/level_db` | number |
| `inputs/racks/mNt-read-N/source` | text |
| `inputs/racks/mNt-read-N/state` | enum |
| `inputs/racks/mNt-read-N/level_db` | number |

### Parameters

| Parameter | Kind |
|---|---|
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

An input reads `null` when nothing is connected, `connected` when the Tap does not measure it, `silent` or `active` when it does. A level is given only while the state is `active`.

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
