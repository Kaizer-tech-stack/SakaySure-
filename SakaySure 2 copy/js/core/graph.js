export function findPaths(edges,start,end,maxLegs=7,maxPaths=500){
  const paths=[];let truncated=false;
  const graph=new Map();for(const e of edges){if(!graph.has(e.from))graph.set(e.from,[]);graph.get(e.from).push(e)}
  function visit(node,legs,seen){if(paths.length>=maxPaths){truncated=true;return}if(node===end){paths.push(legs);return}if(legs.length>=maxLegs)return;for(const e of graph.get(node)||[]){if(!seen.has(e.to)){visit(e.to,[...legs,e],new Set([...seen,e.to]))}}}
  visit(start,[],new Set([start]));return {paths,truncated};
}
