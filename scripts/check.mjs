import fs from 'node:fs';
const files=['index.html','admin.html'];
let failed=false;
for(const path of files){
  const s=fs.readFileSync(path,'utf8');
  const ids=[...s.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  const dup=[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))];
  const refs=[...s.matchAll(/\$\('([^']+)'\)/g)].map(x=>x[1]);
  const allowedMissing=new Set(path==='index.html'?['novaSizeCalculatorDummy','heroTitle','heroSubtitle','heroPhoto']:[]);
  const missing=[...new Set(refs.filter(x=>!ids.includes(x)&&!allowedMissing.has(x)))];
  const scripts=[...s.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(Boolean);
  const syntax=[];
  for(let i=0;i<scripts.length;i++){
    const code=scripts[i].replace(/^\s*import[\s\S]*?;\s*/,'');
    try{new Function(code);syntax.push(true)}catch(e){syntax.push(false);console.error(path,'script',i,e.message);failed=true}
  }
  if(dup.length){console.error(path,'duplicate ids',dup);failed=true}
  if(missing.length){console.error(path,'missing $ refs',missing);failed=true}
  console.log(path,{ids:ids.length,scripts:scripts.length,duplicateIds:dup.length,missingRefs:missing.length,syntaxOk:syntax.every(Boolean)});
}
if(failed)process.exit(1);
