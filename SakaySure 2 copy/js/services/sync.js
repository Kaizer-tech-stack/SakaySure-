import {fetchCloud,pushCloud} from './supabase.js';
// Snapshot sync with optimistic revision checking. Never silently replace divergent data.
export async function syncSnapshot({id,token,local,choose,transport={fetchCloud,pushCloud}}){
 const remote=await transport.fetchCloud(id,token);const rev=remote?.revision??null;
 if(remote&&local.revision!==rev&&local.dirty){const decision=await choose();if(decision==='cloud')return {payload:remote.payload,revision:rev,dirty:false,source:'cloud'};if(decision!=='local')return null;}
 else if(remote&&!local.dirty)return {payload:remote.payload,revision:rev,dirty:false,source:'cloud'};
 const saved=await transport.pushCloud(id,local.payload,rev,token);if(!saved)throw Error('Cloud record changed during sync. Retry to review the conflict.');return {payload:saved.payload,revision:saved.revision,dirty:false,source:'push'};
}
