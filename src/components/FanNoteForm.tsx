'use client';

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { fanNotes } from '@/data/site';
import { Heart, Sparkle } from './Decor';
import { Camera, Close, Gift, Mask, Plane } from './Icons';
import { GiftCard, TreatChips, choiceOf } from './TreatCard';
import { rupees } from '@/lib/upi';

export const FAN_FORM = 'fan-note';
const LAST_SENT = 'fan-note-sent-at';
const MB = 1024 * 1024;

type Status = 'idle' | 'sending' | 'flying' | 'sent' | 'error';
type Attachment = { file: File; kind: 'photo' | 'video'; preview: string };

const fmtMB = (b: number) => `${(b / MB).toFixed(b < MB ? 2 : 1)} MB`;

/** Shrinks a phone photo (often 4–8 MB) to a sharp JPEG well under 1 MB, upright, with location data removed. */
async function shrinkPhoto(file: File, maxEdge: number): Promise<File> {
  if (file.type === 'image/gif') return file;
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const blob: Blob = await new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.86));
  const base = file.name.replace(/\.[^.]+$/, '') || 'photo';
  return new File([blob], `${base}.jpg`, { type: 'image/jpeg' });
}

/** Posts to Netlify Forms with upload progress (fetch can't report progress yet). */
function postWithProgress(body: FormData, onProgress: (p: number) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/__forms.html');
    xhr.timeout = 60_000;
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 400 ? resolve() : reject(new Error(String(xhr.status))));
    xhr.onerror = () => reject(new Error('network'));
    xhr.ontimeout = () => reject(new Error('timeout'));
    xhr.send(body);
  });
}

/**
 * A letter to Nidhi. No email, no phone: an optional name, a vibe, the note,
 * and one optional photo or short video. Posts to Netlify Forms; a Netlify
 * function forwards it to the fans' Telegram group.
 */
