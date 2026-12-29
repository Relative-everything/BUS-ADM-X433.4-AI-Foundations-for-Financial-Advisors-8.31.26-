/* lesson-kit.js: class view and reset, for a lesson that carries lesson-kit.css.
   Written into the lesson's head by scripts/build-lesson-kit.mjs. No request, no storage, nothing gated.

   Class view   one button in the bar turns the same page to screen-share size. Answers, resets and the place on
                the page carry over. It never hides a scene or a question.
   Side panel   #caseBtn opens #caseModal beside the lesson with two tabs, Terms ([data-case-terms]) and Sources
                ([data-case-sources]). The ids are the shared style sheet's. The lesson behind stays in use.
   Reset        the same circular arrow in the corner of every question panel and every scene. It puts the starting
                state back, before or after an answer or the key, and opens the outline check again.
     Fresh.page = {done, mark, secs, pips, shows}   set once by the page: its cues, and shows(list), which reads or
                replaces the list of keys that Shift+U opens.
     Fresh(task, {run, roots, vars})   run wires the activity. roots are the elements it changes (its own panel if left
                out). vars(list) returns the page variables it keeps its state in, or sets them when given a list.
                Reset restores both and calls run again.
     Fresh(task, {load, save})         for an activity that shares parts with a scene: load() draws the starting state
                and load(what save returned) draws that one.
     Fresh.scene(name, back)           back(title, words) puts the scene's own controls where they were;
                it is given the two live lines as they read when the scene was wired.
                Where typed words would be lost, "Undo" stands beside the arrow for eight seconds.
                Every reset sends the page one 'lesson:fresh' event: {task, undo, earned}.
   Mark         right, wrong and why, on the answer itself. kind is 'ok', 'no' or 'half' (works, with a catch).
     Mark.on(el, kind, {name, why, head, bare, tag})   a border, a sign and the "i" on a control. name is what a screen reader
                hears; why is at most 40 words, may hold markup, and never holds what a learner typed. In a panel el gets
                a wrapper; tag is a word or two beside the sign, for a tick that means "leave it out"; with bare the "i" is returned for a scene to pin, and stands straight after el.
     Mark.off(el)   takes them away.       Mark.chip(kind, words, o)   the same round words, as markup, for a result.
     Only after the learner has committed: a scene's own finish, or the lock. A shown key marks the right answers alone.
   Try it out   a <details class="try"> under a scene: the scene's question, put to Claude in the learner's own tab.
                .try-p holds the prediction buttons (never marked: the page cannot see the answer), .try-pr a prompt,
                .try-c copies the prompt before it, .try-i opens .try-w (the reason). The arrow in .try-h puts all of
                it back. Nothing is sent from the page: "Open Claude" is a plain link in the lesson's own markup. */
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
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.3-5.2"/><path d="M7.6 2.6v4.5h4.5"/></svg>',book={},undo=null;
  function one(s){return document.querySelector(s)}
  function arrow(id){var b=document.createElement('button');b.type='button';b.className='rs';b.title='Reset';b.setAttribute('aria-label','Reset');b.setAttribute('data-reset',id);b.innerHTML=ICON;return b}
  function copy(v){return v&&typeof v==='object'?JSON.parse(JSON.stringify(v)):v}
  function typed(els){return [].concat.apply([],els.map(function(e){return [].filter.call(e.querySelectorAll('textarea,input[type=text]'),function(f){return !f.disabled})})).map(function(f){return f.value})}
  function gates(els){var o=[];els.forEach(function(e){[].forEach.call(e.querySelectorAll('[data-gate]'),function(g){o.push(g)})});return o}
  /* a cue ticked by the page's mark() is a plain flag there and a class here: both go back */
  function untick(els){gates(els).forEach(function(g){var id=g.getAttribute('data-gate');delete P().done[id];g.classList.remove('done');var m=g.querySelector('.mk');if(m)m.textContent='\u00b7';
    var s=g.closest('section.slide'),i=P().secs.indexOf(s);if(P().pips[i])P().pips[i].classList.remove('done')})}
  function P(){return Fresh.page}
  function run(r){var n=P().shows().length;r.o.run();r.shows=P().shows().slice(n)}
  function tell(id,un,earned){var d={task:id,undo:!!un,earned:!!earned};document.dispatchEvent(new CustomEvent('lesson:fresh',{detail:d}));return d.earned}
  function Fresh(id,o){
    var t=one('[data-task="'+id+'"]');if(!t){if(o.run)o.run();return}
    var q=t.closest('.q')||t.querySelector('.q'),h=q.querySelector('.q-h'),r={o:o,q:q};book[id]=r;
    h.appendChild(arrow(id));
    r.els=(o.roots||[]).map(one);if(!o.roots||o.panel)r.els.unshift(q);
    if(o.load){r.was=typed(r.els);return}
    r.html=r.els.map(function(e){return [e.innerHTML,e.className]});
    r.vars=o.vars||function(){return []};r.vals=copy(r.vars());
    run(r);r.was=typed(r.els)}
  Fresh.scene=function(name,back){
    var s=one('.fr[data-scene="'+name+'"] .fr-stage');if(!s)return;var b=arrow('scene-'+name),t=s.querySelector('.fr-t'),w=s.querySelector('.fr-say'),t0=t&&t.textContent,w0=w&&w.textContent;
    s.appendChild(b);b.addEventListener('click',function(){back(t0,w0)})};
  function reset(id){
    var r=book[id];if(!r)return;drop();
    var now=typed(r.els),lost=now.some(function(v,i){return v.trim()&&v!==r.was[i]}),old={done:{}};
    gates(r.els).forEach(function(g){var k=g.getAttribute('data-gate');if(P().done[k])old.done[k]=1});
    if(r.o.load){old.state=r.o.save();untick(r.els);r.o.load()}
    else{
      old.vals=r.vars();old.shows=r.shows;untick(r.els);
      old.nodes=r.els.map(function(e){var f=document.createDocumentFragment(),c=e.className;while(e.firstChild)f.appendChild(e.firstChild);return [f,c]});
      r.els.forEach(function(e,i){e.innerHTML=r.html[i][0];e.className=r.html[i][1]});
      r.vars(copy(r.vals));forget(r.shows);run(r)}
    /* a key can be shown again once something is fresh */
    if(document.body.classList.contains('reveal')){document.body.classList.remove('reveal');var l=one('#ovr');if(l)l.textContent='Shift+U: show every key'}
    old.earned=tell(id);
    if(lost)offer(id,r,old)}
  function forget(list){P().shows(P().shows().filter(function(f){return list.indexOf(f)<0}))}
  function offer(id,r,old){
    var b=document.createElement('button');b.type='button';b.className='rs-u';b.textContent='Undo';
    var a=r.q.querySelector('.q-h .rs');a.parentNode.insertBefore(b,a);undo={b:b,t:setTimeout(drop,8000)};
    b.addEventListener('click',function(){
      var y=b.getBoundingClientRect().top;drop();
      if(r.o.load)r.o.load(old.state);
      else{forget(r.shows);r.shows=old.shows;P().shows(P().shows().concat(old.shows));
        r.els.forEach(function(e,i){e.textContent='';e.appendChild(old.nodes[i][0]);e.className=old.nodes[i][1]});
        r.vars(old.vals)}
      Object.keys(old.done).forEach(function(k){P().mark(k)});
      tell(id,true,old.earned);settle(id,y)})}
  function drop(){if(undo){clearTimeout(undo.t);undo.b.remove();undo=null}}
  function settle(id,y){var a=one('.q-h .rs[data-reset="'+id+'"]');if(!a)return;window.scrollBy({top:a.getBoundingClientRect().top-y,behavior:'instant'});a.focus({preventScroll:true})}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.q-h .rs');if(!b)return;
    var id=b.getAttribute('data-reset'),y=b.getBoundingClientRect().top;reset(id);settle(id,y)});
  window.Fresh=Fresh;
  function start(){bar();side()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* right, wrong and why. One note for the page, one open at a time; a reset or a rewrite may take its button away. */
var Mark=(function(){
  "use strict";
  var W={ok:'Right',no:'Not this one',half:'Works, with a catch'},SAY={ok:'Right',no:'Wrong',half:'Works, with a catch'},pop,by=null;
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
  function sign(o){return '<span class="vd-s" aria-hidden="true"'+(o.tag?' data-t="'+esc(o.tag)+'"':'')+'></span>'}   /* the style sheet draws it, so an answer's own words stay as they were */
  /* the name always says right or wrong, since the border and the sign are for the eye */
  function info(k,o){var h=o.head||W[k],v=h.indexOf(SAY[k])===0?h:SAY[k]+'. '+h;return '<button type="button" class="vd-i vd-'+k+'" aria-expanded="false" aria-label="'+esc((o.name?o.name+': ':'')+(o.tag?o.tag+' ':'')+v)+'. Why?" data-head="'+esc(h)+'" data-why="'+esc(o.why)+'"><i aria-hidden="true">i</i></button>'}
  function close(back){if(!by)return;var b=by;by=null;pop.textContent='';b.setAttribute('aria-expanded','false');if(back&&b.isConnected)b.focus()}
  function open(b){
    close();by=b;b.setAttribute('aria-expanded','true');pop.className='vd-pop '+b.className.match(/vd-(ok|no|half)/)[0];
    pop.innerHTML='<b>'+esc(b.getAttribute('data-head'))+'</b>'+b.getAttribute('data-why');
    var r=b.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,vw=document.documentElement.clientWidth,up=r.top-h>60&&(r.bottom+h>window.innerHeight-12||r.top>window.innerHeight*.55);
    pop.style.left=Math.max(12,Math.min(vw-w-12,r.left+r.width/2-w/2))+window.scrollX+'px';pop.style.top=(up?r.top-h-2:r.bottom+2)+window.scrollY+'px'}
  function bare(el){el.classList.remove('vd-on','vd-ok','vd-no','vd-half');
    var s=el.querySelector('.vd-s'),n=el.nextElementSibling;if(s)s.remove();
    if(n&&n.classList.contains('vd-i')){if(n===by)close();n.remove()}}
  function wrapped(el){return el.parentNode&&el.parentNode.classList.contains('vd-w')}
  function off(el){if(!el)return;bare(el);if(wrapped(el)){var w=el.parentNode;w.parentNode.insertBefore(el,w);w.remove()}}
  /* a second verdict on the same control keeps its wrapper, so the control keeps the focus */
  function on(el,k,o){bare(el);el.classList.add('vd-on','vd-'+k);el.insertAdjacentHTML('afterbegin',sign(o));
    if(!o.bare&&!wrapped(el)){var w=document.createElement('span');w.className='vd-w';el.parentNode.insertBefore(w,el);w.appendChild(el)}
    el.insertAdjacentHTML('afterend',info(k,o));return el.nextElementSibling}
  function start(){pop=document.createElement('div');pop.className='vd-pop';pop.setAttribute('role','status');document.body.appendChild(pop);
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.vd-i');if(b){if(b===by)close();else open(b)}else if(by&&!pop.contains(e.target))close()});
    document.addEventListener('input',function(){close()});
    window.addEventListener('resize',function(){close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&by){e.preventDefault();e.stopImmediatePropagation();close(true)}},true)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  return {on:on,off:off,close:close,chip:function(k,t,o){return '<span class="vd-c vd-'+k+'">'+sign(o)+'<span>'+t+'</span>'+info(k,o)+'</span>'}}})();
/* Try it out: predict, send, check. One delegated listener; every strip in the page is wired by its markup alone. */
(function(){
  "use strict";
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.3-5.2"/><path d="M7.6 2.6v4.5h4.5"/></svg>';
  function each(root,s,f){[].forEach.call(root.querySelectorAll(s),f)}
  /* one Copy button at a time says so, since the clipboard holds one prompt; aria-live reads the new label out */
  function say(b,t){each(b.closest('.try'),'.try-c[data-was]',function(o){if(o!==b){o.textContent=o.getAttribute('data-was');o.removeAttribute('data-was')}});
    b.setAttribute('aria-live','polite');if(!b.hasAttribute('data-was'))b.setAttribute('data-was',b.textContent);b.textContent=t}
  /* the clipboard may be refused, or missing when the page is opened from a file: then the prompt is selected to copy by hand */
  function copy(b){
    var pre=b.closest('li').querySelector('.try-pr[data-n="'+b.getAttribute('data-n')+'"]'),t=pre.textContent;
    function hand(){var r=document.createRange(),s=window.getSelection();r.selectNodeContents(pre);s.removeAllRanges();s.addRange(r);
      var ok=false;try{ok=document.execCommand('copy')}catch(e){}say(b,ok?'Copied':'Selected: press Ctrl+C or \u2318C')}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){say(b,'Copied')},hand);else hand()}
  function fresh(t){
    each(t,'.try-p button',function(x){x.setAttribute('aria-pressed','false')});
    each(t,'.try-w',function(w){w.hidden=true});each(t,'.try-i',function(i){i.setAttribute('aria-expanded','false')});
    each(t,'[data-was]',function(b){b.textContent=b.getAttribute('data-was');b.removeAttribute('data-was')});
    each(t,'.try-fb',function(d){d.open=false});var s=window.getSelection();if(s)s.removeAllRanges()}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.try button');if(!b)return;var t=b.closest('.try');
    if(b.parentNode.classList.contains('try-p'))each(b.parentNode,'button',function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    else if(b.classList.contains('try-c'))copy(b);
    else if(b.classList.contains('try-i')){var w=b.closest('li').querySelector('.try-w'),on=w.hidden;w.hidden=!on;b.setAttribute('aria-expanded',on?'true':'false')}
    else if(b.classList.contains('rs'))fresh(t)});
  function start(){each(document,'.try .try-h',function(h){if(h.querySelector('.rs'))return;
    var b=document.createElement('button');b.type='button';b.className='rs';b.title='Reset';b.setAttribute('aria-label','Reset');b.innerHTML=ICON;h.appendChild(b)})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
