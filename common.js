const DOG='<svg class="dg" viewBox="0 0 100 100"><path class="ear" d="M24 46 L22 8 L48 29 Z" fill="#161412"/><path class="ear r" d="M76 46 L78 8 L52 29 Z" fill="#161412"/><rect x="24" y="26" width="52" height="56" rx="22" fill="#fffaf0" stroke="#161412" stroke-width="5"/><ellipse cx="50" cy="63" rx="7" ry="5" fill="#161412"/><circle class="eye" cx="40" cy="50" r="4.5" fill="#161412"/><circle class="eye" cx="60" cy="50" r="4.5" fill="#161412"/><path d="M50 68 v6" stroke="#161412" stroke-width="4" stroke-linecap="round"/></svg>';
const VU='<span class="vu"><b></b><b></b><b></b><b></b><b></b></span>';
document.querySelectorAll('[data-dog]').forEach(e=>e.innerHTML=DOG);
document.querySelectorAll('[data-vu]').forEach(e=>e.innerHTML=VU);
const Q=new URLSearchParams(location.search),ED=Q.get('edit')==='1';
const IX=Math.max(0,(parseInt(Q.get('a'))||1)-1)%S.length;
const num=s=>'',nm=s=>s.artistRomaji||s.artist,sub=s=>(s.artistRomaji?s.artist+' ':'')+'「'+s.song+'」';
const again=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
// 吹き出しに、英語を1文字ずつ打ち、打ち終わったら日本語を出す
function say(el,en,jp){clearInterval(el._t);el.innerHTML='<span class="cur"></span><small></small>';const s=el.firstChild,j=el.lastChild;j.textContent=jp||'';let k=0;again(el,'pop');el._t=setInterval(()=>{s.textContent=en.slice(0,++k);if(k>=en.length){clearInterval(el._t);j.style.opacity=1}},26)}
function shrink(el,max){el.style.fontSize='';for(let k=0;k<40&&el.scrollWidth>el.clientWidth;k++)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*0.95)+'px'}
