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

/** Netlify gives an uploaded file as { url, filename, type, size } (or sometimes a bare URL). */
export function fileInfo(v) {
  if (!v) return null;
  if (typeof v === 'string') return /^https:\/\//.test(v) ? { url: v, filename: 'upload', type: '' } : null;
  if (typeof v === 'object' && typeof v.url === 'string' && /^https:\/\//.test(v.url)) {
    return { url: v.url, filename: String(v.filename || 'upload'), type: String(v.type || ''), size: Number(v.size) || 0 };
  }
  return null;
}

const kindOf = (f) => {
  const t = (f?.type || '').toLowerCase();
  const n = (f?.filename || '').toLowerCase();
  if (/^image\/(jpe?g|png|webp)$/.test(t) || /\.(jpe?g|png|webp)$/.test(n)) return 'photo';
  if (t.startsWith('video/') || /\.(mp4|mov|webm|m4v)$/.test(n)) return 'video';
  return 'document';
};

/** Telegram text for one anonymous fan note. Only the name they chose, the vibe and the note are sent. */
export function buildFanMessage(payload) {
  const d = payload?.data ?? {};
  const from = String(d.name ?? '').trim().slice(0, 60);
  const vibe = String(d.vibe ?? '').trim().slice(0, 40);
  const note = String(d.message ?? '').trim().slice(0, 1000);
  const file = fileInfo(d.media);
  const lines = [`💌 <b>New fan note</b>${vibe ? ` · ${esc(vibe)}` : ''}`, ''];
  lines.push(`🙈 <b>From:</b> ${from ? esc(from) : '<i>Anonymous</i>'}`);
  if (note) lines.push('', esc(note));
  const treat = String(d.treat ?? '').trim().slice(0, 80);
  if (treat) lines.push('', `🎁 <b>Also sending a treat:</b> ${esc(treat)}`, '<i>Check the UPI app to see if it arrived.</i>');
  if (file) lines.push('', `📎 <i>${kindOf(file) === 'video' ? 'A video' : kindOf(file) === 'photo' ? 'A photo' : 'A file'} is attached below, blurred until you tap it.</i>`);
  if (/(https?:\/\/|www\.|t\.me\/)/i.test(note)) lines.push('', '🔗 <i>Contains a link. Be careful before opening it.</i>');
  lines.push('', `🕒 ${formatIST(payload?.created_at)}`);
  return { text: lines.join('\n') };
}

/** Which group each form goes to. Unknown forms are ignored. */
export const ROUTES = {
  enquiry: { env: 'TELEGRAM_CHAT_ID', build: buildMessage },
  'fan-note': { env: 'TELEGRAM_FANS_CHAT_ID', build: buildFanMessage },
};

/**
 * Calls one Telegram method. If the group was upgraded to a supergroup, retries on the new id.
 * Returns { json, chatId } so later calls (the attachment) use the id that worked.
 */
async function tg(method, { token, chatId, fields, fetchImpl, envName }) {
  const call = (id) => {
    if (fields instanceof FormData) {
      const fd = new FormData();
      for (const [k, v] of fields) fd.append(k, v);
      fd.set('chat_id', String(id));
      return fetchImpl(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body: fd });
    }
    return fetchImpl(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: id, ...fields }),
    });
  };
  let res = await call(chatId);
  if (res.ok) return { json: await res.json().catch(() => ({})), chatId };
  const body = await res.text();
  let newId = null;
  try { newId = JSON.parse(body)?.parameters?.migrate_to_chat_id ?? null; } catch {}
  if (!newId) throw new Error(`Telegram ${method} ${res.status}: ${body}`);
  console.warn(`Telegram group was upgraded. Update ${envName} in Netlify to ${newId}.`);
  res = await call(newId);
  if (!res.ok) throw new Error(`Telegram ${method} ${res.status}: ${await res.text()}`);
  return { json: await res.json().catch(() => ({})), chatId: newId };
}

/** Sends the attachment as a reply to the note, blurred (spoiler). Falls back to a link if the upload fails. */
async function sendAttachment(file, { token, chatId, replyTo, fetchImpl, envName }) {
  const kind = kindOf(file);
  const method = kind === 'photo' ? 'sendPhoto' : kind === 'video' ? 'sendVideo' : 'sendDocument';
  try {
    const got = await fetchImpl(file.url);
    if (!got.ok) throw new Error(`download ${got.status}`);
    const blob = new Blob([await got.arrayBuffer()], { type: file.type || 'application/octet-stream' });
    const fd = new FormData();
    fd.append(kind, blob, file.filename || `upload.${kind === 'photo' ? 'jpg' : kind === 'video' ? 'mp4' : 'bin'}`);
    fd.append('caption', '🙈 From the note above');
    if (kind !== 'document') fd.append('has_spoiler', 'true');
    if (kind === 'video') fd.append('supports_streaming', 'true');
    if (replyTo) fd.append('reply_parameters', JSON.stringify({ message_id: replyTo, allow_sending_without_reply: true }));
    await tg(method, { token, chatId, fields: fd, fetchImpl, envName });
    return 'attached';
  } catch (err) {
    console.error('Attachment upload failed, sending a link instead:', err.message);
    await tg('sendMessage', {
      token, chatId, fetchImpl, envName,
      fields: {
        text: '📎 The attachment could not be shown here. It is saved in Netlify → Forms → fan-note.',
        reply_markup: { inline_keyboard: [[{ text: '📎 Open the attachment', url: file.url }]] },
        ...(replyTo ? { reply_parameters: { message_id: replyTo, allow_sending_without_reply: true } } : {}),
      },
    });
    return 'linked';
  }
}

export async function sendToTelegram(payload, { token, chatId, fetchImpl = fetch, build = buildMessage, envName = 'TELEGRAM_CHAT_ID' } = {}) {
  const msg = build(payload);
  const first = await tg('sendMessage', {
    token, chatId, fetchImpl, envName,
    fields: { parse_mode: 'HTML', disable_web_page_preview: true, ...msg },
  });
  const file = build === buildFanMessage ? fileInfo(payload?.data?.media) : null;
  if (file) await sendAttachment(file, { token, chatId: first.chatId, replyTo: first.json?.result?.message_id, fetchImpl, envName });
  return first;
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
