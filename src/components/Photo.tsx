import type { CSSProperties } from 'react';
import type { Photo as P } from '@/lib/images';
import { cardSources } from '@/lib/images';

type Props = {
  photo: P;
  variant?: 'card' | 'story' | 'square' | 'full';
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** A responsive, lazy-loading photo with a blurred preview while it loads. */
export default function Photo({ photo, variant = 'card', sizes = '50vw', priority, className, style }: Props) {
  let src = '';
  let srcSet: string | undefined;
  let width = 0;
  let height = 0;

  if (variant === 'card') {
    const { big, small } = cardSources(photo);
    src = big.src;
    srcSet = `${small.src} ${small.width}w, ${big.src} ${big.width}w`;
    width = big.width;
    height = big.height;
  } else {
    const f =
      (variant === 'story' && (photo.files.story ?? photo.files.portrait)) ||
      (variant === 'square' && (photo.files.square ?? photo.files.portrait)) ||
      photo.files.full!;
    src = f!.src;
    width = f!.width;
    height = f!.height;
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
