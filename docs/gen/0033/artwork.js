// Generation 33 — the koji dims and draws back from the calf's breath in a
// ragged bare crescent, uncovering the pit and the last two prints. A faint
// amber breath at the muzzle turns the five nearest bottom hooks toward it,
// by graded steps; the third does not turn. Gen 32's hook relaxes halfway.
//
// Lineage: 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
// 24 hollow; 22 calf; 21 birth; 17 delivery; 15 spiral; 13 egg; 12 pin; 10 ghost;
// 7 orbit; 5 amber; 4 mirror; 2 eclipse; 1 dot.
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
function buildMark(x, y, R, tailAng, tailLen, hook, jit, bend = 0, wt = 1) { // Gen 28: wt, a heavier stroke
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
  const sg = (1.2 - 0.5 * t) * wt, am = 0.3 * (1 - 0.35 * t) * wt;
  dab(body, px, py, sg, am);
  dab(tailB, px, py, sg, am);
 }
 return [px, py]; // Gen 33: the tip
}

// Light the mark from the lamp: bright rim on the side facing it.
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

// == the twins' seat, frozen where Gen 12 left it
const Ah = { x: 596.8, y: 765.4, R: 6.4, tl: 28.9, jit: [0, 1, 2, 3, 4, 5, 6, 7].map(() => random()) };
const Bh = { x: 643.9, y: 751.6 };
let ex = Bh.x - Ah.x, ey = Bh.y - Ah.y;
const dT = hypot(ex, ey); ex /= dT; ey /= dT;
const Hf = Ah, SINK = 44;
// Line frame: t along the old line, c across it.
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

// == Gen 15 — the spiral strings
// A field round the red point, turned clockwise, winding harder far out.
const pitchAt = (d) => 0.2 + 0.85 * smooth(480, 800, d);
const spiralDir = (x, y) => {
 const rx = x - PIN.x, ry = y - PIN.y, d = hypot(rx, ry) || 1, a = rx / d, b = ry / d, p = pitchAt(d);
 let dx = a - p * b, dy = b + p * a;
 // Gen 18: the flow parts round the snout
 const sx = x - SNP.x, sy = y - SNP.y, sd = hypot(sx, sy) || 1;
 if (sd < 260) { const k = 1.4 * (46 / max(sd, 30)) ** 2; dx += sx / sd * k; dy += sy / sd * k; }
 const n = hypot(dx, dy);
 return [dx / n, dy / n];
};
const DANG = 25 * deg, DX = cos(DANG), DY = sin(DANG); // the dissenter's outflow, to the open black
// Walk one string from a hook (o.lean: bend out and fade).
function castSpiral(bx, by, R, L, strength, tint, o = {}) {
 let [fx, fy] = spiralDir(bx, by);
 let x = bx + fx * R * 1.1, y = by + fy * R * 1.1, step = 0;
 for (let s = R * 1.1; s < L; s += 0.5, step++) {
  const t = s / L;
  [fx, fy] = spiralDir(x, y);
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
  const m = 0.85 * smooth(85, 260, d), br = 1 - m * (0.5 - 0.5 * sin(5e-5 * d * d));
  const I = o.str * br * fade * pow(1 - t, 0.7) * smooth(0, 0.04, t);
  dabRGB(x - fy * disp, y + fx * disp, 0.65, I / 3.26, tint, stR, stG, stB);
 }
}

// Gen 9: the uncaused penumbra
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

// == Gen 13 — the egg: narrow end at the pin, blunt end at the top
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

// Gen 14: one even module; the top seat is the mortise.
const M = sEnd[0] / Math.round(sEnd[0] / 34);
const ring = [];
for (let h = 0; h < 2; h++) {
 const n = floor(sEnd[h] / M + 0.25);
 for (let j = 1; j <= n; j++) ring.push({ h, s: j * M, k: n - j }); // k: steps from the arch (0 = nearest)
}
const apex = egg(Math.PI);
const sPinH = [half[0][NE].s, half[1][NE].s], sMax = max(sPinH[0], sPinH[1]);

// == Gen 17 — the passage (now only where the ring gives way)
const Pc = { x: 645, y: 826 }, ROPEN = 98;
// Gen 18's spiral thread, 1.5 turns out of the core; RA, its outermost reach,
// is where Gen 19's rope dropped: Gen 20's vertical axis.
const SP = [], NT = 1400;
for (let k = 0; k <= NT; k++) {
 const f = k / NT, Eg = egg(-3 * Math.PI * (1 - f)), dx = Eg.x - lx0, dy = Eg.y - ly0, dl = hypot(dx, dy);
 const rr = 53 + (0.9 * dl - 53) * pow(f, 1.25);
 SP.push({ x: lx0 + dx / dl * rr, y: ly0 + dy / dl * rr });
}
let KC = 1100; while (SP[KC + 1].x >= SP[KC].x) KC++;
const RA = SP[KC], AXX = RA.x;
// == Gen 20 — the pendant drop; Gen 21: only the gap it left in the ring
// Height HD from the neck at DT; dropW: half-width at t.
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
const SNP = { x: 715, y: 894 }; // Gen 18's snout
// == Gen 21 the sac came to rest at the foot; Gen 22 — the calf left it
const BRK = DT + 2; // where the cord snapped: the old drop's neck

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

// --- the ring, drawn on its seats
const warm = [1.0, 0.955, 0.86], deepRed = [1.0, 0.24, 0.18], RED_STEPS = 9;
// Gen 32: the lowest drawn hook of the right arm will turn to the calf
let TURN = null;
for (const o of ring) { const p = atS(o.h, o.s);
 if (!(o.h === 1 && o.k === 0) && hypot(p.x - Pc.x, p.y - Pc.y) >= ROPEN && sacQ(p.x, p.y) >= 1.3 && p.x > 650 && (!TURN || p.y > TURN.y)) TURN = { o, y: p.y }; }
// Gen 33: the breath at the muzzle (the calf's hp(76, 3)); the five drawn
// bottom hooks nearest it turn by graded steps, the third not at all
const MZP = { x: 836, y: 1000 }, KOJ = { x: 1010, y: 870 }, amb = F32(), cool = F32();
const FIVE = ring.filter((o) => { const p = atS(o.h, o.s); return o.h === 0 && hypot(p.x - Pc.x, p.y - Pc.y) >= ROPEN && sacQ(p.x, p.y) >= 1.3; })
 .map((o) => { const p = atS(o.h, o.s); return [hypot(p.x - MZP.x, p.y - MZP.y), o]; }).sort((a, b) => a[0] - b[0]).slice(0, 5).map((a) => a[1]);
