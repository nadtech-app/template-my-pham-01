
var currentTone=0;
var TONES=[
  {name:'Mặc định gốc',primary:'#000000',dark:'#000000',light:'#E7E7E7',onPrimary:'#FFFFFF'},
  {name:'Hồng đất',primary:'#9E4F63',dark:'#7C3A4B',light:'#F8E9EC',onPrimary:'#FFFFFF'},
  {name:'Đen tối giản',primary:'#2B2320',dark:'#171210',light:'#EFEAE6',onPrimary:'#FFFFFF'},
  {name:'Xanh sage',primary:'#5F7050',dark:'#46543A',light:'#EAF0E4',onPrimary:'#FFFFFF'},
  {name:'Vàng champagne',primary:'#9A7B24',dark:'#77601C',light:'#F6EFDA',onPrimary:'#FFFFFF'}
];
function applyTone(i){currentTone=i;var t=TONES[i],r=document.documentElement.style;r.setProperty('--primary',t.primary);r.setProperty('--primary-dark',t.dark);r.setProperty('--primary-light',t.light);r.setProperty('--on-primary',t.onPrimary);document.querySelectorAll('.sw-dot').forEach(function(d,di){d.classList.toggle('on',di===i)});var nm=document.getElementById('swName');if(nm)nm.textContent='Tông hiện tại: '+t.name;}
function togglePanel(){document.getElementById('swPanel').classList.toggle('open');}
var cart=[],cartTotal=0;
function fmt(n){return n.toLocaleString('vi-VN')+'₫'}
function addCart(name,price){cart.push({name:name,price:price});cartTotal+=price;renderCart();openCart();}
function renderCart(){var c=document.getElementById('cartCount');if(c)c.textContent=cart.length;var t=document.getElementById('cartTotal');if(t)t.textContent=fmt(cartTotal);var b=document.getElementById('cartItems');if(b){b.innerHTML=cart.length?cart.map(function(x){return '<div class="ci-row"><span>'+x.name+'</span><b>'+fmt(x.price)+'</b></div>'}).join(''):'<p>Giỏ đang trống.</p>'}}
function openCart(){var d=document.getElementById('cartDrawer');if(d)d.classList.add('open')}
function closeCart(){var d=document.getElementById('cartDrawer');if(d)d.classList.remove('open')}
function quickView(name,desc){var m=document.getElementById('qvModal');if(m){document.getElementById('qvTitle').textContent=name;document.getElementById('qvDesc').textContent=desc;m.classList.add('open')}}
function closeModal(id){var m=document.getElementById(id);if(m)m.classList.remove('open')}
function filterItems(q,sel){document.querySelectorAll('[data-name]').forEach(function(el){var ok=(!q||el.getAttribute('data-name').toLowerCase().includes(q.toLowerCase()))&&(!sel||sel==='all'||el.getAttribute('data-cat')===sel);el.style.display=ok?'':'none'})}
(function(){var yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();var td=document.getElementById('today');if(td)td.textContent=new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});var bg=document.getElementById('burger'),nv=document.getElementById('mainNav');if(bg&&nv)bg.addEventListener('click',function(){nv.classList.toggle('open')});document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=f.querySelector('.form-ok');if(ok)ok.style.display='block';})});})();

/* ===== MOTION-FIX: motion + blur layer (append-only) =====
   Adds html.mv, scroll reveal, blur-up images, hero ken-burns,
   sticky-header glass. Skips entirely for prefers-reduced-motion;
   hidden states exist only under html.mv, so no-JS = fully visible. */
