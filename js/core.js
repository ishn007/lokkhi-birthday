/* Shared helpers: DOM, placeholders, confetti, toast, countdown. Sound is in audio.js. */
(function () {
  var CFG = window.SITE;
  if (!CFG) {
    document.getElementById("stage").innerHTML = '<p class="config-error">js/config.js has a typing mistake, often a missing comma or quote. Check your last edit.</p>';
    throw new Error("js/config.js could not be read");
  }

  /* Anything missing from config.js gets a harmless empty value, so removing a line cannot blank the site.
     Scenes with nothing to show are left out (see "empty" in scenes.js). */
  function fill(target, defaults) {
    Object.keys(defaults).forEach(function (k) {
      var d = defaults[k];
      if (target[k] == null) target[k] = d;
      else if (d && typeof d === "object" && !Array.isArray(d)) fill(target[k], d);
    });
  }
  fill(CFG, {
    herName: "", fromName: "", age: "", heroDateLabel: "", boothStamp: "", mapTiles: "", mapAttribution: "",
    welcome: { title: "", line: "", button: "" }, hero: { script: "", line: "" }, photos: { hero: [], letter: "", story: [], booth: [] },
    letter: { greeting: "", paragraphs: [], signature: "" }, reasons: [], story: { chapters: [] }, wishes: [], places: [],
    ourDate: { iso: "", label: "", place: "" }, song: { title: "", artist: "", script: "", youtubeId: "" },
  });
  if (isNaN(new Date(CFG.unlockAt))) console.warn("config.js: unlockAt is not a valid date, so the gift is open now");
  if (CFG.ourDate.iso && isNaN(new Date(CFG.ourDate.iso))) console.warn("config.js: ourDate.iso is not a valid date");

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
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
  /* Intro photos (first = true) load at once. The others wait for loadRest(), so they do not slow the first screen down. */
  var restReady = false;
  function img(src, i, cls, alt, first) { return '<img class="' + (cls || "") + '" ' + (first || restReady ? "src" : "data-src") + '="' + esc(src) + '" data-ph="' + i + '" alt="' + esc(alt || "") + '" draggable="false">'; }
  function loadRest() {
    if (restReady) return;
    restReady = true; Sound.preload();
    $$("img[data-src]").forEach(function (m) { m.src = m.dataset.src; m.removeAttribute("data-src"); });
  }
  function afterFirst(images) {
    function check() { if (images.every(function (m) { return m.complete; })) loadRest(); }
    images.forEach(function (m) { m.addEventListener("load", check); m.addEventListener("error", check); });
    check();
    setTimeout(loadRest, 6000); /* very slow connection: do not wait longer */
  }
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
  var cv, cx, W, H, DPR, parts = [], rainOn = false, running = false, lastT = 0;
  var CALM = window.matchMedia("(prefers-reduced-motion: reduce)"); /* phone setting "Reduce motion": small bursts, no falling confetti */
  var COL = ["#f48fb1", "#c9b6f0", "#9ad8b0", "#ffd36e", "#f26d6d", "#8fc3f5", "#fff"];
  function size() { DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  function spawn(p) { p.col = COL[(Math.random() * COL.length) | 0]; p.w = 6 + Math.random() * 6; p.h = 3 + Math.random() * 4; p.rot = Math.random() * 6.28; p.vr = (Math.random() - .5) * .3; p.round = Math.random() < .25; parts.push(p); }
  function burst(x, y, n, power) {
    n = n || 70; power = power || 1; Sound.play("confetti");
    if (CALM.matches) n = Math.ceil(n / 4);
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (3 + Math.random() * 8) * power; spawn({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * power, g: .22, life: 80 + Math.random() * 70, a: 1 }); }
    kick();
  }
  function rain(on) { rainOn = on && !CALM.matches; if (rainOn) kick(); }
  function kick() { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(tick); } }
  /* f: how many 60 Hz frames have passed, so the speed is the same on 60, 90 and 120 Hz screens. */
  function tick(now) {
    var f = Math.max(0, Math.min(3, (now - lastT) / (1000 / 60))); lastT = now;
    cx.clearRect(0, 0, W, H);
    if (rainOn && parts.length < 60 && Math.random() < .3 * f) spawn({ x: Math.random() * W, y: -12, vx: (Math.random() - .5) * .8, vy: .9 + Math.random() * 1.2, g: 0, life: 9999, a: .75, amb: 1 });
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.vy += p.g * f; p.vx *= p.amb ? 1 : Math.pow(.985, f); p.x += (p.vx + (p.amb ? Math.sin(p.y / 28 + p.rot) * .5 : 0)) * f; p.y += p.vy * f; p.rot += p.vr * f; p.life -= f;
      if (p.life < 30) p.a = Math.max(0, p.life / 30) * .9;
      if (p.life <= 0 || p.y > H + 20) { parts.splice(i, 1); continue; }
      cx.save(); cx.globalAlpha = p.a; cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.col;
      if (p.round) { cx.beginPath(); cx.arc(0, 0, p.h / 1.4, 0, 6.28); cx.fill(); } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cx.restore();
    }
    if (parts.length || rainOn) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, W, H); }
  }
  function initConfetti() { cv = $("#confetti"); cx = cv.getContext("2d"); size(); addEventListener("resize", size); }

  /* Countdown maths */
  function remaining() {
    var ms = new Date(CFG.unlockAt).getTime() - Date.now();
    if (isNaN(ms)) ms = 0;
    var done = ms <= 0; ms = Math.max(0, ms);
    var s = Math.floor(ms / 1000);
    return { done: done, d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function previewMode() { return !CFG.lockUntilUnlock || /preview/i.test(location.hash + location.search); }

  function locked() { return !remaining().done && !previewMode(); }

  window.U = { $: $, $$: $$, esc: esc, isDesktop: isDesktop, pad: pad, PH: PH, img: img, loadRest: loadRest, afterFirst: afterFirst, toast: toast, burst: burst, rain: rain, initConfetti: initConfetti, remaining: remaining, locked: locked };
})();
