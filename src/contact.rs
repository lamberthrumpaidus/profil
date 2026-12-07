// Create by LamberthRumpaidus
use crate::{esc, s};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use wasm_bindgen::prelude::*;

fn valid_email(v: &str) -> bool {
    if v.len() > 140 || !v.bytes().all(|b| (33..=126).contains(&b)) { return false; }
    let Some((local, domain)) = v.split_once('@') else { return false; };
    if local.is_empty() || local.bytes().any(|b| b"@<>,;\\".contains(&b)) { return false; }
    let parts: Vec<_> = domain.split('.').collect();
    parts.len() >= 2 && parts.iter().all(|p| !p.is_empty() && p.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-'))
}
fn clean<'a>(v: &'a Value, k: &str) -> &'a str { s(v,k).trim() }
fn length(v: &str) -> usize { v.encode_utf16().count() }
fn error(status: u16, code: &str) -> Value { json!({"status":status,"body":{"ok":false,"code":code}}) }
fn topic(k: &str) -> Option<[&'static str;4]> {
    Some(match k {
        "Kolaborasi proyek" => ["Kolaborasi proyek","Project collaboration","Terima kasih atas ketertarikan Anda untuk berkolaborasi. Saya akan meninjau kebutuhan proyek yang Anda sampaikan.","Thank you for your interest in collaborating. I will review your project requirements."],
        "Diskusi teknologi" => ["Diskusi teknologi","Technology discussion","Terima kasih telah mengajak saya berdiskusi mengenai teknologi. Saya akan membaca pesan Anda dan menanggapi jika memungkinkan.","Thank you for reaching out to discuss technology. I will review your message and respond when possible."],
        "Pertanyaan lain" => ["Pertanyaan lainnya","Other inquiries","Terima kasih telah menghubungi saya. Pesan Anda telah diterima dan akan ditinjau.","Thank you for getting in touch. Your message has been received and will be reviewed."],
        "Penawaran kerja" => ["Penawaran kerja","Work opportunity","Terima kasih atas penawaran dan kesempatan yang Anda sampaikan. Saya akan meninjau informasi tersebut.","Thank you for sharing this opportunity. I will review the information you provided."],
        "Masukan" => ["Masukan dan saran","Feedback","Terima kasih atas masukan Anda. Saya menghargai perhatian Anda terhadap karya dan pengembangan portofolio ini.","Thank you for your feedback. I appreciate your interest in my work and portfolio."],
        _ => return None,
    })
}
fn prepare(raw: &str, from: &str, to: &str) -> Value {
    if length(raw) > 16000 { return error(413,"input"); }
    let Ok(data) = serde_json::from_str::<Value>(raw) else { return error(400,"input"); };
    if !data.is_object() { return error(400,"input"); }
    let name = clean(&data,"name");
    let email = clean(&data,"email").to_ascii_lowercase();
    let message = clean(&data,"message");
    let subject = clean(&data,"subject");
    let request_id = clean(&data,"requestId");
    let Some(topic) = topic(subject) else { return error(400,"input"); };
    if !clean(&data,"website").is_empty() || !(2..=90).contains(&length(name))
        || !valid_email(&email) || !(10..=3000).contains(&length(message))
        || !(16..=64).contains(&request_id.len()) || !request_id.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'-') {
        return error(400,"input");
    }
    if !valid_email(to) || from.is_empty() { return error(503,"unavailable"); }
    let en = s(&data,"language") == "en";
    let label = topic[(if en {1} else {0})];
    let ack_title = if en {"Thank you for reaching out"} else {"Terima kasih telah menghubungi saya"};
    let ack_note = if en {"This is an automatic acknowledgement, not an acceptance of a project or offer."} else {"Email ini merupakan konfirmasi otomatis, bukan persetujuan proyek atau penawaran."};
    let ack_body = topic[2+(if en {1} else {0})];
    let owner_title = "Pesan baru dari portofolio";
    let owner_text = format!("{owner_title}\n\nNama pengirim: {name}\nEmail pengirim: {email}\nJenis keperluan: {}\n\nIsi pesan lengkap:\n{message}\n\nUntuk membalas, gunakan tombol Balas pada email ini.",topic[0]);
    let owner_html = layout(owner_title,"NOTIFIKASI ADMIN",&format!(
        "<p><strong>Nama pengirim:</strong> {}<br><strong>Email pengirim:</strong> {}<br><strong>Jenis keperluan:</strong> {}</p><h2>Isi pesan lengkap</h2><div style=\"white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #d6e6e6;padding:16px\">{}</div><p>Gunakan tombol Balas di aplikasi email untuk menanggapi pesan.</p>",
        esc(name),esc(&email),esc(topic[0]),esc(message)));
    let ack_html = layout(ack_title,"CONTACT",&format!("<p><strong>{}</strong></p><p>{}</p><p style=\"background:#edf8f4;padding:14px\">{}</p>",esc(label),esc(ack_body),esc(ack_note)));
    let owner = json!({"from":from,"to":[to],"reply_to":email,"subject":format!("[Portofolio] Pesan baru — {}",topic[0]),"text":owner_text,"html":owner_html});
    let ack = json!({"from":from,"to":[email],"subject":format!("{}{}",if en {"Message received: "} else {"Pesan diterima: "},label),"text":format!("{ack_title}\n\n{ack_body}\n\n{ack_note}\n\nLamberth Rumpaidus\nhttps://lamberthrumpaidus.tech/"),"html":ack_html});
    let sig = json!([s(&data,"requestId"),name,email,subject,message,en]).to_string();
    let id = format!("portfolio/{:x}",Sha256::digest(sig.as_bytes()));
    json!({"status":200,"id":id,"emails":[owner,ack]})
}
fn layout(title: &str, section: &str, body: &str) -> String {
    format!(r#"<!doctype html><html><body style="margin:0;background:#edf3f4;color:#172d36;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" style="max-width:560px;background:#fff;border:1px solid #d6e6e6;border-radius:16px"><tr><td style="padding:25px 28px;background:#122c34;color:white;border-radius:16px 16px 0 0"><img src="https://lamberthrumpaidus.tech/assets/images/logo-lr-web.png" width="60" alt="LR"><p><strong>Lamberth Rumpaidus</strong></p><small>PORTFOLIO / {section}</small></td></tr><tr><td style="padding:28px;line-height:1.7"><h1 style="font-size:24px">{title}</h1>{body}<p>Salam hormat,<br><strong>Lamberth Rumpaidus</strong></p><a style="color:#14776c" href="https://lamberthrumpaidus.tech/">lamberthrumpaidus.tech</a></td></tr></table></td></tr></table></body></html>"#,title=esc(title),section=esc(section),body=body)
}
#[wasm_bindgen]
pub fn prepare_contact(raw: &str, from: &str, to: &str) -> String { prepare(raw,from,to).to_string() }
#[wasm_bindgen]
pub fn delivery_confirmed(raw: &str) -> bool {
    serde_json::from_str::<Value>(raw).ok().and_then(|v|v["data"].as_array().cloned())
        .is_some_and(|a|a.len()==2 && a.iter().all(|v|!s(v,"id").is_empty()))
}
#[cfg(test)]
mod tests {
    use super::*;
    fn request() -> Value { json!({"name":"Test User","email":"test@example.com","message":"<script>private message</script>","subject":"Masukan","language":"id","requestId":"1234567890abcdef","website":""}) }
    #[test] fn valid() {
        let r = prepare(&request().to_string(),"Portfolio <p@example.com>","owner@example.com");
        assert_eq!(r["status"],200);
        assert_eq!(r["emails"].as_array().unwrap().len(),2);
        assert!(s(&r["emails"][0],"html").contains("&lt;script&gt;"));
        assert!(!s(&r["emails"][1],"html").contains("private message"));
        assert_eq!(r["id"],prepare(&request().to_string(),"Portfolio <p@example.com>","owner@example.com")["id"]);
    }
    #[test] fn invalid() {
        let mut r = request(); r["website"] = json!("bot");
        assert_eq!(prepare(&r.to_string(),"a","b")["status"],400);
        assert_eq!(prepare("not json","a","b")["status"],400);
        assert_eq!(prepare(&request().to_string(),"a","b")["status"],503);
        assert!(!valid_email("x@bad"));
        assert!(!valid_email("x@a.com@b.com"));
    }
    #[test] fn response_validation() {
        assert!(delivery_confirmed(r#"{"data":[{"id":"1"},{"id":"2"}]}"#));
        assert!(!delivery_confirmed(r#"{"data":[{"id":"1"}]}"#));
    }
}
