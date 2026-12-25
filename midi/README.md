# MIDI 2.0 profile: Reverb.WBSps.ca

Draft, under the development manufacturer identifier 7D. Written by `tools/midi2_profiles.py`; do not edit by hand.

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

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, State.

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

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
