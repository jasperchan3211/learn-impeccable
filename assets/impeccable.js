/* Impeccable course components: command data, command map, group bars, loudness dial, command picker.
   Markup hooks:
   <div data-diagram="cmdmap" [data-detail]></div>   every command by group; picked ones light up
   <div data-diagram="groupbars"></div>              commands per group, bar chart
   <div data-diagram="dial"></div>                    loudness dial for the steer commands
   <ul id="picker" data-items='[...]'></ul>           scenario picker (see lesson 1) */
(function () {
  var GROUPS = [
    { id: 'steer', name: 'Steer', what: 'change how it looks and feels', cmds: [
      ['bolder', 'amplify a safe, bland design'], ['quieter', 'tone down a loud one'], ['distill', 'remove what the page does not need'],
      ['colorize', 'bring colour to a grey UI'], ['typeset', 'fix fonts, hierarchy, sizing'], ['layout', 'fix spacing and rhythm'],
      ['animate', 'add transitions and feedback'], ['delight', 'add personality'], ['overdrive', 'shaders, physics, scroll effects']] },
    { id: 'finish', name: 'Finish', what: 'make it hold up in real use', cmds: [
      ['polish', 'final pass before shipping'], ['harden', 'errors, overflow, edge cases'], ['clarify', 'rewrite unclear copy and errors'],
      ['adapt', 'phones, tablets, screen sizes'], ['optimize', 'loading and rendering speed'], ['onboard', 'first-run flows, empty states']] },
    { id: 'plan', name: 'Plan and set up', what: 'give the agent context', cmds: [
      ['init', 'write PRODUCT.md (who, what, why)'], ['document', 'write DESIGN.md (your current look)'],
      ['shape', 'plan the UX before code'], ['extract', 'pull repeats into the design system']] },
    { id: 'review', name: 'Review', what: 'find problems, change nothing', cmds: [
      ['critique', 'scored UX review, top fixes first'], ['audit', 'P0 to P3 technical report']] },
    { id: 'live', name: 'Iterate live', what: 'try variants in the browser', cmds: [
      ['live', 'pick an element, cycle variants'], ['generate', 'variants of a named element']] }
  ];
  window.IMP = { GROUPS: GROUPS };
  var used = {};

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- command map ---------- */
  function cmdmap(el) {
    var detail = el.hasAttribute('data-detail');
    el.classList.add('cmdmap'); if (detail) el.classList.add('detail');
    el.setAttribute('role', 'figure');
    el.setAttribute('aria-label', 'All Impeccable commands, grouped by job');
    el.innerHTML = '';
    GROUPS.forEach(function (g) {
      var box = h('div', 'cm-group cm-' + g.id);
      var head = h('div', 'cm-head', '<b>' + g.name + '</b><span class="cm-n">' + g.cmds.length + '</span>');
      box.appendChild(head);
      box.appendChild(h('p', 'cm-what', g.what));
      var list = h('ul', 'cm-list');
      g.cmds.forEach(function (c) {
        var li = h('li', 'cm-cmd', '<code>' + c[0] + '</code>' + (detail ? '<span>' + c[1] + '</span>' : ''));
        li.dataset.cmd = c[0]; if (!detail) li.title = c[1];
        list.appendChild(li);
      });
      box.appendChild(list); el.appendChild(box);
    });
    if (!detail) el.appendChild(h('p', 'cm-legend', '<span class="sw"></span>Lights up when you pick it below'));
  }
  function lightUp() {
    document.querySelectorAll('.cm-cmd').forEach(function (li) { li.classList.toggle('on', !!used[li.dataset.cmd]); });
  }

  /* ---------- group bars ---------- */
  function groupbars(el) {
    var max = 9;
    el.classList.add('gbars'); el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Commands per group: Steer 9, Finish 6, Plan and set up 4, Review 2, Iterate live 2. 23 in use plus craft, a retired alias, makes 24.');
    el.innerHTML = '';
    GROUPS.forEach(function (g) {
      var row = h('div', 'gb-row');
      row.appendChild(h('div', 'gb-label', '<b>' + g.name + '</b><span>' + g.what + '</span>'));
      var track = h('div', 'gb-track');
      var bar = h('div', 'gb-bar' + (g.id === 'review' ? ' hot' : ''));
      bar.style.width = (g.cmds.length / max * 100) + '%';
      bar.appendChild(h('span', 'gb-val', String(g.cmds.length)));
      track.appendChild(bar); row.appendChild(track); el.appendChild(row);
    });
    el.appendChild(h('p', 'gb-foot', '23 commands + <code>craft</code> (retired alias) = 24'));
  }

  /* ---------- loudness dial ---------- */
  function dial(el) {
    var stops = [
      ['distill', 'strip it back'], ['quieter', 'calm it down'], ['layout · typeset · colorize', 'fix, same volume'],
      ['bolder', 'turn it up'], ['overdrive', 'go all out']];
    el.classList.add('dial'); el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Loudness dial for the steer commands, from distill and quieter on the calm side, through layout, typeset and colorize, to bolder and overdrive on the loud side.');
    var track = h('div', 'dial-track');
    stops.forEach(function (s, i) {
      var st = h('div', 'dial-stop' + (i === 2 ? ' mid' : ''), '<i></i><code>' + s[0] + '</code><span>' + s[1] + '</span>');
      track.appendChild(st);
    });
    el.innerHTML = '';
    el.appendChild(h('div', 'dial-ends', '<span>Calmer</span><span>Louder</span>'));
    el.appendChild(track);
  }

  /* ---------- scenario picker ---------- */
  function picker(ul) {
    var items = JSON.parse(ul.dataset.items);
    var key = 'imp-l1-picker';
    var saved = {}; try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
    items.forEach(function (it, n) {
      var li = h('li', 'pk-item');
      li.appendChild(h('p', 'pk-q', '<small>' + it.app + '</small>' + it.q));
      var seg = h('div', 'seg pk-seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Pick a command');
      var fb = h('p', 'pk-fb'); fb.setAttribute('aria-live', 'polite');
      it.opts.forEach(function (o) {
        var b = h('button', null, o); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        b.onclick = function () { choose(n, o, true); };
        seg.appendChild(b);
      });
      li.appendChild(seg); li.appendChild(fb); ul.appendChild(li);
      it._seg = seg; it._fb = fb;
    });
    function choose(n, o, user) {
      var it = items[n];
      if (user && !saved[n]) saved[n] = { first: o };
      if (saved[n]) saved[n].last = o;
      it._seg.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.textContent === o ? 'true' : 'false');
        b.classList.toggle('right', b.textContent === o && o === it.a);
        b.classList.toggle('wrong', b.textContent === o && o !== it.a);
      });
      if (o === it.a) {
        it._fb.innerHTML = '<span class="y">Yes.</span> ' + it.why + '<code class="pk-line">/impeccable ' + it.a + ' ' + it.target + '</code>';
        used[it.a] = true;
      } else {
        it._fb.innerHTML = '<span class="n">Not this one.</span> <code>' + o + '</code> would ' + verb(o) + '. Try again.';
      }
      lightUp(); status();
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    }
    function verb(c) {
      for (var i = 0; i < GROUPS.length; i++) for (var j = 0; j < GROUPS[i].cmds.length; j++) if (GROUPS[i].cmds[j][0] === c) return GROUPS[i].cmds[j][1];
      return 'do something else';
    }
    function status() {
      var done = items.filter(function (it, n) { return saved[n] && saved[n].last === it.a; }).length;
      var s = document.getElementById('pk-status'); if (s) s.textContent = done + ' of ' + items.length + ' matched';
    }
    Object.keys(saved).forEach(function (n) { if (saved[n].last) choose(+n, saved[n].last, false); });
    status();
    window.IMP.pickerText = function () {
      var lines = ['Impeccable lesson 1, command picker:'];
      items.forEach(function (it, n) {
        var s = saved[n];
        lines.push((n + 1) + '. ' + it.app + ': ' + (s ? 'first pick ' + s.first + (s.first === it.a ? ' (right)' : ' (wrong, answer ' + it.a + ')') : 'skipped'));
      });
      return lines.join('\n');
    };
  }

  function copyAnswers(btn, msgEl) {
    var parts = [];
    if (window.IMP.pickerText) parts.push(window.IMP.pickerText());
    var qr = window.quizResults || {}; var qs = Object.keys(qr);
    var right = qs.filter(function (k) { return qr[k].firstTry; }).length;
    parts.push('Quiz: ' + right + ' of ' + document.querySelectorAll('.quiz').length + ' right first try' +
      (qs.length ? '' : ' (not started)') +
      qs.filter(function (k) { return !qr[k].firstTry; }).map(function (k) { return '\n  missed: ' + qr[k].q; }).join(''));
    var notes = document.getElementById('task-notes');
    if (notes && notes.value.trim()) parts.push('My notes:\n' + notes.value.trim());
    var text = parts.join('\n\n');
    function ok() { if (msgEl) msgEl.textContent = 'Copied. Paste it to me in Telegram.'; }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, function () { window.prompt('Copy this:', text); });
    else window.prompt('Copy this:', text);
  }
  window.IMP.copyAnswers = copyAnswers;

  document.querySelectorAll('[data-diagram=cmdmap]').forEach(cmdmap);
  document.querySelectorAll('[data-diagram=groupbars]').forEach(groupbars);
  document.querySelectorAll('[data-diagram=dial]').forEach(dial);
  var p = document.getElementById('picker'); if (p) picker(p);
  document.querySelectorAll('[data-copy-answers]').forEach(function (b) {
    b.addEventListener('click', function () { copyAnswers(b, document.getElementById(b.dataset.copyAnswers)); });
  });
})();
