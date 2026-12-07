// Create by LamberthRumpaidus
use crate::{arr,esc,localized,s,safe_link,tags,tr};
use serde_json::{json,Value};
use wasm_bindgen::prelude::*;
#[wasm_bindgen]
pub fn render_document(input:&str, index:usize, lang:&str)->Result<String,JsValue>{
    let p=crate::parse(input)?;
    let title=localized(&p,"title",lang);
    let cover=if !s(&p,"code").is_empty(){
        format!("<pre class=\"doc-cover-code\"><code>{}</code></pre>",esc(s(&p,"code")))
    }else if !s(&p,"image").is_empty(){
        let fallback=if s(&p,"imageFallback").is_empty(){String::new()}else{
            format!(" data-fallback=\"{}\"",esc(s(&p,"imageFallback")))
        };
        format!("<img class=\"doc-cover\" src=\"{}\"{} alt=\"{}{}\">",esc(s(&p,"image")),fallback,tr(lang,"Visual proyek ","Project visual "),esc(title))
    }else{String::new()};
    let archive=s(&p,"repositoryKind")=="archive";
    let links=if safe_link(s(&p,"repository")){
        format!("<div class=\"actions\"><a class=\"button primary\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"{}\">{}</a></div>",
            esc(s(&p,"repository")),if archive{tr(lang,"Buka arsip GitHub ↗","Open GitHub archive ↗")}else{tr(lang,"Buka proyek di GitHub ↗","Open project on GitHub ↗")})
    }else{String::new()};
    let note=if archive{format!("<p class=\"note\">{}</p>",tr(lang,"Arsip studi kasus tersedia di GitHub. Kode sumber asli belum tersedia secara publik dan terverifikasi.","The case-study archive is available on GitHub. The original source code is not verified as publicly available."))}else{String::new()};
    let role=if s(&p,"role").is_empty(){String::new()}else{format!("<p class=\"doc-role\">{}</p>",esc(localized(&p,"role",lang)))};
    let chapters=[("Tantangan","Challenge","problem"),("Pendekatan teknis","Technical approach","approach"),("Hasil implementasi","Implementation outcome","outcome"),("Refleksi pengembangan","Development reflection","reflection")];
    let sections:String=chapters.iter().enumerate().map(|(i,(a,b,k))|{
        let value=localized(&p,k,lang);
        format!("<section class=\"doc-chapter\"><span class=\"number\">{:02}</span><h3>{}</h3><p>{}</p></section>",i+1,tr(lang,a,b),esc(if value.is_empty(){tr(lang,"Informasi belum tersedia.","Information not yet available.")}else{value}))
    }).collect();
    let evidence=if !s(&p,"evidence").is_empty(){
        format!("<figure class=\"doc-evidence\"><img loading=\"lazy\" src=\"{}\" alt=\"{}\"><figcaption>{}</figcaption></figure>",esc(s(&p,"evidence")),tr(lang,"Tangkapan layar implementasi","Implementation screenshot"),tr(lang,"Bukti implementasi proyek","Project implementation evidence"))
    }else{String::new()};
    Ok(format!("<article class=\"doc-paper\">{cover}<div class=\"doc-content\"><span class=\"number\">{} / {:02}</span><h2>{}</h2><p class=\"doc-summary\">{}</p>{role}<div class=\"chips\">{}</div>{links}{note}{sections}{evidence}</div></article>",esc(s(&p,"type")),index+1,esc(title),esc(localized(&p,"summary",lang)),tags(&p["stack"],usize::MAX)))
}
#[wasm_bindgen]
pub fn command_search(input:&str,query:&str,lang:&str)->Result<String,JsValue>{
    let data=crate::parse(input)?;
    let q=query.to_lowercase();
    let result:String=arr(&data).iter().enumerate().filter(|(_,p)|s(p,"label").to_lowercase().contains(&q)).take(10).map(|(i,p)|format!("<button type=\"button\" data-index=\"{i}\">{} <span>↗</span></button>",esc(s(p,"label")))).collect();
    Ok(if result.is_empty(){format!("<p>{}</p>",tr(lang,"Tidak ada hasil yang sesuai.","No matching results."))}else{result})
}
#[wasm_bindgen]
pub fn recommend_route(raw:&str,input:&str)->Result<String,JsValue>{
    let data=crate::parse(input)?;
    let cleaned:String=raw.to_ascii_lowercase().trim_matches('/').chars().filter(|c|c.is_ascii_alphanumeric()||"-_.".contains(*c)).take(256).collect();
    if cleaned.is_empty(){return Ok("null".into());}
    let mut best=None;let mut best_score=0.;
    for (i,item) in arr(&data).iter().enumerate(){
        for alias in arr(&item["aliases"]).iter().filter_map(Value::as_str){
            if alias.is_empty(){continue;}
            let dist=crate::motion::route_distance(&cleaned,alias);
            let sim=1.-dist as f64/cleaned.len().max(alias.len()) as f64;
            let score=sim+if alias.starts_with(&cleaned)||cleaned.starts_with(alias){0.14}else{0.};
            if (sim>=0.52||dist<=2)&&score>best_score{best_score=score;best=Some(i);}
        }
    }
    Ok(json!(best).to_string())
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test]fn documentation(){let p=json!({"title":"<test>","summary":"Hello","repository":"https://example.com","code":"<html>"});let h=render_document(&p.to_string(),0,"en").unwrap();assert!(h.contains("&lt;test&gt;"));assert!(h.contains("&lt;html&gt;"));assert!(h.contains("01"));assert!(h.contains("Challenge"));}
    #[test]fn search(){let h=command_search(r#"[{"label":"Rust"},{"label":"Other"}]"#,"rust","en").unwrap();assert!(h.contains("data-index=\"0\""));assert!(!h.contains("Other"));}
    #[test]fn suggestion(){assert_eq!(recommend_route("/landlrod/",r#"[{"aliases":["landlord"]},{"aliases":["rubaka"]}]"#).unwrap(),"0");}
}
