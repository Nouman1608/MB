import { offersClasses, type Combination } from '../academic';
import { individualTrial } from '../../../functions/_lib/trial-selection';

/** Public study context only. Never pass answers, marks or visitor-entered text. */
export function studyTrial(path: string, selection: { course: Combination } | { ap: string }, topic?: string) {
  const query = new URLSearchParams();
  if ('course' in selection) {
    const c = selection.course;
    if (!offersClasses(c)) return undefined;
    const key = [c.boardSlug, c.qualificationSlug, c.subjectSlug].join('/');
    query.set('course', key);
    if (individualTrial(c.boardSlug, key, c.subject)) query.set('format', 'one-to-one');
  } else {
    query.set('program', 'ap');
    query.set('apCourse', selection.ap);
    query.set('format', 'one-to-one');
  }
  if (topic?.trim()) query.set('topic', topic.trim().slice(0, 120));
  query.set('study', path);
  query.set('source', 'resource');
  return '/trial/?' + query.toString();
}

export const studyHeader = (link?: string) => link?.replace(/source=resource$/, 'source=header');
