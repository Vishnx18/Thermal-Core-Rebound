import {study,kernel,trace} from '../src/heat.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const s=JSON.parse(readFileSync('examples/startup.json')),r=study(s);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('peak regression',()=>{near(r.exact.value,7.755283385870606);near(r.exact.time,6.747085155999395)});
test('false pass',()=>assert.ok(!r.pass&&r.shortcut.value<s.limit&&r.exact.sampled<s.limit));
test('valid witness',()=>{
 const a=r.exact.order;
 assert.equal(new Set(a).size,8);
 assert.ok(s.before.every(([i,j])=>a.indexOf(i)<a.indexOf(j)));
 const pts=trace(s,a), z=kernel(s.G).flow(pts.at(-61),r.exact.t);
 near(z.s,z.c);near(z.c,r.exact.value);
});
test('cooling semigroup and energy loss',()=>{
 const {flow}=kernel(s.G),z={s:18,c:3},u=flow(flow(z,1),2),v=flow(z,3);
 near(u.c,v.c);near(u.s,v.s);assert.ok(u.s+3*u.c<27);
});
test('pure cooling',()=>near(kernel(.1).peak({s:0,c:1},100).t,0));
test('zero batch',()=>near(study({...s,heat:[0],before:[]}).exact.value,0));
test('single pulse',()=>{const x=study({...s,heat:[5],before:[]});near(x.exact.sampled,0);assert.ok(x.exact.t>0)});
test('linearity',()=>near(study({...s,heat:s.heat.map(q=>2*q)}).exact.value,2*r.exact.value));
test('early peak with trailing zero',()=>assert.deepEqual(study({...s,heat:[10,0],gap:30,before:[[0,1]]}).exact.path,[0]));
for(const [k,x] of Object.entries({gap:0,G:NaN,limit:-1,heat:[Infinity],before:[[1,2],[2,1]]}))
 test('reject '+k,()=>assert.throws(()=>study({...s,[k]:x}),RangeError));
for(const patch of [{heat:[]},{heat:Array(9).fill(1)},{before:[[0,8]]},{before:[[1,1]]}]){
 test('invalid '+JSON.stringify(patch),()=>assert.throws(()=>study({...s,...patch}),RangeError));
}
test('CLI round trip and error',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 for(const k of ['G','gap','limit'])fields[k].value=s[k];
 fields.mode.value='exact';
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.message.textContent,/False pass/);
 fields.mode.value='shortcut';fields.mode.oninput();assert.match(fields.peak.textContent,/7.345/);
 fields.gap.value=1.4;fields.gap.oninput();fields.save.onclick();
 assert.equal(JSON.parse(await blob.text()).pass,true);
 fields.G.value=0;fields.G.oninput();assert.ok(fields.save.disabled);
});
