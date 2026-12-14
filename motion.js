/* Nova Webs — motion layer (d3motion-pro spring physics, vanilla, no deps)
   Springs: follow 900/50 · settle 280/22 · soft 260/24 · pop 520/16
   Everything degrades to a still page under prefers-reduced-motion. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  var PRESETS = {
    follow: { stiffness: 900, damping: 50 },
    settle: { stiffness: 280, damping: 22 },
    soft: { stiffness: 260, damping: 24 },
    pop: { stiffness: 520, damping: 16 }
  };

  function spring(initial, presetName) {
    var cfg = PRESETS[presetName] || PRESETS.settle;
    var x = initial, v = 0, target = initial;
    return {
      get value() { return x; },
      get target() { return target; },
      to: function (next) { target = next; },
      snap: function (next) { x = next; target = next; v = 0; },
      settled: function () { return Math.abs(x - target) < 0.002 && Math.abs(v) < 0.002; },
      step: function (dt) {
        var steps = Math.max(1, Math.ceil(dt / (1 / 120)));
        var h = dt / steps;
        for (var i = 0; i < steps; i++) {
          var force = -cfg.stiffness * (x - target) - cfg.damping * v;
          v += force * h;
          x += v * h;
        }
        return x;
      }
    };
  }

  var raf = null;
  var last = 0;
  var tickers = [];
  function addTicker(fn) { tickers.push(fn); start(); }
  function start() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function loop(now) {
    var dt = Math.min(0.064, (now - last) / 1000) || 0.016;
    last = now;
    var busy = false;
    for (var i = 0; i < tickers.length; i++) {
      if (tickers[i](dt)) busy = true;
    }
    raf = busy ? requestAnimationFrame(loop) : null;
  }
  function wake() { if (!raf) start(); }

  /* 1 — scroll progress rail ---------------------------------------------- */
  (function scrollRail() {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var s = spring(0, 'follow');
    addTicker(function (dt) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      s.to(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      s.step(dt);
      bar.style.transform = 'scaleX(' + s.value.toFixed(4) + ')';
      return !s.settled();
    });
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake, { passive: true });
  })();

  /* 2 — pointer aura -------------------------------------------------------- */
  (function aura() {
    var el = document.createElement('div');
    el.className = 'pointer-aura';
    document.body.appendChild(el);
    var sx = spring(window.innerWidth / 2, 'follow');
    var sy = spring(window.innerHeight / 2, 'follow');
    var armed = false;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!armed) { sx.snap(e.clientX); sy.snap(e.clientY); el.classList.add('is-live'); armed = true; }
      sx.to(e.clientX - 18);
      sy.to(e.clientY - 18);
      wake();
      addTicker(function (dt) {
        sx.step(dt); sy.step(dt);
        el.style.transform = 'translate3d(' + sx.value.toFixed(2) + 'px,' + sy.value.toFixed(2) + 'px,0)';
        return !(sx.settled() && sy.settled());
      });
    }, { passive: true });
  })();

  /* 3 — magnetic buttons --------------------------------------------------- */
  function magnetise(el, strength) {
    var inner = el.querySelector('.magnetic-label');
    var mx = spring(0, 'settle'), my = spring(0, 'settle');
    var ix = spring(0, 'settle'), iy = spring(0, 'settle');
    var live = false;
    function pump(dt) {
      mx.step(dt); my.step(dt); ix.step(dt); iy.step(dt);
      el.style.transform = 'translate3d(' + mx.value.toFixed(2) + 'px,' + my.value.toFixed(2) + 'px,0)';
      if (inner) inner.style.transform = 'translate3d(' + ix.value.toFixed(2) + 'px,' + iy.value.toFixed(2) + 'px,0)';
      return !(mx.settled() && my.settled() && ix.settled() && iy.settled());
    }
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = el.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      mx.to(dx * strength); my.to(dy * strength);
      ix.to(dx * strength * 0.4); iy.to(dy * strength * 0.4);
      if (!live) { live = true; addTicker(pump); } else { wake(); }
    }, { passive: true });
    function release() {
      mx.to(0); my.to(0); ix.to(0); iy.to(0);
      if (!live) { live = true; addTicker(pump); } else { wake(); }
    }
    el.addEventListener('pointerleave', release);
    el.addEventListener('blur', release);
  }
  document.querySelectorAll('.nav-button, .button-primary, .button-ghost, .whatsapp-cta').forEach(function (el) {
    el.classList.add('magnetic');
    if (!el.querySelector('.magnetic-label') && !el.classList.contains('whatsapp-cta')) {
      var wrap = document.createElement('span');
      wrap.className = 'magnetic-label';
      while (el.firstChild) wrap.appendChild(el.firstChild);
      el.appendChild(wrap);
    }
    magnetise(el, 0.22);
  });

  /* 4 — hero parallax ------------------------------------------------------- */
  (function heroParallax() {
    var visual = document.querySelector('.hero-visual');
    if (!visual) return;
    var targets = visual.querySelectorAll('.device, .float-label');
    var px = spring(0, 'settle'), py = spring(0, 'settle');
    var running = false;
    function pump(dt) {
      px.step(dt); py.step(dt);
      var x = px.value.toFixed(2) + 'px', y = py.value.toFixed(2) + 'px';
      targets.forEach(function (t) { t.style.setProperty('--px', x); t.style.setProperty('--py', y); });
      return !(px.settled() && py.settled());
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      px.to(((e.clientX - cx) / cx) * 14);
      py.to(((e.clientY - cy) / cy) * 12);
      if (!running) { running = true; addTicker(pump); } else { wake(); }
    }, { passive: true });
  })();

  /* 5 — project card tilt --------------------------------------------------- */
  (function tilt() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.project-image').forEach(function (card) {
      var rx = spring(0, 'soft'), ry = spring(0, 'soft');
      var running = false;
      function pump(dt) {
        rx.step(dt); ry.step(dt);
        card.style.setProperty('--rx', rx.value.toFixed(3) + 'deg');
        card.style.setProperty('--ry', ry.value.toFixed(3) + 'deg');
        return !(rx.settled() && ry.settled());
      }
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        ry.to(nx * 7);
        rx.to(-ny * 5);
        if (!running) { running = true; addTicker(pump); } else { wake(); }
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        rx.to(0); ry.to(0);
        if (!running) { running = true; addTicker(pump); } else { wake(); }
      });
    });
  })();

  /* 6 — reduced-motion switch mid-session ----------------------------------- */
  reduced.addEventListener('change', function () { if (reduced.matches) location.reload(); });
})();
