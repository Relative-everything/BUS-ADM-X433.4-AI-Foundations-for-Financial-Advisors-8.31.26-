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
  function panel(){return document.getElementById('caseModal')}
  function tabOf(el){var m=panel(),p=el.closest('[role=tabpanel]');return m&&p&&m.contains(p)?m.querySelector('[role=tab][aria-controls="'+p.id+'"]'):null}
  function drop(){if(lit){lit.classList.remove('src-on');var b=lit.querySelector('.src-back');if(b)b.remove()}lit=null}
  function back(){
    var t=from,m=panel(),tab=t&&tabOf(t);drop();
    /* a tag in the panel's own Terms tab: turn back to it. Where the panel lies over the lesson, close it */
    if(tab)tab.click();
    else if(m&&m.classList.contains('open')&&!matchMedia('(min-width:1280px)').matches)document.getElementById('caseClose').click();
    if(t&&document.contains(t)){t.scrollIntoView({block:'nearest'});t.focus({preventScroll:true})}}
  function go(t){
    var li=entry(t);if(!li)return;drop();from=t;
    var m=panel(),btn=document.getElementById('caseBtn'),tab=tabOf(li);
    if(m&&m.contains(li)){
      /* the panel gives focus back to whatever had it when it opened: the bar's button, so closing never scrolls the lesson */
      if(!m.classList.contains('open')&&btn){btn.focus({preventScroll:true});btn.click()}
      if(tab)tab.click()}
    lit=li;li.classList.add('src-on');
    var b=document.createElement('button');b.type='button';b.className='src-back';b.textContent='Back to the tag';b.addEventListener('click',back);li.appendChild(b);
    li.tabIndex=-1;li.scrollIntoView({block:'center'});li.focus({preventScroll:true})}
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.conf[data-go]');if(!t)return;e.preventDefault();e.stopPropagation();go(t)},true);
  document.addEventListener('keydown',function(e){
    if((e.key==='Enter')&&e.target.matches&&e.target.matches('.conf[data-go]')){e.preventDefault();go(e.target)}});
  dress(document);
  /* closed by its own button or Escape: the source is no longer lit */
  if(panel())new MutationObserver(function(){if(!panel().classList.contains('open'))drop()}).observe(panel(),{attributes:true,attributeFilter:['class']});
  new MutationObserver(function(l){l.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.nodeType===1&&n.parentNode)dress(n.parentNode)})})}).observe(document.body,{childList:true,subtree:true})
})();
