/* picker.js: how much of the lesson is on the page. Core, Standard, Advanced, or section by section.
   Written into the KIT region after lesson-kit.js. State is in one variable and clears on reload. No request, no storage.

   Markup it reads (build-appendix.mjs writes the last three):
     #tierbar                       an empty group in the top bar; the three buttons go in it
     section.slide.apx[data-tier][data-insert-after]   an appendix section; class "in" puts it in the lesson
     .ap-b button                   "Take out", in the head of each
     #apxPanel                      the panel, with one .ap-r row for each section
     .ap-end .btn                   the last row of the lesson
   A row can be dragged by its handle, or moved with the arrow keys, and the lesson and the outline follow. Reset order
   puts the ten back. The order, like the rest, clears on reload.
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
    function back(s){return land(secs.filter(function(x){return apx.indexOf(x)<0&&(x.compareDocumentPosition(s)&4)}).pop(),'end')}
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
    function row(){if(!ol.children.length)return;relist();if(ol.querySelector('.ol-a'))return;var b=document.createElement('button');b.type='button';b.className='ol-a';b.innerHTML='Appendix <em>'+apx.length+' optional</em>';
      b.addEventListener('click',function(){var t=document.getElementById('outlineToggle');ol.classList.remove('open');if(t)t.setAttribute('aria-expanded','false');btn.focus({preventScroll:true});open(true)});ol.appendChild(b)}
    if(ol){new MutationObserver(row).observe(ol,{childList:true});row()}
    /* the order. The list in the panel is the one record of it: headings are core sections, and a row's section stands
       after the heading it is under */
    var L=P.querySelector('.ap-l'),first=[].slice.call(L.children),core=null,moved=false,say=document.createElement('p'),undo=document.createElement('button');
    first.forEach(function(e,i){if(e.tagName==='H3')e.core=named(first[i+1].querySelector('a').getAttribute('href')).getAttribute('data-insert-after')});
    function title(r){return r.querySelector('.ac').textContent.split(' ')[0]}
    say.className='ap-say';say.setAttribute('aria-live','polite');P.appendChild(say);
    undo.type='button';undo.className='ap-u';undo.textContent='Reset order';P.querySelector('.ap-x').before(undo);
    function apply(){keep(function(){var at=null;
        [].forEach.call(L.children,function(e){if(e.tagName==='H3'){at=document.getElementById(e.core);return}
          var s=named(e.querySelector('a').getAttribute('href'));if(at.nextElementSibling!==s)at.after(s);at=s});
        secs.sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1});
        moved=first.some(function(e,i){return L.children[i]!==e});undo.disabled=!moved;paint()})}
    function place(r){var h=r;while(h.tagName!=='H3')h=h.previousElementSibling;say.textContent=title(r)+' is now number '+([].indexOf.call(L.querySelectorAll('.ap-r'),r)+1)+' of '+apx.length+', '+h.textContent.toLowerCase()}
    undo.addEventListener('click',function(){first.forEach(function(e){L.appendChild(e)});apply();say.textContent='The sections are in their first order';P.querySelector('.ap-x').focus({preventScroll:true})});
    /* outline.js lists the sections in the order it first met them, and marks the place by that order; set both right */
    function relist(){if(!moved)return;var l=secs.map(function(s){return ol.querySelector('a[href="#'+s.id+'"]')}).filter(Boolean),now=[].slice.call(ol.querySelectorAll('a'));
      if(l.some(function(a,i){return a!==now[i]})){var end=ol.querySelector('.ol-a');l.forEach(function(a){ol.insertBefore(a,end)})}
      mark()}
    function mark(){if(!moved||!ol)return;var c=secs[0],done=0,before=true,m=document.getElementById('olMin'),i=document.getElementById('olBar');
      secs.forEach(function(s){if(s.offsetParent&&s.getBoundingClientRect().top<=140)c=s});
      secs.forEach(function(s){if(s===c)before=false;if(before&&apx.indexOf(s)<0)done+=mins([s])});
      [].forEach.call(ol.querySelectorAll('a'),function(a){if(a.getAttribute('href')==='#'+c.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
      if(m)m.textContent=done+' of '+cm+' core min';if(i)i.style.setProperty('--pct',Math.round(100*done/cm)+'%')}
    window.addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});
    /* one step up or down the list; the first heading stays first. The neighbour is what moves: a row that left the page
       for a moment would drop the pointer or the finger holding it */
    function step(r,d){var o=d<0?r.previousElementSibling:r.nextElementSibling;if(!o||o===first[0])return false;if(d<0)r.after(o);else r.before(o);return true}
    function drag(r,h){
      var off,was,run=0,py,y0,who;   /* run: 1 pressed, 2 moving. A press that never moves changes nothing */
      function mid(e){return e.offsetTop+e.offsetHeight/2}
      function follow(){r.style.transform='translateY('+(py-off-L.getBoundingClientRect().top+L.scrollTop-r.offsetTop)+'px)'}
      function shift(){var c,o,n=0;do{c=py-off-L.getBoundingClientRect().top+L.scrollTop+r.offsetHeight/2;o=null;
          if(r.nextElementSibling&&c>mid(r.nextElementSibling))o=step(r,1);else if(r.previousElementSibling!==first[0]&&c<mid(r.previousElementSibling))o=step(r,-1)}while(o&&++n<20);follow()}
      function roll(){if(run<2)return;var b=L.getBoundingClientRect(),v=py<b.top+50?py-b.top-50:py>b.bottom-50?py-b.bottom+50:0;
        if(v){var t=L.scrollTop;L.scrollTop+=Math.max(-12,Math.min(12,v/4));if(L.scrollTop!==t)shift()}requestAnimationFrame(roll)}
      function end(keepIt){if(!run)return;var held=run===2;run=0;if(!held)return;r.classList.remove('drag');P.classList.remove('dragging');r.style.transform='';
        if(!keepIt){was.forEach(function(e){L.appendChild(e)});h.focus({preventScroll:true})}else if(was.some(function(e,i){return L.children[i]!==e})){apply();place(r)}}
      h.addEventListener('pointerdown',function(e){if(e.button||run)return;e.preventDefault();h.focus({preventScroll:true});h.setPointerCapture(e.pointerId);
        who=e.pointerId;y0=py=e.clientY;off=py-r.getBoundingClientRect().top;was=[].slice.call(L.children);run=1});
      window.addEventListener('pointermove',function(e){if(!run||e.pointerId!==who)return;py=e.clientY;
        if(run===1){if(Math.abs(py-y0)<5)return;run=2;r.classList.add('drag');P.classList.add('dragging');requestAnimationFrame(roll)}
        shift()});
      window.addEventListener('pointerup',function(e){if(e.pointerId===who)end(true)});window.addEventListener('pointercancel',function(e){if(e.pointerId===who)end(false)});
      h.addEventListener('keydown',function(e){
        if(run&&e.key==='Escape'){e.preventDefault();e.stopPropagation();end(false);return}
        var d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!d||run)return;e.preventDefault();
        if(step(r,d)){h.focus({preventScroll:true});r.scrollIntoView({block:'nearest'});apply();place(r)}})}
    first.forEach(function(r){if(r.tagName==='H3')return;var h=document.createElement('button');h.type='button';h.className='ap-g';h.title='Drag to move';
      h.setAttribute('aria-label','Move '+title(r)+', up and down arrow keys');r.prepend(h);drag(r,h)});
    undo.disabled=true;paint();hash();window.addEventListener('load',hash)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
