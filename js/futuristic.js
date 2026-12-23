(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Neural particle network background */
  var c = document.getElementById('fx-bg');
  if (c) {
    var ctx = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), w, h, pts = [], m = { x: -9999, y: -9999 }, raf;
    var size = function () {
      w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
      c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
      var n = Math.min(innerWidth < 576 ? 38 : 90, Math.floor(innerWidth * innerHeight / 17000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4 * dpr, vy: (Math.random() - .5) * .4 * dpr, r: (Math.random() * 1.3 + .6) * dpr });
    };
    var draw = function () {
      ctx.clearRect(0, 0, w, h);
      var max = 135 * dpr, i, j, p, q, d, a;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = 'rgba(0,229,255,.8)'; ctx.fill();
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < max) { a = (1 - d / max) * .3; ctx.strokeStyle = 'rgba(138,92,255,' + a + ')'; ctx.lineWidth = dpr * .8; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        d = Math.hypot(p.x - m.x, p.y - m.y);
        if (d < 170 * dpr) { ctx.strokeStyle = 'rgba(255,61,242,' + (1 - d / (170 * dpr)) * .55 + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); size(); draw(); });
    window.addEventListener('mousemove', function (e) { m.x = e.clientX * dpr; m.y = e.clientY * dpr; }, { passive: true });
    document.addEventListener('visibilitychange', function () { cancelAnimationFrame(raf); if (!document.hidden && !reduce) draw(); });
  }

  /* Scroll progress bar */
  var bar = document.getElementById('fx-progress');
  var onScroll = function () {
    var max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Cursor glow + 3D card tilt (mouse devices only) */
  if (fine && !reduce) {
    var g = document.getElementById('fx-glow');
    window.addEventListener('mousemove', function (e) { if (g) g.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, { passive: true });
    document.querySelectorAll('.pl-card,.service-item,.testimonial-item,.portfolio-img').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(800px) rotateX(' + (-y * 8) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* Close mobile menu after choosing a link */
  document.querySelectorAll('.navbar-nav .nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      var col = document.getElementById('navbarCollapse'), t = document.querySelector('.navbar-toggler');
      if (col && col.classList.contains('show') && t) t.click();
    });
  });
})();

/* Falling code rain (binary + symbols), subtle */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var c = document.createElement('canvas'); c.id = 'fx-rain'; c.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(c, document.body.firstChild);
  var small = innerWidth < 576, ctx = c.getContext('2d'), fs = small ? 22 : 16, cols, drops, chars = '01{}<>/;=()[]$#', t;
  var init = function () {
    c.width = innerWidth; c.height = innerHeight; cols = Math.floor(innerWidth / fs);
    drops = []; for (var i = 0; i < cols; i++) drops[i] = Math.random() * -50;
  };
  var step = function () {
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalCompositeOperation = 'source-over'; ctx.font = fs + 'px "JetBrains Mono",monospace';
    for (var i = 0; i < cols; i++) {
      if (i % 2) continue;
      ctx.fillStyle = Math.random() > .96 ? '#ff3df2' : '#00e5ff';
      ctx.fillText(chars.charAt(Math.floor(Math.random() * chars.length)), i * fs, drops[i] * fs);
      if (drops[i] * fs > c.height && Math.random() > .975) drops[i] = 0;
      drops[i]++;
    }
  };
  init(); window.addEventListener('resize', init);
  var run = function () { t = setInterval(step, small ? 110 : 70); };
  run();
  document.addEventListener('visibilitychange', function () { clearInterval(t); if (!document.hidden) run(); });
  var y = document.getElementById('fx-year'); if (y) y.textContent = new Date().getFullYear();
})();

