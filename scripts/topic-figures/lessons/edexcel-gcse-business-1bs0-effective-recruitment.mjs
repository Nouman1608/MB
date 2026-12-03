import { compose, table, callout } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-effective-recruitment';
export const needs = ['Internal', 'External', 'Cheaper and quicker', 'Dearer and slower', 'fresh ideas'];
export const figures = [{
  name: '01-internal-v-external', after: '## Internal and external recruitment: matching method to need',
  svg: compose('Internal and external recruitment compared', [
    table({ size: 16, head: ['', 'Internal', 'External'], cols: [0.9, 1.6, 1.6], rows: [
      ['Examples of methods', 'Staff noticeboard, staff email, internal website', 'Job websites, agencies, newspapers, social media, job centre'],
      ['Cost and speed', 'Cheaper and quicker', 'Dearer and slower'],
      ['Candidate knowledge', 'Ability already known', 'Ability less certain'],
      ['Effect on staff', 'Motivates through promotion', 'Existing staff may feel overlooked'],
      ['New skills and ideas', 'None brought in', 'New skills and fresh ideas'],
      ['Knock-on effect', 'Leaves another vacancy to fill', 'No extra vacancy created'],
    ] }),
    callout(['Match to need: speed, low cost, loyalty point to internal. New skills, many posts, a specialist point to external.']),
  ]),
  alt: 'Table comparing internal and external recruitment. Methods: staff noticeboard, email and internal website versus job websites, agencies, newspapers, social media and job centre. Internal is cheaper and quicker, with ability already known, motivates through promotion, brings no new skills and leaves another vacancy. External is dearer and slower, with ability less certain, may leave staff feeling overlooked, brings new skills and creates no extra vacancy.',
  caption: 'Internal against external recruitment, and which needs each one suits.',
}];
