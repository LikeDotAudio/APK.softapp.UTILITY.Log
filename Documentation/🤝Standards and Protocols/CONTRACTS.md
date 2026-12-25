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
