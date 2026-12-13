// Double pendulum: two equal point masses on massless rigid rods, no friction.
// State s = [th1, th2, w1, w2] (angles from straight down, radians; angular speeds rad/s).
export const G = 9.81, L1 = 1, L2 = 1, M1 = 1, M2 = 1;

export function deriv(s, out) {
  const [t1, t2, w1, w2] = s;
  const d = t1 - t2, c = Math.cos(d), sn = Math.sin(d);
  const den = 2 * M1 + M2 - M2 * Math.cos(2 * t1 - 2 * t2);
  out[0] = w1;
  out[1] = w2;
  out[2] = (-G * (2 * M1 + M2) * Math.sin(t1) - M2 * G * Math.sin(t1 - 2 * t2)
            - 2 * sn * M2 * (w2 * w2 * L2 + w1 * w1 * L1 * c)) / (L1 * den);
  out[3] = (2 * sn * (w1 * w1 * L1 * (M1 + M2) + G * (M1 + M2) * Math.cos(t1)
            + w2 * w2 * L2 * M2 * c)) / (L2 * den);
  return out;
}

const k1 = new Float64Array(4), k2 = new Float64Array(4), k3 = new Float64Array(4),
      k4 = new Float64Array(4), tmp = new Float64Array(4);
// Classical 4th-order Runge-Kutta step, in place.
export function rk4(s, h) {
  deriv(s, k1);
  for (let i = 0; i < 4; i++) tmp[i] = s[i] + 0.5 * h * k1[i];
  deriv(tmp, k2);
  for (let i = 0; i < 4; i++) tmp[i] = s[i] + 0.5 * h * k2[i];
  deriv(tmp, k3);
  for (let i = 0; i < 4; i++) tmp[i] = s[i] + h * k3[i];
  deriv(tmp, k4);
  for (let i = 0; i < 4; i++) s[i] += (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  return s;
}

export function energy(s) {
  const [t1, t2, w1, w2] = s;
  const T = 0.5 * M1 * L1 * L1 * w1 * w1
          + 0.5 * M2 * (L1 * L1 * w1 * w1 + L2 * L2 * w2 * w2 + 2 * L1 * L2 * w1 * w2 * Math.cos(t1 - t2));
  const V = -(M1 + M2) * G * L1 * Math.cos(t1) - M2 * G * L2 * Math.cos(t2);
  return T + V;
}

// Position of the outer bob (metres, y down).
export function tip(s) {
  return [L1 * Math.sin(s[0]) + L2 * Math.sin(s[1]), L1 * Math.cos(s[0]) + L2 * Math.cos(s[1])];
}

export function tipGap(a, b) {
  const p = tip(a), q = tip(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1]);
}