const TURNS = [60, 40, 0, 18, 12], TIPS = [1, 0.85, 0, 0.7, 0.55]; let TIP0;
for (const sct of ring) {
 const p = atS(sct.h, sct.s);
 const dis = sct.h === 1 && sct.k === 0; // Gen 15's dissenter, gone
 // Gen 17: the passage takes the nearest (draws kept)
 if (dis || hypot(p.x - Pc.x, p.y - Pc.y) < ROPEN || sacQ(p.x, p.y) < 1.3) { random(); for (let q = 0; q < 8; q++) random(); continue; } // Gen 20: and round the drop
 const { x, y } = p;
 const far = 0.5 + 0.5 * (1 - smooth(160, 620, hypot(x - Pc.x, y - Pc.y))); // Gen 17: far hooks dim
 const prox = clamp01(1 - (sPinH[sct.h] - sct.s) / sMax); // 0 far at the top .. ~1 at the arch
 const phi = atan2(y - ly0, x - lx0), r = hypot(x - lx0, y - ly0);
 const up = max(0, -cos(phi));
 // Gen 28: the last hook each side of the open gap is a gatepost, heavier
 const gate = sct.h ? sct.k === 5 : sct.k === 1;
 const R = (6.9 + random() * 0.6 - 1.2 * prox) * (gate ? 1.3 : 1);
 // the stem leans along the spiral string (Gen 15)
 const dPn = hypot(x - PIN.x, y - PIN.y), sd = spiralDir(x, y);
 let stem = atan2(0.6 * p.ny + 0.4 * sd[1], 0.6 * p.nx + 0.4 * sd[0]);
 // Gen 18: the hooks by the exit lean toward the snout
 const dSn = hypot(SNP.x - x, SNP.y - y), lw = 0.6 * (1 - smooth(120, 260, dSn));
 if (lw > 0) stem += wrapA(atan2(SNP.y - y, SNP.x - x) - stem) * lw;
 if (gate) { const m = ring.find((o) => o.h !== sct.h && o.k === (sct.h ? 1 : 5)), q = atS(m.h, m.s); // and turns to face its mate
  stem += wrapA(atan2(q.y - y, q.x - x) - stem) * 0.8; }
 // the curl winds inward, harder near the red
 const cr = cos(stem) * (C0.y - y) - sin(stem) * (C0.x - x);
 const hook = (cr >= 0 ? 1 : -1) * (3 + 117 * pow(prox, 1.6)) * deg;
 if (sct === TURN.o) stem -= TAU / 8; // Gen 32 turned it a quarter; Gen 33: relaxed halfway back
 const rk = FIVE.indexOf(sct), deaf = rk === 2; // Gen 33: rank toward the breath; the third, unresponsive
 if (rk >= 0) { const dA = wrapA(atan2(MZP.y - y, MZP.x - x) - stem); stem += Math.sign(dA) * min(abs(dA), TURNS[rk] * deg); }
 const cut = sct.s < 1.5 * M; // Gen 19: the two beside the notch, cut short
 const tl = (18 + 6 * prox) * (cut ? 0.5 : 1);
 const jit = []; for (let q = 0; q < 8; q++) jit.push(random());
 const L = min(290, 34 + 0.36 * dPn);
 // the red fade, in counted steps: deep at the arch, none at the top
 const f = max(0, 1 - sct.k / RED_STEPS);
 const tint = warm.map((w, q) => w + (deepRed[q] - w) * 0.85 * f);
 const tip = buildMark(x, y, R, stem, tl * (gate ? 1.1 : 1), hook, jit, 0, gate ? 1.5 : 1);
 const dk = deaf ? 0.3 : 1; // the deaf one stays dark
 if (f > 0) redRim(x, y, R * 2 + tl + 4, 0.42 * f * dk);
 if (rk >= 0 && !deaf) { // warm only on the inner tip, facing the breath; the nearest brightest
  redRim(tip[0], tip[1], 4, TIPS[rk], amb, MZP);
  const tx = MZP.x - tip[0], ty = MZP.y - tip[1], tn = hypot(tx, ty);
  dab(amb, tip[0] + tx / tn, tip[1] + ty / tn, 1, 0.6 * TIPS[rk]); if (!rk) TIP0 = tip;
 }
 if (deaf || sct === TURN.o) redRim(x, y, R * 2 + tl + 4, deaf ? 0.55 : 0.25, cool, KOJ); // cool koji fill only
 dab(bloom, x - cos(phi) * R * 0.7, y - sin(phi) * R * 0.7, 11, far * 0.71 * (0.09 + 0.05 * up) * (1 - 0.6 * f) * dk);
 shadeMark(x, y, R, { reach: 34, ref: 0.95 * r, base: 0.05, bodyK: 0.55, rimK: 0.78, tailK: 0.22,
  gain: far * 0.71 * (0.95 - 0.25 * prox) * (1 + 0.15 * f) * (deaf ? 0.4 : 1), max: 0.65, tint });
 // Gen 15: the string, warm far off, red near the arch
 const sTint = warm.map((w, q) => w + (deepRed[q] - w) * min(1, 1.2 * f));
 if (cut) { // no string now: a loose end dangles from the stub, frayed
  let a = stem, X = x + cos(stem) * (R * 0.6 + tl), Y = y + sin(stem) * (R * 0.6 + tl);
  for (let s = 0; s < 28; s += 0.5) { a += wrapA(Math.PI / 2 - a) * 0.05; X += cos(a) * 0.5; Y += sin(a) * 0.5; dabRGB(X, Y, 0.6, 0.05 * (1 - s / 34), sTint, stR, stG, stB); }
  for (const o of [-0.6, 0.5]) for (let s = 0; s < 4; s += 0.5) dabRGB(X + cos(a + o) * s, Y + sin(a + o) * s, 0.5, 0.025, sTint, stR, stG, stB);
 }
 else if (sct.h === 1 && sct.k <= 3) castSpiral(x, y, R, L, 0.9, sTint, { lean: [0, 0.62, 0.44, 0.26][sct.k], str: 0.09 * far });
 else castSpiral(x, y, R, L, 0.9, sTint, { str: 0.085 * far });
}

// == Gen 18 thread; 19 rope; 20 cord; 21 snapped
// Two red strands and a blue, broken at BRK; the blue runs back to the notch.
const RED = [1.0, 0.2, 0.12], BLUE = [0.32, 0.52, 1.0], GP = [0.62, 0.46, 0.47], stc = F32();
const qb = (A, C, B, n = 90) => Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = 1 - t;
 return { x: s * s * A.x + 2 * t * s * C.x + t * t * B.x, y: s * s * A.y + 2 * t * s * C.y + t * t * B.y }; });
