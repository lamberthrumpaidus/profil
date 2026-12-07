// Create by LamberthRumpaidus
use serde_json::{json, Value};
use wasm_bindgen::prelude::*;

fn s<'a>(p: &'a Value, k: &str) -> &'a str {
    p.get(k).and_then(Value::as_str).unwrap_or("")
}
fn localized<'a>(p: &'a Value, k: &str, lang: &str) -> &'a str {
    if lang == "en" {
        let t = s(&p["en"], k);
        if !t.is_empty() { return t; }
    }
    s(p,k)
}
fn tr<'a>(lang: &str, id: &'a str, en: &'a str) -> &'a str {
    if lang == "en" { en } else { id }
}
fn esc(s: &str) -> String {
    let mut out = String::new();
    for c in s.chars() {
        match c {
            '&' => out.push_str("&amp;"), '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"), '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"), _ => out.push(c),
        }
    }
    out
}
fn arr(v: &Value) -> &[Value] {
    v.as_array().map(Vec::as_slice).unwrap_or(&[])
}
fn tags(v: &Value, limit: usize) -> String {
    arr(v).iter().take(limit).filter_map(Value::as_str)
        .map(|x| format!("<span>{}</span>", esc(x))).collect()
}
fn safe_link(s: &str) -> bool { s.starts_with("https://") || s.starts_with("http://") }
fn accent(s: &str) -> &str {
    if s.len() == 7 && s.starts_with('#') && s[1..].bytes().all(|b| b.is_ascii_hexdigit()) { s } else { "#6fdcca" }
}
fn matches(p: &Value, category: &str, query: &str, lang: &str, docs: bool) -> bool {
    if category != "all" && s(p,"category") != category { return false; }
    let mut hay = if docs {
        format!("{} {}", localized(p,"title",lang), localized(p,"summary",lang))
    } else { format!("{} {}", s(p,"title"), s(p,"summary")) };
    for x in arr(&p["stack"]).iter().filter_map(Value::as_str) {
        hay.push(' '); hay.push_str(x);
    }
    hay.to_lowercase().contains(&query.trim().to_lowercase())
}
fn source_link(url: &str, label: &str) -> String {
    if !safe_link(url) { return String::new(); }
    format!(r#"<a class="project-source-link" href="{}" target="_blank" rel="noopener noreferrer">{} ↗</a>"#,esc(url),esc(label))
}
fn card(p: &Value, featured: bool, lang: &str) -> String {
    let repo = s(p,"repository");
    let logo = s(p,"imageKind") == "logo";
    let class = if featured {"feature-card"} else {"project-card"};
    let img_kind = if !repo.is_empty() && !logo {"is-capture"} else {"is-archive"};
    let img_label = if logo {tr(lang,"Identitas proyek","Project identity")} else if !repo.is_empty() {
        tr(lang,"Tangkapan layar proyek","Project screenshot")
    } else {tr(lang,"Arsip / konsep","Archive / concept")};
    let fallback = if s(p,"imageFallback").is_empty() {String::new()} else {
        format!(r#"data-image-fallback="{}" "#,esc(s(p,"imageFallback")))
    };
    let demo = source_link(s(p,"demo"),tr(lang,"Buka proyek","Open project"));
    let repository = source_link(repo,if s(p,"repositoryKind") == "archive" {
        tr(lang,"Arsip GitHub","GitHub archive")
    } else {tr(lang,"Buka di GitHub","Open on GitHub")});
    let actions = if demo.is_empty() && repository.is_empty() {String::new()} else {
        format!(r#"<div class="project-actions">{}{}</div>"#,demo,repository)
    };
    format!(r#"<article id="project-{id}" class="{class}" style="--project-accent:{accent}"><div class="project-visual"><img src="{image}" {fallback}alt="{preview} {title}" loading="lazy"><span class="image-origin {img_kind}">{img_label}</span><span class="project-number">{number}</span></div><div class="project-info"><span class="project-type">{kind}</span><h3>{title}</h3><p>{summary}</p><div class="project-tags">{tags}</div>{actions}</div></article>"#,
        id=esc(s(p,"id")), class=class, accent=accent(s(p,"accent")), image=esc(s(p,"image")), fallback=fallback,
        preview=tr(lang,"Pratinjau","Preview"), title=esc(s(p,"title")), img_kind=img_kind, img_label=img_label,
        number=esc(s(p,"number")), kind=esc(s(p,"type")), summary=esc(localized(p,"summary",lang)),tags=tags(&p["stack"],4),actions=actions)
}
fn parse(input: &str) -> Result<Value, JsValue> {
    serde_json::from_str(input).map_err(|e| JsValue::from_str(&e.to_string()))
}
#[wasm_bindgen]
pub fn render_catalog(input: &str, category: &str, query: &str, lang: &str) -> Result<String, JsValue> {
    let data = parse(input)?;
    let projects = arr(&data);
    let featured: String = projects.iter().take(2).map(|p|card(p,true,lang)).collect();
    let filtered: Vec<_> = projects.iter().skip(2).filter(|p|matches(p,category,query,lang,false)).collect();
    let html: String = filtered.iter().map(|p|card(p,false,lang)).collect();
    Ok(json!({"featured":featured,"html":html,"count":filtered.len(),"total":projects.len()}).to_string())
}
fn bilingual<'a>(p: &'a Value, key: &str, lang: &str) -> &'a str {
    p[key].get(if lang == "en" {1} else {0}).and_then(Value::as_str).unwrap_or("")
}
#[wasm_bindgen]
pub fn render_expertise(input: &str, steps_input: &str, lang: &str) -> Result<String, JsValue> {
    let data = parse(input)?;
    let steps = parse(steps_input)?;
    let icons = ["⌘","◈","⌁","✳"];
    let skills: String = arr(&data).iter().enumerate().map(|(i,p)|format!(
        r#"<article class="skill-card"><div class="skill-top"><span class="skill-icon">{}</span><span>{:02}</span></div><h3>{}</h3><p>{}</p><div class="skill-tags">{}</div></article>"#,
        icons.get(i).copied().unwrap_or("◇"),i+1,esc(bilingual(p,"title",lang)),esc(bilingual(p,"desc",lang)),tags(&p["tags"],usize::MAX)
    )).collect();
    let process: String = arr(&steps).iter().map(|p|format!(
        r#"<article class="process-card"><span class="process-index">{}</span><span class="process-icon">{}</span><h3>{}</h3><p>{}</p></article>"#,
        esc(s(p,"number")),esc(s(p,"icon")),esc(bilingual(p,"title",lang)),esc(bilingual(p,"desc",lang))
    )).collect();
    Ok(json!({"skills":skills,"process":process}).to_string())
}
#[wasm_bindgen]
pub fn filter_documents(input: &str, category: &str, query: &str, lang: &str) -> Result<String, JsValue> {
    let data = parse(input)?;
    let ids: Vec<&str> = arr(&data).iter().filter(|p|matches(p,category,query,lang,true)).map(|p|s(p,"id")).collect();
    Ok(json!(ids).to_string())
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn escape_markup() { assert_eq!(esc("<x>&\"'"),"&lt;x&gt;&amp;&quot;&#39;"); }
    #[test] fn category_and_translation() {
        let p = json!({"title":"Proyek","category":"web","summary":"uji","stack":["Rust"],"en":{"summary":"Test"}});
        assert!(matches(&p,"web","rust","id",false));
        assert!(!matches(&p,"science","rust","id",false));
        assert!(matches(&p,"all","test","en",true));
    }
    #[test] fn card_preserves_links_and_escapes_text() {
        let p = json!({"id":"demo","title":"<test>","demo":"https://example.com","accent":"bad"});
        let html = card(&p,true,"en");
        assert!(html.contains("&lt;test&gt;"));
        assert!(html.contains("https://example.com"));
        assert!(html.contains("--project-accent:#6fdcca"));
    }
    #[test] fn reject_script_links() { assert!(source_link("javascript:alert(1)","open").is_empty()); }
    #[test] fn catalog_excludes_featured_from_filter() {
        let result = render_catalog(r#"[{"id":"a"},{"id":"b"},{"id":"c","title":"Rust"}]"#,"all","rust","id").unwrap();
        let v: Value = serde_json::from_str(&result).unwrap();
        assert_eq!(v["count"],json!(1)); assert_eq!(v["total"],json!(3));
        assert!(v["html"].as_str().unwrap().contains("project-c"));
    }
}

mod contact;
mod motion;

mod ui;
