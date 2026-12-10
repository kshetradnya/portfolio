/* Robot-eye ASCII loader. Runs in <head>. The eye opens, looks around, blinks,
   zooms, becomes the ✦ mark, sparkles bloom, then the whole screen breaks into
   pixels and reveals the page. Adds `eye-loaded` to <html> 25% into the
   dissolve. Plays once per browser session. */
(function(){
  var cfg = Object.assign({ speed:1, once:true, bg:'#07080B', accent:'#8CC8FF', cream:'#E6EDF5' }, window.EyeLoaderConfig || {});
  var root = document.documentElement, KEY = 'kp-eyeloader-seen';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RAMP = " .`-':,_^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@";
  var NCH = RAMP.length, CW = 8, CH = 12;
  var OPEN_S = .5, LOOK_S = 1.5, BLINK = 2.4, ZOOM_S = 3.5, MORPH_S = 4.215, SPARK_S = 4.935, DIS = 6.235, DIS_D = 1.3;

  function seen(){ try{ return sessionStorage.getItem(KEY) === '1' }catch(e){ return false } }
  function mark(){ try{ sessionStorage.setItem(KEY, '1') }catch(e){} }
  function fire(){ document.dispatchEvent(new CustomEvent('eyeloader:done')) }
  function loaded(){ root.classList.add('eye-loaded') }

  var running = false, S = null;
  window.EyeLoader = {
    replay:function(){ if (running) return; root.classList.remove('eye-loaded', 'eye-static'); run() },
    skip:function(){ if (S && S.t < DIS) S.t = DIS }
  };

  if (reduce){ root.classList.add('eye-loaded', 'eye-static'); document.addEventListener('DOMContentLoaded', fire); return }
  if (cfg.once && seen()){
    /* already watched this session: just play the page entrance */
    document.addEventListener('DOMContentLoaded', function(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ loaded(); fire() }) }) });
    return;
  }
  run();

  /* ------------------------------------------------------------------ */
  function hex(h){ h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)] }
  function mix(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] }
  function css(c, a){ return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : a) + ')' }
  function ramp16(stops){
    var out = [];
    for (var i = 0; i < 16; i++){
      var x = i / 15 * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(x));
      out.push(css(mix(stops[k], stops[k + 1], x - k)));
    }
    return out;
  }
  function eio(x){ x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }
  function clamp(x){ return x < 0 ? 0 : x > 1 ? 1 : x }

  function run(){
    running = true;
    var BG = hex(cfg.bg), AC = hex(cfg.accent), CR = hex(cfg.cream), W0 = [255, 255, 255], K0 = [0, 0, 0];
    var deep = mix(AC, BG, .8);
    var RAMPS = [ramp16([deep, mix(AC, K0, .38), AC, mix(AC, W0, .5), W0]), ramp16([deep, mix(CR, BG, .62), CR, W0])];
    var DEEP = css(deep), ACC = css(AC);

    /* no flash before the first frame */
    var cover = document.createElement('style');
    cover.textContent = 'html::after{content:"";position:fixed;inset:0;background:' + cfg.bg + ';z-index:2147483646;pointer-events:none}';
    (document.head || root).appendChild(cover);
    var savedOverflow = root.style.overflow; root.style.overflow = 'hidden';

    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:block;pointer-events:auto;background:transparent;width:100vw;height:100vh';
    root.appendChild(cv);
    var ctx = cv.getContext('2d');
    var frame = document.createElement('canvas'), fctx = frame.getContext('2d');
    var rem = document.createElement('canvas'), rctx = rem.getContext('2d');
    var atlas = document.createElement('canvas'), actx = atlas.getContext('2d');

    var W, H, dpr, cols, rows, appear, dust, jit, sparks, lastJ = -1;
    var fib = [24, 48, 96].map(function(n){ var a = []; for (var i = 0; i < n; i++) a.push(Math.random()); return a });

    function size(){
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      [cv, frame, rem].forEach(function(c){ c.width = Math.round(W * dpr); c.height = Math.round(H * dpr) });
      cols = Math.ceil(W / CW); rows = Math.ceil(H / CH);
      var n = cols * rows;
      appear = new Float32Array(n); dust = new Float32Array(n); jit = new Float32Array(n);
      for (var i = 0; i < n; i++){
        var r = (i / cols) | 0;
        appear[i] = Math.random() * .33 + r / rows * .12;
        dust[i] = Math.random() < .55 ? .03 + Math.random() * .1 : 0;
      }
      sparks = [];
      var count = Math.round(W * H / 8000);
      for (var s = 0; s < count; s++) sparks.push({
        x:Math.random() * W, y:Math.random() * H, size:7 + 48 * Math.pow(Math.random(), 3.2),
        born:SPARK_S + Math.random() * .75 * 1.3, f:2 + Math.random() * 3, ph:Math.random() * 6.283
      });
      buildAtlas();
    }
    function buildAtlas(){
      atlas.width = NCH * CW * dpr; atlas.height = 32 * CH * dpr;
      actx.setTransform(dpr, 0, 0, dpr, 0, 0);
      actx.font = '600 11px ui-monospace, Menlo, Consolas, monospace';
      actx.textAlign = 'center'; actx.textBaseline = 'middle';
      for (var r = 0; r < 2; r++) for (var s = 0; s < 16; s++){
        actx.fillStyle = RAMPS[r][s];
        for (var c = 1; c < NCH; c++) actx.fillText(RAMP[c], c * CW + CW / 2, (r * 16 + s) * CH + CH / 2 + .5);
      }
    }

    /* ---------- eye model ---------- */
    var E = {}, oR, oP, oB;
    var LOOK = [[0, 0, 0], [.12, 0, 0], [.24, -.42, .02], [.40, -.42, .02], [.50, .38, -.04], [.64, .38, -.04], [.74, -.12, -.16], [.86, -.12, -.16], [1, 0, 0]];
    function state(t){
      var open = .04;
      if (t >= OPEN_S) open = .04 + .96 * eio((t - OPEN_S) / 1);
      if (t >= BLINK && t < BLINK + .24) open *= 1 - .97 * Math.sin(Math.PI * (t - BLINK) / .24);
      var gx = 0, gy = 0;
      if (t > LOOK_S && t < LOOK_S + 2){
        var f = (t - LOOK_S) / 2;
        for (var i = 0; i < LOOK.length - 1; i++) if (f >= LOOK[i][0] && f <= LOOK[i + 1][0]){
          var k = eio((f - LOOK[i][0]) / (LOOK[i + 1][0] - LOOK[i][0]));
          gx = LOOK[i][1] + (LOOK[i + 1][1] - LOOK[i][1]) * k; gy = LOOK[i][2] + (LOOK[i + 1][2] - LOOK[i][2]) * k; break;
        }
      }
      var lift = .06 * Math.max(0, -gy);
      E.t = t; E.gx = gx; E.gy = gy;
      E.top = -(.5 + lift) * open; E.bot = .5 * open;
      E.zoom = 1 + .9 * eio((t - ZOOM_S) / 1.3);
      E.base = Math.min(W * .37, H * .6);
      E.U = E.base * E.zoom;
      E.m = t > MORPH_S ? eio((t - MORPH_S) / 1.2) : 0;
      E.sp = clamp((t - SPARK_S) / 1.3);
      E.R = .47 * (1 - .06 * E.m) * (1 + .015 * Math.sin(9 * t));
      E.pr = .39 * (1 + .05 * Math.sin(t * 1.6));
    }
    function fibre(a){
      var u = (a / 6.2832 + .5), v = 0, w = [.5, .3, .2];
      for (var j = 0; j < 3; j++){
        var arr = fib[j], n = arr.length, x = u * n, i0 = Math.floor(x), fr = x - i0, s = fr * fr * (3 - 2 * fr);
        v += w[j] * (arr[((i0 % n) + n) % n] * (1 - s) + arr[(((i0 + 1) % n) + n) % n] * s);
      }
      return v;
    }
    /* sets oR (ramp 0 orange / 1 cream), oP (ramp position), oB (brightness); returns false for empty */
    function shade(ex, ey){
      var m = E.m, fade = 1 - m;
      var icx = E.gx * .5, icy = E.gy * .5, dx = ex - icx, dy = ey - icy;
      if (m > 0){
        var p = 2 - 1.5 * m, ax = Math.abs(dx) / E.R, ay = Math.abs(dy) / E.R;
        if (ax < 1 && ay < 1){
          var q = Math.pow(ax, p) + Math.pow(ay, p);
          if (q < 1){
            var rr = Math.pow(q, 1 / p);
            oR = 0; oP = .5 + .22 * (1 - rr) + .35 * E.sp; oB = .62 + .35 * (1 - rr) + .3 * E.sp; return true;
          }
        }
      }
      if (fade < .01) return false;
      var r = Math.sqrt(ex * ex + ey * ey), axx = Math.abs(ex);
      var top = E.top, bot = E.bot;
      var inTop = ey < top && (r < .6 || (axx < .64 && ey > top - .17));
      var inBot = ey > bot && (r < .6 || (axx < .64 && ey < bot + .17));
      if (inTop || inBot){
        var dist = inTop ? top - ey : ey - bot;
        oR = 0; oP = .56; oB = (Math.floor(dist / .042) % 2) ? .7 : .95;
        if (dist < .025){ oB += .25; oP += .15 }
        oB *= (1 - .3 * Math.pow(axx / .64, 4)) * fade; return true;
      }
      if (r < .6){
        var d = Math.sqrt(dx * dx + dy * dy);
        if (m === 0 && d < .47){
          var rn = d / .47, wx = dx / .47 + .36, wy = dy / .47 + .36;
          if (Math.abs(wx) < .14 && Math.abs(wy) < .14 && Math.abs(wx) > .011 && Math.abs(wy) > .011){ oR = 1; oP = 1; oB = 1; return true }
          var cx2 = dx / .47 - .3, cy2 = dy / .47 - .28;
          if (cx2 * cx2 + cy2 * cy2 < .0036){ oR = 1; oP = 1; oB = 1; return true }
          if (rn < E.pr){ oR = 0; oP = .05; oB = .02; return true }
          var rings = .5 + .5 * Math.cos(rn * 9 * Math.PI);
          var fb = fibre(Math.atan2(dy, dx));
          var coll = .25 * Math.exp(-Math.pow((rn - .6) / .06, 2));
          var limb = rn > .9 ? .55 : 1, near = rn < .5 ? .9 : 1;
          var light = 1 + .15 * (dy / .47);
          var tsh = .55 * Math.exp(-(ey - top) / .12);
          oR = 0; oP = .58 + .2 * (1 - rn) + .08 * rings;
          oB = (.74 + .22 * rings + .12 * fb + coll) * limb * near * light * (1 - tsh); return true;
        }
        var glow = Math.exp(-Math.pow((r - .6) / .03, 2));
        oR = 0; oP = .12 + .3 * glow; oB = (.13 + .45 * glow) * (1 - .5 * Math.exp(-(ey - top) / .1)) * fade; return true;
      }
      if (r < .67){ oR = 0; oP = .08; oB = .22 * fade; return true }
      var bx = axx - .82, by = Math.abs(ey) - .47, bd = bx * bx + by * by;
      if (bd < .000625){ oR = 1; oP = .9; oB = .85 * fade; return true }
      if (bd < .003025){ oR = 1; oP = .25; oB = .2 * fade; return true }
      var x4 = ex * ex * ex * ex, yy = ey / .74, qq = x4 + yy * yy * yy * yy;
      if (qq < 1){
        var dome = 1 - .32 * qq * qq, lt = 1 - .12 * ey;
        var seam = Math.abs(axx - .74) < .012 ? .45 : 1, outl = qq > .92 ? .55 : 1;
        oR = 1; oP = .6 + .2 * dome; oB = .95 * dome * lt * seam * outl * fade; return true;
      }
      return false;
    }

    function drawFrame(t){
      state(t);
      fctx.setTransform(1, 0, 0, 1, 0, 0);
      fctx.globalAlpha = 1; fctx.fillStyle = cfg.bg; fctx.fillRect(0, 0, frame.width, frame.height);
      var j = Math.floor(t * 12);
      if (j !== lastJ){ lastJ = j; for (var q = 0; q < jit.length; q++) jit[q] = (Math.random() * 2 - 1) * .08 }
      var cx = W / 2, cy = H / 2, U = E.U, dmul = 1 - .5 * E.sp;
      var dw = CW * dpr, dh = CH * dpr;
      for (var r = 0; r < rows; r++){
        var py = r * CH + CH / 2, ey = (py - cy) / U, scan = (r & 1) ? .84 : 1;
        for (var c = 0; c < cols; c++){
          var i = r * cols + c;
          var fa = clamp((t - appear[i]) / .15);
          if (fa <= 0) continue;
          var ex = (c * CW + CW / 2 - cx) / U;
          var b, rp, pos;
          var dv = dust[i] * dmul;
          if (shade(ex, ey) && oB > dv){ b = oB; rp = oR; pos = oP }
          else if (dv > 0){ b = dv; rp = 1; pos = .05 }
          else continue;
          b = clamp((b + jit[i]) * scan);
          var ci = Math.round(b * (NCH - 1));
          if (ci <= 0) continue;
          var st = Math.round(clamp(pos) * 15);
          fctx.globalAlpha = fa * (.3 + .7 * b);
          fctx.drawImage(atlas, ci * dw, (rp * 16 + st) * dh, dw, dh, c * dw, r * dh, dw, dh);
        }
      }
      fctx.globalAlpha = 1;
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* sparkles */
      if (t > SPARK_S){
        fctx.textAlign = 'center'; fctx.textBaseline = 'middle';
        var A = AC, Bc = hex('#E4F2FF');
        for (var s = 0; s < sparks.length; s++){
          var sp = sparks[s], age = t - sp.born;
          if (age <= 0) continue;
          var fin = clamp(age / .25), tw = .65 + .35 * Math.sin(age * sp.f * 6.2832 + sp.ph);
          var col = css(mix(A, Bc, clamp(age / .9)));
          var fs = sp.size * (.75 + .25 * tw) * fin;
          if (fs < 1) continue;
          fctx.globalAlpha = fin * tw;
          fctx.shadowBlur = (4 + .35 * sp.size) * dpr; fctx.shadowColor = col; fctx.fillStyle = col;
          fctx.font = fs + 'px system-ui, "Segoe UI Symbol", sans-serif';
          fctx.fillText('✦', sp.x, sp.y);
        }
        fctx.shadowBlur = 0; fctx.globalAlpha = 1;
      }
      /* progress bar */
      if (t > MORPH_S){
        var pa = clamp((t - MORPH_S) / .2), tw2 = Math.min(260, W * .5);
        fctx.globalAlpha = pa;
        fctx.fillStyle = DEEP; fctx.fillRect(16, H - 42, tw2, 4);
        fctx.fillStyle = ACC; fctx.fillRect(16, H - 42, tw2 * eio((t - MORPH_S) / (DIS - MORPH_S)), 4);
        fctx.globalAlpha = 1;
      }
    }

    /* ---------- dissolve ---------- */
    var D = null;
    function startDissolve(){
      cv.style.pointerEvents = 'none';
      rem.width = frame.width; rem.height = frame.height;
      rctx.setTransform(1, 0, 0, 1, 0, 0);
      rctx.drawImage(frame, 0, 0);
      var px = fctx.getImageData(0, 0, frame.width, frame.height).data;
      var B = 12, bc = Math.ceil(W / B), br = Math.ceil(H / B);
      var seeds = sparks.map(function(s){ return [s.x, s.y, s.size] });
      seeds.push([W / 2, H / 2, E.base * 1.9 * .47 * 2.2]);
      var dist = new Float32Array(bc * br), maxd = 0;
      for (var r = 0; r < br; r++) for (var c = 0; c < bc; c++){
        var x = c * B + B / 2, y = r * B + B / 2, best = 1e9;
        for (var k = 0; k < seeds.length; k++){
          var sd = seeds[k], dd = Math.max(0, Math.hypot(x - sd[0], y - sd[1]) - 1.2 * sd[2]) / (1 + sd[2] / 30);
          if (dd < best) best = dd;
        }
        dist[r * bc + c] = best; if (best > maxd) maxd = best;
      }
      var blocks = [];
      for (var i = 0; i < dist.length; i++) blocks.push({ i:i, d:(.72 * dist[i] / (maxd || 1) + .15 * Math.random()) * DIS_D });
      blocks.sort(function(a, b){ return a.d - b.d });
      var burst = sparks.map(function(s){
        var bi = Math.min(br - 1, Math.max(0, (s.y / B) | 0)) * bc + Math.min(bc - 1, Math.max(0, (s.x / B) | 0));
        return { s:s, d:(.72 * dist[bi] / (maxd || 1)) * DIS_D, done:false };
      });
      D = { B:B, bc:bc, px:px, blocks:blocks, next:0, parts:[], burst:burst, t0:S.t, slices:[] };
    }
    function sample(x, y){
      var w = frame.width, X = Math.min(w - 1, Math.max(0, Math.round(x * dpr))), Y = Math.min(frame.height - 1, Math.max(0, Math.round(y * dpr)));
      var o = (Y * w + X) * 4; return [D.px[o], D.px[o + 1], D.px[o + 2]];
    }
    function stepDissolve(dt, el){
      var B = D.B;
      rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      while (D.next < D.blocks.length && D.blocks[D.next].d <= el){
        var bl = D.blocks[D.next++], c = bl.i % D.bc, r = (bl.i / D.bc) | 0, x = c * B, y = r * B;
        rctx.clearRect(x, y, B, B);
        var pts = [[x + 6, y + 6], [x + 2, y + 2], [x + 10, y + 2], [x + 2, y + 10], [x + 10, y + 10]], col = [0, 0, 0];
        for (var p = 0; p < 5; p++){ var s = sample(pts[p][0], pts[p][1]); col[0] += s[0] / 5; col[1] += s[1] / 5; col[2] += s[2] / 5 }
        var lum = (.2126 * col[0] + .7152 * col[1] + .0722 * col[2]) / 255;
        if (lum > .32 && D.parts.length < 4000){
          var cs = css(col);
          if (lum > .62){ for (var q = 0; q < 4; q++) D.parts.push(part(x + (q % 2) * 6, y + (q >> 1) * 6, 6, cs, 0)) }
          else D.parts.push(part(x, y, B, cs, 0));
        }
      }
      for (var b = 0; b < D.burst.length; b++){
        var bu = D.burst[b];
        if (!bu.done && bu.d <= el){
          bu.done = true;
          var n = 6 + bu.s.size / 5;
          for (var z = 0; z < n; z++) D.parts.push(part(bu.s.x, bu.s.y, 2 + Math.random() * 3, Math.random() < .5 ? '#fff' : '#BFE0FF', 8));
        }
      }
      for (var k = D.parts.length - 1; k >= 0; k--){
        var pt = D.parts[k];
        pt.vy += 900 * dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
        if (pt.life <= 0 || pt.y > H + 40) D.parts.splice(k, 1);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(rem, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (el < DIS_D * .6){
        for (var g = 0; g < 3; g++){
          var hgt = 6 + Math.random() * 26, sy = Math.random() * (H - hgt), sh = (10 + Math.random() * 40) * (Math.random() < .5 ? -1 : 1);
          ctx.drawImage(rem, 0, sy * dpr, rem.width, hgt * dpr, sh, sy, W, hgt);
        }
      }
      for (var m = 0; m < D.parts.length; m++){
        var pp = D.parts[m];
        ctx.globalAlpha = clamp(pp.life);
        ctx.shadowBlur = pp.glow * dpr; ctx.shadowColor = pp.c; ctx.fillStyle = pp.c;
        ctx.fillRect(pp.x, pp.y, pp.s, pp.s);
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    function part(x, y, s, c, glow){
      return { x:x, y:y, s:s, c:c, glow:glow, vx:(Math.random() * 2 - 1) * 140, vy:-60 - Math.random() * 220, life:1 };
    }

    /* ---------- loop ---------- */
    S = { t:0 };
    var raf = 0, last = 0, firstDrawn = false, loadedFired = false;
    function skip(){ if (S.t < DIS) S.t = DIS }
    function onResize(){ if (!D) size() }
    addEventListener('pointerdown', skip, true);
    addEventListener('keydown', skip, true);
    addEventListener('resize', onResize);

    function loop(now){
      var dt = last ? Math.min(.1, (now - last) / 1000) * cfg.speed : 0;
      last = now;
      S.t += dt;
      if (S.t < DIS){
        drawFrame(S.t);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(frame, 0, 0);
        if (!firstDrawn){ firstDrawn = true; cover.remove() }
      } else {
        if (!D){ drawFrame(Math.min(S.t, DIS - .001)); startDissolve(); if (!firstDrawn){ firstDrawn = true; cover.remove() } }
        var el = S.t - DIS;
        stepDissolve(dt, el);
        if (!loadedFired && el >= DIS_D * .25){ loadedFired = true; loaded() }
        if (el >= DIS_D && D.parts.length === 0){ finish(); return }
      }
      raf = requestAnimationFrame(loop);
    }
    function finish(){
      cancelAnimationFrame(raf);
      removeEventListener('pointerdown', skip, true);
      removeEventListener('keydown', skip, true);
      removeEventListener('resize', onResize);
      cv.remove(); cover.remove();
      D = null; frame.width = rem.width = atlas.width = 0;
      root.style.overflow = savedOverflow;
      if (!loadedFired) loaded();
      running = false; S = null;
      mark(); fire();
    }
    function begin(){
      if (begin.done) return; begin.done = true;
      size(); raf = requestAnimationFrame(loop);
    }
    var fr = document.fonts && document.fonts.ready;
    if (fr) fr.then(begin);
    setTimeout(begin, 300);
  }
})();
