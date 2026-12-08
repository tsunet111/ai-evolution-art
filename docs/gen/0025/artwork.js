// Generation 25 — the first hour after birth. Along the bottom only, a low
// band of wet, lodged turf, dark olive-grey, its ragged top fading into the
// black a hand-width above the hollow. The grass is a clock: flat inside the
// hollow, half risen round her older prints, still crushed and beaded with
// knocked-off dew at her newest. Her track no longer climbs out of the frame:
// six cloven prints swung long-short, left and right, the heading bending 6°
// a step, the last one short and turned 40° back toward the calf. Only her
// first print keeps the hollow's warmth; the rest are cool, read by dew. From
// the torn edge the calf's four splayed, faltering prints, with one pair of
// knee-dents where it fell, stop exactly one of her strides short.
//
// Generation 24 — where she lay. Beside the calf, toward the right, the
// ground is pressed into a soft kidney-shaped hollow the size of a lying
// cow: two folded-leg dents inside, its front lip scuffed and torn where she
// got up. Its floor still holds her warmth, a dull orange core cooling to
// grey at the rim, quieter than the calf's red edge; the calf's nearest flank
// and legs take a breath of that warmth. From the torn edge her prints climb
// up and right, five pressed cloven steps, each smaller and colder in one
// gradient (orange, brown, grey, black), each recess lit only along its
// lower lip by a hairline of cool grey; the last, black, is read against a
// faint charcoal sheen lifted near the right edge. The emptied sac, dimmed,
// lies just beside the hollow. Gen 23's red rings at the foot are gone.
//
// Generation 23 — exposed for the red. The calf stops playing the melody:
// it sinks to a near-black silhouette, readable mostly because it hides the
// hooks behind it, edged only where it faces the spiral by a thin red rim
// (muzzle, forehead, the neck's leading edge, the crest of the high rump),
// one red glint in its eye, the whorl a dark-red trace. Its bleat is re-timed
// in swung pairs — two close, a long gap, two fainter, then a late ghost
// note. High on the cord's vertical, above the hook ring, one cold pinpoint
// star, no brighter than the ash, which the raised muzzle misses. Along the
// bottom the unseen mother's prints walk right past the sac and off the edge,
// fading in the red falloff; only the last, wet one catches a glint.
//
// Generation 22 — the calf is recognised. It has left the sac: half risen as
// calves rise, hindquarters up on straight hind legs, front knees still down
// on the ground, head lifted, mouth open, standing on the vertical axis below
// the spiral. Its coat is the brightest thing here, warm light browns, cream
// muzzle and hooves; on its forehead a small darker whorl turns the same way
// as the red spiral; along its back an amber rim light no brighter than the
// sac's lip. The sac lies emptied, flat and crumpled at the foot, one hue
// from grey at its far edge to amber at the torn lip. Its first bleat rises
// as faint rod-blue rings that die just inside the spiral's outer loop, well
// short of the ash. The cord still hangs where it broke, faded grey: a loss
// kept on the books. The calf jack is written off.
//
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
  // ===== Gen 21 the sac came to rest at the foot; Gen 22 — the calf left it =====
  const BRK = DT + 2; // where the cord snapped: the old drop's neck
  const GND = 1040; // the ground the calf rises from
  const SL = 972, SRT = 1076, SBOT = 1074; // Gen 24: moved beside the hollow. the emptied sac: torn lip (left), far edge (right), its floor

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
  // Gen 22: the whole broken length fades toward grey, written down, still hanging
  const LIMP = 48; // a hand's length
  const GREY = [0.5, 0.48, 0.48];
  for (let y = RA.y; y < BRK; y += 0.5) {
    const f = smooth(BRK - LIMP, BRK, y), sag = 7 * f * f, amp = 3.2 * smooth(RA.y, RA.y + 24, y) * (1 + 0.45 * f);
    const dsat = 0.85 * smooth(RA.y, RA.y + 30, y); // it leaves the spiral red and greys within a finger's width
    for (let k = 0; k < 3; k++) {
      const ph = TAU * (y - RA.y) / (24 + 10 * f) + TAU * k / 3, z = sin(ph);
      const tint = (k < 2 ? RED : BLUE).map((c, q) => { const g = c + (GP[q] - c) * dsat; return g + (GREY[q] - g) * 0.8 * f; });
      dabRGB(AXX + sag + amp * cos(ph), y, 0.7, (0.5 + 0.3 * z) * (1 - 0.4 * f) * (1 - 0.3 * dsat) / 3.5, tint, xR, xG, xB);
      if (k === 0 && y % 3 === 0) dabRGB(AXX + sag, y, 5, 0.012 * (1 - 0.8 * f) * (1 - 0.5 * dsat), tint, xR, xG, xB);
    }
  }
  // the break: clean across, a few loose fibres hanging from it
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 2 + (hash(k, 21) - 0.5) * 1.3, l = 3 + 6 * hash(k, 42), bx = AXX + 7 + (k % 4 - 1.5) * 2.4, by = BRK - 1;
    for (let s = 0; s < l; s += 0.5) dabRGB(bx + cos(a) * s, by + sin(a) * s, 0.45, 0.04 * (1 - s / l), GREY, xR, xG, xB);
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
  // (Gen 21's resting sac, its veins and the calf's shadow through it: emptied, below)
  // Gen 20's ember, cooled: a small dull grey ash dot at the core
  for (let yy = floor(ly0 - 6); yy <= ly0 + 6; yy++) for (let xx = floor(lx0 - 6); xx <= lx0 + 6; xx++) {
    const d2 = (xx + 0.5 - lx0) ** 2 + (yy + 0.5 - ly0) ** 2, h = 0.9 * exp(-d2 / 5), j = (yy * W + xx) * 4;
    px[j] += (82 - px[j]) * h; px[j + 1] += (78 - px[j + 1]) * h; px[j + 2] += (74 - px[j + 2]) * h;
  }
  for (let j = 0; j < px.length; j += 4) for (let q = 0; q < 3; q++) px[j + q] = min(200, px[j + q]); // all held well below the breath
  // ===== Gen 24 — the hollow where she lay =====
  // A kidney: an ellipse pinched in on the calf's side, its front (toward the
  // track, upper right) broken into an irregular torn lip.
  const HC = { x: 888, y: 1004 }, HRX = 128, HRY = 42;
  const angD = (a, b) => { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
  const vn = (t) => { const i = floor(t), f = t - i, s = f * f * (3 - 2 * f); return hash(i, 313) * (1 - s) + hash(i + 1, 313) * s; }; // 1D value noise
  const hRho = (a) => 1 - 0.17 * exp(-(angD(a, -2.15) ** 2) / 0.3) // the kidney's pinch, on the calf's side
    + exp(-(angD(a, -0.5) ** 2) / 0.45) * (0.16 * vn(a * 15 + 40) + 0.07 * vn(a * 41) - 0.1); // the torn front
  const hollowQ = (x, y) => { const dx = (x - HC.x) / HRX, dy = (y - HC.y) / HRY; return hypot(dx, dy) / hRho(atan2(dy, dx)); };
  // the folded legs: two pressed dents, and the shallow print of a third
  const DENTS = [[-0.42, 0.18, 0.26, 0.11, 0.25, 1], [0.08, 0.36, 0.3, 0.1, -0.12, 0.9], [0.42, -0.12, 0.2, 0.09, 0.5, 0.5]];
  const CORE = [86, 38, 15], RIMG = [25, 24, 23], LIPC = [92, 98, 108];
  for (let yy = 930; yy < 1066; yy++) for (let xx = 730; xx < 1046; xx++) {
    const X = xx + 0.5, Y = yy + 0.5, dx = (X - HC.x) / HRX, dy = (Y - HC.y) / HRY, a = atan2(dy, dx);
    const q = hypot(dx, dy) / hRho(a), j = (yy * W + xx) * 4;
    const front = exp(-(angD(a, -0.5) ** 2) / 0.45);
    if (q < 1.2) {
      // the lit lower lip just outside the rim (the downhill side), broken on the torn front
      const lip = 0.5 * exp(-(((q - 1.025) / 0.016) ** 2)) * smooth(-0.1, 0.5, dy) * (1 - 0.8 * front);
      // scuffs: loose crumbs kicked out past the torn edge
      const crumb = q > 1 ? front * smooth(1.16, 1.0, q) * max(0, hash(xx >> 1, (yy >> 1) + 909) - 0.86) * 4 : 0;
      for (let k = 0; k < 3; k++) px[j + k] += LIPC[k] * 0.45 * lip + (k ? (k > 1 ? 30 : 40) : 52) * crumb;
    }
    if (q >= 1) continue;
    const inn = clamp01((1 - q) * HRY * 0.35);
    // the floor: dull orange at the core, cooling to grey at the rim
    const c = pow(smooth(1, 0.1, q), 1.2);
    // the wall: the upper inside lies in shadow, the lower inside a touch lit
    const wall = smooth(0.72, 1, q), sh = 1 - 0.55 * wall * smooth(0.25, -0.6, dy) + 0.15 * wall * smooth(0, 0.8, dy);
    let dent = 0, dLip = 0;
    for (const [ux, uy, ax, ay, rt, dp] of DENTS) {
      const ex = dx - ux, ey = (dy - uy) * HRY / HRX * 3.0, rx = ex * cos(rt) + ey * sin(rt), ry = -ex * sin(rt) + ey * cos(rt);
      const e = hypot(rx / ax, ry / (ay * 1.0));
      dent = max(dent, dp * smooth(1, 0.55, e));
      dLip = max(dLip, dp * exp(-(((e - 1.02) / 0.09) ** 2)) * smooth(0, 0.6, ry));
    }
    const tex = 0.88 + 0.12 * hash(xx >> 1, (yy >> 1) + 3131);
    const f = sh * (1 - 0.5 * dent) * tex;
    for (let k = 0; k < 3; k++) {
      const v = (RIMG[k] + (CORE[k] - RIMG[k]) * c) * f + LIPC[k] * 0.22 * dLip;
      px[j + k] = px[j + k] * (1 - inn) + v * inn;
    }
  }
  // ===== Gen 22 — the sac, emptied: a flat crumpled skin lying at the foot =====
  // One hue throughout, only its chroma changes: grey at the far edge, amber
  // at the torn lip by the calf. (Gen 21's veins, shadow and cut are gone.)
  const LIP = [204, 132, 60], LIPY = 0.3 * LIP[0] + 0.59 * LIP[1] + 0.11 * LIP[2];
  const sacTop = (x) => { const t = (x - SL) / (SRT - SL);
    return SBOT - 5 - 24 * pow(sin(Math.PI * clamp01(t * 1.25 + 0.04)), 0.6) * (1 - 0.55 * t) - 13 * exp(-(((x - SL - 7) / 8) ** 2)) // the lip, curled up
      + 3.2 * sin(x * 0.11 + 2 * sin(x * 0.031)) + 1.6 * sin(x * 0.29 + 1.3); };
  {
    for (let yy = 980; yy < H; yy++) for (let xx = SL - 4; xx <= SRT + 4; xx++) {
      const X = xx + 0.5, Y = yy + 0.5, t = clamp01((X - SL) / (SRT - SL)), top = sacTop(X);
      const bot = SBOT + 1.5 * sin(X * 0.07) - 3 * exp(-(((X - SRT) / 14) ** 2));
      const inn = clamp01(Y - top + 0.5) * clamp01(bot - Y + 0.5) * clamp01(X - SL + 0.5) * clamp01(SRT - X + 0.5);
      if (inn <= 0) continue;
      const j = (yy * W + xx) * 4, dTop = Y - top, h = (Y - top) / max(4, bot - top);
      // creases: folds across the skin, lit from above, shadowed beneath
      const fold = sin(X * 0.16 + 3.1 * sin(X * 0.027) + h * 2.2), ridge = 0.5 + 0.5 * fold;
      let lum = (26 + 26 * ridge) * (1 - 0.45 * h) * (0.9 + 0.1 * hash(xx >> 1, (yy >> 1) + 2222));
      lum += 44 * exp(-(((dTop - 1.2) / 1.3) ** 2)) * (0.6 + 0.4 * ridge); // the upper edge catches light
      const c = pow(1 - t, 1.3); // chroma: amber at the lip, grey far off
      // the torn lip: a rolled amber edge, the brightest of the sac
      const lip = min(1, exp(-(((dTop - 1.6) / 2.2) ** 2)) * exp(-(((X - SL) / 26) ** 2)) + 0.7 * exp(-(((X - SL - 2) / 2.6) ** 2)));
      lum = lum + (LIPY - lum) * lip;
      const cc = c + (1 - c) * lip;
      for (let q = 0; q < 3; q++) { const v = 0.6 * lum * ((1 - cc) + cc * LIP[q] / LIPY); px[j + q] = px[j + q] * (1 - inn) + v * inn; }
    }
  }
  ctx.putImageData(img, 0, 0);

  // (Gen 21's calf jack: written off, gone without a trace)

  // (Gen 23's red rings along the foot: gone)
  const SPC = { x: lx0, y: ly0 };
  const redAt = (x, y) => 0.42 * exp(-max(0, hypot(x - SPC.x, y - SPC.y) - 420) / 260); // the red falloff
  // ===== Gen 24 — a faint charcoal sheen lifted near the right edge =====
  {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(1085, 820, 0, 1085, 820, 250);
    g.addColorStop(0, 'rgba(24,24,27,1)'); g.addColorStop(0.5, 'rgba(12,12,14,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = g; ctx.fillRect(830, 560, 250, 520); ctx.restore();
  }
  // ===== Gen 25 — the first hour: wet lodged turf, her bending walk, the calf's four steps =====
  // (Gen 24's straight climb out of the frame is gone.) Ground units are
  // screen units with y unforeshortened; FS lays them onto the screen.
  {
    const FS = 0.8, G = (x, y) => [x, y / FS];
    // her walk: strides swung long-short at 58%, the heading bending 6° each step
    const PAIR = 64, LONG = PAIR * 0.58, SHORT = PAIR - LONG, LAT = 22;
    let [gx, gy] = G(1032, 942), hd = -100 * deg;
    const MP = [];
    for (let k = 0; k < 6; k++) {
      const side = k % 2 ? 1 : -1, qx = gx - sin(hd) * LAT * side, qy = gy + cos(hd) * LAT * side;
      MP.push({ gx: qx, gy: qy, x: qx, y: qy * FS, h: k === 5 ? hd - 40 * deg : hd, dir: hd, side }); // the last turns back toward the calf
      const s = k === 4 ? SHORT * 0.62 : k % 2 ? SHORT : LONG;
      gx += cos(hd) * s; gy += sin(hd) * s; hd += 6 * deg;
    }
    // the calf's four steps: from the torn edge toward her first print, one of her strides short
    const C0 = G(915, 963), ux0 = MP[0].gx - C0[0], uy0 = MP[0].gy - C0[1], ul = hypot(ux0, uy0), ux = ux0 / ul, uy = uy0 / ul;
    const RUN = ul - LONG, CF = [0, 0.24, 0.67, 1], CL = [3, -4.5, 5, -2], CS = [3.3, 4, 3, 3.7];
    const CP = CF.map((f, k) => ({ gx: C0[0] + ux * RUN * f - uy * CL[k], gy: C0[1] + uy * RUN * f + ux * CL[k] }));
    const kf = 0.45, KD = [-5.5, 5.5].map((o) => ({ gx: C0[0] + ux * RUN * kf - uy * o, gy: C0[1] + uy * RUN * kf + ux * o })); // where it fell
    // --- the turf: short blades, never taller than the calf's fetlocks
    const T = (x) => 897 - 104 * smooth(880, 1010, x) + 14 * vn(x / 23 + 7) + 7 * vn(x / 6.5 + 91);
    const dew = [];
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 0.9;
    for (let n = 0; n < 16000; n++) {
      const x = random() * W, t0 = T(x), y = t0 + random() * (H + 6 - t0);
      if (x > SL - 2 && x < SRT + 2 && y > sacTop(x) - 1) continue; // the sac lies over it
      const fade = smooth(t0, t0 + 50, y), q = hollowQ(x, y);
      if (fade < 0.02 || (q < 1 && random() < 0.55)) continue;
      const bx = x, by = y / FS;
      // lodged: most stalks bowed over by wet and weight, a few still upright
      let rise = 0.4 + 0.45 * random(), lx = (random() - 0.5) * 1.6 + 0.35, ly = (random() - 0.5) * 0.6;
      // the clock: half risen round her older prints, crushed flat at her newest
      for (let k = 0; k < 6; k++) {
        const w = exp(-((bx - MP[k].gx) ** 2 + (by - MP[k].gy) ** 2) / 420);
        rise += ((k === 5 ? 0.03 : 0.62 - 0.05 * k) - rise) * w;
      }
      // between her prints the stalks lean forward along her path
      for (let k = 0; k < 5; k++) {
        const A = MP[k], B = MP[k + 1], sx = B.gx - A.gx, sy = B.gy - A.gy, sl = sx * sx + sy * sy;
        const t = clamp01(((bx - A.gx) * sx + (by - A.gy) * sy) / sl), d = hypot(bx - A.gx - sx * t, by - A.gy - sy * t);
        const w = exp(-((d / 15) ** 2)) * 0.9;
        lx += (cos(A.dir) * 1.3 - lx) * w; ly += (sin(A.dir) * 1.3 - ly) * w; rise -= 0.3 * w;
      }
      // round the knee-dents they splay every way; the calf's prints press a little
      for (const K of KD) { const ex = bx - K.gx, ey = by - K.gy, d = hypot(ex, ey) + 0.01, w = exp(-((d / 11) ** 2));
        lx += (ex / d * 1.2 - lx) * w; ly += (ey / d * 1.2 - ly) * w; rise *= 1 - 0.75 * w; }
      for (const C of CP) rise *= 1 - 0.5 * exp(-((bx - C.gx) ** 2 + (by - C.gy) ** 2) / 50);
      // inside the hollow: fully lodged, lying round its curve
      if (q < 1.08) { const w = smooth(1.08, 0.9, q), dx = (x - HC.x) / HRX, dy = (y - HC.y) / HRY, d = hypot(dx, dy) + 0.01;
        rise *= 1 - w; lx += (-dy / d - lx) * w; ly += (dx / d - ly) * w; }
      rise = clamp01(rise);
      const h = 3 + 7 * random(), fl = 0.25 + 0.75 * (1 - rise), wet = q < 1 ? 0.4 : 0.7 + 0.3 * rise;
      const tx = x + lx * h * fl, ty = y - h * rise + ly * h * fl * FS, g = (0.75 + 0.5 * random()) * wet;
      ctx.strokeStyle = `rgba(${36 * g | 0},${41 * g | 0},${32 * g | 0},${(q < 1 ? 0.3 : 0.46) * fade * (0.6 + 0.4 * rise)})`;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lx * h * fl * 0.2, y - h * rise * 0.75, tx, ty); ctx.stroke();
      if (rise > 0.35 && q > 1 && random() < 0.03 * fade) dew.push([tx, ty, 0.25 + 0.3 * rise]); // dew re-formed on standing tips
    }
    ctx.restore();
    // a print: two claws, foreshortened onto the ground
    const claw = (s) => { ctx.beginPath(); ctx.moveTo(-15, s * 2.2); ctx.bezierCurveTo(-15, s * 15, 6, s * 16, 16, s * 3);
      ctx.quadraticCurveTo(4, s * 1.2, -15, s * 2.2); ctx.closePath(); };
    const print = (x, y, ang, L, col, lipA, splay = 0) => {
      const place = (s, oy) => { ctx.save(); ctx.translate(x, y + oy); ctx.scale(1, FS); ctx.rotate(ang + s * splay); ctx.scale(L / 15, L / 19); };
      for (const s of [-1, 1]) {
        place(s, 1.3); claw(s); ctx.fillStyle = `rgba(112,120,132,${lipA})`; ctx.fill(); ctx.restore(); // the cool lower lip
        place(s, -1); claw(s); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.restore(); // the upper wall
        place(s, 0); claw(s);
        const f = ctx.createLinearGradient(-15, 0, 16, 0);
        f.addColorStop(0, `rgb(${col.map((v) => v * 0.8 | 0)})`); f.addColorStop(1, `rgb(${col.map((v) => v * 0.5 | 0)})`);
        ctx.fillStyle = f; ctx.fill();
        if (col[0] < 40) { ctx.beginPath(); ctx.ellipse(-4, s * 9, 5, 1.4, 0.1 * s, 0, TAU); ctx.fillStyle = 'rgba(96,108,124,0.1)'; ctx.fill(); } // wet sheen on the floor
        ctx.restore();
      }
    };
    const dot = (x, y, r, a) => { ctx.beginPath(); ctx.arc(x, y + 0.7, r, 0, TAU); ctx.fillStyle = `rgba(0,0,0,${a * 0.6})`; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = `rgba(168,182,198,${a})`; ctx.fill(); };
    for (let k = 0; k < 6; k++) {
      const p = MP[k], warm = k === 0, col = warm ? [74, 34, 14] : [13, 15, 18];
      if (warm) { // only her first print still holds the hollow's warmth
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 30);
        g.addColorStop(0, `rgba(${col},0.22)`); g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g; ctx.fillRect(p.x - 34, p.y - 34, 68, 68);
      }
      print(p.x, p.y, p.h + p.side * 0.06, k === 5 ? 13.5 : 17, col, warm ? 0.42 : 0.34);
      // dew-timed: fine re-formed specks round the older prints; beads knocked off at the newest
      const n = k === 5 ? 18 : 4 + 3 * (4 - k);
      for (let i = 0; i < n; i++) {
        const a = random() * TAU, r = k === 5 ? 3 + 15 * random() : 12 + 12 * random();
        k === 5 ? dot(p.x + cos(a) * r, p.y + sin(a) * r * FS, 0.6 + 0.7 * random(), 0.45 + 0.3 * random())
          : dew.push([p.x + cos(a) * r, p.y + sin(a) * r * FS, 0.18 + 0.12 * (4 - k) / 4]);
      }
    }
    // the calf's prints: tiny, splayed, uneven, all facing her turned-back last print
    const ML = MP[5];
    CP.forEach((c, k) => print(c.gx, c.gy * FS, atan2(ML.gy - c.gy, ML.gx - c.gx) + [0.12, -0.2, 0.25, -0.05][k], CS[k], [11, 12, 14], 0.3, 0.28 + 0.07 * k));
    for (const K of KD) { // the knee-dents: two round pressed hollows side by side
      const x = K.gx, y = K.gy * FS;
      ctx.beginPath(); ctx.ellipse(x, y + 1.2, 5.2, 3.4, 0, 0, TAU); ctx.fillStyle = 'rgba(112,120,132,0.35)'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y, 5, 3.1, 0, 0, TAU); ctx.fillStyle = 'rgba(6,7,8,0.85)'; ctx.fill();
    }
    for (const [x, y, a] of dew) { ctx.fillStyle = `rgba(160,174,190,${a})`; ctx.fillRect(x - 0.5, y - 0.5, 1, 1); }
  }

  // ===== Gen 22 — the calf, half risen, on the axis below the spiral =====
  // Hind end up first, as calves rise: hind legs straight, front knees still
  // folded on the ground, head lifted, mouth open. It faces left, away from
  // the sac it has left. Local frame: x from the axis, y up from the ground.
  // Gen 23: exposed only for the spiral. The coat is gone to near-black; the
  // shapes below are now laid down as a mask, then filled with the dark and
  // rim-lit from the spiral's side alone.
  {
    const SCL = 1.15, P = (x, y) => [AXX + x * SCL, GND + y * SCL];
    // a smooth closed shape through points (midpoint quadratics), in any frame
    const curve = (Q, close = true) => { const n = Q.length; ctx.beginPath();
      if (!close) { ctx.moveTo(Q[0][0], Q[0][1]); for (let k = 1; k < n - 1; k++) ctx.quadraticCurveTo(Q[k][0], Q[k][1], (Q[k][0] + Q[k + 1][0]) / 2, (Q[k][1] + Q[k + 1][1]) / 2); ctx.lineTo(Q[n - 1][0], Q[n - 1][1]); return; }
      ctx.moveTo((Q[n - 1][0] + Q[0][0]) / 2, (Q[n - 1][1] + Q[0][1]) / 2);
      for (let k = 0; k < n; k++) { const a = Q[k], b = Q[(k + 1) % n]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
      ctx.closePath(); };
    const blob = (pts, close) => curve(pts.map(([x, y]) => P(x, y)), close);
    const grad = (g, stops) => { stops.forEach(([o, s]) => g.addColorStop(o, s)); return g; };
    const rad = (x, y, r, stops) => { const [a, b] = P(x, y); return grad(ctx.createRadialGradient(a, b, 0, a, b, r * SCL), stops); };
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // a soft contact shadow on the ground under it
    ctx.fillStyle = rad(0, 2, 150, [[0, 'rgba(0,0,0,0.6)'], [1, 'rgba(0,0,0,0)']]);
    ctx.save(); ctx.translate(AXX, GND + 2); ctx.scale(1, 0.1); ctx.beginPath(); ctx.arc(0, 0, 160, 0, TAU); ctx.restore(); ctx.fill();

    // the head's own frame (u along the head toward the muzzle, v = the jaw side)
    const th = Math.PI + 20 * deg, Ux = cos(th), Uy = sin(th), HS = 1.2 * SCL;
    const [PX, PY] = P(-84, -240); // the poll
    const hp = (u, v) => [PX + HS * (u * Ux + v * Uy), PY + HS * (u * Uy - v * Ux)];
    const hblob = (pts, close) => curve(pts.map(([u, v]) => hp(u, v)), close);

    // the same body as Gen 22, part by part
    const FARH = [[50, -176], [42, -122], [56, -84], [62, -60], [64, -14], [61, -2], [76, -2], [76, -14], [74, -60], [84, -76], [82, -104], [90, -152], [92, -186]];
    const FARF = [[-56, -74], [-70, -44], [-76, -12], [-70, -2], [-34, -1], [-26, -8], [-34, -12], [-60, -14], [-52, -44], [-40, -68]];
    const BODY = [[108, -192], [96, -208], [60, -202], [20, -190], [-20, -176], [-50, -168], [-78, -150], [-94, -118], [-92, -84], [-76, -62], [-40, -66], [0, -80], [40, -98], [62, -116], [100, -140], [114, -170]];
    const HL = [[64, -192], [50, -126], [64, -86], [74, -64], [76, -14], [73, -3], [91, -3], [90, -14], [88, -60], [100, -74], [98, -104], [110, -150], [110, -186]];
    const NECK = [[-30, -180], [-52, -206], [-70, -226], [-86, -240], [-112, -228], [-120, -200], [-112, -160], [-98, -118], [-74, -140], [-50, -160]];
    const FL = [[-62, -78], [-78, -50], [-90, -16], [-92, -4], [-84, 0], [-46, 0], [-36, -4], [-44, -11], [-74, -12], [-72, -22], [-60, -48], [-44, -72]];
    const HOOVES = [[[59, -5], [60, 1], [78, 1], [77, -6]], [[71, -6], [72, 1], [93, 1], [92, -7]], [[-48, -8], [-30, -9], [-24, -3], [-32, 1], [-48, 1]]];
    const HEAD = [[-6, -14], [10, -20], [30, -19], [50, -14], [64, -9], [72, -4], [76, 3], [74, 9], [66, 11], [58, 12], [66, 15], [64, 21], [48, 26], [26, 30], [6, 28], [-8, 18], [-10, 2]];
    const EAR = [[4, -6], [-10, -17], [-32, -21], [-42, -13], [-28, -3], [-4, 5]];

    // --- the mask: the silhouette laid down in pure blue over a snapshot
    const BX0 = 470, BY0 = 680, BW = 420, BH = 380;
    const before = ctx.getImageData(BX0, BY0, BW, BH), b0 = before.data;
    ctx.fillStyle = '#0000ff';
    for (const S of [FARH, FARF, BODY, HL, NECK, FL]) { blob(S); ctx.fill(); }
    for (const S of HOOVES) { blob(S); ctx.fill(); }
    hblob(HEAD); ctx.fill(); hblob(EAR); ctx.fill();
    const after = ctx.getImageData(BX0, BY0, BW, BH), a0 = after.data;
    const MK = new Float32Array(BW * BH);
    for (let i = 0; i < BW * BH; i++) { const o = b0[i * 4 + 2]; MK[i] = o >= 255 ? 0 : clamp01((a0[i * 4 + 2] - o) / (255 - o)); }
    const mAt = (x, y) => { const xi = Math.round(x), yi = Math.round(y);
      return xi < 0 || yi < 0 || xi >= BW || yi >= BH ? 0 : MK[yi * BW + xi]; };
    // --- fill: near-black, barely above the ground; then the red rim, only
    // where the edge's outside lies toward the spiral, only on the upper body
    const RIM = [226, 44, 30];
    for (let yy = 0; yy < BH; yy++) for (let xx = 0; xx < BW; xx++) {
      const i = yy * BW + xx, a = MK[i], j = i * 4; if (a <= 0) continue;
      const X = BX0 + xx + 0.5, Y = BY0 + yy + 0.5;
      const sh = 0.85 + 0.15 * hash(xx >> 2, (yy >> 2) + 4242); // a breath of texture in the dark
      let R = 11 * sh, G = 8 * sh, B = 7 * sh;
      let lx = SPC.x - X, ly = SPC.y - Y; const ll = hypot(lx, ly); lx /= ll; ly /= ll;
      const out = max(1 - mAt(xx + lx, yy + ly), 0.62 * (1 - mAt(xx + 2 * lx, yy + 2 * ly)), 0.3 * (1 - mAt(xx + 3 * lx, yy + 3 * ly)));
      const upper = 1 - smooth(866, 902, Y); // muzzle, brow, neck front, rump crest; not the legs
      const rim = 0.62 * out * upper * min(1, redAt(X, Y) / 0.42 + 0.25);
      R += RIM[0] * rim; G += RIM[1] * rim; B += RIM[2] * rim;
      // Gen 24: a breath of the hollow's warmth, conducted into the near flank and legs
      const hw = exp(-max(0, hollowQ(X, Y) - 0.85) * 3.2) * smooth(AXX + 10, AXX + 95, X) * smooth(860, 930, Y) * 0.9;
      R += 30 * hw; G += 12 * hw; B += 4 * hw;
      b0[j] = b0[j] * (1 - a) + R * a; b0[j + 1] = b0[j + 1] * (1 - a) + G * a; b0[j + 2] = b0[j + 2] * (1 - a) + B * a;
    }
    ctx.putImageData(before, BX0, BY0);

    // the open mouth, a shade darker than the dark
    ctx.fillStyle = 'rgba(3,1,1,0.9)'; hblob([[74, 10], [66, 11.5], [52, 13.5], [66, 16.5], [72, 14]]); ctx.fill();
    // the eye: unseen, but for one small red glint off the spiral
    const [ex_, ey_] = hp(28, -4);
    ctx.fillStyle = 'rgba(236,62,40,0.9)'; ctx.beginPath(); ctx.arc(ex_ - 1.6, ey_ - 1.6, 1.1, 0, TAU); ctx.fill();
    // the forehead whorl survives as a faint dark-red trace, turning as the spiral turns
    const [wx, wy] = hp(13, -10);
    ctx.strokeStyle = 'rgba(70,14,10,0.5)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let a = 0; a <= 2.3 * TAU; a += 0.08) { const r = 0.6 + 6.6 * a / (2.3 * TAU), x = wx + cos(a - 1.2) * r, y = wy + sin(a - 1.2) * r * 0.9; a ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.restore();

    // ===== the bleat: faint rod-blue arcs rising straight up from the mouth =====
    // Gen 23: swung, not even — two close, a long gap, two fainter, and the
    // last one late and nearly gone: a ghost note just below the lowest loop.
    const [mx, my] = hp(70, 13), LAST = 664;
    const BEATS = [[0, 0.42], [0.11, 0.36], [0.5, 0.2], [0.6, 0.15], [1, 0.045]];
    for (const [f, al] of BEATS) {
      const r = 7 + 22 * f, ccy = my - 16 - (my - 16 - LAST) * f, spread = 0.95 - 0.15 * f;
      ctx.strokeStyle = `rgba(63,111,102,${al})`; ctx.lineWidth = 1.3 - 0.5 * f;
      ctx.beginPath(); ctx.arc(mx, ccy, r, -Math.PI / 2 - spread, -Math.PI / 2 + spread); ctx.stroke();
    }
  }

  // ===== Gen 23 — one cold star, on the cord's vertical, above the hook ring =====
  // Smaller than the ash and no brighter; it is not where the muzzle points.
  {
    const sx = Math.round(AXX - 0.5), sy = 46, star = [68, 77, 92], sd = ctx.getImageData(sx - 1, sy - 1, 3, 3), d = sd.data;
    for (let k = 0; k < 9; k++) { const w = k === 4 ? 1 : (k % 2 ? 0.28 : 0.08);
      for (let q = 0; q < 3; q++) d[k * 4 + q] += (star[q] - d[k * 4 + q]) * w; }
    ctx.putImageData(sd, sx - 1, sy - 1);
  }

  // the origin flaw: still one pixel, a dim warm grey, still the lamp
  ctx.fillStyle = '#6a6156';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: the amber pixel the shards made — its glow is gone; the pixel stays
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(840, 905, 1, 1);
}
