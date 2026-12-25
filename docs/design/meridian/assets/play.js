/* play.js: the small motion helper behind the lessons' hand-worked pictures (PEDAGOGY 3.1 and 3.7). Inlined
   beside scene.js by scripts/build-scene.mjs. No library, no request, no storage, no repeating timer.
   Play.run(ms, step, done)  step(k) with k from 0 to 1, eased; one jump to 1 when reduced motion is asked for or
                             the key is shown without an answer. Returns stop().
   Play.linear(ms, step, done)  the same, uneased: for a clock, a train, a race.
   Play.drag(el, move, up)   a press that moves: move(dx, dy, event) in CSS pixels; up(dx, dy, moved). The
                             click that follows a press still fires, so a lock stays a lock.
   Play.turn(btn, needle)    a held button turns its needle with the hand, 0 to 90 degrees, and settles on
                             release. The button's own click does the work, so a tap or Enter works alike.
   What the page owes: every picture has a label or real controls, a caption in words ([data-play-cap]), and
   nothing in it moves before the reader has committed. */
var Play=(function(){
  var mq=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)'),jump=false;
  function still(){return jump||!!(mq&&mq.matches)||!window.requestAnimationFrame}
  function go(ms,step,done,ease){
    var dead=false,t0=null;
    function end(){step(1);if(done)done()}
    if(still()||!(ms>0)){end();return function(){}}
    step(0);
    function f(t){if(dead)return;if(t0===null)t0=t;var k=Math.min(1,(t-t0)/ms);
      if(k>=1){end();return}
      step(ease?(k<.5?2*k*k:1-Math.pow(2-2*k,2)/2):k);requestAnimationFrame(f)}
    requestAnimationFrame(f);
    return function(){dead=true}}
  function drag(el,move,up){
    var id=null,x=0,y=0,far=false;
    el.addEventListener('pointerdown',function(e){if(el.disabled||(e.button&&e.pointerType==='mouse'))return;id=e.pointerId;x=e.clientX;y=e.clientY;far=false});
    el.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var dx=e.clientX-x,dy=e.clientY-y;
      if(!far&&Math.abs(dx)+Math.abs(dy)<5)return;
      if(!far){far=true;try{el.setPointerCapture(id)}catch(x){}}
      move(dx,dy,e)});
    function stop(e){if(e.pointerId!==id)return;id=null;if(up)up(e.clientX-x,e.clientY-y,far)}
    el.addEventListener('pointerup',stop);el.addEventListener('pointercancel',stop)}
  function turn(btn,needle){
    drag(btn,function(dx){needle.style.transition='none';needle.style.transform='rotate('+Math.max(0,Math.min(90,dx))+'deg)'},
      function(){needle.style.transition='';needle.style.transform=''})}
  return {still:still,now:function(fn){var was=jump;jump=true;try{fn()}finally{jump=was}},
    run:function(ms,s,d){return go(ms,s,d,true)},linear:function(ms,s,d){return go(ms,s,d,false)},drag:drag,turn:turn}
})();
