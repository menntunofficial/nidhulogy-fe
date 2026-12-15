'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { fanNotes } from '@/data/site';
import { Heart, Sparkle } from './Decor';
import { Mask, Plane } from './Icons';

export const FAN_FORM = 'fan-note';
const LAST_SENT = 'fan-note-sent-at';

type Status = 'idle' | 'sending' | 'flying' | 'sent' | 'error';

/**
 * A letter to Nidhi. No email, no phone: only an optional name, a vibe and the note.
 * Posts to Netlify Forms; a Netlify function forwards it to the fans' Telegram group.
 */
export default function FanNoteForm() {
  const { vibes, prompts, maxLength, cooldownSeconds } = fanNotes;
  const [anon, setAnon] = useState(true);
  const [name, setName] = useState('');
  const [vibe, setVibe] = useState(vibes[0]);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [wait, setWait] = useState(0);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // A short pause between notes keeps the inbox free of accidental double sends and floods.
  useEffect(() => {
    const tick = () => {
      let last = 0;
      try { last = Number(localStorage.getItem(LAST_SENT) || 0); } catch {}
      setWait(Math.max(0, Math.ceil((last + cooldownSeconds * 1000 - Date.now()) / 1000)));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [cooldownSeconds, status]);

  useEffect(() => { if (!anon) nameRef.current?.focus(); }, [anon]);

  const pickPrompt = (p: (typeof prompts)[number]) => {
    setVibe(p.vibe);
    if (!note.trim()) setNote(p.start);
    requestAnimationFrame(() => {
      const el = noteRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    });
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = note.trim();
    if (text.length < 3) {
      setError('Write a few words first.');
      noteRef.current?.focus();
      return;
    }
    if (wait > 0) return;
    setError('');

    const form = new FormData(e.currentTarget);
    const body = new URLSearchParams({
      'form-name': FAN_FORM,
      'bot-field': String(form.get('bot-field') || ''),
      name: anon ? '' : name.trim().slice(0, 60),
      vibe,
      message: text.slice(0, maxLength),
    });

    setStatus('sending');
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { localStorage.setItem(LAST_SENT, String(Date.now())); } catch {}
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      setStatus(reduce ? 'sent' : 'flying');
      if (!reduce) setTimeout(() => setStatus('sent'), 1100);
      setNote('');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="note-sent" role="status">
        <div className="envelope" aria-hidden="true">
          <span className="env-flap" />
          <span className="env-seal"><Heart size={18} /></span>
          <Sparkle size={14} className="tw" style={{ position: 'absolute', top: -10, right: -6 }} />
          <Sparkle size={10} className="tw" style={{ position: 'absolute', bottom: 6, left: -14, animationDelay: '0.6s' }} />
        </div>
        <h2 className="h2">Your note is on its way <Heart size={22} /></h2>
        <p className="muted">It went straight to Nidhi{anon || !name.trim() ? ', with no name attached' : `, signed “${name.trim()}”`}. Thank you for being kind.</p>
        <button type="button" className="btn btn-glass glass" onClick={() => setStatus('idle')}>Write another note</button>
      </div>
    );
  }

  const left = maxLength - note.length;

  return (
    <form className={`letter${status === 'flying' ? ' flying' : ''}`} name={FAN_FORM} method="POST" onSubmit={onSubmit} noValidate>
      <span className="tape tape-pink" aria-hidden="true" />
      <p className="hp" aria-hidden="true">
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <fieldset className="vibes">
        <legend>What kind of note is it?</legend>
        {vibes.map((v) => (
          <button key={v} type="button" className="vibe" aria-pressed={vibe === v} onClick={() => setVibe(v)}>{v}</button>
        ))}
      </fieldset>

      <label className="letter-body">
        <span className="hand dear">Dear Nidhi,</span>
        <textarea
          ref={noteRef}
          name="message"
          className="lined"
          rows={6}
          maxLength={maxLength}
          value={note}
          onChange={(e) => { setNote(e.target.value); if (error) setError(''); }}
          placeholder="Write anything: what you loved, a question, an idea…"
          aria-invalid={!!error}
          aria-describedby={`note-count${error ? ' note-err' : ''}`}
        />
      </label>
      <div className="note-meta">
        {error ? <span id="note-err" className="err">{error}</span> : <span />}
        <span id="note-count" className={`count${left < 80 ? ' low' : ''}`} aria-live="polite">{left} left</span>
      </div>

      <div className="sign">
        <span className="hand">— from</span>
        {anon ? (
          <span className="hand anon-name"><Mask size={20} /> a secret admirer</span>
        ) : (
          <input
            ref={nameRef}
            className="sign-inp hand"
            name="name"
            value={name}
            maxLength={60}
            onChange={(e) => setName(e.target.value)}
            placeholder="your name or nickname"
            autoComplete="nickname"
            aria-label="Your name or nickname"
          />
        )}
      </div>

      <div className="letter-foot">
        <button type="button" role="switch" aria-checked={anon} className="anon-switch" onClick={() => setAnon((a) => !a)}>
          <span className="as-track" aria-hidden="true"><span className="as-knob" /></span>
          Stay anonymous
        </button>
        <button type="submit" className="btn btn-primary send-btn" disabled={status === 'sending' || status === 'flying' || wait > 0}>
          {status === 'sending' ? 'Sending…' : wait > 0 ? `Next note in ${wait}s` : <>Send with love <Plane size={18} /></>}
        </button>
      </div>

      {status === 'error' && (
        <p className="err" role="alert" style={{ margin: 0 }}>Sorry, that didn&apos;t go through. Please try again in a moment.</p>
      )}

      <div className="prompt-row" aria-label="Need an idea?">
        <span className="hand">stuck? write about…</span>
        {prompts.map((p, i) => (
          <button key={p.label} type="button" className={`sticky s${i % 4}`} onClick={() => pickPrompt(p)}>{p.label}</button>
        ))}
      </div>
    </form>
  );
}
