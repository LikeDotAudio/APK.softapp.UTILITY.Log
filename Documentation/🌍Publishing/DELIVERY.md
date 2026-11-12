# UTILITY.Log delivery

- Lives at `PODS/POD.THIN/Softapps/MANAGEMENT_AND_UTILITIES/UTILITY.Log`, a submodule of the APK.audio root (`.gitmodules`); GitHub `LikeDotAudio/APK.softapp.UTILITY.Log`.
- Served from the WEB.Frontend-Assets image (every softapp is baked there; Storage-Portal :8080 proxies it). After an edit: `up-stack.sh WEB.Frontend-Assets`.
- Opened in the OS through `PODS/POD.THIN/OS/Log/display.json` (System ▸ Problems & Logs) — the display that was the pending Log card; there is one card, not a twin.
- `vendor/apk-contracts` and `vendor/apk-softapp` are copies held byte-identical by `.apk.scripts/vendor_contract_web.py --check` and `vendor_shared_web.py --check`; refresh them after a contracts or apk-softapp change.
