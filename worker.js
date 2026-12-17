// NextWave Lead Finder: private lead tool. Runs on Cloudflare Workers.
// Secrets (set in the Cloudflare dashboard, never in this file):
//   GOOGLE_API_KEY  - Google Cloud key with Places API (New) and PageSpeed Insights API enabled
//   APP_PASSWORD    - the password you use to open the page
// Optional binding: STATE (a KV namespace) saves your pipeline in the cloud.

const COOKIE = 'nwlf';
const SESSION_SECONDS = 60 * 60 * 24 * 14;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });

const enc = new TextEncoder();
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return toHex(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function makeToken(env) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${exp}.${await hmac(env.APP_PASSWORD, `session:${exp}`)}`;
}

async function isLoggedIn(request, env) {
  if (!env.APP_PASSWORD) return false;
  const m = (request.headers.get('cookie') || '').match(new RegExp(`${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, await hmac(env.APP_PASSWORD, `session:${exp}`));
}

const cookieHeader = (value, maxAge) => `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

const cleanUrl = (u) => {
  try {
    const x = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`);
    return x.protocol === 'http:' || x.protocol === 'https:' ? x.href : '';
  } catch {
    return '';
  }
};

async function searchPlaces(env, body) {
  const query = String(body.query || '').trim().slice(0, 80);
  const city = String(body.city || '').trim().slice(0, 80);
  if (!query || !city) return json({ error: 'Type a business type and a city.' }, 400);
  const payload = { textQuery: `${query} in ${city}`, pageSize: 20, languageCode: 'en', regionCode: 'US' };
  if (body.pageToken) payload.pageToken = String(body.pageToken).slice(0, 2000);
  const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'X-Goog-Api-Key': env.GOOGLE_API_KEY,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.rating,places.userRatingCount,places.googleMapsUri,places.businessStatus,nextPageToken',
    },
    body: JSON.stringify(payload),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = data?.error?.message || 'Google could not run the search.';
    return json({ error: `Google says: ${msg}` }, 502);
  }
  const places = (data.places || [])
    .filter((p) => p.businessStatus !== 'CLOSED_PERMANENTLY')
    .map((p) => ({
      id: p.id,
      name: p.displayName?.text || '',
      address: p.formattedAddress || '',
      phone: p.nationalPhoneNumber || '',
      website: p.websiteUri || '',
      rating: p.rating ?? null,
      reviews: p.userRatingCount ?? 0,
      mapsUrl: p.googleMapsUri || '',
    }));
  return json({ places, nextPageToken: data.nextPageToken || '' });
}

async function scoreSite(env, body) {
  const url = cleanUrl(String(body.url || ''));
  if (!url) return json({ error: 'No website to test.' }, 400);
  const strategy = body.strategy === 'desktop' ? 'desktop' : 'mobile';
  const api = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', url);
  api.searchParams.set('strategy', strategy);
  api.searchParams.set('category', 'performance');
  api.searchParams.set('key', env.GOOGLE_API_KEY);
  const r = await fetch(api.href);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = data?.error?.message || 'PageSpeed could not test this site.';
    return json({ error: msg.slice(0, 200), url }, 502);
  }
  const lh = data.lighthouseResult || {};
  const perf = lh.categories?.performance?.score;
  const audits = lh.audits || {};
  return json({
    url,
    strategy,
    score: typeof perf === 'number' ? Math.round(perf * 100) : null,
    lcp: audits['largest-contentful-paint']?.displayValue || '',
    https: (data.id || url).startsWith('https'),
    testedAt: new Date().toISOString(),
  });
}

async function getState(env) {
  if (!env.STATE) return json({ leads: {}, cloud: false });
  const raw = await env.STATE.get('state');
  const state = raw ? JSON.parse(raw) : { leads: {} };
  return json({ ...state, cloud: true });
}

async function putState(env, request) {
  if (!env.STATE) return json({ error: 'Cloud saving is not turned on.', cloud: false }, 501);
  const text = await request.text();
  if (text.length > 4_000_000) return json({ error: 'Too much data.' }, 413);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Bad data.' }, 400);
  }
  if (!body || typeof body.leads !== 'object') return json({ error: 'Bad data.' }, 400);
  await env.STATE.put('state', JSON.stringify({ leads: body.leads, savedAt: new Date().toISOString() }));
  return json({ ok: true, cloud: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    if (!env.APP_PASSWORD || !env.GOOGLE_API_KEY) {
      if (url.pathname === '/api/session') return json({ loggedIn: false, setup: true });
      return json({ error: 'Setup is not finished: add APP_PASSWORD and GOOGLE_API_KEY in Cloudflare.' }, 503);
    }

    if (url.pathname === '/api/login' && request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const given = String(body.password || '');
      const ok = given.length > 0 && safeEqual(await hmac('login', given), await hmac('login', env.APP_PASSWORD));
      if (!ok) {
        await new Promise((r) => setTimeout(r, 800));
        return json({ error: 'Wrong password.' }, 401);
      }
      return json({ ok: true }, 200, { 'set-cookie': cookieHeader(await makeToken(env), SESSION_SECONDS) });
    }
    if (url.pathname === '/api/logout' && request.method === 'POST') {
      return json({ ok: true }, 200, { 'set-cookie': cookieHeader('', 0) });
    }
    if (url.pathname === '/api/session') {
      return json({ loggedIn: await isLoggedIn(request, env), cloud: Boolean(env.STATE) });
    }

    if (!(await isLoggedIn(request, env))) return json({ error: 'Please log in.' }, 401);

    try {
      if (url.pathname === '/api/search' && request.method === 'POST') return await searchPlaces(env, await request.json().catch(() => ({})));
      if (url.pathname === '/api/score' && request.method === 'POST') return await scoreSite(env, await request.json().catch(() => ({})));
      if (url.pathname === '/api/state' && request.method === 'GET') return await getState(env);
      if (url.pathname === '/api/state' && request.method === 'PUT') return await putState(env, request);
    } catch (e) {
      return json({ error: 'Something went wrong. Try again.' }, 500);
    }
    return json({ error: 'Not found.' }, 404);
  },
};
