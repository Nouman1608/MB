import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'ib-dp-psychology-bystanderism';
export const figures = H.figure({
  name: '01-decision-model', after: "## Three inhibiting processes",
  title: 'Five-stage decision model', sub: 'Where helping can stall (Latané and Darley)',
  alt: 'Flow of the five decision stages: notice, interpret, take responsibility, decide how, act. Pluralistic ignorance can block stage two, diffusion of responsibility stage three, and audience inhibition stage five.',
  caption: 'Each inhibiting process acts at a particular stage; name the process, not just the bystander effect.',
}, (add) => {
  const stages = [
    ['1. Notice the event'],
    ['2. Interpret it as an emergency', 'Pluralistic ignorance', "Others' calm suggests no emergency (smoke-filled room study)"],
    ['3. Take responsibility', 'Diffusion of responsibility', 'Each feels less obliged to act (intercom seizure study)'],
    ['4. Decide how to help'],
    ['5. Act', 'Audience inhibition', 'Fear of embarrassment or judgement in front of others'],
  ];
  add((y) => {
    let yy = y, out = '';
    stages.forEach(([s, name, text], i) => {
      const side = name ? H.card(440, yy, 430, { title: name, items: [text], tone: 'rust' }) : { h: 0 };
      const h = Math.max(side.h, 62);
      out += H.card(30, yy, 330, { title: s, tone: 'teal', center: true, h }).svg;
      if (name) out += H.card(440, yy, 430, { title: name, items: [text], tone: 'rust', h }).svg + H.arrow(436, yy + h / 2, 366, yy + h / 2, { color: H.C.rust, marker: 'ahR' });
      yy += h;
      if (i < stages.length - 1) { out += H.down(195, yy, 28); yy += 28; }
    });
    return { svg: out, h: yy - y };
  });
  add(H.note('Rust boxes are inhibiting processes: they make helping at that stage less likely.', 'white'));
});
