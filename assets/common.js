/* CKDH Travel Log shared helpers */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WD=['일','월','화','수','목','금','토'];
const CITYCOL={tokyo:'#ff5a1f',nagoya:'#2f6bff',sendai:'#14a38b',matsuyama:'#e0a100'};
/* CKDH 고양이 가족: 아빠, 엄마, 큰아들, 작은아들. 스카프 색이 곧 각자의 색 */
const FAM={
 dad:{fur:'#d8d4cc',st:'#9b958a',scarf:'#2f6bff',acc:'glasses',map:true,name:'아빠'},
 mom:{fur:'#f1e6d4',st:'#e0a46a',scarf:'#ff5a1f',acc:'flower',name:'엄마'},
 big:{fur:'#efe7da',st:'#b9ad98',scarf:'#14a38b',acc:'cap',name:'큰아들'},
 small:{fur:'#f6efe3',st:'#d2b58e',scarf:'#e0a100',acc:'tuft',name:'작은아들'}};
function catG(who='mom'){const c=FAM[who]||FAM.mom;const o='#1d1c1a';
 let a='';
 if(c.acc==='glasses')a=`<g fill="none" stroke="${o}" stroke-width="3"><circle cx="80" cy="86" r="12"/><circle cx="120" cy="86" r="12"/><path d="M92 85h16"/></g>`;
 if(c.acc==='flower')a=`<g stroke="${o}" stroke-width="2.2"><circle cx="64" cy="44" r="6" fill="#ff8aa6"/><circle cx="74" cy="40" r="6" fill="#ff8aa6"/><circle cx="70" cy="51" r="6" fill="#ff8aa6"/><circle cx="60" cy="54" r="6" fill="#ff8aa6"/><circle cx="67" cy="48" r="3.5" fill="#ffd34d"/></g>`;
 if(c.acc==='cap')a=`<path d="M56 64Q60 30 100 30Q140 30 144 64Z" fill="${c.scarf}" stroke="${o}" stroke-width="3.2" stroke-linejoin="round"/><path d="M134 60q24 0 30 8l-34 2z" fill="${c.scarf}" stroke="${o}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="100" cy="31" r="5" fill="#fff" stroke="${o}" stroke-width="2.4"/>`;
 if(c.acc==='tuft')a=`<path d="M92 40c2-12 10-16 14-10-6 0-6 6-4 10" fill="${c.fur}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`;
 return `<g stroke="${o}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M150 168c26-4 34-30 22-48" fill="none"/>
    <ellipse cx="100" cy="150" rx="50" ry="38" fill="${c.fur}"/>
    <path d="M58 64 66 20 96 46Z" fill="${c.fur}"/><path d="M142 64 134 20 104 46Z" fill="${c.fur}"/>
    <path d="M67 52 70 32 84 45Z" fill="#f2b5a5" stroke="none"/><path d="M133 52 130 32 116 45Z" fill="#f2b5a5" stroke="none"/>
    <circle cx="100" cy="86" r="48" fill="${c.fur}"/>
    <path d="M86 42c3 8 3 14 0 20M100 39v20M114 42c-3 8-3 14 0 20" fill="none" stroke="${c.st}" stroke-width="3"/>
    <ellipse cx="100" cy="104" rx="26" ry="18" fill="#fff"/>
    <g class="eyes" stroke="none" fill="${o}"><ellipse cx="80" cy="86" rx="5.4" ry="6.6"/><ellipse cx="120" cy="86" rx="5.4" ry="6.6"/></g>
    <g stroke="none" fill="#fff"><circle cx="82" cy="83.5" r="1.7"/><circle cx="122" cy="83.5" r="1.7"/></g>
    <ellipse cx="64" cy="102" rx="7" ry="4" fill="#f6b8a6" stroke="none" opacity=".8"/><ellipse cx="136" cy="102" rx="7" ry="4" fill="#f6b8a6" stroke="none" opacity=".8"/>
    <path d="M96 97h8l-4 4.5z" fill="#e8806a" stroke-width="2.4"/>
    <path d="M100 101.5c-1 6-7 8-11 4M100 101.5c1 6 7 8 11 4" fill="none" stroke-width="2.6"/>
    <path d="M58 100H44M58 106l-15 4M142 100h16M142 106l15 4" stroke-width="2"/>
    <path d="M62 128c24 10 52 10 76 0l-2 12c-24 8-48 8-72 0z" fill="${c.scarf}"/>
    <path d="M124 136l10 22-12-2-4-16z" fill="${c.scarf}"/>
    ${c.map?`<path d="M72 148l18-6 20 6 18-6v28l-18 6-20-6-18 6z" fill="#fff"/><path d="M90 142v28M110 148v28" fill="none" stroke-width="2"/><path d="M78 164c8-8 14 2 22-6s14 0 22-8" fill="none" stroke="#ff5a1f" stroke-width="2.6" stroke-dasharray="3 4"/>`:''}
    ${a}</g>`}
