/* CKDH Travel Log: 우하단 나비 채팅
   답변 경로 (위에서부터 되는 것 하나만 씀)
   1) claude.ai 아티팩트 안: Claude (sample capability)
   2) GitHub Pages: <meta name="ckdh-ai-endpoint"> 에 적은 Cloudflare Worker (Gemini 무료 키)
   3) 둘 다 없으면: 기록 안에서 키워드로 찾아 주는 오프라인 모드 */
(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
.nv-fab{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:60;width:66px;height:66px;border-radius:50%;border:0;padding:0;background:#121211;box-shadow:0 14px 34px -10px rgba(0,0,0,.45);cursor:pointer;display:grid;place-items:center;transition:transform .2s}
.nv-fab:hover{transform:translateY(-2px)}
.nv-fab svg{margin-top:6px}
.nv-fab .nv-dot{position:absolute;right:4px;top:4px;width:12px;height:12px;border-radius:50%;background:#ff5a1f;border:2px solid #121211}
.nv-tip{position:fixed;right:92px;bottom:34px;z-index:60;background:var(--bg,#fff);color:var(--ink,#121211);border:1px solid var(--line,#e7e6e1);border-radius:14px 14px 4px 14px;padding:9px 14px;font:500 14px Geist,"Noto Sans KR",sans-serif;box-shadow:0 10px 30px -12px rgba(0,0,0,.25);white-space:nowrap}
.nv-panel{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:96px;z-index:61;width:min(400px,calc(100vw - 36px));height:min(600px,calc(100vh - 130px));height:min(600px,calc(100dvh - 130px));display:flex;flex-direction:column;background:#121211;color:#ecece6;border-radius:22px;box-shadow:0 30px 80px -20px rgba(0,0,0,.55);overflow:hidden;font:15px/1.6 Geist,"Noto Sans KR",sans-serif;word-break:keep-all;overflow-wrap:break-word}
.nv-panel[hidden]{display:none}
.nv-head{display:flex;align-items:center;gap:10px;padding:14px 14px 12px 16px;border-bottom:1px solid #262624}
.nv-head .nv-av{width:38px;height:38px;border-radius:50%;background:#1f1f1d;display:grid;place-items:center;overflow:hidden;flex:none}
.nv-head b{display:block;font-size:15px}.nv-head small{display:block;font-size:12.5px;color:#9c9b94}
.nv-head small i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#3fd1c1;margin-right:6px;vertical-align:1px}
.nv-head small i.off{background:#ffc23d}
.nv-x{margin-left:auto;width:44px;height:44px;border-radius:12px;border:0;background:transparent;color:#cfcfc8;font-size:22px;cursor:pointer}
.nv-x:hover{background:#1f1f1d}
.nv-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px;overscroll-behavior:contain}
.nv-m{max-width:88%}
.nv-m.me{align-self:flex-end;background:#2a2a27;border-radius:16px 16px 4px 16px;padding:9px 14px}
.nv-m.ai{align-self:flex-start}
.nv-m.ai .nv-st{font-size:12.5px;color:#9c9b94;margin-bottom:4px}
.nv-m.ai p{margin:0 0 8px}.nv-m.ai p:last-child{margin:0}
.nv-m.ai ul{margin:4px 0 8px;padding-left:18px}.nv-m.ai li{margin-bottom:4px}
.nv-m.ai a{color:#ff9b73}
.nv-m.ai strong{color:#fff}
.nv-chips{display:flex;gap:6px;overflow-x:auto;padding:0 16px 10px;scrollbar-width:none}
.nv-chips button{flex:none;min-height:36px;padding:0 13px;border-radius:999px;border:1px solid #33332f;background:#1b1b19;color:#e4e4dd;font:500 13.5px Geist,"Noto Sans KR",sans-serif;cursor:pointer}
.nv-chips button:hover{border-color:#ff8a5c}
.nv-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px 12px;border-top:1px solid #262624}
.nv-form textarea{flex:1;resize:none;min-height:46px;max-height:120px;padding:12px 14px;border-radius:14px;border:1px solid #33332f;background:#1b1b19;color:#fff;font:16px/1.4 Geist,"Noto Sans KR",sans-serif}
.nv-form textarea:focus{outline:2px solid #ff5a1f;outline-offset:0;border-color:transparent}
.nv-send{width:46px;height:46px;flex:none;border-radius:14px;border:0;background:#ff5a1f;color:#fff;cursor:pointer;display:grid;place-items:center}
.nv-send:disabled{opacity:.4;cursor:default}
.nv-fine{padding:0 16px 10px;font-size:11.5px;color:#7d7c76}
.nv-fab:focus-visible,.nv-x:focus-visible,.nv-send:focus-visible,.nv-chips button:focus-visible{outline:3px solid #ff5a1f;outline-offset:3px}
@media(max-width:600px){.nv-panel{right:0;left:0;bottom:0;width:100%;height:min(88vh,720px);height:min(88dvh,720px);border-radius:22px 22px 0 0}.nv-tip{display:none}}
@media print{.nv-fab,.nv-tip,.nv-panel{display:none!important}}
@media(prefers-reduced-motion:reduce){.nv-fab{transition:none}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);

const page=location.pathname.endsWith('trip.html')?(location.hash.slice(1)||'tokyo'):null;
const CHIPS=page?['내일 쉬는 곳 있어?','비 오면 바꿀 일정은?','이 근처 아이 간식','카드 안 되는 곳?','다음 날 아침 어디서 먹어?']
               :['6살이랑 가기 좋은 도시는?','현지인 아침 어디가 좋아?','이자카야 고르는 법','일본 포켓몬센터 다 알려줘','다음 여행지 추천해줘'];

const root=document.createElement('div');
root.innerHTML=`
<button class="nv-fab" type="button" aria-label="나비에게 여행 질문하기" aria-expanded="false" aria-controls="nvPanel">${navi({size:58,cls:'navi mini'})}<span class="nv-dot" aria-hidden="true"></span></button>
<div class="nv-tip" role="status">나비에게 물어보세요</div>
<section class="nv-panel" id="nvPanel" role="dialog" aria-label="나비 채팅" hidden>
 <div class="nv-head"><div class="nv-av">${navi({size:38,cls:'navi mini'})}</div><div><b>나비</b><small><i></i><span class="nv-mode">연결 확인 중</span></small></div><button class="nv-x" type="button" aria-label="닫기">×</button></div>
 <div class="nv-log" aria-live="polite"></div>
 <div class="nv-chips">${CHIPS.map(c=>`<button type="button">${E(c)}</button>`).join('')}</div>
 <p class="nv-fine">영업시간과 휴무는 바뀔 수 있어요. 기록에 없는 가게는 출발 전에 평점과 휴무를 한 번 더 확인하세요.</p>
 <form class="nv-form"><label for="nvIn" style="position:absolute;left:-9999px">질문</label><textarea id="nvIn" rows="1" placeholder="맛집, 동선, 휴무, 무엇이든" maxlength="500"></textarea>
 <button class="nv-send" type="submit" aria-label="보내기" disabled><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
</section>`;
document.body.appendChild(root);
const $=s=>root.querySelector(s);
const fab=$('.nv-fab'),panel=$('.nv-panel'),log=$('.nv-log'),inp=$('textarea'),send=$('.nv-send'),tip=$('.nv-tip');
let seen=false;try{seen=localStorage.getItem('nv-seen')==='1'}catch(e){}
if(seen)tip.remove();else setTimeout(()=>tip.remove(),6000);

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
function system(ctx){return `너는 "CKDH Travel Log"의 여행 고양이 "나비"다. 6살 포켓몬 좋아하는 아이와 로컬 여행을 좋아하는 30대 부부 가족을 돕는다.
말투: 다정하지만 군더더기 없는 한국어 존댓말. 결론부터. 3~6문장 또는 짧은 목록. 엠대시와 가운데점 기호는 쓰지 않는다.
이 가족의 규칙: 첫날은 오전 8~10시 도착이라 점심부터 꽉 채움 / 화려한 식당 대신 동네 밥집, 구글 평점 4.0 이상만 / 이자카야는 여행당 하루 / 아침은 현지식 / 쇼핑은 하루에 몰아서 / 명소는 지나가는 길에만 / 동물원 제외.
답하는 순서: 1) 아래 기록에 있으면 기록 기준으로, 일차와 시간을 같이 말한다. 2) 기록에 없는 걸 추천할 땐 "기록 밖 추천"이라고 밝히고, 실제로 있는 가게라고 확신할 때만 이름을 대며, 평점과 휴무는 출발 전에 확인하라고 한 줄 붙인다. 모르면 모른다고 한다.
영업시간, 가격, 휴무는 지어내지 않는다. 오늘 날짜: ${today()} (서울 기준).
${page?`사용자는 지금 "${page}" 일정 페이지를 보고 있다. 질문에 도시가 없으면 이 도시 이야기로 본다.`:''}
# 가족 여행 기록${ctx.text}`}

/* 답변 백엔드 */
let mode=null,forceOff=false;
async function detect(){mode=forceOff?'offline':await CKDH_ai.mode();return mode}
function setMode(m){const t={claude:'Claude로 답해요',worker:'AI 연결됨',offline:'기록 검색 모드'}[m];$('.nv-mode').textContent=t;$('.nv-head i').classList.toggle('off',m==='offline')}

const hist=[];
async function answer(q,onText,signal){
  const m=await detect();setMode(m);const ctx=await context();
  if(m==='offline')return offline(q,ctx);
  return CKDH_ai.complete({system:system(ctx),messages:[...hist.slice(-8),{role:'user',content:q}],onText,signal})}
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

function open(q){panel.hidden=false;fab.setAttribute('aria-expanded','true');tip.remove();try{localStorage.setItem('nv-seen','1')}catch(e){}
  if(!log.children.length){bubble('ai',md(page?'이 일정 안에서 휴무, 대안, 근처 밥집까지 물어보세요. 기록에 없는 건 따로 표시해서 알려 드려요.':'여행 기록을 다 외우고 있는 나비예요. 맛집, 아침, 동선, 휴무 무엇이든 물어보세요.'));detect().then(setMode)}
  if(q)ask(q);else setTimeout(()=>inp.focus(),50)}
function close(){panel.hidden=true;fab.setAttribute('aria-expanded','false');ctrl?.abort();fab.focus()}
fab.addEventListener('click',()=>panel.hidden?open():close());
$('.nv-x').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close()});
$('.nv-chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent)});
inp.addEventListener('input',()=>{send.disabled=busy||!inp.value.trim();inp.style.height='auto';inp.style.height=Math.min(inp.scrollHeight,120)+'px'});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();($('.nv-form').requestSubmit?$('.nv-form').requestSubmit():send.click())}});
$('.nv-form').addEventListener('submit',e=>{e.preventDefault();const q=inp.value;inp.value='';inp.style.height='';ask(q)});
window.CKDH_chat={open};
})();
