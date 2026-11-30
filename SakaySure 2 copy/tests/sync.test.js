import test from 'node:test';import assert from 'node:assert/strict';import {syncSnapshot} from '../js/services/sync.js';
const cloud={payload:{allowance:500},revision:2};const local={payload:{allowance:600},revision:1,dirty:true};
const transport={fetchCloud:async()=>cloud,pushCloud:async(id,payload,rev)=>({payload,revision:rev+1})};const base={id:'example',token:'test',local,transport};
test('divergent revisions retain both copies until user decides',async()=>{assert.equal(await syncSnapshot({...base,choose:()=>null}),null)});
test('explicit cloud choice retains remote snapshot',async()=>{assert.deepEqual((await syncSnapshot({...base,choose:()=> 'cloud'})).payload,cloud.payload)});
test('explicit local choice updates against current revision',async()=>{assert.equal((await syncSnapshot({...base,choose:()=> 'local'})).revision,3)});
test('concurrent cloud modification raises error rather than blind overwrite',async()=>{await assert.rejects(syncSnapshot({...base,choose:()=> 'local',transport:{...transport,pushCloud:async()=>null}}),/changed/)});
