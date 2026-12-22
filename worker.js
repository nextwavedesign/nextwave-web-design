// Sends each website form request to the owner's email using Cloudflare Email Routing.
// Only /api/lead runs this code; every other page is served as a normal static file.
import { EmailMessage } from 'cloudflare:email';

const TO = 'nextwavewebdesignsac@gmail.com';              // where requests are delivered
const FROM = 'leads@nextwavedigitaldesign.com';   // must be on a domain with Email Routing enabled

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/lead') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

    let d;
    try { d = await request.json(); } catch { return new Response('Bad request', { status: 400 }); }

    // hidden "website" box: real visitors leave it empty, bots fill it in
    if (d.nw_trap) return Response.json({ ok: true });

    const name = clean(d.name, 80);
    const phone = clean(d.phone, 40);
    const city = clean(d.city, 60);
    const svc = clean(d.svc, 80);
    const msg = String(d.msg ?? '').replace(/\r/g, '').trim().slice(0, 2000);
    if (!name || phone.replace(/\D/g, '').length < 7) {
      return Response.json({ ok: false, error: 'missing' }, { status: 400 });
    }

    const body = [
      'New request from nextwavedigitaldesign.com',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `City: ${city}`,
      `Service: ${svc}`,
      '',
      'Details:',
      msg || '(none)',
      '',
      '---',
      'Call or text them back as soon as you can.',
    ].join('\r\n');

    const raw = [
      `From: NextWave Website <${FROM}>`,
      `To: ${TO}`,
      `Subject: New lead: ${name} (${svc})`,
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
      return Response.json({ ok: true });
    } catch (e) {
      return Response.json({ ok: false, error: 'send' }, { status: 502 });
    }
  },
};
