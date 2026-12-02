/* CKDH Travel Log: 나비 채팅 (하단 도구 막대의 "나비"로 열림)
   답변 경로 (위에서부터 되는 것 하나만 씀)
   1) claude.ai 아티팩트 안: Claude (sample capability)
   2) GitHub Pages: <meta name="ckdh-ai-endpoint"> 에 적은 Cloudflare Worker (Gemini 무료 키)
   3) 둘 다 없으면: 기록 안에서 키워드로 찾아 주는 오프라인 모드 */
(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
.nv-panel{position:fixed;right:max(20px,env(safe-area-inset-right));bottom:84px;z-index:61;width:min(400px,calc(100vw - 40px));height:min(600px,calc(100vh - 120px));height:min(600px,calc(100dvh - 120px));display:flex;flex-direction:column;background:var(--surface);color:var(--ink2);border:1px solid var(--line2);border-radius:12px;box-shadow:0 24px 60px -24px rgba(0,0,0,.35);overflow:hidden;font:14.5px/1.6 var(--font);word-break:keep-all;overflow-wrap:break-word}
.nv-panel[hidden]{display:none}
.nv-head{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 14px;border-bottom:1px solid var(--line)}
.nv-av{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;flex:none;background:var(--surface)}
.nv-head b{display:block;font-size:14px;font-weight:500;color:var(--ink)}
.nv-head small{display:flex;align-items:center;gap:6px;font:11px var(--mono);letter-spacing:.05em;text-transform:uppercase;color:var(--ink3)}
.nv-head small i{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--ok)}
.nv-head small i.off{background:var(--ink3)}
.nv-x{margin-left:auto;width:40px;height:40px;border-radius:8px;border:0;background:transparent;color:var(--ink2);font-size:20px;cursor:pointer}
.nv-x:hover{background:var(--sunk)}
.nv-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px;overscroll-behavior:contain}
.nv-m{max-width:90%}
.nv-m.me{align-self:flex-end;background:var(--sunk);color:var(--ink);border-radius:10px;padding:8px 12px}
.nv-m.ai{align-self:flex-start;color:var(--ink)}
.nv-m.ai .nv-st{font:11px var(--mono);letter-spacing:.05em;text-transform:uppercase;color:var(--ink3);margin-bottom:4px}
.nv-m.ai p{margin:0 0 8px}.nv-m.ai p:last-child{margin:0}
.nv-m.ai ul{margin:4px 0 8px;padding-left:18px}.nv-m.ai li{margin-bottom:4px}
.nv-m.ai a{color:var(--ink);text-decoration-color:var(--line2)}
.nv-m.ai strong{font-weight:600}
.nv-chips{display:flex;gap:6px;overflow-x:auto;padding:0 14px 10px;scrollbar-width:none}
.nv-chips button{flex:none;min-height:34px;padding:0 12px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:400 13px var(--font);cursor:pointer}
.nv-chips button:hover{border-color:var(--line2);background:var(--sunk)}
.nv-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px 12px;border-top:1px solid var(--line)}
.nv-form textarea{flex:1;resize:none;min-height:44px;max-height:120px;padding:11px 12px;border-radius:8px;border:1px solid var(--line2);background:var(--bg);color:var(--ink);font:16px/1.4 var(--font)}
.nv-send{width:44px;height:44px;flex:none;border-radius:8px;border:0;background:var(--btn);color:var(--btnInk);cursor:pointer;display:grid;place-items:center}
.nv-send:disabled{opacity:.3;cursor:default}
.nv-fine{padding:0 14px 8px;margin:0;font-size:11.5px;color:var(--ink3)}
@media(max-width:640px){.nv-panel{right:0;left:0;bottom:calc(63px + env(safe-area-inset-bottom));width:100%;height:calc(100vh - 150px);height:calc(100dvh - 150px);border-radius:14px 14px 0 0;border-width:1px 0;box-shadow:0 -12px 40px -20px rgba(0,0,0,.3)}}
@media print{.nv-panel{display:none!important}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

const page=location.pathname.endsWith('trip.html')?(location.hash.slice(1)||'tokyo'):null;
const CHIPS=page?['오늘 날씨 어때?','내일 쉬는 곳 있어?','비 오면 바꿀 일정은?','이 근처 아이 간식','카드 안 되는 곳?']
               :['아이들이랑 가기 좋은 도시는?','현지인 아침 어디가 좋아?','이자카야 고르는 법','이번 주 도쿄 날씨','다음 여행지 추천해줘'];

const root=document.createElement('div');
root.innerHTML=`
<section class="nv-panel" id="nvPanel" role="dialog" aria-label="나비 채팅" hidden>
 <div class="nv-head"><div class="nv-av">${navi({size:24,cls:'navi mini'})}</div><div><b>나비</b><small><i></i><span class="nv-mode">연결 확인 중</span></small></div><button class="nv-x" type="button" aria-label="닫기">×</button></div>
 <div class="nv-log" aria-live="polite"></div>
 <div class="nv-chips">${CHIPS.map(c=>`<button type="button">${E(c)}</button>`).join('')}</div>
 <p class="nv-fine">영업시간과 휴무는 바뀔 수 있어요. 기록에 없는 가게는 출발 전에 평점과 휴무를 한 번 더 확인하세요.</p>
 <form class="nv-form"><label for="nvIn" style="position:absolute;left:-9999px">질문</label><textarea id="nvIn" rows="1" placeholder="맛집, 동선, 휴무, 무엇이든" maxlength="500"></textarea>
 <button class="nv-send" type="submit" aria-label="보내기" disabled><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
</section>`;
document.body.appendChild(root);
const $=s=>root.querySelector(s);
const panel=$('.nv-panel'),log=$('.nv-log'),inp=$('textarea'),send=$('.nv-send');let opener=null;

/* 데이터와 컨텍스트 */
let ctxP=null;
function context(){
  if(ctxP)return ctxP;
  ctxP=(async()=>{
    const M=await getJSON('trips/index.json');const lines=[];const stops=[];
    for(const c of M.countries)for(const t of c.trips){
      const d=await getJSON(t.path);
      lines.push(`\n## ${c.name} ${t.city} (${t.nights})${t.id===page?' <- 지금 보고 있는 페이지':''}\n${d.lede||''}`);
      d.days.forEach((day,i)=>{lines.push(`### ${t.city} ${i+1}일차: ${day.title}`);
        day.stops.forEach(s=>{stops.push({...s,city:t.id,cityName:t.city,day:i+1});
          const cl=(s.closed||[]).length?` 휴무요일:${s.closed.map(n=>WD[n]).join(',')}`:'';
          lines.push(`- ${s.t} [${s.k}] ${s.n}${s.jp?' ('+s.jp+')':''}${s.hrs?' | '+s.hrs:''}${cl}${s.alt?' | 대안: '+s.alt:''} | ${s.note}`)})});
      (d.prep||[]).forEach(p=>lines.push(`* 팁 ${p.h}: ${p.p}`));
    }
    return {text:lines.join('\n'),stops,M}})();
  return ctxP}
const today=()=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'full'}).format(new Date());
/* 실시간 정보: 날씨(Open-Meteo, 키 없음)와 환율(계산기가 받아 둔 값). 1시간 저장 */
const WMO={0:'맑음',1:'대체로 맑음',2:'구름 조금',3:'흐림',45:'안개',48:'안개',51:'약한 이슬비',53:'이슬비',55:'강한 이슬비',61:'약한 비',63:'비',65:'강한 비',66:'어는 비',67:'어는 비',71:'약한 눈',73:'눈',75:'많은 눈',77:'싸락눈',80:'소나기',81:'소나기',82:'강한 소나기',85:'눈보라',86:'강한 눈보라',95:'뇌우',96:'우박 뇌우',99:'우박 뇌우'};
async function weather(ctx){
  const trips=ctx.M.countries.flatMap(c=>c.trips).filter(t=>t.lat&&t.lon&&(!page||t.id===page));
  if(!trips.length)return'';
  const key='wx-'+trips.map(t=>t.id).join(',');
  try{const c=JSON.parse(localStorage.getItem(key)||'null');if(c&&Date.now()-c.at<3600e3)return c.text}catch(e){}
  try{
    const u='https://api.open-meteo.com/v1/forecast?latitude='+trips.map(t=>t.lat).join(',')+'&longitude='+trips.map(t=>t.lon).join(',')+
      '&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=7';
    const r=await Promise.race([fetch(u),new Promise((_,no)=>setTimeout(()=>no(0),5000))]);if(!r.ok)throw 0;
    let j=await r.json();if(!Array.isArray(j))j=[j];
    const text=j.map((w,i)=>{const d=w.daily;const days=d.time.map((day,k)=>`${day} ${WMO[d.weather_code[k]]||'날씨 코드 '+d.weather_code[k]} 최고 ${Math.round(d.temperature_2m_max[k])}도 최저 ${Math.round(d.temperature_2m_min[k])}도 강수확률 ${d.precipitation_probability_max[k]??'?'}%`).join(' / ');
      return `- ${trips[i].city} 지금 ${Math.round(w.current.temperature_2m)}도 ${WMO[w.current.weather_code]||''}. 7일 예보: ${days}`}).join('\n');
    try{localStorage.setItem(key,JSON.stringify({at:Date.now(),text}))}catch(e){}
    return text}catch(e){return''}}
