// Create by LamberthRumpaidus
use wasm_bindgen::prelude::*;
#[wasm_bindgen]
pub fn ease(t: f64) -> f64 { let x=t.clamp(0.,1.); x*x*(3.-2.*x) }
#[wasm_bindgen]
pub fn vault_pose(p: f64) -> Vec<f64> {
    let range=|a:f64,b:f64|ease((p-a)/(b-a));
    vec![range(0.04,0.33),range(0.34,0.69),range(0.70,0.83),range(0.84,1.)]
}
#[wasm_bindgen]
pub fn garden_fireflies(base: &[f32], time: f64) -> Vec<f32> {
    base.chunks_exact(3).enumerate().flat_map(|(i,b)| {
        let p=i as f64*1.71;
        [b[0]+((time*0.51+p).sin()*0.52) as f32,b[1]+((time*0.69+p).sin()*0.32) as f32,b[2]+((time*0.32+p).cos()*0.38) as f32]
    }).collect()
}
#[wasm_bindgen]
pub fn garden_petals(base: &[f32], time: f64, surface: f64) -> Vec<f32> {
    base.chunks_exact(3).enumerate().flat_map(|(i,b)| {
        let p=i as f64*0.83;
        [b[0]+((time*0.43+p).sin()*0.8) as f32,
        (0.35+(b[1] as f64+10.-(surface*(0.24+(i%5) as f64*0.04))%10.).rem_euclid(10.)) as f32,
        b[2]+((time*0.22+p).sin()*0.7) as f32]
    }).collect()
}
#[wasm_bindgen]
pub fn fish_pose(surface:f64,phase:f64,speed:f64,radius:f64,x:f64,z:f64)->Vec<f64>{
    let a=surface*speed+phase;
    vec![x+a.cos()*radius,0.018+(a*2.).sin()*0.012,z+a.sin()*radius*1.45,
        (-a.sin()).atan2(a.cos()*1.45),(surface*6.+phase).sin()*0.42,(surface*3.+phase).sin()*0.06]
}
#[wasm_bindgen]
pub fn particle_pose(x:f64,y:f64,speed:f64,phase:f64,depth:f64,petal:bool,dt:f64,time:f64,w:f64,h:f64,px:f64,py:f64)->Vec<f64>{
    let mut x=x+dt*(speed*0.40+(time*0.65+phase).sin()*7.)*depth;
    let mut y=y+dt*(if petal {speed} else {-speed*0.4})*depth;
    if x>w+12. {x=-12.;} if x< -12. {x=w+12.;}
    if y>h+12. {y=-12.;} if y< -12. {y=h+12.;}
    vec![x,y,(0.24+0.21*(time*0.85+phase).sin())*depth,x+(px-0.5)*20.*depth,y+(py-0.5)*12.*depth]
}
#[wasm_bindgen]
pub fn design_wave(x:f64,h:f64,t:f64,j:f64)->f64 {
    h*0.36+j*11.+(x*0.013+t*0.7+j*0.23).sin()*22.+(x*0.006-t*0.3).sin()*14.
}
#[wasm_bindgen]
pub fn next_language(current:&str)->String { if current=="en" {"id"} else {"en"}.to_owned() }
#[wasm_bindgen]
pub fn next_theme(current:&str)->String { if current=="light" {"dark"} else {"light"}.to_owned() }
#[wasm_bindgen]
pub fn scroll_progress(top:f64,height:f64,client:f64)->f64 {(100.*top/(height-client).max(1.)).clamp(0.,100.)}
#[wasm_bindgen]
pub fn route_distance(a:&str,b:&str)->usize {
    let a:Vec<_>=a.chars().take(256).collect(); let b:Vec<_>=b.chars().take(256).collect();
    let (m,n)=(a.len(),b.len()); let mut d=vec![vec![0;n+1];m+1];
    for (i,row) in d.iter_mut().enumerate(){row[0]=i;}
    for j in 0..=n{d[0][j]=j;}
    for i in 1..=m{for j in 1..=n{
        let cost=if a[i-1]!=b[j-1]{1}else{0};
        let mut v=(d[i-1][j]+1).min(d[i][j-1]+1).min(d[i-1][j-1]+cost);
        if i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1]{v=v.min(d[i-2][j-2]+cost);}
        d[i][j]=v;
    }}
    d[m][n]
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn phases(){assert_eq!(vault_pose(0.),vec![0.;4]);assert_eq!(vault_pose(1.),vec![1.;4]);}
    #[test] fn routes(){assert_eq!(route_distance("landlrod","landlord"),1);assert_eq!(route_distance("","abc"),3);}
    #[test] fn navigation(){assert_eq!(next_language("id"),"en");assert_eq!(next_theme("light"),"dark");assert_eq!(scroll_progress(100.,200.,100.),100.);}
    #[test] fn particle_positions(){let a=garden_fireflies(&[0.,0.,0.],0.);assert_eq!(a.len(),3);assert!((a[2]-0.38).abs()<0.001);}
}

#[wasm_bindgen]
pub fn lerp(from:f64,to:f64,rate:f64)->f64{from+(to-from)*rate}
#[wasm_bindgen]
pub fn shader_strength(current:f64)->f64{(current+0.065).min(1.)}
