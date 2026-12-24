const get = selector => document.querySelector(selector);
const notice = get('#notice');
const details = ['Priyanshu Agarwal', 'Founder & CEO, Dhira International Pvt. Ltd.', 'priyanshu@dhiraint.com', 'dhira.international@gmail.com'].join('\n');
let timer;
function message(text) {
  (get('dialog[open]') || document.body).append(notice);
  notice.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => notice.textContent = '', 2450);
}
async function copyText(value, success) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const temp = document.createElement('textarea');
    (get('dialog[open]') || document.body).append(temp);
    temp.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0';
    temp.value = value;
    temp.select();
    const ok = document.execCommand('copy');
    temp.remove();
    if (!ok) {window.prompt('Copy these details', value);return;}
  }
  message(success);
}
document.querySelectorAll('.copy').forEach(button => {
  button.onclick = () => copyText(button.parentElement.querySelector('a').textContent, 'Email address copied');
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  };
});
get('#open-share').onclick = () => get('#share-dialog').showModal();
get('#copy-details').onclick = () => copyText(details, 'Contact details copied');
if (navigator.share) {
  get('#native').hidden = false;
  get('#native').onclick = async () => {
    try {await navigator.share({title:'Priyanshu Agarwal | Dhira International', text:details});}
    catch (error) {if(error.name !== 'AbortError') message('Use Copy Contact Details to share.');}
  };
}
const nav = [...document.querySelectorAll('nav a')];
function updateNav() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const active = (atEnd && (window.scrollY > 0 || location.hash === "#contact")) || get("#contact").getBoundingClientRect().top <= window.innerHeight * .45 ? 1 : 0;
  nav.forEach((item,index) => {
    if(index === active) item.setAttribute('aria-current','location');
    else item.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
window.addEventListener('hashchange',updateNav);
updateNav();
