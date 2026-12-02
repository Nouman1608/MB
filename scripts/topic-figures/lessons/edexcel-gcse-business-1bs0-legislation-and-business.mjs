import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-legislation-and-business';
export const needs = ['Quality', 'Consumer rights', 'Recruitment', 'Pay', 'Discrimination', 'Health and safety', 'Risk assessments'];
export const figures = [{
  name: '01-principles-actions', after: '## Employment law in practice',
  svg: compose('What each principle means for a business', [
    table({ head: ['Principle', 'Business action'], cols: [1, 2.4], rows: [
      ['Quality', 'Choose reliable suppliers; check goods; describe products accurately'],
      ['Consumer rights', 'Returns and complaints process; budget for refunds; train staff'],
      ['Recruitment', 'Fair adverts and selection based on ability; keep records'],
      ['Pay', 'At least the legal minimum; accurate and on time'],
      ['Discrimination', 'Equal treatment in hiring, pay, training and promotion'],
      ['Health and safety', 'Risk assessments; safe equipment; training; protective clothing'],
    ] }),
  ]),
  alt: 'Table of six legal principles and the business action each requires. Quality: choose reliable suppliers, check goods and describe products accurately. Consumer rights: a returns and complaints process, budget for refunds and train staff. Recruitment: fair adverts and selection based on ability. Pay: at least the legal minimum, accurate and on time. Discrimination: equal treatment in hiring, pay, training and promotion. Health and safety: risk assessments, safe equipment, training and protective clothing.',
  caption: 'Quality and consumer rights come from consumer law; recruitment, pay, discrimination and health and safety from employment law.',
}];
