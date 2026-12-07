// Create by LamberthRumpaidus — isolated integration test, no network or real email.
import assert from 'node:assert/strict';
import handler from '../netlify/functions/contact.mjs';
process.env.RESEND_API_KEY='test-key';
process.env.CONTACT_TO='owner@example.com';
process.env.CONTACT_FROM='Portfolio <portfolio@example.com>';
const input={name:'Rust tester',email:'sender@example.com',subject:'Masukan',message:'A private test <script> message',language:'id',requestId:'test-1234567890abcdef',website:''};
const url='https://example.com/.netlify/functions/contact';
const req=(body,origin='https://example.com')=>new Request(url,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});
let calls=0;
globalThis.fetch=async (target,options)=>{
  calls++;
  assert.equal(target,'https://api.resend.com/emails/batch');
  assert.match(options.headers['Idempotency-Key'],/^portfolio\/[a-f0-9]{64}$/);
  const [owner,ack]=JSON.parse(options.body);
  assert.equal(owner.to[0],'owner@example.com');
  assert.equal(owner.reply_to,'sender@example.com');
  assert.ok(owner.html.includes('&lt;script&gt;'));
  assert.equal(ack.to[0],'sender@example.com');
  assert.ok(!ack.html.includes('private test'));
  return new Response(JSON.stringify({data:[{id:'owner-test'},{id:'ack-test'}]}),{status:200});
};
assert.equal((await handler(req(input))).status,200);
assert.equal((await handler(req({...input,website:'bot'}))).status,400);
assert.equal((await handler(req(input,'https://other.example.com'))).status,403);
assert.equal(calls,1);
globalThis.fetch=async()=>new Response(JSON.stringify({data:[{id:'one'}]}),{status:200});
assert.equal((await handler(req(input))).status,502);
console.log('Rust contact transport tests passed.');