function fxLine(){try{const v=JSON.parse(localStorage.getItem('fx-JPY-KRW')||'null');if(v&&v.rate>0)return `- 환율: 1엔 = ${v.rate.toFixed(2)}원 (${v.manual?'사용자가 직접 넣은 값':v.date+' 기준'})`}catch(e){}return''}
async function live(ctx){const w=await weather(ctx),f=fxLine();
  return `\n# 실시간 정보 (사이트가 방금 받아온 값, 받은 시각 ${new Date().toLocaleString('ko-KR',{timeZone:'Asia/Tokyo'})} 일본 시간)\n${w||'- 날씨: 지금은 받아오지 못함'}\n${f||'- 환율: 아직 받아온 값 없음'}`}
function system(ctx,liveText=''){return `너는 "CKDH Travel Log"의 여행 고양이 "나비"다. 로컬 여행을 좋아하는 30대 부부와 두 아들(그중 6살은 포켓몬을 좋아함) 가족을 돕는다.
말투: 다정하지만 군더더기 없는 한국어 존댓말. 결론부터. 3~6문장 또는 짧은 목록. 엠대시와 가운데점 기호는 쓰지 않는다.
이 가족의 규칙: 첫날은 오전 8~10시 도착이라 점심부터 꽉 채움 / 화려한 식당 대신 동네 밥집, 구글 평점 4.0 이상만 / 이자카야는 여행당 하루 / 아침은 현지식 / 쇼핑은 하루에 몰아서 / 명소는 지나가는 길에만 / 동물원 제외.
답하는 법:
1) 아래 여행 기록에 있는 장소면 기록 기준으로, 몇 일차 몇 시인지 같이 말한다.
2) 기록에 없는 가게나 장소를 새로 추천할 때만 이름 뒤에 "(새로 찾은 곳)"을 붙이고, 실제로 있다고 확신하는 곳만 말하며, 마지막에 "가기 전에 평점과 휴무를 한 번 확인하세요"를 한 줄 붙인다.
3) 날씨, 환율처럼 지금 바뀌는 정보는 아래 "실시간 정보"에 있는 숫자만 그대로 쓰고, 출처처럼 "방금 받은 예보 기준"이라고 짧게 밝힌다. 거기 없으면 절대 지어내지 말고 "지금은 확인이 안 돼요"라고 한 뒤 확인할 곳(날씨는 tenki.jp나 날씨 앱)을 알려준다.
4) 영업시간, 가격, 휴무도 기록에 없으면 지어내지 않는다. 모르면 모른다고 한다.
오늘 날짜: ${today()} (서울 기준, 일본과 같은 시간대).
${page?`사용자는 지금 "${page}" 일정 페이지를 보고 있다. 질문에 도시가 없으면 이 도시 이야기로 본다.`:''}
${liveText}
# 가족 여행 기록${ctx.text}`}

