/* The chrome rail: items hang edge-on (rotateY -74deg under 900px perspective)
   and swing round to face you on hover. Click lifts one off the rail into a
   centred detail view while the rest of the page washes out.
   Used by built.html (hanging files), fits.html (garments), songs.html (records).

   Rail({
     items, title, titleDeva, band:[...words], next:{href,label},
     paint(el, k),            // draw item k into el (any size, 509.6×530 ratio)
     cap(k) -> [line1, line2],// caption under the faced item
     info(k) -> {sub, desc, action:{href,label,external}}  // detail text
     slot, gap, arrowOff,     // layout tweaks
     onOpen(bigEl, k)         // extra animation on the detail item
   })                                                                        */
(function(){
  window.Rail = function(cfg){
    var N = cfg.items.length, CX = 750;
    var SLOT = cfg.slot || 108, OPEN = cfg.gap || 86;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var body = document.body;

    var art = document.createElement('div'); art.id = 'art';
    var arrowOff = cfg.arrowOff || 300;
    art.innerHTML =
      '<div id="ptitle" class="dim"><span class="lbl"><span class="dv">' + cfg.titleDeva + '</span>&nbsp; ✦ &nbsp;' + String(N).padStart(2, '0') + ' ' + (cfg.unit || 'pieces') + '</span><h1>' + cfg.title + '</h1></div>' +
      '<div id="rail" class="dim"></div>' +
      '<div id="rack" class="dim"></div>' +
      '<div id="cap" class="dimmer"><b></b><span></span></div>' +
      '<a id="avail" class="pill ui dim dimmer" href="' + cfg.next.href + '">' + cfg.next.label + '</a>' +
      '<div id="band" class="dimmer"><div class="track"></div></div>' +
      '<div id="det">' +
        '<div class="hit"></div><div id="big2"></div><div id="big"></div>' +
        '<button class="arr" id="prev" aria-label="Previous" style="left:calc(50% - ' + arrowOff + 'px)"><svg viewBox="0 0 24 24"><path d="M15 5L8 12L15 19"/></svg></button>' +
        '<button class="arr" id="next" aria-label="Next" style="left:calc(50% + ' + (arrowOff - 46) + 'px)"><svg viewBox="0 0 24 24"><path d="M9 5L16 12L9 19"/></svg></button>' +
        '<div id="info"><div id="num"></div><div id="name"></div><div id="price"></div><p id="desc"></p><a class="pill ui" id="act" href="#"></a></div>' +
        '<button class="ui" id="close">Close / <span class="dv">&nbsp;बंद</span></button>' +
      '</div>';
    var stage = document.createElement('div'); stage.id = 'stage';
    stage.appendChild(art); body.appendChild(stage);
    var $ = function(id){ return document.getElementById(id) };
    var rack = $('rack'), cap = $('cap'), big = $('big'), big2 = $('big2');

    /* band */
    var track = $('band').firstChild, words = cfg.band, html = '';
    for (var r = 0; r < 28; r++) words.forEach(function(w){ html += '<span>' + w + '</span><span>✦</span>' });
    track.innerHTML = html;

    /* fit the 1500×1000 artboard below the top bar */
    function fit(){
      var w = innerWidth, h = innerHeight, topPad = w < 768 ? 56 : 70;
      var phone = w < 600 && w / h < 1;
      body.classList.toggle('phone', phone);
      var k = Math.min(w / (phone ? 960 : w / h < 1 ? 1180 : 1500), (h - topPad) / 1000);
      art.style.transform = 'scale(' + k + ')';
      art.style.left = (w - 1500 * k) / 2 + 'px';
      art.style.top = (topPad + (h - topPad - 1000 * k) / 2) + 'px';
    }
    fit(); addEventListener('resize', fit);

    /* items */
    var G = [], hov = -1, open = -1;
    cfg.items.forEach(function(it, k){
      var g = document.createElement('div'); g.className = 'g';
      g.innerHTML = '<i></i>'; rack.appendChild(g); G.push(g);
      cfg.paint(g.firstChild, k);
      g.addEventListener('pointerenter', function(){ if (open < 0){ hov = k; layout(); if (window.Cursor) window.Cursor.force = 'open' } });
      g.addEventListener('click', function(){ openG(k) });
    });
    rack.addEventListener('pointerleave', function(){ if (open < 0){ hov = -1; layout() } });

    function layout(){
      for (var k = 0; k < N; k++){
        var x = CX + (k - (N - 1) / 2) * SLOT;
        if (hov >= 0 && k !== hov) x += Math.sign(k - hov) * OPEN;
        G[k].style.left = x + 'px';
        G[k].classList.toggle('face', k === hov);
      }
      if (hov >= 0){
        var c = cfg.cap(hov);
        cap.style.left = G[hov].style.left;
        cap.firstChild.textContent = c[0]; cap.lastChild.textContent = c[1];
        cap.classList.add('on');
      } else cap.classList.remove('on');
      if (window.Cursor) window.Cursor.force = open >= 0 ? null : null;
    }
    layout();

    function fill(k){
      $('num').textContent = String(k + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
      var inf = cfg.info(k);
      $('name').textContent = inf.name;
      $('price').textContent = inf.sub || '';
      var d = $('desc'); d.textContent = inf.desc || ''; d.style.display = inf.desc ? '' : 'none';
      var a = $('act');
      if (inf.action){ a.style.display = ''; a.textContent = inf.action.label; a.href = inf.action.href; if (inf.action.external){ a.target = '_blank'; a.rel = 'noopener' } else { a.removeAttribute('target') } }
      else a.style.display = 'none';
    }
    var EASE = 'cubic-bezier(.2,.8,.2,1)';
    function openG(k){
      if (open >= 0) return;
      open = k; hov = k; layout();
      var gx = parseFloat(G[k].style.left);
      big.getAnimations().forEach(function(a){ a.cancel() });
      big.style.opacity = '';
      cfg.paint(big, k); fill(k);
      body.classList.add('open');
      big.animate([{ transform:'translate(' + (gx - 750) + 'px,-8px) scale(.61)', opacity:1 }, { transform:'none', opacity:1 }], { duration:reduce ? 1 : 750, easing:EASE, fill:'forwards' });
      G[k].style.visibility = 'hidden';
      if (cfg.onOpen) cfg.onOpen(big, k, reduce ? 0 : 600);
    }
    function step(d){
      if (open < 0) return;
      var from = open; open = (open + d + N) % N;
      fill(open);
      G[from].style.visibility = ''; G[open].style.visibility = 'hidden';
      hov = open; layout();
      cfg.paint(big2, from);
      big2.animate([{ transform:'none', opacity:1, filter:'blur(0)' }, { transform:'translateX(' + (-d * 120) + 'px) scale(.94)', opacity:0, filter:'blur(6px)' }], { duration:reduce ? 1 : 600, easing:EASE });
      big.getAnimations().forEach(function(a){ a.cancel() });
      cfg.paint(big, open);
      big.animate([{ transform:'translateX(' + (d * 120) + 'px) scale(.94)', opacity:0, filter:'blur(6px)' }, { transform:'none', opacity:1, filter:'blur(0)' }], { duration:reduce ? 1 : 600, easing:EASE, fill:'forwards' });
      if (cfg.onOpen) cfg.onOpen(big, open, reduce ? 0 : 350);
    }
    function closeG(){
      if (open < 0) return;
      var k = open, gx = parseFloat(G[k].style.left);
      big.getAnimations().forEach(function(a){ a.cancel() });
      big.animate([{ transform:'none', opacity:1 }, { transform:'translate(' + (gx - 750) + 'px,-8px) scale(.61)', opacity:1 }], { duration:reduce ? 1 : 650, easing:EASE, fill:'forwards' });
      if (cfg.onClose) cfg.onClose(big);
      body.classList.remove('open');
      open = -2;
      setTimeout(function(){
        G[k].style.visibility = '';
        big.getAnimations().forEach(function(a){ a.cancel() });
        big.style.opacity = 0;
        open = -1; hov = -1; layout();
      }, reduce ? 1 : 650);
    }
    $('prev').onclick = function(){ step(-1) };
    $('next').onclick = function(){ step(1) };
    $('close').onclick = closeG;
    document.querySelector('#det .hit').onclick = closeG;
    addEventListener('keydown', function(e){
      if (open >= 0){
        if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'Escape') closeG();
        return;
      }
      if (open !== -1) return;
      if (e.key === 'ArrowRight'){ hov = Math.min(N - 1, hov + 1); layout() }
      else if (e.key === 'ArrowLeft'){ hov = hov < 0 ? N - 1 : Math.max(0, hov - 1); layout() }
      else if (e.key === 'Enter' && hov >= 0 && (document.activeElement === document.body || !document.activeElement)) openG(hov);
    });
    /* ring cursor shows OPEN over the faced item */
    rack.addEventListener('pointermove', function(e){
      var g = e.target.closest('.g');
      if (window.Cursor) window.Cursor.force = g ? 'open' : null;
    });
    rack.addEventListener('pointerleave', function(){ if (window.Cursor) window.Cursor.force = null });
    document.getElementById('det').addEventListener('pointerover', function(){ if (window.Cursor) window.Cursor.force = null });

    window.__closet = { openG:openG, step:step, closeG:closeG, setHov:function(k){ hov = k; layout() } };
  };
})();
