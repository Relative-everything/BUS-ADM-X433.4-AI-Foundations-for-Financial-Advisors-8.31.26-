/* lesson-kit.js: class view and reset, for a lesson that carries lesson-kit.css.
   Written into the lesson's head by scripts/build-lesson-kit.mjs. No request, no storage, nothing gated.

   Class view   one button in the bar turns the same page to screen-share size. Answers, resets and the place on
                the page carry over. It never hides a scene or a question.
   Side panel   #caseBtn opens #caseModal beside the lesson with two tabs, Terms ([data-case-terms]) and Sources
                ([data-case-sources]). The ids are the shared style sheet's. The lesson behind stays in use. */
(function(){
  "use strict";
  function bar(){
    var top=document.getElementById('topbar');if(!top||top.querySelector('.cv-b'))return;
    var b=document.createElement('button');b.type='button';b.className='cv-b';b.textContent='Class view';b.setAttribute('aria-pressed','false');
    top.appendChild(b);
    b.addEventListener('click',function(){
      var on=!document.body.classList.contains('class-view'),at=anchor(),y=at&&at.getBoundingClientRect().top;
      document.body.classList.toggle('class-view',on);b.setAttribute('aria-pressed',on?'true':'false');
      /* the outline steps aside, and the scenes measure themselves against the room it leaves */
      document.body.classList.toggle('has-outline',!on);
      window.dispatchEvent(new Event('resize'));
      function hold(){if(at)window.scrollBy({top:at.getBoundingClientRect().top-y,behavior:'instant'})}
      hold();requestAnimationFrame(function(){requestAnimationFrame(hold)})})}
  /* the scene, question or heading nearest the top of the screen: it stays where it is when the type grows */
  function anchor(){
    var best=null,gap=1e9;
    [].forEach.call(document.querySelectorAll('.fr-stage,.q,section.slide h1,section.slide h2'),function(e){
      if(!e.offsetParent)return;var r=e.getBoundingClientRect(),d=Math.abs(r.top-60);if(r.bottom>60&&d<gap){gap=d;best=e}});
    return best}
  /* not a dialog: nothing is veiled and Tab walks out of it into the page */
  function side(){
    var m=document.getElementById('caseModal'),btn=document.getElementById('caseBtn'),tabs=m&&[].slice.call(m.querySelectorAll('[role=tab]'));
    if(!m||!btn||!tabs.length)return;
    var from=null,cards=['[data-case-terms]','[data-case-sources]'];
    m.setAttribute('role','complementary');m.setAttribute('aria-label',btn.textContent);
    btn.setAttribute('aria-controls','caseModal');btn.setAttribute('aria-expanded','false');
    tabs.forEach(function(t,i){var p=document.getElementById(t.getAttribute('aria-controls')),c=document.querySelector(cards[i]);if(c&&!m.contains(c))p.appendChild(c);
      t.addEventListener('click',function(){show(i)});
      t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=(i+1)%tabs.length;show(n);tabs[n].focus()}})});
    function show(n){tabs.forEach(function(t,i){t.setAttribute('aria-selected',i===n?'true':'false');t.tabIndex=i===n?0:-1;document.getElementById(t.getAttribute('aria-controls')).classList.toggle('sp-off',i!==n)})}
    function set(on){
      var inside=m.contains(document.activeElement);m.classList.toggle('open',on);document.body.classList.toggle('case-docked',on);btn.setAttribute('aria-expanded',on?'true':'false');
      if(on){from=document.activeElement;m.querySelector('[aria-selected=true]').focus()}else if(inside)(from&&document.contains(from)?from:btn).focus();
      window.dispatchEvent(new Event('resize'))}
    btn.addEventListener('click',function(){set(!m.classList.contains('open'))});
    document.getElementById('caseClose').addEventListener('click',function(){set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.contains(document.activeElement)){e.preventDefault();set(false)}});
    show(0)}
  function start(){bar();side()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
