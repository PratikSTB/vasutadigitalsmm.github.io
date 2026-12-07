(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile menu */
var menu=document.querySelector('.menu'),nav=document.querySelector('.hd nav');
menu&&menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')})});

/* reveal on scroll */
var els=document.querySelectorAll('.fade,.stations,.case');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.15});
els.forEach(function(e){io.observe(e)});
}else{els.forEach(function(e){e.classList.add('visible')})}

/* page-index rail */
var rail=document.querySelector('.rail'),links=rail?rail.querySelectorAll('a'):[];
var secs=[].map.call(links,function(a){return document.querySelector(a.getAttribute('href'))});
function onScroll(){var y=window.scrollY+window.innerHeight*.4,cur=0;
secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
var s=secs[cur];if(rail&&s)rail.classList.toggle('on-paper',s.classList.contains('paper'));}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* hero content pipeline */
var steps=document.querySelectorAll('.pipe li'),now=document.getElementById('pipeNow'),k=0;
function tick(){steps.forEach(function(li,i){li.className=i<k?'done':i===k?'now':''});
if(now)now.textContent=steps[k].textContent;k=(k+1)%steps.length;}
if(steps.length){tick();if(!reduce)setInterval(tick,1400);}

/* system tabs */
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
function select(t){tabs.forEach(function(b){var on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
document.getElementById(b.getAttribute('aria-controls')).hidden=!on});}
tabs.forEach(function(b,i){b.addEventListener('click',function(){select(b)});
b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
if(d){var n=tabs[(i+d+tabs.length)%tabs.length];select(n);n.focus();e.preventDefault()}})});

/* live audit tester */
var tester=document.querySelector('.tester');
if(tester){var rows=tester.querySelectorAll('li b'),fill=document.getElementById('barFill'),state=document.getElementById('testState'),running=false;
function run(){if(running)return;running=true;var i=0;
rows.forEach(function(b){b.textContent='—';b.className=''});fill.style.width='0';state.textContent='AUDITING…';
(function next(){if(i<rows.length){var b=rows[i];b.textContent='CHECKING…';b.className='chk';
setTimeout(function(){b.textContent='✓ REVIEWED';b.className='ok';i++;fill.style.width=(i/rows.length*100)+'%';next()},reduce?0:650);}
else{state.textContent='NOTES READY ✓';setTimeout(function(){running=false;if(!reduce)run()},4500)}})();}
if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.4}).observe(tester)}else run();}
})();

/* ===== frames wall: loop clone, double-tap like, typing hooks ===== */
(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var track=document.getElementById('reelTrack');
if(track&&!reduce){[].slice.call(track.children).forEach(function(f){var c=f.cloneNode(true);c.setAttribute('aria-hidden','true');track.appendChild(c)})}
function like(f,x,y){var r=f.getBoundingClientRect(),h=document.createElement('span');h.className='burst';h.textContent='♥';
if(x!=null){h.style.left=(x-r.left)+'px';h.style.top=(y-r.top)+'px'}f.appendChild(h);f.classList.add('liked');setTimeout(function(){h.remove()},950)}
if(track){var last=0;
track.addEventListener('dblclick',function(e){var f=e.target.closest('.frame');if(f)like(f,e.clientX,e.clientY)});
track.addEventListener('touchend',function(e){var now=Date.now(),f=e.target.closest('.frame');if(f&&now-last<300){var t=e.changedTouches[0];like(f,t.clientX,t.clientY)}last=now},{passive:true});}
/* typing effect */
document.querySelectorAll('.typed').forEach(function(el){
var lines=el.getAttribute('data-lines').split('|'),li=0,ci=0,del=false;
if(reduce){el.textContent=lines[0];return}
(function step(){var s=lines[li];
if(!del){ci++;el.textContent=s.slice(0,ci);if(ci===s.length){del=true;return setTimeout(step,1600)}}
else{ci--;el.textContent=s.slice(0,ci);if(ci===0){del=false;li=(li+1)%lines.length}}
setTimeout(step,del?28:62)})();});
/* 3D tilt on cards */
if(!reduce&&window.matchMedia('(hover:hover)').matches){
document.querySelectorAll('.demos article,.monitor,.spec-card').forEach(function(c){c.classList.add('tilt');
c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
c.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg)'});
c.addEventListener('mouseleave',function(){c.style.transform=''})});}
})();

/* ===== premium motion: cursor glow, magnetic buttons, sticker parallax ===== */
(function(){
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var cur=document.querySelector('.cursor'),x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
document.documentElement.classList.add('has-cursor');
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY},{passive:true});
(function loop(){cx+=(x-cx)*.12;cy+=(y-cy)*.12;if(cur)cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
document.querySelectorAll('.btn-or,.btn-gh,.wa').forEach(function(b){
b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});
b.addEventListener('mouseleave',function(){b.style.translate=''})});
var stk=document.querySelectorAll('.stk'),hero=document.querySelector('.hero');
hero&&hero.addEventListener('mousemove',function(e){var dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;
stk.forEach(function(s,i){var d=(i%3+1)*14;s.style.translate=(dx*d)+'px '+(dy*d)+'px'})});
})();
