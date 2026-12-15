/** Only a relative study-page path is retained, never a query, fragment or external URL. */
export function isStudyPage(value: string): boolean {
  return value.length <= 220 && /^\/(?:resources|advanced-course-resources|flashcards|practice)\/(?:[a-z0-9-]+\/)+$/i.test(value);
}

/** Shared by the booking form and the enquiry worker. */
export function individualCourse(board: string, subjectSlug: string): boolean {
  return board === 'ocr' || (board === 'oxfordaqa' && ['islamiyat', 'pakistan-studies'].includes(subjectSlug));
}

export function individualTrial(board: string, course: string, subject: string): boolean {
  if (board === 'ib' || board === 'college-board') return true;
  const slug = course.split('/')[2] || '';
  return individualCourse(board, slug) ||
    (board === 'oxfordaqa' && /\b(islamiyat|pakistan[ -]+studies)\b/i.test(subject));
}

export function programmeBoard(qualification: string): string {
  if (qualification === 'ib-myp' || qualification === 'ib-dp') return 'ib';
  return qualification === 'ap' ? 'college-board' : '';
}
