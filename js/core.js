/* Shared helpers: DOM, placeholders, confetti, toast, music. */
(function () {
  var CFG = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function html(h) { var t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; }
  function isDesktop() { return window.matchMedia("(min-width: 900px)").matches; }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  /* Soft placeholder picture used whenever a photo file is missing. */
  var PAL = [["#fbd0da", "#f6a6bf"], ["#e4d6f8", "#c3a8ee"], ["#d4eddd", "#a6d8ba"], ["#ffe8b8", "#ffc98a"], ["#fbd9cf", "#f5ac9a"], ["#d6e6fa", "#a9c8ee"]];
  function PH(i) {
    var c = PAL[Math.abs(i | 0) % PAL.length];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>' +
      '<rect width="120" height="120" fill="url(#g)"/><g transform="translate(36 30) scale(.48)"><path d="' + window.ART.HEART + '" fill="#fff" fill-opacity=".8"/></g>' +
      '<text x="60" y="98" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="9" font-weight="700" letter-spacing="1.5" fill="#fff" fill-opacity=".95">ADD PHOTO</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function img(src, i, cls, alt) { return '<img class="' + (cls || "") + '" src="' + esc(src) + '" data-ph="' + i + '" alt="' + esc(alt || "") + '" draggable="false">'; }
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.dataset && t.dataset.ph !== undefined && !t.dataset.done) { t.dataset.done = "1"; t.src = PH(+t.dataset.ph); t.classList.add("is-ph"); }
  }, true);

  /* Toast */
  var toastEl, toastT;
  function toast(msg, ms) {
    toastEl = toastEl || $("#toast"); toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, ms || 2600);
  }

  /* Confetti */
  var cv, cx, W, H, DPR, parts = [], rainOn = false, running = false;
  var COL = ["#f48fb1", "#c9b6f0", "#9ad8b0", "#ffd36e", "#f26d6d", "#8fc3f5", "#fff"];
  function size() { DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  function spawn(p) { p.col = COL[(Math.random() * COL.length) | 0]; p.w = 6 + Math.random() * 6; p.h = 3 + Math.random() * 4; p.rot = Math.random() * 6.28; p.vr = (Math.random() - .5) * .3; p.round = Math.random() < .25; parts.push(p); }
    /* Celebration sound: a short synthesized "pop + sparkle" (Web Audio, no file, no library). One sound per burst() call,
     never per particle; bursts less than 400 ms apart share one sound. Created lazily on first use so browser autoplay
     rules are respected (bursts follow a tap/click); silent if audio is unavailable or the music button is muted. */
  // var sfx = {
  //   ctx: null, last: 0,
  //   play: function (power) {
  //     try {
  //       var c = CFG.sfx || {}; if (c.enabled === false || (music && music.on === false)) return;
  //       var now = Date.now(); if (now - sfx.last < 400) return; sfx.last = now;
  //       var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  //       if (!sfx.ctx) sfx.ctx = new AC();
  //       var ctx = sfx.ctx; if (ctx.state === "suspended") ctx.resume();
  //       var t = ctx.currentTime + .01, vol = (c.volume == null ? .2 : c.volume) * Math.min(1, .55 + .45 * (power || 1));
  //       var out = ctx.createGain(); out.gain.value = vol; out.connect(ctx.destination);
  //       function tone(type, f0, f1, at, dur, peak) {
  //         var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + at);
  //         if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + at + dur);
  //         g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(peak, t + at + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + at + dur);
  //         o.connect(g); g.connect(out); o.start(t + at); o.stop(t + at + dur + .02);
  //       }
  //       tone("sine", 700, 220, 0, .09, .9);                       /* pop */
  //       [1319, 1760, 2349, 3136].forEach(function (f, i) { tone("triangle", f, 0, .07 + i * .075, .28, .45 - i * .06); });  /* sparkle */
  //     } catch (e) { /* audio is optional */ }
  //   }
  // };
  
  var sfx = {
    audio: null, last: 0,

    init: function () {
      var c = CFG.sfx || {};
      if (!c.enabled || !c.src) return;

      sfx.audio = new Audio(c.src);
      sfx.audio.preload = "auto";
      sfx.audio.volume = Math.max(0, Math.min(1, c.volume ?? 0.2));
    },

    play: function () {
      var c = CFG.sfx || {};

      if (!c.enabled || !sfx.audio) return;

      var now = Date.now();
      if (now - sfx.last < 400) return;
      sfx.last = now;

      try {
        sfx.audio.pause();
        sfx.audio.currentTime = 0;
        sfx.audio.volume = Math.max(0, Math.min(1, c.volume ?? 0.2));

        var promise = sfx.audio.play();
        if (promise)
          promise.catch(function (e) {
            console.warn("SFX playback failed:", e);
          });
      } catch (e) {
        console.warn("SFX error:", e);
      }
    },
  };
  function burst(x, y, n, power) {
    // n = n || 70; power = power || 1;
        n = n || 70;
        power = power || 1;
        sfx.play(power);
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (3 + Math.random() * 8) * power; spawn({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * power, g: .22, life: 80 + Math.random() * 70, a: 1 }); }
    kick();
  }
  function rain(on) { rainOn = on; if (on) kick(); }
  function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }
  function tick() {
    cx.clearRect(0, 0, W, H);
    if (rainOn && parts.length < 60 && Math.random() < .3) spawn({ x: Math.random() * W, y: -12, vx: (Math.random() - .5) * .8, vy: .9 + Math.random() * 1.2, g: 0, life: 9999, a: .75, amb: 1 });
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.vy += p.g; p.vx *= p.amb ? 1 : .985; p.x += p.vx + (p.amb ? Math.sin(p.y / 28 + p.rot) * .5 : 0); p.y += p.vy; p.rot += p.vr; p.life--;
      if (p.life < 30) p.a = Math.max(0, p.life / 30) * .9;
      if (p.life <= 0 || p.y > H + 20) { parts.splice(i, 1); continue; }
      cx.save(); cx.globalAlpha = p.a; cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.col;
      if (p.round) { cx.beginPath(); cx.arc(0, 0, p.h / 1.4, 0, 6.28); cx.fill(); } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cx.restore();
    }
    if (parts.length || rainOn) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, W, H); }
  }
  function initConfetti() { cv = $("#confetti"); cx = cv.getContext("2d"); size(); addEventListener("resize", size); sfx.init();}

  /* Background music (optional file). The button only appears when the file exists. */
  var music = {
    a: null, btn: null, on: true, ready: false, started: false, ducked: false, timer: null,
    init: function () {
      music.btn = $("#musicBtn");
      var a = music.a = new Audio(); a.loop = true; a.volume = 0; a.preload = "auto";
      a.addEventListener("canplay", function () { music.ready = true; music.btn.hidden = false; });
      a.addEventListener("error", function () { music.ready = false; music.btn.hidden = true; });
      a.src = CFG.music.src;
      music.btn.addEventListener("click", function () { music.on = !music.on; music.sync(); toast(music.on ? "Music on 🎶" : "Music off"); });
    },
    start: function () { music.started = true; music.sync(); },
    sync: function () {
      var a = music.a, want = music.started && music.on && !music.ducked;
      music.btn.classList.toggle("muted", !music.on);
      music.btn.classList.toggle("playing", want && music.ready);
      if (!music.ready) return;
      clearInterval(music.timer);
      if (want) { a.play().catch(function () {}); }
      var target = want ? CFG.music.volume : 0;
      music.timer = setInterval(function () {
        var d = target - a.volume;
        if (Math.abs(d) < .03) { a.volume = target; clearInterval(music.timer); if (!want) a.pause(); return; }
        a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(d) * .03));
      }, 40);
    },
    duck: function (on) { music.ducked = on; music.sync(); },
  };

  /* Countdown maths */
  function remaining() {
    var ms = new Date(CFG.unlockAt).getTime() - Date.now();
    if (isNaN(ms)) ms = 0;
    var done = ms <= 0; ms = Math.max(0, ms);
    var s = Math.floor(ms / 1000);
    return { done: done, d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function previewMode() { return !CFG.lockUntilUnlock || /preview/i.test(location.hash + location.search); }

  window.U = { $: $, $$: $$, esc: esc, html: html, isDesktop: isDesktop, pad: pad, PH: PH, img: img, toast: toast, burst: burst, rain: rain, initConfetti: initConfetti, music: music, remaining: remaining, previewMode: previewMode };
})();
