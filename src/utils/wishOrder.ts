export const FIRST_FIXED_WISH = 'Advance Happy Birthday Hermy Alagi';

export const MIDDLE_WISHES = [
  'Advance Happy Birthday Di En Alagu Bhuvaneswari',
  'Advance Happy Birthday Di En Alagu Bhuvanavey',
  'Advance Happy Birthday Prachu Bhuvana',
  'Advance Happy Birthday Prachu Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvana',
  'Advance Happy Birthday Di En Alagu Pondatiyeee',
  'Advance Happy Birthday Alage',
  'Advance Happy Birthday Chellame',
  'Advance Happy Birthday Thangame',
  'Advance Happy Birthday Di En Alagi',
  'Advance Happy Birthday Di En Hermy Alagi',
  'Advance Happy Birthday Di Ennavaley',
  'Advance Happy Birthday Papoooiii',
  'Advance Happy Birthday Di En Alagu Papooiii',
  'Advance Happy Birthday Ammu Kutty',
  'Advance Happy Birthday Di En Amulu Kutty',
  'Advance Happy Birthday Di En Ulage',
  'Advance Happy Birthday Di En Alagu Bujji Kutty',
  'Advance Happy Birthday Ammu Baby',
  'Advance Happy Birthday Amulu Baby',
  'Advance Happy Birthday Di En Alagu Kuttiye',
  'Advance Happy Birthday Di En Alagu kutty pilla',
  'Advance Happy Birthday Di En Alagu Chellame',
  'Advance Happy Birthday Di En Alagu Thangame',
  'Advance Happy Birthday Di En Alagu Papaaa',
  'Advance Happy Birthday Papaaaaaa',
  'Advance Happy Birthday Di En Alagu Papa vey',
  'Advance Happy Birthday Bujji Kutty',
  'Advance Happy Birthday Papu Kutty',
  'Advance Happy Birthday Di En Alagu Papu Kutty',
  'Advance Happy Birthday Di En Alagu Dhevatha Chella Thanga Peralagi Pondatiyeee',
  'Advance Happy Birthday Kutty Pisku',
  'Advance Happy Birthday Di En Alagu Kutty Chellame',
  'Advance Happy Birthday Di En Alagu Kutty Thangame',
  'Advance Happy Birthday Di En Uyirey',
  'Advance Happy Birthday Di En Uyirilum Melanavaley',
  'Advance Happy Birthday Di En Alagu Dhevathaiyeee',
  'Advance Happy Birthday Di En Alagiyeee',
  'Advance Happy Birthday Ammoiii',
  'Advance Happy Birthday Moiii',
  'Advance Happy Birthday Pallavi Amma',
  'Advance Happy Birthday Di En Thaarame',
  'Advance Happy Birthday Di En Alagu Thaarame',
  'Advance Happy Birthday Di En Alagu Chamathu Kutty',
  'Advance Happy Birthday Chamathu Kutty',
  'Advance Happy Birthday Kutty Alagi',
  'Advance Happy Birthday Anbe',
  'Advance Happy Birthday En Anbe',
  'Ammadi Advance Happy Birthday Di Ma',
  'Advance Happy Birthday Bablu',
  'Advance Happy Birthday Bablu Kutty',
  'Advance Happy Birthday Bablu Baby',
  'Advance Happy Birthday Di En Alagu Bablu',
  'Advance Happy Birthday Bommu Kutty',
  'Advance Happy Birthday Di En Alagu Bommu Kutty',
] as const;

export const LAST_FIXED_WISHES = [
  'Ummmmaaaa Papaaaa',
  'Oiii Angaium Ummmmmaa Papaaaaaaaaaa',
  'Ma Love You',
  'Love You Alage',
  'Love You Di En Alagu Pondatiyeeeeeeeeeee',
] as const;

const LAST_ORDER_KEY = 'p6-last-wish-order';

function shuffleArray<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function readPreviousSignature(): string {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return window.localStorage.getItem(LAST_ORDER_KEY) ?? '';
  } catch {
    return '';
  }
}

function saveSignature(signature: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LAST_ORDER_KEY, signature);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/**
 * Builds the 62-wish rotation with position 1 (#0) and 58–62 (#57–#61) locked
 * in exact order, and positions 2–57 shuffled freshly on every visit/refresh.
 */
export function buildShuffledWishes(
  rng: () => number = Math.random,
  previousSignature?: string
): string[] {
  const prevSig = previousSignature ?? readPreviousSignature();
  let shuffled = shuffleArray(MIDDLE_WISHES, rng);
  let nextSig = shuffled.join('||');

  // Ensure a different order from the previous visit whenever possible
  if (MIDDLE_WISHES.length > 1 && nextSig === prevSig) {
    for (let attempt = 0; attempt < 4 && nextSig === prevSig; attempt += 1) {
      shuffled = shuffleArray(MIDDLE_WISHES, rng);
      nextSig = shuffled.join('||');
    }
    if (nextSig === prevSig) {
      const [first, ...rest] = shuffled;
      shuffled = [...rest, first];
      nextSig = shuffled.join('||');
    }
  }

  saveSignature(nextSig);
  return [FIRST_FIXED_WISH, ...shuffled, ...LAST_FIXED_WISHES];
}
