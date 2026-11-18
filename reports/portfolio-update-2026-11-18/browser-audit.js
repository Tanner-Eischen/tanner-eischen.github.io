async (page) => {
  const routes = ['/', '/for/geoscience/', '/for/ai-evaluation/', '/for/software/', ...['harborforge','marshab','parametric-modeller','geosteering','roof-segmentation','ghostfolio-agent','nlwebagent','legacylens','adversarial-correctness'].map(x=>`/case-studies/${x}.html`)];
  const checks = [], errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  for (const width of [1440,768,375,320]) {
    await page.setViewportSize({width,height:1000});
    for (const route of routes) {
      const response = await page.goto(`http://127.0.0.1:8765${route}`);
      await page.locator('h1').waitFor();
      for (const img of await page.locator('img').all()) await img.scrollIntoViewIfNeeded();
      await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));window.scrollTo(0,0)});
      const result = await page.evaluate(()=>({
        title:document.title,
        overflow:document.documentElement.scrollWidth>innerWidth,
        overflowNodes:[...document.querySelectorAll('body *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(el).position!=='absolute'}).slice(0,8).map(el=>({tag:el.tagName,cls:el.className,right:el.getBoundingClientRect().right})),
        brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
        h1:document.querySelectorAll('h1').length,
        cards:document.querySelectorAll('.project-card').length,
        canonical:document.querySelector('link[rel=canonical]').href
      }));
      checks.push({route,width,status:response.status(),...result});
      if ((width===1440 && ['/','/for/geoscience/','/for/ai-evaluation/','/for/software/','/case-studies/ghostfolio-agent.html'].includes(route)) || (width===375&&['/','/for/software/'].includes(route))) {
        const name=route==='/'?'home':route.replaceAll('/','-').replace('.html','');
        await page.screenshot({path:`output/playwright/${name}-${width}.png`,fullPage:true});
      }
    }
  }
  await page.setViewportSize({width:375,height:900});
  await page.goto('http://127.0.0.1:8765/');
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(()=>document.activeElement.textContent.trim());
  const toggle=page.locator('[data-nav-toggle]');
  await toggle.focus(); await page.keyboard.press('Enter');
  const open=await toggle.getAttribute('aria-expanded');
  await page.keyboard.press('Escape');
  const close=await toggle.getAttribute('aria-expanded');
  const focusRestored=await toggle.evaluate(el=>el===document.activeElement);
  await toggle.click(); await page.getByRole('link',{name:'Focus',exact:true}).click();
  const linkCloses=await toggle.getAttribute('aria-expanded')==='false';
  await page.getByRole('link',{name:'View Geoscience & fieldwork focus',exact:true}).click();
  const focusDestination=new URL(page.url()).pathname;
  await page.getByRole('link',{name:'Read the geospatial case study',exact:true}).click();
  const caseDestination=new URL(page.url()).pathname;
  return {checks,errors,keyboard:{skip,open,close,focusRestored,linkCloses,focusDestination,caseDestination}};
}
