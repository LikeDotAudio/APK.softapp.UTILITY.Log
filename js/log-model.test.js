// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The Log model holds the tail of what was said, read by the SDK.
   Run: node --test js/log-model.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

new Function(fs.readFileSync(path.join(__dirname, '../vendor/apk-contracts/apk-contracts.global.js'), 'utf8')
    + '\nglobalThis.APKContracts = APKContracts;')();
const C = globalThis.APKContracts;
const M = require('./log-model.js');
const NOW = Date.UTC(2026, 10, 11, 14, 0, 0);

test('a LogLine is held in order and filtered by source, level and text', () => {
    const m = M.create(C);
    const a = C.logLine('os-shell', 'info', 'Jobs opened', { app: 'jobs', now: NOW });
    const b = C.logLine('visa', 'error', 'No reply from 34401A', { code: 'timeout', subject: 'HP 34401A', now: NOW + 1 });
    const c = C.logLine('visa', 'debug', 'polling', { now: NOW + 2 });
    [a, b, c].forEach(x => assert.ok(m.ingest(x.topic, x.payload)));
    assert.deepEqual(m.list().map(h => h.line.message), ['Jobs opened', 'No reply from 34401A', 'polling']);
    assert.equal(m.list({ source: 'visa' }).length, 2);
    assert.deepEqual(m.list({ level: 'warn' }).map(h => h.line.code), ['timeout']);
    assert.equal(m.list({ text: '34401' }).length, 1);
    assert.deepEqual(m.sources(), [{ source: 'os-shell', count: 1 }, { source: 'visa', count: 2 }]);
});

test('the tail is capped; the source counts follow what is held', () => {
    const m = M.create(C, { max: 2 });
    m.ingest(...msg(C.logLine('a', 'info', 'one')));
    m.ingest(...msg(C.logLine('b', 'info', 'two')));
    m.ingest(...msg(C.logLine('b', 'info', 'three')));
    assert.equal(m.size, 2);
    assert.deepEqual(m.sources(), [{ source: 'b', count: 2 }]);
});

test('what is not a LogLine is counted as foreign, never drawn or thrown on', () => {
    const m = M.create(C);
    assert.equal(m.ingest('APK.audio/System/Log/scan/info', 'plain words'), null);
    assert.equal(m.ingest('APK.audio/System/Problems/visa/x', '{}'), null);
    assert.equal(m.size, 0);
    assert.equal(m.foreign, 1);
});

function msg(x) { return [x.topic, x.payload]; }
