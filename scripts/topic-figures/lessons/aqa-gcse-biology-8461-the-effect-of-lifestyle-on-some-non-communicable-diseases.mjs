// AQA GCSE Biology 4.2.2: the six named effects of lifestyle (notes table).
import { grid } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-the-effect-of-lifestyle-on-some-non-communicable-diseases';
export const figures = [{
  name: '01-six-named-effects', after: '## The six named effects, explained',
  svg: grid('The six named lifestyle effects', 'Factor, effect and how it happens (GCSE depth)', ['Factor', 'Disease or effect', 'How'], [
    ['Diet, smoking, exercise', 'Cardiovascular disease', 'Saturated fat raises cholesterol, giving fatty deposits; smoke damages artery linings; exercise lowers risk'],
    ['Obesity', 'Type 2 diabetes', 'Body cells stop responding properly to insulin'],
    ['Alcohol', 'Liver and brain function', 'Liver cells damaged by long-term heavy drinking; brain function and reactions impaired'],
    ['Smoking', 'Lung disease and lung cancer', 'Tar damages airways and alveoli; carcinogens in tar'],
    ['Smoking and alcohol in pregnancy', 'Harm to unborn babies', 'Carbon monoxide reduces oxygen to the fetus (low birth weight, premature birth); alcohol harms development'],
    ['Carcinogens, including ionising radiation', 'Cancer', 'DNA damaged, leading to uncontrolled cell division'],
  ], [220, 200, 480], { W: 960, size: 17 }),
  alt: 'A table of six lifestyle factors, the disease or effect each causes and how. Diet, smoking and exercise affect cardiovascular disease. Obesity leads to type 2 diabetes because body cells stop responding properly to insulin. Alcohol affects liver and brain function. Smoking causes lung disease and lung cancer through tar. Smoking and alcohol in pregnancy harm unborn babies. Carcinogens, including ionising radiation, cause cancer by damaging DNA.',
  caption: 'Six named effects of lifestyle factors on non-communicable diseases.',
}];
