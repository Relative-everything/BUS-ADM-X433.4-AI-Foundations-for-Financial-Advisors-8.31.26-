/* lesson-kit.js: class view and reset, for a lesson that carries lesson-kit.css.
   Written into the lesson's head by scripts/build-lesson-kit.mjs. No request, no storage, nothing gated.

   Class view   one button in the bar turns the same page to screen-share size. Answers, resets and the place on
                the page carry over. It never hides a scene or a question. */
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
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
})();
