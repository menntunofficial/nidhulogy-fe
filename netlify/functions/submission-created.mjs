/**
 * Runs automatically every time Netlify accepts a form submission (spam already filtered).
 * Sends the full enquiry to Telegram so nobody has to open Netlify.
 *
 * Two forms, two Telegram groups, one bot. Set these in Netlify
 * (Site configuration → Environment variables):
 *   TELEGRAM_BOT_TOKEN       from @BotFather
 *   TELEGRAM_CHAT_ID         brand enquiries  → "Nidhulogy App Queries"
 *   TELEGRAM_FANS_CHAT_ID    anonymous fan notes → "Nidhulogy Fans Msg"
 */

const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim();

const digits = (v) => String(v ?? '').replace(/\D/g, '');

/** Indian numbers typed without a country code get +91. */
export function waNumber(phone) {
  let d = digits(phone);
  if (d.length === 10) d = '91' + d;
  if (d.length === 11 && d.startsWith('0')) d = '91' + d.slice(1);
  return d.length >= 11 && d.length <= 15 ? d : null;
}

export function formatIST(iso) {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

/** Builds the Telegram message text and buttons for one submission. */
export function buildMessage(payload) {
  const d = payload?.data ?? {};
  const isBrand = !d.type || /brand|agency/i.test(d.type);
  const header = isBrand ? '🔔 <b>New brand enquiry</b> · nidhulogy.in' : `💌 <b>New message</b> · ${esc(d.type)}`;

  const lines = [header, ''];
  const row = (icon, label, value) => value && String(value).trim() && lines.push(`${icon} <b>${label}:</b> ${esc(value)}`);
  row('👤', 'Name', d.name);
  row('🏷', 'Brand', d.brand);
  row('📧', 'Email', d.email);
  row('📱', 'WhatsApp', d.phone);
  lines.push('');
  row('💼', 'Interested in', d.services);
  row('💰', 'Budget', d.budget);
  row('📅', 'Dates', d.dates);
  if (d.message) {
    lines.push('', '💬 <b>Message:</b>', esc(d.message).slice(0, 3000));
  }
  lines.push('', `🕒 ${formatIST(payload?.created_at)}`);

  const buttons = [];
  const wa = waNumber(d.phone);
  if (wa) {
    const greet = `Hi ${String(d.name || '').split(' ')[0] || 'there'}, thanks for reaching out to Nidhi${d.brand ? ` about ${d.brand}` : ''}!`;
    buttons.push({ text: '💬 Reply on WhatsApp', url: `https://wa.me/${wa}?text=${encodeURIComponent(greet)}` });
  }
  if (d.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    // Telegram buttons can't open mailto: links, so this opens Gmail's compose screen instead.
    const subject = `Re: your enquiry for Nidhi Dubey${d.brand ? ` · ${d.brand}` : ''}`;
    buttons.push({ text: '📧 Reply by email', url: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(d.email)}&su=${encodeURIComponent(subject)}` });
  }

  return {
    text: lines.join('\n'),
    reply_markup: buttons.length ? { inline_keyboard: buttons.map((b) => [b]) } : undefined,
  };
}

/** Telegram text for one anonymous fan note. Only the name they chose and the note itself are sent. */
export function buildFanMessage(payload) {
  const d = payload?.data ?? {};
  const from = String(d.name ?? '').trim().slice(0, 60);
  const vibe = String(d.vibe ?? '').trim().slice(0, 40);
  const note = String(d.message ?? '').trim().slice(0, 1000);
  const lines = [`💌 <b>New fan note</b>${vibe ? ` · ${esc(vibe)}` : ''}`, ''];
  lines.push(`🙈 <b>From:</b> ${from ? esc(from) : '<i>Anonymous</i>'}`, '', esc(note));
  if (/(https?:\/\/|www\.|t\.me\/)/i.test(note)) lines.push('', '🔗 <i>Contains a link. Be careful before opening it.</i>');
  lines.push('', `🕒 ${formatIST(payload?.created_at)}`);
  return { text: lines.join('\n') };
}

/** Which group each form goes to. Unknown forms are ignored. */
export const ROUTES = {
  enquiry: { env: 'TELEGRAM_CHAT_ID', build: buildMessage },
  'fan-note': { env: 'TELEGRAM_FANS_CHAT_ID', build: buildFanMessage },
};

export async function sendToTelegram(payload, { token, chatId, fetchImpl = fetch, build = buildMessage, envName = 'TELEGRAM_CHAT_ID' } = {}) {
  const msg = build(payload);
  const send = (id) =>
    fetchImpl(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: id, parse_mode: 'HTML', disable_web_page_preview: true, ...msg }),
    });

  let res = await send(chatId);
  if (!res.ok) {
    const body = await res.text();
    // A group that Telegram upgrades to a supergroup gets a new id; follow it so alerts keep arriving.
    let newId = null;
    try { newId = JSON.parse(body)?.parameters?.migrate_to_chat_id ?? null; } catch {}
    if (!newId) throw new Error(`Telegram ${res.status}: ${body}`);
    console.warn(`Telegram group was upgraded. Update ${envName} in Netlify to ${newId}.`);
    res = await send(newId);
    if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
  }
  return res;
}

export const handler = async (event) => {
  let payload;
  try {
    payload = JSON.parse(event.body).payload;
  } catch {
    return { statusCode: 400, body: 'Bad payload' };
  }
  const route = ROUTES[payload?.form_name || 'enquiry'];
  if (!route) return { statusCode: 200, body: 'Ignored' };
  if (payload?.data?.['bot-field']) return { statusCode: 200, body: 'Ignored' };

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env[route.env];
  if (!token || !chatId) {
    console.error(`TELEGRAM_BOT_TOKEN or ${route.env} is not set; submission saved in Netlify only.`);
    return { statusCode: 200, body: 'Saved without Telegram' };
  }
  try {
    await sendToTelegram(payload, { token, chatId, build: route.build, envName: route.env });
    return { statusCode: 200, body: 'Sent' };
  } catch (err) {
    // The submission is still saved in Netlify Forms; log so it shows in the function logs.
    console.error('Telegram send failed:', err.message);
    return { statusCode: 200, body: 'Saved; Telegram failed' };
  }
};
