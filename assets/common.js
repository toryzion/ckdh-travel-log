/* CKDH Travel Log shared helpers */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WD=['일','월','화','수','목','금','토'];
/* 도시 색은 데이터에만. 채도 낮은 흙빛 계열 */
const CITYCOL={tokyo:'#C2553A',nagoya:'#3F6A99',sendai:'#4F8A6C',matsuyama:'#B88A2E'};
const cityCol=id=>CITYCOL[id]||'#6E6E6A';

/* CKDH 고양이 가족: 검정 선 그림. 색은 currentColor 하나 */
const FAM={dad:{acc:'glasses',map:true,name:'아빠'},mom:{acc:'flower',name:'엄마'},big:{acc:'cap',name:'큰아들'},small:{acc:'tuft',name:'작은아들'}};
function catG(who='big'){const c=FAM[who]||FAM.big;
  let a='';
  if(c.acc==='glasses')a='<circle cx="80" cy="88" r="11"/><circle cx="120" cy="88" r="11"/><path d="M91 87h18"/>';
  if(c.acc==='flower')a='<circle cx="68" cy="46" r="5"/><circle cx="76" cy="40" r="5"/><circle cx="62" cy="38" r="5"/><circle cx="69" cy="41" r="1.6" fill="currentColor"/>';
  if(c.acc==='cap')a='<path d="M58 62Q62 32 100 32Q138 32 142 62"/><path d="M138 58q22 0 28 7l-30 2"/>';
  if(c.acc==='tuft')a='<path d="M94 40c2-10 9-13 12-8-5 0-5 5-3 8"/>';
  return `<g fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M148 166c22-4 30-26 20-42"/>
    <path d="M58 66 64 22 96 46"/><path d="M142 66 136 22 104 46"/>
    <path d="M66 52 69 36 80 46" stroke-width="2.4" opacity=".5"/><path d="M134 52 131 36 120 46" stroke-width="2.4" opacity=".5"/>
    <path d="M100 38a48 48 0 1 1-.1 0" fill="var(--cat,#fff)"/>
    <path d="M52 132c-6 14-4 30 8 38h80c12-8 14-24 8-38" fill="var(--cat,#fff)"/>
    <path d="M88 44v10M100 41v12M112 44v10" stroke-width="2.4" opacity=".45"/>
    <circle cx="80" cy="88" r="4.6" fill="currentColor" stroke="none"/><circle cx="120" cy="88" r="4.6" fill="currentColor" stroke="none"/>
    <path d="M96 100h8l-4 4z" fill="currentColor" stroke-width="2"/>
    <path d="M100 104c-1 5-6 7-10 4M100 104c1 5 6 7 10 4" stroke-width="2.6"/>
    <path d="M60 100H46M60 106l-13 4M140 100h14M140 106l13 4" stroke-width="2" opacity=".6"/>
    <path d="M66 134c22 8 46 8 68 0" stroke-width="2.6"/>
    ${c.map?'<path d="M76 148l16-5 16 5 16-5v22l-16 5-16-5-16 5z" fill="var(--cat,#fff)"/><path d="M92 143v22M108 148v22" stroke-width="2"/>':''}
    ${a}</g>`}
