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
const bar=document.querySelector('.bar');addEventListener('scroll',()=>bar.classList.toggle('on',scrollY>600),{passive:true});

(function(){
var wr=document.getElementById('wr'),pop=document.getElementById('pop');
function set(o){pop.hidden=!o;wr.setAttribute('aria-expanded',o)}
wr.addEventListener('click',function(e){e.stopPropagation();set(pop.hidden)});
document.addEventListener('click',function(e){if(!pop.hidden&&!pop.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden){set(false);wr.focus()}});
var inp=document.getElementById('cval');
var ph={tg:['text','@ваш_ник'],max:['text','Ваш ник или номер в Макс'],mail:['email','name@example.com'],tel:['tel','+7 ___ ___-__-__']};
function pick(v){var r=document.querySelector('.pick input[value="'+v+'"]');if(r){r.checked=true;inp.type=ph[v][0];inp.placeholder=ph[v][1]}}
document.querySelectorAll('.pick input').forEach(function(r){r.addEventListener('change',function(){pick(r.value)})});
document.querySelectorAll('[data-ch]').forEach(function(a){a.addEventListener('click',function(){set(false);var v=a.dataset.ch;if(ph[v])pick(v)})});
})();
