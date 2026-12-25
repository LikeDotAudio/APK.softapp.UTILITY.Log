# 🧾 Log (`UTILITY.Log`)

The tail of every line anything on the bench says, in one window — live, by **source** and **level**.

It reads one thing: the SDK's `LogLine` on `APK.audio/System/Log/{source}/{level}` (`contracts/src/report.ts`, schema `contracts/schemas/LogLine.schema.json`, Rust `apkaudio_contracts::report`, Python `apkaudio_contracts.report`). It knows no sender of its own — a plugin that starts logging through the SDK appears here with no change to this app. A line that names a catalogue **code** opens the catalogue's words on a click (`APKContracts.problem`, `contracts/problems/problems.json`): what happened, why, and the way back.

| It shows | Because |
| --- | --- |
| every `LogLine` since the page subscribed | a log line is a live event: nothing is retained, so the tail starts when the page opened (the status says when) |
| a count of lines that are **not LogLines** | a sender on a Log topic still speaking its own words — counted, never drawn as if it were one |
| the whole tail hazed, `NO BUS` | no broker reached: an empty tail would be a lie |

Problems — what is wrong *now* — are the retained `ProblemRecord`s, in the sibling softapp **UTILITY.Problems**. Every sender that raises a problem through the SDK also says it here as an `error` line.

Opened in the OS as **System ▸ Problems & Logs ▸ Log** (`PODS/POD.THIN/OS/Log/display.json`). Baked into WEB.Frontend-Assets: after an edit, `up-stack.sh WEB.Frontend-Assets`.

Tests: `node --test js/log-model.test.js`.

**Remote repository**: `https://github.com/LikeDotAudio/APK.softapp.UTILITY.Log.git` — a submodule of the monorepo.

## 📚 Wiki
Principles, architecture and delivery: [Documentation/README.md](Documentation/README.md).

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 3/3 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->

## Documentation

- [Manual](Documentation/🧩Manual%20and%20Artifacts/MANUAL.md)
- [Contracts](Documentation/🤝Standards%20and%20Protocols/CONTRACTS.md)
- [Character](Documentation/🏛Philosophy/CHARACTER.md)
- [Development ideas](Documentation/💡Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)
