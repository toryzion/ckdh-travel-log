/* CKDH Travel Log 오프라인 지원
   페이지, 일정 데이터, 스타일, 스크립트: 인터넷 먼저, 안 되면 저장본
   그림, 글꼴: 저장본 먼저, 뒤에서 새로 받아 둠
   환율, AI 같은 외부 API: 저장하지 않음 */
const VERSION='ckdh-v9';
const SHELL=['./','index.html','trip.html','manifest.webmanifest','favicon.svg','og.png',
 'assets/site.css','assets/common.js','assets/ai.js','assets/chat.js','assets/tools.js',
 'assets/icons/icon-192.png','assets/icons/icon-512.png','trips/index.json'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  /* cache:'reload' 로 브라우저에 남은 예전 파일이 아니라 서버의 최신 파일을 저장 */
  const fresh=u=>new Request(u,{cache:'reload'});
  await c.addAll(SHELL.map(fresh));
  try{const m=await (await fetch('trips/index.json',{cache:'reload'})).json();
    const paths=m.countries.flatMap(x=>x.trips.map(t=>t.path));await c.addAll(paths.map(fresh))}catch(err){}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==VERSION)await caches.delete(k);
  await self.clients.claim()})())});
const FONT=/(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net)$/;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    /* 그림만 저장본 먼저. 페이지, 데이터, 코드는 항상 서버 먼저 (업데이트가 바로 반영되도록) */
    const fresh=!/\.(png|svg|jpg|jpeg|webp|ico)$/i.test(u.pathname);
    e.respondWith(fresh?networkFirst(r):staleWhileRevalidate(r));return}
  if(FONT.test(u.hostname))e.respondWith(staleWhileRevalidate(r));
});
async function networkFirst(r){
  const c=await caches.open(VERSION);
  try{const res=await Promise.race([fetch(r.mode==='navigate'?r:new Request(r,{cache:'no-cache'})),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),4000))]);if(res.ok)c.put(r,res.clone());return res}
  catch(err){const hit=await c.match(r)||await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('index.html'));if(hit)return hit;throw err}}
async function staleWhileRevalidate(r){
  const c=await caches.open(VERSION);const hit=await c.match(r);
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);
  return hit||net}
