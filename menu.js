/* menu ringkas untuk HP */
{const bar=$('#bar'),fen=$('nav.box:not(#list)'),tb=[...bar.children].find(e=>e.textContent==='Fenomena');
const opsi=document.createElement('nav'),to=document.createElement('button');
opsi.className='box';opsi.id='opsi';opsi.hidden=true;to.textContent='Opsi';
opsi.append(...[...bar.querySelectorAll('button')].filter(e=>e!==tb&&e.id!=='play'&&!e.dataset.s));
document.body.append(opsi);bar.append(to,tb);
const css=document.createElement('style');
css.textContent='#bar{flex-wrap:wrap}#bar button{flex:1 1 0;min-width:max-content;max-width:110px;padding:0 6px}#info{bottom:var(--b)}nav.box:not(#list){left:8px!important;right:8px!important;bottom:var(--b)!important;max-width:430px;margin-left:auto;z-index:3;padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:6px}';
document.head.append(css);
const ukur=()=>document.documentElement.style.setProperty('--b',bar.offsetHeight+8+'px');
new ResizeObserver(ukur).observe(bar);ukur();
const tutup=n=>{if(n!==fen){fen.hidden=true;fen.style.display='none'}if(n!==opsi)opsi.hidden=true};
to.onclick=()=>{tutup(opsi);opsi.hidden=!opsi.hidden};
tb.addEventListener('click',()=>tutup(fen));
cv.addEventListener('pointerdown',()=>tutup());$('#menu').addEventListener('click',()=>tutup())}
