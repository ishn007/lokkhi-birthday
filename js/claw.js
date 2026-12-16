/* Working claw machine. Catch a capsule to reveal one reason. Controls: stick (touch/drag), arrow keys, GRAB / Space. */
window.initClaw = function (root, o) {
  var $ = function (s) { return root.querySelector(s); };
  var glass = $("#glass"), claw = $("#claw"), rope = $("#rope"), prizesEl = $("#prizes"), listEl = $("#reasons"), foundTxt = $("#foundTxt"), score = $("#score"),
    statusEl = $("#status"), grabBtn = $("#grab"), joy = $("#joy"), knob = $("#knob"), card = $("#revealCard"), cardTxt = $("#revealTxt"), panel = root.querySelector(".love-panel");
  var R = o.reasons, N = R.length, esc = U.esc;
  var CHUTE_X = 0.85, HOME_X = 0.12, MINX = 0.08, MAXX = 0.92;
  var W = 0, H = 0, prizes = [], found = 0, x = HOME_X, drop = 0, mode = "idle", t = 0, carry = null, isActive = false, raf = 0, last = 0, joyX = 0, keys = {}, cardT = 0, finished = false;
  var showAll;

  function measure() { W = glass.clientWidth; H = glass.clientHeight; }
  function say(m) { statusEl.textContent = m; }
  function prizeH() { return W * 0.135 * 72 / 60; }
  function maxDrop() { return H * 0.43; }
  function clawTip() { return H * 0.07 + drop + W * 0.18 * 100 / 80 * 0.8; }

  function build() {
    prizesEl.innerHTML = ""; prizes = [];
    for (var i = 0; i < N; i++) {
      var px = N === 1 ? .4 : 0.075 + (0.6 / (N - 1)) * i + ((i * 37) % 7 - 3) * 0.003, row = i % 2;
      var el = document.createElement("div"); el.className = "prize"; el.style.left = (px * 100) + "%"; el.style.zIndex = row ? 3 : 4;
      var a = document.createElement("span"); a.className = "art"; a.innerHTML = o.art.capsule(i); el.appendChild(a); prizesEl.appendChild(el);
      prizes.push({ el: el, i: i, x: px, row: row, top: 0, caught: false });
    }
    layoutPrizes();
  }
  function layoutPrizes() { prizes.forEach(function (p) { if (!p.held && !p.falling) p.top = H * (1 - (p.row ? 0.135 : 0.075)) - prizeH(); p.el.style.top = p.top + "px"; }); }

  function renderList() {
    var h = "";
    for (var k = 0; k < N; k++) {
      var f = o.list && o.list[k];
      h += f ? '<li class="c' + (k % 4) + (f.fresh ? " pop" : "") + '"><span class="cap">' + o.art.capsule(f.cap) + "</span><span>" + esc(f.text) + "</span></li>"
        : '<li class="locked"><span class="cap">' + o.art.capsule(k) + "</span><span>Reason " + (k + 1) + " is still hidden…</span></li>";
    }
    listEl.innerHTML = h; if (o.list) o.list.forEach(function (f) { f.fresh = false; });
    foundTxt.textContent = found + " of " + N + " found"; score.textContent = found + "/" + N;
    if (!showAll) { showAll = document.createElement("button"); showAll.className = "ghost-btn"; showAll.style.cssText = "margin-top:12px;width:100%;justify-content:center;font-size:13px"; showAll.textContent = "Show every reason"; showAll.addEventListener("click", revealAll); panel.appendChild(showAll); }
    showAll.style.display = found >= N ? "none" : "";
  }

  function catchPrize(p) {
    p.caught = true; var text = R[found]; o.list = o.list || []; o.list.push({ text: text, cap: p.i, fresh: true }); found++;
    cardTxt.textContent = text; card.classList.add("show"); clearTimeout(cardT); cardT = setTimeout(function () { card.classList.remove("show"); }, 3000);
    p.el.style.transition = "opacity .5s, transform .5s"; p.el.style.opacity = 0; p.el.style.transform = "translate(-50%,0) scale(.6)";
    setTimeout(function () { p.el.remove(); }, 600);
    renderList(); var r = glass.getBoundingClientRect(); o.burst(r.left + r.width * CHUTE_X, r.top + r.height * .8, 26, .7);
    if (found >= N) { finished = true; say("You found every reason!"); var rr = glass.getBoundingClientRect(); setTimeout(function () { o.burst(rr.left + rr.width / 2, rr.top + rr.height / 2, 100, 1.1); }, 400); o.onComplete && o.onComplete(); } else say("Got one! " + (N - found) + " to go 💗");
  }
  function revealAll() {
    prizes.forEach(function (p) { if (!p.caught) { p.caught = true; p.el.remove(); } }); o.list = R.map(function (t, k) { return { text: t, cap: k, fresh: false }; }); found = N; finished = true; dropCarried(); renderList(); say("You found every reason!"); o.onComplete && o.onComplete();
  }

  /* The list is complete: let go of any prize on the way and send the claw home. */
  function dropCarried() {
    carry = null; claw.classList.remove("closed"); grabBtn.disabled = true;
    if (mode === "drop" || mode === "close") mode = "lift"; else if (mode === "haul" || mode === "release") mode = "return";
  }

  function startGrab() { if (mode !== "idle" || finished) return; mode = "drop"; grabBtn.disabled = true; claw.classList.remove("closed"); say("Going down…"); loop(); }
  function step(dt) {
    var dir;
    if (mode === "idle") {
      dir = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0) + joyX; dir = Math.max(-1, Math.min(1, dir));
      x = Math.max(MINX, Math.min(MAXX, x + dir * 0.55 * dt));
    } else if (mode === "drop") { drop += maxDrop() * dt / 0.85; if (drop >= maxDrop()) { drop = maxDrop(); mode = "close"; t = 0; claw.classList.add("closed"); }
    } else if (mode === "close") { t += dt; if (t > 0.45) {
        var best = null, bd = 1; prizes.forEach(function (p) { if (p.caught) return; var d = Math.abs(p.x - x); if (d < bd) { bd = d; best = p; } });
        if (best && bd < 0.06) { carry = best; carry.held = true; carry.el.style.zIndex = 5; carry.el.style.left = x * 100 + "%"; say("Got it! Hold on…"); }
        mode = "lift"; }
    } else if (mode === "lift") { drop -= maxDrop() * dt / 1.0; if (drop <= 0) { drop = 0; if (carry) mode = "haul"; else if (finished) mode = "return"; else { mode = "idle"; claw.classList.remove("closed"); grabBtn.disabled = false; say("So close! Try again"); } }
    } else if (mode === "haul") { x += Math.sign(CHUTE_X - x) * Math.min(Math.abs(CHUTE_X - x), 0.5 * dt); if (Math.abs(CHUTE_X - x) < .003) { mode = "release"; t = 0; claw.classList.remove("closed"); carry.held = false; carry.falling = true; carry.fromTop = carry.top; }
    } else if (mode === "release") { t += dt; var k = Math.min(1, t / 0.5); carry.top = carry.fromTop + (H * 0.97 - prizeH() - carry.fromTop) * k * k; if (t >= 0.5) { var c = carry; carry = null; c.falling = false; catchPrize(c); mode = "return"; }
    } else if (mode === "return") { x += Math.sign(HOME_X - x) * Math.min(Math.abs(HOME_X - x), 0.6 * dt); if (Math.abs(HOME_X - x) < .003) { mode = "idle"; grabBtn.disabled = finished; if (!finished) say("Slide the stick, then press GRAB"); } }
    if (carry && carry.held) { carry.top = clawTip() - prizeH() * 0.28; carry.el.style.left = x * 100 + "%"; }
  }
  function draw() {
    claw.style.left = x * 100 + "%"; claw.style.top = (H * 0.07 + drop) + "px"; rope.style.height = drop + "px";
    if (carry) carry.el.style.top = carry.top + "px";
  }
  function loop() { if (raf || !isActive) return; last = performance.now(); raf = requestAnimationFrame(frame); }
  function frame(ts) {
    var dt = Math.min(0.04, (ts - last) / 1000); last = ts; step(dt); draw();
    var busy = mode !== "idle" || joyX || keys.ArrowLeft || keys.ArrowRight || keys.a || keys.d;
    raf = isActive && busy ? requestAnimationFrame(frame) : 0;
  }

  /* stick */
  function joyMove(e) { var r = joy.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 8), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2 - 8); dx = Math.max(-1, Math.min(1, dx)); dy = Math.max(-1, Math.min(1, dy)); joyX = Math.abs(dx) < .18 ? 0 : dx; knob.style.transform = "translate(" + dx * 18 + "px," + dy * 12 + "px)"; loop(); }
  var joyDown = false;
  joy.addEventListener("pointerdown", function (e) { joyDown = true; joy.setPointerCapture(e.pointerId); joyMove(e); });
  joy.addEventListener("pointermove", function (e) { if (joyDown) joyMove(e); });
  ["pointerup", "pointercancel"].forEach(function (n) { joy.addEventListener(n, function () { joyDown = false; joyX = 0; knob.style.transform = ""; }); });
  grabBtn.addEventListener("click", startGrab);
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); layoutPrizes(); draw(); }).observe(glass);

  function reset() {
    cancelAnimationFrame(raf); raf = 0; found = 0; o.list = []; x = HOME_X; drop = 0; mode = "idle"; carry = null; finished = false; joyX = 0; keys = {};
    claw.classList.remove("closed"); card.classList.remove("show"); grabBtn.disabled = false; say("Slide the stick, then press GRAB");
    measure(); build(); renderList(); draw();
  }
  reset();
  return {
    reset: reset,
    active: function (a) { isActive = a; if (a) { measure(); layoutPrizes(); draw(); loop(); } else { keys = {}; joyX = 0; } },
    key: function (k, e, down) {
      var kk = k.length === 1 ? k.toLowerCase() : k;
      if (kk === " ") e.preventDefault(); /* otherwise Space also presses the focused button, such as Next */
      if (kk === "ArrowLeft" || kk === "ArrowRight" || kk === "a" || kk === "d") { keys[kk] = down; if (down) loop(); return true; }
      if (down && (kk === " " || kk === "ArrowDown") && !e.repeat) { startGrab(); return true; }
      return kk === " ";
    },
  };
};
