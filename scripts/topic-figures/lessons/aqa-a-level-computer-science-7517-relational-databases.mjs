// Identifying keys (revision notes 4.10.2): Teacher and Department linked by DepartmentID; Enrolment with a composite primary key.
import { C, svg, t, ctext, W, dbTable } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-relational-databases';
export const keys = ['TeacherID', 'DepartmentID', 'Enrolment', 'StudentID, CourseID'];

const teacher = dbTable(30, 130, 250, 'Teacher', [{ n: 'TeacherID', pk: 1 }, { n: 'Name' }, { n: 'DepartmentID', fk: 1 }]);
const dept = dbTable(335, 130, 250, 'Department', [{ n: 'DepartmentID', pk: 1 }, { n: 'DepartmentName' }, { n: 'Room' }]);
const enrol = dbTable(630, 130, 240, 'Enrolment', [{ n: 'StudentID', pk: 1, fk: 1 }, { n: 'CourseID', pk: 1, fk: 1 }, { n: 'Grade' }]);
let b = teacher.svg + dept.svg + enrol.svg;
b += `<path d="M280 253 H308 V185 H335" fill="none" stroke="${C.rust}" stroke-width="3" marker-end="url(#ahR)"/>`;
b += ctext(307, 300, ['Teacher.DepartmentID', 'refers to', 'Department.DepartmentID'], { size: 16, fill: C.rust, weight: 700, lh: 1.25 });
b += ctext(750, 300, ['StudentID repeats and CourseID', 'repeats, so neither is unique alone:', 'the pair is the composite primary key'], { size: 16, fill: C.muted, lh: 1.25 });
b += ctext(W / 2, 430, 'To find a teacher\'s room: Teacher, then DepartmentID, then Department.', { size: 18, weight: 700 });
b += ctext(W / 2, 462, 'PK = primary key (bold, underlined), FK = foreign key.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-keys-in-tables',
  after: '## Worked example 1: identifying keys',
  svg: svg(W, 500, 'Primary keys, composite keys and foreign keys', b),
  alt: 'Three tables. Teacher (TeacherID primary key, Name, DepartmentID foreign key) refers to Department (DepartmentID primary key, DepartmentName, Room). Enrolment (StudentID, CourseID, Grade) has the composite primary key StudentID and CourseID, because each repeats alone but the pair is unique; each part is also a foreign key.',
  caption: 'Keys in linked tables: a primary key, a foreign key link, and a composite primary key.',
}];
