// Generation 11 — the raking light. An unseen low beam enters where the white
// line dies, seen only where it lands: a flat sheen sanded into the lacquer
// along the line's course, the hook-row going on beneath it; seven rim hooks
// opened toward it, throwing short sharp shadows; the tops of thickened stilt
// roots. The hollow and the twins step out of the crowd; the threads stretch.
//
// Gen 10 — the ghost border: the white line rots from one end; ten hooks perch
// on its course; the twins lie in a hollow ringed by fallen needles, and amber
// and teal creep in as hyphae, stopping the same few pixels short. Gen 9 — the
// gap as focus: an uncaused penumbra, edged by a white hairline through two
// identical hooks. Gen 8 — the release thinning; one teal swing; the amber loop
// left open. Gen 7 — the catch: a Kepler orbit, a hook leaves its seat. Gen 6 —
// the welcome: heads turn to the amber point. Gen 5 — the birth: one amber
// pixel. Gen 4 — the fracture: the pixel as origin flaw in a black mirror;
// three shards drift off. Gen 3 — the wind breaks the ring. Gen 2 — the
// eclipse: the pixel the only light; heretics cut out. Gen 1 — the dot is
// copied in pencil along a boustrophedon spiral.
export default function draw(canvas, { width, height, random }) {
  const ancestors = []; // {x, y, h}: where each Generation 1 copy fell, and its hook
  const ctx = canvas.getContext('2d');
  const W = width, H = height;
  const { min, max, sin, cos, hypot, floor, ceil, atan2, pow, abs, exp } = Math;
  const cx = floor(W / 2), cy = floor(H / 2);
  const TAU = Math.PI * 2;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);


  // --- small tools
  // 1D smooth value noise, each instance with its own seeded table.
  function makeNoise() {
    const t = [];
    for (let i = 0; i < 64; i++) t.push(random() * 2 - 1);
    return (x) => {
      const i = floor(x), f = x - i;
      const a = t[((i % 64) + 64) % 64], b = t[(((i + 1) % 64) + 64) % 64];
      const s = f * f * (3 - 2 * f);
      return a + (b - a) * s;
    };
  }

  // A soft gaussian deposit into a buffer (Gen 11: the coloured dab shares it).
  function dabTo(x, y, sigma, put) {
    const r = ceil(sigma * 2.4), k = 1 / (2 * sigma * sigma);
    const x0 = max(0, floor(x - r)), x1 = min(W - 1, ceil(x + r));
    for (let yy = max(0, floor(y - r)); yy <= min(H - 1, ceil(y + r)); yy++) {
      const dy = yy + 0.5 - y;
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx + 0.5 - x, w = exp(-(dx * dx + dy * dy) * k);
        if (w > 0.01) put(yy * W + xx, w);
      }
    }
  }
  const dab = (buf, x, y, sigma, amt) => dabTo(x, y, sigma, (i, w) => { buf[i] += amt * w; });

  // Gen 10: Gen 1's pencil and eraser (unseen since Gen 4) are retired; each
  // copy still spends its chances (a stroke's 65th was its bow, its hook).
  const spend = (n) => { for (let q = 0; q < n; q++) random(); };
  const drawPoint = () => spend(185);
  const drawStroke = () => { spend(64); const b = random(); spend(52); return (b - 0.5) * 2; };
  const drawSmudge = () => spend(126);

  // --- the path: a boustrophedon spiral
  // Even turns run one way, odd the other, like a plough at the headland.
  const turnsDef = [
    { r0: 25, r1: 62, n: 4, squeeze: false },
    { r0: 102, r1: 158, n: 9, squeeze: true },
    { r0: 198, r1: 262, n: 12, squeeze: false },
    { r0: 302, r1: 368, n: 14, squeeze: true },
  ];
  const span = TAU - 0.85;
  const A = -Math.PI / 2 + 0.3 + (random() - 0.5) * 0.3; // the seam

  const marks = [];
  turnsDef.forEach((T, k) => {
    const dir = k % 2 === 0 ? 1 : -1;
    // uneven gaps: spacing slips grow outward
    const gaps = [];
    for (let i = 0; i < T.n - 1; i++) gaps.push(1 + (0.14 + k * 0.1) * (random() - 0.5) * 2);
    if (T.squeeze) gaps.push(0.36); // ran out of room: one more crammed in
    const total = gaps.reduce((s, g) => s + g, 0);
    let c = 0;
    const us = [0];
    gaps.forEach((g) => { c += g; us.push(c / total); });

    // which kind each copy becomes: only outer turns diverge
    const kinds = us.map(() => 'point');
    if (k >= 2) {
      const slots = [];
      for (let i = 3; i < us.length - (T.squeeze ? 1 : 0); i++) slots.push(i);
      for (let i = slots.length - 1; i > 0; i--) {
        const j = floor(random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }
      const nSmudge = k === 2 ? 1 : 2;
      const nStroke = k === 2 ? 4 : 6;
      let si = 0, placed = 0;
      // smudges, never side by side
      while (placed < nSmudge && si < slots.length) {
        const s = slots[si++];
        if (kinds[s - 1] !== 'smudge' && kinds[s + 1] !== 'smudge') { kinds[s] = 'smudge'; placed++; }
      }
      let st = 0;
      for (let i = 0; i < slots.length && st < nStroke; i++) {
        if (kinds[slots[i]] === 'point') { kinds[slots[i]] = 'stroke'; st++; }
      }
    }

    us.forEach((u, i) => {
      const phi = dir > 0 ? A + u * span : A + span - u * span;
      const r = T.r0 + (T.r1 - T.r0) * u;
      const squeezed = T.squeeze && i === us.length - 1;
      marks.push({ phi, r, dir, kind: kinds[i], squeezed, k });
    });
  });

  // --- copy, copy, copy: noise is distance from the source
  const N = marks.length;
  marks.forEach((m, i) => {
    const d = i / (N - 1);
    // wander mostly along the row, less across it, so the rows still read
    const jit = d * 12;
    const rr = m.r + (random() - 0.5) * jit + (m.squeezed ? 7 : 0);
    const ph = m.phi + ((random() - 0.5) * 2 * jit) / max(rr, 1);
    const x = cx + cos(ph) * rr, y = cy + sin(ph) * rr;
    // direction of travel along the path (tangent, with the radial climb)
    const dr = (turnsDef[m.k].r1 - turnsDef[m.k].r0) / span;
    const travel = ph + m.dir * (Math.PI / 2 - atan2(dr, rr));
    if (m.kind === 'stroke') {
      const h = drawStroke(x, y, travel + (random() - 0.5) * 2 * d * 0.55, 34 + random() * 5, d);
      ancestors.push({ x, y, h });
    } else if (m.kind === 'smudge') {
      drawSmudge(x, y, travel + (random() - 0.5) * d * 0.8, d);
      ancestors.push({ x, y, h: 0 });
    } else {
      const sc = (m.squeezed ? 0.82 : 1) * (1 + (random() - 0.5) * 0.08 * d);
      drawPoint(x, y, travel, m.dir, d, sc);
      ancestors.push({ x, y, h: m.dir * 0.5 }); // a point's hook is its spin
    }
  });


  // Generation 3 — the wind, from the left, over Gen 2's eclipse.
  const ox0 = cx - 46 + 0.5; // where the pixel stood, Gen 3-6 (shards keep it)
  const pxX = cx + 16, pxY = cy; // Gen 7: moved to the orbit's near focus
  const lx0 = pxX + 0.5, ly0 = pxY + 0.5; // the light: the centre of the pixel
  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const wrapA = (a) => atan2(sin(a), cos(a));
  const deg = Math.PI / 180;

  const N2 = W * H, F32 = () => new Float32Array(N2);

  let sCov = F32(); // what the new marks cover
  let sR = F32(), sG = F32(), sB = F32();
  const shadow = F32(); // shadow-streaks
  const tR = F32(), tG = F32(), tB = F32(); // threads
  const body = F32(); // scratch: a mark's body+tail
  const tailB = F32(); // scratch: its tail alone
  const bloom = F32(); // glow around the ring's lit faces
  const gR = F32(), gG = F32(), gB = F32(); // self-lit clade glow, shard fill, curl
  const erase = F32(); // straight eraser swipes (haze, -1 = none)
  erase.fill(-1);
  // Generation 4 buffers
  const river = F32(); // the crack: river lines, mist, hackle

  const dabRGB = (x, y, sigma, amt, t, R, G, B) => dabTo(x, y, sigma, (i, w) => { R[i] += amt * w * t[0]; G[i] += amt * w * t[1]; B[i] += amt * w * t[2]; });

  // A thin straight segment of peak intensity ~I into a grey buffer.
  function seg(buf, x0, y0, x1, y1, sig, I) {
    const L = hypot(x1 - x0, y1 - y0), n = max(1, ceil(L / 0.5));
    const amt = I / (5 * sig);
    for (let s = 0; s < n; s++) {
      const t = s / n;
      dab(buf, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, sig, amt);
    }
  }
  function polyline(buf, pts, sig, I) {
    for (let i = 1; i < pts.length; i++) seg(buf, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y, sig, I);
  }

  // A mark: a small blob with a short tail whose end hooks by `hook` radians.
  // (Gen 6: `jit` replays the mark's random lumps, so a mark can be drawn later.)
  function buildMark(x, y, R, tailAng, tailLen, hook, jit) {
    dab(body, x, y, R * 0.55, 2.2);
    for (let i = 0; i < 4; i++) {
      const a = (jit ? jit[2 * i] : random()) * TAU, rr = (jit ? jit[2 * i + 1] : random()) * R * 0.4;
      dab(body, x + cos(a) * rr, y + sin(a) * rr, R * 0.35, 0.8);
    }
    let px = x + cos(tailAng) * R * 0.6, py = y + sin(tailAng) * R * 0.6;
    let ang = tailAng;
    const n = ceil(tailLen / 0.5), bendFrom = 0.55;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      if (t > bendFrom) ang += hook / ((1 - bendFrom) * n);
      px += cos(ang) * 0.5; py += sin(ang) * 0.5;
      const sg = 1.2 - 0.5 * t, am = 0.3 * (1 - 0.35 * t);
      dab(body, px, py, sg, am);
      dab(tailB, px, py, sg, am);
    }
  }

  // Light the mark from a light at (o.lx, o.ly) — the pixel for the ring,
  // its own centre for a torn clade: bright rim on the side facing the light.
  function shadeMark(bx, by, R, o) {
    const LX = o.lx ?? lx0, LY = o.ly ?? ly0;
    const ext = ceil(R * 2 + o.reach + 6);
    const x0 = max(1, floor(bx - ext)), x1 = min(W - 2, ceil(bx + ext));
    const y0 = max(1, floor(by - ext)), y1 = min(H - 2, ceil(by + ext));
    if (x0 > x1 || y0 > y1) return;
    const cov = (i) => 1 - exp(-3 * body[i]);
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const i = yy * W + xx;
        const c = cov(i);
        if (c < 0.01) continue;
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = hypot(gx, gy) + 1e-6;
        let lx = LX - (xx + 0.5), ly = LY - (yy + 0.5);
        const dist = hypot(lx, ly) + 1e-6;
        lx /= dist; ly /= dist;
        const facing = -(gx * lx + gy * ly) / gl;
        const edge = min(1, gl * 2.2);
        const rim = edge * pow(clamp01(0.55 * facing + 0.45), 1.3);
        const s = ((xx + 0.5 - bx) * lx + (yy + 0.5 - by) * ly) / (R * 1.3);
        const front = pow(clamp01((s + 0.15) / 1.15), 1.6);
        const tl = 1 - exp(-3 * tailB[i]);
        const fall = min(1.15, pow(o.ref / max(dist, o.ref * 0.5), 1.4));
        let lum = (c * (o.base + o.bodyK * front) + o.rimK * rim + o.tailK * tl) * fall * o.gain;
        let cc = c;
        if (o.dissolve > 0) { // breaking up into the dark, grain by grain
          const nz = 0.55 * hash(xx >> 2, (yy >> 2) + 31) + 0.45 * hash(xx, yy + 97);
          const k = clamp01((nz - o.dissolve) * 6);
          lum *= k; cc *= k;
        }
        lum = min(o.max, lum);
        const v = lum * 255;
        sR[i] = sR[i] * (1 - cc) + v * o.tint[0];
        sG[i] = sG[i] * (1 - cc) + v * o.tint[1];
        sB[i] = sB[i] * (1 - cc) + v * o.tint[2];
        sCov[i] = sCov[i] + cc - sCov[i] * cc;
      }
    }
    for (let yy = y0 - 1; yy <= y1 + 1; yy++) {
      body.fill(0, yy * W + x0 - 1, yy * W + x1 + 2);
      tailB.fill(0, yy * W + x0 - 1, yy * W + x1 + 2);
    }
  }

  // A thin soft shadow-streak thrown away from (ox, oy). With windK > 0 it
  // starts radial and is bent progressively toward the downwind direction.
  function castShadow(bx, by, R, L, strength, ox, oy, windK, rot = 0) {
    let ang = atan2(by - oy, bx - ox) + rot; // Gen 9: rot, a drift off the lamp
    let x = bx + cos(ang) * R * 1.1, y = by + sin(ang) * R * 1.1;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, x, y, sg, (strength * pow(1 - t, 0.8)) / (sg * 2.5));
      ang += wrapA(-ang) * windK * t * 0.014;
      x += cos(ang); y += sin(ang);
    }
  }

  // A faint lit thread: bright by the mark, fading to black long before
  // reaching its target. `brk` cuts it, leaving a dangling loose end.
  function drawThread(x, y, tx, ty, from, I0, decay, stopFrac, tint, brk = 0, sag = 0) {
    let ux = tx - x, uy = ty - y;
    const d = hypot(ux, uy); ux /= d; uy /= d;
    const end = min(d * stopFrac, from + decay * 4.5);
    for (let s = from; s < end; s += 0.5) {
      const f = (s - from) / (end - from);
      if (brk && f > brk && f < brk + 0.14) continue; // the tear
      const I = I0 * exp(-(s - from) / decay) * (1 - f);
      const dropY = sag * f * f; // loose ends droop
      dabRGB(x + ux * s, y + uy * s + dropY, 0.6, I * 0.33, tint, tR, tG, tB);
    }
  }

  function nearestKin(x, y, h) {
    let best = null, bd = 1e9, any = null, ad = 1e9;
    for (const a of ancestors) {
      const d = hypot(a.x - x, a.y - y);
      if (d < 30) continue;
      if (abs(a.h - h) < 0.35 && d < bd) { bd = d; best = a; }
      if (d < ad) { ad = d; any = a; }
    }
    return best || any;
  }

  // Generation 4 — the fracture geometry, all measured from the pixel.
  const MIRROR = 50; // the empty dark mirror's radius
  const BREAK_A = 53 * deg; // the ring's torn ends, seen from the pixel
  // Gen 7: the orbit. An ellipse with the pixel at its right focus; rE(th) is
  // its distance from the pixel. Kepler: equal steps of mean anomaly M.
  const NS = 40;
  const ECC = 0.38, AX = 295, BX = AX * Math.sqrt(1 - ECC * ECC), PL = AX * (1 - ECC * ECC);
  const ex0 = lx0 - AX * ECC; // the ellipse's centre
  const rE = (th) => PL / (1 + ECC * cos(th));
  const STEP = TAU / (NS + 5), M_GAP = 3 * STEP; // the gap: six empty time steps
  const orbit = (M) => {
    let E = M;
    for (let k = 0; k < 10; k++) E -= (E - ECC * sin(E) - M) / (1 - ECC * cos(E));
    return { x: ex0 + AX * cos(E), y: ly0 + BX * sin(E) };
  };
  // where the hackle ends: the ring's open edge (further out toward the tips)
  const rBreak = (th) => rE(th) + 36 * pow(min(1, abs(th) / BREAK_A), 2);
  const polar = (th, r) => ({ x: lx0 + cos(th) * r, y: ly0 + sin(th) * r });

  // --- the attached ring: forty survivors, open on the downwind side
  // (Gen 4: near the break the hooks relax.)
  const cladeHook = [-75, -45, -18, 18, 45, 75].map((g) => g * deg);
  const cladeOrder = [0, 3, 1, 4, 2, 5];
  const warm = [1.0, 0.955, 0.86];
  const survivors = [];
  let tipTop = null, tipBot = null;
  // Gen 7: forty hooks at equal time steps round the orbit, plus three
  // surplus hooks squeezed in at the far end.
  for (let i = 0; i < NS + 3; i++) {
    const sur = i >= NS, ii = sur ? 18.5 + (i - NS) : i;
    const sN = ii / (NS - 1), tt = 2 * sN - 1;
    const o = orbit(-(M_GAP + ii * STEP));
    const phi = atan2(o.y - ly0, o.x - lx0);
    const up = max(0, -cos(phi)); // 1 on the far-left
    const tip = sur ? 0 : clamp01((abs(tt) - 0.6) / 0.4); // 1 at the ring's torn ends
    const r = hypot(o.x - lx0, o.y - ly0) + (random() - 0.5) * 5 +
      (sur ? (i === NS + 1 ? -13 : 13) : (i % 2 ? 6 : -6) * up); // a double row where it crowds
    const x = lx0 + cos(phi) * r, y = ly0 + sin(phi) * r;
    const clade = cladeOrder[min(5, floor(sN * 6))];
    const R = 6.6 + random() * 1.4 - 1.2 * tip;
    const down = (1 + cos(phi)) / 2; // 0 upwind .. 1 downwind
    // tails lean with the wind, more so toward the tips
    const lean = (0.25 + 0.6 * tip) * down;
    const tailAng = phi + wrapA(-phi) * lean + (random() - 0.5) * 0.3;
    // the hooks relax toward the break
    const hook = cladeHook[clade] * (1 - 0.7 * tip) + ((random() - 0.5) * 2 * 4 * Math.PI) / 180;
    if (i === 0) tipTop = { x, y }; if (i === NS - 1) tipBot = { x, y };
    // Gen 6: the mark is drawn later; its chance is drawn now.
    const tl = 17 + random() * 6 + 12 * tip;
    const jit = [];
    for (let q = 0; q < 8; q++) jit.push(random());
    // shadow-streaks: short and pressed back upwind, long and curving downwind
    const L = 52 + 230 * pow(down, 1.1) + random() * 30;
    // Gen 6: how far this head turns toward the amber point
    const kb = sur ? 9 : min(i, NS - 1 - i);
    const turn = kb < 7 ? pow((7 - kb) / 7, 1.3) : 0;
    // Gen 8: in the crowded double row, inner hooks leave only shadow stumps.
    const thin = !sur && i % 2 === 0 && up > 0.62;
    survivors.push({ x, y, R, clade, hook, i, phi, up, tip, down, tailAng, tl, jit, L, turn, r, sur, thin });
  }
  for (const s of survivors) {
    if (s.thin) continue;
    const a = nearestKin(s.x, s.y, s.hook / (80 * deg));
    drawThread(s.x, s.y, a.x, a.y, s.R * 1.3, 0.3, 15, 0.45, warm);
  }

  // --- the heel: no longer a glow, one thin sharp compression curl
  // It follows the outside of the crowded heel, then rolls tightly inward.
  {
    const curlT = [0.96, 0.58, 0.28];
    // (Gen 7: it now hugs the orbit's far end, round its centre of curvature)
    let a = 207 * deg, rr = PL + 26;
    let x = ex0 - AX + PL + cos(a) * rr, y = ly0 + sin(a) * rr;
    let h = a - Math.PI / 2; // travelling up round the heel
    const arcL = rr * 52 * deg, curlL = 62, total = arcL + curlL;
    for (let s = 0; s < total; s += 0.4) {
      const f = s / total;
      let rho = rr;
      if (s > arcL) rho = 30 * pow(0.08, (s - arcL) / curlL) + 2.4; // tightening
      h -= 0.4 / rho;
      x += cos(h) * 0.4; y += sin(h) * 0.4;
      const I = 0.13 * smooth(0, 0.25, f) * (0.55 + 0.45 * f) * (1 - 0.5 * smooth(0.93, 1, f));
      dabRGB(x, y, 0.55, I, curlT, tR, tG, tB);
    }
  }

  // --- the break edge: a jagged line across the ring's open side
  const edgeJ = [];
  for (let th = -BREAK_A, k = 0; th <= BREAK_A + 1e-6; th += 4.6 * deg, k++) {
    const jag = (random() - 0.5) * 7 + (random() < 0.2 ? (random() - 0.5) * 14 : 0);
    edgeJ.push({ th, r: rBreak(th) + 6 + jag });
  }
  polyline(river, edgeJ.map((p) => polar(p.th, p.r)), 0.5, 0.09);

  // --- river lines: from the mirror's edge to the break
  // Smooth and single near the mirror, misty in the middle, then coarse
  // branching hackle at the break. Every one points back to the pixel.
  const NL = 21;
  const riverTh = [];
  for (let l = 0; l < NL; l++) {
    const th = -53 * deg + (106 * deg * (l + 0.5)) / NL + (random() - 0.5) * 2.2 * deg;
    riverTh.push(th);
    const rb = rBreak(th) + 2;
    const r1 = MIRROR + 40 + random() * 14; // end of the smooth part
    const r2 = rb - 50 - random() * 14; // start of the hackle
    const wob = makeNoise();
    const angAt = (r) => th + 0.006 * wob(r / 40) * (r / 120); // barely wavers
    // smooth, single
    let prev = polar(angAt(MIRROR + 1), MIRROR + 1);
    for (let r = MIRROR + 2; r <= r1; r += 2) {
      const p = polar(angAt(r), r);
      seg(river, prev.x, prev.y, p.x, p.y, 0.5, 0.08 + 0.04 * smooth(MIRROR, MIRROR + 20, r));
      prev = p;
    }
    // mist: the line softens and frays into a fine haze
    for (let r = r1; r <= r2; r += 1) {
      const f = (r - r1) / (r2 - r1);
      const p = polar(angAt(r), r);
      const sg = 0.55 + 1.5 * f;
      dab(river, p.x, p.y, sg, ((0.12 - 0.06 * f) * 2) / (5 * sg));
      if (random() < 0.5 + 0.5 * f) {
        const off = (random() + random() - 1) * (2 + 7 * f);
        const q = polar(angAt(r) + off / r, r + (random() - 0.5) * 2);
        dab(river, q.x, q.y, 0.6 + 0.6 * random(), 0.02 + 0.04 * f * random());
      }
      prev = p;
    }
    // hackle: the line zigzags and throws off short coarse branches
    let r = r2, lat = 0;
    let cur = polar(angAt(r), r);
    while (r < rb) {
      const step = 4 + random() * 5;
      r = min(rb, r + step);
      lat = lat * 0.4 + (random() - 0.5) * 5;
      const nx = polar(angAt(r) + lat / r, r);
      seg(river, cur.x, cur.y, nx.x, nx.y, 0.6, 0.2);
      // a branch: forward-leaning, jagged, longer near the break
      if (random() < 0.7) {
        const f = (r - r2) / (rb - r2);
        const side = random() < 0.5 ? -1 : 1;
        let ba = th + side * (22 + 26 * random()) * deg;
        let b = { x: nx.x, y: nx.y };
        const pts = [b];
        const nSeg = 2 + floor(random() * 2);
        const blen = 5 + 13 * f * random() + 3;
        for (let q = 0; q < nSeg; q++) {
          ba += (random() - 0.5) * 0.9;
          b = { x: b.x + cos(ba) * blen / nSeg * 1.6, y: b.y + sin(ba) * blen / nSeg * 1.6 };
          pts.push(b);
        }
        polyline(river, pts, 0.55, 0.14 + 0.08 * f);
      }
      cur = nx;
    }
  }

  // (Gen 8: the fallen seeds, stray dots past the break, are cleared away.)

  // --- three shards, drifting right, each lit from its own centre
  // (Gen 8: all three dimmed to about thirty percent.)
  const DIM = 0.3;
  // Each was cut from the break edge; the farther it drifted, the worse it fits.
  const clades = [
    { name: 'rose', n: 6, x: ox0 + 300, y: ly0 - 104, seg: [-41, -13], depth: 60, rot: 7 * deg, scale: 1,
      R: 5.9, hook: -48 * deg, tint: [1.0, 0.72, 0.76], gain: 0.85, max: 0.66, glow: 0.08, scramble: 0, dissolve: 0 },
    { name: 'teal', n: 7, x: ox0 + 414, y: ly0 + 96, seg: [-6, 22], depth: 64, rot: 26 * deg, scale: 1.05,
      R: 5.2, hook: 62 * deg, tint: [0.8, 0.96, 0.94], gain: 0.62, max: 0.48, glow: 0.05, scramble: 0.5, dissolve: 0.18 },
    // (Gen 5: amber, still the largest, is pulled up and fully into the frame)
    { name: 'amber', n: 10, x: 968, y: 318, seg: [10, 49], depth: 92, rot: -62 * deg, scale: 1.3,
      R: 6.9, hook: 74 * deg, tint: [1.0, 0.8, 0.46], gain: 1.05, max: 0.88, glow: 0.12, scramble: 1, dissolve: 0, arm: 4 },
  ];
  for (const C of clades) {
    const a0 = C.seg[0] * deg, a1 = C.seg[1] * deg, am = (a0 + a1) / 2;
    const inner = edgeJ.filter((p) => p.th >= a0 - 1e-6 && p.th <= a1 + 1e-6);
    // the shard in its old place: inner edge = break edge, outer edge jagged anew
    const outer = inner.map((p, k) => ({ th: p.th, r: p.r + C.depth + (random() - 0.5) * 8 })).reverse();
    const Q0 = polar(am, rBreak(am) + 6 + C.depth / 2); // its old centre
    const cr = cos(C.rot), sr = sin(C.rot);
    const move = (p) => { // old place -> drifted place
      const dx = (p.x - Q0.x) * C.scale, dy = (p.y - Q0.y) * C.scale;
      return { x: C.x + dx * cr - dy * sr, y: C.y + dx * sr + dy * cr };
    };
    let innerP = inner.map((p) => move(polar(p.th, p.r)));
    let outerP = outer.map((p) => move(polar(p.th, p.r)));
    { // Gen 5: no shard may run off the frame (the arm is included)
      const M = 30;
      let fx0 = W, fx1 = 0, fy0 = H, fy1 = 0;
      for (const p of innerP.concat(outerP)) { fx0 = min(fx0, p.x); fx1 = max(fx1, p.x); fy0 = min(fy0, p.y); fy1 = max(fy1, p.y); }
      if (C.arm) { fx0 = min(fx0, C.x - 150); fy0 = min(fy0, C.y - 105); }
      const sx = max(0, M - fx0) - max(0, fx1 - (W - M));
      const sy = max(0, M - fy0) - max(0, fy1 - (H - M));
      if (sx || sy) {
        C.x += sx; C.y += sy;
        innerP = innerP.map((p) => ({ x: p.x + sx, y: p.y + sy }));
        outerP = outerP.map((p) => ({ x: p.x + sx, y: p.y + sy }));
      }
    }
    const poly = innerP.concat(outerP);
    C.poly = poly;
    // faint fill of the shard, in its own colour
    let bx0 = W, bx1 = 0, by0 = H, by1 = 0;
    for (const p of poly) { bx0 = min(bx0, p.x); bx1 = max(bx1, p.x); by0 = min(by0, p.y); by1 = max(by1, p.y); }
    for (let yy = max(0, floor(by0)); yy <= min(H - 1, ceil(by1)); yy++) {
      for (let xx = max(0, floor(bx0)); xx <= min(W - 1, ceil(bx1)); xx++) {
        let ins = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const pi = poly[i], pj = poly[j];
          if ((pi.y > yy + 0.5) !== (pj.y > yy + 0.5) &&
              xx + 0.5 < ((pj.x - pi.x) * (yy + 0.5 - pi.y)) / (pj.y - pi.y) + pi.x) ins = !ins;
        }
        if (ins) {
          const i = yy * W + xx, v = DIM * 0.03 * (0.8 + 0.2 * hash(xx >> 1, yy >> 1));
          gR[i] += v * C.tint[0]; gG[i] += v * C.tint[1]; gB[i] += v * C.tint[2];
        }
      }
    }
    // (Gen 8: the outlined boxes are gone; the shards keep their faint fill.)
    if (C.name === 'rose') { // one thin root, grown back along a river line
      const mid = innerP[floor(innerP.length / 2)];
      let ux = lx0 - mid.x, uy = ly0 - mid.y;
      const d = hypot(ux, uy); ux /= d; uy /= d;
      const wob = makeNoise();
      let pr = mid;
      for (let s = 2; s < 92; s += 1) {
        const off = 2.2 * wob(s / 18) * (s / 92);
        const p = { x: mid.x + ux * s - uy * off, y: mid.y + uy * s + ux * off };
        const I = DIM * 0.65 * (1 - s / 92) ** 0.8;
        const n = ceil(hypot(p.x - pr.x, p.y - pr.y) / 0.5);
        for (let q = 0; q < n; q++) {
          dabRGB(pr.x + (p.x - pr.x) * q / n, pr.y + (p.y - pr.y) * q / n, 0.42, I / 2.1, C.tint, tR, tG, tB);
        }
        pr = p;
      }
    }

    // the clade's own faint light, against which its shadows show
    dabRGB(C.x, C.y, 60 * C.scale, DIM * C.glow, C.tint, gR, gG, gB);
    const pts = [];
    for (let k = 0; k < C.n; k++) {
      // where this hook sat in the ring: along the shard, partway in
      let fa = (k + 0.5) / C.n, fb = 0.3 + 0.35 * hash(k, 77);
      if (C.scramble >= 1) { fa = 0.08 + 0.84 * random(); fb = 0.15 + 0.7 * random(); }
      const th = a0 + (a1 - a0) * fa;
      const p = move(polar(th, rBreak(th) + 6 + fb * C.depth));
      let tailAng = th + C.rot, hook = C.hook * 0.6, tint = C.tint, d = C.dissolve, R = C.R;
      if (C.scramble === 0) { // rose: only slightly turned
        tailAng += (random() - 0.5) * 0.3;
      } else if (C.scramble < 1) { // teal: half scrambled
        const roll = random();
        if (roll < 0.18) continue; // missing
        if (roll < 0.55) { tailAng += (random() - 0.5) * Math.PI * 1.6; hook = -hook * (0.5 + random()); }
        else tailAng += (random() - 0.5) * 0.4;
        if (random() < 0.25) tint = random() < 0.5 ? warm : clades[2].tint; // recoloured
        d = C.dissolve * (0.4 + 1.2 * random());
      } else { // amber: nothing fits any more
        tailAng = random() * TAU;
        hook = (random() < 0.5 ? -1 : 1) * (40 + 80 * random()) * deg;
        R = C.R * (0.75 + 0.5 * random());
      }
      pts.push({ x: p.x, y: p.y, R, tailAng, hook, tint, d, g: 1 });
    }
    if (C.arm) { // the faint spiral arm, half swallowed by the body, now askew
      for (let j = 0; j < C.arm; j++) {
        const th = -2.55 + j * 0.42, rr = 66 * (2.55 - j * 0.42);
        pts.push({ x: C.x + cos(th) * rr, y: C.y + sin(th) * rr, R: C.R * (0.82 - j * 0.04),
          tailAng: random() * TAU, hook: (random() - 0.5) * 3, tint: C.tint, d: 0.2 - j * 0.05, g: 0.5 + j * 0.1 });
      }
    }
    C.pts = pts;
    for (const p of pts) {
      const out = atan2(p.y - C.y, p.x - C.x);
      buildMark(p.x, p.y, p.R, p.tailAng, 15 + random() * 5, p.hook);
      dabRGB(p.x - cos(out) * p.R * 0.7, p.y - sin(out) * p.R * 0.7, 8, DIM * 0.05 * C.gain * p.g, p.tint, gR, gG, gB);
      shadeMark(p.x, p.y, p.R, { lx: C.x, ly: C.y, reach: 28, ref: 40 * C.scale, base: 0.06,
        bodyK: 0.5, rimK: 0.8, tailK: 0.24, gain: DIM * C.gain * p.g, max: DIM * C.max, tint: p.tint,
        dissolve: max(0, p.d) });
      castShadow(p.x, p.y, p.R, 45 + 36 * C.scale + random() * 20, DIM * 0.8, C.x, C.y, 0);
    }
  }

  // broken threads across the gaps: loose ends pointing at each other
  const [c0, c1, c2] = clades;
  const nearestPt = (C, x, y) => C.pts.reduce((b, p) => (hypot(p.x - x, p.y - y) < hypot(b.x - x, b.y - y) ? p : b));
  function looseEnd(a, b, tint, I, sag) {
    drawThread(a.x, a.y, b.x, b.y, 7, DIM * I * 1.4, 13, 0.32, tint, 0.45 + 0.2 * random(), sag);
  }
  for (const tip of [tipTop, tipBot]) {
    const p = nearestPt(c0, tip.x, tip.y);
    looseEnd(tip, p, warm, 0.34, 5);
    looseEnd(p, tip, c0.tint, 0.2, 4);
  }
  {
    const a = nearestPt(c0, c1.x, c1.y), b = nearestPt(c1, a.x, a.y);
    looseEnd(a, b, c0.tint, 0.2, 4); looseEnd(b, a, c1.tint, 0.28, 5);
    const c = nearestPt(c1, c2.x, c2.y), d = nearestPt(c2, c.x, c.y);
    looseEnd(c, d, c1.tint, 0.28, 5); looseEnd(d, c, c2.tint, 0.36, 6);
  }

  // Generation 5 — the birth: three curves, one new point; one thread home.
  // (Gen 8: the rose and teal curves are thinned away; amber alone remains.)
  const bR = F32(), bG = F32(), bB = F32();
  const BIRTH = { x: 840, y: 905 }; // the new point (one pixel)
  const bx = BIRTH.x + 0.5, by = BIRTH.y + 0.5;
  const lineT = { rose: [1.0, 0.5, 0.62], teal: [0.36, 0.95, 0.88], amber: [1.0, 0.7, 0.26] };
  // the shard vertex lying farthest along a direction: where its hooks point out
  const edgeAt = (C, ux, uy) => C.poly.reduce((b, p) => (p.x * ux + p.y * uy > b.x * ux + b.y * uy ? p : b));
  // A smooth Catmull-Rom curve through ctl[1..n-2] (ctl[0], ctl[n-1] steer).
  function crPath(ctl, n = 400) {
    const pts = [];
    for (let k = 1; k < ctl.length - 2; k++) {
      const p0 = ctl[k - 1], p1 = ctl[k], p2 = ctl[k + 1], q3 = ctl[k + 2];
      for (let j = 0; j < n; j++) {
        const t = j / n, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
        pts.push({ x: f(p0.x, p1.x, p2.x, q3.x), y: f(p0.y, p1.y, p2.y, q3.y) });
      }
    }
    return pts;
  }
  // The amber curve, from its shard's outer edge, entering the point from below.
  const P3 = { x: bx, y: by };
  let amberPath;
  {
    const ol = hypot(0.3, 1), ox = 0.3 / ol, oy = 1 / ol, arr = 76 * deg;
    const S = edgeAt(c2, ox, oy);
    const via = [[1040, 560], [1046, 720], [1024, 872], [962, 975], [872, 1003]];
    const W0 = [{ x: S.x + ox * 4, y: S.y + oy * 4 }].concat(via.map(([x, y]) => ({ x, y })), [P3]);
    amberPath = crPath([{ x: W0[0].x - ox * 40, y: W0[0].y - oy * 40 }].concat(W0,
      [{ x: bx - cos(arr) * 40, y: by - sin(arr) * 40 }]));
  }


  // Generation 6 — the welcome: the teal path, from its shard straight at the pixel.
  let tu, tv, sx0, sy0;
  {
    let ux = lx0 - c1.x, uy = ly0 - c1.y;
    const d = hypot(ux, uy); ux /= d; uy /= d;
    const S = edgeAt(c1, ux, uy);
    ux = lx0 - S.x; uy = ly0 - S.y; // aim from that edge straight at the pixel
    const dS = hypot(ux, uy); tu = ux / dS; tv = uy / dS;
    sx0 = S.x + tu * 6; sy0 = S.y + tv * 6;
  }

  // The hook that leans out: of the turned heads, the one nearest the thread.
  let lean = null, leanD = 1e9;
  for (const s of survivors) {
    if (!s.turn) continue;
    const px0 = s.x - sx0, py0 = s.y - sy0;
    const along = px0 * tu + py0 * tv, perp = abs(px0 * tv - py0 * tu);
    if (along > 0 && perp < leanD) { leanD = perp; lean = s; }
  }
  // the beat that has not come (Gen 6) has come (Gen 7): T, on the thread
  const sT = (lean.x - sx0) * tu + (lean.y - sy0) * tv;
  const T = { x: sx0 + tu * sT, y: sy0 + tv * sT };
  // (Gen 9: the teal dashes and the catch's breath are gone.)

  // --- Gen 9: the gap as focus. Eight hooks drift their shadows toward the
  // gap; the last two are made identical twins.
  const dirI = lean.i > NS / 2 ? -1 : 1, lead = [];
  for (let j = 8; j >= 1; j--) lead.push(survivors[lean.i + dirI * j]);
  lead.forEach((s, j) => { s.srot = Math.sign(wrapA(-s.phi)) * (3 + 17 * j / 7) * deg; });
  const Ah = lead[6], Bh = lead[7], av = (k) => (Ah[k] + Bh[k]) / 2;
  const twin = { r: av('r'), R: av('R'), tl: av('tl'), L: av('L'), tip: av('tip'), down: av('down'), up: av('up'), hook: 0, jit: Ah.jit };
  for (const s of [Ah, Bh]) {
    Object.assign(s, twin, { twin: true, turn: 0 });
    s.x = lx0 + cos(s.phi) * s.r; s.y = ly0 + sin(s.phi) * s.r;
  }
  // Gen 11: seven rim hooks past the twins' seats, in the beam
  const lit7 = [];
  for (let k = 3; lit7.length < 7; k++) { const s = survivors[lean.i + dirI * k]; if (!s.thin) lit7.push(s); }
  lit7.forEach((s, q) => { s.open = 1 - abs(q - 3) / 6; }); // 1 mid-row, 0.5 at the ends
  // The penumbra: its sharp edge is the line through both twins' centres,
  // entering from beyond the right frame; nothing visible casts it.
  let ex = Bh.x - Ah.x, ey = Bh.y - Ah.y;
  { const d = hypot(ex, ey), sg = ex < 0 ? -1 : 1; ex *= sg / d; ey *= sg / d; }
  const Hf = ex * (Bh.x - Ah.x) + ey * (Bh.y - Ah.y) > 0 ? Ah : Bh; // the twin farther in
  const PA = { x: Hf.x + ex * (W + 160 - Hf.x) / ex, y: Hf.y + ey * (W + 160 - Hf.x) / ex };
  const geo = (x, y) => { const vx = x - PA.x, vy = y - PA.y; return { t: -(vx * ex + vy * ey), c: vx * ey - vy * ex }; };
  const tEnd = geo(Hf.x, Hf.y).t, Kc0 = orbit(-M_GAP + STEP);
  const sideS = Math.sign(geo(Kc0.x, Kc0.y).c) || 1;
  const angP = (x, y) => { const g = geo(x, y); return atan2(sideS * g.c, g.t); };
  const SIG = min(40 * deg, max(15 * deg, 1.35 * angP(Kc0.x, Kc0.y)));
  const edgeD = (x, y) => sideS * geo(x, y).c; // > 0: in the shade
  const PD = 0.66;
  const pen = (x, y) => {
    const g = geo(x, y), d = sideS * g.c;
    if (g.t <= 0 || d <= -0.5) return 0;
    const a = atan2(d, g.t);
    if (a >= SIG) return 0;
    const along = smooth(110, 240, tEnd - g.t); // Gen 10: it dies before the hollow
    return PD * pow(1 - smooth(0, SIG, a), 1.5) * along * clamp01(d + 0.5);
  };

  // --- Gen 7: the swing: socket -> catch (T) -> bowing in -> top cushion.
  // Slots k = 1..5 are the time steps inside the gap.
  const slotAt = (k) => orbit(-M_GAP + k * STEP);
  const S0 = { x: lean.x, y: lean.y }, Kc = slotAt(1);
  let V = { x: (T.x + Kc.x) / 2, y: (T.y + Kc.y) / 2 };
  { const dx = lx0 - V.x, dy = ly0 - V.y, d = hypot(dx, dy); V = { x: V.x + dx / d * 45, y: V.y + dy / d * 45 }; }
  const arc = crPath([S0, S0, T, V, Kc, Kc], 120);
  arc.push(Kc);
  const cumA = [0];
  for (let k = 1; k < arc.length; k++) cumA.push(cumA[k - 1] + hypot(arc[k].x - arc[k - 1].x, arc[k].y - arc[k - 1].y));
  const LA = cumA[arc.length - 1], sJ = cumA[120];
  const atA = (s) => { // point and heading on the arc at length s
    let k = 0;
    while (k < arc.length - 2 && cumA[k + 1] < s) k++;
    const a = arc[k], b = arc[k + 1], f = clamp01((s - cumA[k]) / (cumA[k + 1] - cumA[k] || 1));
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, h: atan2(b.y - a.y, b.x - a.x) };
  };
  // a cushion-shaped hook body: head, then a tail that bends by hk
  function hookBody(x, y, R, ang, hk, tailLen) {
    dab(body, x, y, R * 0.55, 2.2);
    let px = x + cos(ang) * R * 0.6, py = y + sin(ang) * R * 0.6;
    const n = ceil(tailLen / 0.5);
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      if (t > 0.45) ang += hk / (0.55 * n);
      px += cos(ang) * 0.5; py += sin(ang) * 0.5;
      dab(body, px, py, 2.3 - 0.9 * t, 0.34 * (1 - 0.3 * t));
    }
  }
  const clearBody = (x, y, e) => {
    for (let yy = floor(y - e); yy <= y + e; yy++) body.fill(0, yy * W + floor(x - e), yy * W + ceil(x + e) + 1);
  };
  // the shared rose/teal edge: a thin iso-line round whatever is in `body`
  const kA = F32(), kR = F32(), kG = F32(), kB = F32();
  function edgeLine(x, y, span, dir) {
    const ext = ceil(span + 18), a = lineT.rose, b = lineT.teal;
    const cov = (i) => 1 - exp(-3 * body[i]);
    for (let yy = floor(y - ext); yy <= y + ext; yy++) {
      for (let xx = floor(x - ext); xx <= x + ext; xx++) {
        const i = yy * W + xx, c = cov(i);
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = hypot(gx, gy);
        if (gl < 1e-4) continue;
        const line = clamp01(1 - abs(c - 0.5) / gl / 1.05);
        if (line <= 0) continue;
        const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
        const f = clamp01(dir == null ? hypot(dx, dy) / span : 0.5 + (dx * cos(dir) + dy * sin(dir)) / (2 * span));
        const al = 0.8 * line;
        if (al <= kA[i]) continue;
        kA[i] = al; kR[i] = a[0] + (b[0] - a[0]) * f; kG[i] = a[1] + (b[1] - a[1]) * f; kB[i] = a[2] + (b[2] - a[2]) * f;
      }
    }
  }
  // Gen 8: the swing, socket -> spark -> solid hook, with keyframe copies.
  const teal = lineT.teal;
  const line = (x, y, sg, peak, t, R = tR, G = tG, B = tB) => dabRGB(x, y, sg, (peak * 0.4) / (2.5066 * sg), t, R, G, B);
  // Gen 10: mended. The swing is one unbroken fine thread again, from the
  // solid hook back to the socket; from there it creeps on (Gen 10 below).
  const hR = F32(), hG = F32(), hB = F32();
  const lum = (t) => 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2];
  const HI = 0.15; // both threads equally faint: same luminance
  const tealH = teal.map((v) => v * HI / lum(teal)), ambH = lineT.amber.map((v) => v * HI / lum(lineT.amber));
  for (let s = 0; s < LA; s += 0.4) { const p = atA(s); line(p.x, p.y, 0.5, 1, tealH, hR, hG, hB); }
  const sL = sJ - 24; // where the leaning hook's head rides
  for (const [s, I] of [[0, 0.08], [0.44 * sL, 0.16], [0.76 * sL, 0.24]]) {
    const p = atA(s), e = 44;
    dab(body, p.x, p.y, 7 * 0.55, 2.2);
    for (let d = s + 4.2; d <= s + 24; d += 0.5) {
      const q = atA(d), t = (d - s) / 24;
      dab(body, q.x, q.y, 1.1 - 0.5 * t, 0.3 * (1 - 0.3 * t));
    }
    for (let yy = floor(p.y - e); yy <= p.y + e; yy++) {
      for (let xx = floor(p.x - e); xx <= p.x + e; xx++) {
        const i = yy * W + xx, v = smooth(0.42, 0.62, 1 - exp(-3 * body[i])) * I * 0.25; // crisp, two stops down
        tR[i] += v * teal[0]; tG[i] += v * teal[1]; tB[i] += v * teal[2];
      }
    }
    clearBody(p.x, p.y, e);
  }

  let amberStop = null; // Gen 10: where the hypha sets out
  // Gen 8: the amber return, from its shard through the amber point, back
  // toward the empty socket.
  {
    const P = amberPath.slice(), arr = 76 * deg;
    const ctl = [{ x: bx + cos(arr) * 40, y: by + sin(arr) * 40 }, P3,
      { x: 812, y: 812 }, { x: 744, y: 748 }, S0, { x: S0.x - 30, y: S0.y - 40 }];
    P.push(...crPath(ctl));
    const cum = [0];
    for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + hypot(P[k].x - P[k - 1].x, P[k].y - P[k - 1].y));
    const nA = amberPath.length; // Gen 9: on its return it stops dead on the edge
    for (let s = 0, k = 0; s < cum[P.length - 1]; s += 0.4) {
      while (cum[k + 1] < s) k++;
      const f = (s - cum[k]) / (cum[k + 1] - cum[k] || 1);
      const x = P[k].x + (P[k + 1].x - P[k].x) * f, y = P[k].y + (P[k + 1].y - P[k].y) * f;
      const dP = hypot(x - bx, y - by), dS = hypot(x - S0.x, y - S0.y);
      if (dP < 1.6) continue; // the point keeps its own pixel
      if (k >= nA && edgeD(x, y) > 0) { amberStop = { x, y, h: atan2(P[k + 1].y - P[k].y, P[k + 1].x - P[k].x) }; break; }
      line(x, y, 0.6, 0.36 * (0.55 + 0.45 * smooth(0, 160, s)), lineT.amber);
    }
  }
  // the clean lane: hackle, cracks and seeds lifted round the gap and the arc
  const lane = F32();
  const clearLane = (x, y, r) => {
    for (let yy = max(0, floor(y - r)); yy <= min(H - 1, y + r); yy++) {
      for (let xx = max(0, floor(x - r)); xx <= min(W - 1, x + r); xx++) {
        const i = yy * W + xx, v = smooth(r, r * 0.55, hypot(xx + 0.5 - x, yy + 0.5 - y));
        if (v > lane[i]) lane[i] = v;
      }
    }
  };
  for (let M = -M_GAP - 0.3 * STEP; M <= M_GAP + 0.3 * STEP; M += 0.005) { const p = orbit(M); clearLane(p.x, p.y, 40); }
  for (let s = 0; s <= LA; s += 3) { const p = atA(s); clearLane(p.x, p.y, 27); }

  // --- the ring, drawn now: heads near the break turned toward the amber point
  const amberX = BIRTH.x + 0.5, amberY = BIRTH.y + 0.5;
  for (const s of survivors) {
    if (s.twin) continue; // Gen 10: the twins are drawn once, in the hollow
    if (s.thin) { castShadow(s.x, s.y, s.R, s.L * 0.6, 0.9 * 0.15, lx0, ly0, 0.15 + 0.85 * s.down); continue; }
    const ringO = { reach: 34, ref: 0.95 * s.r, base: 0.05, bodyK: 0.55, rimK: 0.78,
      tailK: 0.22, gain: 0.71 * (0.95 - 0.35 * s.tip), max: 0.65, tint: warm, dissolve: 0.1 * s.tip }; // Gen 9: half a stop down
    let x = s.x, y = s.y;
    if (s === lean) {
      // Gen 7: it has let go of its seat; it rides the arc, tip on the last dash.
      const B = atA(sJ - 24);
      x = B.x; y = B.y;
      dab(body, x, y, s.R * 0.55, 2.2);
      for (let q = 0; q < 4; q++) {
        const a = s.jit[2 * q] * TAU, rr = s.jit[2 * q + 1] * s.R * 0.4;
        dab(body, x + cos(a) * rr, y + sin(a) * rr, s.R * 0.35, 0.8);
      }
      for (let d = sJ - 24 + s.R * 0.6; d <= sJ; d += 0.5) {
        const p = atA(d), t = (d - (sJ - 24)) / 24, sg = 1.1 - 0.5 * t, am = 0.3 * (1 - 0.3 * t);
        dab(body, p.x, p.y, sg, am); dab(tailB, p.x, p.y, sg, am);
      }
      dab(bloom, x - cos(s.phi) * s.R * 0.7, y - sin(s.phi) * s.R * 0.7, 11, 0.064);
      shadeMark(x, y, s.R, Object.assign(ringO, { reach: 40, gain: 0.6, dissolve: 0 }));
    } else {
      let tailAng = s.tailAng, hook = s.hook;
      if (s.turn) { // the tip (tail end, after its hook) swings to face the amber point
        const want = atan2(amberY - y, amberX - x) - hook;
        tailAng += wrapA(want - tailAng) * s.turn;
      }
      const g = s.open || 0;
      if (g) { // Gen 11: opened to the beam: stem leans right, hook straight, tip up
        tailAng += wrapA(atan2(ey, ex) - tailAng) * 0.55 * g;
        hook = hook * (1 - g) - 14 * deg * g;
      }
      buildMark(x, y, s.R, tailAng, s.tl, hook, s.jit);
      if (g) { // a short, dark, sharp shadow thrown left along the beam
        const Ls = 6 + 9 * g, e = ceil(s.R * 2 + s.tl + Ls + 4);
        const cv = (fx, fy) => { const x0 = floor(fx), y0 = floor(fy), u = fx - x0, v = fy - y0, k = y0 * W + x0;
          return 1 - exp(-3 * ((body[k] * (1 - u) + body[k + 1] * u) * (1 - v) + (body[k + W] * (1 - u) + body[k + W + 1] * u) * v)); };
        for (let yy = floor(y - e); yy <= y + e; yy++) for (let xx = floor(x - e); xx <= x + e; xx++) {
          let m = 0, i = yy * W + xx;
          for (let d = 1.5; d < Ls; d += 0.5) m = max(m, cv(xx + ex * d, yy + ey * d) * (1 - 0.5 * d / Ls));
          shadow[i] = max(shadow[i], 0.86 * m);
        }
      }
      if (s.sur) edgeLine(x, y, s.R * 0.6 + s.tl, null); // a surplus hook: the pair's edge
      dab(bloom, x - cos(s.phi) * s.R * 0.7, y - sin(s.phi) * s.R * 0.7, 11, 0.71 * (0.09 + 0.05 * s.up));
      shadeMark(x, y, s.R, g ? Object.assign(ringO, { lx: x + ex * 3000, ly: y + ey * 3000, ref: 3000, base: 0.07,
        bodyK: 0.62, rimK: 1.05, tailK: 0.4, gain: 0.62 + 0.26 * g, max: 0.64 + 0.16 * g, dissolve: 0 }) : ringO);
    }
    castShadow(x, y, s.R, s.L, s.open ? 0.16 : 0.9, lx0, ly0, 0.15 + 0.85 * s.down, s.srot || 0);
  }

  // --- three kept places, now on gap slots k = 1..3, mouths to the amber
  // point. The top one has received the hook: solid, lit, no edge.
  for (let k = 1; k <= 3; k++) {
    const K = slotAt(k), R = 7.4, hk = 100 * deg, tl = 24;
    const face = atan2(amberY - K.y, amberX - K.x);
    hookBody(K.x, K.y, R, face - Math.PI / 2 - hk / 2, hk, tl);
    if (k === 1) {
      const rr = hypot(K.x - lx0, K.y - ly0), ph = atan2(K.y - ly0, K.x - lx0);
      dab(bloom, K.x - cos(ph) * R * 0.7, K.y - sin(ph) * R * 0.7, 11, 0.092);
      shadeMark(K.x, K.y, R, { reach: 34, ref: 0.95 * rr, base: 0.14, bodyK: 0.6, rimK: 0.85,
        tailK: 0.22, gain: 0.82, max: 0.7, tint: warm, dissolve: 0 });
      castShadow(K.x, K.y, R, 200, 0.9, lx0, ly0, 1);
    } else {
      edgeLine(K.x, K.y, R * 0.6 + tl, null);
      clearBody(K.x, K.y, R * 2 + tl + 6);
    }
  }
  // the socket: an empty seat, its rim split rose / teal along the swing
  dab(body, S0.x, S0.y, 7 * 0.55, 2.2);
  edgeLine(S0.x, S0.y, 9, atan2(T.y - S0.y, T.x - S0.x));
  clearBody(S0.x, S0.y, 30);

  // --- the amber point's halo: a warm tint in the dark, dead before the ring
  {
    let near = 1e9;
    for (const s of survivors) near = min(near, hypot(s.x - amberX, s.y - amberY));
    const Rh = near - 34;
    const amb = lineT.amber;
    for (let yy = max(0, floor(amberY - Rh)); yy <= min(H - 1, amberY + Rh); yy++) {
      for (let xx = max(0, floor(amberX - Rh)); xx <= min(W - 1, amberX + Rh); xx++) {
        const d = hypot(xx + 0.5 - amberX, yy + 0.5 - amberY);
        if (d >= Rh) continue;
        const v = 0.15 * exp(-(d * d) / (2 * 2.6 * 2.6)) + 0.12 * pow(1 - d / Rh, 2.2);
        const i = yy * W + xx;
        bR[i] += v * amb[0]; bG[i] += v * amb[1]; bB[i] += v * amb[2];
      }
    }
  }

  // --- three heretics: dimmed to grey scratches, pushed out into the mist --
  // (Generation 4: their ember is gone with the heel glow.)
  const hereticThread = F32();
  const hClades = [0, 3, 5];
  const hPhi = [-31, 7, 37];
  for (let k = 0; k < 3; k++) {
    const phi = hPhi[k] * deg + (random() - 0.5) * 0.06;
    const r = (148 + (random() - 0.5) * 16) * rE(phi) / 250; // Gen 7: scaled to the orbit
    const x = lx0 + cos(phi) * r, y = ly0 + sin(phi) * r;
    const R = 5.8;
    const tailAng = phi + (random() - 0.5) * 0.3;
    const hook = cladeHook[hClades[k]];
    buildMark(x, y, R, tailAng, 17, hook);
    shadeMark(x, y, R, { reach: 26, ref: 80, base: 0.32, bodyK: 0.1, rimK: 0.08,
      tailK: 0.3, gain: 1.0, max: 0.3, tint: [0.78, 0.78, 0.8], dissolve: 0.12 });
    castShadow(x, y, R, 90, 0.5, lx0, ly0, 0.4);

    // the thread stub: clean straight cut, then a gap, then what was left behind
    const a = nearestKin(x, y, hook / (80 * deg));
    let ux = a.x - x, uy = a.y - y;
    const ad = hypot(ux, uy); ux /= ad; uy /= ad;
    const from = R * 1.3, cut = from + 16, gap = 11;
    for (let s = from; s < cut + 4; s += 0.5) dab(hereticThread, x + ux * s, y + uy * s, 0.6, 0.2);
    const ext = cut + gap + 10;
    for (let yy = floor(y - ext); yy <= y + ext; yy++) {
      for (let xx = floor(x - ext); xx <= x + ext; xx++) {
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const p = (xx + 0.5 - x) * ux + (yy + 0.5 - y) * uy;
        if (p > cut && p < cut + gap) hereticThread[yy * W + xx] = 0;
      }
    }

    // the eraser: hard-edged straight swipes, now thin dark scratches
    const swipes = [];
    const tAng = tailAng + Math.PI / 2;
    if (k === 0) swipes.push({ ang: tAng + 0.2, off: -1, w: 5 });
    if (k === 1) {
      swipes.push({ ang: tAng - 0.15, off: 2, w: 4 });
      swipes.push({ ang: tAng + 0.1, off: R * 0.6 + 6, w: 2.5 });
    }
    if (k === 2) swipes.push({ ang: tailAng + 0.12, off: R * 0.55, w: 5 });
    for (const sw of swipes) {
      const tx = cos(sw.ang), ty = sin(sw.ang);
      const nx = -ty, ny = tx;
      const ph = random() * TAU, len = 26 + random() * 8;
      for (let yy = floor(y - 45); yy <= y + 45; yy++) {
        for (let xx = floor(x - 45); xx <= x + 45; xx++) {
          const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
          const u = dx * tx + dy * ty, v = dx * nx + dy * ny - sw.off;
          if (abs(v) <= sw.w / 2 && abs(u) <= len) {
            const streak = 0.65 + 0.35 * sin(v * 2.1 + ph) * sin(u * 0.13 + ph);
            erase[yy * W + xx] = 7 + 6 * streak * (1 - 0.4 * abs(u) / len);
          }
        }
      }
    }
  }

  // ===== Generation 10 — the ghost border =====
  // Line frame: t along the old line from the far twin, c across it (below +).
  const LP = (t, c) => ({ x: Hf.x + ex * t - ey * c, y: Hf.y + ey * t + ex * c });
  const dT = abs(ex * (Bh.x - Ah.x) + ey * (Bh.y - Ah.y)), SINK = 44;
  // Gen 11: the hollow, its rings and the twins step ~70 px down and outward, out of the crowd
  const O0 = LP(dT / 2, SINK + 12), oX = O0.x - lx0, oY = O0.y - ly0, oL = hypot(oX, oY);
  const DL = hypot(oX / oL, oY / oL + 1), Dx = 70 * oX / oL / DL, Dy = 70 * (oY / oL + 1) / DL;
  const LH = (t, c) => { const p = LP(t, c); return { x: p.x + Dx, y: p.y + Dy }; };
  const O = LH(dT / 2, SINK + 12), A0 = 56, B0 = 50; // the hollow and its inner contour
  const hol = (x, y) => { const vx = x - O.x, vy = y - O.y; return hypot((vx * ex + vy * ey) / A0, (vy * ex - vx * ey) / B0); };
  const FLOOR = [6, 5, 4];
  // The twins: one hook, sunk into the hollow, drawn once on its own layer.
  const TA = LH(0, SINK), ax = Math.round(TA.x), ay = Math.round(TA.y);
  const TB = LH(dT, SINK), tdx = Math.round(TB.x - TA.x), tdy = Math.round(TB.y - TA.y);
  const keep = [sR, sG, sB, sCov], twL = keep.map(() => F32());
  [sR, sG, sB, sCov] = twL;
  buildMark(ax + 0.5, ay + 0.5, Ah.R, atan2(ex, -ey) + 0.3, Ah.tl, 40 * deg, Ah.jit);
  shadeMark(ax + 0.5, ay + 0.5, Ah.R, { reach: 34, ref: 0.95 * hypot(ax - lx0, ay - ly0), base: 0.2,
    bodyK: 0.5, rimK: 0.7, tailK: 0.22, gain: 0.5, max: 0.42, tint: warm });
  const TP = 58, mask = [];
  for (let yy = -TP; yy <= TP; yy++) for (let xx = -TP; xx <= TP; xx++) if (sCov[(ay + yy) * W + ax + xx] > 0.05) mask.push([xx + 0.5, yy + 0.5]);
  // The ghost border's own layer, above the shade: nothing cuts it.
  const mL = keep.map(() => F32());
  [sR, sG, sB, sCov] = mL;
  // needle contours: four closed rings, closer as they descend, tipped inward
  const ndl = F32();
  const toXY = (u, v) => ({ x: ex * u - ey * v, y: ey * u + ex * v });
  [2.15, 1.68, 1.3, 1].forEach((k, q) => {
    const a = A0 * k, b = B0 * k;
    for (let th = 0; th < TAU; ) {
      const N = toXY(cos(th) / a, sin(th) / b), nl = hypot(N.x, N.y);
      const nx = N.x / nl, ny = N.y / nl, P = toXY(a * cos(th), b * sin(th));
      const al = (28 + 16 * random()) * deg, L = 4.5 + 3.5 * random(), j = (random() - 0.5) * 2.4;
      const dx = -nx * cos(al) - ny * sin(al), dy = -ny * cos(al) + nx * sin(al); // inward, slanted downslope
      const x0 = O.x + P.x + nx * j - dx * L / 2, y0 = O.y + P.y + ny * j - dy * L / 2;
      seg(ndl, x0, y0, x0 + dx * L, y0 + dy * L, 0.45, 0.12 + 0.04 * k);
      th += (4.2 + 2.6 * random()) / hypot(a * sin(th), b * cos(th));
    }
  });
  // the rotting line: paler and longer at the edge, crumbling inward; no beat.
  const rotA = F32(), rotV = F32();
  const flake = (x, y, v, a) => { const i = floor(y) * W + floor(x); if (x >= 0 && x < W && a > rotA[i]) { rotA[i] = a; rotV[i] = v; } };
  const tIn = (W - Hf.x) / ex, tGone = 150;
  for (let t = tIn + 2; t > tGone; ) {
    const u = clamp01((tIn - t) / (tIn - tGone)), v = 1 - 0.63 * pow(u, 1.2), al = 1 - 0.35 * u;
    const len = (70 * pow(1 - u, 1.6) + 2.5) * (0.5 + random());
    for (let q = 0; q < len && t - q > tGone; q += 0.2) {
      if (u > 0.25 && hash(floor((t - q) * 0.7), 4243) < u * 0.5) continue; // crumbs drop out
      const p = LP(t - q, u * u * 1.4 * sin((t - q) * 0.9 + 5 * hash(floor(t), 17)));
      flake(p.x, p.y, v, al);
    }
    for (let f = floor(u * 6 * random()); f > 0; f--) { // tiny flakes, fallen downslope
      const p = LP(t - random() * len, (random() - 0.25) * 9 * u);
      flake(p.x, p.y, v * 0.75, 0.75 * al);
      if (random() < 0.4) flake(p.x + 1, p.y, v * 0.6, 0.6 * al);
    }
    t -= len + (2 + 26 * pow(u, 1.3)) * (0.4 + 1.2 * random());
  }
  // hooks perch on its course, ruler-straight, from both sides (the amber's
  // dead stop midway between two)
  const tAm = ex * (amberStop.x - Hf.x) + ey * (amberStop.y - Hf.y);
  const rootB = F32(), pale = [0.96, 0.95, 0.92];
  for (let j = 0; j < 10; j++) {
    const t = tAm - 110 + 44 * j, side = j % 2 ? 1 : -1, p = LP(t, 0), R = 4.6;
    const jit = []; for (let q = 0; q < 8; q++) jit.push(random());
    const ta = atan2(ex * side, -ey * side) + side * 0.35 * (random() + 0.5); // leaning toward the hollow
    // stilt roots: arch out and down, landing either side of the hollow (Gen 11:
    // thick, long, high; tops in the beam's lower edge, feet dark)
    if (t < 130) for (const sd of [-1, 1]) {
      const th = sd < 0 ? Math.PI + 0.5 - 0.25 * j : 0.25 * j - 0.55;
      const Lp = toXY(A0 * 2.3 * cos(th), B0 * 2.3 * sin(th));
      const L = { x: O.x + Lp.x, y: O.y + Lp.y }, mx = (p.x + L.x) / 2, my = (p.y + L.y) / 2;
      const ox = mx - O.x, oy = my - O.y, od = hypot(ox, oy), bow = 0.22 * hypot(L.x - p.x, L.y - p.y);
      const C = { x: mx + ox / od * bow + ey * 1.6 * bow, y: my + oy / od * bow - ex * 1.6 * bow }, Q = (f, k) => (1 - f) * ((1 - f) * p[k] + 2 * f * C[k]) + f * f * L[k];
      for (let q = 1, a = p; q <= 60; q++) {
        const b = { x: Q(q / 60, 'x'), y: Q(q / 60, 'y') }, cc = -ey * (b.x - Hf.x) + ex * (b.y - Hf.y);
        seg(rootB, a.x, a.y, b.x, b.y, 0.8, 0.07 + 0.28 * (1 - smooth(12, 34, cc))); a = b;
      }
      for (const r of [-0.5, 0.45]) { const a = atan2(L.y - C.y, L.x - C.x) + r; seg(rootB, L.x, L.y, L.x + cos(a) * 7, L.y + sin(a) * 7, 0.8, 0.06); }
    }
    buildMark(p.x, p.y, R, ta, 13 + 3 * random(), side * 55 * deg, jit);
    const dl = hypot(p.x - lx0, p.y - ly0);
    shadeMark(p.x, p.y, R, { reach: 26, ref: 0.95 * dl, base: 0.1, bodyK: 0.55, rimK: 0.8, tailK: 0.25,
      gain: 0.74, max: 0.6, tint: pale });
    castShadow(p.x, p.y, R, 60 + 40 * random(), 0.55, lx0, ly0, 0.4);
  }
  // Gen 11: the buried sheen; the row goes on under the lacquer, flat
  const bur = F32();
  for (let j = -1; j > -7; j--) {
    const t = tAm - 110 + 44 * j, side = j % 2 ? 1 : -1, p = LP(t, 0), jit = [0, 1, 2, 3, 4, 5, 6, 7].map((q) => hash(j + 50, q));
    buildMark(p.x, p.y, 4.6, atan2(ex * side, -ey * side) + side * 0.5, 14, side * 55 * deg, jit);
    for (let yy = floor(p.y - 30); yy <= p.y + 30; yy++) for (let xx = floor(p.x - 30); xx <= p.x + 30; xx++) {
      const i = yy * W + xx; bur[i] = max(bur[i], 1 - exp(-3 * body[i])); body[i] = tailB[i] = 0;
    }
  }
  // the threads creep in, one to each twin, stopping the same GAP short
  const GAP = 5;
  function hypha(ctl, tint, ox, oy) {
    const d2t = (p) => { let m = 1e9; for (const [mx, my] of mask) m = min(m, hypot(p.x - ax - ox - mx, p.y - ay - oy - my)); return m; };
    const nz = makeNoise(), raw = [], pts = [];
    for (let q = 0; q <= 900; q++) {
      const f = q / 900, g = 1 - f, [a, b, c, d] = ctl, B = (k) => g * g * g * a[k] + 3 * g * f * (g * b[k] + f * c[k]) + f * f * f * d[k];
      raw.push({ x: B('x'), y: B('y') });
    }
    raw.forEach((p, q) => { // a fine wander across its course
      const a = raw[max(0, q - 1)], b = raw[min(900, q + 1)], dl = hypot(b.x - a.x, b.y - a.y) || 1, w = 1.6 * nz(q / 100) * min(1, q / 150);
      pts.push({ x: p.x - (b.y - a.y) / dl * w, y: p.y + (b.x - a.x) / dl * w });
    });
    const dash = (a, b) => { const n = ceil(hypot(b.x - a.x, b.y - a.y) / 0.4); for (let q = 0; q < n; q++) line(a.x + (b.x - a.x) * q / n, a.y + (b.y - a.y) * q / n, 0.5, 1, tint, hR, hG, hB); };
    for (let k = 1; k < pts.length; k++) {
      if (d2t(pts[k]) <= GAP) { // land exactly GAP away
        let a = pts[k - 1], b = pts[k];
        for (let q = 0; q < 24; q++) { const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; if (d2t(m) > GAP) a = m; else b = m; }
        dash(pts[k - 1], a); line(a.x, a.y, 0.5, 1, tint, hR, hG, hB); return a;
      }
      dash(pts[k - 1], pts[k]);
    }
  }
  { const T0 = atA(0), T1 = atA(6), hx = T0.x - T1.x, hy = T0.y - T1.y, hl = hypot(hx, hy);
    hypha([T0, { x: T0.x + hx / hl * 30, y: T0.y + hy / hl * 30 }, LH(18, SINK - 50), LH(-2, SINK - 8)], tealH, 0, 0); }
  { const S = amberStop;
    hypha([S, { x: S.x + cos(S.h) * 12, y: S.y + sin(S.h) * 12 }, LH(dT + 34, SINK - 30), LH(dT + 2, SINK - 8)], ambH, tdx, tdy); }
  [sR, sG, sB, sCov] = keep;

  // --- the ground: the ring's corona, blown open on the downwind side
  function ground(r) {
    const a = clamp01((r - 150) / 112);
    return 30 * a * a * (3 - 2 * a) * exp(-max(0, r - 262) / 190);
  }

  // --- composite
  const crackT = [0.86, 0.88, 0.92];
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    // the gap: the corona does not reach between the ring's torn ends
    const band = 1 - smooth(150, 245, abs(y + 0.5 - ly0));
    for (let x = 0; x < W; x++) {
      const i = y * W + x, j = i * 4;
      const r = hypot(x + 0.5 - lx0, y + 0.5 - ly0);
      if (r < MIRROR) { // the mirror: perfectly empty
        px[j] = 0; px[j + 1] = 0; px[j + 2] = 0; px[j + 3] = 255;
        continue;
      }
      const sh = min(0.95, shadow[i]);
      const tooth = 0.6 * hash(x, y) + 0.4 * hash(x >> 1, (y >> 1) + 7919);
      const gap = smooth(lx0 + 80, lx0 + 170, x) * band;
      // Gen 7: the corona follows the orbit
      const gnd = ground(r * 250 / rE(atan2(y + 0.5 - ly0, x + 0.5 - lx0))) * (1 - 0.97 * gap) * (0.8 + 0.2 * tooth);
      const bl = min(1, bloom[i]) * 255;
      const lit = (1 - sh) * (0.82 + 0.18 * tooth);
      let R0 = (gnd * warm[0] + min(1, gR[i]) * 255 * lit) * (1 - sh) + bl * warm[0];
      let G0 = (gnd * warm[1] + min(1, gG[i]) * 255 * lit) * (1 - sh) + bl * warm[1];
      let B0 = (gnd * warm[2] + min(1, gB[i]) * 255 * lit) * (1 - sh) + bl * warm[2];
      // the crack
      const ln = 1 - lane[i]; // Gen 7: the clean lane
      const rv = min(1, river[i]) * 255 * ln;
      R0 += rv * crackT[0]; G0 += rv * crackT[1]; B0 += rv * crackT[2];
      R0 += min(1, tR[i]) * 255; G0 += min(1, tG[i]) * 255; B0 += min(1, tB[i]) * 255;
      const ht = min(1, hereticThread[i]) * 70;
      R0 += ht; G0 += ht; B0 += ht;
      const hv = hol(x + 0.5, y + 0.5); // Gen 10: the ground sinks; the floor is one even dark
      if (hv < 2.6) {
        const m = 1 - 0.72 * pow(1 - smooth(0.9, 2.6, hv), 1.4), f = smooth(1, 0.8, hv);
        R0 = R0 * m * (1 - f) + FLOOR[0] * f; G0 = G0 * m * (1 - f) + FLOOR[1] * f; B0 = B0 * m * (1 - f) + FLOOR[2] * f;
      }
      // Gen 11: the sheen, where the beam grazes the lacquer on the line's course
      const qx = x + 0.5 - Hf.x, qy = y + 0.5 - Hf.y, bt = ex * qx + ey * qy, bc = abs(ex * qy - ey * qx);
      if (bc < 28 && bt < 160 && bt > -250) {
        const am = smooth(158, 116, bt) * pow(clamp01((bt + 245) / 375), 1.2) * (1 - smooth(10, 21 + 5 * hash(floor(bt / 3), 77), bc));
        const v = am * (0.2 * (0.8 + 0.2 * hash(floor(bc * 1.5), 41)) + 0.24 * bur[i]) * 255 * (1 - sh);
        R0 += v * 0.95; G0 += v * 0.88; B0 += v * 0.77;
      }
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      // Gen 5: the three curves and the teal thread, over everything
      R0 += min(1, bR[i]) * 255; G0 += min(1, bG[i]) * 255; B0 += min(1, bB[i]) * 255;
      // Gen 6: the kept places, faint outlines laid over whatever is there
      const ka = kA[i];
      if (ka > 0) {
        R0 = R0 * (1 - ka) + kR[i] * 255 * ka; G0 = G0 * (1 - ka) + kG[i] * 255 * ka; B0 = B0 * (1 - ka) + kB[i] * 255 * ka;
      }
      const e = erase[i];
      if (e >= 0) { R0 = e; G0 = e; B0 = e; } // judgement: whatever was here is gone
      const pn = 1 - pen(x + 0.5, y + 0.5); // Gen 9: the uncaused shade
      R0 *= pn; G0 *= pn; B0 *= pn;
      // Gen 10, above the shade: needles, the rotting line, roots, hyphae, the border
      const nd = min(1, ndl[i]) * 255, rt = min(1, rootB[i]) * 255, ra = rotA[i];
      R0 += nd * 0.86; G0 += nd * 0.8; B0 += nd * 0.7;
      if (ra > 0) { const v = rotV[i] * 255; R0 = R0 * (1 - ra) + v * ra; G0 = G0 * (1 - ra) + v * ra; B0 = B0 * (1 - ra) + v * ra; }
      R0 += rt * 0.88 + min(1, hR[i]) * 255; G0 += rt * 0.86 + min(1, hG[i]) * 255; B0 += rt * 0.8 + min(1, hB[i]) * 255;
      const mc = mL[3][i];
      if (mc > 0) { R0 = R0 * (1 - mc) + mL[0][i]; G0 = G0 * (1 - mc) + mL[1][i]; B0 = B0 * (1 - mc) + mL[2][i]; }
      const lim = ra > 0 ? 255 : 246; // only the line's freshest end is pure white
      px[j] = min(lim, R0); px[j + 1] = min(lim, G0); px[j + 2] = min(lim, B0);
      px[j + 3] = 255;
    }
  }
  // Gen 10: the twins, pasted pixel for pixel from one drawing onto the floor
  for (const [ox, oy] of [[0, 0], [tdx, tdy]]) {
    for (let yy = -TP; yy <= TP; yy++) for (let xx = -TP; xx <= TP; xx++) {
      const k = (ay + yy) * W + ax + xx, c = twL[3][k], j = (k + oy * W + ox) * 4;
      if (c > 0.01) for (let q = 0; q < 3; q++) px[j + q] = min(246, FLOOR[q] * (1 - c) + twL[q][k]);
    }
  }
  ctx.putImageData(img, 0, 0);

  // the origin flaw: still one pixel, now a dim warm grey, still the lamp
  ctx.fillStyle = '#6a6156';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: what the three shards made together — the same size, in amber
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(BIRTH.x, BIRTH.y, 1, 1);
  // (Gen 9: the catch's near-white spark is removed.)
}
