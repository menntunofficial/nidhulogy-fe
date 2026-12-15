import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildFanMessage, buildMessage, fileInfo, handler, waNumber } from '../netlify/functions/submission-created.mjs';

const payload = {
  form_name: 'enquiry',
  created_at: '2026-12-15T14:22:00.000Z',
  data: {
    type: 'Brand or agency',
    name: 'Priya Sharma',
    brand: 'Quench <Botanics>',
    email: 'priya@quench.com',
    phone: '98765 43210',
    services: 'Instagram collabs, Instagram ads',
    budget: '₹25k – ₹75k',
    dates: 'January',
    message: 'New sunscreen launch & 2 reels',
  },
};

test('message holds every field, escaped for Telegram HTML', () => {
  const { text, reply_markup } = buildMessage(payload);
  assert.match(text, /New brand enquiry/);
  assert.match(text, /Priya Sharma/);
  assert.match(text, /Quench &lt;Botanics&gt;/);
  assert.match(text, /sunscreen launch &amp; 2 reels/);
  assert.match(text, /Instagram collabs, Instagram ads/);
  assert.match(text, /15 Dec 2026/);
  assert.equal(reply_markup.inline_keyboard.length, 2);
  assert.match(reply_markup.inline_keyboard[0][0].url, /^https:\/\/wa\.me\/919876543210\?text=/);
  assert.match(reply_markup.inline_keyboard[1][0].url, /mail\.google\.com.*priya%40quench\.com/);
});

test('non-brand messages get their own header and skip empty fields', () => {
  const { text, reply_markup } = buildMessage({ data: { type: 'Student or parent', name: 'Aman', email: 'a@b.co', message: 'Do you take tuition?' } });
  assert.match(text, /New message/);
  assert.doesNotMatch(text, /Budget/);
  assert.equal(reply_markup.inline_keyboard.length, 1);
});

test('phone numbers normalise to WhatsApp format', () => {
  assert.equal(waNumber('98765 43210'), '919876543210');
  assert.equal(waNumber('+91 98765-43210'), '919876543210');
  assert.equal(waNumber('098765 43210'), '919876543210');
  assert.equal(waNumber('+44 7700 900123'), '447700900123');
  assert.equal(waNumber('123'), null);
});

test('handler sends to Telegram with env vars and survives failures', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_CHAT_ID = '42';
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => { calls.push([url, JSON.parse(opts.body)]); return new Response('{"ok":true}'); };
  let res = await handler({ body: JSON.stringify({ payload }) });
  assert.equal(res.body, 'Sent');
  assert.equal(calls[0][0], 'https://api.telegram.org/botTEST/sendMessage');
  assert.equal(calls[0][1].chat_id, '42');
  assert.equal(calls[0][1].parse_mode, 'HTML');

  globalThis.fetch = async () => new Response('nope', { status: 500 });
  res = await handler({ body: JSON.stringify({ payload }) });
  assert.equal(res.statusCode, 200);
  assert.match(res.body, /Telegram failed/);
  globalThis.fetch = realFetch;
});

test('follows a group that Telegram upgraded to a supergroup', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_CHAT_ID = '-100000000001';
  const ids = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    const id = JSON.parse(opts.body).chat_id;
    ids.push(id);
    if (id === '-100000000001') {
      return new Response(JSON.stringify({ ok: false, error_code: 400, description: 'Bad Request: group chat was upgraded to a supergroup chat', parameters: { migrate_to_chat_id: -1001234567890 } }), { status: 400 });
    }
    return new Response('{"ok":true}');
  };
  const res = await handler({ body: JSON.stringify({ payload }) });
  globalThis.fetch = realFetch;
  assert.equal(res.body, 'Sent');
  assert.deepEqual(ids, ['-100000000001', -1001234567890]);
});

test('handler without env vars does not crash', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  const res = await handler({ body: JSON.stringify({ payload }) });
  assert.match(res.body, /without Telegram/);
});

const fanNote = {
  form_name: 'fan-note',
  created_at: '2026-12-16T03:00:00.000Z',
  data: { name: '', vibe: '🌸 Compliment', message: 'Your <b>Kedarnath</b> vlog made my day & my mom cried', ip: '1.2.3.4', user_agent: 'Mozilla', referrer: 'https://instagram.com', page: 'x' },
};

test('fan note shows only the chosen name, vibe and note, never technical details', () => {
  const { text, reply_markup } = buildFanMessage(fanNote);
  assert.match(text, /New fan note<\/b> · 🌸 Compliment/);
  assert.match(text, /<i>Anonymous<\/i>/);
  assert.match(text, /Your &lt;b&gt;Kedarnath&lt;\/b&gt; vlog made my day &amp; my mom cried/);
  assert.doesNotMatch(text, /1\.2\.3\.4|Mozilla|instagram\.com/);
  assert.equal(reply_markup, undefined);
  const named = buildFanMessage({ data: { name: 'Riya from Pune', message: 'see www.spam.example' } });
  assert.match(named.text, /Riya from Pune/);
  assert.match(named.text, /Contains a link/);
});

