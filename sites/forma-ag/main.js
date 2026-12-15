const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
function toggle(open){
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
  menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const modal=document.querySelector('dialog');
document.querySelectorAll('.project').forEach(card=>card.onclick=()=>{
  modal.querySelector('.photo').style.cssText=card.querySelector('.photo').style.cssText;
  modal.querySelector('h3').textContent=card.querySelector('strong').textContent;
  modal.querySelector('p').textContent=card.lastElementChild.textContent;
  modal.showModal();
});
modal.querySelector('button').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
document.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  e.target.querySelector('output').textContent='Форма заполнена. Это демоверсия, заявка не отправлена.';
};
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let seed=987;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const particles=Array.from({length:1550},(_,i)=>({side:i%2,t:rand(),d:(rand()+rand()+rand()-1.5),size:rand()*4+1,phase:rand()*6.28,color:['#4285f4','#1967ee','#7b61ff','#18ad83','#ff5745','#ffbd1a'][Math.floor(rand()*6)]}));
let frame;
function start(){
 cancelAnimationFrame(frame);
 const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio,2),mobile=w<900;
 canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
 const begin=performance.now();
 function draw(now){
 const time=reduce.matches?1:Math.min(1,(now-begin)/4600),a=(1-time)**2;
 ctx.clearRect(0,0,w,h);
 for(const p of particles){
 const {side,t,d,size,phase,color}=p;
 if(mobile&&phase>2.6)continue;
 const u=t*4.9+side*2+a*2;
 let x=(.05+.24*t)*w+Math.sin(phase)*a*60;
 let y=h*(.28+.32*t+.18*Math.sin(u)+d*(.09+.13*(1-t)))+Math.cos(phase)*a*55;
 if(mobile){x=t*w;y=112+18*Math.sin(t*5)+d*36;if(side)y=h-52+28*Math.cos(t*6)+d*32}
 else if(side){x=w-x;y=h-y+36}
 if(!mobile&&y<82)continue;
 ctx.globalAlpha=mobile?.75:Math.min(.94,Math.max(0,(Math.abs(w/2-x)-Math.min(320,w*.31))/120))*Math.min(1,(1-t)*4);
 ctx.strokeStyle=color;ctx.lineWidth=mobile?1.25:1.75;ctx.lineCap='round';
 const angle=mobile?Math.cos(t*5):Math.atan((.32+.88*Math.cos(u))*h/(.24*w))+.3*d;
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+size*Math.cos(angle),y+size*Math.sin(angle));ctx.stroke();
 }
 if(time<1)frame=requestAnimationFrame(draw);
 }
 draw(begin);
}
new ResizeObserver(start).observe(canvas);
reduce.addEventListener('change',start);
