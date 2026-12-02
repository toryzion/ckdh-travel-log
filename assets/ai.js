/* CKDH Travel Log AI 공통 호출부 (채팅, 번역, 사진이 같이 씀)
   1) claude.ai 아티팩트 안: Claude (sample capability, 이미지 포함)
   2) GitHub Pages: <meta name="ckdh-ai-endpoint"> 의 Cloudflare Worker (Gemini)
   3) 둘 다 없으면 mode()가 'offline' 을 돌려주고 complete()는 {code:'offline'} 로 실패 */
window.CKDH_ai=(()=>{
let m=null,sample=null,imgOk=false,pending=null;
const endpoint=()=>(document.querySelector('meta[name="ckdh-ai-endpoint"]')?.content||'').trim();
function mode(){
  if(m)return Promise.resolve(m);
  if(pending)return pending;
  pending=(async()=>{
    try{if(window.claude&&claude.use){sample=await Promise.race([claude.use('sample'),new Promise(r=>setTimeout(()=>r(null),4000))]);
      if(sample){try{imgOk=!!(await sample.limits()).images}catch(e){imgOk=false}m='claude';return m}}}catch(e){}
    m=/^https:\/\//.test(endpoint())?'worker':'offline';imgOk=m==='worker';return m})();
  return pending}
const canImage=async()=>{await mode();return imgOk};
function toB64(blob){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(blob)})}
/* 사진을 긴 변 1280px JPEG로 줄여서 보냄 (데이터, 속도, 한도 절약) */
async function shrink(file,max=1280){
  const url=URL.createObjectURL(file);
  try{const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});
    const s=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
    const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    return await new Promise(ok=>c.toBlob(b=>ok(b||file),'image/jpeg',.82))}
  finally{URL.revokeObjectURL(url)}}
/* system: 지시문, messages: [{role,content}], image: Blob(선택), json: JSON으로 받을지 */
async function complete({system,messages,image,json=false,onText,signal,tier='quick'}){
  const md=await mode();
  if(md==='offline')throw{code:'offline'};
  if(image&&!imgOk)throw{code:'no_image'};
  if(md==='claude'){
    const msgs=[{role:'user',content:system+'\n\n위 지시를 따라 이어지는 대화에 답해.'},{role:'assistant',content:'네, 그렇게 할게요.'},...messages];
    const opts={signal,cache:false,modelTier:tier};
    if(onText)opts.onText=({text})=>onText(text);
    if(image)opts.images=[image];
    const r=await sample(msgs,opts);return r.text}
  const body={system,messages,json};
  if(image)body.image={mime:image.type||'image/jpeg',data:await toB64(image)};
  let r;
  try{r=await fetch(endpoint(),{method:'POST',headers:{'content-type':'application/json'},signal,body:JSON.stringify(body)})}
  catch(e){if(e&&e.name==='AbortError')throw e;throw{code:navigator.onLine===false?'net':'blocked'}}
  if(r.status===429)throw{code:'rate_limited'};
  if(!r.ok){let j={};try{j=await r.json()}catch(e){}throw{code:'server',status:j.status||r.status,detail:j.detail||j.error||''}}
  const j=await r.json();if(onText)onText(j.text||'');return j.text||''}
/* 응답 안의 첫 JSON 객체를 꺼냄. 실패하면 null */
/* 응답 안의 JSON을 최대한 살려서 꺼냄.
   1) 그대로 파싱 2) 깨진 \u 이스케이프(4자리 아닌 것 등)를 고쳐서 파싱 3) 필드별로 직접 뽑기 */
function pickJSON(t){
  const s=String(t||'').replace(/```(?:json)?/g,'');const a=s.indexOf('{'),b=s.lastIndexOf('}');
  if(a<0||b<=a)return null;const body=s.slice(a,b+1);
  try{return JSON.parse(body)}catch(e){}
  const fixed=body.replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\(?!["\\\/bfnrt])/g,'');
  try{return JSON.parse(fixed)}catch(e){}
  const out={};let hit=false;
  fixed.replace(/"(\w+)"\s*:\s*"((?:[^"\\]|\\.)*)"/g,(m,k,v)=>{out[k]=v.replace(/\\(["\\\/])/g,'$1').replace(/\\n/g,'\n');hit=true;return m});
  return hit?out:null}
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 마크다운 일부만: 굵게, 목록, https 링크. 나머지는 모두 글자로 */
function md(t){
  const out=[];let ul=false;
  for(const raw of String(t).split('\n')){
    let l=E(raw.trim());if(!l){if(ul){out.push('</ul>');ul=false}continue}
    l=l.replace(/^#{1,4}\s*/,'').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    const li=l.match(/^(?:[-*•]|\d+\.)\s+(.*)/);
    if(li){if(!ul){out.push('<ul>');ul=true}out.push(`<li>${li[1]}</li>`)}else{if(ul){out.push('</ul>');ul=false}out.push(`<p>${l}</p>`)}}
  if(ul)out.push('</ul>');return out.join('')}
function errText(e){const c=e&&e.code;
  return c==='rate_limited'?'오늘 AI 사용량이 많아서 잠깐 쉬어야 해요. 1분 뒤에 다시 해 주세요.'
   :c==='offline'?'AI가 아직 연결되지 않았어요. 사이트 설정에 Worker 주소를 넣으면 쓸 수 있어요.'
   :c==='no_image'?'지금 연결된 AI는 사진을 읽지 못해요.'
   :c==='not_granted'?'AI 사용이 허용되지 않았어요.'
   :(e&&e.name==='AbortError')?'취소했어요.'
   :c==='blocked'?'AI 서버가 이 사이트의 요청을 받지 않았어요. Cloudflare Worker의 ALLOWED_ORIGIN 값이 https://toryzion.github.io 인지 확인해 주세요.'
   :c==='server'?`AI 서버 오류예요 (코드 ${e.status}${e.detail?', '+e.detail:''}).`
   :navigator.onLine===false||c==='net'?'인터넷이 끊겨 있어요. 연결되면 다시 해 주세요.'
   :'연결이 잠깐 끊겼어요. 다시 한 번 해 주세요.'}
return {mode,canImage,complete,shrink,pickJSON,md,esc:E,errText};
})();
