'use client';

import { site } from '@/data/site';
import { PICK_EVENT } from './EnquiryForm';
import { Chevron } from './Icons';

export default function Services() {
  return (
    <div className="services">
      {site.services.map((s, i) => (
        <a
          key={s.id}
          href="#contact"
          className="svc glass"
          onClick={() => window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: s.title }))}
        >
          <span className="num soft">{String(i + 1).padStart(2, '0')}</span>
          <span className="body">
            <b>{s.title}</b>
            <small>{s.line}</small>
          </span>
          <Chevron size={18} />
        </a>
      ))}
    </div>
  );
}
