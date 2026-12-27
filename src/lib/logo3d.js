// The Vexella logo as a solid object, drawn on a plain 2D canvas.
// Every edge and colour is traced from src/assets/logo-without-text.png (measured at 1320 px wide).
// Seen from the front, with no yaw and no pitch, it is the logo. Turned, it has depth.
// drawLogo(ctx, size, { yaw, pitch }) paints one still; the caller decides when.

// The ribbon in five stretches, from the back to the front. Where it folds over, the front stretch
// ends in a point and the one behind runs on out of sight.
// edges: x, y of one edge and x, y of the other, station by station.
// colors: evenly spaced from the station named to the next one named, each list with a clean break before it.
// depth: how far forward the stretch lies at its start, its middle and its end.
// twist: how far one edge leans forward in the middle, so that the ribbon widens and narrows as it turns.
const STRETCHES = {
  navyTop: {
    depth: [-0.2, -0.14, -0.09],
    edges:
      `500,306,556,286 480.4,272.4,536.1,251.8 457.2,233.5,519,223.6 435,200.4,496,192.6
      409.3,168.8,473.5,162.6 378.1,142.4,447,136.5 343,117,418,117`,
    colors: {
      0: `023053 023053 023053 023053 023053 023053 033053 032a4b 052745 052545 062645 062645
      062645`,
    },
  },
  navyBottom: {
    depth: [-0.09, -0.14, -0.2],
    edges:
      `914,945,985,944 875,920.9,948.6,918 844.5,888.5,913.3,888.4 818.3,853.2,883,852.6
      792.8,815,857.6,815.6 770,780,830,775`,
    colors: {
      0: `032743 032743 032743 032b4a 022b4a 022a48 032d4b 032d4b 032d4b 032d4b 032d4b`,
    },
  },
  left: {
    depth: [-0.09, 0, 0.08],
    twist: 0.05,
    edges:
      `449,136,449,136.6 414.1,105.5,414.4,124.1 365.9,86.9,383.9,126.6 317.8,94,354.2,142.7
      278.2,119.2,328.1,167.8 247,155.8,308.1,197.1 222.6,197,291.9,229.2 204.8,238.9,277.9,264.8
      191.4,280.5,266.4,303.2 181,322.5,256.9,342.7 173.1,364.7,249.4,382.9 167.8,406.9,244.4,423.9
      164.3,449.1,241.4,465.4 162.1,491.3,240,506.9 161,533.6,240,548.5 160.9,576,241,590
      162.8,620,243.7,631.9 166.9,664.3,247.9,673.3 173.2,708.7,253.4,714.2 181.8,752.8,261.4,754.6
      193.4,796.1,272.2,794.3 208.5,838.5,285.9,833 228.7,879.4,303.5,869.3 252.9,914.1,330.2,903.5
      287,941.5,362,931`,
    colors: {
      0: `12a1b5 12aac0 09a9bd 07abbd 0babbd 0bb0c0 0eadbd 12abba 1bacbb 21adbc 25acbc 29a9b8
      2ea7b5 34a6b4 45a8b4 63adb8`,
      15: `077b8e 007085 01697e 016478 016176 025e74 035c75 035972 035670 02536d 034e69 034963
      04455e 04415c 043f5a 053e57 053b53 053951 053951`,
    },
  },
  right: {
    depth: [0.08, 0, -0.09],
    twist: 0.05,
    edges:
      `956,113,1030,117 984.2,146.2,1060.5,137.4 1009.4,178.5,1085.7,167.3 1028.2,212.6,1106.3,203.4
      1043.7,249.2,1122.3,241 1056.5,287.1,1134.7,279.5 1066.9,325.8,1144.5,318.8 1074.8,365.3,1152.2,358.3
      1080.7,405.2,1158,398.2 1085.1,445.2,1161.9,438.2 1087.8,485.4,1164.3,478.4 1088.5,525.8,1165.5,518.7
      1087.6,566,1165.3,559 1084.9,607.9,1163.5,601.9 1080.8,649.5,1160,644.9 1075.7,690.7,1154.6,688
      1068.5,731.6,1147.3,730.7 1058.9,772,1137.8,773.1 1046.4,811,1125.1,815.2 1030.2,848.3,1108.9,856.3
      1010.2,882.4,1088,896.5 986.8,909.4,1058,934.9 960.7,926.2,1015.2,966.3 930,935.8,964.6,974.2
      900.1,934.8,914.6,955.4 873,920.6,873,921.4`,
    colors: {
      0: `087c93 087c93 04aec1 05a8bb 08a7b9 0ba8ba 10a9ba 19a6b9 1da3b6 23a0b2 2c9fb1 3aa0b0
      4ea4b4`,
      12: `077288 01637b 025971 03546c 04516a 034a64 04425b 023d57 023d58 023853 033550 033857
      063854 063854`,
    },
  },
  front: {
    depth: [0.08, 0.2, 0.08],
    twist: 0.05,
    edges:
      `264,925,264,926 296.4,937.1,302.7,958.6 330,932.8,352.3,973 364.6,916.5,399.4,966.5
      396.4,890.4,438.4,943.7 424.3,858.5,472,915.1 446.8,827.8,504.2,878.5 467,797.2,534.2,838.3
      486.1,765.8,561.8,796.7 505,732.5,587.1,755.3 523.9,697.4,610.4,714.6 542.8,661,632.6,674.5
      561.8,623.9,654,634.8 581.6,586.5,675,595.5 601.9,548.9,695.8,556.6 622.4,511,716.2,518
      642.1,474.3,735.2,481.9 662,437,753.9,446.3 681.9,399.2,772.6,411.2 702.3,361.1,791.2,376.7
      724.4,322.9,809.5,343 748.3,284.2,827.5,310.7 774.7,245,845.7,280.5 802.2,206.6,864.4,250.6
      831.3,169.8,884,221.1 863.2,136.3,905.9,192.3 894.4,110.9,934.9,161.9 933.2,92,965.6,138.3
      978.2,89.3,999.2,124.9 1022,106.4,1033.6,125.7 1062,137,1062,138`,
    colors: {
      0: `a7643a a35c33 9f5328 a65629 aa592a b05b2a b9622a c56b2a cf7227 d77924 e08120 e48b23
      e4902a e89632 ef992c f09a2c`,
      15: `efc280 f5c686 f3c482 f3c27b f5bd6b f7b75b f6b352 f5ac47 f6a438 f59e32 f49c34 f3962e
      ef8e2a ec8c2f df832f d48235`,
    },
  },
};

