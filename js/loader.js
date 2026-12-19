/* Preloader boot sequence — ported from the newer single-file snapshot. */
(function () {
  "use strict";
  var el = document.getElementById("loader");
  if (!el) return;
  var P = window.PROFILE || {};
  var dock = document.getElementById("ldD");
  var slotEls = el.querySelectorAll(".ld-s");
  var lastI = -1;
  var pctEl = document.getElementById("ldP");
  var stEl = document.getElementById("ldS");
  var tasks = 0,
    done = 0;

  function task(p) {
    tasks++;
    var d = false;
    function fin() {
      if (!d) {
        d = true;
        done++;
      }
    }
    try {
      Promise.resolve(p).then(fin, fin);
    } catch (e) {
      fin();
    }
    setTimeout(fin, 7000);
  }

  var fonts = [
    '800 1em "Bricolage Grotesque"',
    '600 1em "Bricolage Grotesque"',
    '400 1em "DM Sans"',
    '700 1em "DM Sans"',
    '500 1em "JetBrains Mono"',
  ];
  var hasFonts = !!(document.fonts && document.fonts.load);
  fonts.forEach(function (f, i) {
    var pr = hasFonts ? document.fonts.load(f) : null;
    task(pr);
    if (i === 0) {
      var ready = function () {
        el.classList.add("ld-ready");
      };
      if (pr) pr.then(ready, ready);
      else ready();
      setTimeout(ready, 900);
    }
  });

  var src = P.photo && String(P.photo).trim();
  if (src) {
    task(
      new Promise(function (r) {
        var im = new Image();
        im.onload = im.onerror = function () {
          r();
        };
        im.src = src;
      }),
    );
  }
  task(
    new Promise(function (r) {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", function () { r(); });
    }),
  );
  task(
    new Promise(function (r) {
      var iv = setInterval(function () {
        var rt = document.getElementById("root");
        if (rt && rt.children.length) {
          clearInterval(iv);
          r();
        }
      }, 30);
    }),
  );

  var t0 = performance.now(),
    shown = 0,
    MIN = 1400,
    over = false;
  function render(v) {
    var idx = Math.min(5, Math.floor(v / 16.6667));
    el.style.setProperty("--n", v);
    if (idx !== lastI) {
      lastI = idx;
      el.style.setProperty("--i", idx);
      for (var k = 0; k < slotEls.length; k++)
        slotEls[k].classList.toggle("on", k === idx);
    }
    pctEl.textContent = Math.round(v) + "%";
    stEl.textContent =
      v >= 99.5
        ? "Ready"
        : v < 30
          ? "Setting up"
          : v < 80
            ? "Loading fonts and photo"
            : "Almost there";
  }
  function finish() {
    over = true;
    render(100);
    dock.classList.add("press");
    setTimeout(function () {
      el.classList.add("out");
      el.setAttribute("aria-busy", "false");
      document.documentElement.classList.add("is-loaded");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 1100);
    }, 300);
  }
  function frame(now) {
    var target = tasks ? (done / tasks) * 100 : 100;
    var cap = Math.min(100, ((now - t0) / MIN) * 100);
    var goal = Math.min(target, cap);
    shown += (goal - shown) * 0.14;
    if (goal - shown < 0.25) shown = goal;
    render(shown);
    if (shown >= 99.9 && target >= 100) {
      finish();
      return;
    }
    requestAnimationFrame(frame);
  }
  render(0);
  requestAnimationFrame(frame);
})();
