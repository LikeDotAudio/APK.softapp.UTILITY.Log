// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* log-model.js — what the Log softapp knows, with no DOM: the tail of every
   LogLine said on APK.audio/System/Log/{source}/{level}, read ONLY through
   the SDK (window.APKContracts: parseReportTopic, parseLogLine, LOG_LEVELS —
   contracts/src/report.ts). A log line is a live event: nothing is retained,
   so the tail starts when this page subscribed and is capped at `max` lines.

   A message on a Log topic that is not a LogLine is NOT drawn as one — it is
   counted (`foreign`) so the page can say a sender is still on its own words.

   window.APKLogModel.create(C, { max }) → { ingest(topic, payload), list(filter),
                                             sources(), levels, size, foreign, clear() } */
(function (root) {
    'use strict';

    function create(C, opts) {
        if (!C || typeof C.parseLogLine !== 'function') throw new Error('APKContracts with report.ts is required');
        var max = (opts && opts.max) || 5000;
        var levels = (C.LOG_LEVELS || ['trace', 'debug', 'info', 'warn', 'error']).slice();
        var rank = {};
        levels.forEach(function (l, i) { rank[l] = i; });
        var lines = [];
        var bySource = {};
        var foreign = 0;
        var seq = 0;

        /* The held line, or null when the message was not a LogLine. */
        function ingest(topic, payload) {
            var t = C.parseReportTopic(topic);
            if (!t || t.family !== 'log') return null;
            var text = typeof payload === 'string' ? payload : (payload == null ? '' : String(payload));
            var line = C.parseLogLine(text);
            if (!line) { foreign++; return null; }
            var held = { seq: ++seq, topic: topic, line: line };
            lines.push(held);
            bySource[line.source] = (bySource[line.source] || 0) + 1;
            while (lines.length > max) {
                var gone = lines.shift();
                if (--bySource[gone.line.source] <= 0) delete bySource[gone.line.source];
            }
            return held;
        }

        /* Does one held line pass `filter` = { source, level (at least), text }? */
        function passes(h, filter) {
            var l = h.line;
            if (filter.source && l.source !== filter.source) return false;
            if (filter.level && (rank[l.level] || 0) < (rank[filter.level] || 0)) return false;
            if (filter.text) {
                var hay = [l.message, l.code, l.subject, l.detail, l.app, l.source].join(' ').toLowerCase();
                if (hay.indexOf(filter.text.toLowerCase()) < 0) return false;
            }
            return true;
        }

        /* The held lines that pass, oldest first (a log reads down). */
        function list(filter) {
            filter = filter || {};
            return lines.filter(function (h) { return passes(h, filter); });
        }

        function sources() {
            return Object.keys(bySource).sort().map(function (k) { return { source: k, count: bySource[k] }; });
        }

        return {
            ingest: ingest,
            list: list,
            passes: function (h, f) { return passes(h, f || {}); },
            sources: sources,
            levels: levels,
            get size() { return lines.length; },
            get foreign() { return foreign; },
            clear: function () { lines = []; bySource = {}; foreign = 0; }
        };
    }

    root.APKLogModel = { create: create };
    if (typeof module !== 'undefined' && module.exports) module.exports = root.APKLogModel;
})(typeof globalThis !== 'undefined' ? globalThis : this);
