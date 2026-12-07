// Create by LamberthRumpaidus — Netlify HTTP transport only; validation and email composition in Rust.
import { initSync, prepare_contact, delivery_confirmed } from '../rust-contact/contact.mjs';
import binary from '../rust-contact/binary.mjs';
initSync({module:Buffer.from(binary,'base64')});
export const config={rateLimit:{action:'rate_limit',aggregateBy:['ip','domain'],windowSize:60,windowLimit:3}};
const json=(status,data)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
export default async function handler(request){
 if(request.method!=='POST')return json(405,{ok:false,code:'method'});
 if(request.headers.get('origin')!==new URL(request.url).origin)return json(403,{ok:false,code:'origin'});
 if(!request.headers.get('content-type')?.includes('application/json'))return json(415,{ok:false,code:'input'});
 let raw;try{raw=await request.text()}catch{return json(400,{ok:false,code:'input'})}
 if(raw.length>16000)return json(413,{ok:false,code:'input'});
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM||'Portfolio <portfolio@auth.lamberthrumpaidus.tech>',to=process.env.CONTACT_TO||'';
 const prepared=JSON.parse(prepare_contact(raw,from,to));
 if(prepared.status!==200)return json(prepared.status,prepared.body);
 if(!key)return json(503,{ok:false,code:'unavailable'});
 try{
 const response=await fetch('https://api.resend.com/emails/batch',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':prepared.id},body:JSON.stringify(prepared.emails),signal:AbortSignal.timeout(12000)});
 if(!response.ok)return json(response.status===429?429:502,{ok:false,code:'delivery'});
 if(!delivery_confirmed(await response.text()))return json(502,{ok:false,code:'delivery'});
 return json(200,{ok:true});
 }catch{return json(502,{ok:false,code:'delivery'})}
}
