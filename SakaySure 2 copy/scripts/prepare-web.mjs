import {cp,mkdir,rm} from 'node:fs/promises';
await rm('www',{recursive:true,force:true});await mkdir('www');for(const item of ['index.html','manifest.json','service-worker.js','css','js','data','assets'])await cp(item,'www/'+item,{recursive:true});console.log('Web assets copied to www/');