/* ===== Round 2 ===== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* Portrait: pixels -> scan-line compile with boot log */
  var box = $('fxPortrait');
  if (box) {
    var img = box.querySelector('img'), cv = $('fxPhoto'), btn = $('fxCompile'), st = $('fxStatus'), bar = $('fxBar'), log = $('fxLog');
    var ctx = cv.getContext('2d'), tmp = document.createElement('canvas'), tctx = tmp.getContext('2d');
    var lv = [10, 14, 20, 30, 46], busy = false;
    var lines = ['> boot portrait.bin', '> allocating pixels... ok', '> mapping colors... ok', '> sharpening edges... ok', '> linking face.dll... ok', '> build complete'];
    var pix = function (w) {
      var W = cv.width, H = cv.height, h = Math.max(1, Math.round(w * H / W));
      tmp.width = w; tmp.height = h; tctx.clearRect(0, 0, w, h); tctx.drawImage(img, 0, 0, w, h);
      ctx.clearRect(0, 0, W, H); ctx.imageSmoothingEnabled = false; ctx.drawImage(tmp, 0, 0, w, h, 0, 0, W, H);
    };
    var init = function () { cv.width = img.naturalWidth; cv.height = img.naturalHeight; pix(lv[0]); box.classList.add('ready'); };
    if (img.complete && img.naturalWidth) init(); else img.addEventListener('load', init);
    var setP = function (p, msg) { bar.style.width = p + '%'; st.textContent = '$ compiling... ' + p + '%'; };
    var showLog = function (n) { log.textContent = lines.slice(Math.max(0, n - 4), n).join('\n'); log.style.display = n ? 'block' : 'none'; };
    var finish = function () {
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingEnabled = true; ctx.drawImage(img, 0, 0);
      box.classList.remove('busy'); box.classList.add('done', 'flash'); setTimeout(function () { box.classList.remove('flash'); }, 800);
      showLog(lines.length); setTimeout(function () { showLog(0); }, 2600);
      bar.style.width = '100%'; btn.disabled = false; busy = false; btn.innerHTML = '<span>&#8635;</span> recompile';
      st.textContent = '\u2714 Hello, World! I\u2019m Muhammad Kazim';
    };
    var scan = function () {
      var dur = reduce ? 500 : 2000, t0 = null, W = cv.width, H = cv.height;
      var frame = function (ts) {
        t0 = t0 || ts; var k = Math.min(1, (ts - t0) / dur), y = k * H;
        pix(lv[lv.length - 1]);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); ctx.imageSmoothingEnabled = true; ctx.drawImage(img, 0, 0); ctx.restore();
        ctx.save(); ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 26; ctx.fillStyle = '#00e5ff'; ctx.fillRect(0, y - 2, W, 4); ctx.restore();
        var n = 1 + Math.floor(k * (lines.length - 1)); showLog(n);
        setP(30 + Math.round(k * 70), lines[n - 1].replace('> ', ''));
        if (k < 1) requestAnimationFrame(frame); else finish();
      };
      requestAnimationFrame(frame);
    };
    btn.addEventListener('click', function () {
      if (busy) return; busy = true; btn.disabled = true; box.classList.remove('done'); box.classList.add('busy'); pix(lv[0]); showLog(1); setP(0, 'boot');
      var i = 0, iv = setInterval(function () {
        i++; if (i < lv.length) { pix(lv[i]); setP(Math.round(i / lv.length * 30), 'allocating pixels'); } else { clearInterval(iv); scan(); }
      }, reduce ? 60 : 170);
    });
  }

  /* UFO that follows the mouse (or finger) */
  var ufo = $('fx-ufo');
  if (ufo) {
    var tl = ufo.querySelector('.t'), tx = innerWidth * .75, ty = innerHeight * .3, x = tx, y = ty, px = x, lastIn = 0;
    var aim = function (cx, cy) { tx = cx + 38; ty = cy - 30; lastIn = performance.now(); };
    window.addEventListener('mousemove', function (e) { aim(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('touchstart', function (e) { aim(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    window.addEventListener('touchmove', function (e) { aim(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    var loop = function (now) {
      if (!reduce && now - lastIn > 3500) { tx = innerWidth * (.5 + .35 * Math.sin(now / 2600)); ty = innerHeight * (.4 + .22 * Math.cos(now / 1900)); }
      x += (tx - x) * .11; y += (ty - y) * .11;
      var vx = x - px; px = x; var tilt = Math.max(-28, Math.min(28, vx * 2.2));
      ufo.style.transform = 'translate(' + (x - 27) + 'px,' + (y - 18) + 'px)'; tl.style.transform = 'rotate(' + tilt + 'deg)';
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* Menu click: warp sweep + section arrival */
  document.querySelectorAll('.navbar-nav a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      a.classList.remove('fx-pop'); void a.offsetWidth; a.classList.add('fx-pop');
      var t = this.hash.length > 1 ? document.querySelector(this.hash) : null;
      if (reduce || !t) return;
      var sw = document.createElement('div'); sw.className = 'fx-sweep'; document.body.appendChild(sw); setTimeout(function () { sw.remove(); }, 1000);
      setTimeout(function () {
        t.classList.add('fx-warp'); var h = t.querySelector('h1.display-5'); if (h && window.fxScramble) window.fxScramble(h);
        setTimeout(function () { t.classList.remove('fx-warp'); }, 1000);
      }, 800);
    });
  });

  /* Certificates: holographic seal + pointer glare */
  document.querySelectorAll('.portfolio-img').forEach(function (el) {
    el.insertAdjacentHTML('beforeend', '<i class="fx-glare"></i><i class="fx-seal"></i>');
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  /* Heading scramble, staggered reveal, count-ups */
  if (!('IntersectionObserver' in window)) return;
  var glyphs = '01<>/{}#$%&*';
  var scramble = function (el) {
    var t = el.getAttribute('data-t') || el.textContent.trim(); el.setAttribute('data-t', t);
    if (reduce) return; var f = 0, n = 24;
    var iv = setInterval(function () {
      f++; var o = '';
      for (var i = 0; i < t.length; i++) o += (t[i] === ' ' || i < t.length * f / n) ? t[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
      el.textContent = o; if (f >= n) { clearInterval(iv); el.textContent = t; }
    }, 38);
  };
  window.fxScramble = scramble;
  var count = function (el) {
    var raw = el.textContent.trim(), num = parseInt(raw, 10); if (isNaN(num) || reduce) return;
    var suf = raw.replace(/^[0-9]+/, ''), t0 = null;
    var tick = function (ts) { t0 = t0 || ts; var k = Math.min(1, (ts - t0) / 1400); el.textContent = Math.round(num * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; var el = e.target; io.unobserve(el);
      if (el.matches('h1.display-5')) scramble(el);
      if (el.matches('.years h1,#about h2.text-primary')) count(el);
      if (el.classList.contains('fx-pre')) {
        var d = (el.__d || 0); el.style.transitionDelay = d + 'ms'; el.classList.add('fx-in');
        setTimeout(function () { el.classList.remove('fx-pre', 'fx-in'); el.style.transitionDelay = ''; }, 1100 + d);
      }
    });
  }, { threshold: .15 });
  document.querySelectorAll('h1.display-5,.years h1,#about h2.text-primary').forEach(function (el) { io.observe(el); });
  if (reduce) return;
  ['.service-item', '.portfolio-item', '.pl-card', '.fx-tl', '#about p', '#skill .skill', '.fx-frame'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add('fx-pre'); el.__d = (i % 4) * 110; io.observe(el);
    });
  });
})();
