/* Christmas snow: shows 18 Dec – 2 Jan (IST). Preview any time with ?snow=on, hide with ?snow=off.
   Skipped for the build prerender (navigator.webdriver) and for people who prefer reduced motion. */
(function(){try{
var q=(location.search.match(/[?&]snow=(\w+)/)||[])[1],d=new Date(Date.now()+19800000),m=d.getUTCMonth()+1,n=d.getUTCDate();
var inSeason=(m===12&&n>=18)||(m===1&&n<=2);
if(q==='off'||(!q&&(!inSeason||navigator.webdriver)))return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var on=true;try{on=localStorage.getItem('gc-snow')!=='off'}catch(e){}
if(reduce&&!q)on=false;
function start(){
var c=document.createElement('canvas');c.id='gc-snow';c.setAttribute('aria-hidden','true');
var b=document.createElement('button');b.id='gc-snow-btn';b.type='button';
document.body.appendChild(c);document.body.appendChild(b);
var x=c.getContext('2d'),W,H,F=[],raf=0,run=false;
function size(){W=c.width=innerWidth;H=c.height=innerHeight;var k=Math.min(110,Math.round(W/14));while(F.length<k)F.push(mk(true));F.length=k}
function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:-8,r:Math.random()*2.4+.8,v:Math.random()*.9+.5,s:Math.random()*Math.PI*2,w:Math.random()*.8+.3}}
function tick(){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.88)';x.beginPath();
for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.s+=.012;f.x+=Math.sin(f.s)*f.w;if(f.y>H+8||f.x<-10||f.x>W+10)F[i]=mk(false),F[i].x=Math.random()*W;x.moveTo(f.x+f.r,f.y);x.arc(f.x,f.y,f.r,0,6.283)}
x.fill();raf=requestAnimationFrame(tick)}
function set(v){on=v;b.setAttribute('aria-pressed',v);b.textContent=v?'❄ Snow on':'❄ Snow off';c.style.display=v?'':'none';
if(v&&!run){run=true;raf=requestAnimationFrame(tick)}else if(!v){run=false;cancelAnimationFrame(raf)}
try{localStorage.setItem('gc-snow',v?'on':'off')}catch(e){}}
b.onclick=function(){set(!on)};
addEventListener('resize',size);
document.addEventListener('visibilitychange',function(){if(document.hidden){cancelAnimationFrame(raf);run=false}else if(on&&!run){run=true;raf=requestAnimationFrame(tick)}});
size();set(on)}
if(document.readyState==='complete')start();else addEventListener('load',start)
}catch(e){}})();
