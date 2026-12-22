/**
 * Romantic emoji pool for all NON-wish texts (no fire emojis).
 * Persists the last visit's picks in localStorage so every time the
 * website is opened again, every single label gets a fresh emoji,
 * and no two labels share the same emoji in the same visit.
 */
const STORAGE_KEY = 'p6-last-nonwish-emojis';

export const ROMANTIC_EMOJI_POOL = [
  '🥰', '😘', '💞', '😍', '💗', '💓',
  '💖', '💕', '💘', '💝', '💋', '❤️',
] as const;

export interface NonWishEmojis {
  outerTitle: string;
  outerCaption: string;
  openButton: string;
  cardLove: string;
  revealLove: string;
  revealHeading: string;
}

const KEYS: (keyof NonWishEmojis)[] = [
  'outerTitle',
  'outerCaption',
  'openButton',
  'cardLove',
  'revealLove',
  'revealHeading',
];

function readPrevious(): Partial<NonWishEmojis> {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<NonWishEmojis>;
  } catch {
    return {};
  }
}

function saveCurrent(next: NonWishEmojis): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickFreshNonWishEmojis(): NonWishEmojis {
  const prev = readPrevious();
  const used = new Set<string>();
  const result = {} as NonWishEmojis;

  for (const key of KEYS) {
    const shuffled = shuffle(ROMANTIC_EMOJI_POOL);
    const chosen =
      shuffled.find((emoji) => !used.has(emoji) && emoji !== prev[key]) ??
      shuffled.find((emoji) => !used.has(emoji)) ??
      ROMANTIC_EMOJI_POOL[0];
    used.add(chosen);
    result[key] = chosen;
  }

  saveCurrent(result);
  return result;
}