(function(){
  if(!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root=document.documentElement;
  root.classList.add('mv');
  var CARD_SEL='.card,.p-card,.tcard,.mini-card,.up-card,.vcard,.post-card,.price-card,.cat-tile,.feat-item,.prop-item,.pf-item,.pcard,.featcard,.testi,.newsbox';
  function excluded(el){ return !!el.closest('header,footer,nav,.topbar,.sw-panel,.drawer,.modal,.overlay'); }
  function staticOK(el){ var cs=getComputedStyle(el); return cs.transform==='none'&&cs.filter==='none'&&cs.animationName==='none'&&cs.position!=='fixed'&&cs.position!=='sticky'; }
  function settle(el){ el.classList.remove('mv-reveal','mv-in'); el.classList.add('mv-settled'); el.style.transitionDelay=''; }
  var revealIO=null, imgIO=null;
  if('IntersectionObserver' in window){
    revealIO=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var el=e.target; el.classList.add('mv-in'); revealIO.unobserve(el); setTimeout(function(){ settle(el); },1000); } }); },{threshold:0.12});
    imgIO=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('mv-in'); imgIO.unobserve(e.target); } }); },{threshold:0.12,rootMargin:'120px 0px'});
  }
  var counts=new Map();
  document.querySelectorAll('.hero,.hero-grid').forEach(function(el){
    if(excluded(el)||!staticOK(el)) return;
    var p=el.parentElement, n=counts.get(p)||0; counts.set(p,n+1);
    el.style.transitionDelay=Math.min(n*0.08,0.3)+'s';
    el.classList.add('mv-reveal');
    if(revealIO) revealIO.observe(el);
    else { el.classList.add('mv-in'); setTimeout(function(){ settle(el); },1000); }
  });
  document.querySelectorAll('img').forEach(function(img){
    if(img.closest('header,nav,.topbar,.sw-panel')) return;
    var cs=getComputedStyle(img);
    if(cs.transform!=='none'||cs.filter!=='none') return;
    img.classList.add('mv-img');
    if(imgIO) imgIO.observe(img); else img.classList.add('mv-in');
  });
  document.querySelectorAll('.hero img,.banner img,.showcase img,.slider img,.hero-img img,img.hero-img').forEach(function(img){
    var node=img, ok=false;
    for(var i=0;i<4&&node;i++){ var cs=getComputedStyle(node); if(cs.overflowX==='hidden'||cs.overflowX==='clip'||cs.overflowY==='hidden'||cs.overflowY==='clip'){ ok=true; break; } node=node.parentElement; }
    if(ok) img.classList.add('mv-kb');
  });
  document.querySelectorAll(CARD_SEL).forEach(function(el){
    var cs=getComputedStyle(el);
    if((cs.overflowX==='hidden'||cs.overflowX==='clip')&&el.querySelector('img')) el.classList.add('mv-zoom');
  });
  function parseA(c,a){
    var m=c.match(/rgba?\(([^)]+)\)/);
    if(m){ var p=m[1].split(',').map(function(x){ return x.trim(); }); return 'rgba('+p[0]+','+p[1]+','+p[2]+','+a+')'; }
    var h=c.match(/^#([0-9a-f]{6})$/i);
    if(h){ var v=parseInt(h[1],16); return 'rgba('+((v>>16)&255)+','+((v>>8)&255)+','+(v&255)+','+a+')'; }
    return null;
  }
  document.querySelectorAll('header').forEach(function(hd){
    var cs=getComputedStyle(hd);
    if(cs.position!=='sticky'&&cs.position!=='fixed') return;
    var bg=cs.backgroundColor, glass=null;
    if(bg && bg!=='rgba(0, 0, 0, 0)' && bg!=='transparent') glass=parseA(bg,0.85);
    if(!glass){ var sv=getComputedStyle(root).getPropertyValue('--surface').trim(); glass=parseA(sv,0.88); }
    var onScroll=function(){
      if(window.scrollY>10){ hd.classList.add('mv-scrolled'); if(glass) hd.style.backgroundColor=glass; }
      else { hd.classList.remove('mv-scrolled'); hd.style.backgroundColor=''; }
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  });
})();
/* ===== /MOTION-FIX ===== */

