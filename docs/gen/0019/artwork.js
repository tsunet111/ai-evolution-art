// Generation 19 — the catch. From the rim the thread drops dead straight,
// hot and loaded, into the sac, which is pulled into a teardrop, its wall
// thin where pulled. The calf is stretched between rope and hand: neck up
// the rope, the eye looking up toward the core, legs straight down into a
// closed fist. The old kink hangs slack, cold grey, from the entry. The two
// hooks by the notch are cut loose. The smoke ring is one broken arc that
// uncoils into chalk at the grip. The rotting line is now a trembling guy wire.
//
// Gen 18 — the face: snout through the wall, a murrine eye with the brightest
// glint, legs as glass cane, the streak drawn into one bubbled thread wound
// clockwise from the core, a vortex ring at the lip.
// Gen 17 — the delivery: a passage, a translucent sac, two forelegs, red
// fingers closing round them. Gen 16 — the caramel: a fused clump; five hooks
// released onto a new bund, one takes root. Gen 15 — the choice: clockwise
// spiral strings like isobars; the dissenter curls out. Gen 14 — the mortise;
// the twins as male and female fingertips. Gen 13 — the ring sags into an egg.
// Gen 12 — the pin: the twins lean tip to tip; a red point burns there.
// Gen 11 — raking light. Gen 10 — the ghost border: the white line rots;
// the twins sink into a hollow. Gen 9 — an uncaused penumbra; two identical
// hooks. Gen 8 — a teal swing. Gen 7 — a Kepler orbit. Gen 6 — heads turn to
// the amber point. Gen 5 — one amber pixel born. Gen 4 — the pixel as origin
// flaw in a black mirror; three shards drift. Gen 3 — the wind breaks the
// ring. Gen 2 — the eclipse. Gen 1 — the dot copied in pencil along a
// boustrophedon spiral.
export default function draw(canvas, { width, height, random }) {
  const ctx = canvas.getContext('2d');
  const W = width, H = height;
  const { min, max, sin, cos, hypot, floor, ceil, atan2, pow, abs, exp, sqrt } = Math;
  const cx = floor(W / 2), cy = floor(H / 2);
  const TAU = Math.PI * 2;
  // Gen 16: a private PRNG for new things, so random() keeps its old jitter
  let r2s = 0x5eed16;
  const rng2 = () => { r2s = (r2s + 0x6d2b79f5) | 0; let t = Math.imul(r2s ^ (r2s >>> 15), 1 | r2s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  // --- small tools
  // A soft gaussian deposit into a buffer.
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
  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const wrapA = (a) => atan2(sin(a), cos(a));
  const deg = Math.PI / 180;

  const pxX = cx + 16, pxY = cy; // the origin flaw (Gen 7: at the orbit's near focus)
  const lx0 = pxX + 0.5, ly0 = pxY + 0.5; // the lamp: the centre of the pixel

  const N2 = W * H, F32 = () => new Float32Array(N2);
  let sCov = F32(); // what the marks cover
  let sR = F32(), sG = F32(), sB = F32(); // (Gen 17: rebound for the fingers' own layer)
  const shadow = F32(); // shadow-streaks
  const body = F32(); // scratch: a mark's body+tail
  const tailB = F32(); // scratch: its tail alone
  const bloom = F32(); // glow around the ring's lit faces
  const rimL = F32(); // red rims, facing the pin
  const stR = F32(), stG = F32(), stB = F32(); // Gen 15: the spiral strings' light
  const bundA = F32(), bundV = F32(); // Gen 16: the new earthen bund (alpha, shade)
  const rootDk = F32(), shootB = F32(), trail = F32(), trailW = F32(); // root, shoot, flight paths
  const xR = F32(), xG = F32(), xB = F32(); // Gen 17: the long-exposure streak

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

  // A mark: a small blob with a short tail whose end hooks by `hook` radians.
  function buildMark(x, y, R, tailAng, tailLen, hook, jit, bend = 0) {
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
      ang += bend / n;
      px += cos(ang) * 0.5; py += sin(ang) * 0.5;
      const sg = 1.2 - 0.5 * t, am = 0.3 * (1 - 0.35 * t);
      dab(body, px, py, sg, am);
      dab(tailB, px, py, sg, am);
    }
  }

  // Light the mark from the lamp (or o.lx, o.ly): bright rim on the side facing it.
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
        const cc = c, lum = min(o.max, (c * (o.base + o.bodyK * front) + o.rimK * rim + o.tailK * tl) * fall * o.gain);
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

  // A soft shadow-streak thrown away from (ox, oy), bent downwind by windK.
  function castShadow(bx, by, R, L, strength, ox, oy, windK, rot = 0) {
    let ang = atan2(by - oy, bx - ox) + rot;
    let x = bx + cos(ang) * R * 1.1, y = by + sin(ang) * R * 1.1;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, x, y, sg, (strength * pow(1 - t, 0.8)) / (sg * 2.5));
      ang += wrapA(-ang) * windK * t * 0.014;
      x += cos(ang); y += sin(ang);
    }
  }

  // Gen 4: the black mirror. Gen 7: the orbit, now only the corona's shape.
  const MIRROR = 50;
  const ECC = 0.38, AX = 295, PL = AX * (1 - ECC * ECC);
  const rE = (th) => PL / (1 + ECC * cos(th));
  const rDisc = (x, y) => hypot(x - lx0, y - ly0) * 250 / rE(atan2(y - ly0, x - lx0)); // 250 = the old ring

  // ===== the twins' seat, frozen where Gen 12 left it =====
  const Ah = { x: 596.8, y: 765.4, R: 6.4, tl: 28.9, jit: [0, 1, 2, 3, 4, 5, 6, 7].map(() => random()) };
  const Bh = { x: 643.9, y: 751.6 };
  let ex = Bh.x - Ah.x, ey = Bh.y - Ah.y;
  const dT = hypot(ex, ey); ex /= dT; ey /= dT;
  const Hf = Ah, SINK = 44, tAm = 123; // tAm: where Gen 8's amber stopped dead on the line
  // Line frame: t along the old line from the far twin, c across it (below +).
  const LP = (t, c) => ({ x: Hf.x + ex * t - ey * c, y: Hf.y + ey * t + ex * c });
  // Gen 11: the hollow steps ~70 px down and outward
  const O0 = LP(dT / 2, SINK + 12), oX = O0.x - lx0, oY = O0.y - ly0, oL = hypot(oX, oY);
  const DL = hypot(oX / oL, oY / oL + 1), Dx = 70 * oX / oL / DL, Dy = 70 * (oY / oL + 1) / DL;
  const LH = (t, c) => { const p = LP(t, c); return { x: p.x + Dx, y: p.y + Dy }; };
  const twA = -55 * deg, twH = 40 * deg, twTip = { x: cos(twA) * Ah.R * 0.6, y: sin(twA) * Ah.R * 0.6 };
  for (let i = 0, a = twA, n = ceil(Ah.tl / 0.5); i <= n; i++) { // walk the stem to its tip
    if (i / n > 0.55) a += twH / (0.45 * n);
    twTip.x += cos(a) * 0.5; twTip.y += sin(a) * 0.5;
  }
  const TM = LH(dT / 2, SINK), ax = Math.round(TM.x - twTip.x - 0.5), ay = Math.round(TM.y);
  const m2 = Math.round(2 * (ax + 0.5 + twTip.x) + 1); // the mirror: column X -> m2 - 1 - X
  const PIN = { x: m2 / 2, y: ay + 0.5 + twTip.y };

  // ===== Gen 15 — the spiral strings =====
  // A field round the red point, turned clockwise, winding harder far out.
  const pitchAt = (d) => 0.2 + 0.85 * smooth(480, 800, d);
  const spiralDir = (x, y) => {
    const rx = x - PIN.x, ry = y - PIN.y, d = hypot(rx, ry) || 1, a = rx / d, b = ry / d, p = pitchAt(d);
    let dx = a - p * b, dy = b + p * a;
    // Gen 18: the flow parts round the snout, like a stream round a stone
    const sx = x - SNP.x, sy = y - SNP.y, sd = hypot(sx, sy) || 1;
    if (sd < 260) { const k = 1.4 * (46 / max(sd, 30)) ** 2; dx += sx / sd * k; dy += sy / sd * k; }
    const n = hypot(dx, dy);
    return [dx / n, dy / n];
  };
  const DANG = 25 * deg, DX = cos(DANG), DY = sin(DANG); // the dissenter's outflow, to the open black
  const LIGHT = 20; // the red light's width (Gen 15's gap was exactly this wide)
  const THROAT = 31; // Gen 16: the fingers open one whole hook wide
  const MOUTH = 22; // Gen 17: closed round the legs; Gen 19: closed to a fist
  // Walk one string from a hook (o.wolf: the dissenter's; o.lean: bend out and fade).
  function castSpiral(bx, by, R, L, strength, tint, o = {}) {
    let [fx, fy] = o.wolf ? [DX, DY] : spiralDir(bx, by);
    let x = bx + fx * R * 1.1, y = by + fy * R * 1.1, step = 0;
    for (let s = R * 1.1; s < L; s += 0.5, step++) {
      const t = s / L;
      [fx, fy] = spiralDir(x, y);
      if (o.wolf) { fx = DX + 0.1 * fx; fy = DY + 0.1 * fy; }
      if (o.lean) { const w = o.lean * smooth(0, 0.7, t); fx = fx * (1 - w) + DX * w; fy = fy * (1 - w) + DY * w; }
      const fn = hypot(fx, fy); fx /= fn; fy /= fn;
      x += fx * 0.5; y += fy * 0.5;
      const fade = o.lean ? 1 - smooth(0.1, 0.8, t) : 1;
      if (step % 2 === 0) { // the shadow band, as before
        const sg = 1.2 + 3.8 * t;
        dab(shadow, x, y, sg, (strength * fade * pow(1 - t, 0.8)) / (sg * 2.5));
      }
      const d = hypot(x - PIN.x, y - PIN.y);
      // (a) the standing ripple, phase ~ ln d
      const disp = min(2.4, 0.7 + 0.003 * d) * sin(60 * Math.log(d));
      // (b) the swell, phase ~ d^2, flat near the red
      let br;
      if (o.wolf) br = 0.5 + 0.5 * sin(s * 0.16 + 2.1 * sin(s * 0.047) + 0.9 * sin(s * 0.013 + 1));
      else { const m = 0.85 * smooth(85, 260, d); br = 1 - m * (0.5 - 0.5 * sin(5e-5 * d * d)); }
      const I = o.str * br * fade * pow(1 - t, 0.7) * smooth(0, 0.04, t);
      dabRGB(x - fy * disp, y + fx * disp, 0.65, I / 3.26, tint, stR, stG, stB);
    }
  }

  // Gen 9: the uncaused penumbra, edged on the line through the twins' seats
  const PA = { x: W + 160, y: Hf.y + ey * (W + 160 - Hf.x) / ex };
  const geo = (x, y) => { const vx = x - PA.x, vy = y - PA.y; return { t: -(vx * ex + vy * ey), c: vx * ey - vy * ex }; };
  const tEnd = geo(Hf.x, Hf.y).t, SIG = 40 * deg, PD = 0.66;
  const pen = (x, y) => {
    const g = geo(x, y), d = g.c;
    if (g.t <= 0 || d <= -0.5) return 0;
    const a = atan2(d, g.t);
    if (a >= SIG) return 0;
    const along = smooth(110, 240, tEnd - g.t); // Gen 10: it dies before the hollow
    return PD * pow(1 - smooth(0, SIG, a), 1.5) * along * clamp01(d + 0.5);
  };

  // ===== Gen 13 — the egg: narrow end at the pin, blunt end at the top =====
  const C0 = { x: 460, y: 540.5 }; // the dark disc's centre
  let ux = PIN.x - C0.x, uy = PIN.y - C0.y;
  const dPin = hypot(ux, uy); ux /= dPin; uy /= dPin;
  const vx = -uy, vy = ux;
  const TOP = 330, EA = (dPin + TOP) / 2, ES = (dPin - TOP) / 2, EB = 270, EK = 0.42, SORI = 0.2;
  const egg = (t) => { // t = 0 at the pin, PI at the top
    let w = EB * sin(t) * (1 - EK * cos(t));
    if (sin(t) < 0) w *= 1 + SORI * sin(t) * sin(t); // Gen 14: the right side bows out like an eave
    const s = ES + EA * cos(t);
    return { x: C0.x + ux * s + vx * w, y: C0.y + uy * s + vy * w };
  };
  // walk each half from the top down to the pin, measuring arc length
  const NE = 3000, half = [[], []]; // half[0]: down the left, half[1]: down the right
  for (const [h, sg] of [[0, -1], [1, 1]]) {
    let L = 0, p = egg(Math.PI);
    for (let k = 0; k <= NE; k++) {
      const q = egg(Math.PI + sg * Math.PI * k / NE);
      L += hypot(q.x - p.x, q.y - p.y); p = q;
      half[h].push({ x: q.x, y: q.y, s: L });
    }
  }
  const atS = (h, s) => { // point and outward normal at arc length s on half h
    const A = half[h];
    let lo = 0, hi = A.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (A[m].s < s) lo = m; else hi = m; }
    const a = A[lo], b = A[hi], f = clamp01((s - a.s) / (b.s - a.s || 1));
    const tx = b.x - a.x, ty = b.y - a.y, tl = hypot(tx, ty) || 1;
    const nx = (h ? 1 : -1) * ty / tl, ny = (h ? -1 : 1) * tx / tl; // outward
    return { x: a.x + tx * f, y: a.y + ty * f, nx, ny };
  };
  const O = LH(dT / 2, SINK + 12); // the hollow's centre
  // each half stops where the hollow's needle ring begins
  const sEnd = half.map((A, h) => { let k = A.length - 1; while (k > 0 && hypot(A[k].x - O.x, A[k].y - O.y) < 74) k--; return A[k].s; });

  // Gen 14: one even module. Seats at s = M, 2M, 3M ... from the top down
  // each half; the seat at the top itself is the mortise.
  const M = sEnd[0] / Math.round(sEnd[0] / 34);
  const ring = [];
  for (let h = 0; h < 2; h++) {
    const n = floor(sEnd[h] / M + 0.25);
    for (let j = 1; j <= n; j++) ring.push({ h, s: j * M, k: n - j }); // k: steps from the arch (0 = nearest)
  }
  const apex = egg(Math.PI);
  const sPinH = [half[0][NE].s, half[1][NE].s], sMax = max(sPinH[0], sPinH[1]);

  // ===== Gen 17 — the passage =====
  // The narrow end dilates into a round opening; the sac sits snug in it.
  // dP: the way out, toward the bund. Local frame: u along dP, v across.
  const PDIR = 40 * deg, dPx = cos(PDIR), dPy = sin(PDIR);
  const Pc = { x: 645, y: 826 }, ROPEN = 98; // the passage; seats inside it give way
  // Gen 18: the sac half again as large (~1/6 of the frame across), eased outward
  const SC = { x: Pc.x + dPx * 16, y: Pc.y + dPy * 16 }, SA = 70, SB = 80; // the sac: half-length, half-width
  const loc = (u, v) => ({ x: SC.x + dPx * u - dPy * v, y: SC.y + dPy * u + dPx * v });
  const toL = (x, y) => { const rx = x - SC.x, ry = y - SC.y; return [rx * dPx + ry * dPy, -rx * dPy + ry * dPx]; };
  // Gen 18's spiral thread, wound clockwise 1.5 turns out of the core, its
  // radius following the egg. Gen 19: it is cut at its outermost reach (RA,
  // the rim), and from there the rope drops straight to the sac.
  const SP = [], NT = 1400;
  for (let k = 0; k <= NT; k++) {
    const f = k / NT, E = egg(-3 * Math.PI * (1 - f)), dx = E.x - lx0, dy = E.y - ly0, dl = hypot(dx, dy);
    const rr = 53 + (0.9 * dl - 53) * pow(f, 1.25);
    SP.push({ x: lx0 + dx / dl * rr, y: ly0 + dy / dl * rr });
  }
  let KC = 1100; while (SP[KC + 1].x >= SP[KC].x) KC++;
  const RA = SP[KC];
  // the sac pulled into a teardrop, its tip on the line to RA
  const [tu0, tv0] = toL(RA.x, RA.y), TL = hypot(tu0, tv0), TU = tu0 / TL, TV = tv0 / TL;
  let qT = 0; // set by sacQ: how near the pulled tip (0..1)
  const sacQ = (x, y) => { // < 1 inside, a touch narrower at the outer end
    const [u, v] = toL(x, y);
    qT = pow(max(0, (u * TU + v * TV) / (hypot(u, v) || 1)), 8);
    return hypot(u / SA, v / (SB * (1 - 0.12 * clamp01(u / SA)))) / (1 + 1.15 * qT);
  };
  let rT = 40; while (sacQ(SC.x + TU * dPx * rT - TV * dPy * rT, SC.y + TU * dPy * rT + TV * dPx * rT) < 1) rT += 0.5;
  const TA = (r, s = 0) => loc(TU * r - TV * s, TV * r + TU * s); // along the tip axis, s across
  const TIP = TA(rT); // where the rope enters
  const SNP = loc(81, 7); // where Gen 18's snout pressed; the strings still part round it
  const HG = loc(132, 1); // the grip, above the fetlocks (Gen 19: lower, pulling down)

  // A faint red edge on the side of a mark facing the pin.
  function redRim(x, y, e, amt, buf = rimL, src = PIN) {
    const cov = (i) => 1 - exp(-3 * body[i]);
    for (let yy = floor(y - e); yy <= y + e; yy++) for (let xx = floor(x - e); xx <= x + e; xx++) {
      const i = yy * W + xx, gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2, gl = hypot(gx, gy);
      if (gl < 0.02) continue;
      const lx = src.x - xx - 0.5, ly = src.y - yy - 0.5, f = -(gx * lx + gy * ly) / (gl * hypot(lx, ly) + 1e-6);
      buf[i] = max(buf[i], amt * min(1, gl * 2.2) * pow(clamp01(0.3 + 0.7 * f), 1.5));
    }
  }

  // --- the ring, drawn on its seats (Gen 14, Gen 13: tinted by steps from the arch)
  const warm = [1.0, 0.955, 0.86], deepRed = [1.0, 0.24, 0.18], RED_STEPS = 9;
  const DOFF = 30;
  let disInfo = null;
  for (const sct of ring) {
    const p = atS(sct.h, sct.s);
    const dis = sct.h === 1 && sct.k === 0; // Gen 15: the dissenter
    // Gen 17: the jam's seats are plain again; the passage takes the nearest
    if (!dis && hypot(p.x - Pc.x, p.y - Pc.y) < ROPEN) { random(); for (let q = 0; q < 8; q++) random(); continue; }
    const x = p.x + (dis ? p.nx * DOFF : 0), y = p.y + (dis ? p.ny * DOFF : 0);
    const far = 0.5 + 0.5 * (1 - smooth(160, 620, hypot(x - Pc.x, y - Pc.y))); // Gen 17: far hooks dim
    const prox = clamp01(1 - (sPinH[sct.h] - sct.s) / sMax); // 0 far at the top .. ~1 at the arch
    const phi = atan2(y - ly0, x - lx0), r = hypot(x - lx0, y - ly0);
    const up = max(0, -cos(phi));
    const R = 6.9 + random() * 0.6 - 1.2 * prox;
    // the stem leans along the spiral string (Gen 15)
    const dPn = hypot(x - PIN.x, y - PIN.y), sd = spiralDir(x, y);
    let stem = dis ? atan2(0.35 * p.ny + 0.65 * DY, 0.35 * p.nx + 0.65 * DX)
      : atan2(0.6 * p.ny + 0.4 * sd[1], 0.6 * p.nx + 0.4 * sd[0]);
    // Gen 18: the hooks by the exit lean toward the snout
    const dSn = hypot(SNP.x - x, SNP.y - y), lw = dis ? 0 : 0.6 * (1 - smooth(120, 260, dSn));
    if (lw > 0) stem += wrapA(atan2(SNP.y - y, SNP.x - x) - stem) * lw;
    // the curl winds inward, harder near the red; the dissenter's outward
    const cr = cos(stem) * (C0.y - y) - sin(stem) * (C0.x - x);
    const hook = (cr >= 0 ? 1 : -1) * (dis ? -1 : 1) * (3 + 117 * pow(prox, 1.6)) * deg;
    const cut = sct.s < 1.5 * M; // Gen 19: the two beside the notch, cut short
    const tl = (18 + 6 * prox) * (cut ? 0.5 : 1);
    const jit = []; for (let q = 0; q < 8; q++) jit.push(random());
    const L = min(290, 34 + 0.36 * dPn);
    // the red fade, in counted steps: deep at the arch, none at the top
    const f = max(0, 1 - sct.k / RED_STEPS);
    const tint = warm.map((w, q) => w + (deepRed[q] - w) * 0.85 * f);
    buildMark(x, y, R, stem, tl, hook, jit);
    if (f > 0 && !dis) redRim(x, y, R * 2 + tl + 4, 0.42 * f);
    dab(bloom, x - cos(phi) * R * 0.7, y - sin(phi) * R * 0.7, 11, far * 0.71 * (0.09 + 0.05 * up) * (1 - 0.6 * f));
    if (dis) {
      // Gen 16: lit from the open black; her back is scorched
      const e = ceil(R * 2 + tl + 6), cv = [];
      for (let yy = floor(y - e); yy <= y + e; yy++) for (let xx = floor(x - e); xx <= x + e; xx++) cv.push(1 - exp(-3 * body[yy * W + xx]));
      shadeMark(x, y, R, { lx: x + p.nx * 140, ly: y + p.ny * 140, reach: 34, ref: 140, base: 0.12, bodyK: 0.6, rimK: 0.95,
        tailK: 0.3, gain: 0.9, max: 0.8, tint: [1.0, 0.93, 0.88] });
      let tx = PIN.x - x, ty = PIN.y - y; const tn = hypot(tx, ty); tx /= tn; ty /= tn;
      let n = 0;
      for (let yy = floor(y - e); yy <= y + e; yy++) for (let xx = floor(x - e); xx <= x + e; xx++) {
        const c = cv[n++]; if (c < 0.02) continue;
        const i = yy * W + xx, sp = ((xx + 0.5 - x) * tx + (yy + 0.5 - y) * ty) / R;
        const k = smooth(-0.35, 0.35, sp) * min(1, c * 1.3), em = c * exp(-(((sp + 0.0) / 0.16) ** 2)), gr = 0.7 + 0.6 * hash(xx, yy + 555);
        sR[i] = sR[i] * (1 - k) + k * c * 62 * gr + 150 * em; sG[i] = sG[i] * (1 - k) + k * c * 26 * gr + 48 * em; sB[i] = sB[i] * (1 - k) + k * c * 10 * gr + 14 * em;
      }
      disInfo = { x, y, R };
    } else shadeMark(x, y, R, { reach: 34, ref: 0.95 * r, base: 0.05, bodyK: 0.55, rimK: 0.78, tailK: 0.22,
      gain: far * 0.71 * (0.95 - 0.25 * prox) * (1 + 0.15 * f), max: 0.65, tint });
    // Gen 15: the string, warm far off, red near the arch
    const sTint = warm.map((w, q) => w + (deepRed[q] - w) * min(1, 1.2 * f));
    if (cut) { // no string now: a loose end dangles from the stub, frayed
      let a = stem, X = x + cos(stem) * (R * 0.6 + tl), Y = y + sin(stem) * (R * 0.6 + tl);
      for (let s = 0; s < 28; s += 0.5) { a += wrapA(Math.PI / 2 - a) * 0.05; X += cos(a) * 0.5; Y += sin(a) * 0.5; dabRGB(X, Y, 0.6, 0.05 * (1 - s / 34), sTint, stR, stG, stB); }
      for (const o of [-0.6, 0.5]) for (let s = 0; s < 4; s += 0.5) dabRGB(X + cos(a + o) * s, Y + sin(a + o) * s, 0.5, 0.025, sTint, stR, stG, stB);
    } else if (dis) castSpiral(x, y, R, 300, 0.9, deepRed, { wolf: true, str: 0.3 });
    else if (sct.h === 1 && sct.k <= 3) castSpiral(x, y, R, L, 0.9, sTint, { lean: [0, 0.62, 0.44, 0.26][sct.k], str: 0.09 * far });
    else castSpiral(x, y, R, L, 0.9, sTint, { str: 0.085 * far });
  }

  // ===== Gen 16 — the caramel crowd; Gen 17 — its long exposure =====
  // ===== Gen 18 — the streak drawn out into one thread =====
  // Thin and grey in the core, it thickens and heats as it winds out.
  // Gen 19: from the rim it drops dead straight into the sac's tip: the
  // most strained line in the frame, thicker, hotter, with a hot core.
  for (let q = 0; q < 72; q++) rng2(); // their jitter, still drawn
  const bubD = F32(), bubL = F32(); // the seed bubbles: hollow, and their bright skins
  {
    const P = SP.slice(0, KC + 1), EN = TA(rT - 7); // just inside the entry
    let Ls = 0, LO = 190; // LO: the spiral keeps its old heat scale
    for (let k = 1; k <= NT; k++) { const d = hypot(SP[k].x - SP[k - 1].x, SP[k].y - SP[k - 1].y); LO += d; if (k <= KC) Ls += d; }
    P.push(EN);
    const Ltot = Ls + hypot(EN.x - RA.x, EN.y - RA.y);
    const ASH = [0.42, 0.42, 0.45], ORA = [1.0, 0.46, 0.1], HOT = [1.0, 0.7, 0.36], CORE2 = [1.0, 0.86, 0.62];
    const pts = [];
    for (let k = 1, s = 0; k < P.length; k++) {
      const a = P[k - 1], b = P[k], l = hypot(b.x - a.x, b.y - a.y);
      for (let f = 0; f < l; f += 0.5, s += 0.5) {
        const t = s / LO, x = a.x + (b.x - a.x) * f / l, y = a.y + (b.y - a.y) * f / l;
        const h = pow(min(1, t), 1.6), ld = smooth(Ls - 30, Ls + 6, s); // ld: under load
        const tint = ASH.map((c, q) => (c + (ORA[q] - c) * smooth(0.15, 0.85, h)) * (1 - ld) + HOT[q] * ld);
        const sg = (0.55 + 2.4 * h) * (1 - ld) + 3.3 * ld, I = (0.16 + 0.55 * h + 0.35 * ld) * smooth(0, 0.015, t);
        dabRGB(x, y, sg, I / (5 * sg), tint, xR, xG, xB);
        if (ld > 0) dabRGB(x, y, 0.9, 0.11 * ld, CORE2, xR, xG, xB); // the strained core
        if ((s * 2) % 8 === 0 && h > 0.25) dabRGB(x, y, 9, 0.0016 * h * (1 + ld), tint, xR, xG, xB); // its glow
        if ((s * 2) % 4 === 0) pts.push({ x, y, t: min(1, t), ld, sg, dx: (b.x - a.x) / l, dy: (b.y - a.y) / l });
      }
    }
    // seed bubbles, stretched along the thread, longer where it runs fastest
    let r4 = 0x5eed18; const rng4 = () => { r4 = (r4 * 48271) % 2147483647; return r4 / 2147483647; };
    for (let n = 0; n < 46; n++) {
      const p = pts[floor((0.12 + 0.86 * pow(rng4(), 0.7)) * (pts.length - 1))];
      const bw = max(0.6, p.sg * (0.45 + 0.3 * rng4())) * (1 - 0.35 * p.ld), bl = bw * (1.3 + 5 * p.t * p.t + 7 * p.ld), off = (rng4() - 0.5) * p.sg * 0.8;
      const bx = p.x - p.dy * off, by = p.y + p.dx * off, e = ceil(bl + 2);
      for (let yy = floor(by - e); yy <= by + e; yy++) for (let xx = floor(bx - e); xx <= bx + e; xx++) {
        const X = xx + 0.5 - bx, Y = yy + 0.5 - by, al = X * p.dx + Y * p.dy, ac = -X * p.dy + Y * p.dx;
        const q = hypot(al / bl, ac / bw), i = yy * W + xx;
        bubD[i] = max(bubD[i], 0.75 * (1 - smooth(0.55, 1, q)));
        bubL[i] = max(bubL[i], exp(-(((q - 0.9) / 0.16) ** 2)) * (0.5 + 0.5 * clamp01(-ac / bw - al / bl * 0.3)) * (0.3 + 0.7 * p.t));
      }
    }
  }
  // ===== Generation 10 — the ghost border =====
  const A0 = 56, B0 = 50; // the hollow
  const hol = (x, y) => { const vx = x - O.x, vy = y - O.y; return hypot((vx * ex + vy * ey) / A0, (vy * ex - vx * ey) / B0); };
  const FLOOR = [6, 5, 4];
  // Gen 14: the twins, two mirror profiles: one ends in a peg, one in a fork.
  const TW = { r0: 36, r1: 20, th0: 116 * deg, th1: 248 * deg };
  // Gen 17: the same two profiles become the hand round the grip HG.
  const HS = 1.35, ROT = PDIR + Math.PI, cR = cos(ROT + Math.PI / 2), sR0 = sin(ROT + Math.PI / 2);
  const twAt = (side, th, r) => {
    let a = cos(th) * r * HS, b = sin(th) * r * HS; if (side > 0) a = -a;
    return { x: HG.x + a * cR - b * sR0, y: HG.y + a * sR0 + b * cR };
  };
  // walk a finger's spiral (calling put on each step); return its last two points
  function twinWalk(side, th1, put) {
    const n = 260;
    let last = null, prev = null;
    for (let i = 0; i <= n; i++) {
      const f = i / n, th = TW.th0 + (th1 - TW.th0) * f, r = TW.r0 + (TW.r1 - TW.r0) * pow(f, 0.8);
      const q = twAt(side, th, r);
      if (put) put(q, f);
      prev = last; last = q;
    }
    return [prev, last];
  }
  const twinTip = (side, th1, male) => { // the very end: the peg's point, or the fork's
    const [p, q] = twinWalk(side, th1), tn = hypot(q.x - p.x, q.y - p.y), e = male ? 4.5 : 3;
    return { x: q.x + (q.x - p.x) / tn * e, y: q.y + (q.y - p.y) / tn * e };
  };
  // Gen 15-17: the fork swings until the mouth between the tips is MOUTH wide
  let lo = TW.th0 + 40 * deg, hi = TW.th1;
  for (let it = 0; it < 40; it++) {
    const mid = (lo + hi) / 2, pt = twinTip(-1, mid, true), ft = twinTip(1, mid, false);
    if (hypot(ft.x - pt.x, ft.y - pt.y) > MOUTH) lo = mid; else hi = mid;
  }
  const th1M = (lo + hi) / 2, th1F = th1M, pegTip = twinTip(-1, th1M, true), forkTip = twinTip(1, th1F, false);
  const MTH = { x: (pegTip.x + forkTip.x) / 2, y: (pegTip.y + forkTip.y) / 2 };
  const thG = atan2(MTH.y - HG.y, MTH.x - HG.x); // the mouth's bearing from the grip
  const GAP = loc(34, -76); // where the released hooks' paths now leave the sac
  const FL = { x: HG.x - dPx * 3, y: HG.y - dPy * 3 }; // the flash, between the fingers
  function buildTwin(side, male) { // side -1: left (male), +1: right (female)
    const h0 = twAt(side, TW.th0, TW.r0 + 2);
    dab(body, h0.x, h0.y, 7 * 0.55, 2.2); // the head, like every hook's
    for (let i = 0; i < 4; i++) dab(body, h0.x + (hash(i, 3) - 0.5) * 4, h0.y + (hash(i, 9) - 0.5) * 4, 7 * 0.35, 0.8);
    const [prev, last] = twinWalk(side, male ? th1M : th1F, (q, f) => {
      const sg = 3 - 0.8 * f + 1.1 * exp(-((((f % 0.3) - 0.15) / 0.05) ** 2)); // Gen 19: thick, knuckled
      dab(body, q.x, q.y, sg, 0.34);
      dab(tailB, q.x, q.y, sg, 0.34);
    });
    // the tip's direction of travel
    let tx = last.x - prev.x, ty = last.y - prev.y; const tn = hypot(tx, ty); tx /= tn; ty /= tn;
    const nx = -ty, ny = tx;
    dab(body, last.x, last.y, 1.5, 0.9); // a shouldered end
    if (male) for (let s = 0; s <= 4.5; s += 0.25) dab(body, last.x + tx * s, last.y + ty * s, 0.8, 0.42); // the peg
    else for (const o of [-2.7, 2.7]) for (let s = 0; s <= 3; s += 0.25) dab(body, last.x + nx * o + tx * s, last.y + ny * o + ty * s, 0.65, 0.4); // the fork
  }
  const twinRed = [1.0, 0.36, 0.27];
  // the fingers lie in front of the legs, so they are shaded into their own
  // layer (fR..fC, and their own rims), composited after the legs
  const keepS = [sR, sG, sB, sCov];
  sR = F32(); sG = F32(); sB = F32(); sCov = F32();
  const fRim = F32();
  for (const [side, male] of [[-1, true], [1, false]]) {
    buildTwin(side, male);
    redRim(FL.x, FL.y, 62, 0.95, fRim, FL);
    shadeMark(HG.x, HG.y, 7, { lx: FL.x, ly: FL.y, reach: 64, ref: 30, base: 0.2, bodyK: 0.2, rimK: 1.0,
      tailK: 0.3, gain: 0.85, max: 0.8, tint: twinRed });
  }
  const [fR, fG, fB, fC] = [sR, sG, sB, sCov];
  [sR, sG, sB, sCov] = keepS;
  // ===== Gen 16 — the released, the bund =====
  // the new bund: a low curved ridge of earth under the old ring, a terrace step
  const BP = [{ x: 718, y: 952 }, { x: 852, y: 1006 }, { x: 1022, y: 944 }];
  const bq = (u) => ({ x: (1 - u) ** 2 * BP[0].x + 2 * u * (1 - u) * BP[1].x + u * u * BP[2].x,
    y: (1 - u) ** 2 * BP[0].y + 2 * u * (1 - u) * BP[1].y + u * u * BP[2].y });
  const bund = [];
  for (let k = 0, L = 0, pv = bq(0); k <= 200; k++) { const q = bq(k / 200); L += hypot(q.x - pv.x, q.y - pv.y); pv = q; bund.push({ x: q.x, y: q.y, s: L }); }
  const bLen = bund[200].s;
  const onBund = (s) => { // crest point and tangent at arc length s
    let k = 1; while (k < 200 && bund[k].s < s) k++;
    const a = bund[k - 1], b = bund[k], f = clamp01((s - a.s) / (b.s - a.s)), tl = hypot(b.x - a.x, b.y - a.y);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, tx: (b.x - a.x) / tl, ty: (b.y - a.y) / tl };
  };
  {
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (const q of bund) { x0 = min(x0, q.x - 26); x1 = max(x1, q.x + 26); y0 = min(y0, q.y - 26); y1 = max(y1, q.y + 30); }
    for (let yy = max(0, floor(y0)); yy <= min(H - 1, y1); yy++) for (let xx = max(0, floor(x0)); xx <= min(W - 1, x1); xx++) {
      let best = 1e9, bk = 0;
      for (let k = 0; k <= 200; k += 2) { const dd = (xx + 0.5 - bund[k].x) ** 2 + (yy + 0.5 - bund[k].y) ** 2; if (dd < best) { best = dd; bk = k; } }
      const a = bund[max(0, bk - 2)], b = bund[min(200, bk + 2)], tl = hypot(b.x - a.x, b.y - a.y);
      const dn = ((xx + 0.5 - bund[bk].x) * -(b.y - a.y) + (yy + 0.5 - bund[bk].y) * (b.x - a.x)) / tl; // + below the crest
      const end = smooth(0, 34, bund[bk].s) * smooth(0, 40, bLen - bund[bk].s);
      const hw = 11 * (0.55 + 0.45 * end); // half-width of the ridge
      const al = clamp01(1 - (dn < 0 ? -dn / (hw * 0.75) : dn / hw)) ** 0.7 * end;
      if (al < 0.01) continue;
      const i = yy * W + xx, g = 0.75 + 0.25 * hash(xx, yy + 313) + 0.12 * (hash(xx >> 1, (yy >> 1) + 71) - 0.5);
      // lit on the upper face, which looks toward the light; darker down the front
      const lit = dn < 0 ? 0.75 + 0.5 * smooth(-hw * 0.75, -1, dn) : 1.2 - 0.75 * smooth(0, hw, dn);
      bundA[i] = al; bundV[i] = lit * g;
    }
  }
  // five released hooks ride the red thread, peel off in a fan, settle on the bund
  const D0 = disInfo || { x: 708, y: 800 };
  const thr = (s) => ({ x: D0.x + DX * s, y: D0.y + DY * s });
  const peel = [44, 82, 124, 170, 220], land = [42, 98, 158, 222, 292];
  const AMBER = [1.0, 0.66, 0.25], GLASS = [0.86, 0.93, 1.0];
  const specs = [];
  peel.forEach((ps, i) => {
    const u = i / 4, tint = AMBER.map((a, q) => a + (GLASS[q] - a) * u);
    // the flight path: gap -> onto the thread -> along it -> peel off and down
    const L = onBund(land[i]), P = thr(ps), A0p = thr(10);
    const path = [];
    for (let f = 0; f <= 1; f += 0.02) path.push({ x: GAP.x + (A0p.x - GAP.x) * f + 10 * sin(f * Math.PI) * DY, y: GAP.y + (A0p.y - GAP.y) * f - 10 * sin(f * Math.PI) * DX });
    for (let s = 10; s <= ps; s += 2) path.push(thr(s));
    const C = { x: P.x + DX * 34, y: P.y + DY * 34 };
    const E = { x: L.x, y: L.y - 6 };
    for (let f = 0.02; f <= 1; f += 0.02) path.push({ x: (1 - f) ** 2 * P.x + 2 * f * (1 - f) * C.x + f * f * E.x, y: (1 - f) ** 2 * P.y + 2 * f * (1 - f) * C.y + f * f * E.y });
    // a dotted trace, fading in once it leaves the jam, warm to cool
    for (let k = 0, acc = 0; k < path.length - 1; k++) {
      const a = path[k], b = path[k + 1], l = hypot(b.x - a.x, b.y - a.y);
      for (let t = 0; t < l; t += 0.5) {
        acc += 0.5; if (acc % 6 > 2.5) continue;
        const w = k / path.length, x = a.x + (b.x - a.x) * t / l, y = a.y + (b.y - a.y) * t / l;
        dabTo(x, y, 0.6, (j, ww) => { trail[j] += 0.045 * ww * smooth(0.02, 0.12, w); trailW[j] = max(trailW[j], w); });
      }
    }
    // the hook itself: pulled thin and long. The nearest stands rooted; the
    // other four lie loose along the crest.
    const rooted = i === 0, R = 3.5;
    const x = L.x + (rooted ? 0 : L.ty * 2), y = L.y - (rooted ? 4.5 : 3.5);
    const ang = rooted ? -100 * deg : atan2(L.ty, L.tx) + (i % 2 ? Math.PI + 0.25 : -0.22);
    const jit = []; for (let q = 0; q < 8; q++) jit.push(rng2());
    buildMark(x, y, R, ang, rooted ? 22 : 27 + 2 * i, (rooted ? 50 : 34 + 6 * i) * deg * (i % 2 ? -1 : 1), jit);
    // Gen 17: no heat of their own now; only the sac's spill reaches them
    shadeMark(x, y, R, { lx: SC.x, ly: SC.y, reach: 32, ref: 130, base: 0.03 + 0.1 * (1 - u), bodyK: 0.35 + 0.25 * (1 - u),
      rimK: 1.1 + 0.3 * u, tailK: 0.42, gain: 0.42, max: 0.4, tint });
    specs.push({ x: x - 1.2, y: y - 1.6, u });
    if (rooted) {
      // a short dark root, curling down into the ridge
      for (let t = 0, a = 95 * deg, rx = x + 0.5, ry = y + 2; t < 22; t += 0.5) {
        a += (t < 12 ? 0.012 : 0.07); rx += cos(a) * 0.5; ry += sin(a) * 0.5;
        dab(rootDk, rx, ry, 0.75 - 0.015 * t, 0.42);
      }
      // and one tiny pale shoot, up from the head, with a leaf
      for (let t = 0, a = -75 * deg, sx = x + 1.5, sy = y - 2; t < 12; t += 0.5) {
        a -= 0.02; sx += cos(a) * 0.5; sy += sin(a) * 0.5;
        dab(shootB, sx, sy, 0.6, 0.55);
        if (t > 8) dab(shootB, sx + 1.2 + (t - 8) * 0.8, sy + 0.6 - (t - 8) * 0.2, 0.7, 0.4);
      }
    }
  });

  // the needle ring: of four, only the innermost remains, faint and round
  const ndl = F32(), NRAD = (A0 + B0) / 2;
  // (Gen 15/17: broken where the light got out, and under the sac)
  // of it that lies under the sac and its lip
  for (let th = 0; th < TAU; ) {
    const nx = cos(th), ny = sin(th);
    const al = (28 + 16 * random()) * deg, L = 4.5 + 3.5 * random(), j = (random() - 0.5) * 2.4;
    const dx = -nx * cos(al) - ny * sin(al), dy = -ny * cos(al) + nx * sin(al); // inward, slanted
    const x0 = O.x + nx * (NRAD + j) - dx * L / 2, y0 = O.y + ny * (NRAD + j) - dy * L / 2;
    if (sacQ(x0, y0) > 1.25) seg(ndl, x0, y0, x0 + dx * L, y0 + dy * L, 0.45, 0.1);
    th += (4.2 + 2.6 * random()) / NRAD;
  }
  // Gen 19: the rotting line is pulled taut into a guy wire, tied to the sac,
  // weaker than the rope, trembling: a fine doubled ghost wavers beside it.
  // (its crumbs' draws are still taken, to keep the perched hooks' jitter)
  const wire = F32(), LDIM = 0.5, tIn = (W - Hf.x) / ex, tGone = 150;
  for (let t = tIn + 2; t > tGone; ) {
    const u = clamp01((tIn - t) / (tIn - tGone)), len = (70 * pow(1 - u, 1.6) + 2.5) * (0.5 + random());
    for (let f = floor(u * 6 * random()); f > 0; f--) { random(); random(); random(); }
    t -= len + (2 + 26 * pow(u, 1.3)) * (0.4 + 1.2 * random());
  }
  let tT = tIn; while (tT > 0 && sacQ(LP(tT, 0).x, LP(tT, 0).y) > 1) tT -= 0.5;
  const WA = LP(tIn + 2, 0), WT = LP(tT, 0);
  seg(wire, WA.x, WA.y, WT.x, WT.y, 0.5, 0.3);
  for (let t = tT; t < tIn + 2; t += 0.5) {
    const nd = sin(Math.PI * (t - tT) / (tIn - tT)), p = LP(t, nd * (1.5 + 0.9 * sin(t * 0.31) + 0.5 * sin(t * 2.3)));
    dab(wire, p.x, p.y, 0.5, 0.034 * (0.4 + 0.6 * nd));
  }
  dab(wire, WT.x, WT.y, 1.6, 0.25); // the knot
  // hooks perch on its course, ruler-straight, from both sides
  const rootB = F32(), pale = [0.96, 0.95, 0.92];
  const toXY = (u, v) => ({ x: ex * u - ey * v, y: ey * u + ex * v });
  for (let j = 0; j < 10; j++) {
    const t = tAm - 110 + 44 * j, side = j % 2 ? 1 : -1, p = LP(t, 0), R = 4.6;
    const jit = []; for (let q = 0; q < 8; q++) jit.push(random());
    const ta = atan2(ex * side, -ey * side) + side * 0.35 * (random() + 0.5); // leaning toward the hollow
    // stilt roots: arch out and down, landing either side of the hollow
    if (t < 130) for (const sd of [-1, 1]) {
      const th = sd < 0 ? Math.PI + 0.5 - 0.25 * j : 0.25 * j - 0.55;
      const Lp = toXY(A0 * 2.3 * cos(th), B0 * 2.3 * sin(th));
      const L = { x: O.x + Lp.x, y: O.y + Lp.y }, mx = (p.x + L.x) / 2, my = (p.y + L.y) / 2;
      const ox = mx - O.x, oy = my - O.y, od = hypot(ox, oy), bow = 0.22 * hypot(L.x - p.x, L.y - p.y);
      const C = { x: mx + ox / od * bow + ey * 1.6 * bow, y: my + oy / od * bow - ex * 1.6 * bow }, Q = (f, k) => (1 - f) * ((1 - f) * p[k] + 2 * f * C[k]) + f * f * L[k];
      for (let q = 1, a = p; q <= 60; q++) {
        const b = { x: Q(q / 60, 'x'), y: Q(q / 60, 'y') }, cc = -ey * (b.x - Hf.x) + ex * (b.y - Hf.y);
        seg(rootB, a.x, a.y, b.x, b.y, 0.8, LDIM * (0.07 + 0.28 * (1 - smooth(12, 34, cc)))); a = b;
      }
      for (const r of [-0.5, 0.45]) { const a = atan2(L.y - C.y, L.x - C.x) + r; seg(rootB, L.x, L.y, L.x + cos(a) * 7, L.y + sin(a) * 7, 0.8, 0.06 * LDIM); }
    }
    buildMark(p.x, p.y, R, ta, 13 + 3 * random(), side * 55 * deg, jit);
    const dl = hypot(p.x - lx0, p.y - ly0);
    shadeMark(p.x, p.y, R, { reach: 26, ref: 0.95 * dl, base: 0.1, bodyK: 0.55, rimK: 0.8, tailK: 0.25,
      gain: 0.74 * LDIM, max: 0.6 * LDIM, tint: pale });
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

  // --- the ground: the ring's corona round the dark disc (unchanged since Gen 7)
  function ground(r) {
    const a = clamp01((r - 150) / 112);
    return 30 * a * a * (3 - 2 * a) * exp(-max(0, r - 262) / 190);
  }

  // --- composite
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    // the corona does not reach the disc's open right side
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
      const gnd = ground(rDisc(x + 0.5, y + 0.5)) * (1 - 0.97 * gap) * (0.8 + 0.2 * tooth);
      const bl = min(1, bloom[i]) * 255;
      let R0 = gnd * warm[0] * (1 - sh) + bl * warm[0];
      let G0 = gnd * warm[1] * (1 - sh) + bl * warm[1];
      let B0 = gnd * warm[2] * (1 - sh) + bl * warm[2];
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
      // Gen 16: the bund, dim ochre earth, and the dark root in it
      const ba = bundA[i];
      if (ba > 0) {
        const v = bundV[i] * (1 - 0.5 * sh) * 0.42, dk = 1 - min(0.9, rootDk[i]); // Gen 17: spill only
        R0 = R0 * (1 - ba) + 104 * v * dk * ba; G0 = G0 * (1 - ba) + 74 * v * dk * ba; B0 = B0 * (1 - ba) + 44 * v * dk * ba;
      }
      // Gen 15: the spiral strings, light threads in their shadow bands
      R0 += stR[i] * 255; G0 += stG[i] * 255; B0 += stB[i] * 255;
      // Gen 18: the thread, hollowed by its seed bubbles, each with a bright skin
      const bd = 1 - bubD[i], bs = bubL[i] * min(1, 0.15 + 2 * xR[i]) * 255;
      R0 += min(0.95, xR[i]) * 255 * bd + bs; G0 += min(0.85, xG[i]) * 255 * bd + bs * 0.9; B0 += min(0.7, xB[i]) * 255 * bd + bs * 0.75;
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      const pn = 1 - pen(x + 0.5, y + 0.5); // Gen 9: the uncaused shade
      R0 *= pn; G0 *= pn; B0 *= pn;
      // above the shade: the needle ring, the wire, roots, red rims
      const nd = min(1, ndl[i]) * 255, rt = min(1, rootB[i]) * 255, wr = min(1, wire[i]) * 255;
      R0 += nd * 0.86; G0 += nd * 0.8; B0 += nd * 0.7;
      R0 += wr * 0.8; G0 += wr * 0.8; B0 += wr * 0.84; // Gen 19: the guy wire
      R0 += rt * 0.88; G0 += rt * 0.86; B0 += rt * 0.8;
      const rm = rimL[i] * 255; R0 += rm; G0 += rm * 0.1; B0 += rm * 0.07;
      // Gen 16: the sugar's heat, the flight traces, the shoot
      const tr = min(1, trail[i]) * 255, tw = trailW[i]; R0 += tr * (1 - 0.1 * tw); G0 += tr * (0.66 + 0.27 * tw); B0 += tr * (0.25 + 0.75 * tw);
      const so = min(1, shootB[i]) * 255; R0 += so * 0.84; G0 += so * 0.95; B0 += so * 0.78;
      // Gen 14: the mortise — a square cut one module wide at the top, unlit
      const ma = (x + 0.5 - apex.x) * vx + (y + 0.5 - apex.y) * vy, mb = (x + 0.5 - apex.x) * ux + (y + 0.5 - apex.y) * uy;
      const mk = clamp01(M / 2 + 0.5 - abs(ma)) * clamp01(M / 2 + 0.5 - abs(mb));
      if (mk > 0) { const d = 1 - 0.62 * mk; R0 *= d; G0 *= d; B0 *= d; }
      px[j] = min(240, R0); px[j + 1] = min(240, G0); px[j + 2] = min(240, B0);
      px[j + 3] = 255;
    }
  }
  // ===== Gen 17 — the delivery =====
  // (Gen 12's red point, Gen 15's glow and Gen 16's clump are spent: the light
  // went into the hand, the clump swelled into the sac.)
  // Gen 18: the legs are drawn glass cane, a third of the sac thick at the
  // root. Capsule chains in the local frame (u out, v across): [u, v, radius].
  // Gen 19: both pulled fully straight and longer, down into the fist.
  // Each ends at the fetlock, where a soft hoof cap begins.
  const LEGS = [
    [[50, 38, 26.5], [100, 32, 19], [146, 27, 15.5], [152, 27, 16]],
    [[50, -40, 26.5], [100, -31, 19], [146, -24, 15.5], [152, -24, 16]]];
  const LLEN = LEGS.map((L) => { const c = [0]; for (let k = 1; k < L.length; k++) c.push(c[k - 1] + hypot(L[k][0] - L[k - 1][0], L[k][1] - L[k - 1][1])); return c; });
  const HOOF = LEGS.map((L) => { const a = L[L.length - 2], b = L[L.length - 1], d = hypot(b[0] - a[0], b[1] - a[1]);
    return [b[0], b[1], (b[0] - a[0]) / d, (b[1] - a[1]) / d, b[2]]; }); // [u, v, du, dv, r]
  const legCov = F32();
  {
    // the sac's halo first: the warm light spilling round it, and the dark lip of the passage
    const bx0 = floor(SC.x - 200), bx1 = ceil(SC.x + 200), by0 = floor(SC.y - 200), by1 = min(H - 1, ceil(SC.y + 200));
    for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) {
      const q = sacQ(xx + 0.5, yy + 0.5), j = (yy * W + xx) * 4;
      if (q < 1) continue;
      const lip = exp(-(((q - 1.07) / 0.05) ** 2)) * 0.7 * (1 - 0.9 * qT), sp = 0.2 * exp(-(q - 1) * 4.5) * (1 - lip) * (1 - smooth(130, 195, max(abs(xx - SC.x), abs(yy - SC.y))));
      px[j] = px[j] * (1 - lip) + 255 * sp * 0.75; px[j + 1] = px[j + 1] * (1 - lip) + 255 * sp * 0.26; px[j + 2] = px[j + 2] * (1 - lip) + 255 * sp * 0.08;
    }
    // the legs: glass cane, amber at the root cooling to black; gloss, a twisted
    // white thread inside (latticino), back-lit by the sac, raked by the flash
    for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) {
      const X = xx + 0.5, Y = yy + 0.5, [u, v] = toL(X, Y), j = (yy * W + xx) * 4;
      if (u < 18 || u > 175 || abs(v) > 90) continue;
      LEGS.forEach((L, li) => {
        let bd = 1e9, br = 0, bnu = 0, bnv = 0, bs = 0, ba = 0;
        for (let k = 1; k < L.length; k++) {
          const a = L[k - 1], b = L[k], su = b[0] - a[0], sv = b[1] - a[1], ll = su * su + sv * sv, sl = sqrt(ll);
          const t = clamp01(((u - a[0]) * su + (v - a[1]) * sv) / ll), cu = a[0] + su * t, cv = a[1] + sv * t;
          const r = a[2] + (b[2] - a[2]) * t, dd = hypot(u - cu, v - cv);
          if (dd - r < bd) { bd = dd - r; br = r; bnu = (u - cu) / (dd || 1); bnv = (v - cv) / (dd || 1); bs = LLEN[li][k - 1] + t * sl; ba = (su * (v - cv) - sv * (u - cu)) / sl / r; }
        }
        const c = clamp01(0.5 - bd);
        if (c <= 0) return;
        const e = clamp01((bd + br) / br), z = sqrt(max(0, 1 - e * e)); // across the cylinder
        const nx = bnu * dPx - bnv * dPy, ny = bnu * dPy + bnv * dPx; // its normal, back in the page
        const s = bs / LLEN[li][L.length - 1], ht = 1 - smooth(0.24, 0.62, s); // heat along the cane
        let fx = FL.x - X, fy = FL.y - Y; const fd = hypot(fx, fy) + 1e-6; fx /= fd; fy /= fd;
        const fl = 0.6 * pow(clamp01(nx * fx + ny * fy), 1.5) * smooth(0.45, 0.85, e) * exp(-fd / 18);
        let sx = SC.x - X, sy = SC.y - Y; const sdd = hypot(sx, sy) + 1e-6; sx /= sdd; sy /= sdd;
        const bl = pow(clamp01(nx * sx + ny * sy), 2) * smooth(0.6, 0.95, e) * exp(-max(0, sdd - 60) / 40);
        const em = ht * (0.5 + 0.5 * z); // thicker glass glows more
        const spec = exp(-(((ba + 0.52) / 0.12) ** 2)) * (0.3 + 0.35 * (1 - ht));
        const ph = bs * 0.2 + li * 2.1, fil = exp(-(((ba - 0.72 * sin(ph)) / 0.08) ** 2)) * (0.35 + 0.65 * clamp01(cos(ph))) * z;
        const filV = fil * (34 + 170 * ht);
        const R0 = 15 + em * (150 + 105 * ht) + filV + 175 * spec + 130 * bl + 230 * fl;
        const G0 = 11 + em * (40 + 128 * ht * ht) + filV * 0.86 + 170 * spec + 46 * bl + 72 * fl;
        const B0 = 10 + em * (10 + 52 * ht * ht * ht) + filV * 0.62 + 160 * spec + 12 * bl + 34 * fl;
        px[j] = px[j] * (1 - c) + min(236, R0) * c; px[j + 1] = px[j + 1] * (1 - c) + min(214, G0) * c; px[j + 2] = px[j + 2] * (1 - c) + min(196, B0) * c;
        legCov[yy * W + xx] = max(legCov[yy * W + xx], c);
      });
    }
    // the sac: translucent, lit from a hot core; the legs inside are shadows in it
    const CORE = loc(-12, 3), rng3 = ((st) => () => { st = (st * 48271) % 2147483647; return st / 2147483647; })(17017);
    const vein = F32();
    for (let k = 0; k < 7; k++) { // a few vessels, from the membrane's edge inward
      let a = rng3() * TAU, p = loc(cos(a) * SA * 0.97, sin(a) * SB * 0.92), h = a + Math.PI + (rng3() - 0.5) * 1.2;
      for (let t = 0; t < 45 + 35 * rng3(); t += 0.5) {
        h += (rng3() - 0.5) * 0.25; p = { x: p.x + cos(h) * 0.5, y: p.y + sin(h) * 0.5 };
        dab(vein, p.x, p.y, 0.8 + 0.6 * (1 - t / 80), 0.06);
      }
    }
    // the calf within, stretched (Gen 19): a long body from the leg roots up
    // the tip axis, the neck thinning along the rope, the head in the tip
    const sil = [[TA(0.66 * rT, -4), 19, 0.55]], S0 = loc(38, -1), S1 = TA(0.76 * rT, 2);
    for (let k = 0; k <= 8; k++) sil.push([{ x: S0.x + (S1.x - S0.x) * k / 8, y: S0.y + (S1.y - S0.y) * k / 8 }, 30 - 15 * k / 8, 0.26]);
    for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) {
      const X = xx + 0.5, Y = yy + 0.5, q = sacQ(X, Y), i = yy * W + xx, j = i * 4;
      if (q >= 1.02) continue;
      const a = clamp01((1.0 - q) / 0.02) * (0.8 + 0.2 * smooth(0.6, 1, q));
      const dc = hypot(X - CORE.x, Y - CORE.y) / (0.9 * SB), g = exp(-dc * dc * 1.6);
      const [u, v] = toL(X, Y), al = u * TU + v * TV, ac = v * TU - u * TV, tz = smooth(0.3, 0.85, al / rT);
      let sh = 1 - min(0.8, vein[i]) * 0.5 - 0.35 * legCov[i];
      for (const [p, r, k] of sil) sh -= k * exp(-((X - p.x) ** 2 + (Y - p.y) ** 2) / (r * r));
      // strain creases, fanning from the pulled tip
      sh *= 1 - 0.3 * tz * pow(0.5 + 0.5 * cos(26 * ac / (rT - al + 10)), 6);
      sh = max(0.15, sh) * (0.92 + 0.08 * hash(xx >> 1, (yy >> 1) + 1717));
      const edge = smooth(0.55, 1, q) * (1 - 0.8 * tz); // thick membrane at the rim; thin where pulled
      let R0 = (62 + 172 * g) * sh * (1 - 0.35 * edge), G0 = (16 + 150 * g * g) * sh * (1 - 0.45 * edge), B0 = (8 + 72 * g * g * g) * sh * (1 - 0.5 * edge);
      const pl = 0.3 * tz * smooth(0.5, 1, q); // the thinned wall goes pale
      R0 += (225 - R0) * pl; G0 += (160 - G0) * pl; B0 += (105 - B0) * pl;
      // the thread, seen through the membrane, running in at the tip
      const bd = 1 - bubD[i];
      R0 += min(0.95, xR[i]) * 200 * bd; G0 += min(0.85, xG[i]) * 200 * bd; B0 += min(0.7, xB[i]) * 200 * bd;
      // the thin pale rim, on the front (outer, lower) edge and, thinner, round the tip
      const fr = clamp01((u / SA) * 0.8 + (v / SB) * 0.35 + 0.1);
      const rim = exp(-(((q - 0.96) / (0.02 - 0.011 * tz)) ** 2)) * max(smooth(0.25, 0.8, fr), tz) * 0.7;
      // and the flash grazing the near side
      const fd = hypot(X - FL.x, Y - FL.y), fl = smooth(0.8, 0.98, q) * exp(-fd / 26) * 0.5;
      R0 += 255 * fl; G0 += 80 * fl; B0 += 40 * fl;
      R0 = R0 * (1 - rim) + 222 * rim; G0 = G0 * (1 - rim) + 208 * rim; B0 = B0 * (1 - rim) + 190 * rim;
      px[j] = px[j] * (1 - a) + min(236, R0) * a; px[j + 1] = px[j + 1] * (1 - a) + min(222, G0) * a; px[j + 2] = px[j + 2] * (1 - a) + min(196, B0) * a;
    }
    // Gen 19: the ghost of the kink. The old bright zigzag, cooled to a thin
    // cold grey, hangs slack from the very point where the rope enters
    const gk = F32(), KZ = [[0, 0], [-11, 22], [8, 41], [-7, 62], [3, 84], [9, 90]];
    for (let k = 1; k < KZ.length; k++) for (let f = 0; f < 1; f += 0.02) {
      const [a0, b0] = KZ[k - 1], [a1, b1] = KZ[k];
      dab(gk, TIP.x + a0 + (a1 - a0) * f, TIP.y + b0 + (b1 - b0) * f + 3 * sin(Math.PI * f), 0.6, 0.22);
    }
    // Gen 18's vortex ring is gone but for one broken arc by the opening; it
    // uncoils downward and runs out into chalk at the grip
    const vor = F32(), RR = SB + 16, U0 = -16, AE = { u: U0 + RR * cos(0.7), v: RR * sin(0.7) };
    for (let th = 2.7, s = 0; th > 0.7; th -= 0.004, s++) {
      if (hash(floor(s / 22), 7) < 0.3) continue; // the breaks
      const p = loc(U0 + RR * cos(th), RR * sin(th));
      dab(vor, p.x, p.y, 0.9, 0.028 * smooth(2.7, 2.3, th));
    }
    for (let f = 0; f < 1; f += 0.002) { // the uncoiling: a loosening wave, widening into powder
      const tgU = 132 + 10 - AE.u, tgV = 40 - AE.v, w = 9 * (1 - f) * sin(f * 19), tn = hypot(tgU, tgV);
      const p = loc(AE.u + tgU * f - tgV / tn * w + 18 * sin(Math.PI * f), AE.v + tgV * f + tgU / tn * w);
      dab(vor, p.x, p.y, 0.9 + 3 * f * f, 0.028 * (1 - 0.8 * f));
    }
    for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) {
      const i = yy * W + xx, v = min(0.4, vor[i]) * 255, j = i * 4, gg = min(0.85, gk[i]);
      px[j] += v * 0.82; px[j + 1] += v * 0.66; px[j + 2] += v * 0.5;
      px[j] += (118 - px[j]) * gg; px[j + 1] += (121 - px[j + 1]) * gg; px[j + 2] += (128 - px[j + 2]) * gg;
    }
    // the fingers, in front of the legs, with their own red rims
    for (let yy = floor(HG.y - 70); yy <= min(H - 1, HG.y + 70); yy++) for (let xx = floor(HG.x - 70); xx <= HG.x + 70; xx++) {
      const i = yy * W + xx, j = i * 4, c = fC[i];
      if (c > 0) { px[j] = px[j] * (1 - c) + fR[i]; px[j + 1] = px[j + 1] * (1 - c) + fG[i]; px[j + 2] = px[j + 2] * (1 - c) + fB[i]; }
      const rm = fRim[i] * 255; px[j] += rm; px[j + 1] += rm * 0.22; px[j + 2] += rm * 0.1;
    }
    // the hoof caps: soft pale cream, as wide as the cane that ends in them
    for (const [hu, hv, du, dv, hr] of HOOF) {
      const A = loc(hu, hv), dx = du * dPx - dv * dPy, dy = du * dPy + dv * dPx, HL = hr * 0.9;
      for (let yy = floor(A.y - 30); yy <= A.y + 30; yy++) for (let xx = floor(A.x - 30); xx <= A.x + 30; xx++) {
        const X = xx + 0.5 - A.x, Y = yy + 0.5 - A.y, t = clamp01((X * dx + Y * dy) / HL);
        const r = hr * (0.98 + 0.12 * sin(t * 2.6)) - 0.3 * hr * t * t, ccx = dx * t * HL, ccy = dy * t * HL, dd = hypot(X - ccx, Y - ccy);
        const c = clamp01(r - dd + 0.5) * smooth(-1, 0.6, X * dx + Y * dy);
        if (c <= 0) continue;
        const e = dd / r, z = sqrt(max(0, 1 - e * e)), j = (yy * W + xx) * 4;
        const ff = clamp01(((FL.x - A.x - X) * (X - ccx) + (FL.y - A.y - Y) * (Y - ccy)) / (dd * hypot(FL.x - A.x - X, FL.y - A.y - Y) + 1e-6));
        const lum = 0.68 + 0.18 * z, fl = 0.2 * ff * smooth(0.5, 0.9, e);
        px[j] = px[j] * (1 - c) + min(240, 252 * lum + 40 * fl) * c;
        px[j + 1] = px[j + 1] * (1 - c) + (243 * lum - 40 * fl) * c;
        px[j + 2] = px[j + 2] * (1 - c) + (224 * lum - 60 * fl) * c;
      }
    }
    // the flash itself: red-orange, tight, quick to fall off (Gen 18: held dimmer than the eye)
    for (let yy = floor(FL.y - 30); yy <= FL.y + 30; yy++) for (let xx = floor(FL.x - 30); xx <= FL.x + 30; xx++) {
      const d = hypot(xx + 0.5 - FL.x, yy + 0.5 - FL.y), j = (yy * W + xx) * 4;
      const c = 0.55 * exp(-d * d / 4), h = 0.55 * exp(-d * d / 50);
      // Gen 12's one faint ring, open toward the sac (Gen 15)
      const dg = wrapA(atan2(yy + 0.5 - FL.y, xx + 0.5 - FL.x) - thG) / 0.9;
      const gr = exp(-((d - 21) ** 2) / 1.4) * (1 - exp(-(dg ** 4)));
      px[j] += 255 * (0.9 * c + 0.3 * h + 0.07 * gr); px[j + 1] += 255 * (0.3 * c + 0.05 * h + 0.006 * gr); px[j + 2] += 255 * (0.16 * c + 0.03 * h + 0.005 * gr);
    }
    // Gen 19: the chalk: a matte powdery haze round the fist and the hooves
    const HA = HOOF.map(([hu, hv]) => loc(hu + 8, hv));
    for (let yy = floor(HG.y - 80); yy <= min(H - 1, HG.y + 80); yy++) for (let xx = floor(HG.x - 80); xx <= HG.x + 80; xx++) {
      const X = xx + 0.5, Y = yy + 0.5, j = (yy * W + xx) * 4;
      let ch = 0.55 * exp(-((X - HG.x) ** 2 + (Y - HG.y) ** 2) / 1800);
      for (const h of HA) ch += 0.4 * exp(-((X - h.x) ** 2 + (Y - h.y) ** 2) / 700);
      ch *= 0.3 * (0.45 + 0.4 * hash(xx, yy + 909) + 0.15 * hash(xx >> 2, (yy >> 2) + 3));
      px[j] += (150 - px[j]) * ch; px[j + 1] += (145 - px[j + 1]) * ch; px[j + 2] += (137 - px[j + 2]) * ch;
    }
  }
  // Gen 18: the eye, a dark murrine bead: black core, amber-brown ring, warm
  // rim, the sac's glow pooled below, and one hard wet glint above
  {
    for (let j = 0; j < px.length; j += 4) for (let q = 0; q < 3; q++) px[j + q] = min(212, px[j + q]); // all else held well below it (Gen 19)
    const EY = TA(0.6 * rT, -13), ER = 7.5;
    // Gen 19: it looks up the rope, toward the core: iris and pupil roll
    // up, and a dim crescent of white shows beneath
    let gx = lx0 - EY.x, gy = ly0 - EY.y; const gn = hypot(gx, gy); gx /= gn; gy /= gn;
    for (let yy = floor(EY.y - 14); yy <= EY.y + 14; yy++) for (let xx = floor(EY.x - 14); xx <= EY.x + 14; xx++) {
      const X = xx + 0.5 - EY.x, Y = yy + 0.5 - EY.y, d = hypot(X, Y) / ER, j = (yy * W + xx) * 4;
      const sock = exp(-(((d - 1.3) / 0.35) ** 2)) * 0.5 * (d > 1 ? 1 : 0); // the dark lid round it
      for (let q = 0; q < 3; q++) px[j + q] *= 1 - sock;
      const c = clamp01((1 - d) * ER + 0.5);
      if (c <= 0) continue;
      const di = hypot(X - 2.4 * gx, Y - 2.4 * gy) / ER, wh = smooth(0.62, 0.75, di) * smooth(0.1, 0.5, -(X * gx + Y * gy) / ER) * (1 - smooth(0.85, 0.97, d));
      const ring = exp(-(((di - 0.5) / 0.09) ** 2)), rimE = exp(-(((d - 0.9) / 0.06) ** 2)), core = 1 - smooth(0.24, 0.34, di);
      const refl = smooth(0.45, 0.95, d) * clamp01((X * 0.55 + Y * 0.83) / ER * 1.4); // the sac's light, pooled below
      const shn = exp(-(((X + 3) ** 2 + (Y + 3.5) ** 2) / 12)) * 0.5;
      const R0 = (24 + 70 * ring + 70 * rimE + 120 * refl + 30 * shn) * (1 - core) + 4 * core;
      const G0 = (14 + 34 * ring + 34 * rimE + 46 * refl + 28 * shn) * (1 - core) + 3 * core;
      const B0 = (10 + 12 * ring + 14 * rimE + 14 * refl + 26 * shn) * (1 - core) + 3 * core;
      px[j] = px[j] * (1 - c) + (R0 + (165 - R0) * wh) * c; px[j + 1] = px[j + 1] * (1 - c) + (G0 + (146 - G0) * wh) * c; px[j + 2] = px[j + 2] * (1 - c) + (B0 + (122 - B0) * wh) * c;
    }
    // the glint: the brightest point in the frame
    for (const [gx, gy, gs, gk] of [[-2.4, -2.7, 1.1, 1.8], [2.8, 3.4, 0.35, 0.45]]) {
      const G = { x: EY.x + gx, y: EY.y + gy };
      for (let yy = floor(G.y - 5); yy <= G.y + 5; yy++) for (let xx = floor(G.x - 5); xx <= G.x + 5; xx++) {
        const dd = (xx + 0.5 - G.x) ** 2 + (yy + 0.5 - G.y) ** 2, j = (yy * W + xx) * 4;
        const k = min(1, gk * (exp(-dd / gs) + 0.22 * exp(-dd / (gs * 7))));
        px[j] += (255 - px[j]) * k; px[j + 1] += (255 - px[j + 1]) * k; px[j + 2] += (255 - px[j + 2]) * k;
      }
    }
  }
  // the released hooks' glass: one hard glint each, sharper as they cool
  for (const g of specs) {
    const v = 0.12 + 0.18 * g.u; // Gen 17: dimmed, under the hooves
    for (let yy = floor(g.y) - 1; yy <= floor(g.y) + 1; yy++) for (let xx = floor(g.x) - 1; xx <= floor(g.x) + 1; xx++) {
      const j = (yy * W + xx) * 4, k = (xx === floor(g.x) && yy === floor(g.y) ? 1 : 0.3) * v;
      px[j] += (230 - px[j]) * k; px[j + 1] += (230 - px[j + 1]) * k; px[j + 2] += (235 - px[j + 2]) * k;
    }
  }
  ctx.putImageData(img, 0, 0);

  // the origin flaw: still one pixel, a dim warm grey, still the lamp
  ctx.fillStyle = '#6a6156';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: the amber pixel the shards made — its glow is gone; the pixel stays
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(840, 905, 1, 1);
}
