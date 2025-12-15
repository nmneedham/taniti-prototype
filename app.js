(function(){
  const burger=document.querySelector('[data-burger]');
  const panel=document.querySelector('[data-mobilepanel]');
  if(burger && panel){
    burger.addEventListener('click',()=>{
      panel.classList.toggle('show');
      burger.setAttribute('aria-expanded', panel.classList.contains('show') ? 'true':'false');
    });
  }
  const path=(location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav a, .mobilepanel a').forEach(a=>{
    const href=(a.getAttribute('href')||'').toLowerCase();
    if(href===path){a.classList.add('active')}
  });
})();
