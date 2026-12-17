/* Boot: build the scenes, the bottom dock, keyboard + resize handling, and navigation. */
(function () {
  var CFG = window.SITE, S = window.SCENES, $ = U.$, $$ = U.$$, IC = window.ICONS;
  var stage = $("#stage"), dock = $("#dock"), cur = -1, TOTAL = S.length - 1;

  U.initConfetti(); Sound.init($("#musicBtn"));
  $("#brand").appendChild(ART.art("logo"));
  S.forEach(function (s) {
    var sec = document.createElement("section"); sec.className = "scene " + s.id; sec.dataset.id = s.id;
    sec.innerHTML = '<div class="bg bg-' + s.bg + '"></div>' + s.build(); stage.appendChild(sec); window.hydrate(sec); s.root = sec;
  });
  S.forEach(function (s) { if (s.mount) s.mount(s.root); });

  /* dock */
  var dots = S.slice(1).map(function () { return "<i></i>"; }).join("");
  dock.innerHTML = '<button class="dock-btn prev" id="dPrev" aria-label="Previous">' + IC.left + '</button>' +
    '<div class="dock-mid"><span class="dock-label" id="dLabel"></span><span class="dock-dots" id="dDots">' + dots + '</span>' +
    '<span class="dock-icons" id="dIcons">' + S.slice(1).map(function (s, i) { return '<button data-i="' + i + '" aria-label="' + s.label + '" title="' + s.label + '">' + s.icon + "</button>"; }).join("") + "</span></div>" +
    '<span class="dock-count" id="dCount"></span><button class="dock-btn next" id="dNext" aria-label="Next">' + IC.right + "</button>";
  $("#dPrev").addEventListener("click", function () { go(cur - 1); });
  $("#dNext").addEventListener("click", function () { go(cur + 1); });
  $$("#dIcons button").forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.i); }); });

  function updateDock() {
    var s = S[cur + 1]; $("#dLabel").textContent = s.label; $("#dCount").textContent = (cur + 1) + "/" + TOTAL;
    $$("#dDots i").forEach(function (d, i) { d.className = i < cur ? "done" : i === cur ? "on" : "todo"; });
    $$("#dIcons button").forEach(function (b, i) { b.className = i === cur ? "on" : i > cur ? "todo" : ""; });
    $("#dPrev").disabled = cur < 0; $("#dNext").disabled = cur >= TOTAL - 1;
  }
  function go(n) {
    n = Math.max(-1, Math.min(TOTAL - 1, n));
    if (n === cur || (cur < 0 && U.locked())) return; /* nothing opens before the countdown ends */
    var a = S[cur + 1],
      b = S[n + 1];
    cur = n; if (n >= 0) U.loadRest();
    a.root.classList.remove("active");
    if (a.leave) a.leave(a.root);
    b.root.classList.add("active");
    if (b.enter) b.enter(b.root);
    document.body.classList.toggle("started", n >= 0);
    updateDock();
    var sc = $(".sc-in", b.root);
    if (sc) sc.scrollTop = 0;
  }
  function restart() { S.forEach(function (s) { if (s.root._reset) s.root._reset(); }); go(0); }
  window.App = { go: go, next: function () { go(cur + 1); }, prev: function () { go(cur - 1); }, restart: restart, get index() { return cur; } };

  /* intro gate */
  $("#openGift").addEventListener("click", function () {
    var r = U.remaining(), btn = this;
    if (U.locked()) {
      btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
      U.toast("Not yet… your gift opens in " + r.d + (r.d === 1 ? " day " : " days ") + r.h + " hours 💝", 3200); return;
    }
    U.burst(innerWidth / 2, innerHeight * .6, 60, 1); go(0);
  });

  /* keys */
  function activeScene() { return S[cur + 1]; }
  addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var sc = activeScene(), r = sc && sc.root;
    if (r && r._key && r._key(e.key, e, true)) return;
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (cur >= 0 && e.key === "ArrowRight") go(cur + 1); else if (cur >= 0 && e.key === "ArrowLeft") go(cur - 1);
  });
  addEventListener("keyup", function (e) { var sc = activeScene(), r = sc && sc.root; if (r && r._keyup) r._keyup(e.key, e); });
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { S.forEach(function (s) { if (s.root._resize) s.root._resize(); }); }, 120); });

  /* start */
  U.afterFirst($$("img", S[0].root));
  function showIntro() { S[0].root.classList.add("active"); S[0].enter(S[0].root); }
  /* The welcome screen is one big button. Its tap is what lets the browser play the birthday tune. */
  function welcome() {
    var W = CFG.welcome, el = document.createElement("button"); el.id = "welcome"; el.className = "welcome";
    el.innerHTML = '<span class="w-art"></span><span class="w-title">' + U.esc(W.title) + '</span><span class="w-line">' + U.esc(W.line) + "</span>" +
      (W.button ? '<span class="w-btn">' + U.esc(W.button) + "</span>" : "");
    $(".w-art", el).appendChild(ART.art("gifts"));
    el.addEventListener("click", function () {
      if (el.classList.contains("bye")) return;
      el.classList.add("bye"); showIntro();
      setTimeout(function () { el.remove(); }, 700);
    });
    $("#app").appendChild(el);
  }
  updateDock();
  var m = location.hash.match(/preview-?(\d+)/i);
  if (m || !(CFG.welcome.title || CFG.welcome.line)) showIntro(); else welcome();
  if (m) go(+m[1]);
})();
