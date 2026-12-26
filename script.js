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


// Conversion measurement: record intent signals only; never collect form values or personal data.
// GTM/GA4 must be configured to consume these custom dataLayer events.
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const isRequest = /#contact$/.test(href) || /clienthub\.getjobber\.com\/hubs\//.test(href);
  if (!isRequest) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'stb_request_intent',
    cta_text: (link.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100),
    cta_location: link.closest('nav') ? 'navigation' : (link.closest('section')?.id || 'page'),
    page_path: window.location.pathname
  });
});

// Record that the embedded Jobber form became available, not that a request was submitted.
if (jobberForm) {
  const trackJobberFrames = () => {
    jobberForm.querySelectorAll('iframe').forEach(frame => {
      if (frame.dataset.stbLoadTracked) return;
      frame.dataset.stbLoadTracked = 'true';
      frame.addEventListener('load', () => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'stb_jobber_form_loaded',
          page_path: window.location.pathname
        });
      }, { once: true });
    });
  };

  // Handle both an iframe that already exists and one injected after the page loads.
  trackJobberFrames();
  if ('MutationObserver' in window) {
    const requestFormObserver = new MutationObserver(trackJobberFrames);
    requestFormObserver.observe(jobberForm, { childList: true, subtree: true });
  }
}


// News & Insights category filters
const storyFilters = document.querySelectorAll('[data-story-filter]');
const storyCards = document.querySelectorAll('[data-story-category]');
const filterEmpty = document.querySelector('.publication-filter-empty');
if (storyFilters.length && storyCards.length) {
  storyFilters.forEach(button => button.addEventListener('click', () => {
    const selected = button.dataset.storyFilter;
    let visibleCount = 0;
    storyCards.forEach(card => {
      const visible = selected === 'All stories' || card.dataset.storyCategory === selected;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    storyFilters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    if (filterEmpty) filterEmpty.hidden = visibleCount > 0;
  }));
}
