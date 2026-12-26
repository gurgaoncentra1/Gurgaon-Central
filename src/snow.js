/* Christmas extras: banner, snowfall that piles up at the bottom of the page header (and can be rolled into snowballs and snowmen),
   santa hat + map decorations (CSS). Shown 18 Dec – 5 Jan (IST); banner until 5 Jan (Merry Christmas until 31 Dec, then Happy New Year). Preview any time with ?snow=on, hide with ?snow=off.
   Skipped for the build prerender (navigator.webdriver). Falling snow is off by default for people who prefer reduced motion. */
(function(){try{
var q=(location.search.match(/[?&]snow=(\w+)/)||[])[1],d=new Date(Date.now()+19800000),m=d.getUTCMonth()+1,n=d.getUTCDate();
var inSeason=(m===12&&n>=18)||(m===1&&n<=5);
if(q==='off'||(!q&&(!inSeason||navigator.webdriver)))return;
var root=document.documentElement;root.classList.add('gc-xmas');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var on=true;try{on=localStorage.getItem('gc-snow')!=='off'}catch(e){}
if(reduce&&!q)on=false;
var games=[],ctl,btn,clr;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function anyBalls(){for(var i=0;i<games.length;i++)if(games[i].balls.length)return true;return false}
function sync(){btn.setAttribute('aria-pressed',on);btn.textContent=on?'❄ Snow on':'❄ Snow off';clr.hidden=!anyBalls()}
function controls(){ctl=el('div','');ctl.id='gc-ctl';btn=el('button','gc-b');btn.type='button';clr=el('button','gc-b gc-b2','↺ Clear snowmen');clr.type='button';clr.hidden=true;
btn.onclick=function(){on=!on;try{localStorage.setItem('gc-snow',on?'on':'off')}catch(e){}games.forEach(function(g){g.show(on)});sync()};
clr.onclick=function(){games.forEach(function(g){g.balls.length=0});sync()};
ctl.appendChild(btn);ctl.appendChild(clr);document.body.appendChild(ctl);sync()}
function bmsg(){var d=new Date(Date.now()+19800000);return d.getUTCMonth()===0?'🎆 Happy New Year from Gurgaon Central':'🎄 Merry Christmas from Gurgaon Central'}
function banner(){if(!inSeason&&q!=='on')return;try{if(sessionStorage.getItem('gc-banner')==='x')return}catch(e){}
var b=el('div','gc-banner','<span>'+bmsg()+'</span><button type="button" aria-label="Close banner">×</button>');
b.querySelector('button').onclick=function(){b.remove();try{sessionStorage.setItem('gc-banner','x')}catch(e){}};
var h=document.querySelector('header.top');h?h.parentNode.insertBefore(b,h):document.body.insertBefore(b,document.body.firstChild);
/* flip the text at midnight IST without a reload */
(function again(){var t=new Date(Date.now()+19800000),next=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1)-19800000;
setTimeout(function(){var s=b.querySelector('span');if(s)s.textContent=bmsg();again()},Math.max(1000,next-Date.now()+500))})()}
function Game(h){
var P,R=[],cv=el('canvas','gc-cv'),x=cv.getContext('2d'),hint=el('div','gc-hint','Drag along the snow to roll a snowball. Stack three for a snowman ☃'),
W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),G,F=[],balls=this.balls=[],raf=0,run=false,vis=true,CAP=36,ZONE=150,drag=null,self=this;
cv.setAttribute('aria-hidden','true');hint.setAttribute('aria-hidden','true');
if(getComputedStyle(h).position==='static')h.style.position='relative';
h.appendChild(cv);h.appendChild(hint);
function size(){var nw=h.clientWidth,nh=h.clientHeight;if(!nw||!nh)return;var og=G,ow=W;W=nw;H=nh;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
G=new Float32Array(W);P=new Float32Array(W);for(var i=0;i<W;i++)G[i]=og&&ow?og[Math.min(ow-1,Math.round(i*ow/W))]:14+5*Math.sin(i/37);
var k=Math.min(90,Math.round(W/12));while(F.length<k)F.push(mk(true));F.length=k;
balls.forEach(function(b){b.x=Math.min(W-b.r,Math.max(b.r,b.x))})}
function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:-8,r:Math.random()*2.2+.8,v:Math.random()*.8+.5,s:Math.random()*6.28,w:Math.random()*.7+.3}}
function land(i,y){i=Math.max(0,Math.min(W-1,Math.round(i)));R.push({x:i,t:0});for(var j=-3;j<=3;j++){var k=i+j;if(k>=0&&k<W)P[k]+=(4-Math.abs(j))*.3}}
function place(b){while(b.kid){b.kid.x=b.x;b.kid.y=b.y-b.r-b.kid.r*.82;b=b.kid}}
function chainOf(b){var c=[];while(b){c.push(b);b=b.kid}return c}
function base(b){while(b.par)b=b.par;return b}
function hit(px,py,sl){sl=sl||0;var best=null,bd=1e9;for(var i=0;i<balls.length;i++){var b=balls[i],dx=px-b.x,dy=py-b.y,d=Math.sqrt(dx*dx+dy*dy);if(d<=b.r+sl){var sc=d-b.r*(b.kid?0:.5);if(sc<bd){bd=sc;best=b}}}return best}
function stack(b){var best=null;for(var i=0;i<balls.length;i++){var o=balls[i];if(o===b||o.kid||base(o)===b)continue;if(o.r>b.r*1.12&&Math.abs(b.x-o.x)<o.r*.9&&(!best||o.y<best.y))best=o}
if(best){b.par=best;best.kid=b;b.x=best.x;place(best)}else{b.y=H-b.r;place(b)}}
function circle(b){var g=x.createRadialGradient(b.x-b.r*.35,b.y-b.r*.4,b.r*.1,b.x,b.y,b.r);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#d6e6f2');x.save();x.shadowColor='rgba(8,50,70,.28)';x.shadowBlur=7;x.shadowOffsetY=2;x.fillStyle=g;x.beginPath();x.arc(b.x,b.y,b.r,0,6.283);x.fill();x.restore()}
function dot(px,py,r,c){x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,6.283);x.fill()}
function drawChain(c){var L=c.length;for(var i=0;i<L;i++){var b=c[i];
if(L>=3&&i===1){x.strokeStyle='#6b4423';x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(b.x-b.r*.9,b.y-b.r*.1);x.lineTo(b.x-b.r*1.7,b.y-b.r*.9);x.moveTo(b.x+b.r*.9,b.y-b.r*.1);x.lineTo(b.x+b.r*1.7,b.y-b.r*.9);x.stroke()}
circle(b);
if(L===1){x.strokeStyle='rgba(27,31,36,.28)';x.lineWidth=2;x.beginPath();x.arc(b.x,b.y,b.r*.6,b.a||0,(b.a||0)+2.2);x.stroke()}
if(L>=2&&i===L-1){var e=Math.max(1.6,b.r*.1);dot(b.x-b.r*.32,b.y-b.r*.2,e,'#1b1f24');dot(b.x+b.r*.32,b.y-b.r*.2,e,'#1b1f24');
x.fillStyle='#ef8a2b';x.beginPath();x.moveTo(b.x,b.y-b.r*.02);x.lineTo(b.x+b.r*.85,b.y+b.r*.18);x.lineTo(b.x,b.y+b.r*.3);x.closePath();x.fill();
<<<<<<< HEAD
for(var q=0;q<7;q++){var an=(.17+.66*q/6)*Math.PI;dot(b.x+Math.cos(an)*b.r*.44,b.y+b.r*.1+Math.sin(an)*b.r*.44,Math.max(1.4,b.r*(.058+.012*(q%3))),q%2?'#2b2f35':'#444b53')}}
=======
var pr=Math.max(1.7,b.r*.095),R0=b.r*.44;for(var t=0;t<5;t++){var an=(.2+t*.15)*Math.PI,px=b.x+Math.cos(an)*R0,py=b.y+b.r*.12+Math.sin(an)*R0;
x.fillStyle=t%2?'#454a52':'#33373d';x.beginPath();x.ellipse(px,py,pr*(1+(t%3)*.12),pr*.82,an-1.57,0,6.283);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(px-pr*.3,py-pr*.3,pr*.28,0,6.283);x.fill()}}
>>>>>>> claude/pebble-smile
if(L>=2&&i===L-2){for(var t=0;t<3;t++)dot(b.x,b.y-b.r*.35+t*b.r*.38,Math.max(1.6,b.r*.1),'#1b1f24')}
if(L>=3&&i===L-1){x.fillStyle='#1b1f24';x.fillRect(b.x-b.r*.95,b.y-b.r*.82,b.r*1.9,Math.max(3,b.r*.16));x.fillRect(b.x-b.r*.55,b.y-b.r*1.55,b.r*1.1,b.r*.78);x.fillStyle='#d8402f';x.fillRect(b.x-b.r*.55,b.y-b.r*1.0,b.r*1.1,Math.max(2,b.r*.14))}}}
function tick(){if(!h.isConnected){stop();return}x.clearRect(0,0,W,H);
if(vis){x.fillStyle='rgba(255,255,255,.9)';x.beginPath();for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.s+=.012;f.x+=Math.sin(f.s)*f.w;
var gx=Math.max(0,Math.min(W-1,Math.round(f.x)));if(f.y>=H-G[gx]-1){land(f.x,f.y);F[i]=mk(false)}else if(f.x<-10||f.x>W+10){F[i]=mk(false)}else{x.moveTo(f.x+f.r,f.y);x.arc(f.x,f.y,f.r,0,6.283)}}x.fill()}
for(var u=0;u<W;u++){if(P[u]>.002){var add=P[u]*.06;P[u]-=add;G[u]=Math.min(CAP,G[u]+add);if(G[u]>=CAP)P[u]=0}}
x.beginPath();x.moveTo(0,H);for(var j=0;j<W;j+=2)x.lineTo(j,H-G[j]);x.lineTo(W,H-G[W-1]);x.lineTo(W,H);x.closePath();var gr=x.createLinearGradient(0,H-CAP,0,H);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#dcebf6');x.fillStyle=gr;x.fill();
x.strokeStyle='rgba(27,31,36,.55)';x.lineWidth=2;x.beginPath();x.moveTo(0,H-G[0]);for(var k=2;k<W;k+=2)x.lineTo(k,H-G[k]);x.stroke();
x.fillStyle='#fff';for(var r=R.length-1;r>=0;r--){var q2=R[r];q2.t++;if(q2.t>50){R.splice(r,1);continue}x.globalAlpha=1-q2.t/50;x.beginPath();x.arc(q2.x,H-G[q2.x]+1,2.2-q2.t*.02,0,6.283);x.fill()}x.globalAlpha=1;
balls.forEach(function(b){if(!b.par)drawChain(chainOf(b))});
raf=requestAnimationFrame(tick)}
function start(){if(!run&&on){run=true;raf=requestAnimationFrame(tick)}}
function stop(){run=false;cancelAnimationFrame(raf)}
this.show=function(v){cv.style.display=v?'':'none';hint.style.display=v?'':'none';v?start():stop()};
function pos(e){var r=h.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
h.addEventListener('pointerdown',function(e){if(!on||e.button>0||e.target.closest('a,button,input,select,textarea,.sticker'))return;var p=pos(e),tch=e.pointerType==='touch',b=hit(p[0],p[1],tch?14:0);
if(b){if(b.par){b.par.kid=null;b.par=null}drag={mode:'move',b:b,ox:p[0]-b.x,oy:p[1]-b.y+(tch?18:0)}}
else if(p[1]>H-ZONE){drag={mode:'roll',b:null,lx:p[0],dist:0}}else return;
hint.style.opacity=0;try{h.setPointerCapture(e.pointerId)}catch(_){}h.style.userSelect='none';h.style.webkitUserSelect='none';e.preventDefault()});
h.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e),px=Math.max(0,Math.min(W-1,p[0]));
if(drag.mode==='move'){var b=drag.b;b.x=Math.max(b.r,Math.min(W-b.r,p[0]-drag.ox));b.y=Math.min(H-b.r,p[1]-drag.oy);place(b);return}
var dx=Math.abs(px-drag.lx);drag.lx=px;if(!dx)return;var gi=Math.round(px),g=G[gi],b=drag.b;
if(!b){if(g<1.2)return;b=drag.b={x:px,y:H-4,r:4,a:0,par:null,kid:null};balls.push(b)}
b.x=px;b.a+=dx/Math.max(b.r,4);var rr=Math.max(4,Math.round(b.r)),rem=0;
for(var i=-rr;i<=rr;i++){var k=gi+i;if(k>=0&&k<W){var f=Math.abs(i)<=rr*.8?1:.5,t=G[k]*f;G[k]-=t;rem+=t}}
b.d=(b.d||0)+dx;if(b.r<34)b.r=Math.max(b.r,Math.min(34,5+b.d*.07,Math.sqrt(b.r*b.r+rem*.6)));b.y=H-b.r});
function end(e){if(!drag)return;var b=drag.b;drag=null;h.style.userSelect='';h.style.webkitUserSelect='';
if(b){if(b.r<9){var i=balls.indexOf(b);if(i>-1)balls.splice(i,1)}else stack(b)}sync()}
h.addEventListener('touchstart',function(e){if(!on||!e.touches.length||e.target.closest('a,button,input,select,textarea,.sticker'))return;var t=e.touches[0],r=h.getBoundingClientRect(),px=t.clientX-r.left,py=t.clientY-r.top;
if(hit(px,py,14)||(py>H-ZONE&&G[Math.max(0,Math.min(W-1,Math.round(px)))]>1.2))e.preventDefault()},{passive:false});
h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);
if('ResizeObserver' in window)new ResizeObserver(size).observe(h);else addEventListener('resize',size);
if('IntersectionObserver' in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting;vis?start():stop()}).observe(h);
size();this.show(on)}
function attach(){var h=document.querySelector('.phero,.hero');if(!h||h.__gc)return;h.__gc=1;games.push(new Game(h));if(ctl)sync()}
function init(){banner();controls();attach();var a=document.getElementById('app');if(a&&'MutationObserver' in window)new MutationObserver(attach).observe(a,{childList:true})}
if(document.readyState==='complete')init();else addEventListener('load',init)
}catch(e){}})();