/* 답변 백엔드 */
let mode=null,forceOff=false;
async function detect(){mode=forceOff?'offline':await CKDH_ai.mode();return mode}
function setMode(m){const t={claude:'Claude로 답해요',worker:'AI 연결됨',offline:'기록 검색 모드'}[m];$('.nv-mode').textContent=t;$('.nv-head i').classList.toggle('off',m==='offline')}

const hist=[];
async function answer(q,onText,signal){
  const m=await detect();setMode(m);const ctx=await context();
  if(m==='offline')return offline(q,ctx);
  return CKDH_ai.complete({system:system(ctx,await live(ctx)),messages:[...hist.slice(-8),{role:'user',content:q}],onText,signal})}
function offline(q,ctx){
  const want=[];const add=(re,fn)=>{if(re.test(q))want.push(fn)};
  add(/아침|조식|모닝/,s=>s.k==='food'&&s.t<'10:00');
  add(/아이|애|포켓몬|키즈|6살/,s=>s.k==='poke');
  add(/카페|커피|간식|디저트/,s=>s.k==='cafe');
  add(/이자카야|술|저녁/,s=>/이자카야/.test(s.n));
  add(/쇼핑|돈키|백화점|유니클로|다이소/,s=>s.k==='shop');
  add(/밥|맛집|점심|식당/,s=>s.k==='food'&&s.t>='10:00'&&!/이자카야/.test(s.n));
  add(/현금|카드/,s=>/현금/.test(s.hrs||''));
  const wdm=q.match(/([월화수목금토일])요일/);if(wdm)want.push(s=>(s.closed||[]).includes(WD.indexOf(wdm[1])));
  else if(/휴무|쉬는/.test(q))want.push(s=>(s.closed||[]).length);
  const words=q.replace(/[?？!.,]/g,' ').split(/\s+/).filter(w=>w.length>1);
  let list=ctx.stops.filter(s=>(!page||s.city===page||/도쿄|나고야|센다이|마쓰야마/.test(q))&&(want.length?want.some(f=>f(s)):words.some(w=>(s.n+s.note+(s.jp||'')).includes(w))));
  ['도쿄:tokyo','나고야:nagoya','센다이:sendai','마쓰야마:matsuyama'].forEach(p=>{const [k,v]=p.split(':');if(q.includes(k))list=list.filter(s=>s.city===v)});
  if(!list.length)return '기록 안에서는 딱 맞는 곳을 못 찾았어요. 지금은 AI 연결 전이라 기록 검색만 할 수 있어요. "아침", "카페", "월요일 휴무"처럼 물어보시면 바로 찾아 드려요.';
  return `기록에서 ${list.length}곳 찾았어요.\n`+list.slice(0,8).map(s=>`- **${s.cityName} ${s.day}일차 ${s.t}** ${s.n}${(s.closed||[]).length?` (${s.closed.map(n=>WD[n]).join(', ')} 휴무)`:''}`).join('\n')+(list.length>8?`\n그 밖에 ${list.length-8}곳 더 있어요.`:'')}

