/* A tiny slippy map (no libraries): tiles, drag to pan, zoom buttons, photo pins, dashed route. */
(function () {
  var TILE = 256;
  function project(lat, lng, z) {
    var n = TILE * Math.pow(2, z), r = lat * Math.PI / 180;
    return { x: (lng + 180) / 360 * n, y: (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n };
  }
  function MiniMap(host, o) {
    var self = this, SVGNS = "http://www.w3.org/2000/svg";
    self.host = host; self.o = o; self.places = o.places || []; self.z = 13; self.cx = 0; self.cy = 0; self.sel = -1; self.tiles = {}; self.anim = 0; self.goal = null;
    host.innerHTML = '<div class="tiles"></div><svg class="route"><path d="" fill="none" stroke="#f48fb1" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 9"/></svg><div class="pins"></div>';
    self.tilesEl = host.querySelector(".tiles"); self.pathEl = host.querySelector("path"); self.pinsEl = host.querySelector(".pins");
    self.pins = self.places.map(function (p, i) {
      var d = document.createElement("div"); d.className = "pin"; d.setAttribute("role", "button"); d.setAttribute("aria-label", p.name);
      d.innerHTML = '<div class="bub">' + o.img(p, i) + '</div><span class="num">' + (i + 1) + "</span>";
      d.addEventListener("click", function (e) { e.stopPropagation(); self.select(i, true); });
      self.pinsEl.appendChild(d); return d;
    });
    /* drag to pan */
    var drag = null;
    host.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".pin") || e.target.closest("button")) return;
      self.stop();
      drag = { x: e.clientX, y: e.clientY, cx: self.cx, cy: self.cy }; host.setPointerCapture(e.pointerId);
    });
    host.addEventListener("pointermove", function (e) { if (!drag) return; self.cx = drag.cx - (e.clientX - drag.x); self.cy = drag.cy - (e.clientY - drag.y); self.render(); });
    var up = function () { drag = null; };
    host.addEventListener("pointerup", up); host.addEventListener("pointercancel", up);
    var wheelT = 0;
    host.addEventListener("wheel", function (e) { e.preventDefault(); if (Date.now() - wheelT < 250) return; wheelT = Date.now(); self.zoomBy(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    if (window.ResizeObserver) { self.ro = new ResizeObserver(function () { self.render(); }); self.ro.observe(host); }
  }
  /* End a running move before anything else changes the position. finish: jump to where it was going. */
  MiniMap.prototype.stop = function (finish) {
    if (!this.anim) return;
    cancelAnimationFrame(this.anim); this.anim = 0;
    if (finish) { this.cx = this.goal.x; this.cy = this.goal.y; }
  };
  MiniMap.prototype.render = function () {
    var self = this, w = self.host.clientWidth, h = self.host.clientHeight; if (!w || !h || (!self.cx && !self.cy)) return; /* wait for fit(): avoids useless tile requests at 0,0 */
    var z = self.z, n = Math.pow(2, z), left = self.cx - w / 2, top = self.cy - h / 2, need = {};
    var x0 = Math.floor(left / TILE), x1 = Math.floor((left + w) / TILE), y0 = Math.floor(top / TILE), y1 = Math.floor((top + h) / TILE);
    for (var tx = x0; tx <= x1; tx++) for (var ty = y0; ty <= y1; ty++) {
      if (ty < 0 || ty >= n) continue;
      var wx = ((tx % n) + n) % n, key = z + "/" + tx + "/" + ty; need[key] = 1;
      var im = self.tiles[key];
      if (!im) {
        im = document.createElement("img"); im.alt = ""; im.draggable = false; im.decoding = "async";
        im.onload = function () { this.classList.add("ok"); };
        im.src = self.o.tiles.replace("{s}", "abc"[(wx + ty) % 3]).replace("{z}", z).replace("{x}", wx).replace("{y}", ty);
        self.tilesEl.appendChild(im); self.tiles[key] = im;
      }
      im.style.left = (tx * TILE - left) + "px"; im.style.top = (ty * TILE - top) + "px";
    }
    for (var k in self.tiles) if (!need[k]) { self.tilesEl.removeChild(self.tiles[k]); delete self.tiles[k]; }
    var pts = [], sx = [], sy = [];
    self.places.forEach(function (p, i) { var q = project(p.lat, p.lng, z); sx.push(q.x - left); sy.push(q.y - top); pts.push((q.x - left).toFixed(1) + " " + (q.y - top).toFixed(1)); });
    /* Display only (data and route are untouched): pins that would sit almost exactly on top of each other are nudged
       sideways so each stays visible and tappable; the nudge shrinks to nothing as the user zooms in. */
    var MIN = 44, ox = sx.slice();
    for (var a = 0; a < sx.length; a++) for (var b = a + 1; b < sx.length; b++) {
      var ddx = sx[b] - sx[a], ddy = sy[b] - sy[a], dd = Math.sqrt(ddx * ddx + ddy * ddy);
      if (dd < MIN * 0.67) { var push = (MIN - Math.abs(ddx)) / 2; if (push > 0) { var sg = ddx >= 0 ? 1 : -1; ox[a] -= sg * push; ox[b] += sg * push; } }
    }
    self.places.forEach(function (p, i) {
      self.pins[i].style.transform = "translate(" + ox[i] + "px," + sy[i] + "px)"; self.pins[i].style.zIndex = i === self.sel ? 9 : 1;
    });
    self.pathEl.setAttribute("d", pts.length > 1 ? "M" + pts.join("L") : "");
  };
  MiniMap.prototype.fit = function () {
    var self = this, w = self.host.clientWidth, h = self.host.clientHeight; if (!w || !h || !self.places.length) return;
    var lats = self.places.map(function (p) { return p.lat; }), lngs = self.places.map(function (p) { return p.lng; });
    var minLa = Math.min.apply(0, lats), maxLa = Math.max.apply(0, lats), minLn = Math.min.apply(0, lngs), maxLn = Math.max.apply(0, lngs);
    var padX = Math.min(70, w * .16), padTop = self.o.padTop ? self.o.padTop() : Math.min(h * .42, 150), padBot = self.o.padBot ? self.o.padBot() : 56, z;
    for (z = 17; z > 3; z--) {
      var a = project(maxLa, minLn, z), b = project(minLa, maxLn, z);
      if (b.x - a.x <= w - padX * 2 && b.y - a.y <= h - padTop - padBot) break;
    }
    self.stop(); self.z = Math.min(z+2, 16);
    var A = project(maxLa, minLn, self.z), B = project(minLa, maxLn, self.z);
    self.cx = (A.x + B.x) / 2; self.cy = (A.y + B.y) / 2 - (padTop - padBot) / 2; self.render();
  };
  MiniMap.prototype.zoomBy = function (dz) {
    var self = this, z2 = Math.max(4, Math.min(18, self.z + dz)); if (z2 === self.z) return;
    self.stop(true);
    var f = Math.pow(2, z2 - self.z); self.z = z2; self.cx *= f; self.cy *= f;
    for (var k in self.tiles) self.tilesEl.removeChild(self.tiles[k]); self.tiles = {}; self.render();
  };
  MiniMap.prototype.select = function (i, pan) {
    var self = this, n = self.places.length; if (!n) return;
    i = (i + n) % n; self.sel = i; self.stop();
    self.pins.forEach(function (p, j) { p.classList.toggle("on", j === i); });
    if (pan) {
      var q = project(self.places[i].lat, self.places[i].lng, self.z), sx = self.cx, sy = self.cy, tx = q.x, ty = q.y - self.host.clientHeight * .12, t0 = performance.now(); self.goal = { x: tx, y: ty };
      (function step(t) { var k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3); self.cx = sx + (tx - sx) * e; self.cy = sy + (ty - sy) * e; self.render(); self.anim = k < 1 ? requestAnimationFrame(step) : 0; })(t0);
    } else self.render();
    if (self.o.onSelect) self.o.onSelect(i);
  };
  window.MiniMap = MiniMap;
})();
