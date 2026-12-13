// Two-slit far-field (Fraunhofer) model with partial which-path information.
// Screen coordinate x in metres, screen distance D. Slit separation d, slit width a, wavelength lam.
// Distinguishability Dw in [0,1]; fringe visibility V = sqrt(1 - Dw^2) (Englert 1996, pure states).
export const SCREEN_D = 1.0;        // metres from slits to screen
export const HALF_W = 0.10;         // screen spans -10 cm .. +10 cm
export const SLIT_A = 5e-6;         // slit width 5 micrometres

export function intensity(x, lam, d, Dw, a = SLIT_A, D = SCREEN_D) {
  const s = x / Math.hypot(x, D);                 // sin(theta)
  const beta = Math.PI * a * s / lam;
  const env = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
  const V = Math.sqrt(Math.max(0, 1 - Dw * Dw));
  return env * 0.5 * (1 + V * Math.cos(2 * Math.PI * d * s / lam));
}

export function buildCDF(lam, d, Dw, n = 4001) {
  const xs = new Float64Array(n), cdf = new Float64Array(n), pdf = new Float64Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const x = -HALF_W + (2 * HALF_W * i) / (n - 1);
    xs[i] = x; pdf[i] = intensity(x, lam, d, Dw);
    if (i > 0) acc += 0.5 * (pdf[i] + pdf[i - 1]) * (xs[i] - xs[i - 1]);
    cdf[i] = acc;
  }
  for (let i = 0; i < n; i++) cdf[i] /= acc;
  return { xs, cdf, pdf, total: acc };
}

export function sample(table, u) {
  const { xs, cdf } = table;
  let lo = 0, hi = cdf.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cdf[m] < u) lo = m; else hi = m; }
  const f = (u - cdf[lo]) / Math.max(1e-15, cdf[hi] - cdf[lo]);
  return xs[lo] + f * (xs[hi] - xs[lo]);
}

// Small deterministic random number generator so a run can be replayed exactly.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
