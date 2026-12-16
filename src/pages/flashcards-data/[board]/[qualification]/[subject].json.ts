/**
 * December 2026 -- /flashcards-data/{board}/{qualification}/{subject}.json:
 * every card of a course's flashcard deck, for the "all topics" study session
 * on the course's flashcard hub. The hub page lists the topics and links to
 * one page per topic (each of which shows its own cards); it no longer prints
 * every card of the deck, which repeated the topic pages' text. The study
 * script fetches this file only when it runs, so the cards stay out of the
 * hub's HTML.
 *
 * A static file at build time, like /practice-data/{code}.json. Served with
 * the site's default caching (revalidated on every visit), so a new build is
 * picked up at once.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { FLASHCARD_DECKS, type FlashcardDeck } from '../../../../data/flashcards/index.ts';
import { activeOnly } from '../../../../utils/academic/index.ts';
import { clientCards } from '../../../../utils/flashcards/client-cards.ts';

export const getStaticPaths: GetStaticPaths = () =>
  FLASHCARD_DECKS.flatMap((deck) => {
    const live = activeOnly().some((x) => x.boardSlug === deck.boardSlug && x.qualificationSlug === deck.qualificationSlug && x.subjectSlug === deck.subjectSlug);
    return live ? [{ params: { board: deck.boardSlug, qualification: deck.qualificationSlug, subject: deck.subjectSlug }, props: { deck } }] : [];
  });

export const GET: APIRoute = ({ props }) => {
  const { deck } = props as { deck: FlashcardDeck };
  const cards = clientCards(deck.cards.map((card) => ({ ...card, group: card.topic })), deck.tierScheme);
  return new Response(JSON.stringify(cards), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