export default function FanNoteForm() {
  const { vibes, prompts, maxLength, cooldownSeconds, maxVideoMB, photoMaxEdge } = fanNotes;
  const [anon, setAnon] = useState(true);
  const [name, setName] = useState('');
  const [vibe, setVibe] = useState(vibes[0]);
  const [note, setNote] = useState('');
  const [att, setAtt] = useState<Attachment | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fileError, setFileError] = useState('');
  const [wait, setWait] = useState(0);
  const [treatOn, setTreatOn] = useState(false);
  const [treatId, setTreatId] = useState('chai');
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const sentWith = useRef<{ name: string; kind: string | null; treat: boolean }>({ name: '', kind: null, treat: false });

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

  // Arriving from the treat page (/notes/?treat=chai) opens the letter with that treat ticked.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('treat');
    if (t) { setTreatOn(true); setTreatId(choiceOf(t).id); }
  }, []);
  useEffect(() => () => { if (att?.preview) URL.revokeObjectURL(att.preview); }, [att]);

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

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    setFileError('');
    const isVideo = f.type.startsWith('video/') || /\.(mp4|mov|webm|m4v)$/i.test(f.name);
    const isImage = f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name);
    if (!isVideo && !isImage) return setFileError('Please choose a photo or a video.');

    if (isVideo) {
      if (f.size > maxVideoMB * MB) {
        return setFileError(`This video is ${fmtMB(f.size)}. Please send a clip under ${maxVideoMB} MB (about 15–20 seconds), or trim it first.`);
      }
      return setAtt({ file: f, kind: 'video', preview: URL.createObjectURL(f) });
    }

    setPreparing(true);
    try {
      const small = await shrinkPhoto(f, photoMaxEdge);
      setAtt({ file: small, kind: 'photo', preview: URL.createObjectURL(small) });
    } catch {
      // Some formats (like iPhone HEIC on Android browsers) can't be read here; send as-is if it fits.
      if (f.size <= maxVideoMB * MB) setAtt({ file: f, kind: 'photo', preview: '' });
      else setFileError('We couldn’t read this photo. Please try a JPG or PNG.');
    } finally {
      setPreparing(false);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = note.trim();
    if (text.length < 3 && !att) {
      setError('Write a few words or add a photo first.');
      noteRef.current?.focus();
      return;
    }
    if (wait > 0 || preparing) return;
    setError('');

    const form = new FormData(e.currentTarget);
    const body = new FormData();
    body.append('form-name', FAN_FORM);
    body.append('bot-field', String(form.get('bot-field') || ''));
    body.append('name', anon ? '' : name.trim().slice(0, 60));
    body.append('vibe', vibe);
    body.append('message', text.slice(0, maxLength));
    if (treatOn) {
      const c = choiceOf(treatId);
      body.append('treat', c.amount ? `${c.label} · ${rupees(c.amount)}` : c.label);
    }
    if (att) body.append('media', att.file, att.file.name);

    sentWith.current = { name: anon ? '' : name.trim(), kind: att?.kind ?? null, treat: treatOn };
    setProgress(0);
    setStatus('sending');
    try {
      await postWithProgress(body, setProgress);
      try { localStorage.setItem(LAST_SENT, String(Date.now())); } catch {}
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      setStatus(reduce ? 'sent' : 'flying');
      if (!reduce) setTimeout(() => setStatus('sent'), 1100);
      setNote('');
      setAtt(null);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    const { name: signed, kind, treat } = sentWith.current;
    return (
      <div className="note-sent" role="status">
        <div className="envelope" aria-hidden="true">
          <span className="env-flap" />
          <span className="env-seal"><Heart size={18} /></span>
          <Sparkle size={14} className="tw" style={{ position: 'absolute', top: -10, right: -6 }} />
          <Sparkle size={10} className="tw" style={{ position: 'absolute', bottom: 6, left: -14, animationDelay: '0.6s' }} />
        </div>
        <h2 className="h2">Your note is on its way <Heart size={22} /></h2>
        <p className="muted">
          It went straight to Nidhi{kind ? ` with your ${kind}` : ''}{signed ? `, signed “${signed}”` : ', with no name attached'}. Thank you for being kind.
        </p>
        <button type="button" className="btn btn-glass glass" onClick={() => setStatus('idle')}>Write another note</button>
        {!treat && (
          <a className="treat-nudge" href="/treat/">
            <span aria-hidden="true">☕</span>
            <span><b>Feeling generous?</b> You can also send her a little treat.</span>
          </a>
        )}
      </div>
    );
  }

  const left = maxLength - note.length;
  const sending = status === 'sending' || status === 'flying';

  return (
    <form className={`letter${status === 'flying' ? ' flying' : ''}`} name={FAN_FORM} method="POST" encType="multipart/form-data" onSubmit={onSubmit} noValidate>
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

      {/* Attachment: one photo or a short video */}
      <div className="attach">
        <input ref={fileRef} id="fan-media" type="file" accept="image/*,video/mp4,video/quicktime,video/webm" onChange={onFile} hidden />
        {att ? (
          <figure className={`att-card ${att.kind}`}>
            <span className="tape tape-lilac" aria-hidden="true" />
            <div className="att-media">
              {att.preview ? (
                att.kind === 'video'
                  ? <video src={att.preview} muted playsInline controls preload="metadata" />
                  // eslint-disable-next-line @next/next/no-img-element
                  : <img src={att.preview} alt="Your photo" />
              ) : <span className="att-fallback"><Camera size={26} /></span>}
            </div>
            <figcaption>
              <span className="hand">{att.kind === 'video' ? 'your video' : 'your photo'}</span>
              <small>{fmtMB(att.file.size)}</small>
            </figcaption>
            <button type="button" className="att-remove" onClick={() => setAtt(null)} aria-label={`Remove ${att.kind}`}><Close size={16} /></button>
          </figure>
        ) : (
          <button type="button" className="att-add" onClick={() => fileRef.current?.click()} disabled={preparing} aria-describedby="att-help">
            <span className="att-icon"><Camera size={22} /></span>
            <span className="att-txt">
              <b>{preparing ? 'Getting your photo ready…' : 'Add a photo or video'}</b>
              <small id="att-help">One per note · videos up to {maxVideoMB} MB</small>
            </span>
          </button>
        )}
        {fileError && <p className="err" role="alert">{fileError}</p>}
      </div>

      {/* Optional treat, sent over UPI alongside the note */}
      <div className={`treat-box${treatOn ? ' on' : ''}`}>
        <button type="button" className="treat-toggle" aria-expanded={treatOn} aria-controls="treat-panel" onClick={() => setTreatOn((v) => !v)}>
          <span className="tt-icon"><Gift size={20} /></span>
          <span className="tt-txt">
            <b>{treatOn ? 'Sending a treat with this note' : 'Add a little treat'}</b>
            <small>{treatOn ? 'pick one, pay by UPI, then send your note' : 'a chai, a book for class, or any amount'}</small>
          </span>
          <span className="tt-check" aria-hidden="true">{treatOn ? '✓' : '+'}</span>
        </button>
        {treatOn && (
          <div id="treat-panel" className="treat-panel">
            <TreatChips value={treatId} onChange={setTreatId} />
            <GiftCard choice={choiceOf(treatId)} compact />
          </div>
        )}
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
        <button
          type="submit"
          className="btn btn-primary send-btn"
          disabled={sending || preparing || wait > 0}
          style={status === 'sending' && att ? { ['--p' as string]: `${progress}%` } : undefined}
          data-progress={status === 'sending' && att ? '' : undefined}
        >
          {status === 'sending'
            ? (att ? `Sending ${progress}%` : 'Sending…')
            : wait > 0 ? `Next note in ${wait}s` : <>Send with love <Plane size={18} /></>}
        </button>
      </div>

      {status === 'error' && (
        <p className="err" role="alert" style={{ margin: 0 }}>
          Sorry, that didn&apos;t go through. {att?.kind === 'video' ? 'A shorter clip or a stronger connection may help. ' : ''}Please try again.
        </p>
      )}
      {att && <p className="att-note">Only send photos or videos that are yours to share.</p>}

      <div className="prompt-row" aria-label="Need an idea?">
        <span className="hand">stuck? write about…</span>
        {prompts.map((p, i) => (
          <button key={p.label} type="button" className={`sticky s${i % 4}`} onClick={() => pickPrompt(p)}>{p.label}</button>
        ))}
      </div>
    </form>
  );
}
