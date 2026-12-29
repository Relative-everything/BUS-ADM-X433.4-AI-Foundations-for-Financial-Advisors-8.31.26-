/* frame.js: the frame around a lesson scene, the lift under it, and one shared 3D renderer.
   Inlined by scripts/build-scene.mjs into lessons that carry a frame (class="fr" data-scene="id").
   No request, no storage, no repeating timer, nothing gated. LESSON-DESIGN.md sections 4 to 6.

   var F=Frame('river',{fit(F),draw(F,t),live:false,lift(u,F)})   a 2D scene draws on F.x
   var F=Frame('desk',{three:true,build(F,T),fit(F),lift})         a 3D scene fills F.scene and aims F.cam
   F.w F.h   size in CSS pixels; F.tall a phone, or a narrow frame taller than it is wide; F.side everything else: room
             for a text column. The frame carries class "wide" then, and "mid" too below 960 px  F.dirty()  draw once more
   F.tween(ms,step,done)  eased; one jump under reduced motion  F.move(obj,{x,y,z,rx,ry,rz,s},ms,done)
   F.say(text) F.title(text)  the live line and the big line    F.pin(el,obj or [x,y,z],dx,dy)  a DOM label on a 3D point
   F.hit(event,objects)  what is under the finger               F.onPlane(event,y)  the point on a level plane
   F.grab({start(e),move(e),end(e)})  start returns false to let the page scroll */
