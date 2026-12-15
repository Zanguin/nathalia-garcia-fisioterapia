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
  const gallery=document.querySelector('[data-carousel]');
  if(gallery){
    const slides=[...gallery.querySelectorAll('[data-slide]')];
    const dots=[...gallery.querySelectorAll('[data-slide-to]')];
    const counter=gallery.querySelector('[data-carousel-counter]');
    let current=0;
    const showSlide=(index)=>{
      current=(index+slides.length)%slides.length;
      slides.forEach((slide,i)=>{const active=i===current;slide.classList.toggle('ativa',active);slide.setAttribute('aria-hidden',String(!active));});
      gallery.dataset.orientacao=slides[current].dataset.orientacao||'vertical';
      dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));
      if(counter)counter.textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    };
    gallery.querySelector('[data-carousel-prev]')?.addEventListener('click',()=>showSlide(current-1));
    gallery.querySelector('[data-carousel-next]')?.addEventListener('click',()=>showSlide(current+1));
    dots.forEach(dot=>dot.addEventListener('click',()=>showSlide(Number(dot.dataset.slideTo))));
    gallery.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'){event.preventDefault();showSlide(current-1);}
      if(event.key==='ArrowRight'){event.preventDefault();showSlide(current+1);}
    });
    showSlide(current);
  }
})();