const PER_STATION = 5; // pieces drawn from one station to the next
const UNIT = 500; // logo pixels to one unit
const [CX, CY] = [663, 530]; // the middle of the logo, where it crosses
const EYE = 5.2;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => k * k * (3 - 2 * k);
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const unit = (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((x) => x / l);
};
const rgb = (c) => `rgb(${c.map((v) => Math.round(clamp(v, 0, 255)))})`;

const KEY = unit([-0.4, 0.62, 0.68]);
const HALFWAY = unit([KEY[0], KEY[1], KEY[2] + 1]);

const light = (n) => 0.62 + 0.5 * Math.max(0, dot(n, KEY));
const facing = (n) => (n[2] < 0 ? n.map((x) => -x) : n);

// A point of the logo, placed so that the eye sees it at x, y from the front whatever its depth.
const place = (x, y, z) => {
  const k = (EYE - z) / EYE / UNIT;
  return [(x - CX) * k, (CY - y) * k, z];
};

const parse = (hex) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));

function piecesOf({ depth, edges, colors, twist = 0 }) {
  const rows = edges
    .trim()
    .split(/\s+/)
    .map((row) => row.split(',').map(Number));
  const last = rows.length - 1;
  const edgesAt = (u) => {
    const i = Math.min(Math.floor(u), last - 1);
    const f = u - i;
    const [p, q, r, s] = [-1, 0, 1, 2].map((k) => rows[clamp(i + k, 0, last)]);
    const [ax, ay, bx, by] = q.map(
      (_, j) =>
        0.5 *
        (2 * q[j] +
          (r[j] - p[j]) * f +
          (2 * p[j] - 5 * q[j] + 4 * r[j] - s[j]) * f * f +
          (3 * q[j] - p[j] - 3 * r[j] + s[j]) * f ** 3),
    );
    const k = (u / last) * 2;
    const z = k < 1 ? lerp(depth[0], depth[1], ease(k)) : lerp(depth[1], depth[2], ease(k - 1));
    const lean = twist * Math.max(0, 1 - ((CY - (ay + by) / 2) / 400) ** 2);
    return [place(ax, ay, z - lean), place(bx, by, z + lean)];
  };
  const starts = Object.keys(colors).map(Number);
  return starts.flatMap((from, c) => {
    const to = starts[c + 1] ?? last;
    const list = colors[from].trim().split(/\s+/).map(parse);
    const n = (to - from) * PER_STATION;
    return Array.from({ length: n }, (_, i) => {
      const at = ((i + 0.5) / n) * (list.length - 1);
      const k = Math.min(Math.floor(at), list.length - 2);
      const [a, b] = [edgesAt(from + i / PER_STATION), edgesAt(from + (i + 1) / PER_STATION)];
      const front = facing(unit(cross(minus(b[0], a[0]), minus(a[1], a[0]))));
      return { a, b, front, color: mix(list[k], list[k + 1], at - k), last: i === n - 1 };
    });
  });
}

