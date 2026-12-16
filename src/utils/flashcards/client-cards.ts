/**
 * December 2026 -- the compact card shape the flashcard study script reads
 * (src/scripts/flashcard-ui.ts). One function, used both for the cards a
 * topic page embeds and for the deck file a course's flashcard hub loads
 * (src/pages/flashcards-data/...), so the two cannot drift apart.
 */
import type { Flashcard, TierScheme } from '../../data/flashcards/types.ts';

export interface ClientCard { id: string; f: string; b: string; g: string; sup: boolean }

export function clientCards(
  cards: readonly (Pick<Flashcard, 'id' | 'front' | 'back' | 'tier'> & { group: string })[],
  tierScheme?: TierScheme,
): ClientCard[] {
  return cards.map((c) => ({ id: c.id, f: c.front, b: c.back, g: c.group, sup: !!tierScheme && c.tier === 'upper' }));
}
