// Production connections for the approved Gemini UI. No design-token overrides.
const portfolioRoutes = {home:'/', about:'/about/', 'experience-education':'/experience/', 'use-cases-projects':'/use-cases/', contact:'/contact/'};
const legacySections = {education:'education-section', certificates:'certificates-section',projects:'toolkits-band'};
function showPortfolioView(viewName, scroll=true) {
  if (!portfolioRoutes[viewName]) viewName='home';
  document.querySelectorAll('.page-view').forEach(el=>el.classList.toggle('active-view',el.id==='view-'+viewName));
  document.querySelectorAll('[data-nav]').forEach(el=>{
    const active=el.dataset.nav===viewName;
    el.classList.toggle('active',active);
    if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
  });
  if(scroll) window.scrollTo({top:0,behavior:'instant'});
}
window.navigateTo = function(viewName){
  if(!portfolioRoutes[viewName])return;
  history.pushState({viewName},'',portfolioRoutes[viewName]);
  showPortfolioView(viewName);
};
window.navigateToSection = function(viewName,sectionId){
  window.navigateTo(viewName);
  history.replaceState({viewName},'',portfolioRoutes[viewName]+'#'+sectionId);
  document.getElementById(sectionId)?.scrollIntoView({behavior:'smooth'});
};
function restoreRoute(){
  const view=Object.keys(portfolioRoutes).find(key=>portfolioRoutes[key]===location.pathname)||'home';
  showPortfolioView(view,false);
  const hash=decodeURIComponent(location.hash.slice(1));
  if(hash)document.getElementById(legacySections[hash]||hash)?.scrollIntoView();
}
window.addEventListener('popstate',restoreRoute);
document.querySelectorAll('a[onclick]').forEach(a=>{
 const m=a.getAttribute('onclick').match(/navigateTo\('([^']+)'\)/);
 if(m && portfolioRoutes[m[1]])a.href=portfolioRoutes[m[1]];
 const section=a.getAttribute('onclick').match(/navigateToSection\('([^']+)',\s*'([^']+)'\)/);
 if(section)a.href=portfolioRoutes[section[1]]+'#'+section[2];
 a.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey){event.stopImmediatePropagation();}},true);
});
window.openResumeModal = function(type){
 const paths={'full-pdf':'/downloads/colleen-thomas-full-resume.pdf','full-word':'/downloads/colleen-thomas-full-resume.docx','summary-word':'/downloads/colleen-thomas-summary.docx','summary-pdf':'/downloads/colleen-thomas-summary.pdf'};
 const path=paths[type];if(!path)return;
 const a=document.createElement('a');a.href=path;
 if(path.endsWith('.pdf')){a.target='_blank';a.rel='noopener';}else a.download=path.split('/').pop();
 a.click();
};
window.handleEnquirySubmit = async function(event){
 event.preventDefault();
 const form=event.target;
 if(!form.reportValidity())return;
 const button=form.querySelector('[type="submit"]');
 if(button.disabled)return;
 const banner=document.getElementById('enquiry-confirmation');
 const original=button.innerHTML;
 button.disabled=true;button.textContent='Sending…';
 banner.textContent='Sending your enquiry…';banner.classList.add('visible');
 const data=Object.fromEntries(new FormData(form));
 data._subject='New portfolio enquiry';data._template='table';data._url='https://colleen-thomas.digiberry.io/contact/';
 try{
  const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});
  const result=await response.json();
  if(!response.ok || !(result.success===true || result.success==='true'))throw new Error('Form service did not confirm acceptance');
  banner.textContent='Thank you. Your enquiry has been accepted for delivery to colleen@digiberry.io.';
  form.reset();
 }catch(error){
  banner.textContent='Delivery could not be confirmed. Your message has been kept here. Please email colleen@digiberry.io directly if needed.';
 }finally{button.disabled=false;button.innerHTML=original;}
};
// Keep existing modal geometry while providing keyboard operation and focus return.
let modalTrigger=null;
const modal=document.getElementById('portfolio-modal');
for(const name of ['openRoleModal','openCaseModal','openTermsModal']){
 const original=window[name];
 window[name]=function(...args){modalTrigger=document.activeElement;original(...args);modal.querySelector('button')?.focus();};
}
const previousClose=window.closeModal;
window.closeModal=function(){previousClose();modalTrigger?.focus();};
document.querySelectorAll('[role="button"][tabindex="0"]').forEach(el=>el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();el.click();}}));
document.addEventListener('keydown',event=>{
 if(!modal?.classList.contains('open'))return;
 if(event.key==='Escape'){event.preventDefault();window.closeModal();}
 if(event.key==='Tab'){
  const nodes=[...modal.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(el=>el.getClientRects().length);
  const first=nodes[0],last=nodes.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
 }
});
restoreRoute();