test('fan notes go to the fans group, enquiries to the queries group', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_CHAT_ID = '-100000000001';
  process.env.TELEGRAM_FANS_CHAT_ID = '-100000000002';
  const ids = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => { ids.push(JSON.parse(opts.body).chat_id); return new Response('{"ok":true}'); };
  await handler({ body: JSON.stringify({ payload: fanNote }) });
  await handler({ body: JSON.stringify({ payload }) });
  const unknown = await handler({ body: JSON.stringify({ payload: { form_name: 'other', data: {} } }) });
  const bot = await handler({ body: JSON.stringify({ payload: { ...fanNote, data: { ...fanNote.data, 'bot-field': 'x' } } }) });
  globalThis.fetch = realFetch;
  assert.deepEqual(ids, ['-100000000002', '-100000000001']);
  assert.equal(unknown.body, 'Ignored');
  assert.equal(bot.body, 'Ignored');
});

test('fan note without its group id is kept in Netlify, not sent to the brand group', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_CHAT_ID = '-100000000001';
  delete process.env.TELEGRAM_FANS_CHAT_ID;
  const res = await handler({ body: JSON.stringify({ payload: fanNote }) });
  assert.match(res.body, /without Telegram/);
});

const withPhoto = {
  ...fanNote,
  data: { ...fanNote.data, media: { url: 'https://files.netlify.example/abc.jpg?sig=1', filename: 'note.jpg', type: 'image/jpeg', size: 120000 } },
};

test('attachment details are read from either an object or a bare URL', () => {
  assert.equal(fileInfo(withPhoto.data.media).type, 'image/jpeg');
  assert.equal(fileInfo('https://x.example/a.mp4').url, 'https://x.example/a.mp4');
  assert.equal(fileInfo('javascript:alert(1)'), null);
  assert.equal(fileInfo(''), null);
  assert.match(buildFanMessage(withPhoto).text, /A photo is attached below, blurred/);
});

test('photo is sent blurred, as a reply to the note, in the fans group', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_FANS_CHAT_ID = '-100000000002';
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    if (url.startsWith('https://files.netlify.example/')) return new Response(new Uint8Array([255, 216, 255]));
    const method = url.split('/').pop();
    const fields = opts.body instanceof FormData ? Object.fromEntries([...opts.body].map(([k, v]) => [k, typeof v === 'string' ? v : `blob:${v.type}`])) : JSON.parse(opts.body);
    calls.push([method, fields]);
    return new Response(JSON.stringify({ ok: true, result: { message_id: 77 } }));
  };
  const res = await handler({ body: JSON.stringify({ payload: withPhoto }) });
  globalThis.fetch = realFetch;
  assert.equal(res.body, 'Sent');
  assert.deepEqual(calls.map((c) => c[0]), ['sendMessage', 'sendPhoto']);
  const photo = calls[1][1];
  assert.equal(photo.chat_id, '-100000000002');
  assert.equal(photo.has_spoiler, 'true');
  assert.equal(photo.photo, 'blob:image/jpeg');
  assert.equal(JSON.parse(photo.reply_parameters).message_id, 77);
});

test('video goes as sendVideo; a failed upload falls back to a link', async () => {
  process.env.TELEGRAM_BOT_TOKEN = 'TEST';
  process.env.TELEGRAM_FANS_CHAT_ID = '-100000000002';
  const methods = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (url.startsWith('https://files.netlify.example/')) return new Response('gone', { status: 403 });
    methods.push(url.split('/').pop());
    return new Response(JSON.stringify({ ok: true, result: { message_id: 5 } }));
  };
  const vid = { ...fanNote, data: { ...fanNote.data, media: { url: 'https://files.netlify.example/v.mov', filename: 'v.mov', type: 'video/quicktime' } } };
  const res = await handler({ body: JSON.stringify({ payload: vid }) });
  globalThis.fetch = realFetch;
  assert.equal(res.body, 'Sent');
  assert.deepEqual(methods, ['sendMessage', 'sendMessage']);
});

test('a note with a treat says so, without claiming it was paid', () => {
  const { text } = buildFanMessage({ data: { message: 'thank you!', treat: '☕ A cutting chai · ₹51' } });
  assert.match(text, /Also sending a treat:<\/b> ☕ A cutting chai · ₹51/);
  assert.match(text, /Check the UPI app/);
});
