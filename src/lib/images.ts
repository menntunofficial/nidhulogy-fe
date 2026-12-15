import data from '@/data/images.json';

export type ImgFile = { src: string; width: number; height: number };
type Key = 'full' | 'md' | 'thumb' | 'portrait' | 'portraitSmall' | 'square' | 'squareSmall' | 'story' | 'wide';
export type Photo = {
  id: string;
  tier: 'A' | 'B';
  category: string;
  alt: string;
  tags: string[];
  picks: string[];
  focal: [number, number];
  orientation: 'portrait' | 'landscape';
  placeholder: string;
  files: Partial<Record<Key, ImgFile>>;
};

export const photos = data as unknown as Photo[];

export const byId = (id: string): Photo => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo id: ${id}`);
  return p;
};

export const byIds = (ids: string[]) => ids.map(byId);

export const byPick = (pick: string) => photos.find((p) => p.picks.includes(pick));

/** Card image for 4:5 grids: phone-size and full-size sources. */
export function cardSources(p: Photo) {
  const big = p.files.portrait ?? p.files.square!;
  const small = p.files.portraitSmall ?? p.files.squareSmall ?? big;
  return { big, small };
}
