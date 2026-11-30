/* The ten scenes (plus the intro). Each scene: build() -> HTML, mount(root) wires it up, enter()/leave() run on show/hide. */
(function () {
  var CFG = window.SITE, A = window.ART, $ = U.$, $$ = U.$$, esc = U.esc, img = U.img;
  var I = function (p, w) { return '<svg viewBox="0 0 24 24" width="' + (w || 18) + '" height="' + (w || 18) + '" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>"; };
  var IC = {
    up: I('<path d="M6 15l6-6 6 6"/>'), left: I('<path d="M15 5l-7 7 7 7"/>'), right: I('<path d="M9 5l7 7-7 7"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    game: I('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="18" cy="13.5" r=".6"/>', 19),
    list: I('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>', 19),
    wind: I('<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/>'), play: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    gift: I('<rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 1 1 0 5"/>', 19),
    cal: I('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>', 15), pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    heart: '<svg viewBox="0 0 100 100"><path d="' + A.HEART + '" fill="currentColor"/></svg>', expand: I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), redo: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  };
  var SCENES = [], stageEl;
  function art(name, extra) { return '<span data-art="' + name + '" ' + (extra || "") + "></span>"; }
  function para(t) {
    return esc(t)
      .replace(
        /\[drop\]([\s\S]*?)\[\/drop\]/g,
        '<span class="drop-text">$1</span>',
      )
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  /* ===================== INTRO ===================== */
  var digits = String(CFG.age).split("");
  var intro = {
    id: "intro",
    label: "",
    icon: "",
    bg: "intro",
    build: function () {
      var P = CFG.photos.hero;
      return (
        '<div class="sc-in center">' +
        '<span class="date-pill reveal">' +
        IC.cal +
        CFG.heroDateLabel +
        "</span>" +
        '<h1 class="title reveal" style="--d:60">Happy birthday, <b class="nm">' +
        esc(CFG.herName) +
        "<i>!</i></b></h1>" +
        '<p class="sub reveal" style="--d:120">' +
        CFG.hero.script +
        '</p><p class="line reveal" style="--d:160">' +
        esc(CFG.hero.line) +
        "</p>" +
        '<div class="hero-stage reveal" style="--d:220"><div class="digit d1">' +
        digits[0] +
        '</div><div class="digit d2">' +
        (digits[1] || "") +
        "</div>" +
        '<div class="hero-cake">' +
        art("cake", 'data-flames="1"') +
        "</div>" +
        [0, 1, 2, 3]
          .map(function (i) {
            return (
              '<div class="polaroid p' +
              (i + 1) +
              '">' +
              img(P[i], i + 1, "", "") +
              "</div>"
            );
          })
          .join("") +
        "</div>" +
        '<div class="count-wrap reveal" style="--d:300"><div class="cw"><span class="eyebrow">Counting down</span><div class="count" id="count"><div><b>00</b><span>Days</span></div><div><b>00</b><span>Hours</span></div><div><b>00</b><span>Min</span></div><div><b>00</b><span>Sec</span></div></div></div>' +
        '<button class="cta" id="openGift">' +
        IC.gift +
        "Open my gift</button></div></div>"
      );
    },
    // mount: function (root) { tickCount(); root._t = setInterval(tickCount, 1000); },
    // enter: function () { U.rain(true); }, leave: function () { U.rain(false); },
    mount: function (root) {
      tickCount();
      root._t = setInterval(tickCount, 1000);

      var introAudio = new Audio("assets/audio/twisterium-happy-birthday.mp3");
      introAudio.loop = true;
      introAudio.volume = 0.5;
      introAudio.preload = "auto";

      var startIntroMusic = function () {
        if (introAudio.paused) {
          introAudio.play().catch(function (err) {
            console.warn("Intro music failed:", err);
          });
        }
      };

      root.addEventListener("pointerdown", startIntroMusic, {
        once: true,
        capture: true,
      });

      root._stopIntroAudio = function () {
        introAudio.pause();
        introAudio.currentTime = 0;
      };
    },

    enter: function () {
      U.rain(true);
    },

    leave: function (root) {
      U.rain(false);
      if (root._stopIntroAudio) root._stopIntroAudio();
    },
  };
  function tickCount() {
    var r = U.remaining(), el = $("#count"); if (!el) return;
    var b = el.querySelectorAll("b"), v = [r.d, r.h, r.m, r.s];
    for (var i = 0; i < 4; i++) b[i].textContent = U.pad(v[i]);
    var btn = $("#openGift"); if (btn) btn.classList.toggle("locked", !r.done && !U.previewMode());
  }

  /* ===================== 1 LETTER ===================== */
  var letter = {
    id: "letter", label: "The letter", icon: "💌", bg: "letter",
    build: function () {
      var L = CFG.letter;
      return '<div class="sc-in"><div class="env-wrap" data-state="closed">' +
        '<div class="envelope back"><div class="env-back"></div></div>' +
        '<article class="letter-card"><div class="lc-head"><div><span class="eyebrow">Open the envelope</span><h2>A letter for you</h2></div>' +
        '<div class="lc-btns"><button class="chip-btn" data-act="toggle" aria-label="Open or close the letter"><span class="chev">' + IC.up + '</span></button><button class="chip-btn" data-act="close" aria-label="Close the letter">' + IC.x + "</button></div></div>" +
        '<div class="lc-body"><div class="hi">' + esc(L.greeting) + "</div>" + L.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        '<div class="polaroid-big">' + img(CFG.photos.letter, 0, "", "") + '</div><div class="sign">' + esc(L.signature) + "</div></div></article>" +
        '<div class="envelope front"><div class="env-front"><i class="fl"></i><i class="fr"></i><i class="fb"></i><i class="ft"></i></div>' +
        '<button class="seal" aria-label="Open the letter">' + '<svg viewBox="0 0 100 100"><path d="' + A.HEART + '" fill="#ffd6dd" fill-opacity=".85"/></svg></button>' +
        '<span class="pull-hint">⌃ PULL UP TO READ</span></div></div></div>';
    },
    mount: function (root) {
      var wrap = $(".env-wrap", root), body = $(".lc-body", root);
      function set(s) { wrap.dataset.state = s; if (s === "closed") body.scrollTop = 0; if (s === "open") U.burst(innerWidth / 2, innerHeight * .55, 26, .7); }
      $(".seal", root).addEventListener("click", function () { set("open"); });
      $(".pull-hint", root).addEventListener("click", function () { set("open"); });
      $(".letter-card", root).addEventListener("click", function () { if (wrap.dataset.state === "closed") set("open"); });
      $('[data-act="toggle"]', root).addEventListener("click", function (e) { e.stopPropagation(); set(wrap.dataset.state === "open" ? "closed" : "open"); });
      $('[data-act="close"]', root).addEventListener("click", function (e) { e.stopPropagation(); set("closed"); });
      var y0 = null;
      wrap.addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
      wrap.addEventListener("touchend", function (e) { if (y0 === null) return; var dy = e.changedTouches[0].clientY - y0; y0 = null; if (dy < -45 && wrap.dataset.state === "closed") set("open"); }, { passive: true });
      root._reset = function () { set("closed"); };
    },
    leave: function (root) { root._reset(); },
  };

  /* ===================== 2 WHAT I LOVE (claw) ===================== */
  var love = {
    id: "love", label: "What I love", icon: "🧸", bg: "love",
    build: function () {
      return '<div class="sc-in"><div class="love-grid" data-view="game">' +
        '<div class="love-head card m-only reveal"><h2>What I love about you</h2><div class="seg"><button data-v="game" class="on" aria-label="Show the game">' + IC.game + '</button><button data-v="list" aria-label="Show the list">' + IC.list + "</button></div></div>" +
        '<div class="love-panel card reveal" style="--d:80"><div class="d-only"><span class="eyebrow">Catch every reason</span><h2 class="title" style="font-size:clamp(34px,3.6vw,50px);margin:6px 0 14px">What I love about you</h2></div>' +
        '<div class="found-bar"><span class="ic">' + A.capsule(0).replace("<svg", '<svg style="width:100%;height:100%"') + '</span><span class="txt" id="foundTxt">0 of ' + CFG.reasons.length + ' found</span><button class="back" id="backGame">' + IC.expand + 'Back to the game</button></div>' +
        '<ul class="reasons" id="reasons"></ul></div>' +
        '<div class="machine-col reveal" style="--d:120"><div class="machine"><div class="m-arch"><div class="bulbs" id="bulbs"></div></div><div class="m-sign">♥ Love prizes ♥</div>' +
        '<div class="m-body"><div class="glass" id="glass"><svg class="neon" viewBox="0 0 100 90"><path d="' + A.HEART + '" transform="translate(0 -2)" fill="none" stroke="#ff4f78" stroke-width="5" stroke-linejoin="round"/></svg>' +
        '<div class="rail"></div><div class="claw" id="claw"><div class="rope" id="rope"></div>' + A.claw() + '</div><div class="pit"></div><div id="prizes"></div>' +
        '<div class="chute"><span class="heart">♥</span></div><div class="reveal-card" id="revealCard"><small>YOU CAUGHT A REASON</small><span id="revealTxt"></span></div></div>' +
        '<div class="m-panel"><div class="stick"><i class="base"></i></div><div class="btn-d"></div></div>' +
        '<div class="m-display"><div class="slot"><i>♥</i></div><div class="score"><span>♥</span>&nbsp;<b id="score">0/' + CFG.reasons.length + "</b></div></div></div>" +
        '<div class="m-feet"><i></i><i></i></div></div>' +
        '<div class="ctrl"><div class="joy" id="joy"><span class="arr u">▲</span><span class="arr d">▼</span><span class="arr l">◀</span><span class="arr r">▶</span><div class="knob" id="knob"></div></div>' +
        '<div class="status" id="status">Slide the stick, then press GRAB</div><button class="grab" id="grab">GRAB</button></div>' +
        '<div class="kbd"><kbd>←</kbd> <kbd>→</kbd> move &nbsp;·&nbsp; <kbd>Space</kbd> grab</div></div></div></div>';
    },
    mount: function (root) {
      var grid = $(".love-grid", root), bulbs = $("#bulbs", root);
      for (var i = 0; i < 13; i++) { var t = i / 12, b = document.createElement("i"); b.style.left = (4 + t * 92) + "%"; b.style.top = (Math.sin(t * Math.PI) * -34 + 36) + "%"; b.style.animationDelay = (i % 2 ? "-1s" : "0s"); bulbs.appendChild(b); }
      function view(v) { grid.dataset.view = v; $$(".seg button", root).forEach(function (x) { x.classList.toggle("on", x.dataset.v === v); }); }
      $$(".seg button", root).forEach(function (b) { b.addEventListener("click", function () { view(b.dataset.v); }); });
      $("#backGame", root).addEventListener("click", function () { view("game"); });
      root._claw = window.initClaw(root, {
        reasons: CFG.reasons, art: A, toast: U.toast, burst: U.burst,
        onComplete: function () { if (!U.isDesktop()) setTimeout(function () { view("list"); }, 1700); },
      });
      root._key = function (k, e) { return root._claw.key(k, e, true); };
      root._keyup = function (k, e) { return root._claw.key(k, e, false); };
      root._reset = function () { view("game"); root._claw.reset(); };
    },
    enter: function (root) { root._claw.active(true); }, leave: function (root) { root._claw.active(false); },
  };

  /* ===================== 3 OUR STORY ===================== */
  var story = {
    id: "story", label: "Our story", icon: "📖", bg: "story",
    build: function () {
      return '<div class="sc-in"><div class="s-head reveal"><span class="eyebrow">Chapter by chapter</span><h2>Our story</h2></div>' +
        '<div class="book reveal" style="--d:80"><div class="book-in" id="bookIn"></div></div>' +
        '<div class="pager reveal" style="--d:140"><button class="round-btn" id="pgPrev" aria-label="Previous page">' + IC.left + '</button><span class="pill"><span class="dots" id="pgDots"></span><span id="pgNum"></span></span><button class="round-btn" id="pgNext" aria-label="Next page">' + IC.right + '</button><span class="hint">turn the page</span></div></div>';
    },
    mount: function (root) {
      var idx = 0, last = -1, bookIn = $("#bookIn", root);
      function pages() { return U.isDesktop() ? CFG.story.pages : CFG.story.phonePages; }
      function paths(p) { var a = p.photos || (p.photo != null ? [CFG.photos.story[p.photo] || ""] : []); return a.slice(0, 3); }
      // function one(src, k, p) { var ph = CFG.photos.story.indexOf(src); return '<div class="pg-photo' + (k != null ? " pc" + k : "") + '"><i class="tape t1"></i><i class="tape t2"></i>' + img(src, (ph < 0 ? (k || 0) : ph) + 1, "", "") + (p.caption && (k == null || k === p._last) ? '<div class="cap">' + esc(p.caption) + "</div>" : "") + "</div>"; }
      // function photosHTML(p, cls) { var a = paths(p); if (a.length < 2) return a.length ? one(a[0], null, p) : ""; p = { caption: p.caption, _last: a.length - 1 }; return '<div class="' + cls + ' n' + a.length + '">' + a.map(function (s, k) { return one(s, k, p); }).join("") + "</div>"; }
      // function artHTML(p) {
      //   if (p.art === "photo") return photosHTML(p, "pg-collage");
      //   if (p.art === "balloons") return '<div class="pg-art" style="background:#ffe6c2">' + art("balloons") + "</div>";
      //   if (p.art === "cake") return '<div class="pg-art" style="background:#fbc0bb">' + art("cake", "") + "</div>";
      //   return "";
      // }
      function one(src, k, p) {
        var ph = CFG.photos.story.indexOf(src);
        var caption = p.captions
          ? p.captions[k == null ? 0 : k]
          : p.caption && (k == null || k === p._last)
            ? p.caption
            : "";

        return (
          '<div class="pg-photo' +
          (k != null ? " pc" + k : "") +
          '"><i class="tape t1"></i><i class="tape t2"></i>' +
          img(src, (ph < 0 ? k || 0 : ph) + 1, "", "") +
          (caption ? '<div class="cap">' + esc(caption) + "</div>" : "") +
          "</div>"
        );
      }

      function photosHTML(p, cls) {
        var a = paths(p);
        if (a.length < 2) return a.length ? one(a[0], null, p) : "";
        p = { caption: p.caption, captions: p.captions, _last: a.length - 1 };
        return (
          '<div class="' +
          cls +
          " n" +
          a.length +
          '">' +
          a
            .map(function (s, k) {
              return one(s, k, p);
            })
            .join("") +
          "</div>"
        );
      }
      function render(dir) {
        var P = pages(), n = P.length; idx = Math.max(0, Math.min(idx, n - 1)); var p = P[idx], d = U.isDesktop(), h = "";
        if (d) h += '<div class="page-l page-anim">' + artHTML(p) + "</div>";
        h += '<div class="page-r page-anim">' + (!d && p.sticker ? '<span class="sticker">' + art(p.sticker) + "</span><i class=\"ribbon\"></i>" : "") +
          '<div class="chap">' + esc(p.title) + "</div>";
        if (d && p.end) h += '<div class="mini-map">' + art("map") + '</div><div class="page-end" style="text-align:center">' + esc(p.text) + " ♥</div>";
        else h += (!d && paths(p).length ? '<div class="pg-photo-m' + (paths(p).length > 1 ? " multi" : "") + '">' + photosHTML(p, "pg-collage-m") + "</div>" : "") + (p.text ? '<div class="page-text' + (p.drop ? " drop" : "") + '">' + para(p.text) + "</div>" : "") + (!d && p.map ? '<div class="mini-map">' + art("map") + "</div>" : "") + (p.end ? '<div class="page-end">' + esc(p.end) + "</div>" : "");
        h += '<span class="page-no">' + (idx + 1) + "</span></div>";
        bookIn.innerHTML = h; hydrate(bookIn); if (dir !== 0 && !d) { var sc = $(".sc-in", root); if (sc) sc.scrollTop = 0; }
        $("#pgDots", root).innerHTML = P.map(function (_, i) { return "<i" + (i === idx ? ' class="on"' : "") + "></i>"; }).join("");
        $("#pgNum", root).textContent = "Page " + (idx + 1) + " of " + n;
        $("#pgPrev", root).disabled = idx === 0; $("#pgNext", root).disabled = idx === n - 1;
      }
      $("#pgPrev", root).addEventListener("click", function () { idx--; render(1); });
      $("#pgNext", root).addEventListener("click", function () { idx++; render(1); });
      root._key = function (k) { if (k === "ArrowLeft" && idx > 0) { idx--; render(); return true; } if (k === "ArrowRight" && idx < pages().length - 1) { idx++; render(); return true; } return false; };
      root._resize = function () { var m = U.isDesktop(); if (m !== last) { last = m; idx = 0; render(); } };
      root._reset = function () { idx = 0; render(); }; last = U.isDesktop(); render();
    },
    leave: function (root) { root._reset(); },
  };

  /* ===================== 4 WISHES ===================== */
  var WC = ["#f48fb1", "#a98ae6", "#6fcf9d", "#ffc23d"];
  var wishes = {
    id: "wishes", label: "Wishes", icon: "⭐", bg: "wishes",
    build: function () {
      return '<div class="sc-in center"><div class="wish-grid"><div class="wish-jar reveal" style="--d:60">' + art("jar") + "</div>" +
        '<div class="wish-copy"><div class="s-head reveal"><span class="eyebrow">Make a wish</span><h2 class="title" style="font-size:clamp(30px,8vw,40px);margin-top:4px">Wishes for your new year</h2></div><div class="notes">' +
        CFG.wishes.map(function (w, i) {
          return '<button class="note reveal" style="--d:' + (180 + i * 130) + '"><span class="st"><svg viewBox="-24 -24 48 48"><path d="' + A.starPath(20) + '" fill="' + WC[i % 4] + '" stroke="' + WC[i % 4] + '" stroke-width="6" stroke-linejoin="round"/><path d="M-6 -7 L0 -12" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/></svg></span><span>' + esc(w) + "</span></button>";
        }).join("") + "</div></div></div></div>";
    },
    mount: function (root) {
      $$(".note", root).forEach(function (n) { n.addEventListener("click", function () { var r = n.getBoundingClientRect(); U.burst(r.left + 30, r.top + r.height / 2, 22, .6); }); });
    },
  };

  /* ===================== 5 MOMENTS ===================== */
  var moments = {
    id: "moments", label: "Moments", icon: "📷", bg: "moments",
    build: function () {
      return '<div class="sc-in"><div class="m-grid"><div class="m-booth reveal">' + art("booth") + '</div><div class="m-right">' +
        '<div class="m-title reveal" style="--d:60"><span class="eyebrow">Say cheese!</span><h2>My Favs</h2><div class="cnt" id="mCnt"></div><span class="stick-booth">' + art("booth") + '</span></div>' +
        '<div class="strip-stage reveal" style="--d:140"><button class="round-btn strip-nav l" id="stPrev" aria-label="Previous strip">' + IC.left + '</button><div class="strips" id="strips"></div><button class="round-btn strip-nav r" id="stNext" aria-label="Next strip">' + IC.right + "</button></div>" +
        '<div class="strip-info" id="stInfo"></div></div></div></div>';
    },
    mount: function (root) {
      var all = CFG.photos.booth, strips = [], i, cur = 0, last = null;
      for (i = 0; i < all.length; i += 4) strips.push(all.slice(i, i + 4));
      function strip(s, k) {
        return '<div class="strip s' + (k % 3) + (U.isDesktop() ? "" : " strip-in") + '"><i class="tp"></i>' + s.map(function (src, j) { return img(src, k * 4 + j, "ph", ""); }).join("") +
          '<div class="stamp">' + IC.heart + CFG.boothStamp + "</div></div>";
      }
      function render() {
        var d = U.isDesktop(); $("#strips", root).innerHTML = d ? strips.map(strip).join("") : strip(strips[cur], cur);
        $("#mCnt", root).textContent = all.length + " photos";
        $("#stInfo", root).innerHTML = "<b>Strip " + (cur + 1) + " of " + strips.length + "</b>" + all.length + " photos";
        $("#stPrev", root).disabled = cur === 0; $("#stNext", root).disabled = cur === strips.length - 1;
      }
      $("#stPrev", root).addEventListener("click", function () { cur--; render(); });
      $("#stNext", root).addEventListener("click", function () { cur++; render(); });
      root._key = function (k) { if (k === "ArrowLeft" && cur > 0 && !U.isDesktop()) { cur--; render(); return true; } if (k === "ArrowRight" && cur < strips.length - 1 && !U.isDesktop()) { cur++; render(); return true; } return false; };
      root._resize = function () { var m = U.isDesktop(); if (m !== last) { last = m; render(); } };
      root._reset = function () { cur = 0; render(); }; last = U.isDesktop(); render();
    },
  };

  /* ===================== 6 PLACES ===================== */
  var places = {
    id: "places", label: "Places", icon: "🗺️", bg: "places",
    build: function () {
      return '<div class="sc-in"><div class="pl-grid"><div class="pl-art">' + art("map") + "</div>" +
        '<div class="pl-card" id="plCard"><div class="map" id="map"></div>' +
        '<div class="pl-head"><div class="grip"></div><span class="eyebrow">Where we have been</span><h2>Our places</h2>' +
        '<div class="pl-cur">' + IC.pin + '<span id="plCur"></span></div><div class="pl-faces"><span class="av" id="plAv"></span><span id="plCnt"></span></div><span class="pl-hint" id="plHint">⌃ PUSH UP TO OPEN THE MAP</span></div>' +
        '<button class="round-btn pl-up" id="plUp" aria-label="Open the map"><span class="chev">' + IC.up + "</span></button>" +
        '<button class="round-btn map-nav l" id="mapPrev" aria-label="Previous place">' + IC.left + '</button><button class="round-btn map-nav r" id="mapNext" aria-label="Next place">' + IC.right + "</button>" +
        '<div class="pl-pop" id="plPop"></div><div class="map-btns"><button id="zIn" aria-label="Zoom in">+</button><button id="zOut" aria-label="Zoom out">−</button></div>' +
        '<div class="map-attr">' + esc(CFG.mapAttribution) + "</div></div></div></div>";
    },
    mount: function (root) {
      var P = CFG.places, card = $("#plCard", root), map;
      map = root._map = new window.MiniMap($("#map", root), {
        tiles: CFG.mapTiles, places: P,
        padTop: function () { return $(".pl-head", root).offsetHeight + 62; },
        padBot: function () { var pop = $("#plPop", root); return pop.offsetParent ? 104 : 56; }, img: function (p, i) { return img(p.photo || "", i + 1, "", p.name); },
        onSelect: function (i) { $("#plCur", root).textContent = P[i].name; $("#plPop", root).innerHTML = "<b>" + esc(P[i].name) + "</b>" + esc(P[i].note || ""); },
      });
      $("#plAv", root).innerHTML = P.slice(0, 3).map(function (p, i) { return img(p.photo || "", i + 1, "", ""); }).join("");
      $("#plCnt", root).textContent = P.length + " places on the map";
      function setOpen(o) { card.classList.toggle("open", o); $("#plHint", root).style.display = o ? "none" : ""; setTimeout(function () { map.render(); }, 650); }
      $("#plUp", root).addEventListener("click", function () { setOpen(!card.classList.contains("open")); });
      $("#plHint", root).addEventListener("click", function () { setOpen(true); });
      $("#zIn", root).addEventListener("click", function () { map.zoomBy(1); }); $("#zOut", root).addEventListener("click", function () { map.zoomBy(-1); });
      // $("#mapPrev", root).addEventListener("click", function () { map.select(map.sel - 1, true); }); $("#mapNext", root).addEventListener("click", function () { map.select(map.sel + 1, true); });
      $("#mapPrev", root).addEventListener("click", function () {
        map.select(map.sel + 1, true);
      });
      $("#mapNext", root).addEventListener("click", function () {
        map.select(map.sel - 1, true);
      });
      var fitted = false;
      root._fit = function () { if (!fitted || true) { map.fit(); map.select(Math.max(0, map.sel), false); fitted = true; } };
      root._reset = function () { setOpen(false); map.sel = 0; map.fit(); map.select(0, false); };
    },
    enter: function (root) { setTimeout(function () { root._reset(); }, 60); },
  };

  /* ===================== 7 OUR DATE ===================== */
  var date = {
    id: "date", label: "Our date", icon: "📅", bg: "date",
    build: function () {
      var d = new Date(CFG.ourDate.iso + "T00:00:00+06:00");
      return '<div class="sc-in center"><div class="date-grid"><div class="cal reveal"><div class="cal-base"><i class="ring r1"></i><i class="ring r2"></i><div class="cal-stack"><div class="mo">' +
        d.toLocaleString("en", { month: "long", timeZone: "Asia/Dhaka" }).toUpperCase() + '</div><div class="dy">' + d.toLocaleString("en", { day: "numeric", timeZone: "Asia/Dhaka" }) + '</div><div class="yr">' + d.toLocaleString("en", { year: "numeric", timeZone: "Asia/Dhaka" }) + "</div></div>" +
        '<span class="heart-sticker"><svg viewBox="0 0 100 100"><path d="' + A.HEART + '" fill="#e5314f"/><path d="M22 24 C22 18 28 14 34 16" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round" fill="none"/></svg></span></div></div>' +
        '<div class="date-card card reveal" style="--d:120"><span class="eyebrow">Mark the calendar</span><h2>A date to keep</h2><div class="when">' + esc(CFG.ourDate.label) + '</div><div class="where">' + IC.pin + esc(CFG.ourDate.place) + "</div>" +
        '<div class="days"><b id="dDays">0</b><span id="dWord">days since that day</span></div><div class="chips"><span id="dM"></span><span id="dD"></span></div></div></div></div>';
    },
    enter: function () {
      var from = new Date(CFG.ourDate.iso + "T00:00:00+06:00"), now = new Date(), fut = from > now, a = fut ? now : from, b = fut ? from : now;
      var days = Math.floor((b - a) / 864e5), m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(), dd = b.getDate() - a.getDate();
      if (dd < 0) { m--; dd += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
      $("#dWord").textContent = fut ? "days to go" : "days since that day";
      $("#dM").textContent = m + (m === 1 ? " month" : " months"); $("#dD").textContent = dd + (dd === 1 ? " day" : " days");
      var el = $("#dDays"), t0 = performance.now(); (function step(t) { var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(days * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
    },
  };

  /* ===================== 8 OUR SONG ===================== */
  var yt = { player: null, loading: null };
  function loadYT() {
    if (yt.loading) return yt.loading;
    yt.loading = new Promise(function (res, rej) {
      if (window.YT && window.YT.Player) return res();
      window.onYouTubeIframeAPIReady = res; var s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = function () { yt.loading = null; rej(); }; document.head.appendChild(s);
    }); return yt.loading;
  }
  var song = {
    id: "song", label: "Our song", icon: "💿", bg: "song",
    build: function () {
      var S = CFG.song, link = S.youtubeId ? "https://www.youtube.com/watch?v=" + S.youtubeId : "https://www.youtube.com/results?search_query=" + encodeURIComponent(S.title + " " + S.artist);
      return '<div class="sc-in center"><div class="song-grid"><div class="tt reveal" id="tt">' + art("turntable") + "</div>" +
        '<div class="song-card card reveal" style="--d:100"><span class="eyebrow">Press play</span><h2>Our song</h2><div class="script">' + esc(S.script) + '</div><div class="by">' + IC.heart + "Chosen by " + esc(CFG.fromName) + "</div>" +
        '<div class="player" id="player"><div id="ytHost"></div><button class="poster" id="playBtn" aria-label="Play our song"><span class="pb">' + IC.play + "</span><span><b>Play our song</b><small>" + esc(S.title) + " · " + esc(S.artist) + '</small></span></button></div>' +
        '<div class="song-foot"><a href="' + link + '" target="_blank" rel="noopener">Open on YouTube ↗</a></div></div></div></div>';
    },
    mount: function (root) {
      var tt = $("#tt", root), player = $("#player", root), st = $("#plState", root);
      function set(on) { tt.classList.toggle("playing", on);  if (st) st.textContent = on ? "Playing" : "Paused"; U.music.duck(on); }
      function toggle() {
        if (!CFG.song.youtubeId) { U.toast("The song link is coming soon 💝"); tt.classList.add("playing"); setTimeout(function () { tt.classList.remove("playing"); }, 2200); return; }
        if (yt.player && yt.player.getPlayerState) { yt.player.getPlayerState() === 1 ? yt.player.pauseVideo() : yt.player.playVideo(); return; }
        player.classList.add("on");
        loadYT().then(function () {
          yt.player = new YT.Player("ytHost", { videoId: CFG.song.youtubeId, width: "100%", height: "100%", playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
            events: { onReady: function (e) { e.target.playVideo(); }, onStateChange: function (e) { set(e.data === 1); } } });
        }).catch(function () { player.classList.remove("on"); U.toast("Couldn't reach YouTube. Use the Open on YouTube link."); });
      }
      $("#playBtn", root).addEventListener("click", toggle);
      root._key = function (k, e) { if (k === " ") { e.preventDefault(); toggle(); return true; } return false; };
      root._pause = function () { if (yt.player && yt.player.pauseVideo) yt.player.pauseVideo(); set(false); };
    },
    leave: function (root) { root._pause(); },
  };

  /* ===================== 9 CANDLES ===================== */
  var candles = {
    id: "candles", label: "The candles", icon: "🎂", bg: "candles",
    build: function () {
      return '<div class="sc-in"><div class="cd-grid"><div class="cd-cake reveal" id="cdCake"><div class="glowbg"></div>' + art("cake", 'data-flames="1" data-noslot="1"') + "</div>" +
        '<div class="cd-card card reveal" id="cdCard" data-state="idle" style="--d:100"><div class="state-idle"><div class="eyebrow-row"><span class="eyebrow">Make a wish</span><span class="tiny-c" id="tinyC"></span></div>' +
        '<h2>Blow out the candles</h2><p>Close your eyes, make a wish, then press and hold the button to blow.</p><button class="hold" id="hold" aria-label="Hold to blow"><i class="fill" id="holdFill"></i><span>' + IC.wind + 'Hold to blow</span></button><div class="kbd"><kbd>Space</kbd> hold to blow</div></div>' +
        '<div class="state-done"><div class="eyebrow-row"><span class="eyebrow">Wish made</span><span class="tiny-c" id="tinyD"></span></div><h2>Your wish is on its way!</h2><p>Every candle is out. Keep the wish to yourself: it is yours.</p>' +
        '<div class="row"><button class="cta" id="goFin">Open the celebration →</button><button class="round-btn" id="relight" aria-label="Light them again">' + IC.redo + "</button></div></div></div></div></div>";
    },
    mount: function (root) {
      var cake = $("#cdCake", root), card = $("#cdCard", root), bg = $(".bg", root), fill = $("#holdFill", root), hold = $("#hold", root);
      var flames = $$(".flame", root), COLS = ["#9ad8b0", "#f6d57d", "#f48fb1", "#b79df0", "#ef7a6f"], order = [2, 1, 3, 0, 4], thr = [.7, 1.3, 1.9, 2.5, 3.1];
      var blow = 0, holding = false, done = false, last = 0, raf = 0, active = false, audio = null;
      // Crowd celebration sound
      var celebrationAudio = new Audio(CFG.transitionSfx.src);
      celebrationAudio.preload = "auto";
      celebrationAudio.volume = CFG.transitionSfx.volume ?? 0.7;
      celebrationAudio.load();
      var tiny = COLS.map(function (c) { return '<i style="--c:' + c + '"></i>'; }).join(""); $("#tinyC", root).innerHTML = tiny; $("#tinyD", root).innerHTML = tiny;
      function whoosh(on) {
        try {
          if (!audio) { var C = window.AudioContext || window.webkitAudioContext, ctx = new C(), buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; var f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 700; f.Q.value = .6; var g = ctx.createGain(); g.gain.value = 0; src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(); audio = { ctx: ctx, g: g }; }
          if (audio.ctx.state === "suspended") audio.ctx.resume(); audio.g.gain.setTargetAtTime(on ? .07 : 0, audio.ctx.currentTime, .06);
        } catch (e) {}
      }
      var doneAt = 0;
      function setHold(v) { if (done) return; holding = v; hold.classList.toggle("down", v); cake.classList.toggle("blow", v); whoosh(v); kick(); }
      function kick() { if (!raf && active) { last = performance.now(); raf = requestAnimationFrame(loop); } }
      function out(i) { var f = flames[i]; if (f && !f.classList.contains("out")) { f.classList.add("out"); $$(".tiny-c", root).forEach(function (t) { t.children[i].classList.add("out"); }); } }
      function loop(t) {
        var dt = Math.min(.05, (t - last) / 1000); last = t; blow = holding ? blow + dt : Math.max(0, blow - dt * .7);
        order.forEach(function (idx, k) { if (blow >= thr[k]) out(idx); });
        fill.style.width = Math.min(100, blow / thr[4] * 100) + "%";
        if (blow >= thr[4] && !done) { finish(); }
        raf = (holding || (blow > 0 && !done)) && active ? requestAnimationFrame(loop) : 0;
      }
      function finish() {
        done = true;
        var c = CFG.transitionSfx || {};

        if (c.enabled && celebrationAudio) {
          celebrationAudio.volume = c.volume ?? 0.7;
          celebrationAudio.currentTime = 0;

          celebrationAudio.play().catch(function (err) {
            console.warn("Celebration audio failed:", err);
          });
        }holding = false; whoosh(false); cake.classList.remove("blow"); cake.classList.add("dark"); card.dataset.state = "done"; doneAt = performance.now(); bg.classList.add("done"); fill.style.width = "0";
        var r = cake.getBoundingClientRect(); setTimeout(function () { U.burst(r.left + r.width / 2, r.top + r.height * .3, 90, 1.1); }, 350);
      }
      function reset() {
        done = false; holding = false; blow = 0; whoosh(false); flames.forEach(function (f) { f.classList.remove("out"); }); $$(".tiny-c i", root).forEach(function (i) { i.classList.remove("out"); });
        cake.classList.remove("dark", "blow"); card.dataset.state = "idle"; bg.classList.remove("done"); fill.style.width = "0";
      }
      ["pointerdown"].forEach(function (e) { hold.addEventListener(e, function (ev) { ev.preventDefault(); hold.setPointerCapture && hold.setPointerCapture(ev.pointerId); setHold(true); }); });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (e) { hold.addEventListener(e, function () { setHold(false); }); });
      hold.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); } });
      $("#relight", root).addEventListener("click", reset);
      $("#goFin", root).addEventListener("click", function () { if (performance.now() - doneAt < 900) return; /* ignore the finger-lift click that lands on this button right after HOLD */ window.App.next(); });
      root._key = function (k, e) { if (k === " " && card.dataset.state === "idle") { e.preventDefault(); if (!e.repeat) setHold(true); return true; } return false; };
      root._keyup = function (k) { if (k === " ") setHold(false); };
      root._reset = reset; root._active = function (a) { active = a; if (!a) { holding = false; whoosh(false); cake.classList.remove("blow"); } };
    },
    enter: function (root) { root._active(true); }, leave: function (root) { root._active(false); root._reset(); },
  };

  /* ===================== 10 FINALE ===================== */
  var finale = {
    id: "finale", label: "The wish", icon: "🎈", bg: "finale",
    build: function () {
      return '<div class="sc-in center"><div class="fin-grid"><div class="reveal"><div class="fin-27"><span>' + digits[0] + "</span><span>" + (digits[1] || "") + "</span></div></div>" +
        '<div class="fin-text reveal" style="--d:140"><span class="eyebrow" style="margin-top:6px">Wish made</span><h2 class="title" style="margin-top:8px">Happy birthday, <b class="nm">' + esc(CFG.herName) + '<i>!</i></b></h2>' +
        '<div class="sig">With all my love,<br>' + esc(CFG.fromName) + '</div><div class="tiles" id="finTiles"></div><button class="ghost-btn again" id="again">' + IC.redo + "Watch again</button></div></div></div>";
    },
    mount: function (root) {
      var list = SCENES.slice(1, 9); $("#finTiles", root).innerHTML = list.map(function (s, i) { return '<button data-i="' + i + '" aria-label="' + esc(s.label) + '">' + s.icon + "</button>"; }).join("");
      $$("#finTiles button", root).forEach(function (b) { b.addEventListener("click", function () { window.App.go(+b.dataset.i); }); });
      $("#again", root).addEventListener("click", function () { window.App.restart(); });
    },
    enter: function () { U.rain(true); setTimeout(function () { U.burst(innerWidth * .3, innerHeight * .5, 70, 1); U.burst(innerWidth * .7, innerHeight * .5, 70, 1); }, 500); }, leave: function () { U.rain(false); },
  };

  SCENES = [intro, letter, love, story, wishes, moments, places, date, song, candles, finale];

  /* Replace <span data-art="..."> placeholders with real art. */
  function hydrate(root) {
    $$("[data-art]", root).forEach(function (n) {
      var el = A.art(n.dataset.art, { flames: !!n.dataset.flames, noSlot: !!n.dataset.noslot }); n.replaceWith(el);
    });
  }
  window.hydrate = hydrate; window.SCENES = SCENES; window.ICONS = IC;
})();
