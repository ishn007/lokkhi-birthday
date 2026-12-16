/* ==========================================================================
   ART LIBRARY: hand-built SVG stand-ins for the 3D images.
   Every piece has an "image slot": put a PNG/WEBP named like the piece into
   assets/3d/  and add its file name to "art3d" in js/config.js (for example
   "cake.png"), and it replaces the drawing.
   Slot names: cake, jar, booth, map, turntable, gifts, balloons, logo
   (The cake on the candle screen is always the drawing, because the flames
   are animated.)
   ========================================================================== */
(function () {
  var U = 0;
  function uid() { return "a" + (++U); }
  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  var HEART = "M50 86 C18 62 6 44 6 30 C6 17 16 8 29 8 C38 8 46 13 50 21 C54 13 62 8 71 8 C84 8 94 17 94 30 C94 44 82 62 50 86Z";
  function heart(x, y, s, fill) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="' + HEART + '" fill="' + (fill || "#e5314f") + '"/>' +
      '<path d="M22 24 C22 18 28 14 34 16" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round" fill="none"/></g>';
  }
  function starPath(r) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.5 : r;
      pts.push((Math.cos(a) * rr).toFixed(1) + " " + (Math.sin(a) * rr).toFixed(1));
    }
    return "M" + pts.join("L") + "Z";
  }
  var NS = 'xmlns="http://www.w3.org/2000/svg"';

  /* ------------------------------ CAKE ------------------------------ */
  var CANDLES = [
    { x: 128, h: 46, c: "#9ad8b0" }, { x: 164, h: 56, c: "#f6d57d" }, { x: 200, h: 64, c: "#f48fb1" },
    { x: 236, h: 56, c: "#b79df0" }, { x: 272, h: 46, c: "#ef7a6f" },
  ];
  function macaron(cx, cy, col, sc) {
    return '<g transform="translate(' + cx.toFixed(1) + " " + cy.toFixed(1) + ") scale(" + sc + ')">' +
      '<ellipse cy="5" rx="17" ry="9" fill="' + col + '"/><ellipse cy="5" rx="17" ry="9" fill="#000" opacity=".08"/>' +
      '<rect x="-16" y="-3" width="32" height="8" rx="4" fill="#fff6ee"/>' +
      '<ellipse cy="-4" rx="17" ry="10" fill="' + col + '"/><ellipse cx="-5" cy="-8" rx="8" ry="3" fill="#fff" opacity=".4"/></g>';
  }
  function meringue(cx, cy, sc) {
    return '<g transform="translate(' + cx.toFixed(1) + " " + cy.toFixed(1) + ") scale(" + sc + ')">' +
      '<path d="M-10 9 Q-12 -2 -3 -9 Q0 -15 3 -9 Q12 -2 10 9 Q0 14 -10 9Z" fill="#fff" stroke="#efe3ea"/>' +
      '<path d="M-6 6 Q-3 -2 0 -9 M0 8 Q1 0 1 -9 M6 6 Q4 -2 1 -9" stroke="#eadbe3" stroke-width="1.5" fill="none"/></g>';
  }
  function cake(o) {
    o = o || {}; var p = uid(), r = rng(11), s = "";
    var MAC = ["#f7a7b6", "#a8dcb7", "#f6d57d", "#f4a487", "#c9b3f0"];
    s += '<svg viewBox="0 0 400 470" class="svg-cake" ' + NS + ' role="img" aria-label="Birthday cake"><defs>' +
      '<linearGradient id="' + p + 'pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ebe2e7"/></linearGradient>' +
      '<linearGradient id="' + p + 'lv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c6f4"/><stop offset="1" stop-color="#b596e4"/></linearGradient>' +
      '<linearGradient id="' + p + 'pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbc9d8"/><stop offset="1" stop-color="#f4a0bd"/></linearGradient>' +
      '<radialGradient id="' + p + 'fl"><stop offset="0" stop-color="#fff3b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc766" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<ellipse cx="200" cy="454" rx="150" ry="12" fill="#7a4f66" opacity=".16"/>';
    s += '<ellipse cx="200" cy="442" rx="74" ry="12" fill="#efe8eb"/>';
    s += '<path d="M168 396 Q180 420 170 438 L230 438 Q220 420 232 396Z" fill="url(#' + p + 'pl)"/>';
    s += '<path d="M24 372 Q24 400 200 406 Q376 400 376 372Z" fill="#e4dae0"/>';
    s += '<ellipse cx="200" cy="372" rx="176" ry="30" fill="url(#' + p + 'pl)" stroke="#efe6ea"/>';
    /* bottom tier */
    s += '<path d="M46 262 L46 368 A154 28 0 0 0 354 368 L354 262Z" fill="url(#' + p + 'lv)"/>';
    s += '<ellipse cx="200" cy="262" rx="154" ry="28" fill="#cfb8f1"/>';
    var SPR = ["#ff9fb8", "#ffd36e", "#9ad8b0", "#fff", "#8fc3f5", "#f6a37a"];
    for (var i = 0; i < 70; i++) {
      var x = 58 + r() * 284, yb = 368 + 28 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 200) / 154, 2)));
      var y = 276 + r() * (yb - 276 - 14);
      s += '<rect x="' + (x - 4).toFixed(1) + '" y="' + y.toFixed(1) + '" width="8" height="3.2" rx="1.6" fill="' + SPR[i % 6] + '" transform="rotate(' + (r() * 180).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"/>';
    }
    for (var t = 0.05; t < Math.PI; t += Math.PI / 26) {
      var px = 200 + 154 * Math.cos(t), py = 370 + 28 * Math.sin(t);
      s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="#b08fe0"/><circle cx="' + (px - 2.5).toFixed(1) + '" cy="' + (py - 2.5).toFixed(1) + '" r="2.6" fill="#fff" opacity=".6"/>';
    }
    /* top tier */
    s += '<path d="M96 160 L96 256 A104 22 0 0 0 304 256 L304 160Z" fill="url(#' + p + 'pk)"/>';
    for (i = 0; i < 40; i++) {
      var sx = 106 + r() * 188, sy = 188 + r() * 58;
      var lim = 256 + 22 * Math.sqrt(Math.max(0, 1 - Math.pow((sx - 200) / 104, 2)));
      if (sy < lim - 10) s += '<rect x="' + (sx - 4).toFixed(1) + '" y="' + sy.toFixed(1) + '" width="8" height="3.2" rx="1.6" fill="' + SPR[i % 6] + '" transform="rotate(' + (r() * 180).toFixed(0) + " " + sx.toFixed(1) + " " + sy.toFixed(1) + ')"/>';
    }
    s += '<ellipse cx="200" cy="160" rx="104" ry="22" fill="#ffe3ec"/>';
    for (x = 104; x <= 296; x += 17) {
      var yt = 160 + 22 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 200) / 104, 2))), len = 14 + r() * 30;
      s += '<rect x="' + (x - 8) + '" y="' + (yt - 4).toFixed(1) + '" width="16" height="' + len.toFixed(1) + '" rx="8" fill="#fff"/>';
    }
    s += '<path d="M96 160 A104 22 0 0 0 304 160 L304 170 A104 24 0 0 1 96 170Z" fill="#fff"/>';
    /* back decorations on top tier */
    for (i = 0; i < 4; i++) { var tb = Math.PI * (1.18 + i * 0.21); s += macaron(200 + 92 * Math.cos(tb), 158 + 17 * Math.sin(tb), MAC[(i + 1) % 5], 0.8); }
    /* candles */
    for (i = 0; i < CANDLES.length; i++) {
      var c = CANDLES[i], base = 154 - (i === 2 ? 4 : 0) + (i % 2 ? 2 : 0);
      s += '<g class="candle" data-i="' + i + '"><rect x="' + (c.x - 4.8) + '" y="' + (base - c.h) + '" width="9.6" height="' + c.h + '" rx="4.8" fill="' + c.c + '"/>';
      for (var k = 0; k < c.h; k += 11) s += '<path d="M' + (c.x - 4.8) + " " + (base - c.h + k + 8) + " l9.6 -6" + '" stroke="#fff" stroke-width="3.2" stroke-opacity=".78"/>';
      s += '<line x1="' + c.x + '" y1="' + (base - c.h - 6) + '" x2="' + c.x + '" y2="' + (base - c.h) + '" stroke="#6b4a3a" stroke-width="1.8" stroke-linecap="round"/></g>';
      if (o.flames) {
        var fy = base - c.h - 7;
        s += '<g class="flame" data-i="' + i + '" style="transform-origin:' + c.x + "px " + fy + 'px"><g transform="translate(' + c.x + " " + fy + ')">' +
          '<circle class="glow" r="26" cy="-10" fill="url(#' + p + 'fl)"/>' +
          '<path class="fl-o" d="M0 -22 C7 -12 8 -4 0 1 C-8 -4 -7 -12 0 -22Z" fill="#ffb23d"/>' +
          '<path class="fl-i" d="M0 -14 C3.5 -8 3.5 -4 0 -1 C-3.5 -4 -3.5 -8 0 -14Z" fill="#fff4b8"/>' +
          '<path class="smoke" d="M0 -6 q5 -8 0 -15 q-5 -7 1 -14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/></g></g>';
      }
    }
    /* front decorations */
    var f = [0.1, 0.22, 0.34, 0.5, 0.66, 0.78, 0.9];
    for (i = 0; i < f.length; i++) {
      var a = Math.PI * f[i];
      s += (i % 2 === 0) ? macaron(200 + 140 * Math.cos(a), 262 + 24 * Math.sin(a), MAC[i % 5], 1) : meringue(200 + 140 * Math.cos(a), 262 + 22 * Math.sin(a), 0.95);
    }
    var g = [0.08, 0.2, 0.34, 0.66, 0.8, 0.92];
    for (i = 0; i < g.length; i++) {
      a = Math.PI * g[i];
      s += (i % 2 === 0) ? meringue(200 + 96 * Math.cos(a), 160 + 19 * Math.sin(a), 0.85) : macaron(200 + 96 * Math.cos(a), 160 + 19 * Math.sin(a), MAC[(i + 2) % 5], 0.85);
    }
    s += macaron(200, 183, "#a8dcb7", 1.05);
    s += heart(180, 112, 0.4, "#e5314f");
    s += '</svg>';
    return s;
  }

  /* ------------------------------ JAR OF STARS ------------------------------ */
  function jar() {
    var p = uid(), r = rng(5), s = '<svg viewBox="0 0 300 330" class="svg-jar" ' + NS + ' role="img" aria-label="Jar of wishing stars"><defs>' +
      '<radialGradient id="' + p + 'g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".6" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#e9d6ee" stop-opacity=".25"/></radialGradient>' +
      '<linearGradient id="' + p + 'ck" x1="0" x2="1"><stop offset="0" stop-color="#e8bd88"/><stop offset=".5" stop-color="#d8a56c"/><stop offset="1" stop-color="#bd8650"/></linearGradient>' +
      '<filter id="' + p + 'b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter></defs>';
    s += '<ellipse cx="150" cy="312" rx="92" ry="10" fill="#7a4f66" opacity=".16"/>';
    s += '<circle cx="150" cy="195" r="106" fill="#ffe9d2" opacity=".5"/>';
    var COL = ["#ffb3c7", "#ffc98a", "#ffe08a", "#ffa6b8", "#ffd2a1", "#f8b4e0"];
    for (var i = 0; i < 40; i++) {
      var ang = r() * 6.283, rad = Math.sqrt(r()) * 88, x = 150 + Math.cos(ang) * rad, y = 205 + Math.sin(ang) * rad * 0.95;
      if (y < 120 && Math.abs(x - 150) > 40) continue;
      var sc = 0.7 + r() * 0.7, c = COL[i % COL.length], d = (r() * 3).toFixed(2);
      s += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ((r() * 60) - 30).toFixed(0) + ") scale(" + sc.toFixed(2) + ')"><g class="twinkle" style="animation-delay:-' + d + 's">' +
        '<path d="' + starPath(20) + '" fill="' + c + '" opacity=".8" filter="url(#' + p + 'b)"/><path d="' + starPath(15) + '" fill="' + c + '" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M-5 -6 L0 -10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g></g>';
    }
    s += '<circle cx="150" cy="195" r="106" fill="url(#' + p + 'g)" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>';
    s += '<path d="M75 150 A92 92 0 0 1 125 108" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/>';
    s += '<rect x="105" y="84" width="90" height="26" rx="10" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-opacity=".8"/>';
    s += '<rect x="98" y="30" width="104" height="62" rx="12" fill="url(#' + p + 'ck)"/>';
    for (i = 0; i < 9; i++) s += '<line x1="' + (110 + i * 10.5) + '" y1="36" x2="' + (110 + i * 10.5) + '" y2="86" stroke="#a87440" stroke-opacity=".28"/>';
    s += '<rect x="102" y="92" width="96" height="14" rx="6" fill="#c9b3f0"/>';
    s += '<path d="M150 99 C118 70 92 84 104 108 C112 118 132 108 150 99 C168 108 188 118 196 108 C208 84 182 70 150 99Z" fill="#c9b0f2" stroke="#a98ae0" stroke-width="2"/>';
    s += '<path d="M150 99 C140 122 128 140 122 150 M150 99 C160 122 172 140 178 150" stroke="#b79bea" stroke-width="9" stroke-linecap="round" fill="none"/>';
    s += '<circle cx="150" cy="99" r="9" fill="#b79bea"/></svg>';
    return s;
  }

  /* ------------------------------ PHOTO BOOTH ------------------------------ */
  function booth() {
    var p = uid(), s = '<svg viewBox="0 0 240 420" class="svg-booth" ' + NS + ' role="img" aria-label="Photo booth"><defs>' +
      '<pattern id="' + p + 'd" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="2" fill="#fff" fill-opacity=".35"/></pattern></defs>';
    s += '<ellipse cx="120" cy="412" rx="108" ry="8" fill="#7a4f66" opacity=".18"/>';
    s += '<rect x="20" y="6" width="200" height="56" rx="14" fill="#fff4ea" stroke="#e33a55" stroke-width="8"/>';
    for (var i = 0; i < 13; i++) s += '<circle cx="' + (30 + i * 15) + '" cy="10" r="3.2" fill="#fff0b8"/><circle cx="' + (30 + i * 15) + '" cy="58" r="3.2" fill="#fff0b8"/>';
    s += '<text x="120" y="43" text-anchor="middle" font-family="Abril Fatface, Georgia, serif" font-size="25" fill="#d4244f">Photo booth</text>';
    for (i = 0; i < 8; i++) s += '<rect x="' + (18 + i * 25.5) + '" y="64" width="25.5" height="26" fill="' + (i % 2 ? "#fff" : "#f7a7bf") + '"/>';
    for (i = 0; i < 8; i++) s += '<circle cx="' + (30.7 + i * 25.5) + '" cy="90" r="12.7" fill="' + (i % 2 ? "#fff" : "#f7a7bf") + '"/>';
    s += '<rect x="28" y="96" width="184" height="296" rx="6" fill="#b79be6"/><rect x="28" y="96" width="184" height="296" rx="6" fill="url(#' + p + 'd)"/>';
    s += '<rect x="42" y="104" width="156" height="152" rx="12" fill="#e8b24d"/><rect x="48" y="110" width="144" height="140" rx="9" fill="#2b1530"/>';
    s += '<path d="M48 110 H72 Q64 150 72 190 Q64 220 72 250 H48Z" fill="#c42649"/><path d="M192 110 H168 Q176 150 168 190 Q176 220 168 250 H192Z" fill="#c42649"/>';
    s += '<rect x="66" y="120" width="108" height="58" rx="14" fill="#a6e3d0"/><rect x="76" y="132" width="26" height="16" rx="3" fill="#fff4e6"/>';
    s += '<circle cx="136" cy="149" r="21" fill="#c9b3f0"/><circle cx="136" cy="149" r="14" fill="#3b2a55"/><circle cx="131" cy="144" r="4" fill="#fff" opacity=".7"/>';
    s += heart(158, 122, 0.14, "#e5314f");
    for (i = 0; i < 4; i++) s += '<circle cx="' + (102 + i * 12) + '" cy="272" r="3" fill="#6d4fa8"/>';
    s += '<rect x="76" y="290" width="88" height="11" rx="5.5" fill="#f3c96b"/><rect x="82" y="293" width="76" height="4" rx="2" fill="#7a5a1c"/>';
    s += '<rect x="38" y="326" width="30" height="40" rx="9" fill="#f3c96b"/><circle cx="53" cy="338" r="4" fill="#e5314f"/><circle cx="53" cy="349" r="4" fill="#ffe08a"/><circle cx="53" cy="360" r="3" fill="#9ad8b0"/>';
    s += '<rect x="172" y="326" width="30" height="40" rx="9" fill="#f3c96b"/>' + heart(179, 337, 0.2, "#c42649");
    s += '<rect x="16" y="388" width="208" height="24" rx="9" fill="#9a7fd6"/></svg>';
    return s;
  }

  /* ------------------------------ FOLDED MAP ------------------------------ */
  function map() {
    var s = '<svg viewBox="0 0 320 250" class="svg-map" ' + NS + ' role="img" aria-label="Folded map with a heart pin">';
    s += '<ellipse cx="160" cy="232" rx="125" ry="12" fill="#7a4f66" opacity=".16"/>';
    s += '<path d="M24 130 L118 88 L118 196 L24 238Z" fill="#cfc2f1" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>';
    s += '<path d="M118 88 L202 124 L202 232 L118 196Z" fill="#c4e6cf" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>';
    s += '<path d="M202 124 L296 84 L296 192 L202 232Z" fill="#fbeab7" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>';
    s += '<path d="M40 150 L100 124 M60 205 L110 183 M70 140 L74 214" stroke="#fde9a2" stroke-width="7" stroke-linecap="round" fill="none"/>';
    s += '<path d="M132 112 L190 140 M130 170 L188 196 M158 120 L160 190" stroke="#fde9a2" stroke-width="7" stroke-linecap="round" fill="none"/>';
    s += '<path d="M214 140 L282 110 M216 200 L280 172 M250 128 L248 196" stroke="#f5cfa0" stroke-width="7" stroke-linecap="round" fill="none"/>';
    s += '<path d="M45 178 Q80 150 120 160 T190 150 T250 128" stroke="#e5314f" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11" fill="none"/>';
    s += '<g transform="translate(250 24)"><path d="M0 0 C-34 0 -40 38 -22 58 C-14 68 -6 78 0 90 C6 78 14 68 22 58 C40 38 34 0 0 0Z" fill="#e0314e"/>' +
      '<ellipse cx="0" cy="36" rx="14" ry="5" fill="#000" opacity="0"/></g>';
    s += heart(231, 36, 0.4, "#ff6a85");
    s += '<ellipse cx="250" cy="118" rx="12" ry="4.5" fill="#7a4f66" opacity=".22"/></svg>';
    return s;
  }

  /* ------------------------------ TURNTABLE ------------------------------ */
  function turntable() {
    var p = uid(), s = '<svg viewBox="0 0 360 330" class="svg-turntable" ' + NS + ' role="img" aria-label="Record player"><defs>' +
      '<linearGradient id="' + p + 'v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5c3f5"/><stop offset="1" stop-color="#a98ee0"/></linearGradient></defs>';
    s += '<rect x="8" y="24" width="344" height="296" rx="38" fill="#f1a6bd"/><rect x="8" y="8" width="344" height="296" rx="38" fill="#fbcdd9"/><rect x="14" y="14" width="332" height="284" rx="33" fill="#fcdce5"/>';
    s += heart(24, 22, 0.14, "#f48aa6");
    s += '<g class="platter" style="transform-origin:170px 160px"><circle cx="170" cy="160" r="130" fill="#3b2d49"/><circle cx="170" cy="160" r="124" fill="url(#' + p + 'v)"/>';
    for (var r = 52; r < 122; r += 9) s += '<circle cx="170" cy="160" r="' + r + '" fill="none" stroke="#fff" stroke-opacity=".22"/>';
    s += '<path d="M170 160 L60 80 A136 136 0 0 1 150 28Z" fill="#fff" opacity=".18"/><path d="M170 160 L280 240 A136 136 0 0 1 190 292Z" fill="#fff" opacity=".14"/>';
    s += '<circle cx="170" cy="160" r="46" fill="#f98fa6"/><circle cx="170" cy="160" r="46" fill="none" stroke="#fff" stroke-opacity=".5"/>' + heart(150, 142, 0.4, "#d6264a") + '</g>';
    s += '<circle cx="170" cy="160" r="4" fill="#fff" opacity=".9"/>';
    s +=
      '<g class="tonearm" style="transform-origin:300px 52px"><circle cx="300" cy="52" r="24" fill="#f3d27a" stroke="#d9b24f" stroke-width="3"/><circle cx="300" cy="52" r="13" fill="#fff4cf"/>' +
      '<rect x="288" y="20" width="24" height="30" rx="10" fill="#4a2f55"/><path d="M300 56 C300 100 299 140 297 181" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M300 56 C300 100 299 140 297 181" stroke="#e2d6e8" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(297 179) rotate(4)"><rect x="-10" y="-4" width="20" height="34" rx="6" fill="#e0314e"/><rect x="-5" y="26" width="10" height="9" rx="2" fill="#4a2f55"/></g></g>';
    s += '<circle cx="36" cy="276" r="14" fill="#fff" stroke="#e5314f" stroke-width="4"/><circle cx="36" cy="276" r="4" fill="#e5314f"/>';
    s += '<circle cx="64" cy="284" r="3" fill="#e5a4b8"/></svg>';
    return s;
  }

  /* ------------------------------ SMALL STICKERS ------------------------------ */
  function gifts() {
    return '<svg viewBox="0 0 120 130" ' + NS + ' role="img" aria-label="Gift boxes">' +
      '<rect x="12" y="78" width="96" height="42" rx="7" fill="#c9b3f0"/><rect x="54" y="78" width="12" height="42" fill="#fff4b8"/>' +
      '<rect x="20" y="48" width="80" height="34" rx="6" fill="#f7a7bf"/><rect x="54" y="48" width="12" height="34" fill="#fff"/>' +
      '<rect x="32" y="22" width="56" height="30" rx="5" fill="#ffd36e"/><rect x="54" y="22" width="12" height="30" fill="#e5314f"/>' +
      '<path d="M60 22 C40 -2 30 14 48 20 Z M60 22 C80 -2 90 14 72 20Z" fill="#e5314f"/><circle cx="60" cy="22" r="5" fill="#c42649"/></svg>';
  }
  function balloons() {
    var B = [[40, 40, 26, "#c9b3f0"], [82, 36, 26, "#ffd36e"], [60, 66, 26, "#a8e0b8"], [30, 80, 24, "#f6efef"], [92, 78, 24, "#fbe3d3"], [58, 92, 24, "#f26d6d"]], s = '<svg viewBox="0 0 124 160" ' + NS + ' role="img" aria-label="Balloons">';
    B.forEach(function (b) { s += '<path d="M' + b[0] + " " + (b[1] + b[2]) + " Q62 135 62 140" + '" stroke="#e9dede" stroke-width="1.5" fill="none"/>'; });
    B.forEach(function (b) { s += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + (b[2] - 2) + '" ry="' + b[2] + '" fill="' + b[3] + '"/><ellipse cx="' + (b[0] - 8) + '" cy="' + (b[1] - 10) + '" rx="5" ry="8" fill="#fff" opacity=".45"/>'; });
    return s + '<path d="M62 134 l-14 -8 l4 14z M62 134 l14 -8 l-4 14z" fill="#e5314f"/><circle cx="62" cy="134" r="4" fill="#c42649"/></svg>';
  }
  function logo() {
    var p = uid();
    return '<svg viewBox="0 0 96 70" ' + NS + ' role="img" aria-label="ILU"><defs><linearGradient id="' + p + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9c8f6"/><stop offset="1" stop-color="#a98ee0"/></linearGradient></defs>' +
      '<text x="6" y="60" font-family="Abril Fatface, Georgia, serif" font-size="58" fill="url(#' + p + ')" stroke="#fff" stroke-width="3" paint-order="stroke">ILU</text>' +
      '<path d="M44 14 L88 4" stroke="#e5848b" stroke-width="3" stroke-linecap="round"/>' + heart(30, 0, 0.3, "#ff7a8d") + '</svg>';
  }
  var CAPS = ["#f48fb1", "#b79df0", "#7fd3a6", "#ffc766", "#f26d6d", "#8fc3f5", "#f7a56b", "#e48ae0"];
  function capsule(i) {
    var c = CAPS[i % CAPS.length], k = i % 4, inner;
    if (k === 0) inner = heart(21, 38, 0.18, c);
    else if (k === 1) inner = '<path transform="translate(30 47)" d="' + starPath(10) + '" fill="' + c + '"/>';
    else if (k === 2) inner = '<g transform="translate(30 47)" fill="' + c + '"><circle cy="-6" r="4.5"/><circle cx="6" cy="-1" r="4.5"/><circle cx="4" cy="6" r="4.5"/><circle cx="-4" cy="6" r="4.5"/><circle cx="-6" cy="-1" r="4.5"/></g><circle cx="30" cy="47" r="3.5" fill="#fff"/>';
    else inner = '<circle cx="30" cy="47" r="9" fill="' + c + '"/><circle cx="30" cy="47" r="4" fill="#fff"/>';
    return '<svg viewBox="0 0 60 72" ' + NS + '><path d="M6 36 C6 8 54 8 54 36Z" fill="' + c + '"/><path d="M6 36 C6 66 54 66 54 36Z" fill="#fff" fill-opacity=".82" stroke="' + c + '" stroke-opacity=".5"/>' +
      '<rect x="4" y="33" width="52" height="6" rx="3" fill="' + c + '"/>' + inner + '<ellipse cx="19" cy="22" rx="7" ry="3.5" fill="#fff" opacity=".5" transform="rotate(-25 19 22)"/></svg>';
  }
  function claw() {
    return '<svg viewBox="0 0 80 100" ' + NS + ' role="img" aria-label="Claw">' +
      '<g class="prong-l" style="transform-origin:34px 30px"><path d="M34 30 Q6 42 12 80 Q14 88 22 82 Q22 58 38 44Z" fill="#c4c1cf" stroke="#8c8898" stroke-width="1.5"/></g>' +
      '<g class="prong-r" style="transform-origin:46px 30px"><path d="M46 30 Q74 42 68 80 Q66 88 58 82 Q58 58 42 44Z" fill="#c4c1cf" stroke="#8c8898" stroke-width="1.5"/></g>' +
      '<rect x="22" y="2" width="36" height="22" rx="9" fill="#e8465f"/><rect x="26" y="5" width="12" height="4" rx="2" fill="#fff" opacity=".5"/>' +
      '<circle cx="40" cy="30" r="9" fill="#a9a6b8" stroke="#8c8898"/></svg>';
  }
  var ART = { cake: cake, jar: jar, booth: booth, map: map, turntable: turntable, gifts: gifts, balloons: balloons, logo: logo };

  /* Your own picture for a piece, if js/config.js lists one: only listed files are requested. */
  function ownPicture(name) { return (window.SITE.art3d || []).filter(function (f) { return f.replace(/\.\w+$/, "") === name; })[0]; }

  /* art("jar") -> element containing the drawing; swaps in your own picture once it has loaded. */
  function art(name, opts) {
    var span = document.createElement("span");
    span.className = "art art-" + name;
    span.innerHTML = ART[name](opts);
    var file = !(opts && opts.noSlot) && ownPicture(name);
    if (file) {
      var im = new Image();
      im.onload = function () { span.innerHTML = ""; im.alt = name; span.appendChild(im); };
      im.src = "assets/3d/" + file;
    }
    return span;
  }
  window.ART = { art: art, capsule: capsule, claw: claw, HEART: HEART, starPath: starPath };
})();
