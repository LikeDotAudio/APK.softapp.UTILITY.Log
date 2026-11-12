# UTILITY.Log principles

- **One reporter contract, one reader.** Every sender says a `LogLine` through the SDK (`logLine()` in TS, `report::log_line` in Rust, `report.log_line` in Python); this app reads only that (`js/log-model.js`). No sender-specific code here, ever.
- **Words come from the catalogue.** A line carries a code, not advice; clicking it looks the code up (`APKContracts.problem` in `js/log.js`).
- **Haze until proven.** No bus ⇒ the tail is hazed and says so (`body.apk-hazed`, `css/log.css`). A message on a Log topic that is not a LogLine is counted, never drawn as one (`foreign`).
- **Nothing asks, nothing writes.** The page only subscribes; Clear view forgets what this page holds, the bus is untouched.
