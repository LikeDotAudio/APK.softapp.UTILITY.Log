# Contracts: UTILITY.Log

## Bus
| Direction | Topic | Retained | Where |
|---|---|---|---|
| Subscribe | `APK.audio/System/Log/#` (`logWildcard()`) | no (live events) | `js/log.js:149` |

The card publishes nothing. Its client id is `log-` plus random hex (`js/log.js:139`).

## `LogLine` payload (`contracts/src/report.ts:65`)
Topic `APK.audio/System/Log/{source}/{level}`. Fields: `schemaVersion` (1), `ts`, `source`, `level`
(`trace`, `debug`, `info`, `warn`, `error`), `message` (at most 500 characters), and optional `code`,
`subject`, `detail` (at most 2000 characters) and `app`. The page parses with the same SDK as the senders.

## Model API (`js/log-model.js`)
| Member | Contract | Line |
|---|---|---|
| `APKLogModel.create(C, {max})` | Default cap 5000; the page passes 10000 | 17; `log.js:133` |
| `ingest(topic, payload)` | Returns the held line, or `null` and counts `foreign` | 29 |
| `list({source, level, text})` | Oldest first; `level` means that level and worse | 58 |
| `sources()`, `levels`, `size`, `foreign`, `clear()` | Read and reset | 63-75 |

The module also exports itself to node (`log-model.js:80`).

## SDK and shared scripts
`vendor/apk-contracts/apk-contracts.global.js`, `/FrontEnd/shared/apk-bus.js`,
`vendor/apk-softapp/apk-softapp.js` (`bus()`, `describe()`, `showProblem()`).
Problem codes used: `sdk_missing`, `broker_unreachable`, `bus_missing` (`js/log.js:130-141`).

## Test
`node --test js/log-model.test.js` runs 3 tests.

## Page behaviour
| Contract | Value | Kept at |
|---|---|---|
| Lines drawn | At most 2000 (the model holds up to 10000) | `js/log.js:19,77,133` |
| Default level filter | `info` and worse | `js/log.js:134-136` |
| Text filter | Matches `message`, `code`, `subject`, `detail`, `app`, `source`; case is ignored | `js/log-model.js:50-53` |
| Code click | `APKContracts.problem(code)` gives `title`, `code`, `cause`, `fix[]` | `js/log.js:105-117` |
| Embedded mode | Adds class `apk-embedded` to the root when framed | `index.html:15` |
| Shared script | `/FrontEnd/shared/apk-bus.js` (served by the portal, not in this repo) | `index.html:33` |

## Audit coverage
Read in full: `.gitignore`, `README.md`, `index.html`, `css/log.css`, `js/log.js`, `js/log-model.js`, `js/log-model.test.js`.
Not read: `vendor/` (copies of shared libraries), `Documentation/` other than this file. `contracts/src/report.ts` was searched for the cited lines only.
