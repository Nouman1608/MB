import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-booking-systems';
export const figures = [fig({
  name: '01-seat-status', after: '### What the database stores',
  title: 'Seat status in the booking database',
  alt: 'Four seat states in order. Available: shown on the seat map. Held: selected by one customer, hidden from others for a time limit. Booked: paid for. Used: e-ticket scanned at the venue. Arrows between them are labelled: customer selects the seat, payment authorised and database updated, e-ticket scanned. A return arrow from held to available is labelled: unpaid hold is released after the time limit.',
  caption: 'Each seat moves through available, held, booked and used. A hold stops double booking; an unpaid hold is released.',
}, () => {
  const bx = 340, bw = 280, bh = 96, gap = 60;
  const st = [['Available', 'Shown on the seat map', C.tealLight, C.tealDark], ['Held', 'Selected by one customer; hidden from others for a time limit', C.cream, C.olive], ['Booked', 'Paid for', C.sand, C.olive], ['Used', 'E-ticket scanned at the venue', C.panel, C.panelEdge]];
  const lab = ['Customer selects the seat', 'Payment authorised; database updated', 'E-ticket scanned at venue'];
  let s = '';
  const ys = st.map((_, i) => TOP + 6 + i * (bh + gap));
  st.forEach(([a, b, f, e], i) => {
    s += card(bx, ys[i], bw, a, b, { h: bh, size: 15, fill: f, edge: e, align: 'center' }).svg;
    if (i < 3) {
      const y1 = ys[i] + bh + 3, y2 = ys[i + 1] - 3;
      s += arrow(bx + bw / 2, y1, bx + bw / 2, y2, {});
      s += T(bx + bw / 2 + 22, (y1 + y2) / 2 + 6, lab[i], { size: 16 });
    }
  });
  const ex = bx - 44, ya = ys[0] + bh / 2, yh = ys[1] + bh / 2;
  s += `<path d="M${bx - 3},${yh} L${ex},${yh} L${ex},${ya} L${bx - 6},${ya}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`;
  s += T(ex - 12, yh - 4, 'Unpaid hold is', { size: 16, anchor: 'end' }) + T(ex - 12, yh + 18, 'released after', { size: 16, anchor: 'end' }) + T(ex - 12, yh + 40, 'the time limit', { size: 16, anchor: 'end' });
  return { svg: s, h: ys[3] + bh };
})];
