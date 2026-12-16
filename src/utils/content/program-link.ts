/**
 * December 2026 -- the tuition programme page (/programs/<id>/) for a
 * qualification, so course hubs, the tutoring box on notes and checklist
 * pages, and the programme pages themselves can link to each other. Only the
 * five qualification programmes are mapped; anything else returns undefined
 * and no link is shown.
 */
import { LEVEL_FOR_QUALIFICATION } from '../academic/index.ts';

/** Programme id (src/content/programs/<id>.md) -> the qualification name used in link text. */
const PROGRAM_NAMES: Readonly<Record<string, string>> = {
  igcse: 'IGCSE',
  'o-levels': 'O Level',
  'a-levels': 'A Level',
  gcse: 'GCSE',
  ib: 'IB',
};

/** Programme id -> the matrix qualifications whose courses it teaches. */
export const PROGRAM_QUALIFICATIONS: Readonly<Record<string, readonly string[]>> = {
  igcse: ['igcse'],
  'o-levels': ['o-level'],
  'a-levels': ['a-level', 'as-level'],
  gcse: ['gcse'],
  ib: ['ib-dp', 'ib-myp'],
};

export interface ProgramLink { id: string; name: string; href: string }

/** A programme id ('igcse'), a resource level ('o-levels') or a qualification slug ('o-level'). */
export function programLinkFor(levelOrQualification: string | undefined): ProgramLink | undefined {
  if (!levelOrQualification) return undefined;
  const id = PROGRAM_NAMES[levelOrQualification] ? levelOrQualification : LEVEL_FOR_QUALIFICATION[levelOrQualification];
  if (!id || !PROGRAM_NAMES[id]) return undefined;
  return { id, name: PROGRAM_NAMES[id], href: `/programs/${id}/` };
}
