/* All sound on the site. Files and volumes live in js/config.js under "sounds".
   - Looping tracks: the intro tune and the background music. Only one of them plays at a time.
   - Short effects: confetti chime and candle cheer, plus the blowing noise (made in code, no file).
   The music button silences everything here. The YouTube song is separate: it ducks the tracks while it plays.

   Phone rules this file works around:
   - Browsers allow sound only after a finished tap, click or key press, so every tap retries it (see init).
   - iPhone ignores volume changes on normal audio, so tracks there pause at once instead of fading,
     and effects go through Web Audio, where volume does work. */
(function () {
  var CFG = (window.SITE || {}).sounds || {};
  var muted = false, ducked = false, current = null, btn = null;

  function setting(name) { var c = CFG[name]; return c && c.src && c.enabled !== false ? c : null; }
  function level(c) { var v = Number(c.volume); return c.volume == null || isNaN(v) ? 0.5 : Math.max(0, Math.min(1, v)); }

  /* ---------- Looping tracks ---------- */
  var canFade = (function () { var a = new Audio(); a.volume = 0.5; return Math.abs(a.volume - 0.5) < 0.01; })();
  var tracks = {};

  function addTrack(name, fades) {
    var c = setting(name); if (!c) return;
    var t = tracks[name] = { el: new Audio(), volume: level(c), fades: fades && canFade, failed: false, timer: 0 };
    t.el.loop = true; t.el.preload = name === "music" ? "none" : "auto"; t.el.volume = t.fades ? 0 : t.volume;
    t.el.addEventListener("error", function () { t.failed = true; sync(); });
    t.el.addEventListener("playing", showState); t.el.addEventListener("pause", showState);
    t.el.src = c.src;
  }
  /* The music is the largest file, so it waits until the first screen is ready. A tap on the gift starts it anyway. */
  function preload() { var t = tracks.music; if (t && t.el.preload === "none" && t.el.paused) { t.el.preload = "auto"; t.el.load(); } }
  function fadeTo(t, target, done) {
    clearInterval(t.timer);
    t.timer = setInterval(function () {
      var d = target - t.el.volume;
      if (Math.abs(d) < 0.03) { clearInterval(t.timer); t.el.volume = target; if (done) done(); return; }
      t.el.volume = Math.max(0, Math.min(1, t.el.volume + (d > 0 ? 0.03 : -0.03)));
    }, 40);
  }
  function startTrack(t) {
    /* Called directly inside the tap and without waiting for the file: the browser starts it as soon as enough has loaded. */
    if (t.el.paused) { var p = t.el.play(); if (p) p.catch(function () { /* not allowed yet: the next tap tries again */ }); }
    if (t.fades) fadeTo(t, t.volume);
  }
  function stopTrack(t) {
    if (t.el.paused) return;
    if (t.fades) fadeTo(t, 0, function () { t.el.pause(); }); else t.el.pause();
  }
  function sync() {
    Object.keys(tracks).forEach(function (name) {
      var t = tracks[name]; if (t.failed) return;
      if (name === current && !muted && !ducked) startTrack(t); else stopTrack(t);
    });
    showState();
  }
  function showState() {
    if (!btn) return;
    var m = tracks.music;
    btn.hidden = !m || m.failed;
    btn.classList.toggle("muted", muted);
    btn.classList.toggle("playing", !!m && !m.el.paused && m.el.readyState > 2 && current === "music" && !muted && !ducked);
  }
  /* Choose the track for the current screen: "intro" or "music". The intro tune always starts from the beginning. */
  function track(name) {
    if (name === current) return;
    if (current === "intro" && tracks.intro && !tracks.intro.failed) { tracks.intro.el.pause(); tracks.intro.el.currentTime = 0; }
    current = name; sync();
  }

  /* ---------- Short effects ---------- */
  var ctx = null, master = null, effects = {};

  function addEffect(name) {
    var c = setting(name); if (!c) return;
    var fx = effects[name] = { volume: level(c), data: null, buffer: null, node: null, fallback: null, last: 0 };
    fetch(c.src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(function (data) { fx.data = data; decode(fx); })
      .catch(function () { fx.fallback = new Audio(c.src); fx.fallback.volume = fx.volume; }); /* e.g. index.html opened by double-click */
  }
  function decode(fx) {
    if (!ctx || !fx.data) return;
    var data = fx.data; fx.data = null;
    var p = ctx.decodeAudioData(data, function (b) { fx.buffer = b; }, function () { console.warn("A sound file could not be read"); });
    if (p && p.catch) p.catch(function () { /* already reported above */ });
  }
  function openContext() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AC) {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
      Object.keys(effects).forEach(function (name) { decode(effects[name]); });
    }
    if (ctx && ctx.state !== "running") ctx.resume();
  }
  function play(name) {
    var fx = effects[name], now = Date.now();
    if (!fx || muted || now - fx.last < 400) return; /* several bursts at once share one sound */
    fx.last = now;
    if (fx.fallback) { fx.fallback.currentTime = 0; var p = fx.fallback.play(); if (p) p.catch(function () {}); return; }
    if (!ctx) return;
    if (!fx.buffer) { setTimeout(function () { if (fx.buffer && !muted) start(fx); }, 300); return; } /* first tap: still decoding */
    start(fx);
  }
  function start(fx) {
    if (fx.node) { try { fx.node.stop(); } catch (e) { /* already ended */ } }
    var g = ctx.createGain(); g.gain.value = fx.volume; g.connect(master);
    fx.node = ctx.createBufferSource(); fx.node.buffer = fx.buffer; fx.node.connect(g); fx.node.start();
  }

  /* Soft wind noise while the candle button is held. */
  var windGain = null;
  function wind(on) {
    if (!ctx || (!on && !windGain)) return;
    if (!windGain) {
      var buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(); src.buffer = buf; src.loop = true;
      f.type = "bandpass"; f.frequency.value = 700; f.Q.value = 0.6;
      windGain = ctx.createGain(); windGain.gain.value = 0;
      src.connect(f); f.connect(windGain); windGain.connect(master); src.start();
    }
    windGain.gain.setTargetAtTime(on ? 0.07 : 0, ctx.currentTime, 0.06);
  }

  /* ---------- Controls ---------- */
  function setMuted(m) {
    muted = m;
    if (master) master.gain.value = m ? 0 : 1;
    Object.keys(effects).forEach(function (name) { if (m && effects[name].fallback) effects[name].fallback.pause(); });
    sync();
  }
  function init(button) {
    btn = button;
    addTrack("intro", false); addTrack("music", true);
    addEffect("confetti"); addEffect("candles");
    btn.addEventListener("click", function () { setMuted(!muted); U.toast(muted ? "Music off" : "Music on 🎶"); });
    /* "click", not "pointerdown": the start of a touch does not count as permission to play sound.
       Effects are unlocked before the tapped button reacts (capture), tracks after it, when the screen has settled. */
    var app = document.getElementById("app");
    app.addEventListener("click", openContext, true); document.addEventListener("keydown", openContext, true);
    app.addEventListener("click", sync); document.addEventListener("keydown", sync);
    showState();
  }

  window.Sound = { init: init, preload: preload, track: track, play: play, wind: wind, duck: function (on) { ducked = on; sync(); } };
})();
