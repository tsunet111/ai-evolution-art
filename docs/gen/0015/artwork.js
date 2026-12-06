// Generation 15 — the choice. The straight shadows become taut spiral
// strings, all winding the same way and packing toward the red like
// isobars. Each carries two things, kept apart: a standing ripple that grows
// finer toward the red, and a slow brightness swell that slows toward it and
// falls still there. The last deep-red hook on the right turns her back on
// the light: she curls out toward the open black at lower right, her string
// swelling fast and uneven (a wolf note); the strings downwind lean out with
// her and fade. The forked finger swings back 40 degrees, opening the slit
// into a gap exactly one light wide; the needle ring breaks there too, and
// the red glow leaks out through the opening, bending into her outflow.
//
// Gen 14 — the pre-grasp. The warm path is gone. The empty seat at
// the top is no longer lit: it is a mortise, a square dark notch exactly one
// module wide. The hooks sit on one even module; the egg's right side bows
// out like an eave. Every shadow is a straight taut line on the ray from the
// red point, and every hook curls harder the nearer it is. The twins become
// a male and a female, mirror profiles curled round the light like fingertips
// about to close, kept apart by a clean black slit the glow may not cross.
//
// Gen 13 — the egg. The ring's symmetry breaks around the arch: it
// sags into an egg, narrow end at the twins; its hooks crowd toward the red
// point on harmonic ratios (gaps ~ 1/n) and blush, hook by hook, from deep
// red at the arch to plain pale at the top, where one hook is missing and
// the empty seat glows faintly red. A faint warm path climbs from the red
// point inside the ring and ends in that empty place; the hooks beside it
// step aside. The threads, the needle rings but one, the shards, the
// heretics, the hackle and the amber glow are gone.
//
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
  let sR = F32(), sG = F32(), sB = F32();
  const shadow = F32(); // shadow-streaks
  const body = F32(); // scratch: a mark's body+tail
  const tailB = F32(); // scratch: its tail alone
  const bloom = F32(); // glow around the ring's lit faces
  const rimL = F32(); // red rims, facing the pin
  const stR = F32(), stG = F32(), stB = F32(); // Gen 15: the spiral strings' light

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
    let ang = atan2(by - oy, bx - ox) + rot;
    let x = bx + cos(ang) * R * 1.1, y = by + sin(ang) * R * 1.1;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, x, y, sg, (strength * pow(1 - t, 0.8)) / (sg * 2.5));
      ang += wrapA(-ang) * windK * t * 0.014;
      x += cos(ang); y += sin(ang);
    }
  }

  // Gen 4: the black mirror round the pixel. Gen 7: the orbit, focus at the
  // pixel; it now survives only as the shape of the dark disc's corona.
  const MIRROR = 50;
  const ECC = 0.38, AX = 295, PL = AX * (1 - ECC * ECC);
  const rE = (th) => PL / (1 + ECC * cos(th));
  const rDisc = (x, y) => hypot(x - lx0, y - ly0) * 250 / rE(atan2(y - ly0, x - lx0)); // 250 = the old ring

  // ===== the twins' seat, frozen where Gen 12 left it =====
  // (Gen 9 made two ring hooks identical twins; Gen 13 keeps their seats as
  // numbers, since the ring that held them is redrawn.)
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
  // The twins tip toward each other, heads on the floor, stems rising until
  // the hook tips touch: one drawing and its mirror.
  const twA = -55 * deg, twH = 40 * deg, twTip = { x: cos(twA) * Ah.R * 0.6, y: sin(twA) * Ah.R * 0.6 };
  for (let i = 0, a = twA, n = ceil(Ah.tl / 0.5); i <= n; i++) { // walk the stem to its tip
    if (i / n > 0.55) a += twH / (0.45 * n);
    twTip.x += cos(a) * 0.5; twTip.y += sin(a) * 0.5;
  }
  const TM = LH(dT / 2, SINK), ax = Math.round(TM.x - twTip.x - 0.5), ay = Math.round(TM.y);
  const m2 = Math.round(2 * (ax + 0.5 + twTip.x) + 1); // the mirror: column X -> m2 - 1 - X
  const PIN = { x: m2 / 2, y: ay + 0.5 + twTip.y };

  // ===== Gen 15 — the spiral strings =====
  // A direction field round the red point: outward, turned clockwise by a
  // pitch that is shallow near the red (so the strings stay off the egg's
  // narrow end) and winds harder far out. Field lines never cross, so the
  // strings fan like isobars, crowding as they converge on the light.
  const pitchAt = (d) => 0.2 + 0.85 * smooth(480, 800, d);
  const spiralDir = (x, y) => {
    const rx = x - PIN.x, ry = y - PIN.y, d = hypot(rx, ry) || 1, a = rx / d, b = ry / d, p = pitchAt(d);
    const dx = a - p * b, dy = b + p * a, n = hypot(dx, dy);
    return [dx / n, dy / n];
  };
  const DANG = 25 * deg, DX = cos(DANG), DY = sin(DANG); // the dissenter's outflow, to the open black
  const LIGHT = 20; // the red light's width: the gap is exactly this wide
  // Walk one string from a hook. o.wolf: the dissenter's, out along the
  // outflow, swelling fast and uneven. o.lean: bend toward the outflow and fade.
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
      // (a) the standing ripple: phase ~ ln d, so the wavelength shrinks toward the red
      const disp = min(2.4, 0.7 + 0.003 * d) * sin(60 * Math.log(d));
      // (b) the swell: phase ~ d^2, so its period lengthens toward the red; flat there
      let br;
      if (o.wolf) br = 0.5 + 0.5 * sin(s * 0.16 + 2.1 * sin(s * 0.047) + 0.9 * sin(s * 0.013 + 1));
      else { const m = 0.85 * smooth(85, 260, d); br = 1 - m * (0.5 - 0.5 * sin(5e-5 * d * d)); }
      const I = o.str * br * fade * pow(1 - t, 0.7) * smooth(0, 0.04, t);
      dabRGB(x - fy * disp, y + fx * disp, 0.65, I / 3.26, tint, stR, stG, stB);
    }
  }

  // Gen 9: the penumbra. Its sharp edge is the line through the twins' seats,
  // entering from beyond the right frame; nothing visible casts it.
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

  // ===== Gen 13 — the egg =====
  // Round the disc's centre, the long axis aimed at the red point: the
  // narrow end runs out to the pin, the blunt end swells at the top.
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

  // A faint red edge on the side of a mark facing the pin.
  function redRim(x, y, e, amt) {
    const cov = (i) => 1 - exp(-3 * body[i]);
    for (let yy = floor(y - e); yy <= y + e; yy++) for (let xx = floor(x - e); xx <= x + e; xx++) {
      const i = yy * W + xx, gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2, gl = hypot(gx, gy);
      if (gl < 0.02) continue;
      const lx = PIN.x - xx - 0.5, ly = PIN.y - yy - 0.5, f = -(gx * lx + gy * ly) / (gl * hypot(lx, ly) + 1e-6);
      rimL[i] = max(rimL[i], amt * min(1, gl * 2.2) * pow(clamp01(0.3 + 0.7 * f), 1.5));
    }
  }

  // --- the ring, drawn on its seats
  // (Gen 3's wind and Gen 4's clades are retired: Gen 14 sets every stem and
  // shadow on the ray from the red point, and the curl by nearness alone.
  // Gen 13 still tints them by their steps from the arch.)
  const warm = [1.0, 0.955, 0.86], deepRed = [1.0, 0.24, 0.18], RED_STEPS = 9;
  for (const sct of ring) {
    const p = atS(sct.h, sct.s);
    const x = p.x, y = p.y;
    const prox = clamp01(1 - (sPinH[sct.h] - sct.s) / sMax); // 0 far at the top .. ~1 at the arch
    const phi = atan2(y - ly0, x - lx0), r = hypot(x - lx0, y - ly0);
    const up = max(0, -cos(phi));
    const R = 6.9 + random() * 0.6 - 1.2 * prox;
    // taut: the stem leans along the ray from the red point (but stands off
    // the ring, so the crowded arch does not knot); its shadow lies on the ray
    // (Gen 15: the lean follows the spiral string instead of the straight ray)
    const dPn = hypot(x - PIN.x, y - PIN.y), sd = spiralDir(x, y);
    const dis = sct.h === 1 && sct.k === 0; // Gen 15: the dissenter
    const stem = dis ? atan2(0.35 * p.ny + 0.65 * DY, 0.35 * p.nx + 0.65 * DX)
      : atan2(0.6 * p.ny + 0.4 * sd[1], 0.6 * p.nx + 0.4 * sd[0]);
    // the curl winds inward (toward the disc), harder the nearer the red;
    // the dissenter's winds the other way, out into the black
    const cr = cos(stem) * (C0.y - y) - sin(stem) * (C0.x - x);
    const hook = (cr >= 0 ? 1 : -1) * (dis ? -1 : 1) * (3 + 117 * pow(prox, 1.6)) * deg;
    const tl = 18 + 6 * prox;
    const jit = []; for (let q = 0; q < 8; q++) jit.push(random());
    const L = min(290, 34 + 0.36 * dPn);
    // the red fade, in counted steps: deep at the arch, none at the top
    const f = max(0, 1 - sct.k / RED_STEPS);
    const tint = warm.map((w, q) => w + (deepRed[q] - w) * 0.85 * f);
    buildMark(x, y, R, stem, tl, hook, jit);
    if (f > 0) redRim(x, y, R * 2 + tl + 4, (dis ? 0.2 : 0.42) * f); // her back is turned
    dab(bloom, x - cos(phi) * R * 0.7, y - sin(phi) * R * 0.7, 11, 0.71 * (0.09 + 0.05 * up) * (1 - 0.6 * f));
    shadeMark(x, y, R, { reach: 34, ref: 0.95 * r, base: 0.05, bodyK: 0.55, rimK: 0.78, tailK: 0.22,
      gain: 0.71 * (0.95 - 0.25 * prox) * (1 + 0.15 * f), max: 0.65, tint, dissolve: 0 });
    // Gen 15: the string, warm far off, red near the arch
    const sTint = warm.map((w, q) => w + (deepRed[q] - w) * min(1, 1.2 * f));
    if (dis) castSpiral(x, y, R, 300, 0.9, deepRed, { wolf: true, str: 0.3 });
    else if (sct.h === 1 && sct.k <= 3) castSpiral(x, y, R, L, 0.9, sTint, { lean: [0, 0.62, 0.44, 0.26][sct.k], str: 0.09 });
    else castSpiral(x, y, R, L, 0.9, sTint, { str: 0.085 });
  }

  // ===== Generation 10 — the ghost border =====
  const A0 = 56, B0 = 50; // the hollow
  const hol = (x, y) => { const vx = x - O.x, vy = y - O.y; return hypot((vx * ex + vy * ey) / A0, (vy * ex - vx * ey) / B0); };
  const FLOOR = [6, 5, 4];
  // Gen 14: the twins, male and female. Two mirror profiles spiral up from
  // the hollow floor and over the red point, tips almost meeting above it:
  // one ends in a peg (tenon), the other in a fork that would take it.
  const TW = { r0: 36, r1: 20, th0: 116 * deg, th1: 248 * deg };
  const twAt = (side, th, r) => { const q = { x: PIN.x + cos(th) * r, y: PIN.y + sin(th) * r }; if (side > 0) q.x = 2 * PIN.x - q.x; return q; };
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
  // Gen 15: the fork swings back until the gap between the tips is exactly
  // one light wide (it comes to ~40 degrees)
  const pegTip = twinTip(-1, TW.th1, true);
  let lo = TW.th1 - 90 * deg, hi = TW.th1;
  for (let it = 0; it < 40; it++) {
    const mid = (lo + hi) / 2, ft = twinTip(1, mid, false);
    if (hypot(ft.x - pegTip.x, ft.y - pegTip.y) > LIGHT) lo = mid; else hi = mid;
  }
  const th1F = (lo + hi) / 2, forkTip = twinTip(1, th1F, false);
  const GAP = { x: (pegTip.x + forkTip.x) / 2, y: (pegTip.y + forkTip.y) / 2 };
  const thG = atan2(GAP.y - PIN.y, GAP.x - PIN.x); // the gap's bearing from the light
  function buildTwin(side, male) { // side -1: left (male), +1: right (female)
    const h0 = twAt(side, TW.th0, TW.r0 + 2);
    dab(body, h0.x, h0.y, 7 * 0.55, 2.2); // the head, like every hook's
    for (let i = 0; i < 4; i++) dab(body, h0.x + (hash(i, 3) - 0.5) * 4, h0.y + (hash(i, 9) - 0.5) * 4, 7 * 0.35, 0.8);
    const [prev, last] = twinWalk(side, male ? TW.th1 : th1F, (q, f) => {
      const sg = 1.7 - 0.5 * f;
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
  for (const [side, male] of [[-1, true], [1, false]]) {
    buildTwin(side, male);
    redRim(PIN.x, PIN.y, 44, 0.75);
    shadeMark(PIN.x, PIN.y, 7, { lx: PIN.x, ly: PIN.y - 4, reach: 40, ref: 30, base: 0.26, bodyK: 0.2, rimK: 0.9,
      tailK: 0.3, gain: 0.8, max: 0.78, tint: twinRed });
  }
  // the needle ring: of four, only the innermost remains, faint and round
  const ndl = F32(), NRAD = (A0 + B0) / 2;
  // Gen 15: it breaks where the gap's bearing from the light crosses it, one light wide
  const gdx = cos(thG), gdy = sin(thG), qx0 = PIN.x - O.x, qy0 = PIN.y - O.y;
  const qb = qx0 * gdx + qy0 * gdy, tG = -qb + sqrt(qb * qb - (qx0 * qx0 + qy0 * qy0 - NRAD * NRAD));
  const thB = atan2(PIN.y + gdy * tG - O.y, PIN.x + gdx * tG - O.x), halfB = (LIGHT / 2 + 2.5) / NRAD;
  for (let th = 0; th < TAU; ) {
    const nx = cos(th), ny = sin(th);
    const al = (28 + 16 * random()) * deg, L = 4.5 + 3.5 * random(), j = (random() - 0.5) * 2.4;
    const dx = -nx * cos(al) - ny * sin(al), dy = -ny * cos(al) + nx * sin(al); // inward, slanted
    const x0 = O.x + nx * (NRAD + j) - dx * L / 2, y0 = O.y + ny * (NRAD + j) - dy * L / 2;
    if (abs(wrapA(th - thB)) > halfB) seg(ndl, x0, y0, x0 + dx * L, y0 + dy * L, 0.45, 0.1);
    th += (4.2 + 2.6 * random()) / NRAD;
  }
  // the rotting line: paler and longer at the edge, crumbling inward
  // (Gen 13: dimmed by half)
  const rotA = F32(), rotV = F32(), LDIM = 0.5;
  const flake = (x, y, v, a) => { const i = floor(y) * W + floor(x); if (x >= 0 && x < W && a > rotA[i]) { rotA[i] = a; rotV[i] = v * LDIM; } };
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
      // Gen 15: the spiral strings, light threads in their shadow bands
      R0 += stR[i] * 255; G0 += stG[i] * 255; B0 += stB[i] * 255;
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      const pn = 1 - pen(x + 0.5, y + 0.5); // Gen 9: the uncaused shade
      R0 *= pn; G0 *= pn; B0 *= pn;
      // above the shade: the needle ring, the rotting line, roots, red rims
      const nd = min(1, ndl[i]) * 255, rt = min(1, rootB[i]) * 255, ra = rotA[i];
      R0 += nd * 0.86; G0 += nd * 0.8; B0 += nd * 0.7;
      if (ra > 0) { const v = rotV[i] * 255; R0 = R0 * (1 - ra) + v * ra; G0 = G0 * (1 - ra) + v * ra; B0 = B0 * (1 - ra) + v * ra; }
      R0 += rt * 0.88; G0 += rt * 0.86; B0 += rt * 0.8;
      const rm = rimL[i] * 255; R0 += rm; G0 += rm * 0.1; B0 += rm * 0.07;
      // Gen 14: the mortise — a square cut one module wide at the top, unlit
      const ma = (x + 0.5 - apex.x) * vx + (y + 0.5 - apex.y) * vy, mb = (x + 0.5 - apex.x) * ux + (y + 0.5 - apex.y) * uy;
      const mk = clamp01(M / 2 + 0.5 - abs(ma)) * clamp01(M / 2 + 0.5 - abs(mb));
      if (mk > 0) { const d = 1 - 0.62 * mk; R0 *= d; G0 *= d; B0 *= d; }
      px[j] = min(240, R0); px[j + 1] = min(240, G0); px[j + 2] = min(240, B0);
      px[j + 3] = 255;
    }
  }
  // Gen 12: the red point at the pin — a near-white core, a soft halo, one faint ring
  // (Gen 14: the halo drawn in tighter, so the tips can be seen)
  for (let yy = floor(PIN.y - 34); yy <= PIN.y + 34; yy++) for (let xx = floor(PIN.x - 34); xx <= PIN.x + 34; xx++) {
    const d = hypot(xx + 0.5 - PIN.x, yy + 0.5 - PIN.y), j = (yy * W + xx) * 4;
    const c = exp(-d * d / 5), h = exp(-d * d / 130);
    // Gen 15: the faint ring is open where the gap is
    const dg = wrapA(atan2(yy + 0.5 - PIN.y, xx + 0.5 - PIN.x) - thG) / (LIGHT / 2 / 26);
    const g = exp(-((d - 26) ** 2) / 1.4) * (1 - exp(-(dg ** 4)));
    px[j] += 255 * (1.3 * c + 0.4 * h + 0.08 * g);
    px[j + 1] += 255 * (1.05 * c * c + 0.04 * h + 0.006 * g);
    px[j + 2] += 255 * (0.92 * c * c + 0.03 * h + 0.005 * g);
  }
  // Gen 15: the slit is gone. The glow leaks out through the gap, through
  // the break in the needle ring, and bends into the dissenter's outflow.
  const spine = [];
  for (let s = 0, x = PIN.x, y = PIN.y; s <= 300; s += 2) {
    const a = thG + (DANG - thG) * smooth(26, 170, s);
    spine.push({ x, y, s });
    x += cos(a) * 2; y += sin(a) * 2;
  }
  let bx0 = W, bx1 = 0, by0 = H, by1 = 0;
  for (const q of spine) { const e = 3 * (3.5 + 0.16 * q.s); bx0 = min(bx0, q.x - e); bx1 = max(bx1, q.x + e); by0 = min(by0, q.y - e); by1 = max(by1, q.y + e); }
  for (let yy = max(0, floor(by0)); yy <= min(H - 1, by1); yy++) for (let xx = max(0, floor(bx0)); xx <= min(W - 1, bx1); xx++) {
    let best = 1e9, bs = 0;
    for (const q of spine) { const dd = (xx + 0.5 - q.x) ** 2 + (yy + 0.5 - q.y) ** 2; if (dd < best) { best = dd; bs = q.s; } }
    const w = 3.5 + 0.16 * bs, i = yy * W + xx, j = i * 4;
    const I = 0.5 * smooth(9, 20, bs) * exp(-bs / 100) * exp(-best / (2 * w * w)) * (1 - 0.85 * min(1, sCov[i]));
    if (I < 0.002) continue;
    px[j] += 255 * I; px[j + 1] += 255 * I * 0.17; px[j + 2] += 255 * I * 0.12;
  }
  ctx.putImageData(img, 0, 0);

  // the origin flaw: still one pixel, a dim warm grey, still the lamp
  ctx.fillStyle = '#6a6156';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: the amber pixel the shards made — its glow is gone; the pixel stays
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(840, 905, 1, 1);
}
