'use client';

import { useEffect } from 'react';

// Everything the site itself places directly in <body>. Anything else fixed in the
// bottom-right corner is a host-added overlay (Netlify's "Powered by Netlify" badge).
const OURS =
  'script,style,link,noscript,template,next-route-announcer,header,main,footer,nav,.skip,.orbs,.grain,.progress,.topbar,.bottombar,.sheet,.sheet-backdrop,[data-ours]';

/** How far the bottom bar must rise to sit just above a host overlay in the bottom-right corner. */
function measure(prev: number): number {
  if (innerWidth >= 960) return 0;
  let found = false;
  let top = Infinity;
  for (const el of Array.from(document.body.children) as HTMLElement[]) {
    if (el.matches(OURS)) continue;
    const parts: Element[] = [el, ...Array.from(el.querySelectorAll('iframe'))];
    if (el.shadowRoot) parts.push(...Array.from(el.shadowRoot.querySelectorAll('*')).slice(0, 40));
    for (const c of parts) {
      const cs = getComputedStyle(c);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const r = c.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.bottom < innerHeight - 120 || r.right < innerWidth * 0.5) continue;
      found = true;
      // Only the small resting badge sets the lift; an opened card shouldn't throw the bar to mid-screen.
      if (r.top > innerHeight * 0.65) top = Math.min(top, r.top);
    }
  }
  if (!found) return 0;
  return top === Infinity ? prev : Math.ceil(innerHeight - top + 8);
}

/**
 * On phones, Netlify's free-plan badge sits where our bottom bar is. This doesn't touch the
 * badge: it moves our bar up just above it while the badge is showing, and back down once a
 * visitor hides it (Netlify offers "Hide this badge" when the badge is tapped).
 */
export default function BadgeSpace() {
  useEffect(() => {
    let lift = 0;
    const apply = () => {
      const next = measure(lift);
      if (next !== lift) {
        lift = next;
        document.documentElement.style.setProperty('--badge-lift', `${lift}px`);
      }
    };
    apply();
    const mo = new MutationObserver(apply);
    mo.observe(document.body, { childList: true });
    const t = setInterval(apply, 1500);
    addEventListener('resize', apply);
    return () => {
      mo.disconnect();
      clearInterval(t);
      removeEventListener('resize', apply);
    };
  }, []);
  return null;
}
