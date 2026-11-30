import {findPaths} from './graph.js';import {predict} from './prediction.js';import {rankOptions} from './scoring.js';import {minutes,serviceOpen} from './validation.js';
export function optimize({edges,history=[],direction,date,departure,arrival,budget,priority='balanced',blocked=[],origin=null}){
  const start=origin||(direction==='return'?'Campus':'Home area'),end=direction==='return'?'Home area':'Campus';
  const depart=minutes(departure);let deadline=minutes(arrival);if(deadline<depart)deadline+=1440;
  const {paths,truncated}=findPaths(edges.filter(e=>e.direction===direction),start,end);
  const options=paths.map(path=>{let elapsed=0,fare=0,wait=0,walk=0;const warnings=[],reasons=[];const legs=path.map(e=>{
    const startMinute=depart+elapsed;const localDate=new Date(date+'T12:00:00');localDate.setDate(localDate.getDate()+Math.floor(startMinute/1440));const dt=`${localDate.getFullYear()}-${String(localDate.getMonth()+1).padStart(2,'0')}-${String(localDate.getDate()).padStart(2,'0')}`;
    const p=predict(e,history,dt,startMinute%1440);const duration=p.wait+p.ride;
    if(e.status==='unavailable'||blocked.includes(e.id))reasons.push(`${e.mode} unavailable`);
    if(!serviceOpen(e,startMinute+p.wait))reasons.push(`${e.mode} outside saved boarding hours`);
    if(e.status==='unknown')warnings.push(`${e.mode}: availability unverified`);
    if(!e.open)warnings.push(`${e.mode}: service hours unknown`);
    elapsed+=duration;fare+=e.fare;wait+=p.wait;if(e.mode==='Walking')walk+=p.ride;
    return {...e,...p,duration};});
    fare=Math.round(fare*100)/100;const transfers=Math.max(0,path.filter(e=>e.mode!=='Walking').length-1);
    if(fare>budget)reasons.push('Over budget');if(depart+elapsed>deadline)reasons.push('Exceeds arrival limit');
    const privateCount=path.filter(e=>e.mode==='Private car').length;const name=privateCount===0?'Public / regular commute':privateCount===path.filter(e=>e.mode!=='Walking').length?'Private transportation':'Mixed transportation';
    return {name,legs,fare,duration:elapsed,transfers,wait,walk,arrival:depart+elapsed,warnings:[...new Set(warnings)],reasons:[...new Set(reasons)],feasible:reasons.length===0};});
  return {options:rankOptions(options,priority),truncated};
}
