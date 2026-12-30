// Sends each website form request to the owner's email using Cloudflare Email Routing.
// Also answers the chatbot on /ai-chatbot/ using Cloudflare Workers AI (/api/chat).
// Only /api/lead and /api/chat run this code; every other page is served as a normal static file.
import { EmailMessage } from 'cloudflare:email';
import { SYSTEM } from './src/data/chat';

const TO = 'nextwavewebdesignsac@gmail.com';              // where requests are delivered
const FROM = 'leads@nextwavedigitaldesign.com';   // must be on a domain with Email Routing enabled

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

// Tried in order. If one is down or retired, the next one answers.
const MODELS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/zai-org/glm-4.7-flash'];
const MAX_CHARS = 400;   // longest question
const MAX_TURNS = 6;     // how much of the chat the AI remembers
const PER_MINUTE = 10;   // questions one visitor can ask in a minute
const seen = new Map();  // visitor -> times of recent questions (kept in memory only, never saved)

const tooMany = (ip, most = PER_MINUTE) => {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const times = (seen.get(ip) || []).filter((t) => now - t < 60000);
  times.push(now);
  seen.set(ip, times);
  return times.length > most;
};

// Models answer in one of two shapes. Drop any "thinking" text and stray markdown.
const textOf = (r) => String(r?.choices?.[0]?.message?.content ?? r?.response ?? '')
  .replace(/<think>[\s\S]*?<\/think>/g, '').replace(/\*\*|^#+\s*/gm, '').trim().slice(0, 1200);

async function chat(request, env, url) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (request.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 });
  if (tooMany(request.headers.get('CF-Connecting-IP') || 'none')) return Response.json({ ok: false, error: 'slow' }, { status: 429 });

  let d;
  try { d = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }
  const turns = (Array.isArray(d?.messages) ? d.messages : []).slice(-MAX_TURNS)
    .map((m) => ({ role: m?.role === 'assistant' ? 'assistant' : 'user', content: String(m?.content ?? '').trim().slice(0, m?.role === 'assistant' ? 1200 : MAX_CHARS) }))
    .filter((m) => m.content);
  while (turns.length && turns[0].role === 'assistant') turns.shift();
  if (!turns.length || turns.at(-1).role !== 'user') return Response.json({ ok: false, error: 'empty' }, { status: 400 });

  for (const model of MODELS) {
    try {
      const r = await env.AI.run(model, {
        messages: [{ role: 'system', content: SYSTEM }, ...turns],
        max_tokens: 300,
        temperature: 0.3,
        chat_template_kwargs: { enable_thinking: false },
      });
      const text = textOf(r);
      if (text) return Response.json({ ok: true, text });
    } catch (e) {
      console.log('chat', model, String(e?.message || e).slice(0, 200));
    }
  }
  return Response.json({ ok: false, error: 'ai' }, { status: 503 }); // the page then uses a saved answer
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat') return chat(request, env, url);
    if (url.pathname !== '/api/lead') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    if (request.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 });

    let d;
    try { d = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }

    // hidden "website" box: real visitors leave it empty, bots fill it in
    if (!d || typeof d !== 'object' || Array.isArray(d)) return Response.json({ ok: false }, { status: 400 });
    if (d.nw_trap) return Response.json({ ok: true, delivered: false });

    // one visitor can send a few requests a minute, not dozens
    if (tooMany('lead ' + (request.headers.get('CF-Connecting-IP') || 'none'), 5)) return Response.json({ ok: false, error: 'slow' }, { status: 429 });

    const planner = d.kind === 'inquiry';   // sent by the project planner on the home page
    const project = d.kind === 'project' || planner;   // or by the software project builder
    const name = clean(d.name, 80);
    const email = clean(d.email, 120);
    const emailOk = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
    const phone = clean(d.phone, 40);
    const city = clean(d.city, 60);
    const svc = clean(d.svc, 120);
    const msg = String(d.msg ?? '').replace(/\r/g, '').trim().slice(0, project ? 6000 : 2000);
    // the project builder accepts an email or a phone number; the other forms need a phone number
    if (!name || (phone.replace(/\D/g, '').length < 7 && !(project && emailOk))) {
      return Response.json({ ok: false, error: 'missing' }, { status: 400 });
    }

    const body = [
      planner ? 'New project from the home page planner' : project ? 'New software project from nextwavedigitaldesign.com' : 'New request from nextwavedigitaldesign.com',
      '',
      `Name: ${name}`,
      `Phone: ${phone || '(none given)'}`,
      ...(emailOk ? [`Email: ${email}`] : []),
      `City: ${city}`,
      `Service: ${svc}`,
      '',
      'Details:',
      msg.replace(/\n/g, '\r\n') || '(none)',
      '',
      '---',
      phone ? 'Call or text them back as soon as you can.' : 'Email them back as soon as you can.',
    ].join('\r\n');

    const raw = [
      `From: NextWave Website <${FROM}>`,
      `To: ${TO}`,
      `Subject: ${planner ? 'New project' : project ? 'Software project' : 'New lead'}: ${name} (${svc})`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@nextwavedigitaldesign.com>`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
      '',
      body,
    ].join('\r\n');

    try {
      await env.LEADS.send(new EmailMessage(FROM, TO, raw));
      return Response.json({ ok: true, delivered: true });
    } catch (e) {
      return Response.json({ ok: false, error: 'send' }, { status: 502 });
    }
  },
};
