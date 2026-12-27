// A satin ribbon that loops like the one in the logo, drawn on a plain 2D canvas.
// drawRibbon(ctx, size, { yaw, pitch, turn }) paints one still; the caller decides when.

const TAU = Math.PI * 2;
const PIECES = 400; // along the ribbon
const ACROSS = [-1, -0.5, 0, 0.5, 1]; // where each piece is shaded, edge to edge
const HALF = 0.27; // half the width of the ribbon

const TEAL = [38, 188, 204];
const NAVY = [4, 52, 80];
const ORANGE = [246, 152, 32];
const WARM = [255, 226, 176];
const COOL = [214, 246, 250];

const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

const KEY = unit([-0.45, 0.72, 0.6]);
const HALFWAY = unit([KEY[0], KEY[1], KEY[2] + 1]);
const SIDE = unit([0.95, -0.1, 0.4]);

// A point on the ribbon: t runs along it, s from edge to edge (-1 to 1).
// The width leans towards the viewer by an angle that changes slowly along the way,
// so the ribbon folds over at the top and the bottom and never pinches.
function point(t, s, turn) {
  const lean = 0.78 + 0.34 * Math.sin(t + 0.5 + turn);
  const w = s * HALF;
  return [
    1.02 * Math.cos(t) + w * Math.cos(lean),
    1.06 * Math.sin(2 * t),
    0.4 * Math.sin(t) + w * Math.sin(lean),
  ];
}

export function drawRibbon(ctx, size, { yaw = 0, pitch = 0, turn = 0 } = {}) {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const rotate = ([x, y, z]) => {
    const x1 = cy * x + sy * z;
    const z1 = cy * z - sy * x;
    return [x1, cp * y - sp * z1, sp * y + cp * z1];
  };
  const scale = size / 2.95;
  const screen = ([x, y, z]) => {
    const k = (4.4 / (4.4 - z)) * scale;
    return [size / 2 + x * k, size / 2 - y * k];
  };

  const rows = [];
  for (let i = 0; i <= PIECES; i += 1) {
    const t = (i / PIECES) * TAU;
    rows.push(ACROSS.map((s) => rotate(point(t, s, turn))));
  }

  const pieces = [];
  for (let i = 0; i < PIECES; i += 1) {
    const [a, b] = [rows[i], rows[i + 1]];
    const t = ((i + 0.5) / PIECES) * TAU;
    const y0 = Math.sin(2 * t);
    const fromOrange = Math.abs(((t - Math.PI / 2 + Math.PI) % TAU) - Math.PI);
    const orange = 1 - smooth(0.56, 0.84, fromOrange);
    const base = mix(mix(NAVY, TEAL, smooth(-1.02, 0.7, y0)), ORANGE, orange);
    const shine = mix(COOL, WARM, orange);
    // Where one part passes behind the other, it lies in shadow.
    const under = Math.sin(t) < 0 ? 0.5 * Math.exp(-((Math.hypot(Math.cos(t), y0 * 0.8) / 0.34) ** 2)) : 0;
    const colors = ACROSS.map((s, j) => {
      const k = Math.min(j, ACROSS.length - 2);
      const along = [b[k][0] - a[k][0], b[k][1] - a[k][1], b[k][2] - a[k][2]];
      const over = [a[k + 1][0] - a[k][0], a[k + 1][1] - a[k][1], a[k + 1][2] - a[k][2]];
      let n = unit(cross(along, over));
      const back = smooth(-0.3, 0.3, -n[2]);
      if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
      // Rounds the ribbon a little, so that light runs across it.
      n = unit([n[0] + over[0] * s * 1.6, n[1] + over[1] * s * 1.6, n[2] + over[2] * s * 1.6]);
      const light = clamp(dot(n, KEY) * 0.6 + 0.4);
      const gloss = clamp(dot(n, HALFWAY)) ** 26;
      const rim = (1 - clamp(n[2])) ** 3;
      const lit = (0.5 + 0.74 * light + 0.16 * clamp(dot(n, SIDE))) * (1 - 0.24 * back) * (1 - under);
      return mix(base.map((c) => Math.min(255, c * lit)), shine, 0.6 * gloss + 0.2 * rim).map(Math.round);
    });
    const depth = a.reduce((sum, p) => sum + p[2], 0) / a.length;
    pieces.push({ a, b, colors, depth });
  }

  pieces.sort((p, q) => p.depth - q.depth);
  ctx.clearRect(0, 0, size, size);
  ctx.lineWidth = 1;
  pieces.forEach(({ a, b, colors }) => {
    const last = ACROSS.length - 1;
    const [p0, p1, q0, q1] = [a[0], a[last], b[0], b[last]].map(screen);
    const mid0 = [(p0[0] + q0[0]) / 2, (p0[1] + q0[1]) / 2];
    const mid1 = [(p1[0] + q1[0]) / 2, (p1[1] + q1[1]) / 2];
    const fill = ctx.createLinearGradient(mid0[0], mid0[1], mid1[0], mid1[1]);
    colors.forEach((c, j) => fill.addColorStop((ACROSS[j] + 1) / 2, `rgb(${c})`));
    // Reaches under the next piece, so that no seam shows between the two.
    const g = 0.6;
    const e0 = [q0[0] + (q0[0] - p0[0]) * g, q0[1] + (q0[1] - p0[1]) * g];
    const e1 = [q1[0] + (q1[0] - p1[0]) * g, q1[1] + (q1[1] - p1[1]) * g];
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(e0[0], e0[1]);
    ctx.lineTo(e1[0], e1[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.closePath();
    ctx.fill();
  });
}
