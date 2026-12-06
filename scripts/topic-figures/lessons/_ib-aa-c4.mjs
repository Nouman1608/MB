// Small helpers for the IB AA section 4 figures.
// Subscript: the dy of the first tspan is in its own (smaller) em, so the restoring tspan undoes exactly the same shift.
export const sb = (s, size = 0.8) => `<tspan dy="${(0.3 / size).toFixed(3)}em" font-size="${size}em">${s}</tspan><tspan dy="-0.3em">&#8203;</tspan>`;
export const Q = (n) => `Q${sb(n)}`;
