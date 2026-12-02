// CKDH Travel Log AI 프록시 (Cloudflare Worker)
// 브라우저에 API 키를 두지 않기 위한 중계 서버입니다.
// 필요한 설정 (Cloudflare 대시보드 > Worker > Settings > Variables and Secrets)
//   GEMINI_API_KEY  (Secret)  Google AI Studio에서 받은 키
//   ALLOWED_ORIGIN  (Text)    예: https://아이디.github.io
//   MODEL           (Text, 선택) 기본값 gemini-flash-latest

const MAX_SYSTEM = 40000;   // 여행 기록 컨텍스트 상한 (글자)
const MAX_MSG = 2000;       // 질문 하나 상한 (번역할 글 포함)
const MAX_IMAGE = 2_000_000; // 사진 base64 상한 (약 1.5MB)
const PER_MIN = 12;         // IP당 분당 요청 수 (인스턴스 단위, 대략적인 보호)
const hits = new Map();

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allow = origin === env.ALLOWED_ORIGIN;
    const cors = {
      'access-control-allow-origin': allow ? origin : 'null',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'vary': 'origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: allow ? 204 : 403, headers: cors });
    if (req.method !== 'POST' || !allow) return json({ error: 'forbidden' }, 403, cors);

    const ip = req.headers.get('cf-connecting-ip') || 'x';
    const now = Date.now();
    const list = (hits.get(ip) || []).filter(t => now - t < 60000);
    if (list.length >= PER_MIN) return json({ error: 'rate_limited' }, 429, cors);
    list.push(now); hits.set(ip, list);

    let body;
    try { body = await req.json(); } catch { return json({ error: 'bad_json' }, 400, cors); }
    const system = String(body.system || '').slice(0, MAX_SYSTEM);
    const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-9)
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content.slice(0, m.role === 'user' ? MAX_MSG : 3000) }] }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'no_question' }, 400, cors);
    const img = body.image;
    if (img) {
      if (!/^image\/(jpeg|png|webp)$/.test(img.mime || '') || typeof img.data !== 'string' || img.data.length > MAX_IMAGE) return json({ error: 'bad_image' }, 400, cors);
      messages[messages.length - 1].parts.unshift({ inline_data: { mime_type: img.mime, data: img.data } });
    }

    const model = env.MODEL || 'gemini-flash-latest';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: system }] },
        contents: messages,
        generationConfig: { temperature: body.json ? 0.2 : 0.6, maxOutputTokens: img ? 1600 : 900, ...(body.json ? { responseMimeType: 'application/json' } : {}) },
      }),
    });
    if (r.status === 429) return json({ error: 'rate_limited' }, 429, cors);
    if (!r.ok) return json({ error: 'upstream', status: r.status }, 502, cors);
    const j = await r.json();
    const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
    return json({ text: text || '답을 만들지 못했어요. 다시 한 번 물어봐 주세요.' }, 200, cors);
  },
};

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: { ...headers, 'content-type': 'application/json; charset=utf-8' } });
}
