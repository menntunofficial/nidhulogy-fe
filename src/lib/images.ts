import data from '@/data/images.json';

export type ImgFile = { src: string; width: number; height: number };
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
  files: Partial<Record<'full' | 'thumb' | 'portrait' | 'portraitSmall' | 'square' | 'squareSmall' | 'story' | 'wide', ImgFile>>;
};

export const photos = data as unknown as Photo[];

export const byId = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo id: ${id}`);
  return p;
};

export const byPick = (pick: string) => photos.find((p) => p.picks.includes(pick));

/** Gallery order: A tier first, then B. */
export const gallery = [...photos].sort((a, b) => (a.tier === b.tier ? 0 : a.tier === 'A' ? -1 : 1));

export const CATEGORY_LABELS: Record<string, string> = {
  beauty: 'Beauty',
  editorial: 'Editorial',
  ethnic: 'Ethnic',
  western: 'Western',
  travel: 'Travel',
  lifestyle: 'Lifestyle',
};

export const categories = ['beauty', 'editorial', 'ethnic', 'western', 'travel', 'lifestyle'].filter((c) =>
  photos.some((p) => p.category === c),
);

/** Card image for 4:5 grids: phone-size and full-size sources. */
export function cardSources(p: Photo) {
  const big = p.files.portrait ?? p.files.square!;
  const small = p.files.portraitSmall ?? p.files.squareSmall ?? big;
  return { big, small };
}
