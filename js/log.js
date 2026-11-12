// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* log.js — the Log softapp's page: subscribe once to APK.audio/System/Log/#
   through the bench bus (APKSoftapp.bus → APKBus), hold what arrives in
   APKLogModel, draw one row per LogLine. A line with a catalogue code opens
   the catalogue's words on a click (APKContracts.problem).

   HAZE UNTIL PROVEN (owner 2026-11-09). With no bus the tail is not "nothing
   was said": it is hazed and says why. A log line is a live event — the tail
   starts when this page subscribed, and the status says so. */
(function () {
    'use strict';

    var C = window.APKContracts;
    var S = window.APKSoftapp;
    var $ = function (id) { return document.getElementById(id); };
    var tailEl = $('tail'), statusEl = $('status'), sourceEl = $('source'), levelEl = $('level'),
        matchEl = $('match'), followEl = $('follow'), pauseEl = $('pause'), wipeEl = $('wipe');
    var SHOWN_MAX = 2000;
    var link = null, model = null, paused = false, since = null, drawnSources = '';

    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function clock(iso) {
        var d = new Date(iso);
        var p = function (n, w) { return String(n).padStart(w || 2, '0'); };
        return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + '.' + p(d.getMilliseconds(), 3);
    }

    function filter() { return { source: sourceEl.value, level: levelEl.value, text: matchEl.value.trim() }; }

    function row(h) {
        var l = h.line;
        var el = document.createElement('div');
        el.className = 'line ' + l.level;
        el.title = l.ts + (l.app ? ' · ' + l.app : '');
        el.innerHTML = '<span class="ts">' + esc(clock(l.ts)) + '</span>'
            + '<span class="lvl">' + esc(l.level) + '</span>'
            + '<span class="src">' + esc(l.source) + (l.app ? '/' + esc(l.app) : '') + '</span>'
            + '<span class="msg">' + esc(l.message)
            + (l.subject ? ' <span class="subj">— ' + esc(l.subject) + '</span>' : '')
            + (l.code ? '<code data-code="' + esc(l.code) + '" title="What it means and the way back">' + esc(l.code) + '</code>' : '')
            + '</span>'
            + (l.detail ? '<span class="more">' + esc(l.detail) + '</span>' : '');
        return el;
    }

    function status() {
        var up = !!(link && link.connected);
        document.body.classList.toggle('apk-hazed', !up);
        if (!up) { statusEl.textContent = 'NO BUS — not proven'; return; }
        var shown = tailEl.querySelectorAll('.line').length;
        statusEl.textContent = shown + ' shown · ' + model.size + ' held since ' + (since ? clock(since) : '—')
            + (model.foreign ? ' · ' + model.foreign + ' not LogLines (a sender still on its own words)' : '')
            + (paused ? ' · PAUSED' : '');
    }

    function syncSources() {
        var list = model.sources();
        var sig = list.map(function (s) { return s.source + ':' + s.count; }).join(',');
        if (sig === drawnSources) return;
        drawnSources = sig;
        var seen = sourceEl.value;
        sourceEl.innerHTML = '<option value="">Every source</option>' + list.map(function (s) {
            return '<option value="' + esc(s.source) + '"' + (s.source === seen ? ' selected' : '') + '>' + esc(s.source) + ' (' + s.count + ')</option>';
        }).join('');
        if (seen && !list.some(function (s) { return s.source === seen; })) {
            sourceEl.insertAdjacentHTML('beforeend', '<option value="' + esc(seen) + '" selected>' + esc(seen) + ' (0)</option>');
        }
    }

    function redraw() {
        if (!model) return;
        syncSources();
        var rows = model.list(filter()).slice(-SHOWN_MAX);
        tailEl.textContent = '';
        if (!rows.length) {
            tailEl.innerHTML = '<div class="empty">' + (link && link.connected
                ? (model.size ? 'No held line passes the filter.' : 'Nothing has been said since this page opened.')
                : 'Waiting for the bus…') + '</div>';
        } else {
            var frag = document.createDocumentFragment();
            rows.forEach(function (h) { frag.appendChild(row(h)); });
            tailEl.appendChild(frag);
            if (followEl.checked) tailEl.scrollTop = tailEl.scrollHeight;
        }
        status();
    }

    function append(h) {
        syncSources();
        if (paused) { status(); return; }
        if (!model.passes(h, filter())) { status(); return; }
        var empty = tailEl.querySelector('.empty');
        if (empty) empty.remove();
        tailEl.appendChild(row(h));
        var lines = tailEl.querySelectorAll('.line');
        for (var i = 0; i < lines.length - SHOWN_MAX; i++) lines[i].remove();
        if (followEl.checked) tailEl.scrollTop = tailEl.scrollHeight;
        status();
    }

    tailEl.addEventListener('click', function (ev) {
        var c = ev.target.closest && ev.target.closest('code[data-code]');
        if (!c) return;
        var line = c.closest('.line');
        var open = line.nextElementSibling;
        if (open && open.classList.contains('explain')) { open.remove(); return; }
        var p = C.problem(c.getAttribute('data-code'));
        var box = document.createElement('div');
        box.className = 'explain';
        box.innerHTML = '<strong>' + esc(p.title) + '</strong> <code>' + esc(p.code) + '</code>'
            + (p.cause ? '<div>' + esc(p.cause) + '</div>' : '')
            + ((p.fix || []).length ? '<ol>' + p.fix.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ol>' : '');
        line.after(box);
    });
    [sourceEl, levelEl, matchEl].forEach(function (el) { el.addEventListener('input', redraw); });
    pauseEl.addEventListener('click', function () {
        paused = !paused;
        pauseEl.textContent = paused ? 'Resume' : 'Pause';
        pauseEl.classList.toggle('on', paused);
        if (!paused) redraw(); else status();
    });
    wipeEl.addEventListener('click', function () { model.clear(); since = new Date().toISOString(); drawnSources = ''; redraw(); });

    function start() {
        if (!C || typeof C.logWildcard !== 'function') {
            if (S) S.showProblem('sdk_missing', { into: tailEl, detail: 'apk-contracts.global.js has no report.ts (re-vendor it)' });
            return;
        }
        model = window.APKLogModel.create(C, { max: 10000 });
        levelEl.innerHTML = model.levels.map(function (l) {
            return '<option value="' + l + '"' + (l === 'info' ? ' selected' : '') + '>' + l + (l === 'error' ? '' : ' and worse') + '</option>';
        }).join('');
        redraw();
        if (!S || typeof S.bus !== 'function') return;
        S.bus({ clientId: 'log-' + Math.random().toString(16).slice(2) }).then(function (l) {
            if (!l) {
                S.showProblem(window.APKBus ? 'broker_unreachable' : 'bus_missing', { into: tailEl, onRetry: function () { location.reload(); } });
                document.body.classList.add('apk-hazed');
                statusEl.textContent = 'NO BUS — not proven';
                return;
            }
            link = l;
            since = new Date().toISOString();
            link.on('connect', redraw).on('close', redraw);   // the empty text says whether the bus is up, not only the status line
            link.subscribe(C.logWildcard(), function (topic, text) {
                var h = model.ingest(topic, text);
                if (h) append(h); else status();
            });
            redraw();
        });
    }

    if (S && typeof S.describe === 'function') {
        S.describe({
            name: 'Log',
            does: 'The tail of every line anything on the bench says, live, by source and level; a line with a catalogue code opens what it means and the way back.',
            inputs: [{ name: 'Log lines', from: 'every app, plugin, worker and the shell (contracts report.ts logLine)', kind: 'bus', topic: 'APK.audio/System/Log/#' }],
            outputs: [],
            controls: [{ name: 'Source', how: 'show one sender' }, { name: 'Level', how: 'this level and worse' }, { name: 'Find', how: 'match message, code, subject, detail' },
                { name: 'Follow', how: 'keep the newest line in view' }, { name: 'Pause', how: 'stop drawing; lines are still held' }, { name: 'Clear view', how: 'forget what this page holds' }],
            problems: ['bus_missing', 'broker_unreachable', 'sdk_missing']
        });
    }
    start();
})();
