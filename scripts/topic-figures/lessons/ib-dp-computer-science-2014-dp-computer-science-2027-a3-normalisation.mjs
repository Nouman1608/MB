// Figures for IB DP Computer Science A3.2.5-A3.2.7 normalisation.
// Uses only the lesson's own student/course example: the flat table, the functional dependencies listed,
// the 2NF split (Student, Course, Enrolment) and the 3NF design (Student, Form, Course, Enrolment).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a3-normalisation';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const TEAL = [C.tealLight, C.tealDark], MUST = [C.cream, C.olive], RUST = ['#f6e4dc', C.rust], BLUE = ['#dfe9f6', C.blue];

// A small table: header (array), rows (arrays of strings), colour for key columns. Returns {svg, height}.
function table(x, y, cols, header, rows, { keys = [], size = 14, rh = 28, fills = {} } = {}) {
  const o = [];
  const w = cols.reduce((a, b) => a + b, 0);
  let cx = x;
  header.forEach((h, i) => {
    o.push(`<rect x="${cx}" y="${y}" width="${cols[i]}" height="${rh}" fill="${keys.includes(i) ? C.cream : C.tealLight}" stroke="${C.ink}" stroke-width="1.5"/>`);
    o.push(t(cx + 6, y + rh - 9, keys.includes(i) ? '<tspan text-decoration="underline">' + h + '</tspan>' : h, { size, weight: 700 }));
    cx += cols[i];
  });
  rows.forEach((r, ri) => {
    cx = x;
    r.forEach((c, i) => {
      const f = fills[ri + ':' + i] || '#ffffff';
      o.push(`<rect x="${cx}" y="${y + (ri + 1) * rh}" width="${cols[i]}" height="${rh}" fill="${f}" stroke="${C.panelEdge}" stroke-width="1.5"/>`);
      o.push(t(cx + 6, y + (ri + 1) * rh + rh - 9, c, { size }));
      cx += cols[i];
    });
  });
  return { svg: o.join(''), height: (rows.length + 1) * rh, width: w };
}