/* 한 마리: 로고, 채팅 버튼. 기본은 큰아들 */
function navi({size=160,cls='navi',who='big'}={}){
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="CKDH 고양이 ${FAM[who].name}">${catG(who)}</svg>`}
/* 네 식구 나란히: 아빠, 엄마, 큰아들, 작은아들 */
function family({width=320,cls='navi family'}={}){
  const m=[['dad',1,0],['mom',.92,150],['big',.72,290],['small',.6,400]];
  const g=m.map(([w,s,x])=>`<g transform="translate(${x},${200-200*s}) scale(${s})">${catG(w)}</g>`).join('');
  return `<svg class="${cls}" width="${width}" height="${Math.round(width*200/530)}" viewBox="0 0 530 200" role="img" aria-label="CKDH 고양이 가족, 아빠 엄마 두 아들">${g}</svg>`}
function topnav(active){
  return `<header class="nav"><div class="wrap navin">
   <a class="brand" href="./index.html">${navi({size:34,cls:'navi mini'})}<span>CKDH Travel Log</span></a>
   <nav class="links" aria-label="주요 메뉴">
    <a href="./index.html#trips"${active==='trips'?' aria-current="page"':''}>여행</a>
    <a href="./index.html#lens">렌즈</a>
    <a href="./index.html#ask">나비에게 묻기</a>
    <a href="./index.html#rules">원칙</a>
   </nav>
   <a class="btn sm" href="./trip.html#tokyo">최근 기록</a>
  </div></header>`}
function footer(){
  return `<footer class="foot"><div class="wrap footin">
   <div class="fbrand">${navi({size:44,cls:'navi mini'})}<div><b>CKDH Travel Log</b><p>Built in Seoul. Walked in Japan.</p></div></div>
   <div class="fcols"><div><h4>여행</h4><a href="./trip.html#tokyo">도쿄</a><a href="./trip.html#nagoya">나고야</a><a href="./trip.html#sendai">센다이</a><a href="./trip.html#matsuyama">마쓰야마</a></div>
   <div><h4>기록 방식</h4><a href="./index.html#rules">여행 원칙</a><a href="./index.html#lens">렌즈로 보기</a><a href="./index.html#ask">나비에게 묻기</a></div></div>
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
const LENS=[['morning','동네 아침','호텔 조식 대신 그 동네 사람들의 아침'],['kid','아이 취향','6살이 먼저 뛰어간 곳'],['meal','동네 밥집','평점 4.0 이상, 화려하지 않은 밥집'],['cafe','카페와 간식','다리 쉬는 곳, 손에 쥐여 주는 간식'],['izakaya','이자카야 하루','여행마다 딱 하루 저녁'],['shop','쇼핑','몰아서 한 번에']];

/* 오프라인 앱: 서비스 워커 등록과 연결 상태 표시 */
(()=>{
  const ok='serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost');
  if(ok)window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
  const bar=()=>{let b=document.getElementById('offbar');
    if(navigator.onLine){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='offbar';b.setAttribute('role','status');
      b.textContent='인터넷이 끊겼어요. 저장된 일정으로 보는 중이에요.';document.body.prepend(b)}};
  window.addEventListener('online',bar);window.addEventListener('offline',bar);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
})();
