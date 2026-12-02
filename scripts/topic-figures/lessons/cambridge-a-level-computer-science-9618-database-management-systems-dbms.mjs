// All access goes through the DBMS (revision notes, "One sentence to remember" and "What goes in a data dictionary").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-database-management-systems-dbms';

let body = '';
// users and programs
body += t(30, 148, 'Users and programs', { size: 18, weight: 700, fill: C.muted });
['User', 'User', 'Program'].forEach((s, i) => { body += cell(30, 164 + i * 92, 140, 62, s, { size: 19, weight: 700, fill: C.cream, edge: C.olive }); });
// DBMS
body += panel(290, 128, 330, 330, C.tealLight, C.tealDark);
body += ctext(455, 168, 'DBMS', { size: 28, weight: 700, fill: C.tealDark });
body += ctext(455, 192, 'every request goes through it', { size: 16, fill: C.muted });
[['One definition', 'data dictionary (metadata)'], ['One set of rules', 'data integrity'], ['One set of permissions', 'access rights']].forEach(([a, b], i) => {
  body += cell(310, 214 + i * 78, 290, 64, [a, b], { size: 17, weight: 700, fill: '#ffffff', edge: C.tealDark });
});
// database
body += cell(724, 220, 146, 150, ['Data', '(the database)'], { size: 17, weight: 700, fill: C.teal, edge: C.tealDark, sw: 3 });
// arrows: requests in, data between
[190, 282, 374].forEach((y) => { body += arr(172, y, 286, y); });
body += arr(624, 270, 720, 270) + arr(720, 320, 624, 320);
body += t(230, 178, 'requests', { size: 16, fill: C.muted, anchor: 'middle' });
body += t(672, 258, 'read', { size: 16, fill: C.muted, anchor: 'middle' });
body += t(672, 346, 'write', { size: 16, fill: C.muted, anchor: 'middle' });
body += panel(30, 500, 840, 74, '#ffffff', C.panelEdge);
body += ctext(W / 2, 528, 'A data dictionary lists table and field names, data types and sizes, keys, relationships,', { size: 16, fill: C.ink });
body += ctext(W / 2, 551, 'validation rules, indexes and access rights. It is metadata: data about the data.', { size: 16, fill: C.ink });

export const figures = [{
  name: '01-all-access-through-the-dbms',
  after: '## What a DBMS is',
  svg: svg(W, 610, 'All access goes through the DBMS', body),
  alt: 'Users and programs send requests to the DBMS, which sits between them and the data. The DBMS applies one definition (the data dictionary), one set of rules (data integrity) and one set of permissions (access rights) to every user and program, and reads from and writes to the database. A note lists what a data dictionary holds: table and field names, data types and sizes, keys, relationships, validation rules, indexes and access rights.',
  caption: 'Every user and program reaches the data through the DBMS, which applies one definition, one set of rules and one set of permissions.',
}];
