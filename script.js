const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  const closeMenu = () => { navLinks.classList.remove('is-open'); menuButton.setAttribute('aria-expanded','false'); };
  menuButton.addEventListener('click', () => { const open=navLinks.classList.toggle('is-open'); menuButton.setAttribute('aria-expanded',String(open)); });
  navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu();});
}
const approved = new Set(window.PORTFOLIO_APPROVED_PHOTOS || []);
const localPreview = window.PORTFOLIO_LOCAL_PREVIEW && (location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname));
function canDisplay(element, name) { return approved.has(name) || (localPreview && element.dataset.localPreview==='true'); }
document.querySelectorAll('img[data-photo]').forEach(img => {
  const name=img.dataset.photo;
  if(!canDisplay(img,name)) { if(img.closest('.gallery-item')) img.closest('.gallery-item').hidden=true; return; }
  img.addEventListener('load',()=>{img.hidden=false;img.parentElement.classList.add('has-photo');});
  img.addEventListener('error',()=>{img.hidden=true;img.parentElement.classList.remove('has-photo'); if(img.closest('.gallery-item')) img.closest('.gallery-item').hidden=true;});
  img.loading='eager';
  img.src='images/'+name;
});
document.querySelectorAll('[data-hero-photo]').forEach(hero=>{
  const name=hero.dataset.heroPhoto; if(!canDisplay(hero,name)) return;
  const img=new Image(); img.onload=()=>hero.style.setProperty('--hero-image',`url("images/${name}")`); img.src='images/'+name;
});