function navi({size=40,cls='navi',who='big'}={}){
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="CKDH 고양이 ${FAM[who].name}">${catG(who)}</svg>`}
function family({width=320,cls='navi family'}={}){
  const m=[['dad',1,0],['mom',.92,150],['big',.72,290],['small',.6,400]];
  const g=m.map(([w,s,x])=>`<g transform="translate(${x},${200-200*s}) scale(${s})">${catG(w)}</g>`).join('');
  return `<svg class="${cls}" width="${width}" height="${Math.round(width*200/530)}" viewBox="0 0 530 200" role="img" aria-label="CKDH 고양이 가족, 아빠 엄마 두 아들">${g}</svg>`}

/* 마지막으로 본 도시: 도구 막대의 "오늘"과 홈의 도구가 이 도시 기준으로 동작 */
const LAST='ckdh-last-trip';
const lastTrip=()=>{try{return localStorage.getItem(LAST)||'tokyo'}catch(e){return'tokyo'}};
const setLastTrip=id=>{try{localStorage.setItem(LAST,id)}catch(e){}};

function topnav(active){
  return `<header class="nav"><div class="navpill">
   <a class="brand" href="./index.html" aria-label="CKDH Travel Log 홈">${navi({size:26,cls:'navi mini'})}<span>CKDH Travel Log</span></a>
   <nav class="links" aria-label="주요 메뉴">
    <a href="./index.html#trips"${active==='trips'?' aria-current="page"':''}>여행</a>
    <a href="./index.html#lens">렌즈</a>
    <a href="./index.html#rules">원칙</a>
   </nav>
   <a class="btn sm" href="./trip.html#${esc(lastTrip())}">일정 열기</a>
  </div></header>`}
function footer(){
  return `<footer class="foot"><div class="wrap footin">
   <div class="fbrand">${family({width:132})}<p>CKDH Travel Log<br><span>Built in Seoul. Walked in Japan.</span></p></div>
   <div class="fcols"><div><h4>여행</h4><a href="./trip.html#tokyo">도쿄</a><a href="./trip.html#nagoya">나고야</a><a href="./trip.html#sendai">센다이</a><a href="./trip.html#matsuyama">마쓰야마</a></div>
   <div><h4>기록 방식</h4><a href="./index.html#rules">여행 원칙</a><a href="./index.html#lens">렌즈로 보기</a></div></div>
   <p class="fine">영업시간과 휴무는 기록한 날 기준입니다. 떠나기 전에 한 번 더 확인하세요.</p>
  </div></footer>`}
async function getJSON(u){const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error(u);return r.json()}
function gmap(q){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)}
function lensOf(s){
  if(s.k==='poke')return'kid';
  if(s.k==='shop')return'shop';
  if(s.k==='cafe')return'cafe';
  if(s.k==='food'){ if(/이자카야/.test(s.n))return'izakaya'; return s.t<'10:00'?'morning':'meal'}
  return null}
const LENS=[['morning','동네 아침','호텔 조식 대신 그 동네 사람들의 아침'],['kid','아이 취향','아이들이 먼저 뛰어간 곳'],['meal','동네 밥집','평점 4.0 이상, 화려하지 않은 밥집'],['cafe','카페와 간식','다리 쉬는 곳, 손에 쥐여 주는 간식'],['izakaya','이자카야 하루','여행마다 딱 하루 저녁'],['shop','쇼핑','몰아서 한 번에']];

/* 하단 도구 막대: 모든 페이지 공통. 모바일은 탭 막대, 넓은 화면은 가운데 알약 */
const ICON={
 today:'<path d="M5 7h14v12H5z"/><path d="M5 11h14M9 4v4M15 4v4"/>',
 navi:'<path d="M6 10 7 4l4 3h2l4-3 1 6"/><path d="M6 10a6 6 0 0 0 12 0"/><path d="M6 10c-1 4 1 9 6 9s7-5 6-9"/><circle cx="10" cy="12" r=".6" fill="currentColor"/><circle cx="14" cy="12" r=".6" fill="currentColor"/>',
 tr:'<path d="M4 6h9M8.5 4v2M6 6c1 4 3 6 6 7M11 6c-1 3-3 6-6 7"/><path d="M13 20l3.5-8 3.5 8M14.2 17h4.6"/>',
 fx:'<circle cx="12" cy="12" r="8"/><path d="M8 9l1.6 6L12 9l2.4 6L16 9M7.5 12h9"/>',
 sos:'<path d="M12 4 21 19H3z"/><path d="M12 10v4M12 16.5v.5"/>'};
const DOCK=[['today','오늘'],['navi','나비'],['tr','번역'],['fx','환율'],['sos','비상']];
function dockAct(k){
  if(k==='today'){const onTrip=location.pathname.endsWith('trip.html');
    if(onTrip&&window.CKDH_goToday)return CKDH_goToday();
    location.href='./trip.html#'+encodeURIComponent(lastTrip());return}
  if(k==='navi'){if(window.CKDH_chat)CKDH_chat.toggle();return}
  const id={tr:'tkTr',fx:'tkCalc',sos:'tkSos'}[k];
  if(window.CKDH_tools&&CKDH_tools.ready&&CKDH_tools.ready())CKDH_tools.open(id);
  else{window.__ckdhPending=id}}
function mountDock(){
  if(document.querySelector('.dock'))return;
  const d=document.createElement('nav');d.className='dock';d.setAttribute('aria-label','여행 도구');
  d.innerHTML=DOCK.map(([k,l])=>`<button type="button" data-k="${k}" class="${k==='sos'?'sos':''}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg><span>${l}</span></button>`).join('');
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(b)dockAct(b.dataset.k)});
  document.addEventListener('nv:state',e=>{const nb=d.querySelector('[data-k=navi]');nb.classList.toggle('on',e.detail);nb.setAttribute('aria-pressed',String(e.detail))});
  document.body.appendChild(d);document.body.classList.add('has-dock')}

/* 오프라인 앱: 서비스 워커 등록과 연결 상태 표시 */
(()=>{
  const ok='serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost');
  if(ok)window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
  const bar=()=>{let b=document.getElementById('offbar');
    if(navigator.onLine){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='offbar';b.setAttribute('role','status');
      b.textContent='오프라인이에요. 저장된 일정으로 보는 중이에요.';document.body.prepend(b)}};
  window.addEventListener('online',bar);window.addEventListener('offline',bar);
  const start=()=>{bar();mountDock()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
