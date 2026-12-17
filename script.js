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
const reduceMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

if('IntersectionObserver' in window&&!reduceMotion){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      const shouldShow=entry.isIntersecting&&entry.intersectionRatio>=0.12;
      entry.target.classList.toggle('is-visible',shouldShow);
    });
  },{threshold:0.12});

  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add('is-visible'));
}

const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();

// Jobber hosts and processes the real request form; this site does not simulate submissions.
// The page also provides a direct hosted-form link if the embedded form cannot be displayed.

const jobberForm=document.querySelector('#jobberRequestForm');
if(jobberForm){
  const titleJobberFrames=()=>{
    jobberForm.querySelectorAll('iframe').forEach((frame,index)=>{
      const currentTitle=frame.getAttribute('title');
      if(!currentTitle||!currentTitle.trim()){
        frame.setAttribute('title',index===0?'Super Task Busters secure service request form':`Super Task Busters secure service request form ${index+1}`);
      }
    });
  };

  titleJobberFrames();

  if('MutationObserver' in window){
    const jobberFrameObserver=new MutationObserver(titleJobberFrames);
    jobberFrameObserver.observe(jobberForm,{childList:true,subtree:true});
  }
}

// Add the enhancement class only after the page scripts have initialized successfully.
// Without JavaScript, reveal elements remain visible by default.
document.documentElement.classList.add('js');
