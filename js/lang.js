
const switcher=document.getElementById('langSwitcher');
const elements=document.querySelectorAll('[data-es]');
function setLang(lang){
elements.forEach(el=>{el.textContent=el.getAttribute('data-'+lang);});
localStorage.setItem('lang',lang);
}
const saved=localStorage.getItem('lang')||'es';
switcher.value=saved;
setLang(saved);
switcher.addEventListener('change',(e)=>setLang(e.target.value));

const welcome=document.getElementById('welcomeMessage');
if(welcome){
const hour=new Date().getHours();
let es='',en='';
if(hour<12){es='Buenos días';en='Good morning';}
else if(hour<18){es='Buenas tardes';en='Good afternoon';}
else{es='Buenas noches';en='Good evening';}
function updateGreeting(lang){welcome.textContent=lang==='es'?es:en;}
updateGreeting(saved);
switcher.addEventListener('change',(e)=>updateGreeting(e.target.value));
}
