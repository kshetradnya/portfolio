/* Shared chrome for every page: top bar, grain, ring cursor, ember page wipe.
   Each page sets <body data-page="home|built|things|fits|songs">. */
(function(){
  var SPARK = 'M23 0C24.6 13.8 32.2 21.4 46 23C32.2 24.6 24.6 32.2 23 46C21.4 32.2 13.8 24.6 0 23C13.8 21.4 21.4 13.8 23 0Z';
  window.SPARK_PATH = SPARK;
  var page = document.body.getAttribute('data-page') || 'home';
  var KP = window.KP || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- top bar ---------- */
  var pages = [['built','Built','built.html'],['things','Things I do','things.html'],['fits','Fits','fits.html'],['songs','Songs','songs.html']];
  var top = document.createElement('header');
  top.className = 'top';
  var left = page === 'home'
    ? '<span class="back lbl" style="opacity:.9">' + (KP.role || 'Portfolio') + '</span>'
    : '<a class="back lbl" href="index.html"><span class="box">← Back / <span class="dv">&nbsp;मागे</span></span></a>';
  top.innerHTML = left +
    '<a class="logo" href="index.html" aria-label="' + (KP.name||'Home') + ' — home">' +
      '<span class="l1"><svg viewBox="0 0 46 46" aria-hidden="true"><path fill="currentColor" d="' + SPARK + '"/></svg>' + (KP.deva||'') + '</span>' +
      '<span class="l2">' + (KP.name||'') + '</span></a>' +
    '<nav class="nav lbl" aria-label="Pages">' + pages.map(function(p){
      return '<a href="' + p[2] + '"' + (p[0] === page ? ' aria-current="page"' : '') + '>' + p[1] + '</a>';
    }).join('') + '</nav>';
  document.body.prepend(top);

  /* ---------- grain ---------- */
  var g = document.createElement('div'); g.className = 'grain'; g.setAttribute('aria-hidden','true');
  document.body.appendChild(g);

  /* ---------- ember page wipe ---------- */
  var wipe = document.createElement('div'); wipe.className = 'wipe'; wipe.setAttribute('aria-hidden','true');
  wipe.innerHTML = '<svg viewBox="0 0 46 46"><path fill="currentColor" d="' + SPARK + '"/></svg>';
  document.body.appendChild(wipe);
  var root = document.documentElement;
  if (root.classList.contains('wipe-in')){
    try{ sessionStorage.removeItem('kp-wipe') }catch(e){}
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      root.classList.remove('wipe-in');
      wipe.animate([{transform:'none'},{transform:'translateY(-101%)'}],{duration:reduce?1:760,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'});
    })});
  }
  document.addEventListener('click', function(e){
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
    e.preventDefault();
    try{ sessionStorage.setItem('kp-wipe','1') }catch(err){}
    wipe.getAnimations().forEach(function(x){x.cancel()});
    var anim = wipe.animate([{transform:'translateY(101%)'},{transform:'none'}],{duration:reduce?1:560,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'});
    anim.onfinish = function(){ location.href = href };
  });
  window.addEventListener('pageshow', function(e){
    if (e.persisted){ wipe.getAnimations().forEach(function(x){x.cancel()}); root.classList.remove('wipe-in') }
  });

  /* ---------- blob cursor ---------- */
  var C = window.Cursor = { force:null, hover:'', label:function(a, b){ lbl.innerHTML = '<span>' + a + '<em>' + b + '</em></span>' } };
  var fine = matchMedia('(pointer:fine)').matches;
  var defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  defs.setAttribute('class', 'goo-defs'); defs.setAttribute('aria-hidden', 'true');
  defs.innerHTML = '<filter id="kp-goo" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">' +
    '<feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/>' +
    '<feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="g"/>' +
    '<feComposite in="SourceGraphic" in2="g" operator="atop"/></filter>';
  var blob = document.createElement('div'); blob.className = 'blob off'; blob.setAttribute('aria-hidden', 'true');
  var TRAIL = reduce ? 0 : 4, SIZES = [16, 13, 10, 8];
  blob.innerHTML = '<i class="m"></i>' + SIZES.slice(0, TRAIL).map(function(s){ return '<i style="width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px 0 0 ' + (-s / 2) + 'px"></i>' }).join('');
  var lbl = document.createElement('div'); lbl.className = 'blob-lbl'; lbl.setAttribute('aria-hidden', 'true');
  C.label('OPEN', 'उघडा');
  /* the cursor goes on <html>, after <body>, so it stacks above the intro loader too */
  document.documentElement.appendChild(defs); document.documentElement.appendChild(blob); document.documentElement.appendChild(lbl);
  var drops = [].slice.call(blob.children), main = drops[0], trail = drops.slice(1);
  var mx = -200, my = -200, x = -200, y = -200, seen = false, P = trail.map(function(){ return { x:-200, y:-200 } });
  var sc = 1, st = 0, ang = 0;
  var SCALE = { '':1, btn:2.6, spine:1.7, open:4.4, hide:0 };
  addEventListener('pointermove', function(e){
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    mx = e.clientX; my = e.clientY;
    if (!seen){ seen = true; x = mx; y = my; P.forEach(function(p){ p.x = mx; p.y = my }) }
    blob.classList.remove('off');
  }, { passive:true });
  document.addEventListener('pointerover', function(e){
    var el = e.target.closest && e.target.closest('[data-cur],a,button,[role=button],input,select,textarea,label');
    C.hover = el ? (el.getAttribute('data-cur') || 'btn') : '';
  });
  document.documentElement.addEventListener('mouseleave', function(){ blob.classList.add('off') });
  addEventListener('blur', function(){ blob.classList.add('off') });
  var last = performance.now();
  function tick(now){
    var dt = Math.min(.05, (now - last) / 1000) || .016; last = now;
    var px = x, py = y, k = 1 - Math.exp(-24 * dt);
    x += (mx - x) * k; y += (my - y) * k;
    var vx = (x - px) / dt, vy = (y - py) / dt, sp = Math.sqrt(vx * vx + vy * vy);
    var state = C.force || C.hover || '', open = state === 'open';
    var tgt = SCALE[state] != null ? SCALE[state] : 1;
    sc += (tgt - sc) * (1 - Math.exp(-14 * dt));
    st += (((reduce || open) ? 0 : Math.min(sp / 2200, .5)) - st) * (1 - Math.exp(-12 * dt));
    if (sp > 40) ang = Math.atan2(vy, vx);
    blob.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    main.style.transform = 'rotate(' + ang + 'rad) scale(' + (sc * (1 + st)) + ',' + (sc * (1 - st * .5)) + ')';
    /* trail: each drop chases the one in front, a little slower */
    var lx = x, ly = y;
    for (var i = 0; i < P.length; i++){
      var kk = 1 - Math.exp(-(17 - i * 3) * dt), p = P[i];
      p.x += (lx - p.x) * kk; p.y += (ly - p.y) * kk;
      var dx = Math.max(-118, Math.min(118, p.x - x)), dy = Math.max(-118, Math.min(118, p.y - y));
      trail[i].style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + (open || state === 'hide' ? 0 : Math.min(1, sc)) + ')';
      lx = p.x; ly = p.y;
    }
    blob.classList.toggle('open', open);
    lbl.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    lbl.classList.toggle('on', open);
    requestAnimationFrame(tick);
  }
  if (fine) requestAnimationFrame(tick);
})();
