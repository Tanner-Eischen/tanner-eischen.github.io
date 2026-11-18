async (page) => {
  const results=[];
  for (const route of ['/','/for/geoscience/','/for/ai-evaluation/','/for/software/','/case-studies/ghostfolio-agent.html']) {
    await page.goto('http://127.0.0.1:8765'+route);
    const result=await page.evaluate(()=>{
      const rgba=s=>(s.match(/[\d.]+/g)||[]).map(Number);
      const blend=(a,b)=>a.slice(0,3).map((x,i)=>x*(a[3]??1)+b[i]*(1-(a[3]??1)));
      const bg=el=>{const parent=el.parentElement?bg(el.parentElement):[255,255,255];return blend(rgba(getComputedStyle(el).backgroundColor),parent)};
      const lum=c=>c.slice(0,3).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
      const ratios=[];
      for(const el of document.querySelectorAll('body *')){
        if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
        const s=getComputedStyle(el),r=el.getBoundingClientRect();
        if(!r.width||!r.height||s.visibility==='hidden'||s.display==='none'||['SCRIPT','STYLE'].includes(el.tagName))continue;
        const background=bg(el),color=blend(rgba(s.color),background),a=lum(background),b=lum(color),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),size=parseFloat(s.fontSize),threshold=size>=24||(size>=18.66&&parseInt(s.fontWeight)>=700)?3:4.5;
        ratios.push({tag:el.tagName,text:el.textContent.trim().slice(0,70),ratio,threshold});
      }
      return {testedTextElements:ratios.length,minRatio:Math.min(...ratios.map(x=>x.ratio)),failures:ratios.filter(x=>x.ratio<x.threshold)};
    });
    results.push({route,...result});
  }
  await page.goto('http://127.0.0.1:8765/');await page.keyboard.press('Tab');
  await page.waitForFunction(()=>document.activeElement.classList.contains('skip-link')&&document.activeElement.getBoundingClientRect().top>=0);
  const skip=await page.evaluate(()=>({text:document.activeElement.textContent.trim(),top:document.activeElement.getBoundingClientRect().top,outline:getComputedStyle(document.activeElement).outline}));
  return {results,skip,scope:'Computed CSS foreground/background contrast; decorative grid, raster image contents and full accessibility conformance are outside this check.'};
}
