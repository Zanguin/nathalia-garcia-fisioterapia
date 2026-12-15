(() => {
  const video=document.querySelector('.filme');
  if(video){video.muted=true;video.defaultMuted=true;video.loop=true;video.autoplay=true;video.play().catch(()=>{});}
  const top=document.querySelector('.topo'), floating=document.querySelector('.whats-flutua'), contact=document.querySelector('#contato');
  const onScroll=()=>{top?.classList.toggle('rolou',scrollY>30);floating?.classList.toggle('visivel',scrollY>innerHeight*.7&&(!contact||contact.getBoundingClientRect().top>innerHeight||contact.getBoundingClientRect().bottom<0));};
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  const menu=document.querySelector('.menu'),button=document.querySelector('.menu-botao');
  const close=()=>{menu?.classList.remove('aberto');button?.setAttribute('aria-expanded','false');if(button)button.textContent='Menu';};
  button?.addEventListener('click',()=>{const open=!menu.classList.contains('aberto');menu.classList.toggle('aberto',open);button.setAttribute('aria-expanded',String(open));button.textContent=open?'Fechar':'Menu';});
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  const url=`https://wa.me/5518997812355?text=${encodeURIComponent('Olá, Nathalia. Gostaria de agendar uma avaliação de fisioterapia domiciliar.')}`;
  document.querySelectorAll('[data-whats]').forEach(a=>{a.href=url;a.target='_blank';a.rel='noopener noreferrer';});
  document.querySelectorAll('[data-ano]').forEach(el=>el.textContent=new Date().getFullYear());
})();