/* PERF: prefetch sibling pages for near-instant navigation */
(function(){try{
  var c=navigator.connection; if(c&&(c.saveData||/2g/.test(c.effectiveType||"")))return;
  var done={}; var here=(location.pathname.split("/").pop()||"index.html");
  function pf(u){ if(!u||done[u])return; done[u]=1; var l=document.createElement("link"); l.rel="prefetch"; l.href=u; document.head.appendChild(l); }
  function local(u){ try{ var a=new URL(u,location.href); return a.origin===location.origin && /\.html($|[?#])/.test(a.pathname) && a.pathname.split("/").pop()!==here; }catch(e){ return false; } }
  function onEvt(e){ var t=e.target; var a=t&&t.closest?t.closest("a[href]"):null; if(a){ var h=a.getAttribute("href"); if(h&&local(h)) pf(h); } }
  document.addEventListener("pointerover",onEvt,true);
  document.addEventListener("focusin",onEvt);
  var idle=window.requestIdleCallback||function(f){return setTimeout(f,1200);};
  idle(function(){ var seen={}; var as=document.querySelectorAll("a[href]"); for(var i=0;i<as.length;i++){ var h=as[i].getAttribute("href"); if(h&&local(h)&&!seen[h]){ seen[h]=1; pf(h); } } });
}catch(e){}})();
/* ===== /PERF ===== */

;

/* ===== COUNTUP-V2 + MOTION-WATCHDOG (append-only) =====
   Progressive enhancement: the HTML already shows the real numbers.
   This script only animates stat-band numbers from 0 when they scroll
   into view (once, ~1.4s, ease-out). If anything fails, or the visitor
   prefers reduced motion, the original text stays exactly as written.
   The watchdog force-reveals only elements at/near the viewport, so
   below-fold scroll-reveal motion still plays when reached. */
(function(){try{
  var sweepQueued=false;
  function sweep(){
    try{
      document.querySelectorAll('.mv-reveal:not(.mv-in)').forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom>-100&&r.top<window.innerHeight+200) el.classList.add('mv-in');
      });
      document.querySelectorAll('img.mv-img:not(.mv-in)').forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom>-100&&r.top<window.innerHeight+240) el.classList.add('mv-in');
      });
    }catch(e){}
  }
  function queueSweep(){ if(sweepQueued) return; sweepQueued=true; requestAnimationFrame(function(){ sweepQueued=false; sweep(); }); }
  window.addEventListener('load',function(){ setTimeout(sweep,600); setTimeout(sweep,1500); setTimeout(sweep,3000); });
  document.addEventListener('scroll',queueSweep,{passive:true});
  window.addEventListener('resize',queueSweep);

  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SEL='.stats .st>b,.stats .stat>b,.stats-band .stat>b,.up-stats .up-stat>b,.stats2 .st2>b,.stats2 .st>b,.stat>b';
  var BAND='.stats,.stats-band,.up-stats,.stats2';
  var SUFFIX=/^(\+|%|K\+?|M\+?|triệu\+?|tỉ\+?|tỷ\+?|năm|tháng|ngày|giờ|phút|'|lần|vòng|h|giây|bước|chạm|cổng|bản đồ|nước|quốc gia|tỉnh|thành|tỉnh thành)$/i;
  function parseStat(raw){
    var s=(raw||'').trim().replace(/\s+/g,' ');
    if(!s) return null;
    if(/[₫$€£¥\/★☆]/.test(s)) return null;
    if(/^(19|20)\d{2}$/.test(s)) return null;
    var m=s.match(/^(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d+)?)([\s\S]*)$/);
    if(!m) return null;
    var numPart=m[1], suffix=(m[2]||'').trim();
    if(suffix && !SUFFIX.test(suffix)) return null;
    var dec=0, decSep=',', value;
    if(/^\d{1,3}(\.\d{3})+$/.test(numPart)){ value=parseFloat(numPart.replace(/\./g,'')); }
    else if(numPart.indexOf(',')>-1){ var p=numPart.split(','); dec=p[1].length; value=parseFloat(p[0]+'.'+p[1]); }
    else if(/^\d+\.\d+$/.test(numPart)){ var q=numPart.split('.'); dec=q[1].length; decSep='.'; value=parseFloat(numPart); }
    else { value=parseFloat(numPart); }
    if(!isFinite(value)||value<=0) return null;
    if(dec>0&&value<10&&!(/[%KM]|triệu|tỉ|tỷ/.test(suffix)||suffix.indexOf('+')>-1)) return null;
    return {value:value,dec:dec,decSep:decSep,suffix:m[2]||''};
  }
  function fmt(v,st){
    var s=v.toFixed(st.dec), parts=s.split('.');
    var out=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');
    if(st.dec) out+=st.decSep+parts[1];
    return out+st.suffix;
  }
  var targets=[], groups={};
  document.querySelectorAll(SEL).forEach(function(b){
    if(b.children.length) return;
    var st=parseStat(b.textContent);
    if(!st) return;
    var item={b:b,st:st,orig:b.textContent};
    var inBand=false;
    try{ inBand=!!(b.closest&&b.closest(BAND)); }catch(e){}
    if(inBand){ targets.push(item); return; }
    var host=b.parentElement;
    if(!host) return;
    var key=host.className+'|'+(host.parentElement?host.parentElement.className:'');
    (groups[key]=groups[key]||[]).push(item);
  });
  Object.keys(groups).forEach(function(k){ if(groups[k].length>=2) targets=targets.concat(groups[k]); });
  if(!targets.length) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      io.unobserve(e.target);
      var item=null;
      for(var i=0;i<targets.length;i++) if(targets[i].b===e.target){ item=targets[i]; break; }
      if(!item) return;
      var b=item.b, st=item.st, orig=item.orig, t0=null, DUR=1400;
      function frame(ts){
        if(!t0) t0=ts;
        var p=Math.min((ts-t0)/DUR,1), ease=1-Math.pow(1-p,3);
        if(p<1){ b.textContent=fmt(st.value*ease,st); requestAnimationFrame(frame); }
        else { b.textContent=orig; }
      }
      requestAnimationFrame(frame);
    });
  },{threshold:0.35});
  targets.forEach(function(t){ io.observe(t.b); });
}catch(e){}})();
/* ===== /COUNTUP-V2 ===== */

