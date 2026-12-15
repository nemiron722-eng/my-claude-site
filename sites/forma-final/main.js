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
