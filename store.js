import {seed} from './data.js';
const key='radac360-v5';
export const initial=()=>({products:structuredClone(seed),users:[],orders:[],reviews:[],visits:[],carts:{},favorites:{},audit:[],session:null});
export let db;try{db=JSON.parse(localStorage.getItem(key))||initial()}catch{db=initial()}
export function save(){localStorage.setItem(key,JSON.stringify(db))}
export const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export function audit(action){db.audit.unshift({action,user:db.session?.email||'Invitado',date:new Date().toISOString()});save()}
export async function hash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')}