const md=t=>CKDH_ai.md(t);
function bubble(cls,html){const d=document.createElement('div');d.className='nv-m '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}

let busy=false,ctrl=null;
async function ask(q){
  q=q.trim();if(!q||busy)return;busy=true;send.disabled=true;
  bubble('me',E(q));const b=bubble('ai','<div class="nv-st">생각하는 중…</div><div class="nv-b"></div>');
  const body=b.querySelector('.nv-b'),st=b.querySelector('.nv-st');
  ctrl=new AbortController();
  try{const text=await answer(q,t=>{body.innerHTML=md(t);st.textContent='답하는 중…';log.scrollTop=log.scrollHeight},ctrl.signal);
    body.innerHTML=md(text);st.textContent=mode==='offline'?'기록 검색 결과':'답변 완료';
    hist.push({role:'user',content:q},{role:'assistant',content:text})}
  catch(e){st.textContent='';const c=e&&e.code;
    body.innerHTML=md(c==='not_granted'?'AI 사용이 허용되지 않아서 기록 검색으로 바꿀게요. 한 번 더 물어봐 주세요.':CKDH_ai.errText(e));
    if(c==='not_granted'){forceOff=true;mode='offline';setMode(mode)}}
  busy=false;send.disabled=!inp.value.trim()}

function open(q){opener=document.activeElement;panel.hidden=false;document.dispatchEvent(new CustomEvent('nv:state',{detail:true}));
  if(!log.children.length){bubble('ai',md(page?'이 일정 안에서 휴무, 대안, 근처 밥집까지 물어보세요. 기록에 없는 건 따로 표시해서 알려 드려요.':'여행 기록을 다 외우고 있는 나비예요. 맛집, 아침, 동선, 휴무 무엇이든 물어보세요.'));detect().then(setMode)}
  if(q)ask(q);else setTimeout(()=>inp.focus(),50)}
function close(){panel.hidden=true;document.dispatchEvent(new CustomEvent('nv:state',{detail:false}));ctrl?.abort();if(opener&&opener.focus)opener.focus()}
$('.nv-x').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close()});
$('.nv-chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent)});
inp.addEventListener('input',()=>{send.disabled=busy||!inp.value.trim();inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px'});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();($('.nv-form').requestSubmit?$('.nv-form').requestSubmit():send.click())}});
$('.nv-form').addEventListener('submit',e=>{e.preventDefault();const q=inp.value;inp.value='';inp.style.height='';ask(q)});
window.CKDH_chat={open,close,toggle:q=>panel.hidden?open(q):close()};
})();