const plen = (P) => { let l = 0; for (let k = 1; k < P.length; k++) l += hypot(P[k].x - P[k - 1].x, P[k].y - P[k - 1].y); return l; };
// lay a strand along polyline P
function strand(P, tint, I, off = () => 0, gw = 0.006) {
 const Lt = plen(P);
 for (let k = 1, s = 0, f = 0; k < P.length; k++) {
  const a = P[k - 1], b = P[k], l = hypot(b.x - a.x, b.y - a.y) || 1e-6, nx = (a.y - b.y) / l, ny = (b.x - a.x) / l;
  for (; f < l; f += 0.5, s += 0.5) {
   const x = a.x + (b.x - a.x) * f / l, y = a.y + (b.y - a.y) * f / l, o = off(s, s / Lt), i = I(s / Lt);
   dabRGB(x + nx * o, y + ny * o, 0.7, i / 3.5, tint, xR, xG, xB);
   if (s % 3 === 0) dabRGB(x, y, 5, gw * i, tint, xR, xG, xB); // its faint glow
  }
  f -= l;
 }
}
// red: out of the core, round the spiral
const L0 = { x: lx0, y: ly0 }, t0x = SP[6].x - SP[0].x, t0y = SP[6].y - SP[0].y, t0 = hypot(t0x, t0y);
const redP = [...qb(L0, { x: SP[0].x - t0x / t0 * 30, y: SP[0].y - t0y / t0 * 30 }, SP[0], 40), ...SP.slice(1, KC + 1)];
for (const sd of [1, -1]) strand(redP, RED, (f) => 0.1 + 0.62 * pow(f, 0.8), (s) => sd * 1.5 * sin(s * TAU / 18), 0.004); // Gen 30: its glow down a third
// the helix down the axis, slack at the end
const LIMP = 48; // a hand's length
const GREY = [0.5, 0.48, 0.48];
for (let y = RA.y; y < BRK; y += 0.5) {
 const f = smooth(BRK - LIMP, BRK, y), sag = 7 * f * f, amp = 3.2 * smooth(RA.y, RA.y + 24, y) * (1 + 0.45 * f);
 const dsat = 0.85 * smooth(RA.y, RA.y + 30, y);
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
// its end, stitched in the notch
for (let k = 0; k < 10; k++) { const a = k * TAU / 10; seg(stc, apex.x + cos(a) * 3, apex.y + sin(a) * 3, apex.x + cos(a) * 6.5, apex.y + sin(a) * 6.5, 0.45, 0.32); }
for (let a = 0; a < TAU; a += 0.05) dab(stc, apex.x + cos(a) * 4.8, apex.y + sin(a) * 4.8, 0.5, 0.07);
const TK = { x: apex.x + (vx - ux) * 10, y: apex.y + (vy - uy) * 10 };
seg(stc, TK.x, TK.y, TK.x + (vx + ux) * 3.5, TK.y + (vy + uy) * 3.5, 0.5, 0.6);
// == Generation 10 — the ghost border
const A0 = 56, B0 = 50; // the hollow
const hol = (x, y) => { const vx = x - O.x, vy = y - O.y; return hypot((vx * ex + vy * ey) / A0, (vy * ex - vx * ey) / B0); };
const FLOOR = [6, 5, 4];

// the needle ring: of four, only the innermost remains, faint and round
const ndl = F32(), NRAD = (A0 + B0) / 2;
for (let th = 0; th < TAU; ) {
 const nx = cos(th), ny = sin(th);
 const al = (28 + 16 * random()) * deg, L = 4.5 + 3.5 * random(), j = (random() - 0.5) * 2.4;
 const dx = -nx * cos(al) - ny * sin(al), dy = -ny * cos(al) + nx * sin(al); // inward, slanted
 const x0 = O.x + nx * (NRAD + j) - dx * L / 2, y0 = O.y + ny * (NRAD + j) - dy * L / 2;
 if (sacQ(x0, y0) > 1.25) seg(ndl, x0, y0, x0 + dx * L, y0 + dy * L, 0.45, 0.1);
 th += (4.2 + 2.6 * random()) / NRAD;
}

// --- the ground: the corona (since Gen 7)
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
  const am = min(1, amb[i]) * 255, co = min(1, cool[i]) * 150; // Gen 33: amber tips, cool fill
  R0 += am + co * 0.9; G0 += am * 0.62 + co * 0.93; B0 += am * 0.24 + co;
  // Gen 14: the mortise — a square cut one module wide at the top, unlit
  const ma = (x + 0.5 - apex.x) * vx + (y + 0.5 - apex.y) * vy, mb = (x + 0.5 - apex.x) * ux + (y + 0.5 - apex.y) * uy;
  const mk = clamp01(M / 2 + 0.5 - abs(ma)) * clamp01(M / 2 + 0.5 - abs(mb));
  if (mk > 0) { const d = 1 - 0.62 * mk; R0 *= d; G0 *= d; B0 *= d; }
  const st = min(1, stc[i]) * 255; R0 += st * 0.82; G0 += st * 0.86; B0 += st * 0.92; // Gen 20: the stitches
  px[j] = min(240, R0); px[j + 1] = min(240, G0); px[j + 2] = min(240, B0);
  px[j + 3] = 255;
 }
}
// Gen 20's ember, cooled: a small dull grey ash dot at the core
for (let yy = floor(ly0 - 6); yy <= ly0 + 6; yy++) for (let xx = floor(lx0 - 6); xx <= lx0 + 6; xx++) {
 const d2 = (xx + 0.5 - lx0) ** 2 + (yy + 0.5 - ly0) ** 2, h = 0.9 * exp(-d2 / 5), j = (yy * W + xx) * 4;
 px[j] += (82 - px[j]) * h; px[j + 1] += (78 - px[j + 1]) * h; px[j + 2] += (74 - px[j + 2]) * h;
}
for (let j = 0; j < px.length; j += 4) for (let q = 0; q < 3; q++) px[j + q] = min(200, px[j + q]); // all held well below the breath
// == Gen 24 — the hollow where she lay
// A kidney, pinched on the calf's side, its front a torn lip.
const HC = { x: 888, y: 1004 }, HRX = 128, HRY = 42;
const angD = (a, b) => { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
const vn = (t) => { const i = floor(t), f = t - i, s = f * f * (3 - 2 * f); return hash(i, 313) * (1 - s) + hash(i + 1, 313) * s; }; // 1D value noise
const hRho = (a) => 1 - 0.17 * exp(-(angD(a, -2.15) ** 2) / 0.3) // the kidney's pinch, on the calf's side
 + exp(-(angD(a, -0.5) ** 2) / 0.45) * (0.16 * vn(a * 15 + 40) + 0.07 * vn(a * 41) - 0.1); // the torn front
const hollowQ = (x, y) => { const dx = (x - HC.x) / HRX, dy = (y - HC.y) / HRY; return hypot(dx, dy) / hRho(atan2(dy, dx)); };
// == Gen 27 — the hollow banked into an ember bed (uzumibi)
// A cut rim, matte ash split by cracks.
const HOT = { x: 824, y: 1009 };
const n2 = (x, y) => { const i = floor(x), k = floor(y), u = x - i, v = y - k, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
 const a = hash(i, k), b = hash(i + 1, k), c = hash(i, k + 1), d = hash(i + 1, k + 1);
 return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; }; // 2D value noise
const LIPC = [118, 126, 138], ASH = [30, 29, 28], WALL = [18, 17, 16];
for (let yy = 930; yy < 1066; yy++) for (let xx = 730; xx < 1046; xx++) {
 const X = xx + 0.5, Y = yy + 0.5, dx = (X - HC.x) / HRX, dy = (Y - HC.y) / HRY, a = atan2(dy, dx);
 const q = hypot(dx, dy) / hRho(a), j = (yy * W + xx) * 4;
 const dawn = smooth(-0.3, 0.7, 0.8 * dx - 0.6 * dy); // facing the dawn, upper right
 if (q >= 1) {
  if (q > 1.2) continue;
  // the cut lip catching the dawn; ash crumbs past the torn front
  const lip = exp(-(((q - 1.012) / 0.012) ** 2)) * (0.2 + 0.8 * dawn);
  const crumb = exp(-(angD(a, -0.5) ** 2) / 0.45) * smooth(1.16, 1.0, q) * max(0, hash(xx >> 1, (yy >> 1) + 909) - 0.86) * 4;
  for (let k = 0; k < 3; k++) px[j + k] += LIPC[k] * 0.55 * lip + ASH[k] * 0.7 * crumb;
  continue;
 }
 const inn = clamp01((1 - q) * HRY * 0.9); // dry ash meets wet turf with a crisp edge
 // the cut wall
 const FQ = 0.91 - 0.13 * smooth(0.4, -0.8, dy), wl = smooth(FQ - 0.015, FQ + 0.015, q);
 // the floor: ash, matte, darker toward the foot of the wall
 const tex = 0.8 + 0.25 * n2(X / 6, Y / 3) + 0.12 * n2(X / 2, Y / 1.3), ao = 0.5 + 0.5 * smooth(FQ, FQ - 0.3, q);
 // cracks: isolines of a warped noise
 const wx = X + 9 * n2(X / 28, Y / 12), wy = Y + 4 * n2(X / 24 + 9, Y / 11);
 const n = n2(wx / 15, wy / 6), m = n2(wx / 7 + 40, wy / 3.2), gate = smooth(0.4, 0.62, n2(X / 20 + 5, Y / 9 + 3));
 const heat = exp(-(((X - HOT.x) / 34) ** 2) - (((Y - HOT.y) / 13) ** 2));
 const cr = gate * max(exp(-(((n - 0.5) / 0.022) ** 2)), 0.6 * exp(-(((m - 0.5) / 0.03) ** 2)) * smooth(0.5, 0.7, n2(X / 11, Y / 5 + 7)));
 // the brightest crack, just under the chin
 const cy0 = HOT.y + 3 * sin((X - HOT.x) / 6) + 2.5 * n2(X / 3, 5), ct = smooth(HOT.x - 30, HOT.x - 12, X) * smooth(HOT.x + 34, HOT.x + 10, X);
 const e = min(1, max(cr * heat * 0.8, 0.8 * ct * exp(-(((Y - cy0) / 1.1) ** 2))));
 const bleed = gate * exp(-(((n - 0.5) / 0.08) ** 2)) * heat * 0.3 + 0.3 * ct * exp(-(((Y - cy0) / 6) ** 2));
 const C = [48 + 90 * e, 26 + 64 * e, 10 + 22 * e] /* Gen 32: dull amber */, ca = min(1, e * 2.5) * (1 - wl);
 const glow = 0.3 * heat * smooth(FQ + 0.08, FQ, q); // the coals warm the foot of the wall
 for (let k = 0; k < 3; k++) {
  const fv = ASH[k] * tex * ao + [26, 16, 5][k] * bleed;
  const wv = WALL[k] * (0.25 + 0.9 * dawn) * tex + [40, 24, 8][k] * glow * 0.5;
  const v = (fv * (1 - wl) + wv * wl) * (1 - ca) + C[k] * ca;
  px[j + k] = px[j + k] * (1 - inn) + v * inn;
 }
}
ctx.putImageData(img, 0, 0);


const SPC = { x: lx0, y: ly0 };
const redAt = (x, y) => 0.42 * exp(-max(0, hypot(x - SPC.x, y - SPC.y) - 420) / 260); // the red falloff
// == Gen 24 — a charcoal sheen at the right edge
{
 ctx.save(); ctx.globalCompositeOperation = 'lighter';
 const g = ctx.createRadialGradient(1085, 820, 0, 1085, 820, 250);
 g.addColorStop(0, 'rgba(24,24,27,1)'); g.addColorStop(0.5, 'rgba(12,12,14,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
 ctx.fillStyle = g; ctx.fillRect(830, 560, 250, 520); ctx.restore();
}
// == Gen 26 — the bank, her seven prints, the turf
// Ground units: y unforeshortened; FS lays them on the screen.
const MPL = [688, 866]; // her track's end; the ear aims there
// Gen 28: a six-fold frost plate, feathered when big enough
const plate = (P, x, y, sz, a) => {
 for (let k = 0; k < 6; k++) {
  const b = a + k * TAU / 6, c = cos(b), d = sin(b) * 0.9;
  P.moveTo(x, y); P.lineTo(x + c * sz, y + d * sz);
  if (sz > 2.2) for (const f of [0.4, 0.68]) for (const o of [-1, 1]) {
   const X = x + c * sz * f, Y = y + d * sz * f, e = b + o * TAU / 6, l = sz * (0.5 - 0.4 * f);
   P.moveTo(X, Y); P.lineTo(X + cos(e) * l, Y + sin(e) * l * 0.9);
  }
 }
};
let P7; const WET = [862, 950], SPR = { x: 928, y: 958 }; // the breath's wet patch; the sprout
{
 const FS = 0.8;
 // the turf's top, rising on the right
 const E = (x) => 862 - 50 * smooth(480, 800, x) - 92 * smooth(850, 1060, x);
 // her track, Gen 30: evenly spaced from the gatepost's foot to the sprout
 const PT = [0, 1, 2, 3, 4, 5, 6].map((k) => [586 + 358 * k / 6, 858 + 78 * k / 6 - 10 * sin(k * Math.PI / 6)]);
 const MP = PT.map(([x, y], k) => {
  const a = PT[max(0, k - 1)], b = PT[min(6, k + 1)];
  const h = atan2((b[1] - a[1]) / FS, b[0] - a[0]); // toes along the route
  const sd = k % 2 ? 1 : -1, nx = -sin(h) * 6 * sd, ny = cos(h) * 6 * sd * FS;
  return { x: x + nx, y: y + ny, gx: x + nx, gy: (y + ny) / FS, h, out: k < 3 };
 });
 // the bank: darker below its crest
 {
  const bx = 800, by = 700, bd = ctx.getImageData(bx, by, W - bx, H - by), d = bd.data;
  for (let yy = by; yy < H; yy++) for (let xx = bx; xx < W; xx++) {
   const X = xx + 0.5, Y = yy + 0.5;
   if (hollowQ(X, Y) < 1.12) continue;
   const w = 0.55 * smooth(830, 960, X) * smooth(E(X) - 2, E(X) + 26, Y), j = ((yy - by) * (W - bx) + xx - bx) * 4;
   for (let q = 0; q < 3; q++) d[j + q] *= 1 - w;
  }
  ctx.putImageData(bd, bx, by);
 }
 // the cold dawn: one thin dim line behind the crest
 ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
 for (const [lw, al] of [[7, 0.035], [1.1, 0.2]]) {
  ctx.lineWidth = lw;
  for (let x = 870; x < W; x += 2) {
   const a = al * smooth(870, 1000, x);
   ctx.strokeStyle = `rgba(130,150,178,${a})`; ctx.beginPath(); ctx.moveTo(x, E(x) - 4); ctx.lineTo(x + 2, E(x + 2) - 4); ctx.stroke();
  }
 }
 ctx.restore();
 // --- the turf: short blades
 const T = (x) => E(x) + 14 * vn(x / 23 + 7) + 7 * vn(x / 6.5 + 91);
 // Gen 28: the blades gone grey with cold; their tips kept for the frost
 const tips = [];
 ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 0.9;
 for (let n = 0; n < 17000; n++) {
  const x = random() * W, t0 = T(x), y = t0 + random() * (H + 6 - t0);
  const fade = smooth(t0, t0 + 50, y), q = hollowQ(x, y);
  if (fade < 0.02 || q < 1.04) continue; // none on the dry ash
  const bx = x, by = y / FS;
  let rise = 0.4 + 0.45 * random(), lx = (random() - 0.5) * 1.6 + 0.35, ly = (random() - 0.5) * 0.6;
  // half risen round outgoing prints, flat round returning ones
  for (let k = 0; k < 7; k++) {
   const w = exp(-((bx - MP[k].gx) ** 2 + (by - MP[k].gy) ** 2) / 420);
   rise += ((k < 3 ? 0.62 - 0.06 * k : k === 3 ? 0.3 : 0.14 - 0.03 * (k - 4)) - rise) * w;
  }
  // between her prints the stalks lean along her path
  for (let k = 0; k < 6; k++) {
   const A = MP[k], B = MP[k + 1], sx = B.gx - A.gx, sy = B.gy - A.gy, sl = sx * sx + sy * sy;
   const t = clamp01(((bx - A.gx) * sx + (by - A.gy) * sy) / sl), d = hypot(bx - A.gx - sx * t, by - A.gy - sy * t);
   const w = exp(-((d / 15) ** 2)) * (A.out ? 0.6 : 0.9), dl = sqrt(sl);
   lx += (sx / dl * 1.3 - lx) * w; ly += (sy / dl * 1.3 - ly) * w; rise -= (A.out ? 0.15 : 0.3) * w;
  }
  rise = clamp01(rise);
  const h = 3 + 7 * random(), fl = 0.25 + 0.75 * (1 - rise), wet = q < 1 ? 0.4 : 0.7 + 0.3 * rise;
  const tx = x + lx * h * fl, ty = y - h * rise + ly * h * fl * FS, g = (0.75 + 0.5 * random()) * wet;
  ctx.strokeStyle = `rgba(${35 * g | 0},${37 * g | 0},${39 * g | 0},${(q < 1 ? 0.3 : 0.46) * fade * (0.6 + 0.4 * rise)})`;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lx * h * fl * 0.2, y - h * rise * 0.75, tx, ty); ctx.stroke();
  if (q > 1) tips.push(tx, ty, fade);
 }
 ctx.restore();
 // == Gen 28 — hoarfrost: six-fold feathery plates on the grass tips
 const bareQ = (x, y) => { const dx = (x - HC.x) / (HRX + 14), dy = (y - HC.y) / (HRY + 10); return hypot(dx, dy) / hRho(atan2(dy, dx)); };
 const coldAt = (x, y) => { // [how much frost, how big its plates]
  const b = bareQ(x, y), d = hypot(x - HC.x, y - HC.y);
  if (b < 1) return [0, 0];
  const pool = exp(-(((x - 1050) / 150) ** 2) - (((y - 975) / 120) ** 2));
  return [smooth(0, 30, d * (1 - 1 / b)), clamp01(0.15 + 0.25 * smooth(100, 500, d) + 0.75 * pool)];
 };
 // Gen 29: the frost sunk to a quiet grain: every crystal a small round dot
 const fr = [new Path2D(), new Path2D(), new Path2D()], FA = [0.12, 0.15, 0.18]; // faint fine .. larger
 // a print's two claws (toe at +16)
 const clawP = (s) => { const P = new Path2D(); P.moveTo(-15, s * 2.2); P.bezierCurveTo(-15, s * 15, 6, s * 16, 16, s * 3);
  P.quadraticCurveTo(4, s * 1.2, -15, s * 2.2); P.closePath(); return P; };
 const CL = [clawP(-1), clawP(1)];
 const PL = MP.map(() => 18), SPL = () => 0.17; // Gen 30: all one size and shape, as the newest
 const inPrint = (x, y) => { for (let k = 0; k < 7; k++) { const p = MP[k], L = PL[k];
  let u = x - p.x, v = (y - p.y) / FS; if (u * u + v * v > 4 * L * L) continue;
  [u, v] = [cos(p.h) * u + sin(p.h) * v + L, -sin(p.h) * u + cos(p.h) * v];
  for (const s of [-1, 1]) { const a = -s * SPL(k), U = cos(a) * u - sin(a) * v - L, V = sin(a) * u + cos(a) * v;
   if (ctx.isPointInPath(CL[(s + 1) / 2], U * 15 / L, V * 19 / L)) return k + 1; } }
  return 0; };
 const dot = (x, y, c) => { if (inPrint(x, y)) return;
  const b = c < 0.3 ? 0 : c < 0.6 ? 1 : 2, r = (0.55 + 0.6 * c) * (0.75 + 0.5 * rng2());
  fr[b].moveTo(x + r, y); fr[b].arc(x, y, r, 0, TAU); };
 for (let i = 0; i < tips.length; i += 3) {
  const x = tips[i], y = tips[i + 1], [g, c] = coldAt(x, y);
  if (rng2() > g * (0.4 + 0.5 * c) * tips[i + 2] || hypot((x - WET[0]) / 15, (y - WET[1]) / 7) < 1) continue;
  rng2(); dot(x, y, c);
 }
 // frost settled along her way too
 for (let i = 0; i < 320; i++) { const f = rng2() * 5.999, k = floor(f), u = f - k, A = PT[k], B = PT[k + 1];
  const x = A[0] + (B[0] - A[0]) * u + (rng2() - 0.5) * 20, y = A[1] + (B[1] - A[1]) * u + (rng2() - 0.5) * 56, [g, c] = coldAt(x, y);
  if (g > 0.5 && y > T(x) + 4) dot(x, y, min(c, 0.5)); }
 // the breath's rime downwind of the wet patch
 for (let i = 0; i < 45; i++) { const a = -0.7 + (rng2() - 0.5) * 4.4, r = 1.15 + 0.9 * rng2() ** 1.5;
  dot(WET[0] + cos(a) * r * 13, WET[1] + sin(a) * r * 5.5, 0.2); }
 ctx.save();
 fr.forEach((P, k) => { ctx.fillStyle = `rgba(200,216,238,${FA[k]})`; ctx.fill(P); });
 // the wet patch: breath lying unfrozen
 ctx.translate(WET[0], WET[1]); ctx.scale(1, 0.42);
 const wg = ctx.createRadialGradient(0, 0, 0, 0, 0, 13);
 wg.addColorStop(0, 'rgba(1,1,2,0.98)'); wg.addColorStop(0.7, 'rgba(2,2,3,0.92)'); wg.addColorStop(1, 'rgba(2,2,3,0)');
 ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, 13, 0, TAU); ctx.fill();
 ctx.strokeStyle = 'rgba(120,136,160,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, 8, -2.5, -1.3); ctx.stroke(); // cold sky on the water
 ctx.restore();
 // == Gen 32 — koji: a living crust of white mould on rice grain
 // It keeps off a bare band before the calf's face, the last two prints, the
 // sprout and the course line. Gen 33: dimmed to a dull grey (KJ), it draws
 // back from the breath in a ragged crescent (kZ < 1) over the pit.
 const KJ = 0.4, kZ = (x, y) => { const dx = (x - 850) / 215, dy = (y - 1000) / 155, a = atan2(dy, dx);
  return hypot(dx, dy) / (1.02 + 0.16 * (vn(a * 6 + 3) - 0.5) + 0.09 * (vn(a * 23 + 17) - 0.5)); };
 const BD = [[878, 1090], [868, 1010], [860, 958], [822, 908], [772, 870], [728, 846], [690, 818]];
 const kOK = (x, y, m) => {
  if (y < E(x) + 3 + m || kZ(x, y) < 1 + m / 160) return false;
  let k = 1; while (k < 6 && BD[k][1] > y) k++;
  const [a, b] = [BD[k - 1], BD[k]], t = clamp01((y - a[1]) / (b[1] - a[1]));
  if (x < a[0] + (b[0] - a[0]) * t) return false;
  let d = 1e9; // distance to the band's spine
  for (let i = 0; i < 6; i++) { const A = BD[i], B = BD[i + 1], sx = B[0] - A[0], sy = B[1] - A[1], u = clamp01(((x - A[0]) * sx + (y - A[1]) * sy) / (sx * sx + sy * sy));
   d = min(d, hypot(x - A[0] - sx * u, y - A[1] - sy * u)); }
  if (d < 25 + 85 * smooth(885, 835, y) + 14 * n2(x / 10, y / 16) + m) return false;
  for (const p of [MP[5], MP[6]]) if (hypot((x - p.x) / (24 + m), (y - p.y) / (16 + m)) < 1) return false;
  if (hypot(x - SPR.x, (y - SPR.y + 6) * 1.3) < 15 + m) return false;
  const P = MP[6], sx = 762 - P.x, sy = 947 - P.y, u = clamp01(((x - P.x) * sx + (y - P.y) * sy) / (sx * sx + sy * sy));
  return hypot(x - P.x - sx * u, y - P.y - sy * u) > 7 + m;
 };
 const kR = (x, y) => hypot((x - 905) / 265, (y - 1012) / 180) + 0.2 * (n2(x / 42, y / 30) - 0.5);
 const kD = (x, y) => { const r = kR(x, y); return max(1 - smooth(0.6, 0.86, r), (1 - smooth(0.86, 1.1, r)) * smooth(0.5, 0.64, n2(x / 19 + 3, y / 14))); };
 const kGap = (x, y) => hollowQ(x, y) < 1 && n2(x / 8 + 11, y / 4.5) < 0.3; // holes where the embers show
 { // the mat beneath: grey-white shade between the grains
  const X0 = 820, Y0 = 760, id = ctx.getImageData(X0, Y0, W - X0, H - Y0), d = id.data;
  for (let yy = Y0; yy < H; yy++) for (let xx = X0; xx < W; xx++) {
   const X = xx + 0.5, Y = yy + 0.5, a = smooth(0.55, 0.85, kD(X, Y));
   if (a <= 0 || kGap(X, Y) || !kOK(X, Y, 14)) continue; // held back from the edges
   const l = 0.8 + 0.2 * n2(X / 11, Y / 8), j = ((yy - Y0) * (W - X0) + xx - X0) * 4;
   for (let q = 0; q < 3; q++) d[j + q] += ([196, 190, 176][q] * KJ * l - d[j + q]) * a;
  }
  ctx.putImageData(id, X0, Y0);
 }
 // the grains: lumpy rice, each shading the one behind
 const GR = [];
 for (let n = 0; n < 22000; n++) { const x = 830 + rng2() * 250, y = 770 + rng2() * 310, D = kD(x, y);
  if (rng2() < D * (kOK(x, y, 16) ? 1.15 : 0.5) * smooth(1, 1.25, kZ(x, y)) && !kGap(x, y) && kOK(x, y, 3)) GR.push([x, y, D]); }
 GR.sort((a, b) => a[1] - b[1]);
 for (const [x, y, D] of GR) {
  const a = rng2() * TAU, rx = 2.3 + 1.3 * rng2(), ry = rx * (0.45 + 0.15 * rng2()), v = clamp01(0.75 * n2(x / 13, y / 9) + 0.3 * rng2());
  ctx.fillStyle = `rgba(26,24,21,${0.6 * D})`; ctx.beginPath(); ctx.ellipse(x - 0.8, y + 1.1, rx, ry + 0.4, a, 0, TAU); ctx.fill();
  ctx.fillStyle = `rgb(${(200 + 48 * v) * KJ | 0},${(196 + 48 * v) * KJ | 0},${(188 + 48 * v) * KJ | 0})`; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(102,101,99,0.8)'; ctx.beginPath(); ctx.ellipse(x + 0.5, y - 0.4, rx * 0.5, ry * 0.45, a, 0, TAU); ctx.fill();
 }
 // the hyphae: fine hairs pushing out from every edge
 const kF = (x, y) => (kOK(x, y, 3) && !kGap(x, y) ? kD(x, y) : 0);
 ctx.lineCap = 'round'; ctx.lineWidth = 0.5;
 for (let n = 0; n < 26000; n++) {
  let x = 830 + rng2() * 250, y = 760 + rng2() * 320; const D = kD(x, y), f = kF(x, y);
  const gx = kF(x + 3, y) - kF(x - 3, y), gy = kF(x, y + 3) - kF(x, y - 3), g = hypot(gx, gy);
  const p = (g > 0.05 && f > 0.05 ? 0.6 : D > 0.6 ? 0.03 : 0.07 * (1 - smooth(1.0, 1.22, kR(x, y)))) * (0.15 + 0.85 * smooth(1, 1.2, kZ(x, y)));
  if (rng2() > p || !kOK(x, y, 0)) continue;
  let a = g > 0.05 ? atan2(-gy, -gx) : atan2(y - 1012, x - 905);
  a += (rng2() - 0.5) * 1.4;
  ctx.strokeStyle = `rgba(100,99,97,${0.4 + 0.5 * rng2()})`; ctx.beginPath(); ctx.moveTo(x, y);
  for (let s = 0, L = (4 + 11 * rng2()) * (0.3 + 0.7 * smooth(1, 1.25, kZ(x, y))); s < L; s += 0.8) {
   a += (rng2() - 0.5) * 0.35; x += cos(a) * 0.8; y += sin(a) * 0.8 * FS;
   if (!kOK(x, y, 0)) break;
   ctx.lineTo(x, y);
  }
  ctx.stroke();
 }
 // Gen 33: at the retreating edge, sparse short hairs dying back, broken off
 for (let n = 0; n < 9000; n++) {
  let x = 700 + rng2() * 380, y = 780 + rng2() * 300; const z = kZ(x, y);
  if (z < 0.95 || z > 1.08 || rng2() > 0.6 * kD(x, y) || hollowQ(x, y) < 1.1 || y < E(x) + 4) continue;
  let a = atan2(y - 1000, x - 850) + Math.PI + (rng2() - 0.5) * 2;
  ctx.strokeStyle = `rgba(84,83,80,${0.2 + 0.3 * rng2()})`; ctx.beginPath(); ctx.moveTo(x, y);
  for (let s = 0, L = 1.5 + 4 * rng2(); s < L; s += 0.8) { a += (rng2() - 0.5) * 0.9; x += cos(a) * 0.8; y += sin(a) * 0.8 * FS; ctx.lineTo(x, y); }
  ctx.stroke();
 }
 // == Gen 29 — the moon, never shown, low past the lower right
 const MOON = [1260, 1070];
 // each print's two claws laid onto the screen as a path
 const cq = (p, k) => { const L = PL[k], Q = new Path2D();
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, FS); ctx.rotate(p.h);
   ctx.translate(-L, 0); ctx.rotate(s * SPL(k)); ctx.translate(L, 0); ctx.scale(L / 15, L / 19);
   const M = ctx.getTransform(); ctx.restore(); Q.addPath(CL[(s + 1) / 2], M); }
  return Q; };
 // long soft shadows, from each print back toward the gate
 ctx.save(); ctx.filter = 'blur(4px)'; ctx.fillStyle = 'rgba(0,0,0,0.55)';
 MP.forEach((p, k) => { const a = atan2(p.y - MOON[1], p.x - MOON[0]), L = PL[k];
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(L * 0.9, 0, L * 1.7, L * 0.42, 0, 0, TAU); ctx.fill(); ctx.restore(); });
 ctx.restore();
 // Gen 30: prints 1-6, dark hollows, a pinhead ember in each
 ctx.save(); ctx.lineCap = 'round';
 for (let k = 0; k < 6; k++) {
  const p = MP[k], L = PL[k], Q = cq(p, k), dir = atan2(sin(p.h) * FS, cos(p.h)), P = new Path2D();
  for (let i = 0, n = 0; n < 26 && i < 900; i++) {
   const x = p.x + (rng2() - 0.5) * 4 * L, y = p.y + (rng2() - 0.5) * 4 * L, a = dir + (rng2() - 0.5) * 0.8;
   if (inPrint(x, y) !== k + 1) continue;
   n++; P.moveTo(x - cos(a) * 3, y - sin(a) * 3); P.lineTo(x + cos(a) * 3, y + sin(a) * 3);
  }
  ctx.save(); ctx.clip(Q); ctx.fillStyle = 'rgba(3,3,4,0.88)'; ctx.fill(Q); ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(200,216,238,0.13)'; ctx.stroke(P); ctx.restore();
  ctx.lineWidth = 0.8; ctx.strokeStyle = 'rgba(178,186,198,0.62)'; ctx.stroke(Q);
  // the pinhead, sunk in the lower claw's hollow
  const c = [-1, 1].map((s) => { const v = s * 8 * L / 19; return [p.x - sin(p.h) * v, p.y + cos(p.h) * v * FS + 1]; }).sort((a, b) => b[1] - a[1])[0];
  // Gen 31: all six lit, faintest by the gate
  const e = 0.38 + 0.04 * k, col = [240, 112, 40].map((q) => q * e | 0);
  { const hg = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 6); hg.addColorStop(0, `rgba(220,80,24,${0.55 * e})`); hg.addColorStop(1, 'rgba(220,80,24,0)');
   ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hg; ctx.fillRect(c[0] - 6, c[1] - 6, 12, 12); ctx.restore(); }
  const eg = ctx.createRadialGradient(c[0], c[1] - 0.3, 0, c[0], c[1], 2.4);
  eg.addColorStop(0, `rgb(${col})`); eg.addColorStop(0.6, `rgb(${col.map((q) => q * 0.7 | 0)})`); eg.addColorStop(1, 'rgba(20,6,2,0.9)');
  ctx.fillStyle = eg; ctx.beginPath(); ctx.ellipse(c[0], c[1], 2.4, 1.8, 0, 0, TAU); ctx.fill();
 }
 // print 7: a crisp cloven hole, its rim glinting in the moonlight
 { const p = P7 = MP[6], L = PL[6], Q = cq(p, 6);
  ctx.fillStyle = 'rgba(2,2,3,0.96)'; ctx.fill(Q);
  const gr = ctx.createLinearGradient(p.x - L, p.y - 4, p.x + L, p.y + 4);
  gr.addColorStop(0, 'rgba(242,248,255,1)'); gr.addColorStop(0.55, 'rgba(222,234,252,0.85)'); gr.addColorStop(1, 'rgba(180,198,228,0.35)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(2px)'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(150,175,215,0.3)'; ctx.stroke(Q); ctx.restore();
  ctx.lineWidth = 1.3; ctx.strokeStyle = gr; ctx.stroke(Q); }
 ctx.restore();
 // the last step's chips of frost crust, catching the moon
 { const p = MP[6]; ctx.fillStyle = 'rgba(160,174,196,0.5)';
  for (let i = 0; i < 4; i++) {
   const a = p.h + (i - 1.5) * 0.3, d = 22 + 10 * rng2(), x = p.x + cos(a) * d, y = p.y + sin(a) * d * FS, r = 1.4 + 1.2 * rng2(), b = rng2() * 3;
   ctx.beginPath(); ctx.moveTo(x + cos(b) * r * 1.6, y + sin(b) * r * 0.6); ctx.lineTo(x + cos(b + 2) * r, y + sin(b + 2) * r * 0.7);
   ctx.lineTo(x + cos(b + 3.6) * r * 1.3, y + sin(b + 3.6) * r * 0.5); ctx.fill();
  } }
 // == Gen 28 — the sprout, the only green
 { const { x, y } = SPR; ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(92,108,66)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 2, y - 6, x, y - 11); ctx.stroke();
  for (const s of [-1, 1]) {
   ctx.fillStyle = 'rgb(62,118,48)'; ctx.beginPath(); ctx.ellipse(x + s * 4.6, y - 12, 4.8, 2.3, -s * 0.35, 0, TAU); ctx.fill();
   ctx.strokeStyle = 'rgba(150,198,118,0.55)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.ellipse(x + s * 4.6, y - 12, 4.4, 1.9, -s * 0.35, 3.5, 5.9); ctx.stroke();
  }
  ctx.restore(); }
}

