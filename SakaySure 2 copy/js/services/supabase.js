import {SUPABASE_URL,SUPABASE_PUBLIC_KEY} from './config.js';
export const configured=!!(SUPABASE_URL&&SUPABASE_PUBLIC_KEY);const base=SUPABASE_URL.replace(/\/$/,'');
export async function request(path,{method='GET',body,token,headers={}}={}){if(!configured)throw Error('Cloud authentication is not configured.');const response=await fetch(base+path,{method,signal:AbortSignal.timeout(15000),headers:{apikey:SUPABASE_PUBLIC_KEY,...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify(body)}:{})});const raw=await response.text();let data;try{data=JSON.parse(raw)}catch{data=raw}if(!response.ok){const err=Error(data?.msg||data?.message||data?.error_description||`Request failed (${response.status})`);err.status=response.status;throw err}return data}
const redirect=()=>location.origin+location.pathname;
export const login=(email,password)=>request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
export const register=(email,password)=>request('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect()),{method:'POST',body:{email,password}});
export const recover=email=>request('/auth/v1/recover?redirect_to='+encodeURIComponent(redirect()),{method:'POST',body:{email}});
export const resetPassword=(password,token)=>request('/auth/v1/user',{method:'PUT',token,body:{password}});
export const refresh=refresh_token=>request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token}});
export const user=token=>request('/auth/v1/user',{token});
export const logout=token=>request('/auth/v1/logout',{method:'POST',token});
export async function fetchCloud(id,token){const rows=await request('/rest/v1/commute_state?select=payload,revision&user_id=eq.'+encodeURIComponent(id),{token});return rows[0]||null}
export async function pushCloud(id,payload,revision,token){if(revision===null){try{const rows=await request('/rest/v1/commute_state',{method:'POST',token,headers:{Prefer:'return=representation'},body:{user_id:id,payload,revision:1}});return rows[0]}catch(err){if(err.status===409)return null;throw err}}const rows=await request('/rest/v1/commute_state?user_id=eq.'+encodeURIComponent(id)+'&revision=eq.'+revision,{method:'PATCH',token,headers:{Prefer:'return=representation'},body:{payload,revision:revision+1}});return rows[0]||null}
