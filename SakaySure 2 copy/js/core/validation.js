export const minutes=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
export function serviceOpen(e,t){if(!e.open||!e.close)return true;const a=minutes(e.open),b=minutes(e.close),m=((t%1440)+1440)%1440;return a<=b?m>=a&&m<=b:m>=a||m<=b}
export function validEdge(e){return !!(e.from.trim()&&e.to.trim()&&e.from!==e.to&&Number.isFinite(e.fare)&&e.fare>=0&&Number.isInteger(e.wait)&&e.wait>=0&&Number.isInteger(e.ride)&&e.ride>0&&Boolean(e.open)===Boolean(e.close))}
