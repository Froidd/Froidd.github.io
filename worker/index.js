// Contact form endpoint. Every other request is the static site in dist/.
const TO = 'froiddev@froiddev.site';
const FROM = 'web@froiddev.site';
const MAX = { name: 100, email: 200, subject: 150, message: 5000 };

const reply = (status, error) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply(405, 'method');

    let data;
    try { data = await request.json(); } catch { return reply(400, 'json'); }
    if (!data || typeof data !== 'object') return reply(400, 'json');
    // Honeypot: bots fill the hidden field, people never see it.
    if (data.website) return reply(200);

    const f = {};
    for (const [key, max] of Object.entries(MAX)) {
      const value = typeof data[key] === 'string' ? data[key].trim() : '';
      if (!value || value.length > max) return reply(400, key);
      f[key] = value;
    }
    // name, email and subject go into mail headers, so no line breaks.
    if (/[\r\n]/.test(f.name + f.email + f.subject)) return reply(400, 'newline');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return reply(400, 'email');

    // shortcut: no rate limit or captcha, only the honeypot; add Turnstile if spam shows up.
    try {
      await env.EMAIL.send({
        to: TO,
        from: { email: FROM, name: f.name },
        replyTo: { email: f.email, name: f.name },
        subject: `[SITE] ${f.subject}`,
        text: f.message,
      });
    } catch (e) {
      console.error('contact send failed', e.code, e.message);
      return reply(502, 'send');
    }
    return reply(200);
  },
};
