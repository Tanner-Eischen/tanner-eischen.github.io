async (page) => {
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('http://127.0.0.1:8765/');
  await page.locator('#focus').screenshot({path:'output/playwright/focus-tiles.png'});
  await page.locator('.project-card').first().screenshot({path:'output/playwright/project-card.png'});
  await page.setViewportSize({width:375,height:900});
  await page.goto('http://127.0.0.1:8765/for/software/');
  await page.screenshot({path:'output/playwright/software-mobile-top.png'});
  await page.locator('.project-card').nth(2).screenshot({path:'output/playwright/nl-card-mobile.png'});
  const browser=page.context().browser();
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:900}});
  const p=await nojs.newPage(); await p.goto('http://127.0.0.1:8765/for/software/');
  const nojsResult={navVisible:await p.locator('[data-nav]').isVisible(),projectCount:await p.locator('.project-card').count(),heading:await p.locator('h1').innerText()};
  await nojs.close();
  await page.goto('http://127.0.0.1:8765/case-studies/parametric-modeller.html');
  const link=page.locator('a[download]').first();
  const dlPromise=page.waitForEvent('download'); await link.click(); const download=await dlPromise;
  const downloadResult={name:download.suggestedFilename(),failure:await download.failure()};
  await download.saveAs('output/playwright/download-'+download.suggestedFilename());
  const resume=await page.request.get('http://127.0.0.1:8765/assets/resume.pdf');
  await page.goto('http://127.0.0.1:8765/');
  await page.keyboard.press('Tab');
  const focus=await page.evaluate(()=>{const s=getComputedStyle(document.activeElement);return {element:document.activeElement.textContent.trim(),outline:s.outline,visible:document.activeElement.getBoundingClientRect().top>=0}});
  return {noJavaScript:nojsResult,actualDownload:downloadResult,resume:{status:resume.status(),bytes:(await resume.body()).length},focus};
}
