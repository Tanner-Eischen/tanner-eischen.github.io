async (page) => {
  const routes=['/','/for/geoscience/','/for/ai-evaluation/','/for/software/',...['harborforge','marshab','parametric-modeller','geosteering','roof-segmentation','ghostfolio-agent','nlwebagent','legacylens','adversarial-correctness'].map(x=>`/case-studies/${x}.html`)];
  const results=[];
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [280,320,360,375,390,414,768]) {
    await page.setViewportSize({width,height:900});
    for(const route of routes) {
      await page.goto('http://127.0.0.1:8765'+route);
      const skip=page.locator('.skip-link');
      const hiddenInitially=await skip.evaluate(el=>el.getBoundingClientRect().bottom<=0);
      await page.keyboard.press('Tab');
      await page.waitForFunction(()=>document.activeElement.classList.contains('skip-link')&&document.activeElement.getBoundingClientRect().top>=0);
      const focused=await page.evaluate(()=>{
        const a=document.querySelector('.skip-link').getBoundingClientRect();
        const obstacles=[...document.querySelectorAll('.site-header,.case-nav,h1,h2,h3')].map(el=>({name:el.className||el.tagName,r:el.getBoundingClientRect()}));
        return {active:document.activeElement.className,visible:a.top>=0&&a.bottom<=innerHeight,overlaps:obstacles.filter(({r})=>a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top).map(x=>x.name)};
      });
      if(width===320&&['/','/for/software/','/case-studies/nlwebagent.html'].includes(route))await page.screenshot({path:`output/playwright/skip-focused-${route==='/'?'home':route.includes('/for/')?'software':'nlwebagent'}-320.png`});
      await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.activeElement.id==='main'&&document.querySelector('.skip-link').getBoundingClientRect().bottom<=0);
      const activated=await page.evaluate(()=>{
        const a=document.querySelector('.skip-link').getBoundingClientRect(),h=document.querySelector('h1').getBoundingClientRect(),header=document.querySelector('.site-header')?.getBoundingClientRect();
        return {mainFocused:document.activeElement.id==='main',skipHidden:a.bottom<=0,headingBelowHeader:!header||h.top>=header.bottom,overflow:document.documentElement.scrollWidth>innerWidth};
      });
      await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await skip.focus();
      await page.waitForFunction(()=>document.querySelector('.skip-link').getBoundingClientRect().top>=0);
      const fromScroll=await page.evaluate(()=>{
        const a=document.querySelector('.skip-link').getBoundingClientRect(),h=document.querySelector('.site-header,.case-nav')?.getBoundingClientRect();
        return {visible:a.top>=0&&a.bottom<=innerHeight,noHeaderOverlap:!h||a.bottom<=h.top||a.top>=h.bottom};
      });
      results.push({route,width,hiddenInitially,focused,activated,fromScroll});
    }
  }
  const nojs=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:320,height:900},reducedMotion:'reduce'});
  const p=await nojs.newPage();await p.goto('http://127.0.0.1:8765/for/software/');await p.keyboard.press('Tab');await p.waitForFunction(()=>document.querySelector('.skip-link').getBoundingClientRect().top>=0);
  const nojsFocus=await p.evaluate(()=>{const a=document.querySelector('.skip-link').getBoundingClientRect(),b=document.querySelector('.site-header').getBoundingClientRect();return {visible:a.top>=0,noHeaderOverlap:a.bottom<=b.top}});
  await p.keyboard.press('Enter');const nojsMain=await p.evaluate(()=>document.activeElement.id==='main');await nojs.close();
  const failures=results.filter(x=>!x.hiddenInitially||!x.focused.visible||x.focused.overlaps.length||!x.activated.mainFocused||!x.activated.skipHidden||!x.activated.headingBelowHeader||x.activated.overflow||!x.fromScroll.visible||!x.fromScroll.noHeaderOverlap);
  return {results,failures,nojs:{...nojsFocus,mainFocused:nojsMain},scope:'Actual focused/activated skip-link geometry and focus transfer on all 13 routes; includes focus reached after scrolling.'};
}
