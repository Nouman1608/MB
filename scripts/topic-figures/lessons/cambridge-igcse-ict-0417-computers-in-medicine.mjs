import { fig, C, T, table, flowRow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-computers-in-medicine';
export const figures = [fig({
  name: '01-3d-printing', after: '## 3D printers in medicine',
  title: '3D printing in medicine',
  alt: 'A four-step process: scan the patient, design the item in CAD, print layer by layer, test and fit. Below is a table of four uses with what is printed and the key benefit: prosthetics, tissue engineering, artificial blood vessels and customised medicines.',
  caption: 'The 3D printing process in medicine, and what is printed for each named use.',
}, () => {
  const r = flowRow(TOP + 4, [
    { head: '1 Scan', body: 'Scan the patient', fill: C.tealLight, edge: C.tealDark },
    { head: '2 Design', body: 'Design the item in CAD' },
    { head: '3 Print', body: 'Print layer by layer' },
    { head: '4 Test and fit', body: '', fill: C.sand, edge: C.olive },
  ], { gap: 44, h: 80, size: 16 });
  const tb = table(20, r.h + 28, [190, 340, 330], ['Use', 'What is printed', 'Key benefit'], [
    ['Prosthetics', 'Artificial limbs and hands shaped to the patient', 'Better fit; cheaper and quicker; easy to reprint as a child grows'],
    ['Tissue engineering', 'Layers of living cells forming tissue', 'May repair damage, such as skin for burns, with less need for donors'],
    ['Artificial blood vessels', 'Tubes with a structure like blood vessels, in body-compatible materials', 'Replace or bypass damaged vessels; supply printed tissue'],
    ['Customised medicines', 'Tablets with an exact dose, shape or combination', 'One tablet suited to one patient; controlled release'],
  ], { size: 16 });
  return { svg: r.svg + tb.svg, h: r.h + 28 + tb.h };
})];