var Frame=(function(){
  var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)'),all=[],gl;
  function still(){return !!(mq&&mq.matches)}
  function renderer(){if(gl!==undefined)return gl;
    try{gl=new T3.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});gl.shadowMap.enabled=true;gl.shadowMap.type=T3.PCFShadowMap}catch(e){gl=null}
    return gl}
  function measure(F){var root=document.documentElement,vw=root.clientWidth,vh=window.innerHeight,pad=getComputedStyle(document.body),
      room=vw-(parseFloat(pad.paddingLeft)||0)-(parseFloat(pad.paddingRight)||0),w=room<700?room:Math.min(1240,room-40),
      big=F.el.hasAttribute('data-signature'),h=room<700?Math.max(500,Math.min(vh*.86,740)):Math.max(520,Math.min(vh*(big?.88:.78),big?900:780));
    /* the opening scene fills what its heading leaves of the first screen; the lift's handle sits below the fold */
    if(big&&room>=700)h=Math.max(520,Math.min(h,vh-F.el.getBoundingClientRect().top-window.scrollY+48));
    F.sh=h-56;
    F.el.style.setProperty('--frw',w+'px');F.el.style.setProperty('--frh',Math.round(h)+'px');F.el.style.setProperty('--frs',Math.round(h*(room<700?.46:.42))+'px')}
  function Frame(id,o){
    var el=document.querySelector('.fr[data-scene="'+id+'"]');if(!el)return null;
    var stage=el.querySelector('.fr-stage'),cv=el.querySelector('.fr-cv'),F={el:el,stage:stage,cv:cv,u:0,on:false,busy:0,pins:[],still:still},want=true,raf=0,last=0,built=!o.three;
    if(cv)F.x=cv.getContext('2d');
    function size(){measure(F);if(F.u===1)el.querySelector('.lift-c').style.height='auto';fitNow()}
    function fitNow(){if(!cv)return;var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
      var d=Math.min(window.devicePixelRatio||1,2);if(F.w!==w||F.h!==h||F.d!==d){F.w=w;F.h=h;F.d=d;foot();F.tall=w<600||w<760&&F.sh>=w;F.side=!F.tall;el.classList.toggle('wide',F.side);el.classList.toggle('mid',F.side&&w<960);cv.width=Math.round(w*d);cv.height=Math.round(h*d);
        if(F.cam){F.cam.clearViewOffset();F.cam.aspect=w/h;F.cam.updateProjectionMatrix()}if(built&&o.fit)o.fit(F);if(F.cam)F.cam.updateProjectionMatrix()}
      want=true;kick()}
    /* F.foot: the height the controls and two live lines take at the bottom, so a scene can stay clear of them */
    var ctl=el.querySelector('.fr-ctl'),fc=-1;function foot(){var c=ctl?ctl.offsetHeight:0;if(c!==fc){fc=c;el.style.setProperty('--fc',c+'px')}F.foot=c+86}
    if(ctl&&window.ResizeObserver)new ResizeObserver(function(){if(ctl.offsetHeight!==fc){F.w=0;fitNow()}}).observe(ctl);
    function start3(){if(built)return true;var r=renderer();if(!r){el.classList.add('no3d');return false}
      F.scene=new T3.Scene();F.cam=new T3.PerspectiveCamera(32,1,.1,300);built=true;o.build(F,T3);F.w=0;fitNow();return true}
    function paint(t){want=false;if(!F.w)return;if(o.three&&!F.lit&&built){F.lit=1;el.classList.add('lit')}
      if(o.three){if(!start3())return;var r=renderer();r.setPixelRatio(F.d);r.setSize(F.w,F.h,false);if(o.draw)o.draw(F,t);r.render(F.scene,F.cam);F.x.setTransform(1,0,0,1,0,0);F.x.drawImage(r.domElement,0,0,cv.width,cv.height);place()}
      else if(o.draw){F.x&&F.x.setTransform(F.d,0,0,F.d,0,0);o.draw(F,t)}}
    function place(){var v;F.pins.forEach(function(p){v=v||new T3.Vector3();if(p.at.isObject3D)p.at.getWorldPosition(v);else v.set(p.at[0],p.at[1],p.at[2]);v.y+=p.dy3||0;v.project(F.cam);var px=(v.x+1)/2*F.w+p.dx,hw=p.el.offsetWidth/2+4;if(px>-hw&&px<F.w+hw)px=Math.max(hw,Math.min(F.w-hw,px));
        p.el.style.transform='translate('+px.toFixed(1)+'px,'+((1-v.y)/2*F.h+p.dy).toFixed(1)+'px) translate(-50%,-50%)'})}
    function loop(t){raf=0;var dt=Math.max(0,Math.min(.05,(t-last)/1000))||.016;last=t;
      if(o.live&&!still()&&o.tick){o.tick(dt,F);want=true}
      if(want||F.busy)paint(t);
      if(F.on&&!document.hidden&&(F.busy||want||(o.live&&!still())))raf=requestAnimationFrame(loop)}
    function kick(){if(F.on&&!raf)raf=requestAnimationFrame(loop)}
    F.dirty=function(){want=true;kick()};
    F.now=function(){if(F.on||F.w){fitNow();paint(0)}};
    F.tween=function(ms,step,done){var dead=false,t0=null;
      function end(){step(1);want=true;if(done)done();kick()}
      if(still()||!F.on||!(ms>0)){end();return function(){}}
      F.busy++;
      (function f(t){if(dead){F.busy--;return}if(t0===null)t0=t||performance.now();var k=Math.min(1,((t||t0)-t0)/ms);
        if(k>=1){F.busy--;end();return}
        step(k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2);want=true;kick();requestAnimationFrame(f)})();
      return function(){dead=true}};
    F.move=function(ob,to,ms,done){if(ob.userData.stop)ob.userData.stop();var a={},g={x:['position','x'],y:['position','y'],z:['position','z'],rx:['rotation','x'],ry:['rotation','y'],rz:['rotation','z']};
      Object.keys(to).forEach(function(k){a[k]=k==='s'?ob.scale.x:g[k]?ob[g[k][0]][g[k][1]]:0});
      ob.userData.stop=F.tween(ms==null?520:ms,function(k){Object.keys(to).forEach(function(q){var v=a[q]+(to[q]-a[q])*k;if(q==='s')ob.scale.setScalar(v);else if(g[q])ob[g[q][0]][g[q][1]]=v});
        if(to.hop)ob.position.y+=Math.sin(k*Math.PI)*to.hop},done)};
    var say=el.querySelector('.fr-say'),ttl=el.querySelector('.fr-t');
    F.say=function(t){if(say&&say.textContent!==t)say.textContent=t};F.title=function(t){if(ttl&&ttl.textContent!==t)ttl.textContent=t};
    F.pin=function(e,at,dx,dy,dy3){F.pins=F.pins.filter(function(p){return p.el!==e});F.pins.push({el:e,at:at,dx:dx||0,dy:dy||0,dy3:dy3||0});e.classList.add('fr-pin');F.dirty()};
    var ray,pt;function aim(e){ray=ray||new T3.Raycaster();pt=pt||new T3.Vector2();var b=cv.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,F.cam)}
    F.hit=function(e,list){if(!built||!F.cam)return null;aim(e);var h=ray.intersectObjects(list,true)[0];if(!h)return null;var ob=h.object;while(ob&&list.indexOf(ob)<0)ob=ob.parent;return {o:ob,at:h.point,i:h.instanceId}};
    F.onPlane=function(e,y,n){aim(e);var p=new T3.Plane(n||new T3.Vector3(0,1,0),-y),v=new T3.Vector3();return ray.ray.intersectPlane(p,v)};
    F.grab=function(h,on){on=on||cv;var id=null;
      on.addEventListener('pointerdown',function(e){if(e.button)return;if(h.start(e)===false)return;id=e.pointerId;try{on.setPointerCapture(id)}catch(x){}});
      on.addEventListener('pointermove',function(e){if(id===null){if(h.over&&e.pointerType==='mouse')h.over(e);return}if(e.pointerId===id)h.move(e)});
      /* a drag that began on a handle is the scene's; the page keeps every other swipe */
      on.addEventListener('touchmove',function(e){if(id!==null&&e.cancelable)e.preventDefault()},{passive:false});
      function up(e){if(e.pointerId!==id)return;id=null;if(h.end)h.end(e)}
      on.addEventListener('pointerup',up);on.addEventListener('pointercancel',up)};
    /* the lift */
    var hb=el.querySelector('.lift-h'),box=el.querySelector('.lift-c'),inn=el.querySelector('.lift-in'),txt=hb&&hb.querySelector('.lift-q'),q=txt&&txt.textContent,open=false,stop=null,opened=false;
    function setU(v){F.u=v=Math.max(0,Math.min(1,v));el.style.setProperty('--u',v);box.style.visibility=v>.005?'visible':'';box.style.height=v>=1?'auto':v*inn.offsetHeight+'px';el.classList.toggle('up',v>.02);if(cv){fitNow();if(F.on)paint(0)}if(o.lift)o.lift(v,F)}
    F.lift=function(v,quick){if(!hb)return;open=!!v;hb.setAttribute('aria-expanded',open?'true':'false');txt.textContent=open?(hb.getAttribute('data-close')||'Close it again'):q;if(stop)stop();var a=F.u;
      if(quick||still()||!F.on){stop=null;setU(v);return}
      var dead=false,t0=null;stop=function(){dead=true};
      (function f(t){if(dead)return;if(t0===null&&t)t0=t;var k=t0===null?0:Math.min(1,(t-t0)/460),e=1-Math.pow(1-k,3);setU(a+(v-a)*e);if(k<1)requestAnimationFrame(f)})()};
    if(hb){setU(0);var y0=null,u0=0,far=0;
      hb.addEventListener('pointerdown',function(e){if(e.button)return;y0=e.clientY;u0=F.u;far=0;hb.setPointerCapture(e.pointerId)});
      hb.addEventListener('pointermove',function(e){if(y0===null)return;far=Math.max(far,Math.abs(e.clientY-y0));if(far>6){if(stop)stop();setU(u0+(y0-e.clientY)/Math.max(160,parseFloat(getComputedStyle(el).getPropertyValue('--frs'))||220))}});
      function rel(){if(y0===null)return;y0=null;if(far>6)F.lift(u0>.5?(F.u>.82?1:0):(F.u>.18?1:0))}
      hb.addEventListener('pointerup',rel);hb.addEventListener('pointercancel',rel);
      hb.addEventListener('click',function(){if(far>6){far=0;return}F.lift(open?0:1)});
      el.addEventListener('keydown',function(e){if(e.key==='Escape'&&open){F.lift(0);hb.focus()}})}
    new IntersectionObserver(function(es){es.forEach(function(e){F.on=e.isIntersecting;if(F.on){last=performance.now();want=true;fitNow();kick()}})},{rootMargin:'120px'}).observe(stage);
    F.size=size;all.push(F);size();return F}
  var rz=0;window.addEventListener('resize',function(){if(!rz)rz=requestAnimationFrame(function(){rz=0;all.forEach(function(F){F.size()})})});
  /* the outline adds its column after the page's own script has run, so the width is watched, not assumed */
  var bw=0;document.addEventListener('DOMContentLoaded',function(){if(window.ResizeObserver)new ResizeObserver(function(){var c=document.documentElement.clientWidth+'/'+document.body.className;if(c!==bw){bw=c;window.dispatchEvent(new Event('resize'))}}).observe(document.body)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)all.forEach(function(F){F.dirty()})});
  /* Shift+U shows every key on the page, so it opens every lift too */
  document.addEventListener('keydown',function(e){if(e.key==='U'&&e.shiftKey&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||''))all.forEach(function(F){F.lift(1,true)})});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){all.forEach(function(F){F.size();F.dirty()})});
  Frame.all=all;Frame.still=still;return Frame})();
