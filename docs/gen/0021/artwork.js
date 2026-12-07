// Generation 21 — the birth. The cord snapped by itself where the old drop
// hung from it; its last hand-length is limp, grey-pink, frayed. Below a short
// gap of black, on the same vertical, the sac has come down to rest at the
// foot of the frame, its amber quieted, opened by one vertical cut just long
// enough for hooves and nose. The calf lies in the dive: forelegs folded, soft
// cream hooves soles down, its muzzle on them; the membrane is pushed back off
// its face, the nostril open and wet, an iodine stub on its belly under the
// break. Its eye is only an eye now. The red fingers are gone; the ember has
// cooled to ash; the bund and its five released hooks have become the faint
// outline of a calf jack lying beside, ready, unused. The one bright thing
// left is the first breath.
//
// Generation 20 — perfusion. The rope is unlaid into a thin cord of three
// strands in a slow helix down the same vertical axis: two red ones leave a
// dim ember in the egg's black centre and unwind along the spiral; one blue
// one returns by the mirror spiral into the notch, closed there by a tiny
// ring of stitches and one pale tick. The sac is a taut, mirror-symmetric
// pendant drop. The calf is curled round the one place where red crosses
// blue: its eye, the brightest point. The legs, cooled to dull pink, leave
// flexed through the drop's lowest point; the red fingers loosen to a light
// hold. The guy wire, its hooks, the sheen on its course (Gen 11) and the
// broken arc are gone without a trace.
//
// Gen 19 — the catch: the rope dropped dead straight from the rim into a
// pulled sac; the calf was stretched between rope and fist.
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
  const MOUTH = 46; // Gen 17: closed round the legs; Gen 19: a fist; Gen 20: loosened to a light hold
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

  // ===== Gen 17 — the passage (now only where the ring gives way) =====
  const Pc = { x: 645, y: 826 }, ROPEN = 98;
  // Gen 18's spiral thread, wound clockwise 1.5 turns out of the core, its
  // radius following the egg; RA, its outermost reach, is where Gen 19's
  // rope turned straight down. Gen 20: that drop is the axis, exactly vertical.
  const SP = [], NT = 1400;
  for (let k = 0; k <= NT; k++) {
    const f = k / NT, Eg = egg(-3 * Math.PI * (1 - f)), dx = Eg.x - lx0, dy = Eg.y - ly0, dl = hypot(dx, dy);
    const rr = 53 + (0.9 * dl - 53) * pow(f, 1.25);
    SP.push({ x: lx0 + dx / dl * rr, y: ly0 + dy / dl * rr });
  }
  let KC = 1100; while (SP[KC + 1].x >= SP[KC].x) KC++;
  const RA = SP[KC], AXX = RA.x;
  // ===== Gen 20 — the pendant drop; Gen 21: only the gap it left in the ring =====
  // Height HD from the neck at DT; widest (half the height) two thirds down;
  // the neck a tenth of that width; a round bottom. dropW: half-width at t.
  const HD = 255, DT = 650, WH = HD / 4;
  const dropW = (t) => (t < 0 || t > 1 ? 0 : WH * (t < 2 / 3 ? 0.1 + 0.45 * (1 - cos(Math.PI * t * 1.5)) : sqrt(1 - (3 * t - 2) ** 2)));
  const SC = { x: AXX, y: DT + HD * 2 / 3 };
  const RHO = new Float32Array(720);
  for (let k = 0; k < 720; k++) {
    const a = k * TAU / 720; let r = 1;
    while (abs(cos(a) * r) < dropW((SC.y + sin(a) * r - DT) / HD)) r += 0.25;
    RHO[k] = r;
  }
  const rhoAt = (a) => RHO[Math.round((a < 0 ? a + TAU : a) * 720 / TAU) % 720];
  const sacQ = (x, y) => hypot(x - SC.x, y - SC.y) / rhoAt(atan2(y - SC.y, x - SC.x));
  const SNP = { x: 715, y: 894 }; // where Gen 18's snout pressed; the strings still part round it
  // ===== Gen 21 — the birth: the sac has come down to rest at the foot =====
  const BRK = DT + 2; // where the cord snapped: the old drop's neck
  const S2 = { x: AXX, y: 880 }, SA = 128, SBT = 160, SBB = 150; // the resting sac: round above, slumped below
  const sacR = (x, y) => { const dy = y - S2.y, ny = dy / (dy < 0 ? SBT : SBB), nx = (x - S2.x) / (SA * (1 + 0.12 * ny)), p = dy < 0 ? 2 : 2.6;
    return pow(pow(abs(nx), p) + pow(abs(ny), p), 1 / p); };
  const SLH = 95, SLW = 34; // the incision, centred on the cord's vertical: hooves plus nose
  const slitW = (y) => { const t = (y - S2.y) / SLH; return abs(t) >= 1 ? 0 : SLW * (1 - t * t); };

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
  for (const sct of ring) {
    const p = atS(sct.h, sct.s);
    const dis = sct.h === 1 && sct.k === 0; // Gen 15: the dissenter
    // Gen 17: the jam's seats are plain again; the passage takes the nearest
    if (!dis && (hypot(p.x - Pc.x, p.y - Pc.y) < ROPEN || sacQ(p.x, p.y) < 1.3)) { random(); for (let q = 0; q < 8; q++) random(); continue; } // Gen 20: and round the drop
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

  // ===== Gen 18 the thread; Gen 19 the rope; Gen 20 the cord; Gen 21 — snapped =====
  // Three fine strands in the light buffers. Two red ones leave the core and
  // unwind along the spiral as a loose twisted pair; at RA all three lay up
  // into a slow helix down the axis. Gen 21: no clamp; it broke by itself at
  // BRK. Its last hand-length has gone slack: grey-pink, sagging, unlaid.
  // The blue one still runs back up and out along the mirror spiral to the notch.
  const RED = [1.0, 0.2, 0.12], BLUE = [0.32, 0.52, 1.0], GP = [0.62, 0.46, 0.47], stc = F32();
  const qb = (A, C, B, n = 90) => Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t;
    return { x: s * s * A.x + 2 * t * s * C.x + t * t * B.x, y: s * s * A.y + 2 * t * s * C.y + t * t * B.y }; });
  const plen = (P) => { let l = 0; for (let k = 1; k < P.length; k++) l += hypot(P[k].x - P[k - 1].x, P[k].y - P[k - 1].y); return l; };
  // lay a strand along polyline P: I(f) its light, off(s, f) its offset across
  function strand(P, tint, I, off = () => 0) {
    const Lt = plen(P);
    for (let k = 1, s = 0, f = 0; k < P.length; k++) {
      const a = P[k - 1], b = P[k], l = hypot(b.x - a.x, b.y - a.y) || 1e-6, nx = (a.y - b.y) / l, ny = (b.x - a.x) / l;
      for (; f < l; f += 0.5, s += 0.5) {
        const x = a.x + (b.x - a.x) * f / l, y = a.y + (b.y - a.y) * f / l, o = off(s, s / Lt), i = I(s / Lt);
        dabRGB(x + nx * o, y + ny * o, 0.7, i / 3.5, tint, xR, xG, xB);
        if (s % 3 === 0) dabRGB(x, y, 5, 0.006 * i, tint, xR, xG, xB); // its faint glow
      }
      f -= l;
    }
  }
  // red: out of the core, round the spiral
  const L0 = { x: lx0, y: ly0 }, t0x = SP[6].x - SP[0].x, t0y = SP[6].y - SP[0].y, t0 = hypot(t0x, t0y);
  const redP = [...qb(L0, { x: SP[0].x - t0x / t0 * 30, y: SP[0].y - t0y / t0 * 30 }, SP[0], 40), ...SP.slice(1, KC + 1)];
  for (const sd of [1, -1]) strand(redP, RED, (f) => 0.1 + 0.62 * pow(f, 0.8), (s) => sd * 1.5 * sin(s * TAU / 18));
  // the helix down the axis: two red, one blue, the far side dimmer; slack at the end
  const LIMP = 48; // a hand's length
  for (let y = RA.y; y < BRK; y += 0.5) {
    const f = smooth(BRK - LIMP, BRK, y), sag = 7 * f * f, amp = 3.2 * smooth(RA.y, RA.y + 24, y) * (1 + 0.45 * f);
    for (let k = 0; k < 3; k++) {
      const ph = TAU * (y - RA.y) / (24 + 10 * f) + TAU * k / 3, z = sin(ph), tint = (k < 2 ? RED : BLUE).map((c, q) => c + (GP[q] - c) * 0.9 * f);
      dabRGB(AXX + sag + amp * cos(ph), y, 0.7, (0.5 + 0.3 * z) * (1 - 0.4 * f) / 3.5, tint, xR, xG, xB);
      if (k === 0 && y % 3 === 0) dabRGB(AXX + sag, y, 5, 0.012 * (1 - 0.8 * f), tint, xR, xG, xB);
    }
  }
  // the break: clean across, a few loose fibres hanging from it
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 2 + (hash(k, 21) - 0.5) * 1.3, l = 3 + 6 * hash(k, 42), bx = AXX + 7 + (k % 4 - 1.5) * 2.4, by = BRK - 1;
    for (let s = 0; s < l; s += 0.5) dabRGB(bx + cos(a) * s, by + sin(a) * s, 0.45, 0.05 * (1 - s / l), GP, xR, xG, xB);
  }
  // blue: from RA counter-clockwise, widening, over the top to the notch
  const aR = atan2(RA.y - ly0, RA.x - lx0), rR = hypot(RA.x - lx0, RA.y - ly0);
  const aN = atan2(apex.y - ly0, apex.x - lx0), rN = hypot(apex.x - lx0, apex.y - ly0), dA = ((aR - aN) % TAU + TAU) % TAU;
  strand(Array.from({ length: 401 }, (_, k) => { const f = k / 400, a = aR - dA * f, r = rR + (rN - rR) * (0.5 * f + 0.5 * f * f * (3 - 2 * f));
    return { x: lx0 + cos(a) * r, y: ly0 + sin(a) * r }; }), BLUE, (f) => 0.55 - 0.2 * f);
  // its end, closed in the notch: a tiny ring of stitches, and one pale tick
  for (let k = 0; k < 10; k++) { const a = k * TAU / 10; seg(stc, apex.x + cos(a) * 3, apex.y + sin(a) * 3, apex.x + cos(a) * 6.5, apex.y + sin(a) * 6.5, 0.45, 0.32); }
  for (let a = 0; a < TAU; a += 0.05) dab(stc, apex.x + cos(a) * 4.8, apex.y + sin(a) * 4.8, 0.5, 0.07);
  const TK = { x: apex.x + (vx - ux) * 10, y: apex.y + (vy - uy) * 10 };
  seg(stc, TK.x, TK.y, TK.x + (vx + ux) * 3.5, TK.y + (vy + uy) * 3.5, 0.5, 0.6);
  // ===== Generation 10 — the ghost border =====
  const A0 = 56, B0 = 50; // the hollow
  const hol = (x, y) => { const vx = x - O.x, vy = y - O.y; return hypot((vx * ex + vy * ey) / A0, (vy * ex - vx * ey) / B0); };
  const FLOOR = [6, 5, 4];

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
      if (r < MIRROR) { // the mirror: perfectly empty, but for the red leaving the ember (Gen 20)
        px[j] = min(240, xR[i] * 255); px[j + 1] = min(240, xG[i] * 255); px[j + 2] = min(240, xB[i] * 255); px[j + 3] = 255;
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
      // Gen 15: the spiral strings, light threads in their shadow bands
      R0 += stR[i] * 255; G0 += stG[i] * 255; B0 += stB[i] * 255;
      // Gen 20: the cord's strands (Gen 18's thread, Gen 19's rope)
      R0 += min(0.95, xR[i]) * 255; G0 += min(0.85, xG[i]) * 255; B0 += min(0.95, xB[i]) * 255;
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      const pn = 1 - pen(x + 0.5, y + 0.5); // Gen 9: the uncaused shade
      R0 *= pn; G0 *= pn; B0 *= pn;
      // above the shade: the needle ring, red rims
      const nd = min(1, ndl[i]) * 255;
      R0 += nd * 0.86; G0 += nd * 0.8; B0 += nd * 0.7;
      const rm = rimL[i] * 255; R0 += rm; G0 += rm * 0.1; B0 += rm * 0.07;
      // Gen 14: the mortise — a square cut one module wide at the top, unlit
      const ma = (x + 0.5 - apex.x) * vx + (y + 0.5 - apex.y) * vy, mb = (x + 0.5 - apex.x) * ux + (y + 0.5 - apex.y) * uy;
      const mk = clamp01(M / 2 + 0.5 - abs(ma)) * clamp01(M / 2 + 0.5 - abs(mb));
      if (mk > 0) { const d = 1 - 0.62 * mk; R0 *= d; G0 *= d; B0 *= d; }
      const st = min(1, stc[i]) * 255; R0 += st * 0.82; G0 += st * 0.86; B0 += st * 0.92; // Gen 20: the stitches
      px[j] = min(240, R0); px[j + 1] = min(240, G0); px[j + 2] = min(240, B0);
      px[j + 3] = 255;
    }
  }
  // ===== Gen 21 — the sac at rest: a low warm amber, opened =====
  // (Gen 17-20's legs, fingers, flash, chalk and the glowing eye are spent.)
  {
    const rng3 = ((st) => () => { st = (st * 48271) % 2147483647; return st / 2147483647; })(17017);
    const vein = F32();
    for (let k = 0; k < 7; k++) { // a few vessels, from the membrane's edge inward
      let a = rng3() * TAU, rr = 0; while (sacR(S2.x + cos(a) * rr, S2.y + sin(a) * rr) < 0.95) rr += 1;
      let p = { x: S2.x + cos(a) * rr, y: S2.y + sin(a) * rr }, h = a + Math.PI + (rng3() - 0.5) * 1.2;
      for (let t = 0; t < 55 + 40 * rng3(); t += 0.5) {
        h += (rng3() - 0.5) * 0.25; p = { x: p.x + cos(h) * 0.5, y: p.y + sin(h) * 0.5 };
        dab(vein, p.x, p.y, 0.8 + 0.6 * (1 - t / 95), 0.06);
      }
    }
    // the calf's shadow through the membrane: the body lying back to the left,
    // a hind leg tucked under, the neck rising behind the head [x, y, rx, ry, depth]
    const sil = [[S2.x - 50, S2.y + 40, 85, 68, 0.55], [S2.x - 100, S2.y + 88, 40, 26, 0.3], [S2.x - 26, S2.y - 14, 40, 44, 0.3]];
    const x0 = floor(S2.x - 180), x1 = ceil(S2.x + 180), y0 = floor(S2.y - 200), y1 = min(H - 1, ceil(S2.y + 190));
    for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) {
      const X = xx + 0.5, Y = yy + 0.5, i = yy * W + xx, j = i * 4, q = sacR(X, Y);
      if (q >= 1) { // a faint warm spill round it, no more
        const sp = 0.045 * exp(-(q - 1) * 7);
        px[j] += 255 * sp * 0.7; px[j + 1] += 255 * sp * 0.25; px[j + 2] += 255 * sp * 0.07;
        if (q > 1.01) continue;
      }
      const dE = (1 - q) * 140, a = clamp01(dE + 0.5); // ~px inside the edge
      const dc = hypot((X - S2.x) / 120, (Y - S2.y - 15) / 130), g = exp(-dc * dc * 1.8);
      let sh = 1 - min(0.8, vein[i]) * 0.5;
      for (const [ex_, ey_, rx, ry, k] of sil) sh -= k * (1 - smooth(0.55, 1.35, ((X - ex_) / rx) ** 2 + ((Y - ey_) / ry) ** 2));
      sh = max(0.15, sh) * (0.92 + 0.08 * hash(xx >> 1, (yy >> 1) + 1717));
      const edge = smooth(0.6, 1, q);
      let R0 = (34 + 82 * g) * sh * (1 - 0.3 * edge), G0 = (11 + 44 * g * g) * sh * (1 - 0.4 * edge), B0 = (5 + 18 * g * g * g) * sh * (1 - 0.5 * edge);
      // the hairline rim all round, one dull gloss on the upper left shoulder
      const rim = exp(-(((dE - 1.4) / 1.1) ** 2)) * 0.45, gl = exp(-(((dE - 8) / 2.6) ** 2)) * clamp01((S2.x - X) / 70) * clamp01((S2.y - Y) / 90) * 0.35;
      R0 += (190 - R0) * gl; G0 += (150 - G0) * gl; B0 += (110 - B0) * gl;
      R0 = R0 * (1 - rim) + 168 * rim; G0 = G0 * (1 - rim) + 138 * rim; B0 = B0 * (1 - rim) + 112 * rim;
      // the incision: dark inside; its edges thin, rolled back, a shadow under the roll
      const sw = slitW(Y), ax = abs(X - S2.x);
      if (sw > 0) {
        const m = min(1, sw / 4), lp = exp(-(((ax - sw - 1.4) / 1.1) ** 2)) * m, ls = exp(-(((ax - sw - 4.5) / 2.2) ** 2)) * 0.5 * m, inn = clamp01(sw - ax + 0.5);
        R0 *= 1 - ls; G0 *= 1 - ls; B0 *= 1 - ls;
        R0 += (186 - R0) * lp * 0.7; G0 += (150 - G0) * lp * 0.7; B0 += (120 - B0) * lp * 0.7;
        R0 = R0 * (1 - inn) + 12 * inn; G0 = G0 * (1 - inn) + 7 * inn; B0 = B0 * (1 - inn) + 6 * inn;
      }
      px[j] = px[j] * (1 - a) + R0 * a; px[j + 1] = px[j + 1] * (1 - a) + G0 * a; px[j + 2] = px[j + 2] * (1 - a) + B0 * a;
    }
  }
  // Gen 20's ember, cooled: a small dull grey ash dot at the core
  for (let yy = floor(ly0 - 6); yy <= ly0 + 6; yy++) for (let xx = floor(lx0 - 6); xx <= lx0 + 6; xx++) {
    const d2 = (xx + 0.5 - lx0) ** 2 + (yy + 0.5 - ly0) ** 2, h = 0.9 * exp(-d2 / 5), j = (yy * W + xx) * 4;
    px[j] += (82 - px[j]) * h; px[j + 1] += (78 - px[j + 1]) * h; px[j + 2] += (74 - px[j + 2]) * h;
  }
  for (let j = 0; j < px.length; j += 4) for (let q = 0; q < 3; q++) px[j + q] = min(200, px[j + q]); // all held well below the breath
  ctx.putImageData(img, 0, 0);

  // ===== Gen 21 — the calf jack: where the bund lay, a faint outline, no chain =====
  {
    ctx.save();
    ctx.strokeStyle = 'rgba(150,134,114,0.38)'; ctx.lineWidth = 1; ctx.lineJoin = 'round';
    // an outlined bar of width w along polyline P: both edges and the end caps
    const tube = (P, w) => {
      const side = (s) => P.map((p, k) => { const a = P[max(0, k - 1)], b = P[min(P.length - 1, k + 1)], l = hypot(b.x - a.x, b.y - a.y);
        return { x: p.x + s * (a.y - b.y) / l * w / 2, y: p.y + s * (b.x - a.x) / l * w / 2 }; });
      const A = side(1), B = side(-1);
      ctx.beginPath(); A.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      for (let k = B.length - 1; k >= 0; k--) ctx.lineTo(B[k].x, B[k].y);
      ctx.closePath(); ctx.stroke();
    };
    const P1 = { x: 884, y: 1024 }, P2 = { x: 1044, y: 970 }, pl = hypot(P2.x - P1.x, P2.y - P1.y), d = { x: (P2.x - P1.x) / pl, y: (P2.y - P1.y) / pl }, n = { x: -d.y, y: d.x };
    const at = (s, o = 0) => ({ x: P1.x + d.x * s + n.x * o, y: P1.y + d.y * s + n.y * o });
    tube([P1, P2], 5); // the pole
    // the breech bar, a shallow crescent across the far end
    tube(Array.from({ length: 21 }, (_, k) => { const o = (k / 20 - 0.5) * 84; return at(pl + 6 - 14 * (o / 42) ** 2, o); }), 5);
    // the ratchet block, its lever folded back, its empty eye where a chain would hook
    const b0 = at(52), r0 = at(80);
    tube([b0, r0], 13);
    const lv = [at(66, -6), at(66 - 50 * cos(0.42), -6 - 50 * sin(0.42))];
    tube(lv, 3.5);
    ctx.beginPath(); ctx.arc(at(46, 4).x, at(46, 4).y, 3.2, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // ===== Gen 21 — the calf, through the cut =====
  // In the sac's frame (y down, the cut on x = 0): it lies in the dive, facing
  // right, its jaw on its folded forelegs; the back of the head goes in under
  // the left lip; the muzzle and hooves press out over the right one.
  {
    ctx.save(); ctx.translate(S2.x, S2.y);
    const coat = (x, y, r, a, b) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
    // the iodine stub on the belly, seen through the membrane, under the break
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(96,44,16,0.9)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 94); ctx.quadraticCurveTo(0.5, 104, 2, 113); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,78,30,0.6)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-0.8, 95); ctx.quadraticCurveTo(-0.3, 104, 1, 111); ctx.stroke();
    // the opening: the left lip clips, the right side bulges out
    ctx.beginPath();
    for (let y = -SLH; y <= SLH; y += 2) ctx.lineTo(-slitW(S2.y + y) - 0.5, y);
    for (let y = SLH; y >= -SLH; y -= 2) ctx.lineTo(slitW(S2.y + y) + 34 * sqrt(max(0, 1 - (y / SLH) ** 2)), y);
    ctx.closePath(); ctx.clip();
    // the forelegs, folded: cannons forward under the jaw, hooves ahead of the
    // nose, the far one a little higher and behind
    const legs = [[38, 46, 26, 11, '#2c1d18', '#140d0b', '#a99b84', '#7f7262'], [52, 61, 30, 12.5, '#4a332b', '#1c1310', '#cbbda2', '#9c8d76']];
    const hoof = ([y0, y1, x1, w, , , h0, h1]) => {
      const hx = x1 - 2, ht = y1 - w / 2 - 1, hb = y1 + w / 2 + 1.5, hg = ctx.createLinearGradient(0, ht, 0, hb);
      hg.addColorStop(0, h0); hg.addColorStop(1, h1); ctx.fillStyle = hg;
      ctx.beginPath(); ctx.moveTo(hx, ht + 1); ctx.quadraticCurveTo(hx + 9, ht - 1.5, hx + 14, ht + 1.5);
      ctx.quadraticCurveTo(hx + 21, hb - 5, hx + 20, hb); ctx.lineTo(hx + 1, hb); ctx.quadraticCurveTo(hx - 2.5, (ht + hb) / 2, hx, ht + 1); ctx.fill();
      ctx.strokeStyle = 'rgba(60,46,36,0.7)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(hx + 1, hb - 0.4); ctx.lineTo(hx + 20, hb - 0.4); ctx.stroke(); // the sole, flat down
      ctx.strokeStyle = 'rgba(232,220,200,0.35)'; ctx.beginPath(); ctx.moveTo(hx + 2, ht + 1.5); ctx.quadraticCurveTo(hx + 9, ht, hx + 13, ht + 2.5); ctx.stroke();
    };
    ctx.lineCap = 'round';
    for (const L of legs) {
      const [y0, y1, x1, w, c0, c1] = L;
      ctx.strokeStyle = coat(x1 - 14, y1 - 4, 40, c0, c1); ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(-50, y0); ctx.quadraticCurveTo(-14, y0 + 3, x1 - 1, y1); ctx.stroke();
      hoof(L);
    }
    // the head in profile, broad and square: a flat brow, a long straight
    // nose, a deep blunt muzzle; the jaw laid on the legs
    const head = () => { ctx.beginPath(); ctx.moveTo(-52, -26); ctx.bezierCurveTo(-40, -50, -14, -50, 4, -44);
      ctx.bezierCurveTo(18, -38, 32, -22, 42, -8); ctx.bezierCurveTo(50, 2, 52, 22, 46, 32);
      ctx.bezierCurveTo(40, 40, 24, 42, 8, 41); ctx.bezierCurveTo(-14, 40, -30, 38, -52, 40); ctx.closePath(); };
    ctx.fillStyle = coat(-2, -14, 64, '#5e3e30', '#1a110e'); head(); ctx.fill();
    // the jaw's shadow line and the cheek's bulk
    ctx.strokeStyle = 'rgba(14,8,7,0.5)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-34, 30); ctx.bezierCurveTo(-18, 18, 4, 18, 22, 30); ctx.stroke();
    // the ear, folded flat back along the neck
    ctx.fillStyle = coat(-40, -30, 22, '#3c2820', '#170f0c');
    ctx.beginPath(); ctx.moveTo(-18, -34); ctx.quadraticCurveTo(-40, -48, -62, -36); ctx.quadraticCurveTo(-42, -24, -18, -28); ctx.fill();
    // the muzzle: a deep soft grey-pink pad across the front
    ctx.fillStyle = coat(44, 12, 18, 'rgba(118,90,84,0.95)', 'rgba(70,48,44,0)');
    ctx.beginPath(); ctx.ellipse(42, 13, 10, 20, -0.15, 0, TAU); ctx.fill();
    // wet: a long sheen down the nose, a soft one on the cheek
    for (const [w, a, p] of [[1.7, 0.42, [6, -40, 26, -28, 41, -9]], [3, 0.12, [-30, -2, -10, -10, 8, -4]], [1, 0.3, [48, 6, 50, 16, 47, 26]]]) {
      ctx.strokeStyle = `rgba(214,170,132,${a})`; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[2], p[3], p[4], p[5]); ctx.stroke();
    }
    // the mouth
    ctx.strokeStyle = 'rgba(18,10,9,0.85)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(47, 29); ctx.quadraticCurveTo(38, 33, 28, 33); ctx.stroke();
    // the nostril: an open, wet comma, dark inside, glossy at its rim
    ctx.save(); ctx.translate(45, 7); ctx.rotate(0.35);
    ctx.fillStyle = '#0a0606'; ctx.beginPath(); ctx.ellipse(0, 0, 2.4, 5.4, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(190,160,150,0.55)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(0, 0, 3.6, 6.6, 0, -2.6, 0.4); ctx.stroke();
    ctx.fillStyle = 'rgba(200,190,182,0.85)'; ctx.beginPath(); ctx.arc(1, -3.6, 0.9, 0, TAU); ctx.fill();
    ctx.restore();
    // the eye: ordinary, dark, open, set high and back; a heavy lid, lashes
    const EX = -10, EYY = -22;
    ctx.fillStyle = '#0d0807'; ctx.beginPath(); ctx.ellipse(EX, EYY, 6, 4.4, 0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(84,56,44,0.8)'; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.strokeStyle = 'rgba(10,6,5,0.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(EX, EYY + 1.2, 7.6, 6.2, 0.2, 3.5, 5.95); ctx.stroke();
    ctx.lineWidth = 0.8; for (let k = 0; k < 4; k++) { const a = 3.8 + k * 0.45, x = EX + cos(a) * 7.6, y = EYY + 1.2 + sin(a) * 6.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cos(a) * 2.6, y + sin(a) * 2.6 + 0.8); ctx.stroke(); }
    ctx.fillStyle = 'rgba(140,122,108,0.6)'; ctx.beginPath(); ctx.arc(EX + 2, EYY - 1.6, 1, 0, TAU); ctx.fill();
    // the membrane, wiped back off the face: a veil over the poll, ear and
    // neck, its torn edge rolled, a little shadow where it lifts from the cheek
    const tear = [[-14, -98], [-12, -62], [-22, -46], [-19, -34], [-28, -16], [-25, 4], [-32, 22], [-28, 46], [-36, 98]];
    const edgeP = (o) => { ctx.beginPath(); tear.forEach(([x, y], k) => (k ? ctx.lineTo(x + o, y) : ctx.moveTo(x + o, y))); };
    ctx.fillStyle = 'rgba(150,92,46,0.42)'; edgeP(0); ctx.lineTo(-80, 98); ctx.lineTo(-80, -98); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2.2; edgeP(2.2); ctx.stroke();
    ctx.strokeStyle = 'rgba(206,168,130,0.55)'; ctx.lineWidth = 1.6; edgeP(0); ctx.stroke();
    ctx.strokeStyle = 'rgba(206,168,130,0.16)'; ctx.lineWidth = 0.8; edgeP(-8); ctx.stroke(); // a fold
    ctx.restore();
    // the first breath: a small soft puff of steam leaving the nostril, rising.
    // The brightest thing in the frame.
    ctx.save(); ctx.translate(S2.x, S2.y);
    for (const [x, y, r, a] of [[60, -26, 14, 0.24], [58, -12, 11, 0.45], [54, -1, 7.5, 0.75], [50, 5, 4, 1]]) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.45, `rgba(246,246,248,${a * 0.5})`); g.addColorStop(1, 'rgba(240,240,245,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // the origin flaw: still one pixel, a dim warm grey, still the lamp
  ctx.fillStyle = '#6a6156';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: the amber pixel the shards made — its glow is gone; the pixel stays
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(840, 905, 1, 1);
}
