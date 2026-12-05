/* NEXORA v5 · effects.js
   Efectos visuales ligeros. Principios: solo canvas 2D y CSS, sin bibliotecas; todo se pausa
   cuando no está en pantalla; se respeta prefers-reduced-motion; la densidad se adapta al dispositivo. */
(function (g) {
  'use strict';
  var NX = g.NX = g.NX || {};
  var doc = document;

  var mqReduce = g.matchMedia ? g.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var mqFine = g.matchMedia ? g.matchMedia('(hover: hover) and (pointer: fine)') : { matches: true };
  NX.reduced = function () { return !!mqReduce.matches; };
  NX.finePointer = function () { return !!mqFine.matches; };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  NX.util = { clamp: clamp, rand: rand };

  /* ------------------------------------------------------------------
     Constelación: partículas conectadas por líneas, con reacción al cursor
     ------------------------------------------------------------------ */
  function Constellation(canvas, opts) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.o = {
      density: 0.00012, max: 85, min: 16, link: 135, speed: 0.2, pointer: true, pointerRadius: 150,
      palette: ['#B5B2CD', '#A58BE0', '#C9B8F2', '#82BFAA'], lineRGB: '165,139,224', mintRatio: 0.16,
      host: canvas.parentElement, onFrame: null
    };
    for (var k in opts) if (Object.prototype.hasOwnProperty.call(opts, k)) this.o[k] = opts[k];
    this.p = []; this.rings = []; this.w = 0; this.h = 0; this.dpr = 1;
    this.mouse = { x: 0, y: 0, on: false };
    this.visible = false; this.raf = 0; this.last = 0; this.t = 0;
    this._loop = this._loop.bind(this);
    this._init();
  }

  Constellation.prototype._init = function () {
    var self = this, host = this.o.host || this.canvas;

    this._resize = function () {
      var r = self.canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      self.dpr = Math.min(g.devicePixelRatio || 1, 2);
      self.w = r.width; self.h = r.height;
      self.canvas.width = Math.round(r.width * self.dpr);
      self.canvas.height = Math.round(r.height * self.dpr);
      self.ctx.setTransform(self.dpr, 0, 0, self.dpr, 0, 0);
      self._populate();
      if (NX.reduced() || !self.raf) self._drawStatic();
    };
    if (g.ResizeObserver) { this.ro = new ResizeObserver(this._resize); this.ro.observe(this.canvas); }
    else g.addEventListener('resize', this._resize);

    if (this.o.pointer) {
      this._move = function (e) {
        if (e.pointerType === 'touch' || NX.reduced()) return;
        var r = self.canvas.getBoundingClientRect();
        self.mouse.x = e.clientX - r.left; self.mouse.y = e.clientY - r.top; self.mouse.on = true;
      };
      this._leave = function () { self.mouse.on = false; };
      this._down = function (e) {
        if (NX.reduced()) return;
        if (e.target.closest && e.target.closest('a,button,input,textarea,select,summary,label')) return;
        var r = self.canvas.getBoundingClientRect();
        self.pulse(e.clientX - r.left, e.clientY - r.top);
      };
      host.addEventListener('pointermove', this._move, { passive: true });
      host.addEventListener('pointerleave', this._leave, { passive: true });
      host.addEventListener('pointerdown', this._down, { passive: true });
    }

    if (g.IntersectionObserver) {
      this.io = new IntersectionObserver(function (es) {
        self.visible = es[0].isIntersecting; self._sync();
      }, { threshold: 0.01 });
      this.io.observe(this.canvas);
    } else { this.visible = true; }
    this._vis = function () { self._sync(); };
    doc.addEventListener('visibilitychange', this._vis);
    if (mqReduce.addEventListener) mqReduce.addEventListener('change', function () { self._sync(); self._resize(); });
    this._resize();
    this._sync();
  };

  Constellation.prototype._populate = function () {
    var coarse = !NX.finePointer();
    var max = coarse ? Math.min(this.o.max, 46) : this.o.max;
    var n = Math.round(clamp(this.w * this.h * this.o.density, this.o.min, max));
    var pal = this.o.palette;
    while (this.p.length > n) this.p.pop();
    while (this.p.length < n) {
      var mint = Math.random() < this.o.mintRatio;
      var a = rand(0, Math.PI * 2), s = rand(0.35, 1) * this.o.speed;
      this.p.push({
        x: rand(0, this.w), y: rand(0, this.h), vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        r: rand(1, 2.4), c: mint ? pal[pal.length - 1] : pal[Math.floor(Math.random() * (pal.length - 1))],
        ox: 0, oy: 0, glow: 0
      });
    }
    for (var i = 0; i < this.p.length; i++) { var q = this.p[i]; if (q.x > this.w) q.x = rand(0, this.w); if (q.y > this.h) q.y = rand(0, this.h); }
  };

  Constellation.prototype.pulse = function (x, y) {
    if (this.rings.length > 4) this.rings.shift();
    this.rings.push({ x: x, y: y, r: 0, max: Math.min(this.w, 320) });
  };

  Constellation.prototype._sync = function () {
    var run = this.visible && !doc.hidden && !NX.reduced();
    if (run && !this.raf) { this.last = 0; this.raf = requestAnimationFrame(this._loop); }
    else if (!run && this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; if (NX.reduced()) this._drawStatic(); }
  };

  Constellation.prototype._step = function (dt) {
    var w = this.w, h = this.h, R = this.o.pointerRadius, m = this.mouse, P = this.p, i, q;
    for (i = 0; i < P.length; i++) {
      q = P[i];
      q.x += q.vx * dt; q.y += q.vy * dt;
      if (q.x < -10) q.x = w + 10; else if (q.x > w + 10) q.x = -10;
      if (q.y < -10) q.y = h + 10; else if (q.y > h + 10) q.y = -10;
      var tx = 0, ty = 0;
      if (m.on) {
        var dx = m.x - q.x, dy = m.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < R && d > 1) { var f = (1 - d / R) * 22; tx = dx / d * f; ty = dy / d * f; }
      }
      q.ox += (tx - q.ox) * 0.08; q.oy += (ty - q.oy) * 0.08;
      if (q.glow > 0) q.glow = Math.max(0, q.glow - dt * 0.03);
    }
    for (i = this.rings.length - 1; i >= 0; i--) {
      var rg = this.rings[i]; rg.r += dt * 5.2;
      for (var j = 0; j < P.length; j++) {
        var pj = P[j], ddx = pj.x - rg.x, ddy = pj.y - rg.y, dd = Math.sqrt(ddx * ddx + ddy * ddy);
        if (Math.abs(dd - rg.r) < 18) pj.glow = 1;
      }
      if (rg.r > rg.max) this.rings.splice(i, 1);
    }
  };

  Constellation.prototype._draw = function () {
    var ctx = this.ctx, P = this.p, L = this.o.link, L2 = L * L, rgb = this.o.lineRGB, i, j, a, b;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.lineWidth = 1;
    for (i = 0; i < P.length; i++) {
      a = P[i];
      var ax = a.x + a.ox, ay = a.y + a.oy;
      for (j = i + 1; j < P.length; j++) {
        b = P[j];
        var dx = ax - (b.x + b.ox); if (dx > L || dx < -L) continue;
        var dy = ay - (b.y + b.oy); if (dy > L || dy < -L) continue;
        var d2 = dx * dx + dy * dy;
        if (d2 < L2) {
          var al = (1 - Math.sqrt(d2) / L) * 0.5 + (a.glow + b.glow) * 0.25;
          ctx.strokeStyle = 'rgba(' + rgb + ',' + Math.min(al, 0.85).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(b.x + b.ox, b.y + b.oy); ctx.stroke();
        }
      }
    }
    if (this.mouse.on) {
      for (i = 0; i < P.length; i++) {
        a = P[i];
        var mx = this.mouse.x - (a.x + a.ox), my = this.mouse.y - (a.y + a.oy), md = Math.sqrt(mx * mx + my * my);
        if (md < this.o.pointerRadius) {
          ctx.strokeStyle = 'rgba(130,191,170,' + ((1 - md / this.o.pointerRadius) * 0.55).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(a.x + a.ox, a.y + a.oy); ctx.lineTo(this.mouse.x, this.mouse.y); ctx.stroke();
        }
      }
    }
    for (i = 0; i < P.length; i++) {
      a = P[i];
      ctx.globalAlpha = 0.75 + a.glow * 0.25;
      ctx.fillStyle = a.c;
      ctx.beginPath(); ctx.arc(a.x + a.ox, a.y + a.oy, a.r + a.glow * 1.6, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < this.rings.length; i++) {
      var rg = this.rings[i];
      ctx.strokeStyle = 'rgba(130,191,170,' + (0.5 * (1 - rg.r / rg.max)).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, 6.2832); ctx.stroke();
    }
  };

  Constellation.prototype._drawStatic = function () {
    if (!this.w) return;
    this._draw();
    if (this.o.onFrame) this.o.onFrame(this.ctx, 0, this.t, this);
  };

  Constellation.prototype._loop = function (now) {
    if (!this.raf) return;
    var dt = this.last ? Math.min((now - this.last) / 16.667, 3) : 1;
    this.last = now; this.t += dt / 60;
    this._step(dt); this._draw();
    if (this.o.onFrame) this.o.onFrame(this.ctx, dt, this.t, this);
    this.raf = requestAnimationFrame(this._loop);
  };

  Constellation.prototype.destroy = function () {
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
    if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect();
    doc.removeEventListener('visibilitychange', this._vis);
  };

  NX.Constellation = Constellation;

  /* ------------------------------------------------------------------
     Revelado al hacer scroll (solo si hay JS: la clase .js la pone el <head>)
     ------------------------------------------------------------------ */
  NX.initReveal = function (root) {
    var els = [].slice.call((root || doc).querySelectorAll('.reveal:not(.in)'));
    if (!els.length) return;
    if (!g.IntersectionObserver || NX.reduced()) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) {
      var d = e.getAttribute('data-delay'); if (d) e.style.setProperty('--d', d + 'ms');
      io.observe(e);
    });
  };

  /* ------------------------------------------------------------------
     Contadores animados: [data-count="26"] (el HTML ya trae el valor final)
     ------------------------------------------------------------------ */
  NX.initCounters = function (root) {
    var els = [].slice.call((root || doc).querySelectorAll('[data-count]'));
    if (!els.length) return;
    function run(el) {
      var end = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (NX.reduced()) { el.textContent = end; return; }
      var t0 = 0, dur = 1300;
      function tick(now) {
        if (!t0) t0 = now;
        var k = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e);
        if (k < 1) requestAnimationFrame(tick);
      }
      el.textContent = '0'; requestAnimationFrame(tick);
    }
    if (!g.IntersectionObserver) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (e) { io.observe(e); });
  };

  /* ------------------------------------------------------------------
     Tarjetas con profundidad: inclinación y luz que siguen al cursor.
     En pantallas táctiles no hay inclinación: el toque ilumina la tarjeta.
     ------------------------------------------------------------------ */
  NX.initTilt = function (root) {
    var els = [].slice.call((root || doc).querySelectorAll('[data-tilt]'));
    els.forEach(function (el) {
      if (el.__tilt) return; el.__tilt = true;
      var max = parseFloat(el.getAttribute('data-tilt')) || 5, raf = 0, ex = 0, ey = 0;
      function paint() {
        raf = 0;
        var r = el.getBoundingClientRect(), px = (ex - r.left) / r.width, py = (ey - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      }
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || NX.reduced()) return;
        ex = e.clientX; ey = e.clientY; el.classList.add('is-hot');
        if (!raf) raf = requestAnimationFrame(paint);
      }, { passive: true });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-hot');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
      el.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        el.classList.add('is-lit');
      }, { passive: true });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
        el.addEventListener(ev, function () { setTimeout(function () { el.classList.remove('is-lit'); }, 450); }, { passive: true });
      });
    });
  };

  /* Foco de luz que sigue al cursor en secciones oscuras: [data-spot] */
  NX.initSpot = function (root) {
    if (!NX.finePointer()) return;
    [].slice.call((root || doc).querySelectorAll('[data-spot]')).forEach(function (el) {
      var raf = 0, ex = 0, ey = 0;
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || NX.reduced()) return;
        ex = e.clientX; ey = e.clientY;
        if (!raf) raf = requestAnimationFrame(function () {
          raf = 0; var r = el.getBoundingClientRect();
          el.style.setProperty('--sx', (ex - r.left).toFixed(0) + 'px');
          el.style.setProperty('--sy', (ey - r.top).toFixed(0) + 'px');
        });
      }, { passive: true });
    });
  };

  /* Barra de progreso de lectura de la página */
  NX.initProgress = function () {
    var bar = doc.querySelector('.scroll-progress i');
    if (!bar) return;
    var raf = 0;
    function paint() {
      raf = 0;
      var h = doc.documentElement.scrollHeight - g.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? clamp(g.scrollY / h, 0, 1) : 0).toFixed(4) + ')';
    }
    g.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
    paint();
  };

  /* ------------------------------------------------------------------
     Confeti de marca para la pantalla de felicitación
     ------------------------------------------------------------------ */
  NX.confetti = function (canvas, ms) {
    if (!canvas || NX.reduced()) return;
    var ctx = canvas.getContext('2d'), r = canvas.getBoundingClientRect(), dpr = Math.min(g.devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cols = ['#A58BE0', '#82BFAA', '#B5B2CD', '#5B3FA8', '#FFFFFF'], P = [], n = 90, t0 = 0, dur = ms || 3200;
    for (var i = 0; i < n; i++) P.push({
      x: rand(0, r.width), y: rand(-r.height * 0.6, 0), vx: rand(-0.6, 0.6), vy: rand(1.6, 3.6),
      s: rand(5, 10), rot: rand(0, 6.28), vr: rand(-0.15, 0.15), c: cols[i % cols.length]
    });
    function tick(now) {
      if (!t0) t0 = now;
      var k = (now - t0) / dur;
      ctx.clearRect(0, 0, r.width, r.height);
      for (var j = 0; j < P.length; j++) {
        var q = P[j]; q.x += q.vx; q.y += q.vy; q.rot += q.vr;
        ctx.save(); ctx.globalAlpha = clamp(1.4 - k, 0, 1); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.fillStyle = q.c; ctx.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2); ctx.restore();
      }
      if (k < 1.4) requestAnimationFrame(tick); else ctx.clearRect(0, 0, r.width, r.height);
    }
    requestAnimationFrame(tick);
  };

  /* ------------------------------------------------------------------
     Escena “NEXORA en movimiento”: logotipo central, palabras que orbitan,
     partículas y líneas. Cada palabra es un botón (accesible por teclado).
     ------------------------------------------------------------------ */
  NX.initMotion = function () {
    var root = doc.querySelector('[data-motion]');
    if (!root) return;
    var canvas = root.querySelector('canvas'), stage = root.querySelector('.motion-stage'),
        core = root.querySelector('.motion-core'), words = [].slice.call(root.querySelectorAll('.motion-word')),
        title = root.querySelector('[data-motion-title]'), text = root.querySelector('[data-motion-text]'),
        count = root.querySelector('[data-motion-count]');
    if (!canvas || !stage || !core || !words.length) return;

    var explored = {}, active = null, hot = null, W = 0, H = 0, cx = 0, cy = 0, rx = 0, ry = 0, ang0 = [], speed = 0.05;
    words.forEach(function (w, i) { ang0[i] = (i / words.length) * Math.PI * 2 - Math.PI / 2; w.__i = i; });

    function measure() {
      var r = stage.getBoundingClientRect(); W = r.width; H = r.height; cx = W / 2; cy = H / 2;
      var narrow = W < 560;
      rx = W * (narrow ? 0.4 : 0.39); ry = H * (narrow ? 0.38 : 0.36);
    }
    function place(t) {
      for (var i = 0; i < words.length; i++) {
        var a = ang0[i] + t * speed, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        words[i].__x = x; words[i].__y = y;
        words[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
      }
    }
    function select(w) {
      active = w;
      words.forEach(function (o) { o.classList.toggle('is-active', o === w); o.setAttribute('aria-pressed', o === w ? 'true' : 'false'); });
      if (!w) return;
      explored[w.__i] = true;
      if (title) title.textContent = w.textContent.trim();
      if (text) text.textContent = w.getAttribute('data-desc') || '';
      words.forEach(function (o) { o.classList.toggle('is-seen', !!explored[o.__i]); });
      var n = Object.keys(explored).length;
      if (count) count.textContent = n + ' de ' + words.length + ' conceptos explorados';
      core.classList.toggle('is-complete', n === words.length);
      root.classList.add('has-selection');
      if (c) c.pulse(w.__x, w.__y);
    }
    words.forEach(function (w) {
      w.setAttribute('aria-pressed', 'false');
      w.addEventListener('click', function () { select(w); });
      w.addEventListener('focus', function () { hot = w; });
      w.addEventListener('blur', function () { if (hot === w) hot = null; });
      w.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hot = w; });
      w.addEventListener('pointerleave', function () { if (hot === w) hot = null; });
    });

    var c = null;
    function onFrame(ctx, dt, t) {
      place(t);
      /* órbitas tenues */
      ctx.save();
      ctx.strokeStyle = 'rgba(181,178,205,0.13)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.62, ry * 0.62, 0, 0, 6.2832); ctx.stroke();
      for (var i = 0; i < words.length; i++) {
        var w = words[i], on = w === active, hv = w === hot;
        var a = on ? 0.9 : hv ? 0.6 : explored[i] ? 0.32 : 0.12;
        ctx.strokeStyle = (on || hv) ? 'rgba(130,191,170,' + a + ')' : 'rgba(165,139,224,' + a + ')';
        ctx.lineWidth = on ? 1.6 : 1;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(w.__x, w.__y); ctx.stroke();
        if (on) {
          for (var k = 0; k < 3; k++) {
            var f = (t * 0.55 + k / 3) % 1, px = cx + (w.__x - cx) * f, py = cy + (w.__y - cy) * f;
            ctx.fillStyle = 'rgba(130,191,170,' + (0.95 - f * 0.5).toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(px, py, 3.2, 0, 6.2832); ctx.fill();
          }
        }
      }
      ctx.restore();
    }
    c = new Constellation(canvas, { host: stage, density: 0.00007, max: 60, min: 18, link: 110, speed: 0.14, onFrame: onFrame });
    var ro = g.ResizeObserver ? new ResizeObserver(function () { measure(); place(c.t); if (NX.reduced()) c._drawStatic(); }) : null;
    if (ro) ro.observe(stage); else g.addEventListener('resize', measure);
    measure(); place(0);
    if (NX.reduced()) c._drawStatic();
    root.__motion = { select: select, words: words };
  };

  /* Arranque común de efectos */
  NX.initEffects = function () {
    NX.initReveal(); NX.initCounters(); NX.initTilt(); NX.initSpot(); NX.initProgress(); NX.initMotion();
  };
})(window);
