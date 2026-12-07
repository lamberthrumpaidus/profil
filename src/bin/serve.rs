// Create by LamberthRumpaidus — localhost-only static preview of the production build.
#[cfg(not(target_arch="wasm32"))]
fn main() -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
    use std::{fs, path::{Path,Component}};
    use tiny_http::{Header,Method,Response,Server,StatusCode};
    let root=fs::canonicalize("dist").map_err(|_|"Build first: bash scripts/build-rust.sh")?;
    let server=Server::http("127.0.0.1:8000")?;
    println!("Portfolio preview: http://127.0.0.1:8000/");
    for request in server.incoming_requests(){
        let method=request.method();
        let raw=request.url().split('?').next().unwrap_or("/");
        let decoded=percent_encoding::percent_decode_str(raw).decode_utf8();
        let mut status=200;
        let mut path=root.join("404.html");
        if !matches!(method,Method::Get|Method::Head){status=405;}
        else if let Ok(decoded)=decoded{
            let rel=Path::new(decoded.trim_start_matches('/'));
            if rel.components().all(|p|matches!(p,Component::Normal(_))) {
                let mut target=root.join(rel);
                if target.is_dir(){target=target.join("index.html");}
                match fs::canonicalize(target){
                    Ok(p) if p.starts_with(&root)&&p.is_file()=>path=p,
                    _=>status=404
                }
            }else{status=403;}
        }else{status=400;}
        let bytes=if status==200||status==404{fs::read(&path).unwrap_or_default()}else{Vec::new()};
        let mime=if path.extension().and_then(|x|x.to_str())==Some("wasm"){"application/wasm".into()}else{mime_guess::from_path(&path).first_or_octet_stream().to_string()};
        let response=Response::from_data(bytes).with_status_code(StatusCode(status))
            .with_header(Header::from_bytes("Content-Type",mime.as_bytes()).unwrap())
            .with_header(Header::from_bytes("X-Content-Type-Options","nosniff").unwrap());
        let _=request.respond(response);
    }
    Ok(())
}
#[cfg(target_arch="wasm32")]
fn main(){}
