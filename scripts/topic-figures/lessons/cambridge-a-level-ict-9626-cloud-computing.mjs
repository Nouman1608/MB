import { svg } from '../style.mjs';
import { C, W, card, pill } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-cloud-computing';

let b = pill(20, 112, 420, 36, 'Service types', { fill: C.tealLight });
b += pill(460, 112, 420, 36, 'Deployment types', { fill: C.cream });
const svc = [
  ['SaaS', 'A finished application used through a browser', 'Example: web email, online office tools'],
  ['PaaS', 'A platform to build and run applications', 'Example: developers deploy a web app'],
  ['IaaS', 'Virtual servers, storage and networks', 'Example: a company rents servers'],
];
const dep = [
  ['Public cloud', 'Shared by many customers', 'Example: photo storage'],
  ['Private cloud', 'Used by one organisation', "Example: a bank's own system"],
  ['Hybrid cloud', 'Public and private combined', 'Example: confidential data private, extra capacity public'],
];
svc.forEach(([h, m, e], i) => { b += card(20, 166 + i * 136, 420, h, m + '\n' + e, { h: 124, size: 17, padTop: 14, fill: C.tealLight, edge: C.tealDark }).svg; });
dep.forEach(([h, m, e], i) => { b += card(460, 166 + i * 136, 420, h, m + '\n' + e, { h: 124, size: 17, padTop: 14, fill: C.cream, edge: C.olive }).svg; });

export const figures = [{
  name: '01-service-and-deployment-types',
  after: '## Characteristics',
  svg: svg(W, 590, 'Cloud service and deployment types', b),
  alt: 'Two columns. Service types: SaaS is a finished application through a browser, such as web email; PaaS is a platform to build and run applications; IaaS is virtual servers, storage and networks that a company rents. Deployment types: a public cloud is shared by many customers, a private cloud is used by one organisation, and a hybrid cloud combines public and private.',
  caption: 'Cloud service types (SaaS, PaaS, IaaS) and deployment types (public, private, hybrid).',
}];
