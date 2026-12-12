'use strict';
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {chromium} = require('playwright');
const {setTimeout: delay} = require('node:timers/promises');

const PORT = 8765;
const ORIGIN = 'http://127.0.0.1:' + PORT + '/';
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', 'dist'], {stdio:'ignore'});
async function waitForServer() {
  for(let n=0;n<50;n++){
    try {const response=await fetch(ORIGIN);if(response.ok)return;}
    catch (_) {}
    await delay(250);
  }
  throw new Error('local dist server did not start');
}
async function main() {
  await waitForServer();
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  try{
    for(const width of [360,390,1280]){
      const context=await browser.newContext({locale:'zh-CN',viewport:{width,height:840},acceptDownloads:true});
      const page=await context.newPage();
      const response=await page.goto(ORIGIN,{waitUntil:'networkidle'});
      assert.equal(response.status(),200);
      assert.equal(await page.locator('h1').count(),1,'one H1');
      assert.match(await page.title(),/中国留学生产品求职/);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(overflow<=2,'horizontal overflow at '+width+': '+overflow);
      assert.equal(await page.locator('.chapter-item').count(),13);
      await page.locator('#chapter-query').fill('不存在的关键词z9876');
      assert.match(await page.locator('#chapter-count').innerText(),/^0 \/ 13/);
      assert.equal(await page.locator('#chapter-empty').isVisible(),true);
      await page.locator('#chapter-clear').click();
      assert.equal(await page.locator('#chapter-query').inputValue(),'');
      assert.equal(await page.locator('#chapter-clear').isDisabled(),true);
      assert.equal(await page.locator('.chapter-item:visible').count(),13);
      assert.equal(await page.locator('#chapter-query').evaluate(el=>document.activeElement===el),true);
      await page.locator('[data-background="business"]').click();
      await page.locator('#plan-role').selectOption('aipm');
      await page.locator('#plan-region').selectOption('sg');
      await page.locator('#build-plan').click();
      assert.match(await page.locator('#plan-title').innerText(),/商科背景 → AI 产品经理/);
      assert.match(await page.locator('#plan-explain').innerText(),/新加坡/);
      const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export-plan').click()]);
      assert.equal(download.suggestedFilename(),'product-job-action-plan.txt');
      const stream=await download.createReadStream();
      const parts=[];for await(const chunk of stream)parts.push(chunk);
      const txt=Buffer.concat(parts).toString('utf8');
      assert.equal(txt.charCodeAt(0),0xFEFF,'UTF-8 BOM for Chinese TXT');
      assert.match(txt,/\n选择背景：商科背景/);
      assert.match(txt,/\n目标市场：新加坡/);
      assert.match(txt,/AIPMAndy/);
      assert.match(txt,/教学练习/);assert.match(txt,/AI 产品经理/);
      assert.match(await page.locator('#export-note').innerText(),/未向网站发送/);
      // Selection edits must immediately update the on-screen result AND exported TXT.
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.locator('[data-background="experienced"]').click();
      assert.match(await page.locator('#plan-title').innerText(),/有相关经历 → AI 产品经理/);
      assert.equal(await page.locator('[data-background="experienced"]').evaluate(el=>document.activeElement===el),true);
      await page.locator('#plan-role').selectOption('pm');
      const region=page.locator('#plan-region');
      await region.focus();
      await region.selectOption('uk');
      assert.match(await page.locator('#plan-title').innerText(),/有相关经历 → 产品经理/);
      assert.match(await page.locator('#plan-explain').innerText(),/英国/);
      assert.equal(await region.evaluate(el=>document.activeElement===el),true);
      assert.equal(await page.locator('#plan-link').getAttribute('href'),'chapters/02-route-and-gap.html');
      assert.match(await page.locator('#export-note').innerText(),/仅在本机生成/);
      const [updatedDownload]=await Promise.all([page.waitForEvent('download'),page.locator('#export-plan').click()]);
      const updatedStream=await updatedDownload.createReadStream();
      const updatedParts=[];for await(const chunk of updatedStream)updatedParts.push(chunk);
      const updatedTxt=Buffer.concat(updatedParts).toString('utf8');
      assert.match(updatedTxt,/选择背景：有相关经历/);
      assert.match(updatedTxt,/目标市场：英国/);
      assert.match(updatedTxt,/有相关经历 → 产品经理/);
      assert.doesNotMatch(updatedTxt,/商科背景|新加坡|AI 产品经理/);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=2));
      assert.equal(await page.locator('a[href="https://www.a6no1.cn/"]').count()>0,true);
      assert.equal(await page.locator('a[href="https://metaver.vip/services"]').count()>0,true);
      // Dated evidence desk: never treat a historical JD as an open vacancy.
      const auditResponse=await page.goto(ORIGIN+'sources-workbench.html',{waitUntil:'networkidle'});
      assert.equal(auditResponse.status(),200);
      assert.equal(await page.locator('.audit-card').count(),14);
      assert.match(await page.locator('.audit-lead').innerText(),/不是实时招聘平台/);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),
        'https://aipmandy.github.io/chinese-international-student-product-jobs/sources-workbench.html');
      const auditSchema=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
      assert.equal(auditSchema.citation.length,14,'schema citations sourced from actual rendered records');
      await page.locator('#audit-kind').selectOption('jd');
      assert.equal(await page.locator('.audit-card:visible').count(),7);
      await page.locator('#audit-query').fill('Bosch');
      assert.equal(await page.locator('.audit-card:visible').count(),1);
      const [auditDownload]=await Promise.all([page.waitForEvent('download'),page.locator('#audit-export').click()]);
      assert.equal(auditDownload.suggestedFilename(),'product-job-source-recheck.txt');
      const auditStream=await auditDownload.createReadStream();
      const auditParts=[];for await(const chunk of auditStream)auditParts.push(chunk);
      const auditText=Buffer.concat(auditParts).toString('utf8');
      assert.equal(auditText.charCodeAt(0),0xFEFF);
      assert.match(auditText,/Bosch/);
      assert.match(auditText,/2026-11-13（不是今天的核验）/);
      assert.match(auditText,/AIPMAndy/);
      assert.doesNotMatch(auditText,/Atlassian/);
      await page.locator('#audit-clear').click();
      assert.equal(await page.locator('.audit-card:visible').count(),14);
      assert.equal(await page.locator('#audit-query').inputValue(),'');
      assert.equal(await page.locator('#audit-clear').isDisabled(),true);
      const auditOverflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(auditOverflow<=2,'source audit horizontal overflow at '+width+': '+auditOverflow);
      console.log('PASS evidence source review '+width+'px: citations, filtering, original dates, TXT, reset');
      await page.goto(ORIGIN,{waitUntil:'networkidle'}); // Return for original navigation regression.
      const pdf=await page.request.get(ORIGIN+'downloads/product-jobs-guide-v1.0.0.pdf');
      assert.equal(pdf.status(),200);
      const bytes=await pdf.body();assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
      if(width<820){
        const menu=page.locator('.mobile-menu');
        await menu.click();
        assert.equal(await menu.getAttribute('aria-expanded'),'true');
        await page.locator('#global-nav a').first().focus();
        await page.keyboard.press('Escape');
        assert.equal(await menu.getAttribute('aria-expanded'),'false');
        assert.equal(await menu.evaluate(el=>document.activeElement===el),true);
      }
      console.log('PASS product job workbench at '+width+'px: planner, TXT, search reset, PDF, links, overflow');
      await context.close();
    }
  } finally {await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>{server.kill('SIGTERM');});
