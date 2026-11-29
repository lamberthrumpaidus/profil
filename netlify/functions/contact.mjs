// Create by LamberthRumpaidus
import { createHash } from 'node:crypto';

export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip','domain'], windowSize: 60, windowLimit: 3 }
};

const topics = {
  'Kolaborasi proyek': ['Kolaborasi proyek','Project collaboration','Terima kasih atas ketertarikan Anda untuk berkolaborasi. Saya akan meninjau kebutuhan proyek yang Anda sampaikan.','Thank you for your interest in collaborating. I will review your project requirements.'],
  'Diskusi teknologi': ['Diskusi teknologi','Technology discussion','Terima kasih telah mengajak saya berdiskusi mengenai teknologi. Saya akan membaca pesan Anda dan menanggapi jika memungkinkan.','Thank you for reaching out to discuss technology. I will review your message and respond when possible.'],
  'Pertanyaan lain': ['Pertanyaan lainnya','Other inquiries','Terima kasih telah menghubungi saya. Pesan Anda telah diterima dan akan ditinjau.','Thank you for getting in touch. Your message has been received and will be reviewed.'],
  'Penawaran kerja': ['Penawaran kerja','Work opportunity','Terima kasih atas penawaran dan kesempatan yang Anda sampaikan. Saya akan meninjau informasi tersebut.','Thank you for sharing this opportunity. I will review the information you provided.'],
  'Masukan': ['Masukan dan saran','Feedback','Terima kasih atas masukan Anda. Saya menghargai perhatian Anda terhadap karya dan pengembangan portofolio ini.','Thank you for your feedback. I appreciate your interest in my work and portfolio.']
};
const json=(status,data)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
const clean=v=>typeof v==='string'?v.trim():'';
const validEmail=v=>v.length<=140&&/^[^\s@<>,;\\]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(v)&&!/[^\x21-\x7e]/.test(v);
const escape=v=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function confirmation(topic,en){
  const title=en?'Thank you for reaching out':'Terima kasih telah menghubungi saya';
  const body=topic[en?3:2];
  const note=en?'This is an automatic acknowledgement, not an acceptance of a project or offer.':'Email ini merupakan konfirmasi otomatis, bukan persetujuan proyek atau penawaran.';
  return {subject:(en?'Message received: ':'Pesan diterima: ')+topic[en?1:0],
    text:title+'\n\n'+body+'\n\n'+note+'\n\nLamberth Rumpaidus\nhttps://lamberthrumpaidus.tech/',
    html:'<!doctype html><html><body style="margin:0;background:#edf3f4;color:#172d36;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" style="max-width:560px;background:#fff;border:1px solid #d6e6e6;border-radius:16px" cellspacing="0" cellpadding="0"><tr><td style="padding:25px 28px;background:#122c34;color:#fff;border-radius:16px 16px 0 0"><img src="https://lamberthrumpaidus.tech/assets/images/logo-lr-web.png" width="60" alt="LR" style="display:block;margin-bottom:12px"><strong style="font-size:19px">Lamberth Rumpaidus</strong><div style="color:#a2e9d8;font-size:12px;margin-top:6px">PORTFOLIO / CONTACT</div></td></tr><tr><td style="padding:28px"><div style="font-size:12px;color:#14776c;font-weight:bold">'+escape(topic[en?1:0])+'</div><h1 style="font-size:24px;line-height:1.3;margin:12px 0">'+escape(title)+'</h1><p style="font-size:15px;line-height:1.7">'+escape(body)+'</p><p style="background:#edf8f4;padding:14px;font-size:13px;line-height:1.6">'+escape(note)+'</p><p style="font-size:14px;line-height:1.6">'+(en?'Best regards,':'Salam hormat,')+'<br><strong>Lamberth Rumpaidus</strong></p><a style="color:#14776c" href="https://lamberthrumpaidus.tech/">lamberthrumpaidus.tech</a></td></tr></table></td></tr></table></body></html>'};
}
function ownerNotification(name,email,topic,message){
  const title='Pesan baru dari portofolio';
  const reply='mailto:'+encodeURIComponent(email).replace(/%40/gi,'@')+'?subject='+encodeURIComponent('Re: '+topic[0]+' — Portofolio');
  const body=escape(message).replace(/\r\n|\r|\n/g,'<br>');
  return {
    subject:'[Portofolio] Pesan baru — '+topic[0],
    text:title+'\n\nNama pengirim: '+name+'\nEmail pengirim: '+email+'\nJenis keperluan: '+topic[0]+'\n\nIsi pesan lengkap:\n'+message+'\n\nUntuk membalas, gunakan tombol Balas pada email ini atau kirim ke '+email+'.',
    html:`<!doctype html><html lang="id"><body style="margin:0;background:#edf3f4;color:#172d36;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#fff;border:1px solid #d6e6e6;border-radius:16px"><tr><td style="padding:25px 28px;background:#122c34;color:#fff;border-radius:16px 16px 0 0"><img src="https://lamberthrumpaidus.tech/assets/images/logo-lr-web.png" width="60" alt="LR" style="display:block;margin-bottom:12px"><strong style="font-size:19px">Lamberth Rumpaidus</strong><div style="color:#a2e9d8;font-size:12px;margin-top:6px">PORTFOLIO / NOTIFIKASI ADMIN</div></td></tr><tr><td style="padding:28px"><div style="font-size:12px;color:#14776c;font-weight:bold">${escape(topic[0])}</div><h1 style="font-size:24px;line-height:1.3;margin:12px 0">${title}</h1><p style="font-size:14px;line-height:1.6">Seseorang telah mengirimkan pesan melalui formulir kontak website Anda.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#edf8f4;font-size:14px;line-height:1.5"><tr><td style="padding:14px;overflow-wrap:anywhere;word-break:break-word"><strong>Nama pengirim</strong><br>${escape(name)}<br><br><strong>Email pengirim</strong><br>${escape(email)}<br><br><strong>Jenis keperluan</strong><br>${escape(topic[0])}</td></tr></table><h2 style="font-size:17px;margin:24px 0 10px">Isi pesan lengkap</h2><div style="border:1px solid #d6e6e6;padding:16px;font-size:15px;line-height:1.7;white-space:normal;overflow-wrap:anywhere;word-break:break-word">${body}</div><p style="margin:24px 0 12px"><a href="${escape(reply)}" style="display:inline-block;background:#14776c;color:#fff;text-decoration:none;padding:13px 20px;border-radius:8px;font-weight:bold">Balas Pesan</a></p><p style="font-size:12px;line-height:1.6;color:#52666d">Anda juga dapat menggunakan tombol Balas di aplikasi email. Waktu pengiriman tercantum pada informasi tanggal email ini.</p><a style="color:#14776c;font-size:13px" href="https://lamberthrumpaidus.tech/">lamberthrumpaidus.tech</a></td></tr></table></td></tr></table></body></html>`
  };
}
export default async function handler(request){
  if(request.method!=='POST')return json(405,{ok:false,code:'method'});
  const origin=request.headers.get('origin');
  if(!origin||origin!==new URL(request.url).origin)return json(403,{ok:false,code:'origin'});
  if(!request.headers.get('content-type')?.includes('application/json'))return json(415,{ok:false,code:'input'});
  let data;
  try{const raw=await request.text();if(raw.length>16000)return json(413,{ok:false,code:'input'});data=JSON.parse(raw);}catch{return json(400,{ok:false,code:'input'});}
  if(!data||typeof data!=='object'||Array.isArray(data))return json(400,{ok:false,code:'input'});
  const name=clean(data.name),email=clean(data.email).toLowerCase(),message=clean(data.message),subject=clean(data.subject);
  if(clean(data.website))return json(400,{ok:false,code:'input'});
  if(name.length<2||name.length>90||!validEmail(email)||message.length<10||message.length>3000||!Object.hasOwn(topics,subject)||!/^[a-zA-Z0-9-]{16,64}$/.test(clean(data.requestId)))return json(400,{ok:false,code:'input'});
  const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM||'Portfolio <portfolio@auth.lamberthrumpaidus.tech>',to=process.env.CONTACT_TO;
  if(!key||!to||!validEmail(to))return json(503,{ok:false,code:'unavailable'});
  const en=data.language==='en',topic=topics[subject];
  const owner={from,to:[to],reply_to:email,...ownerNotification(name,email,topic,message)};
  // Confirmation never repeats untrusted content, so it cannot act as a message relay.
  const ack={from,to:[email],...confirmation(topic,en)};
  const id=createHash('sha256').update(JSON.stringify([data.requestId,name,email,subject,message,en])).digest('hex');
  try{
    const response=await fetch('https://api.resend.com/emails/batch',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':'portfolio/'+id},body:JSON.stringify([owner,ack]),signal:AbortSignal.timeout(12000)});
    if(!response.ok){console.error('Portfolio email API status',response.status);return json(response.status===429?429:502,{ok:false,code:'delivery'});}
    const result=await response.json();
    if(!Array.isArray(result.data)||result.data.length!==2||result.data.some(x=>!x.id))return json(502,{ok:false,code:'delivery'});
    return json(200,{ok:true});
  }catch{ return json(502,{ok:false,code:'delivery'}); }
}
