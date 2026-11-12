# UTILITY.Log architecture

One static page, no build, no server of its own.

| file | does |
| --- | --- |
| `index.html` | loads `vendor/apk-contracts/apk-contracts.global.js` (the SDK), `/FrontEnd/shared/apk-bus.js` (the bench bus), `vendor/apk-softapp/apk-softapp.js` (bus(), describe(), showProblem()), then the two scripts below |
| `js/log-model.js` | `APKLogModel.create(APKContracts, {max})`: `ingest(topic, payload)` holds a parsed `LogLine` (capped tail, oldest dropped) or counts a foreign message; `list({source, level, text})` oldest first, `level` = that level and worse; `sources()` |
| `js/log.js` | subscribes once to `APKContracts.logWildcard()` (`APK.audio/System/Log/#`), appends one row per passing line (at most 2000 drawn, 10000 held), follow / pause / clear view; a click on a line's code opens `APKContracts.problem(code)` |
| `css/log.css` | rows toned by level from `apk-tokens.css`; the no-bus haze |

## The contract (contracts/src/report.ts)

| record | topic | retain |
| --- | --- | --- |
| `LogLine` | `APK.audio/System/Log/{source}/{level}` | live-event |
| `ProblemRecord` | `APK.audio/System/Problems/{source}/{key}` | retained — read by UTILITY.Problems, not here |

Levels are `LOG_LEVELS` (`trace` `debug` `info` `warn` `error`). The migration of every sender onto the contract is listed in UTILITY.Problems' architecture page and on the root roadmap (ROAD-3695).
