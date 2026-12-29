/* picker.js: how much of the lesson is on the page. Core, Standard, Advanced, or section by section.
   Written into the KIT region after lesson-kit.js. State is in one variable and clears on reload. No request, no storage.

   Markup it reads (build-appendix.mjs writes the last three):
     #tierbar                       an empty group in the top bar; the three buttons go in it
     section.slide.apx[data-tier][data-insert-after]   an appendix section; class "in" puts it in the lesson
     .ap-b button                   "Take out", in the head of each
     #apxPanel                      the panel, with one .ap-r row for each section
     .ap-end .btn                   the last row of the lesson
   A lesson opens on Core. Standard holds the foundational and standard sections, Advanced holds all of them. */
(function(){
  "use strict";
  function start(){
    var bar=document.getElementById('tierbar'),P=document.getElementById('apxPanel'),top=document.getElementById('topbar');if(!bar||!P||!top)return;
    var ORDER=['foundational','standard','advanced'];
    var secs=[].slice.call(document.querySelectorAll('section.slide:not(.apxdiv)')),apx=secs.filter(function(s){return s.classList.contains('apx')});
    var on={},cm=window.__coreMins,cb=document.getElementById('caseBtn'),veil=document.getElementById('caseModal'),sw={};
    function mins(l){return l.reduce(function(a,s){return a+parseInt(s.querySelector('.mins').textContent,10)},0)}
    function upTo(n){return apx.filter(function(s){return ORDER.indexOf(s.getAttribute('data-tier'))<=n})}
    var SETS=[['Core',[]],['Standard',upTo(1)],['Advanced',upTo(2)]];
    if(SETS[1][1].length===SETS[2][1].length)SETS.pop();   /* a lesson with no advanced section offers no such button */
    function fill(g){SETS.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.innerHTML=s[0]+' <small>'+(cm+mins(s[1]))+' min</small>';
      if(i)b.setAttribute('data-level',i);else b.setAttribute('data-core','');
      b.addEventListener('click',function(){keep(function(){on={};s[1].forEach(function(x){on[x.id]=1});paint()})});g.appendChild(b)})}
    fill(bar);fill(document.getElementById('apSeg'));
    var btn=document.createElement('button');btn.type='button';btn.id='apxBtn';btn.innerHTML='<span class="dt">Appendix</span><b></b><span class="ph"></span>';
    btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','apxPanel');bar.after(btn);
    /* a reader stays where they are when a section arrives or leaves above them */
    function keep(f){var a=null,y;secs.forEach(function(s){if(s.offsetParent&&s.getBoundingClientRect().top<=140)a=s});if(a)y=a.getBoundingClientRect().top;f();
      if(a&&!a.offsetParent){back(a);return}   /* the section being read has left: go to the one it followed */
      function hold(){if(a&&a.offsetParent)window.scrollBy({top:a.getBoundingClientRect().top-y,behavior:'instant'})}
      hold();requestAnimationFrame(function(){requestAnimationFrame(hold)})}
    function flip(id){keep(function(){if(on[id])delete on[id];else on[id]=1;paint()})}
    /* the reader and the focus, together */
    function land(s,block){var h=s.querySelector('h1,h2');function at(){s.scrollIntoView({block:block,behavior:'instant'})}
      at();requestAnimationFrame(function(){requestAnimationFrame(at)});return h}
    function focus(h){if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
    function back(s){return land(document.getElementById(s.getAttribute('data-insert-after')),'end')}
    function go(s){on[s.id]=1;paint();focus(land(s,'start'))}
    function paint(){
      var live=apx.filter(function(s){var y=!!on[s.id];s.classList.toggle('in',y);sw[s.id].setAttribute('aria-checked',y?'true':'false');return y}),all=cm+mins(live),name='';
      SETS.forEach(function(s,i){var y=s[1].length===live.length&&s[1].every(function(x){return on[x.id]});if(y)name=s[0]+' ';
        [bar,document.getElementById('apSeg')].forEach(function(g){g.children[i].classList.toggle('on',y);g.children[i].setAttribute('aria-pressed',y?'true':'false')})});
      btn.querySelector('b').textContent=live.length+' of '+apx.length;btn.querySelector('.ph').innerHTML=(name?'<span class="nm">'+name+'</span>':'')+'<span class="mn">'+all+' min</span>';btn.classList.toggle('custom',!name);
      btn.setAttribute('aria-label','Appendix: '+live.length+' of '+apx.length+' sections on. '+name+all+' min');
      P.querySelector('.ap-f span').textContent=cm+' core + '+mins(live)+' appendix';P.querySelector('.ap-f b').textContent=all+' min';
      bar.dispatchEvent(new Event('click'));   /* outline.js lists the sections again when this control is used */
      window.dispatchEvent(new Event('resize'))}
    var from=btn;
    function open(y,quiet){
      if(y===P.classList.contains('open'))return;
      if(y){from=document.activeElement&&document.activeElement!==document.body?document.activeElement:btn;if(veil&&veil.classList.contains('open'))document.getElementById('caseClose').click()}
      P.classList.toggle('open',y);btn.setAttribute('aria-expanded',y?'true':'false');   /* it lies over the lesson: nothing behind it moves */
      if(y)P.querySelector('.ap-x').focus({preventScroll:true});else if(!quiet)(document.contains(from)&&from.offsetParent?from:btn).focus({preventScroll:true})}
    btn.addEventListener('click',function(){open(!P.classList.contains('open'))});
    P.querySelector('.ap-x').addEventListener('click',function(){open(false)});
    P.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();open(false)}});
    document.querySelector('.ap-end .btn').addEventListener('click',function(){open(true)});
    if(cb){cb.innerHTML=cb.textContent.replace(/^(\S+)(.*)$/,'$1<span class="lg">$2</span>');cb.addEventListener('click',function(){open(false,true)},true)}
    [].forEach.call(P.querySelectorAll('.ap-r'),function(r){
      var a=r.querySelector('a'),k=r.querySelector('.sw'),id=a.getAttribute('href').slice(1);sw[id]=k;
      k.addEventListener('click',function(){flip(id)})});
    apx.forEach(function(s){s.querySelector('.ap-b button').addEventListener('click',function(){delete on[s.id];paint();focus(back(s))})});
    /* a link to an appendix section, from this page or another, brings that section in and goes to it */
    function named(h){var s=h&&h.length>1&&document.getElementById(h.slice(1));return s&&apx.indexOf(s)>=0?s:null}
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]'),s=a&&named(a.getAttribute('href'));if(!s)return;
      e.preventDefault();if(P.contains(a))open(false,true);go(s)});
    function hash(){var s=named(location.hash);if(s)go(s)}
    window.addEventListener('hashchange',hash);
    /* the way in from the outline, put back each time outline.js lists the sections again */
    var ol=document.getElementById('outline');
    function row(){if(ol.querySelector('.ol-a')||!ol.children.length)return;var b=document.createElement('button');b.type='button';b.className='ol-a';b.innerHTML='Appendix <em>'+apx.length+' optional</em>';
      b.addEventListener('click',function(){var t=document.getElementById('outlineToggle');ol.classList.remove('open');if(t)t.setAttribute('aria-expanded','false');btn.focus({preventScroll:true});open(true)});ol.appendChild(b)}
    if(ol){new MutationObserver(row).observe(ol,{childList:true});row()}
    paint();hash();window.addEventListener('load',hash)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
