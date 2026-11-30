import * as api from '../services/supabase.js';
let session=null;const key='sakaysure-session';
export function getSession(){return session}
export function setSession(value,remember=false){session=value?{...value,expires_at:value.expires_at||Math.floor(Date.now()/1000)+(value.expires_in||3600),remember}:null;try{localStorage.removeItem(key);sessionStorage.removeItem(key);if(session)(remember?localStorage:sessionStorage).setItem(key,JSON.stringify(session))}catch{}return session}
export async function restore(){try{session=JSON.parse(localStorage.getItem(key)||sessionStorage.getItem(key)||'null')}catch{session=null}if(!session?.user?.id)return null;if(!navigator.onLine)return session.remember?session:null;try{await token();return session}catch(e){if(e.status===400||e.status===401){setSession(null);return null}return session.remember?session:null}}
let refreshing=null;
export async function token(){if(!session)throw Error('Sign in first.');if(session.expires_at>Math.floor(Date.now()/1000)+60)return session.access_token;if(!refreshing)refreshing=api.refresh(session.refresh_token).then(s=>setSession(s,session.remember)).finally(()=>refreshing=null);return (await refreshing).access_token}
export async function signOut(){const old=session;setSession(null);if(old&&navigator.onLine)try{await api.logout(old.access_token)}catch{} }
