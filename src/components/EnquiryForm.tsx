'use client';

import { FormEvent, useEffect, useState } from 'react';
import { site } from '@/data/site';
import { whatsappLink } from '@/lib/contact';
import { Check } from './Icons';

export const FORM_NAME = 'enquiry';
export const PICK_EVENT = 'nidhulogy:pick-service';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 10;

export default function EnquiryForm() {
  const [services, setServices] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Service cards elsewhere on the page pre-select a service here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      setServices((s) => (s.includes(title) ? s : [...s, title]));
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, []);

  const toggle = (t: string) => setServices((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();

    const errs: Record<string, string> = {};
    if (!name) errs.name = 'Please add your name.';
    if (!email && !phone) errs.contact = 'Add an email or a WhatsApp number so we can reply.';
    if (email && !emailOk(email)) errs.email = 'That email looks incomplete.';
    if (phone && !phoneOk(phone)) errs.phone = 'Please include the full number with country code.';
    if (message.length < 10) errs.message = 'Tell us a little about what you have in mind.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }

    data.set('services', services.join(', ') || 'Not specified');
    data.set('form-name', FORM_NAME);
    data.set('page', window.location.href);

    setStatus('sending');
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      form.reset();
      setServices([]);
    } catch {
      setStatus('error');
    }
  }

  const wa = whatsappLink();

  if (status === 'sent') {
    return (
      <div className="success" role="status">
        <div className="tick"><Check size={30} /></div>
        <h3 className="h2" style={{ fontSize: 32 }}>Thank you!</h3>
        <p className="muted" style={{ margin: 0 }}>Your message is with Nidhi&apos;s team. {site.replyPromise}</p>
        <button type="button" className="btn btn-glass glass" onClick={() => setStatus('idle')}>Send another</button>
      </div>
    );
  }

  return (
    <form className="form" name={FORM_NAME} method="POST" onSubmit={onSubmit} noValidate>
      <p className="hp" aria-hidden="true">
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <label className="field">
        I am a
        <select className="inp" name="type" defaultValue={site.enquirerTypes[0]}>
          {site.enquirerTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>

      <div className="two">
        <label className="field">
          Your name
          <input className="inp" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
          {errors.name && <span id="e-name" className="err">{errors.name}</span>}
        </label>
        <label className="field">
          <span>Brand or company <span className="opt">(optional)</span></span>
          <input className="inp" name="brand" autoComplete="organization" />
        </label>
      </div>

      <div className="two">
        <label className="field">
          Email
          <input className="inp" name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={!!(errors.email || errors.contact)} aria-describedby={errors.email ? 'e-email' : errors.contact ? 'e-contact' : undefined} />
          {errors.email && <span id="e-email" className="err">{errors.email}</span>}
        </label>
        <label className="field">
          WhatsApp number
          <input className="inp" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
          {errors.phone && <span id="e-phone" className="err">{errors.phone}</span>}
        </label>
      </div>
      {errors.contact && <span id="e-contact" className="err">{errors.contact}</span>}

      <fieldset className="chips">
        <legend>I&apos;m interested in</legend>
        {site.services.map((s) => (
          <button key={s.id} type="button" className="chip" aria-pressed={services.includes(s.title)} onClick={() => toggle(s.title)}>
            {s.title}
          </button>
        ))}
      </fieldset>

      <div className="two">
        <label className="field">
          Budget
          <select className="inp" name="budget" defaultValue={site.budgets[0]}>
            {site.budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Dates <span className="opt">(optional)</span></span>
          <input className="inp" name="dates" placeholder="e.g. mid-January, flexible" />
        </label>
      </div>

      <label className="field">
        Message
        <textarea className="inp" name="message" rows={4} placeholder="The product, the idea, deliverables you have in mind…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
        {errors.message && <span id="e-message" className="err">{errors.message}</span>}
      </label>

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>

      {status === 'error' && (
        <p className="err" role="alert" style={{ margin: 0 }}>
          Sorry, that didn&apos;t go through. Please try again{wa ? <>, or <a href={wa}>message on WhatsApp</a></> : null}.
        </p>
      )}
      <p className="muted" style={{ margin: 0, fontSize: 12 }}>
        We only use your details to reply to you. See the <a href="/privacy/">privacy note</a>.
      </p>
    </form>
  );
}
