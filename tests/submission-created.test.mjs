import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMessage, handler, waNumber } from '../netlify/functions/submission-created.mjs';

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
  process.env.TELEGRAM_CHAT_ID = '-5202600651';
  const ids = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    const id = JSON.parse(opts.body).chat_id;
    ids.push(id);
    if (id === '-5202600651') {
      return new Response(JSON.stringify({ ok: false, error_code: 400, description: 'Bad Request: group chat was upgraded to a supergroup chat', parameters: { migrate_to_chat_id: -1001234567890 } }), { status: 400 });
    }
    return new Response('{"ok":true}');
  };
  const res = await handler({ body: JSON.stringify({ payload }) });
  globalThis.fetch = realFetch;
  assert.equal(res.body, 'Sent');
  assert.deepEqual(ids, ['-5202600651', -1001234567890]);
});

test('handler without env vars does not crash', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  const res = await handler({ body: JSON.stringify({ payload }) });
  assert.match(res.body, /without Telegram/);
});
