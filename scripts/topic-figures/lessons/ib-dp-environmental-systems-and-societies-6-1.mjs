// IB DP ESS 6.1 Atmosphere: the four layers and their temperature trends (guide and notes agree; mesopause given as about 80-85 km, the range common to both).
import { C, svg, panel, t } from '../style.mjs';
import { arr, F } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-6-1';

const layers = [
  { name: 'Thermosphere', ht: 'above the mesosphere', up: true, trend: 'Temperature rises with height', why: 'absorbs high-energy solar radiation', fill: '#efc9bd', below: 'mesopause' },
  { name: 'Mesosphere', ht: 'about 50 to 80–85 km', up: false, trend: 'Temperature falls with height', why: 'little ozone; very thin air', fill: '#cfdcee', below: 'stratopause' },
  { name: 'Stratosphere', ht: 'about 12 to 50 km', up: true, trend: 'Temperature rises with height', why: 'ozone absorbs UV', fill: '#f2e7b8', below: 'tropopause' },
  { name: 'Troposphere', ht: 'surface to about 12 km;|higher at the equator', up: false, trend: 'Temperature falls with height', why: 'heated from the ground; rising air expands and cools', fill: '#d5e6c6', below: null },
];

function fig() {
  const o = [];
  layers.forEach((l, i) => {
    const y = 120 + i * 128;
    o.push(`<rect x="30" y="${y}" width="840" height="92" rx="14" fill="${l.fill}" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(t(52, y + 38, l.name, { size: 24, weight: 700 }));
    l.ht.split('|').forEach((h, k) => o.push(t(52, y + 62 + k * 20, h, { size: 15, fill: C.muted })));
    if (l.up) o.push(arr(358, y + 70, 358, y + 22, { color: C.rust, marker: 'ahR', w: 5 }));
    else o.push(arr(358, y + 22, 358, y + 70, { color: C.blue, marker: 'ah', w: 5 }));
    o.push(t(395, y + 40, l.trend, { size: 19, weight: 700, fill: l.up ? C.rust : C.blue }));
    o.push(t(395, y + 68, l.why, { size: 17 }));
    if (l.below) {
      o.push(`<line x1="30" y1="${y + 116}" x2="870" y2="${y + 116}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="6 5"/>`);
      o.push(t(850, y + 110, l.below, { size: 14, fill: C.muted, anchor: 'end' }));
    }
  });
  o.push(t(450, 636, 'Layers are not drawn to scale. Height increases upwards.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, 665, 'Layers of the atmosphere', o.join('\n'), 'Temperature trend in each layer, and why');
}

export const figures = [
  { name: '01-atmosphere-layers', after: '## Layers and the temperature profile', svg: fig(),
    alt: 'Four stacked layers, top to bottom. Thermosphere, above the mesosphere: temperature rises with height because it absorbs high-energy solar radiation. Mesosphere, about 50 to 80-85 km: temperature falls with height; little ozone and very thin air. Stratosphere, about 12 to 50 km: temperature rises with height because ozone absorbs UV. Troposphere, surface to about 12 km: temperature falls with height because it is heated from the ground and rising air expands and cools. The mesopause, stratopause and tropopause separate the layers.',
    caption: 'Temperature alternately falls and rises through the four layers, and the boundaries are the tropopause, stratopause and mesopause.' },
];
