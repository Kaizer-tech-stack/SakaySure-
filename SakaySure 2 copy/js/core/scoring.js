export function rankOptions(options,priority){
  const feasible=options.filter(o=>o.feasible);
  const values=['fare','duration','transfers','walk','wait'];
  const max=Object.fromEntries(values.map(k=>[k,Math.max(1,...feasible.map(o=>o[k]))]));
  const score=o=>priority==='cost'?o.fare:priority==='time'?o.duration:priority==='comfort'?o.transfers*100000+o.walk*10+o.wait:.35*o.fare/max.fare+.35*o.duration/max.duration+.20*o.transfers/max.transfers+.10*o.walk/max.walk;
  return [...options].sort((a,b)=>Number(b.feasible)-Number(a.feasible)||score(a)-score(b)||a.fare-b.fare||a.duration-b.duration);
}