const RIBBON = Object.fromEntries(Object.entries(STRETCHES).map(([name, s]) => [name, piecesOf(s)]));

// The capsules lie on one line, s along it and v across it, in logo pixels.
const AXIS = [0.447, 0.894];
const ACROSS = [0.894, -0.447];
const MIDDLE = 351;
const RADIUS = 68;
const ROUND = 12; // the corners of the two cut ends
const CAPSULE_Z = -0.2;
const onAxis = (s, v, w) =>
  place(AXIS[0] * s + ACROSS[0] * (MIDDLE + v), AXIS[1] * s + ACROSS[1] * (MIDDLE + v), CAPSULE_Z + w / UNIT);
// A ring round the line. slope tilts it, so that the cut runs along the ribbon.
const ring = (s, r = RADIUS, slope = 0) =>
  Array.from({ length: 40 }, (_, i) => {
    const t = (i / 40) * Math.PI * 2;
    return onAxis(s + slope * r * Math.cos(t), r * Math.cos(t), r * Math.sin(t));
  });
const dome = (s, height) =>
  [0, 0.2, 0.4, 0.6, 0.75, 0.87, 0.95, 1].flatMap((h) => ring(s + h * height, RADIUS * Math.sqrt(1 - h * h) + 0.01));

const NAVY = '083c5a 0a3d5c 2d5e7c 2a5876 05395a 003759 01385b 063d5e 3e6985 497089 1a4b68 0a3e5d';
const RED = 'a01922 b4262d d8625f da5f5c bd232b b01b23 a81b24 a21925 cf5a58 da6963 b42a30 a31823';
const SILVER = 'a4a8ab b4b7b9 dcdee0 e2e4e6 bfc3c5 b0b4b6 b0b4b6 b8bbbe dcdfe1 e0e2e4 bbbfc1 a6aaad';
const shades = (list) => list.split(' ').map(parse);
const STOPS = [0, 0.09, 0.17, 0.24, 0.3, 0.42, 0.55, 0.69, 0.76, 0.84, 0.91, 1];
const CAPSULES = [
  { tint: shades(NAVY), points: dome(531, -97) },
  { tint: shades(SILVER), points: [...ring(530, 64), ...ring(550, 64)] },
  { tint: shades(RED), points: [...ring(549), ...ring(680, RADIUS, -0.52)], cap: ring(680, RADIUS - ROUND, -0.63), side: 1 },
  { tint: shades(NAVY), points: [...ring(859, RADIUS, -0.5), ...ring(1003)], cap: ring(859, RADIUS - ROUND, -0.61), side: -1 },
  { tint: shades(SILVER), points: [...ring(1002, 64), ...ring(1022, 64)] },
  { tint: shades(RED), points: dome(1021, 88) },
];

