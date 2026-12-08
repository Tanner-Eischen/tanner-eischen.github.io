import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync, mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { resolve, extname } from "node:path";

export async function verify() {
  const dir=resolve("dist");
  const manifest=JSON.parse(readFileSync(join(dir,"build-manifest.json")));
  const files=Object.keys(manifest.files ?? {});
  const routes=["/","/for/geoscience/","/for/ai-evaluation/","/for/software/",...["geosteering","roof-segmentation","marshab","harborforge","parametric-modeller","ghostfolio-agent","nlwebagent","legacylens","adversarial-correctness"].map(x=>"/case-studies/"+x+".html")];
  const widths=[280,390,768,1024,1440];
  const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".jpeg":"image/jpeg",".pdf":"application/pdf",".json":"application/json",".ico":"image/x-icon"};
  const server=createServer((req,res)=>{
    const pathname=new URL(req.url,"http://localhost").pathname;
    const target=join(dir,pathname.endsWith("/")?pathname+"index.html":pathname);
    if (!target.startsWith(dir)||!existsSync(target)) {res.writeHead(404);res.end();return;}
    res.writeHead(200,{"content-type":mime[extname(target)]??"application/octet-stream"});
    res.end(readFileSync(target));
  });
  server.listen(0,"127.0.0.1"); await once(server,"listening");
  const origin="http://127.0.0.1:"+server.address().port;
  const profile=mkdtempSync(join(tmpdir(),"portfolio-chrome-"));
  const chrome=spawn(process.env.CHROME_BIN??"google-chrome",["--headless=new","--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--disable-extensions","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
  let socket;
  try {
    const portFile=join(profile,"DevToolsActivePort");
    for(let i=0;i<120&&!existsSync(portFile);i++) await sleep(100);
    const port=readFileSync(portFile,"utf8").split(/\r?\n/)[0];
    const tabs=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
    socket=new WebSocket(tabs.find(t=>t.type==="page").webSocketDebuggerUrl);
    await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true});});
    let serial=0;
    const pending=new Map();
    socket.addEventListener("message",({data})=>{
      const msg=JSON.parse(data);
      const done=pending.get(msg.id??msg.method);
      if(done){pending.delete(msg.id??msg.method);msg.error?done.reject(Error(msg.error.message)):done.resolve(msg.result??msg.params);}
    });
    const response=(key)=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>{pending.delete(key);reject(Error("Timed out: "+key));},10000);pending.set(key,{resolve:value=>{clearTimeout(timer);resolve(value);},reject});});
    const send=(method,params={})=>{const id=++serial;const result=response(id);socket.send(JSON.stringify({id,method,params}));return result;};
    const evaluate=async expression=>{const x=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(x.exceptionDetails)throw Error(x.exceptionDetails.text);return x.result.value;};
    const go=async route=>{const loaded=response("Page.loadEventFired");await send("Page.navigate",{url:origin+route});await loaded;};
    const key=async (key,code,num)=>{await send("Input.dispatchKeyEvent",{type:"keyDown",key,code,windowsVirtualKeyCode:num});await send("Input.dispatchKeyEvent",{type:"keyUp",key,code,windowsVirtualKeyCode:num});};
    const resize=width=>send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});
    await send("Page.enable");
    const browser=await send("Browser.getVersion");
    const observations=[];
    for(const width of widths){
      await resize(width);
      for(const route of routes){
        await go(route);
        const state=await evaluate(`({title:document.querySelector("h1")?.innerText,main:document.querySelectorAll("main").length,width:document.documentElement.scrollWidth,viewport:innerWidth})`);
        assert.ok(state.title&&state.main===1,`${route} missing page`);
        assert.ok(state.width<=state.viewport+1,`${route} at ${width} scrolls to ${state.width}`);
        await key("Tab","Tab",9);
        assert.equal(await evaluate('document.activeElement?.classList.contains("skip-link")'),true,route+" skip focus");
        await key("Enter","Enter",13);
        assert.equal(await evaluate("document.activeElement?.id"),"main",route+" skip target");
        if(width===390&&!route.includes("case-studies")){
          await evaluate('document.querySelector("[data-nav-toggle]").click()');
          assert.equal(await evaluate('document.querySelector("[data-nav-toggle]").getAttribute("aria-expanded")'),"true");
          await key("Escape","Escape",27);
          assert.equal(await evaluate('document.querySelector("[data-nav-toggle]").getAttribute("aria-expanded")'),"false");
        }
        observations.push({route,width,document_width:state.width,heading:state.title,skip_target:"main"});
      }
    }
    await go("/for/ai-evaluation/");
    await evaluate('document.querySelector(\'a[href$="#fixture-replay"]\').click()');
    for(let i=0;i<40&&!(await evaluate('document.querySelector(location.hash || "head")?.id === "fixture-replay"'));i++)await sleep(50);
    assert.equal(await evaluate("location.pathname+location.hash"),"/case-studies/nlwebagent.html#fixture-replay");
    const resume=await fetch(origin+"/assets/resume.pdf");
    const raw=Buffer.from(await resume.arrayBuffer());
    assert.equal(resume.status,200);assert.equal(raw.subarray(0,5).toString(),"%PDF-");
    const sha=path=>createHash("sha256").update(readFileSync(path)).digest("hex");
    const source_hashes=Object.fromEntries([...routes.map(r=>r.endsWith("/")?r.slice(1)+"index.html":r.slice(1)),"css/style.css","js/custom.js","assets/resume.pdf"].map(p=>[p,sha(p)]));
    return JSON.stringify({scope:"Portfolio pages served from the built artifact in the GitHub review job.",date:"2026-12-08",browser:browser.product,viewports:widths,route_width_checks:observations.length,mobile_menu_checks:4,case_navigation:"AI evaluation to local browser screenshots",resume_bytes:raw.length,source_sha256:source_hashes,observations},null,2)+"\n";
  } finally {socket?.close();chrome.kill();server.close();}
}