// == Gen 26 — the calf, bedded down at sleep onset, beside the hollow
// Legs folded, head lowered, one ear swung back; rim-lit red.
{
 const curve = (Q) => { const n = Q.length; ctx.beginPath();
  ctx.moveTo((Q[n - 1][0] + Q[0][0]) / 2, (Q[n - 1][1] + Q[0][1]) / 2);
  for (let k = 0; k < n; k++) { const a = Q[k], b = Q[(k + 1) % n]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  ctx.closePath(); };
 // the head's frame: u poll to muzzle, v toward the jaw
 const th = 52 * deg, Ux = cos(th), Uy = sin(th), HS = 0.82, PX = 802, PY = 950;
 const hp = (u, v) => [PX + HS * (u * Ux - v * Uy), PY + HS * (u * Uy + v * Ux)];
 const BODY = [[612, 984], [626, 954], [668, 940], [722, 942], [768, 950], [792, 972], [796, 1004], [780, 1030], [730, 1038], [660, 1038], [618, 1030], [604, 1008]];
 const HIND = [[630, 1000], [602, 1024], [578, 1036], [580, 1044], [640, 1045], [672, 1030]];
 const FORE = [[748, 1022], [790, 1024], [824, 1033], [828, 1043], [790, 1046], [744, 1044]];
 const NECK = [[748, 948], [782, 940], [808, 950], [826, 976], [812, 996], [784, 996], [764, 980]];
 const HEAD = [[-6, -14], [10, -20], [30, -19], [50, -14], [64, -9], [72, -4], [76, 3], [74, 9], [66, 13], [48, 22], [26, 28], [6, 26], [-8, 16], [-10, 2]];
 // the ear: big, swung back, aimed up the line to her last print
 const ea = atan2(MPL[1] - 951, MPL[0] - 796), eb = [798, 952], EL = 60, en = [-sin(ea), cos(ea)];
 const EAR = [[0, -4], [0.35, -8], [0.75, -7], [0.97, -2], [1, 1], [0.8, 6], [0.35, 7], [0, 4]].map(([f, o]) =>
  [eb[0] + cos(ea) * EL * f + en[0] * o, eb[1] + sin(ea) * EL * f + en[1] * o]);
 const BX0 = 560, BY0 = 880, BW = 330, BH = H - 880;
 // a soft contact shadow on the ground under it
 ctx.save(); ctx.translate(700, 1040); ctx.scale(1, 0.12);
 const cs = ctx.createRadialGradient(0, 0, 0, 0, 0, 150); cs.addColorStop(0, 'rgba(0,0,0,0.6)'); cs.addColorStop(1, 'rgba(0,0,0,0)');
 ctx.fillStyle = cs; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill(); ctx.restore();
 // Gen 29: the low moon lays her long soft shadow over the frost
 ctx.save(); ctx.filter = 'blur(7px)'; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.setTransform(1, 0, 2.6, 0.3, -2714, 731);
 for (const S of [HIND, BODY, FORE, NECK, EAR]) { curve(S); ctx.fill(); }
 curve(HEAD.map(([u, v]) => hp(u, v))); ctx.fill(); ctx.restore();
 // --- the mask: the silhouette laid down in pure blue over a snapshot
 const before = ctx.getImageData(BX0, BY0, BW, BH), b0 = before.data;
 ctx.fillStyle = '#0000ff';
 for (const S of [HIND, BODY, FORE, NECK, EAR]) { curve(S); ctx.fill(); }
 curve(HEAD.map(([u, v]) => hp(u, v))); ctx.fill();
 const a0 = ctx.getImageData(BX0, BY0, BW, BH).data, MK = new Float32Array(BW * BH);
 for (let i = 0; i < BW * BH; i++) { const o = b0[i * 4 + 2]; MK[i] = o >= 255 ? 0 : clamp01((a0[i * 4 + 2] - o) / (255 - o)); }
 const mAt = (x, y) => { const xi = Math.round(x), yi = Math.round(y);
  return xi < 0 || yi < 0 || xi >= BW || yi >= BH ? 0 : MK[yi * BW + xi]; };
 const edge = (xx, yy, tx, ty) => { let lx = tx - xx, ly = ty - yy; const ll = hypot(lx, ly) || 1; lx /= ll; ly /= ll;
  return max(1 - mAt(xx + lx, yy + ly), 0.62 * (1 - mAt(xx + 2 * lx, yy + 2 * ly)), 0.3 * (1 - mAt(xx + 3 * lx, yy + 3 * ly))); };
 // the key light: the hollow's floor just under the dipped muzzle
 const [mx, my] = hp(72, 8), KL = [mx + 6, my + 34], [cx_, cy_] = hp(56, 22);
 const RIM = [226, 44, 30];
 for (let yy = 0; yy < BH; yy++) for (let xx = 0; xx < BW; xx++) {
  const i = yy * BW + xx, a = MK[i], j = i * 4; if (a <= 0) continue;
  const X = BX0 + xx + 0.5, Y = BY0 + yy + 0.5;
  const sh = 0.85 + 0.15 * hash(xx >> 2, (yy >> 2) + 4242); // a breath of texture in the dark
  let R = 11 * sh, G = 8 * sh, B = 7 * sh;
  // the red rim, on the upper outline facing the spiral
  const rim = 0.62 * edge(xx, yy, SPC.x - BX0, SPC.y - BY0) * (1 - smooth(985, 1025, Y)) * min(1, redAt(X, Y) / 0.42 + 0.25);
  R += RIM[0] * rim; G += RIM[1] * rim; B += RIM[2] * rim;
  // Gen 29: the moon's thin cold rim, along the back and the ear only
  const mr = 1.25 * exp(-(1080 - X) / 380) * edge(xx, yy, xx + 100, yy - 70) * (1 - smooth(795, 812, X)) * (1 - smooth(970, 990, Y));
  R += 150 * mr; G += 172 * mr; B += 212 * mr;
  // the hollow's warmth from below: muzzle, chin, throat
  const dk = hypot(X - KL[0], Y - KL[1]), up = edge(xx, yy, KL[0] - BX0, KL[1] - BY0);
  const warm = up * exp(-dk / 34) * 1.25 + 0.25 * exp(-dk / 60);
  const chin = up * exp(-((X - cx_) ** 2 + (Y - cy_) ** 2) / 260);
  R += 80 * warm + 60 * chin; G += 34 * warm + 32 * chin; B += 12 * warm + 14 * chin; // Gen 28: the embers banked low
  b0[j] = b0[j] * (1 - a) + min(190, R) * a; b0[j + 1] = b0[j + 1] * (1 - a) + min(255, G) * a; b0[j + 2] = b0[j + 2] * (1 - a) + min(255, B) * a;
 }
 ctx.putImageData(before, BX0, BY0);
 // the glow the chin sits in
 ctx.save(); ctx.globalCompositeOperation = 'lighter';
 const gl = ctx.createRadialGradient(cx_, cy_ + 6, 0, cx_, cy_ + 6, 30);
 gl.addColorStop(0, 'rgba(120,54,18,0.08)'); gl.addColorStop(1, 'rgba(120,54,18,0)');
 ctx.fillStyle = gl; ctx.fillRect(cx_ - 32, cy_ - 26, 64, 64); ctx.restore();
 ctx.save(); ctx.lineCap = 'round';
 // the eye: a half-shut lid, one short line lit faintly from below
 const e1 = hp(24, -3), e2 = hp(33, 0), e3 = hp(29, 2);
 ctx.strokeStyle = 'rgba(150,62,34,0.75)'; ctx.lineWidth = 1.1;
 ctx.beginPath(); ctx.moveTo(...e1); ctx.quadraticCurveTo(...e3, ...e2); ctx.stroke();
 // the forehead whorl: still the faint dark-red trace
 const [wx, wy] = hp(13, -10);
 ctx.strokeStyle = 'rgba(70,14,10,0.5)'; ctx.lineWidth = 1; ctx.beginPath();
 for (let a = 0; a <= 2.3 * TAU; a += 0.08) { const r = 0.6 + 5.4 * a / (2.3 * TAU), x = wx + cos(a - 1.2) * r, y = wy + sin(a - 1.2) * r * 0.9; a ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
 ctx.stroke();
 // the call: one faint broken arc from the mouth
 const [ox, oy] = hp(80, 12), oa = th - 0.5;
 for (let s = 0; s < 6; s++) {
  const a0_ = oa - 0.9 + s * 0.32;
  ctx.strokeStyle = `rgba(63,96,118,${0.07 * (1 - s / 6)})`; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.arc(ox, oy, 16, a0_, a0_ + 0.18); ctx.stroke();
 }
 ctx.restore();
 // Gen 28: frost on the back and ear tip, rime on the muzzle.
 const P = new Path2D(), et = [eb[0] + cos(ea) * EL, eb[1] + sin(ea) * EL];
 for (let xx = 18; xx < 216; xx += 3) {
  let yy = 0; while (yy < BH - 1 && MK[yy * BW + xx] < 0.5) yy++;
  const X = BX0 + xx, Y = BY0 + yy;
  if (yy < BH - 1 && (X < 745 || hypot(X - et[0], Y - et[1]) < 13)) plate(P, X + rng2(), Y + 1 + rng2(), 1 + 1.4 * rng2(), rng2() * TAU);
 }
 const MZ = [[60, -11], [72, -4], [76, 3], [74, 9]];
 for (let i = 0; i < 16; i++) { const f = rng2() * 2.999, k = floor(f), g = f - k, A = MZ[k], B = MZ[k + 1];
  plate(P, ...hp(A[0] + (B[0] - A[0]) * g, A[1] + (B[1] - A[1]) * g), 0.8 + 0.8 * rng2(), rng2() * TAU); }
 ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 0.55; ctx.strokeStyle = 'rgba(205,218,238,0.38)'; ctx.stroke(P); ctx.restore();
 // == Gen 31 — the course line, and the shawl it frays into
 // the back's top from the mask, then off the rump to the ground
 const sp = [];
 for (let x = 744; x >= 612; x -= 4) { let yy = 52; while (yy < BH - 1 && MK[yy * BW + x - BX0] < 0.5) yy++; sp.push([x, BY0 + yy]); }
 const S = [762, sp[0][1] + 2]; sp.unshift(S);
 sp.push([600, 994], [588, 1020], [574, 1041], [558, 1049], [538, 1052], [516, 1051]);
 const G = []; let Ls = 0; // the spine resampled every 2px
 for (let k = 0; k < sp.length - 1; k++) { const [a, b] = [sp[k], sp[k + 1]], l = hypot(b[0] - a[0], b[1] - a[1]);
  for (let f = 0; f < l; f += 2) G.push([a[0] + (b[0] - a[0]) * f / l, a[1] + (b[1] - a[1]) * f / l, Ls + f]); Ls += l; }
 G.forEach((g, i) => { if (i > 5 && i < G.length - 6) for (const k of [0, 1]) g[k] = (G[i - 5][k] + G[i + 5][k] + 2 * g[k]) / 4; }); // eased
 const sGr = G.find((g) => g[1] > 1036)[2]; // where it reaches the ground
 // the sheet: s along the spine, v down across it
 const sheet = (s, v) => { const i = max(0, min(G.length - 2, floor(s / 2))), A = G[i], B = G[i + 1];
  let tx = B[0] - A[0], ty = B[1] - A[1]; const tl = hypot(tx, ty) || 1; tx /= tl; ty /= tl;
  const g = smooth(sGr - 14, sGr + 14, s), w = (28 + 22 * g) * smooth(0, 50, s) * (1 + 0.12 * vn(s / 9));
  const o = (v - 0.5 * g) * w * (1 - 0.72 * g);
  return [A[0] + tx * (s - A[2]) + ty * o, A[1] + ty * (s - A[2]) - tx * o]; };
 ctx.save(); ctx.lineCap = 'round';
 // its body: a dim, weighted underlayer
 ctx.beginPath(); for (let s = 0; s < Ls - 10; s += 4) ctx.lineTo(...sheet(s, -0.05));
 for (let s = Ls - 10; s >= 0; s -= 4) ctx.lineTo(...sheet(s, 0.98)); ctx.fillStyle = 'rgba(40,10,10,0.42)'; ctx.fill();
 // the strands, two families on the bias; raw ends, no hem
 for (const d of [1, -1]) for (let s0 = -40; s0 < Ls; s0 += 3.4) {
  const end = Ls - 4 - 26 * rng2(), vE = 0.9 + 0.22 * rng2(), b = 0.5 + 0.5 * rng2();
  let q = null;
  for (let v = -0.06; v <= vE; v += 0.05) {
   const s = s0 + d * v * 30 + 2 * vn(s0 + v * 5 + d * 50); if (s < 0 || s > end) { q = null; continue; }
   const p = sheet(s, v);
   if (q) { const g = smooth(sGr - 14, sGr + 14, s), a = b * (0.4 - 0.2 * v) * (1 - 0.3 * g);
    ctx.strokeStyle = `rgba(${160 * (1 - 0.2 * v) | 0},${42 + 8 * b | 0},${40 + 6 * b | 0},${a})`; ctx.lineWidth = 0.75;
    ctx.beginPath(); ctx.moveTo(...q); ctx.lineTo(...p); ctx.stroke(); }
   q = p;
  }
  if (q && rng2() < 0.5 && q[1] < 1030) { ctx.strokeStyle = `rgba(140,38,36,${0.3 * b})`; ctx.lineWidth = 0.6;
   ctx.beginPath(); ctx.moveTo(...q); ctx.lineTo(q[0] + rng2() - 0.5, q[1] + 2 + 7 * rng2()); ctx.stroke(); }
 }
 // the course line: print 7 to the shoulder
 const [lx, ly] = [S[0] - P7.x, S[1] - P7.y], Lt = hypot(lx, ly);
 ctx.lineWidth = 1.7;
 for (let d = 22; d < Lt - 2; d += 9) { const t = d / Lt, m = smooth(2 / 3, 1, t), e2 = min(Lt, d + 4.5), X = P7.x + lx * t;
  if (X > 785 && mAt(X - BX0, P7.y + ly * t - BY0) > 0.3) continue; // behind the poll
  ctx.strokeStyle = `rgba(${205 - 7 * m | 0},${220 - 158 * m | 0},${245 - 207 * m | 0},${0.55 + 0.1 * m})`;
  ctx.beginPath(); ctx.moveTo(P7.x + lx * d / Lt, P7.y + ly * d / Lt); ctx.lineTo(P7.x + lx * e2 / Lt, P7.y + ly * e2 / Lt); ctx.stroke(); }
 ctx.restore();
}

// == Gen 33 — the breath: a faint amber at the muzzle, a head wide; its
// last thin reach falls to the ring's bottom hooks
{
 ctx.save(); ctx.globalCompositeOperation = 'lighter';
 const g = ctx.createRadialGradient(MZP.x, MZP.y, 0, MZP.x, MZP.y, 340);
 g.addColorStop(0, 'rgba(200,118,40,0.2)'); g.addColorStop(0.08, 'rgba(200,118,40,0.11)'); g.addColorStop(0.2, 'rgba(200,118,40,0.035)');
 g.addColorStop(0.6, 'rgba(200,118,40,0.012)'); g.addColorStop(1, 'rgba(200,118,40,0)');
 ctx.fillStyle = g; ctx.fillRect(MZP.x - 340, MZP.y - 340, 680, 680);
// the nearest hook's tip, over the first print: the brightest warm point
ctx.fillStyle = 'rgba(200,128,46,0.85)'; ctx.beginPath(); ctx.arc(...TIP0, 1.7, 0, TAU); ctx.fill(); ctx.restore();
}

// == Gen 23 — one cold star, on the cord's vertical
{
 const sx = Math.round(AXX - 0.5), sy = 46, star = [68, 77, 92], sd = ctx.getImageData(sx - 1, sy - 1, 3, 3), d = sd.data;
 for (let k = 0; k < 9; k++) { const w = k === 4 ? 1 : (k % 2 ? 0.28 : 0.08);
  for (let q = 0; q < 3; q++) d[k * 4 + q] += (star[q] - d[k * 4 + q]) * w; }
 ctx.putImageData(sd, sx - 1, sy - 1);
}

// the origin flaw: one pixel, still the lamp
ctx.fillStyle = '#6a6156';
ctx.fillRect(pxX, pxY, 1, 1);
// Gen 5: the amber pixel stays
ctx.fillStyle = '#ffb040';
ctx.fillRect(840, 905, 1, 1);
}