// ---------- 1. anomalies ----------
function anomalies() {
  const o = [];
  const cols = [84, 110, 94, 88, 98, 116, 80, 56];
  const hdr = ['StudentID', 'StudentName', 'FormGroup', 'FormTutor', 'CourseCode', 'CourseTitle', 'Teacher', 'Grade'];
  const rows = [
    ['S01', 'Amira Khan', '10B', 'Mr Shah', 'CS1', 'Programming', 'Ms Lee', 'A'],
    ['S01', 'Amira Khan', '10B', 'Mr Shah', 'MA2', 'Statistics', 'Mr Ode', 'B'],
    ['S02', 'Tom Rees', '10B', 'Mr Shah', 'CS1', 'Programming', 'Ms Lee', 'C'],
    ['S03', 'Lina Park', '10C', 'Ms Hart', 'AR1', 'Ceramics', 'Mrs Ito', 'B'],
  ];
  const fills = { '0:2': '#f6e4dc', '0:3': '#f6e4dc', '1:2': '#f6e4dc', '1:3': '#f6e4dc', '2:2': '#f6e4dc', '2:3': '#f6e4dc', '3:4': '#dfe9f6', '3:5': '#dfe9f6', '3:6': '#dfe9f6' };
  o.push(t(450, 100, 'One table for which students take which courses', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const tb = table(70, 120, cols, hdr, rows, { fills });
  o.push(tb.svg);
  const cards = [
    ['Update anomaly', RUST, 'If 10B’s form tutor changes, every 10B row must change. Miss one and the database contradicts itself.'],
    ['Insertion anomaly', MUST, 'A new drama course cannot be added until a student enrols: every row needs a student.'],
    ['Deletion anomaly', BLUE, 'If Lina Park leaves, deleting her row also removes the only record of Ceramics and its teacher.'],
  ];
  cards.forEach(([head, [f, e], txt], i) => {
    const x = 30 + i * 288, y = 306, w = 270, h = 190;
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${e}" stroke-width="3"/>`);
    o.push(t(x + w / 2, y + 36, head, { size: 20, weight: 700, anchor: 'middle', fill: e }));
    const ws = txt.split(' '); const ls = ['']; ws.forEach((w2) => { if ((ls[ls.length - 1] + ' ' + w2).trim().length > 29) ls.push(w2); else ls[ls.length - 1] = (ls[ls.length - 1] + ' ' + w2).trim(); });
    ls.forEach((l, k) => o.push(t(x + 16, y + 70 + k * 24, l, { size: 15 })));
  });
  o.push(t(450, 284, 'Shaded cells show the repeated facts behind each anomaly', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  const n = note(60, 526, 780, [
    'A poorly designed table stores the same fact in many rows, which causes anomalies.',
    'Normalisation organises data into related tables so each fact is stored once.',
  ]);
  o.push(n.svg);
  return svg(W, 526 + n.height + 40, 'Why normalise? The three anomalies', o.join('\n'));
}

// ---------- 2. functional dependencies ----------
function deps() {
  const o = [];
  o.push(t(450, 100, 'A → B: each value of A determines exactly one value of B', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  // left group: StudentID
  const A = (x, y, w, l, [f, e]) => o.push(box(x, y, w, 44, [l], { fill: f, edge: e, size: 16 }));
  A(40, 150, 130, 'StudentID', MUST);
  A(290, 130, 150, 'StudentName', TEAL);
  A(290, 190, 150, 'FormGroup', TEAL);
  o.push(arrow(172, 170, 288, 152, { w: 2.5 }));
  o.push(arrow(172, 174, 288, 210, { w: 2.5 }));
  A(540, 190, 150, 'FormTutor', RUST);
  o.push(arrow(442, 212, 538, 212, { w: 2.5, color: C.rust, marker: 'ahR' }));
  o.push(t(490, 268, 'FormGroup → FormTutor', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' }));
  // course group
  A(40, 320, 130, 'CourseCode', MUST);
  A(290, 300, 150, 'CourseTitle', TEAL);
  A(290, 360, 150, 'Teacher', TEAL);
  o.push(arrow(172, 340, 288, 322, { w: 2.5 }));
  o.push(arrow(172, 344, 288, 380, { w: 2.5 }));
  // composite
  A(530, 330, 230, '(StudentID, CourseCode)', BLUE);
  A(800, 330, 70, 'Grade', TEAL);
  o.push(arrow(762, 352, 798, 352, { w: 2.5 }));
  o.push(t(650, 398, 'a grade belongs to one student on one course', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(60, 430, 780, [
    'Each normal form removes a particular kind of unwanted dependency.',
    'StudentID → StudentName, FormGroup.   FormGroup → FormTutor.',
    'CourseCode → CourseTitle, Teacher.   (StudentID, CourseCode) → Grade.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'The key idea: functional dependency', o.join('\n'));
}

// ---------- 3. 1NF to 2NF ----------
function to2nf() {
  const o = [];
  o.push(box(30, 120, 840, 64, ['1NF table: one row per student-course pair, composite key (StudentID, CourseCode)', 'StudentName, FormGroup, FormTutor depend on StudentID only; CourseTitle, Teacher on CourseCode only'], { fill: '#ffffff', edge: C.ink, size: 16 }));
  o.push(arrow(450, 188, 450, 214, { w: 3 }));
  o.push(t(470, 208, 'remove partial dependencies', { size: 14, weight: 700, fill: C.rust }));
  const tbls = [
    [30, 'Student', ['StudentID', 'StudentName', 'FormGroup', 'FormTutor'], 'key: StudentID'],
    [330, 'Course', ['CourseCode', 'CourseTitle', 'Teacher'], 'key: CourseCode'],
    [630, 'Enrolment', ['StudentID', 'CourseCode', 'Grade'], 'key: StudentID + CourseCode'],
  ];
  tbls.forEach(([x, name, fields, key], i) => {
    const w = 240, y = 224;
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${44 + fields.length * 32 + 36}" rx="12" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`);
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="44" rx="12" fill="${C.tealDark}"/>`);
    o.push(t(x + w / 2, y + 30, name, { size: 20, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    fields.forEach((f, k) => {
      const isKey = (name === 'Student' && f === 'StudentID') || (name === 'Course' && f === 'CourseCode') || (name === 'Enrolment' && k < 2);
      o.push(t(x + 20, y + 44 + 26 + k * 32, f, { size: 17, weight: isKey ? 700 : 400, fill: isKey ? C.olive : C.ink }));
      if (name === 'Enrolment' && k < 2) o.push(t(x + w - 16, y + 44 + 26 + k * 32, 'FK', { size: 14, weight: 700, anchor: 'end', fill: C.blue }));
    });
    o.push(t(x + w / 2, y + 44 + fields.length * 32 + 26, key, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  const n = note(60, 462, 780, [
    'A table is in 2NF when every non-key attribute depends on the whole primary key.',
    'In Enrolment, StudentID and CourseCode form the key and are also foreign keys (FK).',
    'Only Grade depends on the whole key.',
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 40, 'Second normal form: removing partial dependencies', o.join('\n'));
}

// ---------- 4. 3NF design ----------
function to3nf() {
  const o = [];
  o.push(t(450, 100, 'FormGroup → FormTutor: FormTutor depends on the key only through FormGroup', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  const tbls = [
    [20, 'Form', ['FormGroup', 'FormTutor'], 'PK'],
    [245, 'Student', ['StudentID', 'StudentName', 'FormGroup'], 'FK'],
    [470, 'Enrolment', ['StudentID', 'CourseCode', 'Grade'], 'FKs'],
    [695, 'Course', ['CourseCode', 'CourseTitle', 'Teacher'], 'PK'],
  ];
  const y = 130, w = 180;
  tbls.forEach(([x, name, fields]) => {
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${44 + fields.length * 32 + 12}" rx="12" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`);
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="44" rx="12" fill="${C.tealDark}"/>`);
    o.push(t(x + w / 2, y + 30, name, { size: 20, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    fields.forEach((f, k) => {
      const key = (name === 'Form' && k === 0) || (name === 'Student' && k === 0) || (name === 'Enrolment' && k < 2) || (name === 'Course' && k === 0);
      o.push(t(x + 14, y + 44 + 26 + k * 32, f, { size: 16, weight: key ? 700 : 400, fill: key ? C.olive : C.ink }));
    });
  });
  // FK arrows: Student.FormGroup -> Form; Enrolment.StudentID -> Student; Enrolment.CourseCode -> Course
  const fy = (k) => y + 44 + 20 + k * 32;
  const FK = (d) => '<path d="' + d + '" fill="none" stroke="' + C.blue + '" stroke-width="2.5" marker-end="url(#ah)"/>';
  o.push(FK('M245 ' + fy(2) + ' L222 ' + fy(2) + ' L222 ' + fy(0) + ' L204 ' + fy(0)));
  o.push(FK('M470 ' + fy(0) + ' L430 ' + fy(0)));
  o.push(FK('M650 ' + fy(1) + ' L672 ' + fy(1) + ' L672 ' + fy(0) + ' L691 ' + fy(0)));
  o.push(t(450, 330, 'Bold gold = primary key; arrows = foreign keys', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  o.push(t(450, 372, 'Each anomaly is fixed', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const fixes = [['Update', 'Changing 10B’s tutor is one update to one row in Form'], ['Insertion', 'A drama course can be added to Course before anyone enrols'], ['Deletion', 'Deleting Lina’s enrolment removes one row; Ceramics remains in Course']];
  fixes.forEach(([h, txt], i) => {
    const x = 30 + i * 288;
    o.push(`<rect x="${x}" y="392" width="270" height="110" rx="12" fill="${TEAL[0]}" stroke="${TEAL[1]}" stroke-width="3"/>`);
    o.push(t(x + 14, 420, h, { size: 16, weight: 700, fill: C.tealDark }));
    const ws = txt.split(' '); const ls = ['']; ws.forEach((w2) => { if ((ls[ls.length - 1] + ' ' + w2).trim().length > 31) ls.push(w2); else ls[ls.length - 1] = (ls[ls.length - 1] + ' ' + w2).trim(); });
    ls.forEach((l, k) => o.push(t(x + 14, 444 + k * 20, l, { size: 14 })));
  });
  const n = note(60, 534, 780, [
    'In 3NF no non-key attribute depends on another non-key one (no transitive dependency).',
    'Every non-key attribute depends on the key, the whole key, and nothing but the key.',
    'Foreign keys enforce referential integrity and keep the tables joinable.',
  ]);
  o.push(n.svg);
  return svg(W, 534 + n.height + 40, 'Third normal form: the final design', o.join('\n'));
}

export const figures = [
  { name: '01-three-anomalies', after: '## Why normalise? The three anomalies', svg: anomalies(),
    alt: 'The flat student and course table with the repeated 10B and Mr Shah cells shaded, and the Ceramics course row shaded. Three cards explain the update anomaly (change every 10B row), the insertion anomaly (a new drama course cannot be added until a student enrols) and the deletion anomaly (deleting Lina Park removes the only record of Ceramics).',
    caption: 'Repeating facts in one table causes update, insertion and deletion anomalies.' },
  { name: '02-functional-dependencies', after: '## The key idea: functional dependency', svg: deps(),
    alt: 'Dependency diagram: StudentID determines StudentName and FormGroup; FormGroup determines FormTutor; CourseCode determines CourseTitle and Teacher; the pair StudentID and CourseCode together determine Grade.',
    caption: 'The functional dependencies in the student and course table.' },
  { name: '03-second-normal-form', after: '## Second normal form (2NF)', svg: to2nf(),
    alt: 'The 1NF table with composite key StudentID and CourseCode is split into three tables: Student (StudentID, StudentName, FormGroup, FormTutor), Course (CourseCode, CourseTitle, Teacher) and Enrolment (StudentID, CourseCode, Grade), whose key fields are also foreign keys.',
    caption: '2NF: each group of attributes moves to a table keyed by what it depends on.' },
  { name: '04-third-normal-form', after: '## Third normal form (3NF)', svg: to3nf(),
    alt: 'Final 3NF design of four tables: Form (FormGroup, FormTutor), Student (StudentID, StudentName, FormGroup), Enrolment (StudentID, CourseCode, Grade) and Course (CourseCode, CourseTitle, Teacher), linked by foreign keys. Changing a tutor is one update, a new course can be inserted before anyone enrols, and deleting an enrolment leaves the course.',
    caption: '3NF removes the transitive dependency by moving FormTutor into its own Form table.' },
];
