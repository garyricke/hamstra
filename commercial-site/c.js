// Hamstra Commercial (preview): gate, mobile nav, video dialog, filters, tabs, scroll reveal.
(function(){
  // preview gate: same session key and password as the new-site preview
  var KEY='hg_dg', PASS='iloveroofing', gate=document.getElementById('gate');
  if(gate){
    if(sessionStorage.getItem(KEY)==='1'){ gate.remove(); }
    else{
      var inp=document.getElementById('gpass'), err=document.getElementById('gerr');
      var go=function(){ if(inp.value===PASS){ sessionStorage.setItem(KEY,'1'); gate.remove(); } else { err.textContent='Incorrect password.'; inp.select(); } };
      document.getElementById('gbtn').addEventListener('click',go);
      inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); });
      inp.focus();
    }
  }
  // mobile nav
  var b=document.querySelector('.burger'), m=document.getElementById('mnav');
  if(b&&m) b.addEventListener('click',function(){ var o=m.classList.toggle('open'); b.setAttribute('aria-expanded',o); });
  // video dialog
  var d=document.getElementById('vd');
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-vimeo]'); if(!t||!d) return;
    e.preventDefault();
    var fr=d.querySelector('.fr'); fr.className='fr'+(t.dataset.tall?' tall':'');
    fr.innerHTML='<iframe src="https://player.vimeo.com/video/'+t.dataset.vimeo+'?autoplay=1&title=0&byline=0&portrait=0&dnt=1&texttrack=false" allow="autoplay; fullscreen; picture-in-picture" title="'+(t.dataset.title||'Video')+'"></iframe>';
    d.showModal();
  });
  if(d){
    var close=function(){ d.close(); };
    d.querySelector('.x').addEventListener('click',close);
    d.addEventListener('click',function(e){ if(e.target===d||e.target.classList.contains('in')) close(); });
    d.addEventListener('close',function(){ d.querySelector('.fr').innerHTML=''; });
  }
  // project filters
  var fb=document.querySelectorAll('.filters button'), cards=document.querySelectorAll('.pcard[data-type]');
  fb.forEach(function(x){ x.addEventListener('click',function(){ var k=x.dataset.f;
    fb.forEach(function(y){ y.setAttribute('aria-pressed',y===x?'true':'false'); });
    cards.forEach(function(c){ c.hidden=!!k && c.dataset.type.indexOf(k)<0; }); }); });
  // form tabs (bid / leak / prequal), deep-linkable with #leak or #prequal
  var tabs=document.querySelectorAll('.tabs [role=tab]');
  function show(id){ tabs.forEach(function(t){ var on=t.getAttribute('aria-controls')===id; t.setAttribute('aria-selected',on);
    document.getElementById(t.getAttribute('aria-controls')).hidden=!on; }); }
  tabs.forEach(function(t){ t.addEventListener('click',function(){ show(t.getAttribute('aria-controls')); }); });
  if(tabs.length){ var h=location.hash.replace('#',''); if(document.getElementById('p-'+h)) show('p-'+h); }
  // scroll reveal
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('on'); io.unobserve(en.target); } }); },{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){ io.observe(el); });
  } else rv.forEach(function(el){ el.classList.add('on'); });
})();
