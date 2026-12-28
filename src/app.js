import {study,trace} from './heat.js';
const el=id=>document.getElementById(id);
let result;
function update(){
  try{
    const cfg={...defaults};
    for(const [id,unit] of [['gap','s'],['G','W/K'],['limit','K']]){
      cfg[id]=Number(el(id).value);
      el(id+'Out').textContent=cfg[id]+' '+unit;
    }
    result=study(cfg);
    const {exact,shortcut,pass}=result, z=result[el('mode').value];
    const pts=trace(cfg,z.order), top=Math.ceil(Math.max(cfg.limit,...pts.map(p=>p.s)));
    const x=t=>45+530*t/pts.at(-1).t, y=v=>242-220*v/top;
    const line=(key,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="3" points="'+pts.map(p=>x(p.t)+','+y(p[key])).join(' ')+'"/>';
    let grid='';
    for(let j=0;j<=4;j++){
      const t=pts.at(-1).t*j/4, v=top*j/4;
      grid+='<path d="M45 '+y(v)+'h530" stroke="#355267"/><text x="1" y="'+(y(v)+5)+'">'+v.toFixed(1)+'</text><text x="'+x(t)+'" text-anchor="middle" y="267">'+t.toFixed(1)+'s</text>';
    }
    el('plot').innerHTML='<svg viewBox="0 0 610 280" fill="#cde2ed" aria-label="Temperature rise in kelvin against seconds">'+grid+
      '<path d="M45 '+y(cfg.limit)+'h530" stroke="#bbccda" stroke-dasharray="6 6"/>'+line('s','#ffab68')+line('c','#62efcc')+
      '<circle cx="'+x(z.time)+'" cy="'+y(z.value)+'" r="6" fill="white"/></svg>';
    el('peak').textContent=z.value.toFixed(3)+' K at '+z.time.toFixed(3)+' s';
    el('lag').textContent='Peak '+z.t.toFixed(3)+' s after pulse '+z.path.at(-1)+'.';
    el('message').className=pass?'':'warn';
    el('message').textContent=pass?'All orders meet the model limit.':shortcut.value<=cfg.limit?'False pass with core-only pruning. The full search exceeds the limit.':'The full search and core-only shortcut both exceed the limit.';
    el('path').innerHTML=z.order.map(i=>'<span>'+i+'</span>').join('');
    el('chart').innerHTML=[['Two-state',exact.value],['Core-only pruning',shortcut.value],['At impacts only',exact.sampled]].map(([key,v])=>
      key+'<strong>'+v.toFixed(3)+' K</strong><i style="--limit:'+100*cfg.limit/Math.max(cfg.limit,exact.value)+'%"><div style="width:'+100*v/Math.max(cfg.limit,exact.value)+'%"></div></i>').join('');
    el('pulses').innerHTML='<tr>'+cfg.heat.map((q,i)=>'<th>ID '+i+'</th>').join('')+'</tr><tr>'+cfg.heat.map(q=>'<td>'+q.toFixed(3)+'</td>').join('')+'</tr>';
    el('save').disabled=false;
  }catch(e){el('save').disabled=true;el('message').textContent=e.message;}
}
for(const id of ['G','gap','limit','mode'])el(id).oninput=update;
el('save').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));
  a.download='core.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
update();
