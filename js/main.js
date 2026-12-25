const root=document.documentElement,btn=document.getElementById('theme');
const set=t=>{root.dataset.theme=t;btn.textContent=t==='dark'?'☀':'☾';localStorage.theme=t};
set(localStorage.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
btn.onclick=()=>set(root.dataset.theme==='dark'?'light':'dark');
const lines=["Computer vision + physics-informed learning","Urban thermal exposure from a single photo","Multimodal ML for climate & environment","Edge-to-cloud IoT sensing at NSF NCAR"],el=document.querySelector('.typed');
let i=0,c=0,del=false;
(function t(){const s=lines[i];el.textContent=s.slice(0,c);
if(!del&&c===s.length){del=true;return setTimeout(t,1600)}
if(del&&c===0){del=false;i=(i+1)%lines.length}
c+=del?-1:1;setTimeout(t,del?22:45)})();
const me=document.getElementById('me');
me.onmouseenter=()=>me.src=me.dataset.gif;me.onmouseleave=()=>me.src=me.dataset.still;
