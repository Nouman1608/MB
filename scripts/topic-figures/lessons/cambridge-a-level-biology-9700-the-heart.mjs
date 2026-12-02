// Cambridge 9700 8.3: control of the heartbeat in seven steps (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-the-heart';
export const figures = [
  fig('01-heartbeat-control-steps', '## Control: SAN, AVN and Purkyne tissue',
    rowsFig('Control of the heartbeat in seven steps', [
      { head: '1. Myogenic', text: 'Cardiac muscle is myogenic.' },
      { head: '2. SAN', text: 'The SAN (right atrium wall) is the pacemaker; it sends waves of excitation.' },
      { head: '3. Atria', text: 'Waves spread over both atria: atrial systole.' },
      { head: '4. Blocked', text: 'Non-conducting tissue blocks direct spread to the ventricles.' },
      { head: '5. AVN', text: 'The AVN passes the wave on after a delay, so the atria finish emptying first.' },
      { head: '6. Purkyne', text: 'Purkyne tissue carries the wave down the septum to the apex, then up the ventricle walls.' },
      { head: '7. Ventricles', text: 'Ventricles contract from the apex upwards; blood is pushed into the arteries.', fill: '#dce9e7' },
    ], { per: 4, size: 15, gapX: 30 }),
    'Seven boxes in order: cardiac muscle is myogenic; the SAN in the right atrium wall is the pacemaker and sends waves of excitation; the waves spread over both atria causing atrial systole; non-conducting tissue blocks direct spread to the ventricles; the AVN passes the wave on after a delay so the atria finish emptying first; Purkyne tissue carries the wave down the septum to the apex and then up the ventricle walls; the ventricles contract from the apex upwards and blood is pushed into the arteries.',
    'The SAN starts each beat; the AVN delay lets the atria empty before the ventricles contract.'),
];
