// Figure for Edexcel IAL Maths YMA01 M2, Work and energy: the notes' up and down a rough slope table.
import { C, W, fig, t, arrow, poly, rect, sup } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m2-work-and-energy';

function slopePair() {
  const ca = 0.8, sa = 0.6; // drawing angle only
  const u = [ca, -sa], n = [-sa, -ca];
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const o = [];
  const panel = (top, head, up, eqn, why) => {
    o.push(rect(30, top, 840, 330, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(60, top + 38, head, { size: 21, weight: 700 }));
    const O = [90, top + 300];
    const A = add(O, u, 330);
    o.push(poly([O, [A[0], O[1]], A], C.rockDark, 3, C.sand));
    o.push(t(O[0] + 52, O[1] - 8, 'α', { size: 22, weight: 700 }));
    const P0 = add(O, u, 190), Cc = add(P0, n, 26);
    o.push(poly([add(P0, u, -26), add(P0, u, 26), add(add(P0, u, 26), n, 52), add(add(P0, u, -26), n, 52)], C.ink, 3, '#ffffff'));
    const arr = (p, v, k, col, mk, w = 4) => { const q = add(p, v, k); o.push(arrow(p[0], p[1], q[0], q[1], { w, color: col, marker: mk })); return q; };
    // motion arrow beside the block
    const ms = add(Cc, n, 70);
    const qm = arr(ms, u, up ? 80 : -80, C.ink, 'ah', 5);
    o.push(t(up ? qm[0] + 12 : qm[0] - 10, up ? qm[1] - 10 : qm[1] - 14, 'motion', { size: 19, weight: 700, anchor: up ? 'start' : 'end' }));
    // gravity component down the slope, from the centre of the block
    const qg = arr(Cc, u, -75, C.rust, 'ahR');
    o.push(t(qg[0] - 10, qg[1] - 12, 'mg sin α', { size: 19, weight: 700, anchor: 'end', fill: C.rust }));
    // friction at the base, against the motion
    const start = add(add(O, u, up ? 150 : 222), n, 8);
    const qf = arr(start, u, up ? -45 : 45, C.olive, 'ahO');
    o.push(t(up ? qf[0] - 8 : qf[0] + 8, up ? qf[1] - 12 : qf[1] + 28, 'F', { anchor: up ? 'end' : 'start', size: 22, weight: 700, fill: C.olive }));
    eqn.forEach((l, i) => o.push(t(480, top + 112 + i * 38, l[0], { size: l[1] ? 22 : 19, weight: l[1] ? 700 : 400, fill: l[1] ? C.tealDark : C.ink })));
    why.forEach((l, i) => o.push(t(480, top + 215 + i * 28, l, { size: 18, fill: C.muted })));
  };
  panel(110, 'Up the slope', true, [['Gravity component and friction'], ['both act against the motion.'], [`½mu${sup('2')} = mgd sin α + Fd`, 1]], []);
  panel(470, 'Down the slope', false, [['Only friction acts against'], ['the motion (gravity helps).'], [`mgd sin α = ½mv${sup('2')} + Fd`, 1]], []);
  o.push(t(450, 850, 'It slides back only if mg sin α &gt; μmg cos α, that is if μ &lt; tan α.', { size: 18, anchor: 'middle', weight: 700, fill: C.tealDark }));
  o.push(t(450, 880, 'It always returns slower than it left.', { size: 18, anchor: 'middle', weight: 700, fill: C.tealDark }));
  return fig(910, 'Energy equations on a rough slope', o.join('\n'), 'Work done by gravity and friction over a distance d along the slope');
}

export const figures = [
  { name: '01-rough-slope-up-and-down', after: '## Worked example 1: up a rough slope and back down', svg: slopePair(),
    alt: 'Two diagrams of a block on a rough slope inclined at α. Going up, gravity (mg sin α) and friction F both act down the slope against the motion: ½mu² = mgd sin α + Fd. Going down, only friction acts against the motion: mgd sin α = ½mv² + Fd.',
    caption: 'Up and down a rough slope: going up, gravity and friction both oppose the motion (½mu² = mgd sin α + Fd); going down only friction does (mgd sin α = ½mv² + Fd).' },
];
