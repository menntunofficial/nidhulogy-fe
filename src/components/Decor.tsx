import type { CSSProperties, ReactNode } from 'react';
import Photo from './Photo';
import type { Photo as P } from '@/lib/images';

/** Four-point sparkle that twinkles. Decorative only. */
export function Sparkle({ size = 18, style, className = '' }: { size?: number; style?: CSSProperties; className?: string }) {
  return (
    <svg className={`sparkle ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d="M12 0c.9 6.2 5.8 11.1 12 12-6.2.9-11.1 5.8-12 12-.9-6.2-5.8-11.1-12-12C6.2 11.1 11.1 6.2 12 0z" fill="currentColor" />
    </svg>
  );
}

/** Hand-drawn underline that draws itself when its parent is revealed. */
export function Squiggle() {
  return (
    <svg className="squiggle" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 15c38-9 74-11 110-6 30 4 52 9 84 6 30-3 58-10 98-9" pathLength={1} />
    </svg>
  );
}

/** Small doodled arrow, for handwritten notes. */
export function Doodle({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 120 70" aria-hidden="true" style={style}>
      <path d="M6 10c26 2 52 10 70 28 8 8 14 17 18 26" pathLength={1} />
      <path d="M80 56l15 9 3-17" pathLength={1} />
    </svg>
  );
}

export function Heart({ size = 14 }: { size?: number }) {
  return (
    <svg className="heart" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3 4 6.9 4c2.2 0 3.7 1.2 5.1 3 1.4-1.8 2.9-3 5.1-3C21 4 23.1 8 21.6 11.6 19.5 16.4 12 21 12 21z" fill="currentColor" />
    </svg>
  );
}

/** Instant-photo frame with washi tape and a handwritten caption. */
export function Polaroid({
  photo,
  caption,
  tilt = 0,
  tape = 'pink',
  sizes = '(min-width: 960px) 30vw, 80vw',
  variant = 'card',
  className = '',
  delay,
  priority,
}: {
  photo: P;
  caption?: ReactNode;
  tilt?: number;
  tape?: 'pink' | 'lilac' | 'peach' | 'none';
  sizes?: string;
  variant?: 'card' | 'square' | 'story';
  className?: string;
  delay?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`polaroid reveal ${className}`} style={{ ['--tilt' as string]: `${tilt}deg`, ['--d' as string]: delay }}>
      {tape !== 'none' && <span className={`tape tape-${tape}`} aria-hidden="true" />}
      <div className="polaroid-img">
        <Photo photo={photo} variant={variant} sizes={sizes} priority={priority} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
