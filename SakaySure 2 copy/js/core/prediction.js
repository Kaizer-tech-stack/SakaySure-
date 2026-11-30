const minute=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
export function predict(edge,records,date,minuteOfDay,k=5){
  const rows=records.filter(r=>r.edgeId===edge.id&&Number.isFinite(r.wait)&&Number.isFinite(r.ride)&&r.wait>=0&&r.ride>0);
  if(rows.length<3)return {wait:edge.wait,ride:edge.ride,source:'Saved estimate',samples:rows.length};
  const day=new Date(date+'T12:00:00').getDay();
  const nearest=rows.map(r=>{const raw=Math.abs(minute(r.time)-minuteOfDay);const d=Math.min(raw,1440-raw)+(new Date(r.date+'T12:00:00').getDay()===day?0:90);return {...r,d}}).sort((a,b)=>a.d-b.d).slice(0,k);
  const weight=nearest.reduce((s,r)=>s+1/(r.d+15),0);
  const mean=key=>Math.round(nearest.reduce((s,r)=>s+r[key]/(r.d+15),0)/weight);
  return {wait:mean('wait'),ride:Math.max(1,mean('ride')),source:'KNN estimate',samples:nearest.length};
}
