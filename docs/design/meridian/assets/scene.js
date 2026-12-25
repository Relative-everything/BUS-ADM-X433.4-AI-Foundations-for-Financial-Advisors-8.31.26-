/* scene.js: the one small 3D helper the lessons share (PEDAGOGY 12.4). Inlined by scripts/build-scene.mjs.
   Canvas 2D, orthographic, no library, no request, no storage. A page describes a scene as boxes, floors,
   lines and labels in its own units; this turns it, sorts it back to front and draws it.
   What it guarantees, so no page has to: a drag, a touch drag and the arrow keys all turn the picture;
   nothing ever moves by itself; a turn asked for by a button is a jump when the reader has asked for
   reduced motion; it draws only when something changed and only while on screen; every colour is a
   Meridian token read from the page; a horizontal drag turns and a vertical swipe still scrolls.
   What the page owes: a caption that states what the picture shows, and the same numbers as text. */
function Scene3D(cv,o){
  var ctx=cv&&cv.getContext&&cv.getContext('2d');if(!ctx)return null;
  var D=Math.PI/180,yaw=o.yaw==null?-32:o.yaw,pitch=o.pitch==null?24:o.pitch,seen=true,due=false,anim=0,W=0,H=0,k=1,hits=[];
  var yr=o.yawRange||[-88,88],pr=o.pitchRange||[4,90],still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  var css=getComputedStyle(document.documentElement),memo={};
  function tok(n){if(n.charAt(0)!=='-')return n;return memo[n]||(memo[n]=css.getPropertyValue(n).trim()||'#13203A')}
  function clamp(v,r){return Math.max(r[0],Math.min(r[1],v))}
  /* world x right, y up, z toward the reader; returns screen x, screen y, depth (larger is nearer) */
  function P(x,y,z){
    var c=o.centre||[0,0,0];x-=c[0];y-=c[1];z-=c[2];
    var a=yaw*D,b=pitch*D,X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);
    return [W/2+X*k,H/2-(y*Math.cos(b)-Z*Math.sin(b))*k+(o.drop||0),Z*Math.cos(b)+y*Math.sin(b)]}
  function shade(hex,f){var m=/^#(..)(..)(..)$/.exec(hex);if(!m)return hex;
    return 'rgb('+[1,2,3].map(function(i){var v=parseInt(m[i],16);return Math.round(f<1?v*f:v+(255-v)*(f-1))}).join(',')+')'}
  function paint(){
    due=false;
    var r=cv.getBoundingClientRect();if(!r.width)return;
    var dpr=Math.min(window.devicePixelRatio||1,2),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    W=r.width;H=r.height;k=Math.min(W/o.span[0],H/o.span[1]);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    var q=[],late=[];hits=[];
    function push(pts,fill,line,dash,al,id,bias){var p=pts.map(function(v){return P(v[0],v[1],v[2])}),d=0;p.forEach(function(v){d+=v[2]});
      q.push({p:p,d:d/p.length+(bias||0),f:fill,l:line,s:dash,a:al,id:id})}
    var api={
      /* a solid from (x,y,z) with width, height, depth */
      box:function(x,y,z,w,h,d,col,st){st=st||{};var c=st.fade?shade(tok(col),1+st.fade):tok(col),e=st.line?tok(st.line):null,X=x+w,Y=y+h,Z=z+d,a=st.alpha==null?1:st.alpha,i=st.id;
        var F=[[[[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],1.18],[[[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],1],
               [[[X,y,z],[X,y,Z],[X,Y,Z],[X,Y,z]],.8],[[[x,y,z],[x,y,Z],[x,Y,Z],[x,Y,z]],.8],[[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z]],.9]];
        F.forEach(function(f){var p=f[0].map(function(v){return P(v[0],v[1],v[2])}),s=0;
          for(var n=0;n<4;n++){var u=p[n],t=p[(n+1)%4];s+=u[0]*t[1]-t[0]*u[1]}
          f[2]=Math.abs(s)>.5;});
        var on=[pitch>0,Math.cos(yaw*D)>0,Math.sin(yaw*D)<0,Math.sin(yaw*D)>0,Math.cos(yaw*D)<0];
        /* the solid's faces share its centre depth, so neighbouring solids never interleave */
        var cz=P(x+w/2,y+h/2,z+d/2)[2];
        F.forEach(function(f,n){if(!on[n]||!f[2])return;push(f[0],shade(c,f[1]),e,st.dash,a,i);var t=q[q.length-1];t.d=cz+n*1e-6+(st.bias||0)})},
      face:function(pts,col,st){st=st||{};push(pts,col?tok(col):null,st.line?tok(st.line):null,st.dash,st.alpha==null?1:st.alpha,st.id,st.bias)},
      line:function(a,b,col,st){st=st||{};q.push({p:[P(a[0],a[1],a[2]),P(b[0],b[1],b[2])],d:(P(a[0],a[1],a[2])[2]+P(b[0],b[1],b[2])[2])/2+(st.bias||0),l:tok(col||'--line'),w:st.width||1,s:st.dash,a:1,open:true})},
      dot:function(x,y,z,rad,col,st){st=st||{};var p=P(x,y,z);q.push({dot:p,r:rad,d:p[2]+(st.bias||0),f:tok(col),l:st.line?tok(st.line):null,a:st.alpha==null?1:st.alpha,id:st.id})},
      /* text lying on a plane: o is the start of its baseline, u and v are the plane's unit axes (right, down), h the letter height; st.at is the plane's centre, so the text sorts with its own plane */
      text:function(t,o,u,v,h,col,st){st=st||{};var a=P(o[0],o[1],o[2]),b=P(o[0]+u[0],o[1]+u[1],o[2]+u[2]),c=P(o[0]+v[0],o[1]+v[1],o[2]+v[2]);
        q.push({t:t,m:[b[0]-a[0],b[1]-a[1],c[0]-a[0],c[1]-a[1],a[0],a[1]],h:h,d:(st.at?P(st.at[0],st.at[1],st.at[2])[2]:a[2])+(st.bias||0),f:tok(col),bold:st.bold,a:st.alpha==null?1:st.alpha})},
      /* labels are drawn last, in screen pixels, never smaller than the label size */
      label:function(t,x,y,z,st){st=st||{};late.push([t,P(x,y,z),st])},
      yaw:yaw,pitch:pitch,width:W};
    o.draw(api);
    q.sort(function(a,b){return a.d-b.d});
    q.forEach(function(s){ctx.globalAlpha=s.a;ctx.setLineDash(s.s||[]);
      if(s.t!=null){var z=s.h/20;ctx.save();ctx.transform(s.m[0]*z,s.m[1]*z,s.m[2]*z,s.m[3]*z,s.m[4],s.m[5]);
        ctx.font=(s.bold?'700':'500')+' 20px '+tok('--font-ui');ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle=s.f;ctx.fillText(s.t,0,0);ctx.restore();return}
      ctx.beginPath();
      if(s.dot){ctx.arc(s.dot[0],s.dot[1],s.r,0,7);if(s.id!=null)hits.push({id:s.id,x:s.dot[0],y:s.dot[1],r:Math.max(22,s.r)})}
      else{s.p.forEach(function(v,i){i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1])});if(!s.open)ctx.closePath();if(s.id!=null&&!s.open)hits.push({id:s.id,p:s.p})}
      if(s.f&&!s.open){ctx.fillStyle=s.f;ctx.fill()}
      if(s.l){ctx.strokeStyle=s.l;ctx.lineWidth=s.w||1;ctx.stroke()}});
    ctx.globalAlpha=1;ctx.setLineDash([]);
    late.forEach(function(L){var s=L[2],v=L[1],x=v[0]+(s.dx||0),y=v[1]+(s.dy||0);
      ctx.font=(s.bold?'700 ':'500 ')+(s.size||13)+'px '+tok('--font-ui');ctx.textAlign=s.align||'center';ctx.textBaseline='middle';
      var tw=ctx.measureText(L[0]).width,l=ctx.textAlign==='center'?x-tw/2:ctx.textAlign==='right'?x-tw:x;
      if(l<2)x+=2-l;if(l+tw>W-2)x-=l+tw-(W-2);
      ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle=tok(s.halo||'--surface');ctx.strokeText(L[0],x,y);
      ctx.fillStyle=tok(s.col||'--ink');ctx.fillText(L[0],x,y)});
  }
  function draw(){if(due||!seen)return;due=true;requestAnimationFrame(paint)}
  function moved(by){draw();if(o.turned)o.turned(yaw,pitch,by)}
  function turnTo(y,p,by){
    cancelAnimationFrame(anim);y=clamp(y,yr);p=clamp(p,pr);
    if((still&&still.matches)||!seen){yaw=y;pitch=p;moved(by);return}
    var y0=yaw,p0=pitch,t0=null;
    (function step(t){if(t0===null&&t)t0=t;var u=t0===null?0:Math.min(1,(t-t0)/420),e=1-Math.pow(1-u,3);
      yaw=y0+(y-y0)*e;pitch=p0+(p-p0)*e;due=false;paint();if(u<1)anim=requestAnimationFrame(step);else moved(by)})()}
  var from=null;
  cv.addEventListener('pointerdown',function(e){cancelAnimationFrame(anim);from=[e.clientX,e.clientY,yaw,pitch,0];try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',function(e){if(!from)return;var dx=e.clientX-from[0],dy=e.clientY-from[1];from[4]=Math.max(from[4],Math.abs(dx)+Math.abs(dy));
    if(from[4]<4)return;yaw=clamp(from[2]+dx*.5,yr);pitch=clamp(from[3]+dy*.4,pr);moved('drag')});
  function up(e){if(from&&from[4]<6&&o.pick&&e.type==='pointerup'){var r=cv.getBoundingClientRect(),id=at(e.clientX-r.left,e.clientY-r.top);if(id!=null)o.pick(id)}from=null}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  function at(x,y){for(var i=hits.length-1;i>=0;i--){var h=hits[i];
    if(h.p){var c=false;for(var a=0,b=h.p.length-1;a<h.p.length;b=a++){var u=h.p[a],v=h.p[b];if((u[1]>y)!==(v[1]>y)&&x<(v[0]-u[0])*(y-u[1])/(v[1]-u[1])+u[0])c=!c}if(c)return h.id}
    else if(Math.pow(x-h.x,2)+Math.pow(y-h.y,2)<=h.r*h.r)return h.id}return null}
  cv.addEventListener('keydown',function(e){var d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];if(!d)return;
    e.preventDefault();yaw=clamp(yaw+d[0],yr);pitch=clamp(pitch+d[1],pr);moved('key')});
  cv.tabIndex=0;cv.setAttribute('role','img');cv.classList.add('scene3d');
  if(window.IntersectionObserver)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen)draw()},{rootMargin:'120px'}).observe(cv);
  if(window.ResizeObserver)new ResizeObserver(function(){draw()}).observe(cv);else window.addEventListener('resize',draw);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
  draw();
  return {draw:draw,turnTo:turnTo,say:function(t){cv.setAttribute('aria-label',t)},yaw:function(){return yaw},pitch:function(){return pitch}};
}
