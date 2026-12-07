/* Reusable quiz component.
   Markup: <div class="quiz" data-q='{"q":"...","a":["opt1","opt2","opt3"],"c":1,"why":"..."}'></div>
   Keep answers the same length and vary where the correct one sits. */
document.querySelectorAll('.quiz').forEach(function (el, n) {
  var d = JSON.parse(el.dataset.q);
  el.innerHTML = '';
  var q = document.createElement('p'); q.className = 'q'; q.textContent = (n + 1) + '. ' + d.q; el.appendChild(q);
  var opts = document.createElement('div'); opts.className = 'opts'; el.appendChild(opts);
  var fb = document.createElement('p'); fb.className = 'fb'; fb.setAttribute('aria-live', 'polite'); el.appendChild(fb);
  d.a.forEach(function (opt, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = opt;
    b.onclick = function () {
      opts.querySelectorAll('button').forEach(function (x) { x.classList.remove('right', 'wrong'); });
      window.quizResults = window.quizResults || {};
      if (!(n in window.quizResults)) window.quizResults[n] = { q: d.q, firstTry: i === d.c };
      if (i === d.c) { b.classList.add('right'); fb.innerHTML = '<span class="y">Correct.</span> ' + d.why; }
      else { b.classList.add('wrong'); fb.innerHTML = '<span class="n">Not quite.</span> Try to recall it before you scroll up.'; }
    };
    opts.appendChild(b);
  });
});