;

/* ===== L6-EXTRA-JS: hero slider, tabs, load more, gallery, carousel, swatches ===== */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* hero slider */
  var hero = document.getElementById('heroSlider');
  if(hero){
    var slides = hero.querySelectorAll('.l6-slide'), dots = hero.querySelectorAll('.l6-dots button'), cur = 0, timer = null;
    function go(n){ cur = (n + slides.length) % slides.length; slides.forEach(function(s,i){ s.classList.toggle('on', i===cur); }); dots.forEach(function(d,i){ d.classList.toggle('on', i===cur); }); }
    function auto(){ if(reduce) return; stop(); timer = setInterval(function(){ go(cur+1); }, 6000); }
    function stop(){ if(timer) clearInterval(timer); }
    dots.forEach(function(d){ d.addEventListener('click', function(){ go(parseInt(d.getAttribute('data-hslide'),10)); auto(); }); });
    hero.querySelectorAll('.l6-arrow').forEach(function(b){ b.addEventListener('click', function(){ go(cur + parseInt(b.getAttribute('data-hdir'),10)); auto(); }); });
    hero.addEventListener('mouseenter', stop); hero.addEventListener('mouseleave', auto); auto();
  }
  /* product tabs */
  var tabs = document.querySelectorAll('.l6-tab'), panels = document.querySelectorAll('.l6-panel-t');
  tabs.forEach(function(tb){ tb.addEventListener('click', function(){
    tabs.forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-selected','false'); });
    tb.classList.add('on'); tb.setAttribute('aria-selected','true');
    var id = tb.getAttribute('data-tab');
    panels.forEach(function(p){ p.classList.toggle('on', p.getAttribute('data-panel')===id); });
  }); });
  /* attribute swatches + variant swatches: static toggle */
  document.querySelectorAll('.at-sw').forEach(function(s){ s.addEventListener('click', function(){ s.classList.toggle('on'); s.setAttribute('aria-pressed', s.classList.contains('on') ? 'true' : 'false'); }); });
  document.querySelectorAll('.var-sw').forEach(function(s){ s.addEventListener('click', function(){
    var group = s.parentElement; group.querySelectorAll('.var-sw').forEach(function(x){ x.classList.remove('on'); });
    s.classList.add('on');
  }); });
  /* load more */
  var lm = document.getElementById('loadMore');
  if(lm){
    var extras = document.querySelectorAll('[data-extra]');
    extras.forEach(function(el){ el.style.display = 'none'; });
    lm.addEventListener('click', function(){
      extras.forEach(function(el){ el.style.display = ''; });
      var wrap = document.getElementById('moreWrap'); if(wrap) wrap.style.display = 'none';
    });
  }
  /* related carousel */
  window.scrollRel = function(dir){ var tr = document.getElementById('relTrack'); if(tr) tr.scrollBy({left: dir*300, behavior: reduce ? 'auto' : 'smooth'}); };
  /* gallery swap */
  window.swapGal = function(th){
    var main = document.getElementById('galMain'); if(!main) return;
    main.src = th.src; main.alt = th.alt;
    document.querySelectorAll('.gal-th').forEach(function(x){ x.classList.remove('on'); });
    th.classList.add('on');
  };
  /* wishlist static toggle */
  window.toggleWish = function(b){ b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false'); };
})();
/* ===== /L6-EXTRA-JS ===== */

;
window.__SITE_CFG={"stt":6,"role":"shop","brand":"SẮC MỘC","listingPage":"san-pham.html","detailPage":"chi-tiet.html","hasCart":true,"freeShipAt":500000,"compact":true};