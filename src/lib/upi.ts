import { treats } from '@/data/site';

const enc = (v: string) => encodeURIComponent(v);

/**
 * UPI payment link (NPCI format), matching her own QR: pa keeps a literal "@",
 * spaces are %20. Amount is optional; without it the payer types their own.
 */
export function upiLink(amount?: number | null) {
  let s = `upi://pay?pa=${treats.upiId}&pn=${enc(treats.payeeName)}&cu=INR&tn=${enc(treats.note)}`;
  if (amount && amount > 0) s += `&am=${amount.toFixed(2)}`;
  return s;
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
