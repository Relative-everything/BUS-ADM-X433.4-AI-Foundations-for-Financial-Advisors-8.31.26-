/* source-links.js: every confidence tag that names a source opens that source in the side panel.
   A tag is a .conf element whose data-src names a source; the entry is the list item with that id in the generated
   source list. This reads both, so no link is typed by hand, and a tag a page script draws later works too.
   A tag with no data-src stays a plain label. A tag inside a button works by click or tap only: a link may not sit in a
   button. Written into every lesson by scripts/build-outline.mjs. No request, no storage. */
(function(){
  "use strict";
  var from=null,lit=null;
  function entry(t){return document.getElementById(t.getAttribute('data-src'))}
  function dress(root){
    [].forEach.call(root.querySelectorAll('.conf[data-src]:not([data-go])'),function(t){
      var li=entry(t);if(!li||li.contains(t))return;
      t.setAttribute('data-go','');
      if(t.closest('button,a,summary,label'))return;
      var w=li.querySelector('em');
      t.tabIndex=0;t.setAttribute('role','link');
      t.setAttribute('aria-label',t.textContent.trim()+' confidence. Source: '+(w?w.textContent:li.textContent.slice(0,80)))})}
  function back(){
    /* where the panel covers the lesson (a phone), going back closes it */
    var m=document.getElementById('caseModal'),x=document.getElementById('caseClose');
    if(m&&x&&m.classList.contains('open')&&m.getBoundingClientRect().width>innerWidth*.6)x.click();
    if(from&&document.contains(from)){from.scrollIntoView({block:'nearest'});from.focus({preventScroll:true})}drop()}
  function drop(){if(lit){lit.classList.remove('src-on');var b=lit.querySelector('.src-back');if(b)b.remove()}lit=null}
  function go(t){
    var li=entry(t);if(!li)return;drop();from=t;
    var m=document.getElementById('caseModal'),btn=document.getElementById('caseBtn'),p=li.closest('[role=tabpanel]');
    if(m&&m.contains(li)){
      if(!m.classList.contains('open')&&btn)btn.click();
      var tab=p&&m.querySelector('[role=tab][aria-controls="'+p.id+'"]');if(tab)tab.click()}
    lit=li;li.classList.add('src-on');
    var b=document.createElement('button');b.type='button';b.className='src-back';b.textContent='Back to the tag';b.addEventListener('click',back);li.appendChild(b);
    li.tabIndex=-1;li.scrollIntoView({block:'center'});li.focus({preventScroll:true})}
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.conf[data-go]');if(!t)return;e.preventDefault();e.stopPropagation();go(t)},true);
  document.addEventListener('keydown',function(e){
    if((e.key==='Enter')&&e.target.matches&&e.target.matches('.conf[data-go]')){e.preventDefault();go(e.target)}});
  dress(document);
  new MutationObserver(function(l){l.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.nodeType===1&&n.parentNode)dress(n.parentNode)})})}).observe(document.body,{childList:true,subtree:true})
})();
