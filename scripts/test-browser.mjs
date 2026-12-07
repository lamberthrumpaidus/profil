// Create by LamberthRumpaidus — production build smoke test.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
const root='http://127.0.0.1:8000';
try{
  await page.goto(root+'/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.documentElement.dataset.portfolioEngine==='rust-wasm',{},{timeout:30000});
  await page.waitForFunction(()=>document.querySelectorAll('#featuredProjects article').length===2);
  assert.equal(await page.locator('#featuredProjects article').count(),2);
  await page.locator('#projectSearch').fill('nonexistent-test-query-999');
  assert.equal(await page.locator('#projectGrid article').count(),0);
  await page.locator('#projectSearch').fill('');
  assert.ok(await page.locator('#projectGrid article').count()>0);
  const old=await page.locator('html').getAttribute('data-theme');
  await page.locator('#themeBtn').click();
  assert.notEqual(await page.locator('html').getAttribute('data-theme'),old);
  await page.locator('#languageBtn').click();
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.goto(root+'/documentation.html?project=landlord',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.documentElement.dataset.portfolioEngine==='rust-wasm',{},{timeout:30000});
  assert.ok(await page.locator('#docArticle').innerText().then(t=>t.includes('LANDLORD')));
  assert.equal(await page.locator('#docArticle .doc-chapter').count(),4);
  assert.equal(await page.evaluate(()=>JSON.parse(window.PORTFOLIO_RUST.recommend_route('/landlrod/',JSON.stringify([{aliases:['landlord']}])))),0);
  console.log('Rust portfolio browser smoke test passed.');
}finally{await browser.close();}
