// Temperatures are excess over ambient. Cs=1, Cc=3 J/K and H=0.4 W/K.
export function kernel(G){
  const f=G/3, a=G+0.4;
  const delta=Math.hypot(a-f,2*Math.sqrt(G*f));
  const fast=(a+f+delta)/2, slow=0.4*f/fast;
  function modes({s,c}){
    const A=(f*(s-c)+fast*c)/delta;
    return [A,c-A];
  }
  function flow(state,t){
    if(t===0)return state;
    const [A,B]=modes(state);
    const x=A*Math.exp(-slow*t), y=B*Math.exp(-fast*t);
    return {s:(1-slow/f)*x+(1-fast/f)*y,c:x+y};
  }
  function peak(state,end){
    const [A]=modes(state);
    const t=state.s<=state.c?0:Math.min(end,Math.log1p(f*(state.s-state.c)/(slow*A))/delta);
    return {t,value:flow(state,t).c};
  }
  return {flow,peak};
}

function validate({heat,before,gap,G,limit}){
  const valid=(x,l,h)=>Number.isFinite(x)&&x>=l&&x<=h;
  if(!Array.isArray(heat)||!valid(heat.length,1,8)||![...heat].every(x=>valid(x,0,100))||
     !valid(gap,.05,30)||!valid(G,.05,5)||!valid(limit,0,500)||!Array.isArray(before))
    throw new RangeError('Check heat, gap, G, limit and before');
  const need=heat.map(()=>0);
  for(const pair of before){
    if(!Array.isArray(pair)||pair.length!==2||![...pair].every(i=>Number.isInteger(i)&&valid(i,0,heat.length-1)))
      throw new RangeError('Bad precedence pair');
    need[pair[1]]|=1<<pair[0];
  }
  return need;
}

export function study(settings){
  const need=validate(settings), {heat,gap,G,limit}=settings;
  const {flow,peak}=kernel(G), end=(1<<heat.length)-1;
  function solve(scalar){
    const lists=Array.from({length:end+1},()=>[]);
    lists[0].push({s:0,c:0,path:[]});
    let best={value:-1}, sampled=0, visited=0, width=0;
    for(let m=0;m<=end;m++){
      const list=lists[m];
      if(!list.length)continue;
      visited+=list.length;
      list.sort((a,b)=>b.s-a.s||b.c-a.c);
      let high=-1;
      const front=list.filter(z=>{
        if(z.c<=high)return false;
        high=z.c;
        return true;
      });
      if(scalar)front.splice(0,front.length-1);
      width=Math.max(width,front.length);
      for(const z of front){
        const p=peak(z,m===end?Infinity:gap);
        sampled=Math.max(sampled,z.c);
        if(m&&p.value>best.value)best={...p,path:z.path,time:(z.path.length-1)*gap+p.t};
        const next=flow(z,gap);
        for(let i=0;i<heat.length;i++){
          if((m&(1<<i))||(need[i]&~m))continue;
          lists[m|(1<<i)].push({s:next.s+heat[i],c:next.c,path:[...z.path,i]});
        }
      }
    }
    if(!lists[end].length)throw new RangeError('Cyclic precedence');
    const order=best.path.slice();
    while(order.length<heat.length){
      const m=order.reduce((bits,i)=>bits|(1<<i),0);
      order.push(need.findIndex((bits,i)=>!(m&(1<<i))&&!(bits&~m)));
    }
    return {...best,order,sampled,visited,width};
  }
  const exact=solve(false), shortcut=solve(true);
  return {settings,exact,shortcut,pass:exact.value<=limit};
}

export function trace({heat,G,gap},order){
  const {flow,peak}=kernel(G), points=[];
  let z={s:0,c:0};
  order.forEach((i,k)=>{
    points.push({...z,t:k*gap});
    z={s:z.s+heat[i],c:z.c};
    const duration=k===order.length-1?peak(z,Infinity).t+4:gap;
    for(let j=0;j<=60;j++){
      const dt=j*duration/60;
      points.push({...flow(z,dt),t:k*gap+dt});
    }
    z=flow(z,gap);
  });
  return points;
}
