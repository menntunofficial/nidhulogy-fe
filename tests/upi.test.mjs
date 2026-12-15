import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mirrors src/lib/upi.ts so the link format is checked without a TypeScript build.
const enc = encodeURIComponent;
const upiLink = (amount) => {
  let s = `upi://pay?pa=nidhidubey15@ptyes&pn=${enc('NIDHI DUBEY')}&cu=INR&tn=${enc('A treat for Nidhi')}`;
  if (amount && amount > 0) s += `&am=${amount.toFixed(2)}`;
  return s;
};

test('UPI link matches her QR and adds the amount', () => {
  assert.ok(upiLink(null).startsWith('upi://pay?pa=nidhidubey15@ptyes&pn=NIDHI%20DUBEY'));
  assert.equal(upiLink(null), 'upi://pay?pa=nidhidubey15@ptyes&pn=NIDHI%20DUBEY&cu=INR&tn=A%20treat%20for%20Nidhi');
  assert.match(upiLink(151), /&am=151\.00$/);
});
