# UTILITY.Log delivery

- Lives at `PODS/POD.THIN/Softapps/MANAGEMENT_AND_UTILITIES/UTILITY.Log`, a submodule of the APK.audio root (`.gitmodules`); GitHub `LikeDotAudio/APK.softapp.UTILITY.Log`.
- Served from the WEB.Frontend-Assets image (every softapp is baked there; Storage-Portal :8080 proxies it). After an edit: `up-stack.sh WEB.Frontend-Assets`.
- Opened in the OS through `PODS/POD.THIN/OS/Log/display.json` (System ▸ Problems & Logs) — the display that was the pending Log card; there is one card, not a twin.
- `vendor/apk-contracts` and `vendor/apk-softapp` are copies held byte-identical by `.apk.scripts/vendor_contract_web.py --check` and `vendor_shared_web.py --check`; refresh them after a contracts or apk-softapp change.

## Delivered 2026-11-11

From this repository's own commits (the commit message is the record):

- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`a47a8b0`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`75f0280`)
- Log: the empty tail says the bus is up once it connects, not 'Waiting for the bus…' (ROAD-3695 step 1 follow-up) (`0da752f`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`fe047a7`)

## Delivered 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`f4334c7`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`2210d58`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`d3e0793`)