function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const out = [];
    list.forEach((q) => {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(q);
    });
    return out.slice(0, -1);
  };
  return [...half(p), ...half(p.reverse())];
}

export function drawLogo(ctx, size, { yaw = 0, pitch = 0 } = {}) {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const rotate = ([x, y, z]) => {
    const x1 = cy * x + sy * z;
    const z1 = cy * z - sy * x;
    return [x1, cp * y - sp * z1, sp * y + cp * z1];
  };
  const scale = size / 2.3;
  const screen = ([x, y, z]) => {
    const k = (EYE / (EYE - z)) * scale;
    return [size / 2 + x * k, size / 2 - y * k];
  };
  const trace = (points) => {
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
  };

  const paintPiece = ({ a, b, front, color, last }) => {
    const [a0, a1, b0, b1] = [a[0], a[1], b[0], b[1]].map(rotate);
    const now = facing(unit(cross(minus(b0, a0), minus(a1, a0))));
    // The colours already hold the light of the front view, so only the change is added.
    const lit = clamp(light(now) / light(front), 0.72, 1.3);
    const gloss = clamp(dot(now, HALFWAY)) ** 22 - clamp(dot(front, HALFWAY)) ** 22;
    const c = mix(color.map((v) => v * lit), [255, 255, 255], clamp(gloss, 0, 1) * 0.35);
    const [p0, p1, q0, q1] = [a0, a1, b0, b1].map(screen);
    // Reaches under the next piece, so that no seam shows between the two.
    const g = last ? 0.05 : 0.7;
    ctx.fillStyle = rgb(c);
    trace([p0, mix(p0, q0, 1 + g), mix(p1, q1, 1 + g), p1]);
    ctx.fill();
  };

  const paintCapsule = ({ tint, points, cap, side }) => {
    const [from, to] = [onAxis(700, 0, 0), onAxis(800, 0, 0)].map((p) => screen(rotate(p)));
    const along = unit([to[0] - from[0], to[1] - from[1], 0]);
    const shape = hull(points.map((p) => screen(rotate(p))));
    const reach = shape.map((p) => p[0] * along[1] - p[1] * along[0]);
    const wide = (RADIUS / UNIT) * scale;
    const mid = from[0] * along[1] - from[1] * along[0];
    const [lo, hi] = [Math.min(mid - wide, ...reach), Math.max(mid + wide, ...reach)];
    const at = (r) => [along[1] * r, -along[0] * r];
    const fill = ctx.createLinearGradient(...at(lo), ...at(hi));
    // The two stripes of light stay with the light when the capsule turns.
    const slide = clamp(yaw * 0.16, -0.08, 0.08);
    tint.forEach((c, i) => fill.addColorStop(i && i < 11 ? STOPS[i] + slide : STOPS[i], rgb(c)));
    ctx.fillStyle = fill;
    ctx.strokeStyle = fill;
    ctx.lineJoin = 'round';
    trace(shape);
    ctx.fill();
    if (!cap) return;
    ctx.lineWidth = ((2 * ROUND) / UNIT) * scale;
    trace(hull(cap.map((p) => screen(rotate(p)))));
    ctx.stroke();
    const end = cap.map(rotate);
    const n = unit(cross(minus(end[10], end[0]), minus(end[20], end[0])));
    // the cut end comes up softly, so it never shows as a thin dark line
    const open = Math.min(1, (n[2] * side * -1 - 0.03) / 0.14);
    if (open > 0) {
      ctx.globalAlpha = open;
      ctx.fillStyle = rgb(tint[6].map((v) => v * 0.8));
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  };

  ctx.clearRect(0, 0, size, size);
  RIBBON.navyTop.forEach(paintPiece);
  RIBBON.navyBottom.forEach(paintPiece);
  CAPSULES.forEach(paintCapsule);
  RIBBON.left.forEach(paintPiece);
  RIBBON.right.forEach(paintPiece);
  RIBBON.front.forEach(paintPiece);
}
