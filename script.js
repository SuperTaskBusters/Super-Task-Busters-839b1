const nav=document.querySelector('#nav');
const toggle=document.querySelector('#navToggle');
const links=document.querySelector('#navLinks');

if(nav){
  window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',window.scrollY>12),{passive:true});
}

if(toggle&&links){
  toggle.addEventListener('click',()=>{
    const open=links.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });

  links.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  }));
}

const revealItems=document.querySelectorAll('.reveal');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if('IntersectionObserver' in window&&!reduceMotion){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12});

  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-visible'));
}

const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();

// The Jobber request form is intentionally not simulated.
// Insert the account-specific embed code into #jobberRequestForm when supplied by STB's Jobber account.
