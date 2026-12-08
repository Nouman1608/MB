import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-life-in-the-usa';
export const figures = H.figure({
  name: '01-three-periods', after: "## Post-war America, 1945-68",
  title: 'Life in the USA, 1920-68', sub: 'The three parts of the option',
  alt: 'Flow of three periods: the Boom of the 1920s, the Depression and New Deal from 1929 to 1945, and post-war America from 1945 to 1968, each with what drove it and who gained less or what limits remained.',
  caption: 'Boom, bust and post-war change: learn the key facts and the limits in each period.',
}, (add) => {
  add((y) => H.flow(y, [
    { title: 'Boom, the 1920s', items: ['Low taxes, tariffs, mass production, credit and advertising', 'Not everyone gained: farmers, coal and textile workers, African Americans, immigrants'], tone: 'mustard' },
    { title: 'Depression and New Deal, 1929-45', items: ['Wall Street Crash; about 25 per cent unemployment by 1933; Roosevelt and the alphabet agencies', 'Limits: unemployment still high in 1938; African Americans, women, Indigenous peoples and tenant farmers gained less', 'War production ended mass unemployment'], tone: 'rust' },
    { title: 'Post-war America, 1945-68', items: ['Prosperity and suburbs; McCarthyism; New Frontier and Great Society', 'Civil rights: Brown (1954), Civil Rights Act (1964), Voting Rights Act (1965)', 'Limits: poverty remained among African Americans, in rural areas and in inner cities'], tone: 'teal' },
  ], { x: 40, w: 820 }));
});
