/* All the printed objects on the site, drawn as SVG in the one palette:
   magazine covers (home), VHS spines + covers (things), record sleeves
   (songs) and hanging files (built). Inline SVG so the page fonts apply. */
(function(){
  var P = { ink:'#0A0D12', ember:'#8CC8FF', cream:'#E6EDF5', clay:'#15233A', rust:'#3C6FA3', paper:'#DCE7F2', soft:'#C9E5FF', deep:'#05070A' };
  var SPARK = 'M23 0C24.6 13.8 32.2 21.4 46 23C32.2 24.6 24.6 32.2 23 46C21.4 32.2 13.8 24.6 0 23C13.8 21.4 21.4 13.8 23 0Z';
  function spark(x, y, s, fill){ return '<path transform="translate(' + x + ' ' + y + ') scale(' + (s/46) + ')" d="' + SPARK + '" fill="' + fill + '"/>' }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;') }

  var SCHEME = {
    ink:   { bg:P.ink,   fg:P.cream, ac:P.ember, sh:P.deep },
    ember: { bg:P.ember, fg:P.ink,   ac:P.cream, sh:P.rust },
    cream: { bg:'#DCE7F2', fg:P.ink, ac:P.ember, sh:'#C2D3E4' },
    clay:  { bg:P.clay,  fg:P.cream, ac:P.soft,  sh:'#0D1726' },
    rust:  { bg:P.rust,  fg:P.cream, ac:P.ink,   sh:'#2C5785' }
  };

  /* simple duotone icons in a 100×100 box: stroke = fg, fill accents = ac */
  var ICONS = {
    code:function(f,a){return '<path d="M34 28 L12 50 L34 72 M66 28 L88 50 L66 72" fill="none" stroke="'+f+'" stroke-width="8" stroke-linecap="square"/><path d="M58 18 L42 82" stroke="'+a+'" stroke-width="8"/>'},
    bulb:function(f,a){return '<circle cx="50" cy="40" r="26" fill="'+a+'"/><path d="M38 66 h24 v14 h-24z M42 86 h16" fill="'+f+'" stroke="'+f+'" stroke-width="5"/><path d="M44 42 l6 10 l6 -10" fill="none" stroke="'+f+'" stroke-width="4"/>'},
    hands:function(f,a){return '<path d="M50 84 C20 62 12 46 22 32 C30 22 44 24 50 36 C56 24 70 22 78 32 C88 46 80 62 50 84Z" fill="'+a+'"/><path d="M10 70 C24 70 34 76 50 84 C66 76 76 70 90 70" fill="none" stroke="'+f+'" stroke-width="6"/>'},
    gear:function(f,a){var s='';for(var i=0;i<8;i++){var t=i*Math.PI/4;s+='<rect x="45" y="6" width="10" height="16" fill="'+f+'" transform="rotate('+(i*45)+' 50 50)"/>'}return s+'<circle cx="50" cy="50" r="30" fill="'+f+'"/><circle cx="50" cy="50" r="13" fill="'+a+'"/>'},
    question:function(f,a){return '<circle cx="50" cy="50" r="40" fill="'+a+'"/><path d="M36 38 C36 24 64 22 64 38 C64 50 50 50 50 62" fill="none" stroke="'+f+'" stroke-width="8"/><rect x="45" y="70" width="10" height="10" fill="'+f+'"/>'},
    book:function(f,a){return '<path d="M8 24 C24 18 40 20 50 28 L50 84 C40 76 24 74 8 80Z" fill="'+a+'"/><path d="M92 24 C76 18 60 20 50 28 L50 84 C60 76 76 74 92 80Z" fill="'+f+'"/>'},
    note:function(f,a){return '<circle cx="30" cy="74" r="14" fill="'+a+'"/><circle cx="74" cy="64" r="14" fill="'+a+'"/><path d="M41 74 V22 L85 12 V64" fill="none" stroke="'+f+'" stroke-width="7"/><path d="M41 34 L85 24" stroke="'+f+'" stroke-width="7"/>'},
    hanger:function(f,a){return '<path d="M50 30 C50 20 60 18 60 12 C60 4 44 4 44 12" fill="none" stroke="'+f+'" stroke-width="5"/><path d="M50 30 L8 62 H92Z" fill="none" stroke="'+f+'" stroke-width="5" stroke-linejoin="round"/><path d="M22 62 L30 92 H70 L78 62Z" fill="'+a+'"/>'},
    ball:function(f,a){return '<circle cx="50" cy="50" r="38" fill="'+a+'"/><path d="M22 26 C40 40 40 60 22 74 M78 26 C60 40 60 60 78 74" fill="none" stroke="'+f+'" stroke-width="4" stroke-dasharray="6 5"/>'},
    pencil:function(f,a){return '<path d="M20 80 L28 58 L70 16 L84 30 L42 72Z" fill="'+a+'"/><path d="M20 80 L28 58 L42 72Z" fill="'+f+'"/><path d="M64 22 L78 36" stroke="'+f+'" stroke-width="5"/>'},
    mountain:function(f,a){return '<circle cx="72" cy="26" r="12" fill="'+a+'"/><path d="M4 86 L36 34 L52 58 L64 44 L96 86Z" fill="'+f+'"/>'},
    pawn:function(f,a){return '<circle cx="50" cy="26" r="17" fill="'+a+'"/><path d="M32 46 H68 V54 H60 C60 66 64 72 72 78 H28 C36 72 40 66 40 54 H32Z" fill="'+f+'"/><rect x="20" y="80" width="60" height="12" fill="'+f+'"/>'},
    football:function(f,a){var s='<circle cx="50" cy="50" r="40" fill="'+a+'" stroke="'+f+'" stroke-width="5"/><path d="M50 34 L65 45 L59 63 H41 L35 45Z" fill="'+f+'"/>';for(var i=0;i<5;i++)s+='<g transform="rotate('+(i*72)+' 50 50)"><path d="M50 34 V22" stroke="'+f+'" stroke-width="5"/><path d="M38 12 Q50 8 62 12 L50 23Z" fill="'+f+'"/></g>';return s},
    check:function(f,a){return '<rect x="12" y="12" width="76" height="76" fill="'+a+'"/><path d="M28 50 L44 66 L74 32" fill="none" stroke="'+f+'" stroke-width="9"/>'}
  };
  function icon(name, x, y, size, f, a){ var fn = ICONS[name] || ICONS.check; return '<g transform="translate('+x+' '+y+') scale('+(size/100)+')">' + fn(f,a) + '</g>' }

  /* halftone dot pattern, used as print texture */
  function dots(id, color, op){ return '<pattern id="'+id+'" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.4" fill="'+color+'" opacity="'+op+'"/></pattern>' }

  /* ======================= VHS: spine 142×840 ======================= */
  function spine(t, i){
    var c = SCHEME[t.scheme] || SCHEME.ink, id = 'sp' + i;
    var title = t.title.toUpperCase();
    var len = Math.min(470, 26 * title.length + 40);
    return '<svg viewBox="0 0 142 840" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">' +
      '<defs>' + dots(id, c.fg, .09) + '</defs>' +
      '<rect width="142" height="840" fill="' + c.bg + '"/>' +
      '<rect width="142" height="840" fill="url(#' + id + ')"/>' +
      '<rect x="6" y="6" width="130" height="828" fill="none" stroke="' + c.fg + '" stroke-opacity=".35" stroke-width="2"/>' +
      '<rect x="14" y="16" width="114" height="114" fill="' + c.sh + '"/>' +
      icon(t.icon, 24, 26, 94, c.fg, c.ac) +
      '<text transform="translate(71 160) rotate(90)" x="0" y="0" dy=".35em" font-family="Anton,Impact,sans-serif" font-size="58" fill="' + c.fg + '" textLength="' + len + '" lengthAdjust="spacingAndGlyphs">' + esc(title) + '</text>' +
      '<text x="71" y="700" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="600" font-size="17" letter-spacing="3" fill="' + c.fg + '">K.P.</text>' +
      spark(55, 716, 32, c.ac) +
      '<rect x="31" y="770" width="80" height="40" fill="none" stroke="' + c.fg + '" stroke-width="3"/>' +
      '<text x="71" y="799" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="26" letter-spacing="3" fill="' + c.fg + '">VHS</text>' +
    '</svg>';
  }

  /* ======================= VHS: cover 474×900 ======================= */
  function coverInner(t, i, uid){
    var c = SCHEME[t.scheme] || SCHEME.ink, id = (uid || 'cv') + i;
    var lines = t.lines || [t.title.toUpperCase()];
    var fs = lines.length > 1 ? 100 : 116, y0 = 96 + fs * .86;
    var titleSvg = lines.map(function(l, k){
      var y = y0 + k * (fs * .92);
      var tl = Math.min(410, l.length * fs * .44);
      return '<text x="34" y="' + (y + 6) + '" font-family="Anton,Impact,sans-serif" font-size="' + fs + '" fill="' + c.ac + '" opacity=".9" textLength="' + tl + '" lengthAdjust="spacingAndGlyphs">' + esc(l) + '</text>' +
             '<text x="30" y="' + y + '" font-family="Anton,Impact,sans-serif" font-size="' + fs + '" fill="' + c.fg + '" textLength="' + tl + '" lengthAdjust="spacingAndGlyphs">' + esc(l) + '</text>';
    }).join('');
    var artY = y0 + lines.length * fs * .92 + 30;
    var artH = 820 - artY - 70;
    var r = Math.min(170, artH * .5);
    var cx = 237, cy = artY + artH / 2;
    return '<defs>' + dots(id + 'd', c.fg, .12) +
        '<clipPath id="' + id + 'c"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>' +
      '<rect width="474" height="900" fill="' + c.bg + '"/>' +
      '<rect width="474" height="900" fill="url(#' + id + 'd)"/>' +
      '<text x="30" y="58" font-family="Inter Tight,sans-serif" font-weight="600" font-size="15" letter-spacing="3.2" fill="' + c.fg + '">A KSHETRADNYA PATOLE PASTIME</text>' +
      '<rect x="30" y="72" width="414" height="2" fill="' + c.fg + '" opacity=".6"/>' +
      titleSvg +
      /* the illustration: a sun disc with the icon printed over it, slightly off-register */
      '<circle cx="' + (cx + 10) + '" cy="' + (cy + 8) + '" r="' + r + '" fill="' + c.sh + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c.ac + '"/>' +
      '<g clip-path="url(#' + id + 'c)">' +
        '<rect x="' + (cx - r) + '" y="' + (cy + r * .35) + '" width="' + (2 * r) + '" height="' + r + '" fill="' + c.fg + '" opacity=".14"/>' +
      '</g>' +
      icon(t.icon, cx - r * .62, cy - r * .62, r * 1.24, c.bg === P.ember ? P.ink : c.bg, c.fg) +
      '<text x="30" y="846" font-family="Anton,Impact,sans-serif" font-size="30" letter-spacing="1.5" fill="' + c.fg + '">' + esc(t.roman) + '</text>' +
      '<text x="30" y="872" font-family="Inter Tight,sans-serif" font-weight="600" font-size="13" letter-spacing="2.6" fill="' + c.fg + '" opacity=".75">' + esc(String(t.note || '').toUpperCase()) + '</text>' +
      spark(330, 822, 30, c.ac) +
      '<rect x="370" y="826" width="76" height="40" fill="none" stroke="' + c.fg + '" stroke-width="3"/>' +
      '<text x="408" y="855" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="26" letter-spacing="3" fill="' + c.fg + '">VHS</text>';
  }
  function cover(t, i){
    return '<svg viewBox="0 0 474 900" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">' + coverInner(t, i, 'cv') + '</svg>';
  }

  /* ============ Magazine covers on the home hero (872×1168) ============ */
  function mag(kind){
    var M = {
      built:  { bg:P.ember, fg:P.ink,   ac:P.cream, title:'BUILT',  issue:'ISSUE 01', lines:['A LIBRARY','FOR EVERY','STUDENT'], sticker:['500+','KIDS','TAUGHT'] },
      things: { bg:'#DCE7F2', fg:P.ink, ac:P.ember, title:'THINGS', issue:'ISSUE 02', lines:['WHAT I','DO FOR','FUN'] },
      future: { bg:P.ink,   fg:P.cream, ac:P.ember, title:'FUTURE', issue:'ISSUE 03', lines:['A COMIC,','COMING','SOON'] },
      songs:  { bg:P.clay,  fg:P.cream, ac:P.ember, title:'SONGS',  issue:'ISSUE 04', lines:['ON','REPEAT,','NO SKIPS'] }
    }[kind];
    var id = 'mg' + kind, art = '';
    if (kind === 'built'){
      var books = [[150,690,520,70,P.ink],[180,620,470,70,P.cream],[130,550,540,70,P.ink],[200,480,430,70,P.rust],[160,410,500,70,P.cream]];
      art = books.map(function(b, k){ return '<g transform="rotate(' + (k % 2 ? -2.5 : 2) + ' ' + (b[0] + b[2] / 2) + ' ' + b[1] + ')"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="' + b[4] + '"/><rect x="' + (b[0] + 30) + '" y="' + (b[1] + 26) + '" width="' + (b[2] * .45) + '" height="8" fill="' + (b[4] === P.ink ? P.ember : P.ink) + '"/><rect x="' + (b[0] + b[2] - 70) + '" y="' + b[1] + '" width="16" height="' + b[3] + '" fill="' + (b[4] === P.ink ? P.cream : P.ink) + '" opacity=".5"/></g>' }).join('') +
        spark(380, 250, 120, P.cream) + spark(560, 330, 46, P.ink);
    } else if (kind === 'things'){
      art = '<g transform="rotate(-8 436 560)"><rect x="140" y="400" width="600" height="360" rx="16" fill="' + P.ink + '"/>' +
        '<rect x="200" y="450" width="480" height="150" rx="6" fill="' + P.ember + '"/>' +
        '<circle cx="310" cy="525" r="48" fill="' + P.cream + '"/><circle cx="310" cy="525" r="16" fill="' + P.ink + '"/>' +
        '<circle cx="570" cy="525" r="48" fill="' + P.cream + '"/><circle cx="570" cy="525" r="16" fill="' + P.ink + '"/>' +
        '<rect x="360" y="505" width="160" height="40" fill="' + P.ink + '" opacity=".85"/>' +
        '<rect x="200" y="640" width="480" height="70" fill="' + P.cream + '"/>' +
        '<text x="440" y="690" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="44" letter-spacing="6" fill="' + P.ink + '">PLAY ▸</text></g>' +
        spark(620, 270, 90, P.ember);
    } else if (kind === 'future'){
      /* an empty comic page: three panel frames, a question mark, the dot still to come */
      var fr = 'fill="none" stroke="' + P.cream + '" stroke-width="8"';
      art = '<rect x="96" y="330" width="680" height="250" ' + fr + '/>' +
        '<rect x="96" y="604" width="300" height="200" ' + fr + '/>' +
        '<rect x="420" y="604" width="356" height="200" ' + fr + '/>' +
        '<text x="436" y="540" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="260" fill="' + P.ember + '">?</text>' +
        '<circle cx="598" cy="704" r="54" fill="none" stroke="' + P.ember + '" stroke-width="6" stroke-dasharray="14 10"/>' +
        spark(246, 704, 56, P.ember);
    } else {
      art = '<circle cx="520" cy="580" r="250" fill="' + P.ink + '"/>';
      for (var g = 0; g < 9; g++) art += '<circle cx="520" cy="580" r="' + (230 - g * 18) + '" fill="none" stroke="' + P.cream + '" stroke-opacity=".08" stroke-width="2"/>';
      art += '<circle cx="520" cy="580" r="80" fill="' + P.ember + '"/><circle cx="520" cy="580" r="10" fill="' + P.ink + '"/>' +
        '<rect x="110" y="360" width="400" height="440" fill="' + P.cream + '"/>' +
        '<rect x="150" y="400" width="320" height="320" fill="' + P.ember + '"/>' +
        '<circle cx="310" cy="560" r="110" fill="' + P.ink + '"/>' + spark(280, 530, 60, P.cream);
    }
    var right = kind === 'songs';
    var lines = M.lines.map(function(l, k){ return '<text x="' + (right ? 824 : 48) + '" text-anchor="' + (right ? 'end' : 'start') + '" y="' + (880 + k * 74) + '" font-family="Anton,Impact,sans-serif" font-size="72" fill="' + M.fg + '">' + l + '</text>' }).join('');
    var sticker = M.sticker ? '<g transform="rotate(10 640 900)"><circle cx="640" cy="900" r="118" fill="' + P.ink + '"/>' +
      M.sticker.map(function(s, k){ return '<text x="640" y="' + (872 + k * 44) + '" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="' + (k ? 34 : 56) + '" letter-spacing="2" fill="' + (k ? P.cream : P.ember) + '">' + s + '</text>' }).join('') + '</g>' : '';
    var bar = '';
    for (var b = 0; b < 26; b++) bar += '<rect x="' + (690 + b * 5.2) + '" y="1070" width="' + (b % 3 ? 2 : 3.4) + '" height="58" fill="' + M.fg + '"/>';
    return '<svg viewBox="0 0 872 1168" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">' +
      '<defs>' + dots(id, M.fg, .1) + '</defs>' +
      '<rect width="872" height="1168" fill="' + M.bg + '"/><rect width="872" height="1168" fill="url(#' + id + ')"/>' +
      '<text x="48" y="66" font-family="Inter Tight,sans-serif" font-weight="600" font-size="22" letter-spacing="5" fill="' + M.fg + '">' + M.issue + ' · 2026</text>' +
      '<text x="824" y="66" text-anchor="end" font-family="Inter Tight,sans-serif" font-weight="600" font-size="22" letter-spacing="5" fill="' + M.fg + '">K.P.</text>' +
      '<text x="52" y="282" font-family="Anton,Impact,sans-serif" font-size="236" fill="' + M.ac + '" textLength="776" lengthAdjust="spacingAndGlyphs">' + M.title + '</text>' +
      '<text x="44" y="272" font-family="Anton,Impact,sans-serif" font-size="236" fill="' + M.fg + '" textLength="776" lengthAdjust="spacingAndGlyphs">' + M.title + '</text>' +
      art + lines + sticker + bar +
    '</svg>';
  }

  /* ======== Hanging objects for the rails (510×530, hook at 50% 4%) ======== */
  function clipHanger(stroke){
    return '<path d="M255 66 L255 50 C255 30 231 28 230 46" fill="none" stroke="' + stroke + '" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="98" y="62" width="314" height="12" rx="6" fill="' + stroke + '"/>' +
      '<rect x="120" y="70" width="34" height="46" rx="3" fill="#8d9096"/><rect x="120" y="70" width="34" height="10" fill="#f3f3f4" opacity=".7"/>' +
      '<rect x="356" y="70" width="34" height="46" rx="3" fill="#8d9096"/><rect x="356" y="70" width="34" height="10" fill="#f3f3f4" opacity=".7"/>';
  }
  var CHROME = '#c9ccd1';

  /* record sleeve + vinyl peeking out */
  var SLEEVES = [
    ['ember','rings'],['ink','stripes'],['cream','star'],['clay','sun'],['rust','grid'],
    ['ink','circle'],['ember','bars'],['cream','rings'],['clay','stripes'],['rust','star']
  ];
  function sleeveArt(k, s, c, x, y, w){
    var o = '', i;
    var kind = SLEEVES[k % SLEEVES.length][1];
    if (kind === 'rings'){ for (i = 0; i < 7; i++) o += '<circle cx="' + (x + w * .5) + '" cy="' + (y + w * .55) + '" r="' + (w * .42 - i * w * .06) + '" fill="' + (i % 2 ? c.bg : c.ac) + '"/>' }
    else if (kind === 'stripes'){ for (i = 0; i < 9; i++) o += '<rect x="' + x + '" y="' + (y + w * .3 + i * w * .075) + '" width="' + w + '" height="' + (w * .035) + '" fill="' + c.ac + '"/>' }
    else if (kind === 'star'){ o += spark(x + w * .18, y + w * .2, w * .64, c.ac) + spark(x + w * .68, y + w * .14, w * .14, c.fg) }
    else if (kind === 'sun'){ o += '<circle cx="' + (x + w * .5) + '" cy="' + (y + w * .62) + '" r="' + (w * .3) + '" fill="' + c.ac + '"/><rect x="' + x + '" y="' + (y + w * .62) + '" width="' + w + '" height="' + (w * .38) + '" fill="' + c.fg + '" opacity=".9"/>' }
    else if (kind === 'grid'){ for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) if ((i + j + k) % 3) o += '<rect x="' + (x + w * .1 + i * w * .2) + '" y="' + (y + w * .14 + j * w * .2) + '" width="' + (w * .16) + '" height="' + (w * .16) + '" fill="' + ((i * j) % 2 ? c.fg : c.ac) + '"/>' }
    else if (kind === 'circle'){ o += '<circle cx="' + (x + w * .42) + '" cy="' + (y + w * .5) + '" r="' + (w * .32) + '" fill="' + c.ac + '"/><circle cx="' + (x + w * .62) + '" cy="' + (y + w * .5) + '" r="' + (w * .32) + '" fill="' + c.fg + '" opacity=".85"/>' }
    else { for (i = 0; i < 6; i++) o += '<rect x="' + (x + w * .1 + i * w * .14) + '" y="' + (y + w * (.75 - .08 * ((i * 7 + k) % 6))) + '" width="' + (w * .09) + '" height="' + (w * (.08 * ((i * 7 + k) % 6) + .12)) + '" fill="' + c.ac + '"/>' }
    return o;
  }
  function record(song, k){
    var c = SCHEME[SLEEVES[k % SLEEVES.length][0]];
    var x = 92, y = 104, w = 326, id = 'rec' + k + Math.random().toString(36).slice(2, 6);
    var disc = '<g class="vinyl"><circle cx="255" cy="' + (y + w / 2) + '" r="' + (w * .47) + '" fill="#050608"/>';
    for (var g = 0; g < 10; g++) disc += '<circle cx="255" cy="' + (y + w / 2) + '" r="' + (w * .44 - g * 9) + '" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="1.5"/>';
    disc += '<path d="M255 ' + (y + w / 2) + ' L' + (255 + w * .47) + ' ' + (y + w / 2 - 60) + ' A' + (w * .47) + ' ' + (w * .47) + ' 0 0 1 ' + (255 + w * .47) + ' ' + (y + w / 2 + 20) + 'Z" fill="#fff" opacity=".05"/>' +
      '<circle cx="255" cy="' + (y + w / 2) + '" r="' + (w * .15) + '" fill="' + c.ac + '"/><circle cx="255" cy="' + (y + w / 2) + '" r="5" fill="#050608"/></g>';
    var num = ('0' + (k + 1)).slice(-2);
    return '<svg viewBox="0 0 510 530" width="100%" height="100%" aria-hidden="true">' +
      '<defs>' + dots(id, c.fg, .1) + '<clipPath id="' + id + 'c"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/></clipPath></defs>' +
      '<g class="disc" transform="translate(70 0)">' + disc + '</g>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + c.bg + '"/>' +
      '<g clip-path="url(#' + id + 'c)">' + sleeveArt(k, null, c, x, y, w) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="url(#' + id + ')"/></g>' +
      '<text x="' + (x + 18) + '" y="' + (y + 34) + '" font-family="Anton,Impact,sans-serif" font-size="26" letter-spacing="2" fill="' + c.fg + '">' + num + '</text>' +
      '<text x="' + (x + w - 18) + '" y="' + (y + w - 18) + '" text-anchor="end" font-family="Inter Tight,sans-serif" font-weight="600" font-size="13" letter-spacing="2.4" fill="' + c.fg + '">' + esc(String(song.artist || '').toUpperCase()) + '</text>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>' +
      clipHanger(CHROME) +
    '</svg>';
  }

  /* hanging file folder with a tab and papers */
  var FOLDERS = ['#D9B98A','#C9A272','#E2C79C','#CFA877','#D6B282','#C59C6A','#DDBE8F'];
  function folder(b, k){
    var col = FOLDERS[k % FOLDERS.length];
    var tabX = 120 + (k % 3) * 90;
    var lines = '';
    for (var i = 0; i < 6; i++) lines += '<rect x="132" y="' + (192 + i * 22) + '" width="' + (200 - (i * 37) % 90) + '" height="5" fill="#0A0D12" opacity=".25"/>';
    return '<svg viewBox="0 0 510 530" width="100%" height="100%" aria-hidden="true">' +
      /* back panel */
      '<path d="M86 112 H424 V474 H86Z" fill="' + col + '" opacity=".9"/>' +
      '<rect x="86" y="112" width="338" height="362" fill="#000" opacity=".18"/>' +
      /* papers */
      '<rect x="114" y="150" width="276" height="300" fill="#F7F1E5" transform="rotate(-3 252 300)"/>' +
      '<rect x="120" y="140" width="276" height="300" fill="#FBF7EE"/>' +
      '<rect x="120" y="140" width="276" height="300" fill="none" stroke="#0A0D12" stroke-opacity=".08"/>' +
      '<text x="132" y="172" font-family="Inter Tight,sans-serif" font-weight="600" font-size="12" letter-spacing="2.4" fill="#8CC8FF">FILE ' + ('0' + (k + 1)).slice(-2) + ' ✦ K.P.</text>' + lines +
      /* front panel with tab */
      '<path d="M78 222 H' + (tabX) + ' L' + (tabX + 14) + ' 196 H' + (tabX + 140) + ' L' + (tabX + 154) + ' 222 H432 V478 H78Z" fill="' + col + '"/>' +
      '<path d="M78 222 H432" stroke="#000" stroke-opacity=".12" stroke-width="2"/>' +
      '<rect x="' + (tabX + 14) + '" y="200" width="126" height="20" fill="#FBF7EE"/>' +
      '<text x="' + (tabX + 77) + '" y="215" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="600" font-size="11.5" letter-spacing="1.6" fill="#0A0D12">' + esc(b.tab) + '</text>' +
      '<text x="104" y="300" font-family="Anton,Impact,sans-serif" font-size="46" fill="#0A0D12" opacity=".88">' + esc(b.tab) + '</text>' +
      '<text x="106" y="330" font-family="Inter Tight,sans-serif" font-weight="600" font-size="12.5" letter-spacing="1.8" fill="#0A0D12" opacity=".7">' + esc(String(b.stat || '').toUpperCase()) + '</text>' +
      '<rect x="106" y="346" width="60" height="3" fill="#8CC8FF"/>' +
      spark(372, 420, 34, '#8CC8FF') +
      '<rect x="78" y="456" width="354" height="22" fill="#000" opacity=".08"/>' +
      clipHanger(CHROME) +
    '</svg>';
  }

  window.ART = { P:P, SCHEME:SCHEME, spine:spine, cover:cover, coverInner:coverInner, mag:mag, record:record, folder:folder, spark:spark };
})();
