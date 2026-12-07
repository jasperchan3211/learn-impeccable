/* Before / after components for the cheat sheet.
   Images: ../media/<cmd>.webp (after) and ../media/before.webp, real screenshots of the
   sample "Invite your team" card on impeccable.style. Videos: ../media/<cmd>.mp4 (slider sweep).
   <div data-ba="viewer"></div>   pick a command, drag to compare before and after
   <div data-ba="gallery"></div>  every command as a card: problem, after shot, line to type */
(function () {
  var M = (document.currentScript && document.currentScript.dataset.media) || '../media/';
  var VIDEO = { bolder: 1, clarify: 1, distill: 1, adapt: 1, colorize: 1, typeset: 1, quieter: 1, layout: 1 };
  var JOBS = [
    { name: 'Change the look', note: 'These edit your page.', cmds: [
      ['typeset', 'Text is hard to read', 'Clearer headings, better text sizes, comfortable line length.', 'the product page'],
      ['layout', 'Things feel squashed or messy', 'Fixes spacing and lines everything up.', 'the orders table'],
      ['colorize', 'Everything is grey, or the default purple', 'Adds colour only where it helps.', 'the overdue bills list'],
      ['bolder', 'Looks plain, like every AI site', 'A stronger, more confident look.', 'the cooling blanket hero'],
      ['quieter', 'Too loud, too many colours', 'Calms it down, keeps the meaning.', 'the sale banner'],
      ['distill', 'Too busy, too much going on', 'Removes clutter so people see the main job.', 'the checkout page'],
      ['animate', 'Clicks feel dead', 'Small motion that shows something happened.', 'the add-to-cart button'],
      ['delight', 'Feels cold, no personality', 'Small friendly touches in the right places.', 'the thank-you page'],
      ['overdrive', 'You want a wow page', 'Fancy effects. Only for showcase pages.', 'the launch page']] },
    { name: 'Make it work for real people', note: 'These edit your page.', cmds: [
      ['clarify', 'Words or errors are confusing', 'Rewrites labels and messages in plain words.', 'the PO form errors'],
      ['adapt', 'It breaks on a phone', 'Works on every screen size.', 'the stock page on phones'],
      ['harden', 'Real data breaks it', 'Handles long names, errors, empty lists, other languages.', 'the supplier list'],
      ['onboard', 'New users see an empty screen', 'First-time screens that tell people what to do.', 'the empty PO list'],
      ['optimize', 'The page is slow', 'Finds and fixes what makes it slow.', 'the dashboard'],
      ['polish', 'Almost done', 'Final tidy: alignment, spacing, small details.', 'the orders page']] },
    { name: 'Check, without changing anything', note: 'These only report.', cmds: [
      ['critique', 'Something feels off but you are not sure what', 'Lists the problems, most important first.', 'the ads dashboard'],
      ['audit', 'Before you launch', 'Checks phone layout, contrast, speed. P0 = fix now.', 'the finance app']] },
    { name: 'Set up and plan', note: 'Do these once per project.', cmds: [
      ['init', 'Start of every project', 'Tells the AI who your users are. Saves PRODUCT.md.', ''],
      ['document', 'You already like the current look', 'Saves your style (colours, fonts) in DESIGN.md.', ''],
      ['extract', 'Same pieces built many times', 'Saves repeated parts into your style kit.', ''],
      ['shape', 'Before building something new', 'Asks you questions, then writes a plan you approve.', 'a new returns page'],
      ['live', 'You cannot decide', 'Click a part in the browser, see 3 versions, keep one.', ''],
      ['generate', 'You want options to choose from', 'Makes versions of one part to compare.', '3 bold versions of the buy button']] }
  ];
  var ALL = [];
  JOBS.forEach(function (j) { j.cmds.forEach(function (c) { ALL.push({ cmd: c[0], problem: c[1], does: c[2], target: c[3], job: j.name }); }); });
  function find(cmd) { for (var i = 0; i < ALL.length; i++) if (ALL[i].cmd === cmd) return ALL[i]; }
  function line(c) {
    if (c.cmd === 'generate') return '/impeccable generate ' + c.target;
    return '/impeccable ' + c.cmd + (c.target ? ' ' + c.target : '');
  }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- viewer: drag to compare ---------- */
  function viewer(el) {
    var start = el.dataset.start || 'bolder';
    el.classList.add('ba');
    var chips = h('div', 'ba-chips'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Pick a command to see before and after');
    var stage = h('div', 'ba-stage');
    var before = h('img', 'ba-img'); before.alt = 'Before: the plain sample card'; before.src = M + 'before.webp'; before.loading = 'lazy';
    var afterWrap = h('div', 'ba-after');
    var after = h('img', 'ba-img'); after.loading = 'lazy';
    afterWrap.appendChild(after);
    var handle = h('div', 'ba-handle', '<span></span>');
    var tagB = h('span', 'ba-tag b', 'Before'), tagA = h('span', 'ba-tag a', 'After');
    stage.appendChild(before); stage.appendChild(afterWrap); stage.appendChild(handle); stage.appendChild(tagB); stage.appendChild(tagA);
    var range = h('input', 'ba-range'); range.type = 'range'; range.min = 0; range.max = 100; range.value = 50;
    range.setAttribute('aria-label', 'Drag to compare before and after');
    var info = h('div', 'ba-info');
    var vidBtn = h('button', 'btn ghost ba-vid', 'Watch it change'); vidBtn.type = 'button';
    var video = h('video', 'ba-video'); video.muted = true; video.playsInline = true; video.loop = true; video.setAttribute('playsinline', ''); video.hidden = true;
    el.innerHTML = '';
    el.appendChild(chips);
    var frame = h('div', 'ba-frame'); frame.appendChild(stage); frame.appendChild(video); el.appendChild(frame);
    el.appendChild(range); el.appendChild(info);
    function set(v) { afterWrap.style.clipPath = 'inset(0 0 0 ' + v + '%)'; handle.style.left = v + '%'; }
    range.oninput = function () { set(range.value); };
    stage.addEventListener('pointerdown', function (e) {
      var r = stage.getBoundingClientRect();
      function move(ev) { var v = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)); range.value = v; set(v); }
      move(e); stage.setPointerCapture(e.pointerId);
      stage.onpointermove = move; stage.onpointerup = function () { stage.onpointermove = null; };
    });
    var current;
    function show(cmd) {
      current = cmd; var c = find(cmd);
      chips.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cmd === cmd ? 'true' : 'false'); });
      after.src = M + cmd + '.webp'; after.alt = 'After /impeccable ' + cmd;
      video.pause(); video.hidden = true; stage.hidden = false; range.hidden = false;
      info.innerHTML = '<p class="ba-problem"><span>Use when</span>' + c.problem + '</p>' +
        '<p class="ba-does"><span>It does</span>' + c.does + '</p>' +
        '<code class="ba-line">' + line(c) + '</code>';
      if (VIDEO[cmd]) { info.appendChild(vidBtn); vidBtn.textContent = 'Watch it change'; }
      range.value = 50; set(50);
    }
    vidBtn.onclick = function () {
      if (video.hidden) {
        video.innerHTML = '<source src="' + M + current + '.webm" type="video/webm"><source src="' + M + current + '.mp4" type="video/mp4">';
        video.load(); video.hidden = false; stage.hidden = true; range.hidden = true; video.play();
        vidBtn.textContent = 'Back to drag compare';
      } else show(current);
    };
    ALL.forEach(function (c) {
      var b = h('button', null, c.cmd); b.type = 'button'; b.dataset.cmd = c.cmd;
      if (VIDEO[c.cmd]) b.classList.add('has-vid');
      b.onclick = function () { show(c.cmd); };
      chips.appendChild(b);
    });
    window.addEventListener('hashchange', function () { var k = location.hash.slice(1); if (find(k)) { show(k); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    var k = location.hash.slice(1); show(find(k) ? k : start);
  }

  /* ---------- gallery ---------- */
  function gallery(el) {
    el.classList.add('bag');
    el.innerHTML = '';
    JOBS.forEach(function (j) {
      var sec = h('div', 'bag-job');
      sec.appendChild(h('h3', null, j.name + ' <small>' + j.note + '</small>'));
      var grid = h('div', 'bag-grid');
      j.cmds.forEach(function (row) {
        var c = find(row[0]);
        var a = h('a', 'bag-card'); a.href = '#' + c.cmd;
        a.innerHTML = '<img src="' + M + c.cmd + '.webp" alt="After /impeccable ' + c.cmd + ' on the sample card" loading="lazy">' +
          '<div class="bag-txt"><b><code>' + c.cmd + '</code></b><span>' + c.problem + '</span></div>';
        grid.appendChild(a);
      });
      sec.appendChild(grid); el.appendChild(sec);
    });
  }

  document.querySelectorAll('[data-ba=viewer]').forEach(viewer);
  document.querySelectorAll('[data-ba=gallery]').forEach(gallery);
})();
