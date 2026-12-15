import type { CSSProperties } from 'react';
import type { Photo as P } from '@/lib/images';
import { cardSources } from '@/lib/images';

type Props = {
  photo: P;
  /** card = 4:5 crop · natural = original shape · story = 9:16 · square · full = largest */
  variant?: 'card' | 'natural' | 'story' | 'square' | 'full';
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Responsive, lazy-loading photo with a blurred preview while it loads. */
export default function Photo({ photo, variant = 'card', sizes = '50vw', priority, className, style }: Props) {
  const f = photo.files;
  let src: string;
  let srcSet: string | undefined;
  let width: number;
  let height: number;

  if (variant === 'card') {
    const { big, small } = cardSources(photo);
    ({ src, width, height } = big);
    srcSet = `${small.src} ${small.width}w, ${big.src} ${big.width}w`;
  } else if (variant === 'natural') {
    const md = f.md!, full = f.full!, th = f.thumb!;
    ({ src, width, height } = md);
    srcSet = `${th.src} ${th.width}w, ${md.src} ${md.width}w, ${full.src} ${full.width}w`;
  } else {
    const pick =
      (variant === 'story' && (f.story ?? f.portrait)) ||
      (variant === 'square' && (f.square ?? f.portrait)) ||
      f.full!;
    ({ src, width, height } = pick!);
    if (variant === 'full') srcSet = `${f.md!.src} ${f.md!.width}w, ${f.full!.src} ${f.full!.width}w`;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={{
        backgroundImage: `url(${photo.placeholder})`,
        backgroundSize: 'cover',
        objectPosition: `${photo.focal[0] * 100}% ${photo.focal[1] * 100}%`,
        ...style,
      }}
    />
  );
}
