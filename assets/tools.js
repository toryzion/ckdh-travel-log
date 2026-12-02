/* CKDH Travel Log 여행 도구: 환율과 면세 계산기, 비상 카드
   나라별 값(통화, 세율, 긴급번호, 회화)은 trips/index.json 의 나라 항목에서 읽음 */
window.CKDH_tools=(()=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
.tk-d button:focus-visible,.tk-d a:focus-visible,.tk-form input:focus-visible,.tk-form textarea:focus-visible,.tk-rate input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
dialog.tk-d{border:1px solid var(--line2);padding:0;margin:auto;width:min(460px,100vw);max-height:min(88vh,760px);border-radius:12px;background:var(--surface);color:var(--ink2);box-shadow:0 30px 80px -30px rgba(0,0,0,.45);font:14.5px/1.6 var(--font);word-break:keep-all;overflow-wrap:break-word}
dialog.tk-d::backdrop{background:rgba(20,20,18,.32)}
.tk-in{display:flex;flex-direction:column;max-height:min(88vh,760px)}
.tk-h{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 18px;border-bottom:1px solid var(--line)}
.tk-h h2{margin:0;font-size:15px;font-weight:500;color:var(--ink);letter-spacing:-.01em}
.tk-h .mono{margin-left:4px}
.tk-x{margin-left:auto;width:40px;height:40px;border-radius:8px;border:0;background:transparent;color:var(--ink2);font-size:20px;cursor:pointer}
.tk-x:hover{background:var(--sunk)}
.tk-b{overflow-y:auto;padding:18px;overscroll-behavior:contain}
.tk-amt{display:flex;align-items:center;gap:8px;border:1px solid var(--line2);border-radius:10px;padding:4px 16px;background:var(--bg)}
.tk-amt:focus-within{border-color:var(--ink)}
.tk-amt span{font:400 24px var(--font);color:var(--ink3)}
.tk-amt input{flex:1;min-width:0;border:0;background:transparent;color:var(--ink);font:500 32px var(--font);letter-spacing:-.02em;padding:6px 0;outline:none;font-variant-numeric:tabular-nums}
.tk-chips{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0 0}
.tk-chips button{min-height:34px;padding:0 10px;border-radius:7px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:400 13px var(--font);font-variant-numeric:tabular-nums;cursor:pointer}
.tk-seg{display:flex;gap:2px;margin:12px 0 0;padding:3px;background:var(--sunk);border-radius:8px}
.tk-seg button{flex:1;min-height:36px;border-radius:6px;border:0;background:transparent;color:var(--ink2);font:500 13px var(--font);cursor:pointer;padding:0 8px}
.tk-seg button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.tk-out{margin:16px 0 0;border-top:1px solid var(--line)}
.tk-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:11px 0;border-bottom:1px solid var(--line)}
.tk-row small{color:var(--ink2);font-size:13.5px}.tk-row b{font:500 17px var(--font);color:var(--ink);font-variant-numeric:tabular-nums;text-align:right}
.tk-row.big b{font-size:26px;letter-spacing:-.02em}
.tk-refund{margin:14px 0 0;padding:12px 14px;border-radius:8px;font-size:13.5px;background:var(--sunk);color:var(--ink2)}
.tk-refund.ok{background:color-mix(in srgb,var(--ok) 12%,transparent);color:var(--ink)}.tk-refund b{font-weight:600}
.tk-rate{margin:12px 0 0;font-size:12.5px;color:var(--ink3)}
.tk-rate details{margin-top:6px}.tk-rate summary{cursor:pointer;min-height:32px;display:inline-flex;align-items:center;color:var(--ink2)}
.tk-rate input{width:110px;min-height:38px;margin-left:8px;padding:0 10px;border-radius:7px;border:1px solid var(--line2);background:var(--bg);color:var(--ink);font:500 16px var(--font)}
.tk-sec{margin:0 0 22px}.tk-sec h3{margin:0 0 8px;font:11px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink3);font-weight:400}
.tk-show{border:1px solid var(--line2);border-radius:10px;padding:16px;background:var(--bg)}
.tk-show .say{font-size:14px;color:var(--ink2)}.tk-show .nm{font-size:20px;font-weight:600;color:var(--ink);margin:6px 0 2px}.tk-show .ad{font-size:17px;font-weight:500;color:var(--ink);line-height:1.45}
.tk-show .empty{margin:0;color:var(--ink2);font-size:14px}
.tk-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.tk-btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 14px;border-radius:7px;border:0;background:var(--sunk);color:var(--ink);font:500 14px var(--font);text-decoration:none;cursor:pointer}
.tk-btn.pri{background:var(--btn);color:var(--btnInk)}
.tk-form{display:grid;gap:10px;margin-top:14px}
.tk-form[hidden]{display:none}
.tk-form label{display:grid;gap:4px;font-size:12.5px;color:var(--ink3)}
.tk-form input,.tk-form textarea{min-height:44px;padding:10px 12px;border-radius:7px;border:1px solid var(--line2);background:var(--surface);color:var(--ink);font:400 16px "Noto Sans JP",var(--font)}
.tk-tel{border-top:1px solid var(--line)}
.tk-tel a{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:8px 2px;border-bottom:1px solid var(--line);text-decoration:none}
.tk-tel a b{display:block;font-size:15px;font-weight:500;color:var(--ink)}.tk-tel a small{color:var(--ink3);font-size:12.5px}
.tk-tel a span.n{font:500 16px var(--mono);color:var(--ink);white-space:nowrap}
.tk-tel a.hot span.n{color:var(--warn)}
.tk-ph{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.tk-ph button{text-align:left;min-height:64px;padding:10px 12px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink2);cursor:pointer;font:400 12.5px var(--font)}
.tk-ph button span{display:block;margin-top:2px;font:500 14.5px "Noto Sans JP",var(--font);color:var(--ink)}
.tk-full{position:fixed;inset:0;z-index:100;background:#fff;color:#111;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:32px max(24px,env(safe-area-inset-left));text-align:center}
.tk-full .j{font:600 clamp(30px,8vw,64px)/1.3 "Noto Sans JP",var(--font);word-break:normal;overflow-wrap:anywhere}
.tk-full .k{font-size:16px;color:#555}
.tk-full button{align-self:center;min-height:48px;padding:0 28px;border-radius:8px;border:0;background:#111;color:#fff;font:500 16px var(--font);cursor:pointer}
.tk-tabs{display:flex;gap:2px;margin:12px 18px 0;padding:3px;background:var(--sunk);border-radius:8px}
.tk-tabs button{flex:1;min-height:36px;border-radius:6px;border:0;background:transparent;color:var(--ink2);font:500 13.5px var(--font);cursor:pointer}
.tk-tabs button[aria-selected=true]{background:var(--surface);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.tr-pane[hidden]{display:none}
.tr-mics{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tr-mic{min-height:96px;border-radius:10px;border:1px solid var(--line2);background:var(--surface);color:var(--ink);font:500 15px var(--font);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px}
.tr-mic small{font-weight:400;color:var(--ink3);font-size:12px}
.tr-mic.me{background:var(--btn);color:var(--btnInk);border-color:var(--btn)}.tr-mic.me small{color:inherit;opacity:.6}
.tr-mic.on{outline:3px solid color-mix(in srgb,var(--accent) 45%,transparent);outline-offset:0;animation:trPulse 1.2s ease-in-out infinite}
@keyframes trPulse{50%{outline-color:transparent}}
@media(prefers-reduced-motion:reduce){.tr-mic.on{animation:none}}
.tr-mic:disabled{opacity:.4;cursor:default}
.tr-live{min-height:22px;margin:10px 2px 0;font-size:14px;color:var(--ink)}
.tr-note{font-size:12.5px;color:var(--ink3);margin:4px 2px 0}
.tr-text textarea{width:100%;min-height:96px;padding:12px;border-radius:8px;border:1px solid var(--line2);background:var(--bg);color:var(--ink);font:400 16px var(--font);resize:vertical;margin-top:10px}
.tr-photo{display:grid;border-top:1px solid var(--line)}
.tr-photo label{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:58px;padding:10px 2px;border-bottom:1px solid var(--line);cursor:pointer;font-weight:500;color:var(--ink)}
.tr-photo label small{font-weight:400;color:var(--ink3);font-size:12.5px;text-align:right}
.tr-photo label:focus-within{outline:2px solid var(--ink);outline-offset:2px}
.tr-photo input{position:absolute;width:1px;height:1px;opacity:0}
.tr-log{display:flex;flex-direction:column;gap:8px;margin-top:16px}
.tr-c{border-radius:10px;padding:12px 14px;background:var(--bg);border:1px solid var(--line)}
.tr-c.mine{border-left:3px solid var(--d1)}.tr-c.theirs{border-left:3px solid var(--d2)}
.tr-c .src{font-size:12.5px;color:var(--ink3)}
.tr-c .dst{font-size:19px;font-weight:500;color:var(--ink);line-height:1.45;margin-top:4px}
.tr-c .rd{font-size:13.5px;color:var(--ink2);margin-top:2px}
.tr-c .nt{font-size:12.5px;color:var(--ink2);margin-top:6px}
.tr-c .tr-a{display:flex;gap:4px;margin-top:8px;flex-wrap:wrap}
.tr-c .tr-a button{min-height:34px;padding:0 10px;border-radius:7px;border:0;background:var(--sunk);color:var(--ink);font:500 12.5px var(--font);cursor:pointer}
.tr-c img{max-width:100%;max-height:160px;border-radius:7px;display:block;margin-bottom:8px}
.tr-c .md{color:var(--ink)}.tr-c .md p{margin:0 0 6px}.tr-c .md ul{margin:4px 0 8px;padding-left:18px}.tr-c .md li{margin-bottom:3px}
.tr-c.wait .dst{color:var(--ink3);font-size:14px;font-weight:400}
.tr-c.err .dst{color:var(--warn);font-size:14px;font-weight:400}
@media(max-width:640px){dialog.tk-d{width:100vw;max-width:100vw;margin:auto 0 0;border-radius:14px 14px 0 0;border-width:1px 0 0;max-height:92vh}.tk-in{max-height:92vh}}`;

let C,T,rate=null,inited=false;
const fmt=n=>Math.round(+(+n).toFixed(4)).toLocaleString('ko-KR');
const FXK=()=>'fx-'+C.currency+'-KRW';

/* 환율: open.er-api 먼저, 실패하면 frankfurter. 받은 값은 저장해 두고 오프라인에서 씀 */
function loadRate(){try{const v=JSON.parse(localStorage.getItem(FXK())||'null');if(v&&v.rate>0)rate=v}catch(e){}}
async function fetchRate(force){
  if(!force&&rate&&(rate.manual||Date.now()-rate.at<6*3600e3))return;
  const tries=[
    async()=>{const j=await (await fetch('https://open.er-api.com/v6/latest/'+C.currency)).json();if(j.result!=='success'||!(j.rates&&j.rates.KRW>0))throw 0;return{rate:j.rates.KRW,date:new Date(j.time_last_update_unix*1000).toISOString().slice(0,10)}},
    async()=>{const j=await (await fetch('https://api.frankfurter.dev/v1/latest?base='+C.currency+'&symbols=KRW')).json();if(!(j.rates&&j.rates.KRW>0))throw 0;return{rate:j.rates.KRW,date:j.date}}];
  for(const f of tries){try{const r=await Promise.race([f(),new Promise((_,no)=>setTimeout(()=>no(0),6000))]);
    rate={...r,at:Date.now()};try{localStorage.setItem(FXK(),JSON.stringify(rate))}catch(e){}calc();return}catch(e){}}
  calc()}

let mode='incl',reduced=false;
function calc(){
  const d=document.getElementById('tkCalc');if(!d)return;
  const raw=+(d.querySelector('#tkAmt').value.replace(/[^\d.]/g,''))||0;
  const tr=(reduced?C.tax.reduced:C.tax.rate)/100;
  const incl=mode==='incl'?raw:raw*(1+tr);
  const excl=incl/(1+tr);
  const r=rate&&rate.rate;
  const set=(id,v)=>{d.querySelector(id).textContent=v};
  set('#tkPay',C.symbol+fmt(incl));
  set('#tkKrw',r?'₩'+fmt(incl*r):'환율 대기 중');
  set('#tkCard',r?'₩'+fmt(incl*r*1.015):'');
  const rf=d.querySelector('#tkRefund');
  if(!raw){rf.className='tk-refund';rf.innerHTML='금액을 넣으면 면세 환급 대상인지 알려 드려요.'}
  else if(excl>=C.tax.refundMin){const back=incl-excl;
    rf.className='tk-refund ok';rf.innerHTML=`<b>면세 환급 대상</b>이에요. 돌려받을 세금은 최대 ${C.symbol}${fmt(back)}${r?` (₩${fmt(back*r)})`:''}. 환급 대행 수수료만큼 덜 받을 수 있어요.`}
  else{rf.className='tk-refund';rf.innerHTML=`같은 가게에서 같은 날 세전 ${C.symbol}${fmt(C.tax.refundMin)} 이상이면 환급 대상이에요. ${C.symbol}${fmt(Math.ceil(+((C.tax.refundMin-excl)*(1+tr)).toFixed(4)))} 더 사면 돼요.`}
  const rl=d.querySelector('#tkRateLine');
  rl.textContent=r?`1${C.symbol==='¥'?'엔':C.currency} = ${r.toFixed(2)}원, ${rate.manual?'직접 입력한 환율':rate.date+' 기준'}. 카드 결제는 해외 결제 수수료 약 1.5%를 더한 추정치예요.`:'환율을 아직 못 받았어요. 인터넷이 연결되면 자동으로 받고, 아래에서 직접 넣을 수도 있어요.'}

function calcDialog(){
  return `<dialog class="tk-d" id="tkCalc" aria-labelledby="tkCalcT"><div class="tk-in">
  <div class="tk-h"><h2 id="tkCalcT">환율과 면세 계산기</h2><button class="tk-x" type="button" aria-label="닫기" data-close>×</button></div>
  <div class="tk-b">
   <label class="tk-amt" for="tkAmt"><span aria-hidden="true">${E(C.symbol)}</span><input id="tkAmt" inputmode="decimal" autocomplete="off" placeholder="가격표 금액" aria-label="현지 가격"></label>
   <div class="tk-chips" id="tkQuick">${[500,1000,3000,5000,10000,30000].map(v=>`<button type="button" data-v="${v}">${E(C.symbol)}${v.toLocaleString()}</button>`).join('')}<button type="button" data-v="0">지우기</button></div>
   <div class="tk-seg" role="group" aria-label="가격표 표시 방식"><button type="button" data-m="incl" aria-pressed="true">세금 포함 (税込)</button><button type="button" data-m="excl" aria-pressed="false">세금 별도 (税抜)</button></div>
   <div class="tk-seg" role="group" aria-label="세율"><button type="button" data-r="0" aria-pressed="true">일반 ${C.tax.rate}%</button><button type="button" data-r="1" aria-pressed="false">음식, 음료 ${C.tax.reduced}%</button></div>
   <div class="tk-out">
    <div class="tk-row"><small>실제로 내는 돈</small><b id="tkPay"></b></div>
    <div class="tk-row big"><small>원화 (기준 환율)</small><b id="tkKrw"></b></div>
    <div class="tk-row"><small>신용카드 청구 예상</small><b id="tkCard"></b></div>
   </div>
   <div class="tk-refund" id="tkRefund"></div>
   <div class="tk-rate"><span id="tkRateLine"></span>
    <details><summary>환율 직접 넣기</summary><label>1${E(C.symbol)}당 원<input id="tkManual" inputmode="decimal" placeholder="예: 8.5"></label> <button class="tk-btn" type="button" id="tkManualSet">적용</button> <button class="tk-btn" type="button" id="tkAuto">자동 환율로</button></details>
   </div>
  </div></div></dialog>`}

/* 비상 카드: 숙소 정보는 이 기기에만 저장 */
const HK=()=>'trip-'+T.id+'-hotel';
const getHotel=()=>{try{return JSON.parse(localStorage.getItem(HK())||'null')||{}}catch(e){return{}}};
function sosBody(){const h=getHotel();
  const has=h.name||h.addr;
  return `<section class="tk-sec"><h3>숙소로 돌아가기, 택시 기사님께 보여주기</h3>
   <div class="tk-show">${has?`<div class="say" lang="ja">${E(C.phrases[0].jp)}</div><div class="nm" lang="ja">${E(h.name||'')}</div><div class="ad" lang="ja">${E(h.addr||'')}</div>${h.tel?`<div class="say">${E(h.tel)}</div>`:''}`:'<p class="empty">숙소 이름과 현지어 주소를 넣어 두면, 길을 잃거나 택시를 탈 때 크게 띄워 보여줄 수 있어요. 예약 확인 메일에 있는 주소를 그대로 붙여 넣으세요.</p>'}
   <div class="tk-btns">${has?`<button class="tk-btn pri" type="button" id="tkShow">크게 보여주기</button>${h.tel?`<a class="tk-btn" href="tel:${E(h.tel.replace(/[^\d+]/g,''))}">숙소에 전화</a>`:''}`:''}<button class="tk-btn" type="button" id="tkEdit">${has?'숙소 정보 고치기':'숙소 정보 넣기'}</button></div>
   <form class="tk-form" id="tkHotel" hidden>
    <label>숙소 이름 (현지어)<input name="name" value="${E(h.name||'')}" autocomplete="off" lang="ja"></label>
    <label>주소 (현지어)<textarea name="addr" rows="2" lang="ja">${E(h.addr||'')}</textarea></label>
    <label>숙소 전화번호<input name="tel" value="${E(h.tel||'')}" inputmode="tel" autocomplete="off"></label>
    <div class="tk-btns"><button class="tk-btn pri" type="submit">저장</button><button class="tk-btn" type="button" id="tkCancel">취소</button></div>
    <p style="margin:0;font-size:13px;color:var(--ink3)">이 휴대폰에만 저장되고 어디에도 보내지 않아요.</p>
   </form></section>
  <section class="tk-sec"><h3>긴급 전화</h3><div class="tk-tel">${C.emergency.map((x,i)=>`<a class="${i<2?'hot':''}" href="tel:${E(x.tel.replace(/[^\d+]/g,''))}"><div><b>${E(x.n)}</b><small>${E(x.d)}</small></div><span class="n">${E(x.tel)}</span></a>`).join('')}</div></section>
  <section class="tk-sec" style="margin:0"><h3>눌러서 크게 보여주기</h3><div class="tk-ph">${C.phrases.map((p,i)=>`<button type="button" data-p="${i}">${E(p.ko)}<span lang="${E(C.lang)}">${E(p.jp)}</span></button>`).join('')}</div></section>`}
function sosDialog(){return `<dialog class="tk-d" id="tkSos" aria-labelledby="tkSosT"><div class="tk-in">
  <div class="tk-h"><h2 id="tkSosT">비상 카드</h2><button class="tk-x" type="button" aria-label="닫기" data-close>×</button></div>
  <div class="tk-b" id="tkSosB"></div></div></dialog>`}
function full(j,k){const f=document.createElement('div');f.className='tk-full';f.setAttribute('role','dialog');f.setAttribute('aria-label','크게 보기');
  f.innerHTML=`<div class="j" lang="${E(C.lang)}">${j}</div>${k?`<div class="k">${k}</div>`:''}<button type="button">닫기</button>`;
  const host=[...document.querySelectorAll('dialog.tk-d')].find(d=>d.open);(host||document.body).appendChild(f);
  const b=f.querySelector('button');b.focus();const close=()=>f.remove();b.addEventListener('click',close);
  f.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close()}})}
function wireSos(){
  const b=document.getElementById('tkSosB');b.innerHTML=sosBody();
  const form=b.querySelector('#tkHotel');
  b.querySelector('#tkEdit').addEventListener('click',()=>{form.hidden=false;form.querySelector('input').focus()});
  b.querySelector('#tkCancel').addEventListener('click',()=>{form.hidden=true});
  form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);
    const h={name:String(f.get('name')||'').trim(),addr:String(f.get('addr')||'').trim(),tel:String(f.get('tel')||'').trim()};
    try{localStorage.setItem(HK(),JSON.stringify(h))}catch(err){}wireSos()});
  const sh=b.querySelector('#tkShow');if(sh)sh.addEventListener('click',()=>{const h=getHotel();
    full(`${E(C.phrases[0].jp)}<br><br>${E(h.name||'')}<br>${E(h.addr||'').replace(/\n/g,'<br>')}`,h.tel?E(h.tel):'')});
  b.querySelector('.tk-ph').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const p=C.phrases[+x.dataset.p];full(E(p.jp),E(p.ko))})}


/* 번역기: 대화(말하기), 글자, 사진 */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canTTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function speak(text,lang){if(!canTTS||!text)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.92;
  const v=speechSynthesis.getVoices().find(x=>x.lang&&x.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
let rec=null;
function stopListen(){if(rec){try{rec.stop()}catch(e){}}}
function listen(lang,onLive){return new Promise((ok,no)=>{
  const r=new SR();rec=r;r.lang=lang;r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  let fin='',done=false;const end=f=>{if(done)return;done=true;rec=null;f()};
  r.onresult=e=>{let live='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)fin+=x[0].transcript;else live+=x[0].transcript}onLive(fin+live)};
  r.onerror=e=>end(()=>no({code:e.error==='not-allowed'||e.error==='service-not-allowed'?'mic_denied':e.error==='no-speech'?'no_speech':'mic_error'}));
  r.onend=()=>end(()=>ok(fin.trim()));
  try{r.start()}catch(e){end(()=>no({code:'mic_error'}))}})}
const L=()=>({ko:{code:'ko',name:'한국어',speech:'ko-KR'},fo:{code:C.lang,name:C.langName||C.lang,speech:C.speech||C.lang}});
function trSystem(toForeign){const l=L();
  return `너는 가족 여행 통역사다. 부부와 어린 두 아들이 ${l.fo.name}를 쓰는 나라를 여행 중이고, 가게 직원, 택시 기사, 호텔 직원과 짧게 대화하는 상황이 많다.
입력 문장을 ${toForeign?`한국어에서 ${l.fo.name}로`:`${l.fo.name}에서 한국어로`} 자연스럽고 공손한 회화체로 번역해라. 뜻을 바꾸거나 덧붙이지 마라.
JSON 하나만 출력: {"t":"번역문","r":"${toForeign?'번역문을 한국 사람이 그대로 읽을 수 있게 한글로 적은 발음':''}","n":"오해할 만한 점이나 꼭 알아야 할 문화 팁이 있으면 한 줄, 없으면 빈 문자열"}
엠대시와 가운데점 기호는 쓰지 마라.`}
const PHOTO={
 menu:{t:'메뉴판',p:'사진은 식당 메뉴판이다. 한국어로 정리해라.\n1) 메뉴: "- **한국어 이름** (원문) 가격, 한 줄 설명" 형식으로 최대 15개. 매운 것, 날것(회, 날달걀), 술, 갑각류나 견과류가 들어간 것은 괄호로 표시.\n2) **아이 추천**: 6살과 더 어린 아이가 먹기 좋은 메뉴 2~3개와 이유 한 줄.\n3) **주문 문장**: 직원에게 보여줄 현지어 문장 한 줄과 한글 발음.\n읽기 어려운 글자는 추측하지 말고 "읽기 어려움"이라고 써라. 엠대시와 가운데점 기호는 쓰지 마라.'},
 sign:{t:'안내문',p:'사진은 가게나 역의 안내문, 표지판이다. 여행자에게 필요한 핵심만 한국어로 3줄 이내: 영업시간, 휴무, 결제 방법(현금만 등), 금지나 주의사항, 줄 서는 방법 중 해당되는 것만. 그 아래에 원문을 아주 짧게 번역. 엠대시와 가운데점 기호는 쓰지 마라.'},
 plain:{t:'번역',p:'사진 속 글자를 한국어로 번역해라. 줄 순서대로 "원문 → 번역" 형식, 길면 핵심만. 엠대시와 가운데점 기호는 쓰지 마라.'}};
function trDialog(){const l=L();return `<dialog class="tk-d" id="tkTr" aria-labelledby="tkTrT"><div class="tk-in">
  <div class="tk-h"><h2 id="tkTrT">번역</h2><button class="tk-x" type="button" aria-label="닫기" data-close>×</button></div>
  <div class="tk-tabs" role="tablist"><button role="tab" type="button" data-tab="talk" aria-selected="true">말하기</button><button role="tab" type="button" data-tab="text" aria-selected="false">글자</button><button role="tab" type="button" data-tab="photo" aria-selected="false">사진</button></div>
  <div class="tk-b">
   <div class="tr-pane" data-pane="talk">
    <div class="tr-mics"><button class="tr-mic me" type="button" data-who="mine">내가 말하기<small>${E(l.ko.name)}로 말하면 ${E(l.fo.name)}로</small></button><button class="tr-mic" type="button" data-who="theirs">상대가 말하기<small>${E(l.fo.name)}를 한국어로</small></button></div>
    <p class="tr-live" id="trLive" aria-live="polite"></p>
    <p class="tr-note" id="trMicNote"></p>
   </div>
   <div class="tr-pane tr-text" data-pane="text" hidden>
    <div class="tk-seg" role="group" aria-label="번역 방향"><button type="button" data-dir="1" aria-pressed="true">한국어 → ${E(l.fo.name)}</button><button type="button" data-dir="0" aria-pressed="false">${E(l.fo.name)} → 한국어</button></div>
    <label for="trIn" style="position:absolute;left:-9999px">번역할 문장</label><textarea id="trIn" maxlength="1000" placeholder="예: 아이 의자 있나요?"></textarea>
    <div class="tk-btns"><button class="tk-btn pri" type="button" id="trGo">번역하기</button></div>
   </div>
   <div class="tr-pane tr-photo" data-pane="photo" hidden>
    ${Object.entries(PHOTO).map(([k,v])=>`<label>${E(v.t)} 찍기<small>${k==='menu'?'아이 메뉴, 매운 것, 날것까지 표시':k==='sign'?'영업시간, 현금만 같은 핵심만':'사진 속 글자 그대로 번역'}</small><input type="file" accept="image/*" capture="environment" data-kind="${k}"></label>`).join('')}
    <label>앨범에서 고르기<small>메뉴판으로 분석</small><input type="file" accept="image/*" data-kind="menu"></label>
   </div>
   <div class="tr-log" id="trLog" aria-live="polite"></div>
  </div></div></dialog>`}
let trDir=true,trBusy=false;
function card(cls,html){const d=document.createElement('div');d.className='tr-c '+cls;d.innerHTML=html;const log=document.getElementById('trLog');log.prepend(d);return d}
function fillCard(el,{src,dst,rd,nt,lang}){
  el.classList.remove('wait');
  el.innerHTML=`<div class="src">${E(src)}</div><div class="dst" lang="${E(lang)}">${E(dst)}</div>${rd?`<div class="rd">${E(rd)}</div>`:''}${nt?`<div class="nt">${E(nt)}</div>`:''}
   <div class="tr-a">${canTTS?'<button type="button" data-act="say">듣기</button>':''}<button type="button" data-act="big">크게 보여주기</button></div>`;
  el.querySelector('[data-act="big"]').addEventListener('click',()=>full(E(dst),rd?E(rd):''));
  const s=el.querySelector('[data-act="say"]');if(s)s.addEventListener('click',()=>speak(dst,lang===C.lang?(C.speech||C.lang):'ko-KR'))}
/* 번역 결과가 정말 목표 언어인지 확인 (일본어, 한국어만 검사. 다른 언어는 원문과 같은지만) */
const RX={ja:/[぀-ヿ一-鿿]/,ko:/[가-힣]/};
function looksRight(dst,src,lang){
  const s=String(dst||'').trim();if(!s||s===src.trim())return false;
  if(lang==='ja')return RX.ja.test(s)&&(s.match(/[가-힣]/g)||[]).length<=s.length*0.2;
  if(lang==='ko')return RX.ko.test(s);
  return true}
async function translate(text,toForeign,who){
  text=String(text||'').trim();if(!text)return;
  const el=card((who||(toForeign?'mine':'theirs'))+' wait',`<div class="src">${E(text)}</div><div class="dst">번역하는 중…</div>`);
  const l=L(),lang=toForeign?C.lang:'ko',target=toForeign?l.fo.name:'한국어';
  const ask=strict=>CKDH_ai.complete({system:trSystem(toForeign),json:true,tier:strict?'default':'quick',
    messages:[{role:'user',content:`번역할 문장: ${text}\n\n이 문장을 ${target}로 번역한 JSON 하나만 출력해. "t"에는 반드시 ${target} 문장만 넣어.${strict?' 원문을 그대로 돌려주거나 다른 언어로 쓰면 안 된다.':''}`}]});
  try{
    let j=null;
    for(let i=0;i<2;i++){const raw=await ask(i>0);j=CKDH_ai.pickJSON(raw)||{t:String(raw||'').trim()};if(looksRight(j.t,text,lang))break;j=null}
    if(!j)throw{code:'bad_translation'};
    const dst=String(j.t).trim();
    fillCard(el,{src:text,dst,rd:toForeign?String(j.r||''):'',nt:String(j.n||''),lang});
    if(toForeign&&who==='mine')speak(dst,C.speech||C.lang);
    return dst}
  catch(e){el.classList.remove('wait');el.classList.add('err');
    el.querySelector('.dst').textContent=e&&e.code==='bad_translation'?'번역이 제대로 안 됐어요. AI가 붐비는 것 같아요. 한 번 더 눌러 주세요.':CKDH_ai.errText(e)}}
async function photo(file,kind){
  if(!file)return;const P=PHOTO[kind]||PHOTO.plain;
  const url=URL.createObjectURL(file);
  const el=card('theirs wait',`<img alt="찍은 사진" src="${url}"><div class="src">${E(P.t)} 분석</div><div class="dst">사진을 읽는 중…</div>`);
  try{const img=await CKDH_ai.shrink(file);
    const raw=await CKDH_ai.complete({system:P.p,messages:[{role:'user',content:'이 사진을 위 지시대로 정리해줘.'}],image:img,tier:'default'});
    el.classList.remove('wait');el.querySelector('.dst').outerHTML=`<div class="md">${CKDH_ai.md(raw)}</div>`}
  catch(e){el.classList.remove('wait');el.classList.add('err');el.querySelector('.dst').textContent=CKDH_ai.errText(e)}}
function wireTr(){
  const d=document.getElementById('tkTr');
  d.querySelectorAll('[role=tab]').forEach(b=>b.addEventListener('click',()=>{stopListen();
    d.querySelectorAll('[role=tab]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
    d.querySelectorAll('.tr-pane').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab)}));
  d.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{trDir=b.dataset.dir==='1';d.querySelectorAll('[data-dir]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    d.querySelector('#trIn').placeholder=trDir?'예: 아이 의자 있나요?':'예: お子様用の椅子はありますか'}));
  d.querySelector('#trGo').addEventListener('click',async()=>{const ta=d.querySelector('#trIn');const v=ta.value;if(!v.trim()||trBusy)return;trBusy=true;ta.value='';await translate(v,trDir,trDir?'mine':'theirs');trBusy=false});
  d.querySelector('#trIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();d.querySelector('#trGo').click()}});
  const note=d.querySelector('#trMicNote'),live=d.querySelector('#trLive');
  if(!SR){d.querySelectorAll('.tr-mic').forEach(b=>b.disabled=true);note.textContent='이 브라우저는 음성 인식을 지원하지 않아요. 크롬이나 사파리에서 열거나 글자 탭을 쓰세요.'}
  else note.textContent='버튼을 누르고 말하면, 끝나는 대로 번역해요. 내가 말한 건 소리로도 읽어 줘요.';
  d.querySelectorAll('.tr-mic').forEach(b=>b.addEventListener('click',async()=>{
    if(b.classList.contains('on')){stopListen();return}
    if(rec||trBusy)return;
    const mine=b.dataset.who==='mine',l=L();
    b.classList.add('on');const sm=b.querySelector('small'),old=sm.textContent;sm.textContent='듣는 중, 다시 누르면 끝';live.textContent='';
    try{const said=await listen(mine?l.ko.speech:l.fo.speech,x=>{live.textContent=x});
      live.textContent='';if(said){trBusy=true;await translate(said,mine,mine?'mine':'theirs');trBusy=false}else live.textContent='잘 못 들었어요. 한 번 더 말해 주세요.'}
    catch(e){trBusy=false;live.textContent=e.code==='mic_denied'?'마이크 권한이 꺼져 있어요. 브라우저 설정에서 마이크를 허용해 주세요.':e.code==='no_speech'?'잘 못 들었어요. 한 번 더 말해 주세요.':'음성 인식이 잠깐 안 돼요. 글자 탭을 써 주세요.'}
    finally{b.classList.remove('on');sm.textContent=old}}));
  d.querySelectorAll('.tr-photo input').forEach(inp=>inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];inp.value='';if(f)photo(f,inp.dataset.kind)}));
  d.addEventListener('close',stopListen);
}
function open(id){const d=document.getElementById(id);if(!d||d.open)return;
  if(id==='tkSos')wireSos();
  if(id==='tkCalc'){calc();fetchRate(false)}
  if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
  if(id==='tkCalc')setTimeout(()=>d.querySelector('#tkAmt').focus(),30)}
function closeD(d){if(typeof d.close==='function')d.close();else d.removeAttribute('open')}

function init({DATA,country}){
  if(!country||!country.currency||inited)return;inited=true;
  C=country;T=DATA;loadRate();
  document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
  const w=document.createElement('div');
  w.innerHTML=`${calcDialog()}${trDialog()}${sosDialog()}`;
  document.body.append(...w.children);
  wireTr();
  document.querySelectorAll('dialog.tk-d').forEach(d=>{
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))closeD(d)})});
  const d=document.getElementById('tkCalc');
  d.querySelector('#tkAmt').addEventListener('input',calc);
  d.querySelector('#tkQuick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.v;d.querySelector('#tkAmt').value=v?String(v):'';calc()});
  d.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;d.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));calc()}));
  d.querySelectorAll('[data-r]').forEach(b=>b.addEventListener('click',()=>{reduced=b.dataset.r==='1';d.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));calc()}));
  d.querySelector('#tkManualSet').addEventListener('click',()=>{const v=+d.querySelector('#tkManual').value.replace(/[^\d.]/g,'');if(v>0){rate={rate:v,date:'',manual:true,at:Date.now()};try{localStorage.setItem(FXK(),JSON.stringify(rate))}catch(e){}calc()}});
  d.querySelector('#tkAuto').addEventListener('click',()=>{rate=null;try{localStorage.removeItem(FXK())}catch(e){}calc();fetchRate(true)});
  if(navigator.onLine)fetchRate(false);
  if(window.__ckdhPending){const p=window.__ckdhPending;window.__ckdhPending=null;open(p)}
}
return {init,open,translate,ready:()=>inited};
})();
