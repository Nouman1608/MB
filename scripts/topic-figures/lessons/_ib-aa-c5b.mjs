// Extra helpers for the IB AA 5.10-5.19 figures.
export const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
export const dfd = (f, x, h = 1e-6) => (f(x + h) - f(x - h)) / (2 * h);
