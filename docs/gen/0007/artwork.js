// Generation 7 — the catch. The ring becomes an eccentric Kepler orbit:
// hooks at equal time steps, crowded far left, flung wide at the gap; the
// pixel and its mirror move to the near focus. The last teal dash overlaps
// the leaning hook's tip in one sharp near-white joint. The hook has left its
// seat (an empty socket); one ghost arc carries it through the catch into the
// top cushion, now solid. Three surplus hooks on the left and the three
// vacancies share one rose/teal edge. A dark lane is cleared round the gap.
//
// Generation 6 — the welcome. The ring turns toward the three wanderers
// without letting go. Its hooks nearest the break turn their tips toward the
// amber point, more the closer they are to the tear. Three faint outline-only
// hooks hold the empty places on the ring's circle, one per shard, each drawn
// in two shard colours, mouths open toward the amber point. The amber point
// stays one sharp pixel inside a soft warm halo that tints the dark but dies
// before it reaches the ring. The teal thread now beats strictly: equal
// dashes, equal gaps. One turned hook leans gently out of the ring toward it,
// and its tip waits exactly one beat past the last dash: the beat not yet come.
//
// Generation 5 — the birth. The three shards jointly make something new.
// Each sends one smooth curve in its own colour, faint at the shard and
// brightening all the way, into the empty lower-right dark. They come from
// three different directions, never cross or touch, and arrive together at
// one tiny amber point exactly the size of the white origin pixel. The amber
// shard is pulled fully into the frame. The teal shard also reaches back: a
// dimmer dashed teal line toward the origin, ending in one brighter dash at
// the rim of the empty disc, a black gap short of the pixel.
//
// Generation 4 — the fracture. The broken ring is read as one brittle
// fracture. The white pixel is its origin flaw: not brighter, but ringed by a
// perfectly empty black mirror. River lines fan from the mirror to the break:
// smooth and single, then misty, then splitting into coarse hackle where the
// ring is open. The three judged heretics are dimmed to grey scratches in the
// mist; the ash of the ancestors is gone. Past the break, pinpoint seeds fall
// only along the river lines, thinning into an almost empty tail; a few take
// root in the cracks. The three clades become jagged shards cut from the break
// edge, fitting back less the farther they drifted: rose nearly mates and
// sends a root home, teal is half-scrambled, amber no longer fits. The warm
// heel is now one thin compression curl; near the break the hooks relax.
//
// Generation 3 — the wind. A wind from the left breaks the ring. The pixel
// steps upwind and stays the brightest point. Two-thirds of the ring holds,
// pressed close and bright on the upwind side over a dull-orange heel, its
// shadow-streaks bent downwind. The downwind third tears away into three
// unequal clades that light themselves; between them only dark, loose
// thread-ends and one ember leaking from the heretics. The ancestors smear
// into ash. (The lineages that turned away in Generation 2 were blown out.)
//
// Generation 2 — the eclipse. The hidden white pixel becomes the only light.
// Sixty survivors in six hooked clades rise around it in a lit ring; the old
// copies stay where they fell, dimmed to unlit ash-grey ancestors; lineages
// that turn away dissolve into the dark; three near-white heretics are cut
// out with straight eraser swipes. Fading is nature; straight cuts are judgement.
//
// (Generation 1 lineage, kept below verbatim so the ancestors land exactly
// where they were:)
// Generation 1 — the dot begins to be copied.
// The white pixel stays at the exact centre: the source, the only clean sign.
// Around it ~40 grey pencil copies run in a boustrophedon spiral (each turn
// reverses direction, like an ox ploughing). Noise grows with distance along
// the path; in the outer turns copies split into two kinds — round points and
// short strokes — with an empty, defended gap of lengths between them, broken
// only by three rubbed-out attempts.
export default function draw(canvas, { width, height, random }) {
  const ancestors = []; // {x, y, h}: where each Generation 1 copy fell, and its hook
  const ctx = canvas.getContext('2d');
  const W = width, H = height;
  const cx = Math.floor(W / 2), cy = Math.floor(H / 2);
  const TAU = Math.PI * 2;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  const acc = new Float32Array(W * H); // graphite laid down by the pencil
  const smear = new Float32Array(W * H); // haze left by the eraser

  // --- small tools -------------------------------------------------------
  // 1D smooth value noise, each instance with its own seeded table.
  function makeNoise() {
    const t = [];
    for (let i = 0; i < 64; i++) t.push(random() * 2 - 1);
    return (x) => {
      const i = Math.floor(x), f = x - i;
      const a = t[((i % 64) + 64) % 64], b = t[(((i + 1) % 64) + 64) % 64];
      const s = f * f * (3 - 2 * f);
      return a + (b - a) * s;
    };
  }

  // A soft gaussian deposit into a buffer.
  function dab(buf, x, y, sigma, amt) {
    const r = Math.ceil(sigma * 2.4);
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r));
    const y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(H - 1, Math.ceil(y + r));
    const k = 1 / (2 * sigma * sigma);
    for (let yy = y0; yy <= y1; yy++) {
      const dy = yy + 0.5 - y;
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx + 0.5 - x;
        const w = Math.exp(-(dx * dx + dy * dy) * k);
        if (w > 0.01) buf[yy * W + xx] += amt * w;
      }
    }
  }

  // Drag the pencil along a list of {x,y,p} (p = pressure), every half pixel.
  function pencil(pts) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.ceil(len / 0.5));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const p = a.p + (b.p - a.p) * t;
        dab(acc, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 0.95, 0.2 * p);
      }
    }
  }

  // The darker pressure blob where the child first presses the pencil down.
  function pressBlob(x, y, size) {
    for (let i = 0; i < 26; i++) {
      const a = random() * TAU, r = Math.sqrt(random()) * size;
      dab(acc, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.0, 0.26);
    }
  }

  // --- the two kinds of mark ---------------------------------------------
  // A round point (~20 px): a little inward scribble, circling in the
  // direction of travel. d = distance along the spiral, 0..1.
  function drawPoint(x, y, travel, dir, d, scale) {
    const R = 9 * scale;
    const nz = makeNoise(), nz2 = makeNoise();
    const f1 = random() * TAU, f2 = random() * TAU;
    const squash = 1 - d * 0.16 * random(), sqAng = random() * TAU;
    const turns = 4.2 + random() * 0.5; // dense enough to read as a filled dot
    const a0 = travel + Math.PI; // start on the side the hand comes from
    const pts = [];
    const N = 360;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const th = a0 + dir * t * turns * TAU;
      let rho = R * (0.9 - 0.8 * t);
      rho *= 1 + d * (0.12 * Math.sin(2 * th + f1) + 0.07 * Math.sin(3 * th + f2));
      let u = Math.cos(th) * rho, v = Math.sin(th) * rho;
      // irregular outline: squash along a random axis
      const ca = Math.cos(sqAng), sa = Math.sin(sqAng);
      const pu = u * ca + v * sa, pv = -u * sa + v * ca;
      u = pu * ca - pv * squash * sa; v = pu * sa + pv * squash * ca;
      // hand shake
      u += d * 1.6 * nz(t * 10);
      v += d * 1.6 * nz2(t * 10);
      pts.push({ x: x + u, y: y + v, p: 0.85 + 0.2 * nz(t * 6 + 20) });
    }
    pressBlob(pts[0].x, pts[0].y, 1.8);
    pencil(pts);
  }

  // A short thin stroke (~34-40 px), begun with a pressure blob,
  // pulled in angle `ang`.
  function drawStroke(x, y, ang, L, d) {
    const nz = makeNoise();
    const bow = (random() - 0.5) * 2 * (1 + d * 5);
    const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    const pts = [];
    const N = Math.ceil(L * 2);
    for (let i = 0; i <= N; i++) {
      const t = i / N, s = (t - 0.5) * L;
      const off = d * 2.3 * nz(t * L / 7) + bow * 4 * t * (1 - t);
      const p = (1.0 - 0.35 * t) * (t > 0.85 ? 1 - (t - 0.85) / 0.15 * 0.7 : 1);
      pts.push({ x: x + ux * s + vx * off, y: y + uy * s + vy * off, p });
    }
    pressBlob(pts[0].x, pts[0].y, 2.1);
    pencil(pts);
    return bow / (1 + d * 5); // the stroke's hook, -1..1
  }

  // A rubbed-out attempt: a mark of the forbidden middle length (~27 px),
  // mostly erased, under a faint grey eraser smudge.
  function drawSmudge(x, y, ang, d) {
    // the ghost: an over-long dot / under-long stroke
    const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    const L = 22, nz = makeNoise();
    const pts = [];
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i <= 50; i++) {
        const t = i / 50, s = (t - 0.5) * L * (pass ? -1 : 1);
        const off = (pass ? 2.2 : -1.2) + d * 1.5 * nz(t * 4 + pass * 9);
        pts.push({ x: x + ux * s + vx * off, y: y + uy * s + vy * off, p: 0.9 });
      }
    }
    pressBlob(pts[0].x, pts[0].y, 2.0);
    pencil(pts);

    // the eraser lifts most of it, in streaks along its rubbing direction
    const ea = ang + (random() - 0.5) * 0.9;
    const ex = Math.cos(ea), ey = Math.sin(ea);
    const a = 21, b = 13, ph = random() * TAU;
    for (let yy = Math.floor(y - 30); yy <= y + 30; yy++) {
      for (let xx = Math.floor(x - 30); xx <= x + 30; xx++) {
        const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
        const u = dx * ex + dy * ey, v = -dx * ey + dy * ex;
        const e = (u / a) * (u / a) + (v / b) * (v / b);
        const m = Math.max(0, Math.min(1, 1.25 - e));
        const streak = 0.72 + 0.28 * Math.sin(v * 1.4 + ph);
        acc[yy * W + xx] *= 1 - 0.66 * m * streak;
      }
    }
    // ...and leaves a smeared haze, rubbed back and forth
    for (let j = 0; j < 8; j++) {
      const v = -b + (2 * b * (j + 0.5)) / 8 + (random() - 0.5) * 2;
      const span = a * Math.sqrt(Math.max(0.15, 1 - (v / b) * (v / b)));
      const sgn = j % 2 ? 1 : -1;
      for (let s = -span; s <= span; s += 1) {
        const u = s * sgn;
        dab(smear, x + u * ex - v * ey, y + u * ey + v * ex, 3.4, 0.02);
      }
    }
  }

  // --- the path: a boustrophedon spiral ----------------------------------
  // Every turn covers the same angular sector; even turns run one way, odd
  // turns the other. Radius grows along travel, so rows step outward at the
  // ends like a plough turning at the headland.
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
        const j = Math.floor(random() * (i + 1));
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

  // --- copy, copy, copy: noise is distance from the source ---------------
  const N = marks.length;
  marks.forEach((m, i) => {
    const d = i / (N - 1);
    // wander mostly along the row, less across it, so the rows still read
    const jit = d * 12;
    const rr = m.r + (random() - 0.5) * jit + (m.squeezed ? 7 : 0);
    const ph = m.phi + ((random() - 0.5) * 2 * jit) / Math.max(rr, 1);
    const x = cx + Math.cos(ph) * rr, y = cy + Math.sin(ph) * rr;
    // direction of travel along the path (tangent, with the radial climb)
    const dr = (turnsDef[m.k].r1 - turnsDef[m.k].r0) / span;
    const travel = ph + m.dir * (Math.PI / 2 - Math.atan2(dr, rr));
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


  // Generation 3 — the wind. (Generation 2's eclipse is kept below, but a
  // wind now blows from the left: everything is read through it.)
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
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const deg = Math.PI / 180;

  const N2 = W * H;
  // (Generation 4: the ancestors' ash streaks are deleted. Their graphite is
  // still laid down above, unseen, so the kin threads still know where to go.)

  const sCov = new Float32Array(N2); // what the new marks cover
  const sR = new Float32Array(N2), sG = new Float32Array(N2), sB = new Float32Array(N2);
  const shadow = new Float32Array(N2); // shadow-streaks
  const tR = new Float32Array(N2), tG = new Float32Array(N2), tB = new Float32Array(N2); // threads
  const body = new Float32Array(N2); // scratch: a mark's body+tail
  const tailB = new Float32Array(N2); // scratch: its tail alone
  const bloom = new Float32Array(N2); // glow around the ring's lit faces
  const gR = new Float32Array(N2), gG = new Float32Array(N2), gB = new Float32Array(N2); // self-lit clade glow, shard fill, curl
  const erase = new Float32Array(N2); // straight eraser swipes (haze, -1 = none)
  erase.fill(-1);
  // Generation 4 buffers
  const river = new Float32Array(N2); // the crack: river lines, mist, hackle
  const seedB = new Float32Array(N2); // seed bodies
  const fleck = new Float32Array(N2); // the white fleck each seed carries

  function dabRGB(x, y, sigma, amt, tint, R, G, B) {
    const r = Math.ceil(sigma * 2.4);
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r));
    const y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(H - 1, Math.ceil(y + r));
    const k = 1 / (2 * sigma * sigma);
    for (let yy = y0; yy <= y1; yy++) {
      const dy = yy + 0.5 - y;
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx + 0.5 - x;
        const w = Math.exp(-(dx * dx + dy * dy) * k);
        if (w > 0.01) {
          const i = yy * W + xx, v = amt * w;
          R[i] += v * tint[0]; G[i] += v * tint[1]; B[i] += v * tint[2];
        }
      }
    }
  }

  // A thin straight segment of peak intensity ~I into a grey buffer.
  function seg(buf, x0, y0, x1, y1, sig, I) {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / 0.5));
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
      dab(body, x + Math.cos(a) * rr, y + Math.sin(a) * rr, R * 0.35, 0.8);
    }
    let px = x + Math.cos(tailAng) * R * 0.6, py = y + Math.sin(tailAng) * R * 0.6;
    let ang = tailAng;
    const n = Math.ceil(tailLen / 0.5), bendFrom = 0.55;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      if (t > bendFrom) ang += hook / ((1 - bendFrom) * n);
      px += Math.cos(ang) * 0.5; py += Math.sin(ang) * 0.5;
      const sg = 1.2 - 0.5 * t, am = 0.3 * (1 - 0.35 * t);
      dab(body, px, py, sg, am);
      dab(tailB, px, py, sg, am);
    }
  }

  // Light the mark from a light at (o.lx, o.ly) — the pixel for the ring,
  // its own centre for a torn clade: bright rim on the side facing the light.
  function shadeMark(bx, by, R, o) {
    const LX = o.lx ?? lx0, LY = o.ly ?? ly0;
    const ext = Math.ceil(R * 2 + o.reach + 6);
    const x0 = Math.max(1, Math.floor(bx - ext)), x1 = Math.min(W - 2, Math.ceil(bx + ext));
    const y0 = Math.max(1, Math.floor(by - ext)), y1 = Math.min(H - 2, Math.ceil(by + ext));
    if (x0 > x1 || y0 > y1) return;
    const cov = (i) => 1 - Math.exp(-3 * body[i]);
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const i = yy * W + xx;
        const c = cov(i);
        if (c < 0.01) continue;
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = Math.hypot(gx, gy) + 1e-6;
        let lx = LX - (xx + 0.5), ly = LY - (yy + 0.5);
        const dist = Math.hypot(lx, ly) + 1e-6;
        lx /= dist; ly /= dist;
        const facing = -(gx * lx + gy * ly) / gl;
        const edge = Math.min(1, gl * 2.2);
        const rim = edge * Math.pow(clamp01(0.55 * facing + 0.45), 1.3);
        const s = ((xx + 0.5 - bx) * lx + (yy + 0.5 - by) * ly) / (R * 1.3);
        const front = Math.pow(clamp01((s + 0.15) / 1.15), 1.6);
        const tl = 1 - Math.exp(-3 * tailB[i]);
        const fall = Math.min(1.15, Math.pow(o.ref / Math.max(dist, o.ref * 0.5), 1.4));
        let lum = (c * (o.base + o.bodyK * front) + o.rimK * rim + o.tailK * tl) * fall * o.gain;
        let cc = c;
        if (o.dissolve > 0) { // breaking up into the dark, grain by grain
          const nz = 0.55 * hash(xx >> 2, (yy >> 2) + 31) + 0.45 * hash(xx, yy + 97);
          const k = clamp01((nz - o.dissolve) * 6);
          lum *= k; cc *= k;
        }
        lum = Math.min(o.max, lum);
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
  function castShadow(bx, by, R, L, strength, ox, oy, windK) {
    let ang = Math.atan2(by - oy, bx - ox);
    let x = bx + Math.cos(ang) * R * 1.1, y = by + Math.sin(ang) * R * 1.1;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, x, y, sg, (strength * Math.pow(1 - t, 0.8)) / (sg * 2.5));
      ang += wrapA(-ang) * windK * t * 0.014;
      x += Math.cos(ang); y += Math.sin(ang);
    }
  }

  // A faint lit thread: bright by the mark, fading to black long before
  // reaching its target. `brk` cuts it, leaving a dangling loose end.
  function drawThread(x, y, tx, ty, from, I0, decay, stopFrac, tint, brk = 0, sag = 0) {
    let ux = tx - x, uy = ty - y;
    const d = Math.hypot(ux, uy); ux /= d; uy /= d;
    const end = Math.min(d * stopFrac, from + decay * 4.5);
    for (let s = from; s < end; s += 0.5) {
      const f = (s - from) / (end - from);
      if (brk && f > brk && f < brk + 0.14) continue; // the tear
      const I = I0 * Math.exp(-(s - from) / decay) * (1 - f);
      const dropY = sag * f * f; // loose ends droop
      dabRGB(x + ux * s, y + uy * s + dropY, 0.6, I * 0.33, tint, tR, tG, tB);
    }
  }

  function nearestKin(x, y, h) {
    let best = null, bd = 1e9, any = null, ad = 1e9;
    for (const a of ancestors) {
      const d = Math.hypot(a.x - x, a.y - y);
      if (d < 30) continue;
      if (Math.abs(a.h - h) < 0.35 && d < bd) { bd = d; best = a; }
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
  const rE = (th) => PL / (1 + ECC * Math.cos(th));
  const STEP = TAU / (NS + 5), M_GAP = 3 * STEP; // the gap: six empty time steps
  const orbit = (M) => {
    let E = M;
    for (let k = 0; k < 10; k++) E -= (E - ECC * Math.sin(E) - M) / (1 - ECC * Math.cos(E));
    return { x: ex0 + AX * Math.cos(E), y: ly0 + BX * Math.sin(E) };
  };
  // where the hackle ends: the ring's open edge (further out toward the tips)
  const rBreak = (th) => rE(th) + 36 * Math.pow(Math.min(1, Math.abs(th) / BREAK_A), 2);
  const polar = (th, r) => ({ x: lx0 + Math.cos(th) * r, y: ly0 + Math.sin(th) * r });

  // --- the attached ring: forty survivors, open on the downwind side ------
  // (Gen 4: near the break the hooks relax.)
  const cladeHook = [-75, -45, -18, 18, 45, 75].map((g) => g * deg);
  const cladeOrder = [0, 3, 1, 4, 2, 5];
  const warm = [1.0, 0.955, 0.86];
  const survivors = [];
  let tipTop = null, tipBot = null;
  // Gen 7: forty hooks at equal time steps round the orbit (top tip, round the
  // crowded far left, to the bottom tip), plus three surplus hooks squeezed
  // between them at the far end. The old wake is gone: speed does its work.
  for (let i = 0; i < NS + 3; i++) {
    const sur = i >= NS, ii = sur ? 18.5 + (i - NS) : i;
    const sN = ii / (NS - 1), tt = 2 * sN - 1;
    const o = orbit(-(M_GAP + ii * STEP));
    const phi = Math.atan2(o.y - ly0, o.x - lx0);
    const up = Math.max(0, -Math.cos(phi)); // 1 on the far-left
    const tip = sur ? 0 : clamp01((Math.abs(tt) - 0.6) / 0.4); // 1 at the ring's torn ends
    const r = Math.hypot(o.x - lx0, o.y - ly0) + (random() - 0.5) * 5 +
      (sur ? (i === NS + 1 ? -13 : 13) : (i % 2 ? 6 : -6) * up); // a double row where it crowds
    const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
    const clade = cladeOrder[Math.min(5, Math.floor(sN * 6))];
    const R = 6.6 + random() * 1.4 - 1.2 * tip;
    const down = (1 + Math.cos(phi)) / 2; // 0 upwind .. 1 downwind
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
    const L = 52 + 230 * Math.pow(down, 1.1) + random() * 30;
    // Gen 6: how far this head turns toward the amber point (the last seven
    // on each side of the break, more the nearer the tear)
    const kb = sur ? 9 : Math.min(i, NS - 1 - i);
    const turn = kb < 7 ? Math.pow((7 - kb) / 7, 1.3) : 0;
    survivors.push({ x, y, R, clade, hook, i, phi, up, tip, down, tailAng, tl, jit, L, turn, r, sur });
  }
  for (const s of survivors) {
    const a = nearestKin(s.x, s.y, s.hook / (80 * deg));
    drawThread(s.x, s.y, a.x, a.y, s.R * 1.3, 0.3, 15, 0.45, warm);
  }

  // --- the heel: no longer a glow, one thin sharp compression curl ---------
  // It follows the outside of the crowded heel, then rolls tightly inward.
  {
    const curlT = [0.96, 0.58, 0.28];
    // (Gen 7: it now hugs the orbit's far end, round its centre of curvature)
    let a = 207 * deg, rr = PL + 26;
    let x = ex0 - AX + PL + Math.cos(a) * rr, y = ly0 + Math.sin(a) * rr;
    let h = a - Math.PI / 2; // travelling up round the heel
    const arcL = rr * 52 * deg, curlL = 62, total = arcL + curlL;
    for (let s = 0; s < total; s += 0.4) {
      const f = s / total;
      let rho = rr;
      if (s > arcL) rho = 30 * Math.pow(0.08, (s - arcL) / curlL) + 2.4; // tightening
      h -= 0.4 / rho;
      x += Math.cos(h) * 0.4; y += Math.sin(h) * 0.4;
      const I = 0.13 * smooth(0, 0.25, f) * (0.55 + 0.45 * f) * (1 - 0.5 * smooth(0.93, 1, f));
      dabRGB(x, y, 0.55, I, curlT, tR, tG, tB);
    }
  }

  // --- the break edge: a jagged line across the ring's open side -----------
  const edgeJ = [];
  for (let th = -BREAK_A, k = 0; th <= BREAK_A + 1e-6; th += 4.6 * deg, k++) {
    const jag = (random() - 0.5) * 7 + (random() < 0.2 ? (random() - 0.5) * 14 : 0);
    edgeJ.push({ th, r: rBreak(th) + 6 + jag });
  }
  polyline(river, edgeJ.map((p) => polar(p.th, p.r)), 0.5, 0.09);

  // --- river lines: from the mirror's edge to the break --------------------
  // Smooth and single near the mirror, misty in the middle, then coarse
  // branching hackle at the break. Every one points back to the pixel.
  const NL = 21;
  const riverTh = [];
  const branchTips = []; // where seeds can take root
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
      r = Math.min(rb, r + step);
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
        const nSeg = 2 + Math.floor(random() * 2);
        const blen = 5 + 13 * f * random() + 3;
        for (let q = 0; q < nSeg; q++) {
          ba += (random() - 0.5) * 0.9;
          b = { x: b.x + Math.cos(ba) * blen / nSeg * 1.6, y: b.y + Math.sin(ba) * blen / nSeg * 1.6 };
          pts.push(b);
        }
        polyline(river, pts, 0.55, 0.14 + 0.08 * f);
        if (f > 0.4) branchTips.push({ x: b.x, y: b.y, ang: ba, l });
      }
      cur = nx;
    }
  }

  // --- seeds: fallen only along the river lines, past the break -------------
  // Dense at the break, fewer and finer outward, an almost empty tail. Each
  // carries a white fleck: sharp near the break, smeared farther, then gone.
  const seedT = [0.88, 0.8, 0.68];
  for (let l = 0; l < NL; l++) {
    const th = riverTh[l], rb = rBreak(th);
    const n = 7 + Math.floor(random() * 5);
    for (let k = 0; k < n; k++) {
      const e = -12 + (-Math.log(1 - random() * 0.995)) * 105; // distance past the break
      const r = rb + e;
      const p = polar(th + (random() - 0.5) * 3 / r, r);
      if (p.x < 2 || p.y < 2 || p.x > W - 3 || p.y > H - 3) continue;
      const ee = Math.max(0, e);
      const sg = 0.55 + 0.75 * Math.exp(-ee / 160);
      dab(seedB, p.x, p.y, sg, 0.4 * Math.exp(-ee / 420) + 0.05);
      const fx = p.x - sg * 0.45, fy = p.y - sg * 0.45;
      if (ee < 110) {
        const i = Math.floor(fy) * W + Math.floor(fx);
        fleck[i] = Math.max(fleck[i], 0.88 - ee * 0.002);
      } else if (ee < 330 && random() > (ee - 110) / 260) {
        const m = (ee - 110) / 220;
        dab(fleck, fx + m * 1.5, fy, 0.7 + 1.0 * m, 0.42 * (1 - 0.75 * m));
      }
    }
  }
  // three or four seeds have rooted in the hackle: hair-thin root, clean fleck
  {
    const picks = [];
    for (const want of [2, 7, 13, 18]) {
      const c = branchTips.filter((b) => Math.abs(b.l - want) <= 1);
      if (c.length) picks.push(c[Math.floor(random() * c.length)]);
    }
    for (const b of picks) {
      dab(seedB, b.x, b.y, 1.1, 0.42);
      const i = Math.floor(b.y - 0.5) * W + Math.floor(b.x - 0.5);
      fleck[i] = Math.max(fleck[i], 0.92);
      // the root runs back down the branch, curling a little
      let x = b.x, y = b.y, a = b.ang + Math.PI;
      const L = 14 + random() * 9, bend = (random() - 0.5) * 0.12;
      for (let s = 0; s < L; s += 0.5) {
        a += bend * 0.5;
        x += Math.cos(a) * 0.5; y += Math.sin(a) * 0.5;
        dab(seedB, x, y, 0.42, 0.11 * (1 - s / L));
      }
    }
  }

  // --- three shards, drifting right, each lit from its own centre ----------
  // Each was cut from the break edge. Its inner side is a piece of that edge,
  // carried away and turned; the farther it drifted, the worse it fits, and
  // the more its hooks have forgotten their places.
  const clades = [
    { name: 'rose', n: 6, x: ox0 + 300, y: ly0 - 104, seg: [-41, -13], depth: 60, rot: 7 * deg, scale: 1,
      R: 5.9, hook: -48 * deg, tint: [1.0, 0.72, 0.76], gain: 0.85, max: 0.66, glow: 0.08, scramble: 0, dissolve: 0 },
    { name: 'teal', n: 7, x: ox0 + 414, y: ly0 + 96, seg: [-6, 22], depth: 64, rot: 26 * deg, scale: 1.05,
      R: 5.2, hook: 62 * deg, tint: [0.8, 0.96, 0.94], gain: 0.62, max: 0.48, glow: 0.05, scramble: 0.5, dissolve: 0.18 },
    // (Gen 5: amber, still the largest, is pulled up and fully into the frame)
    { name: 'amber', n: 10, x: 968, y: 318, seg: [10, 49], depth: 92, rot: -62 * deg, scale: 1.3,
      R: 6.9, hook: 74 * deg, tint: [1.0, 0.8, 0.46], gain: 1.05, max: 0.88, glow: 0.12, scramble: 1, dissolve: 0, arm: 4 },
  ];
  const shardOutline = new Float32Array(N2); // scratch, per shard
  for (const C of clades) {
    const a0 = C.seg[0] * deg, a1 = C.seg[1] * deg, am = (a0 + a1) / 2;
    const inner = edgeJ.filter((p) => p.th >= a0 - 1e-6 && p.th <= a1 + 1e-6);
    // the shard in its old place: inner edge = break edge, outer edge jagged anew
    const outer = inner.map((p, k) => ({ th: p.th, r: p.r + C.depth + (random() - 0.5) * 8 })).reverse();
    const Q0 = polar(am, rBreak(am) + 6 + C.depth / 2); // its old centre
    const cr = Math.cos(C.rot), sr = Math.sin(C.rot);
    const move = (p) => { // old place -> drifted place
      const dx = (p.x - Q0.x) * C.scale, dy = (p.y - Q0.y) * C.scale;
      return { x: C.x + dx * cr - dy * sr, y: C.y + dx * sr + dy * cr };
    };
    let innerP = inner.map((p) => move(polar(p.th, p.r)));
    let outerP = outer.map((p) => move(polar(p.th, p.r)));
    { // Gen 5: no shard may run off the frame (the arm is included)
      const M = 30;
      let fx0 = W, fx1 = 0, fy0 = H, fy1 = 0;
      for (const p of innerP.concat(outerP)) { fx0 = Math.min(fx0, p.x); fx1 = Math.max(fx1, p.x); fy0 = Math.min(fy0, p.y); fy1 = Math.max(fy1, p.y); }
      if (C.arm) { fx0 = Math.min(fx0, C.x - 150); fy0 = Math.min(fy0, C.y - 105); }
      const sx = Math.max(0, M - fx0) - Math.max(0, fx1 - (W - M));
      const sy = Math.max(0, M - fy0) - Math.max(0, fy1 - (H - M));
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
    for (const p of poly) { bx0 = Math.min(bx0, p.x); bx1 = Math.max(bx1, p.x); by0 = Math.min(by0, p.y); by1 = Math.max(by1, p.y); }
    for (let yy = Math.max(0, Math.floor(by0)); yy <= Math.min(H - 1, Math.ceil(by1)); yy++) {
      for (let xx = Math.max(0, Math.floor(bx0)); xx <= Math.min(W - 1, Math.ceil(bx1)); xx++) {
        let ins = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const pi = poly[i], pj = poly[j];
          if ((pi.y > yy + 0.5) !== (pj.y > yy + 0.5) &&
              xx + 0.5 < ((pj.x - pi.x) * (yy + 0.5 - pi.y)) / (pj.y - pi.y) + pi.x) ins = !ins;
        }
        if (ins) {
          const i = yy * W + xx, v = 0.03 * (0.8 + 0.2 * hash(xx >> 1, yy >> 1));
          gR[i] += v * C.tint[0]; gG[i] += v * C.tint[1]; gB[i] += v * C.tint[2];
        }
      }
    }
    // outline: the matching (inner) edge clearest, the rest fainter
    shardOutline.fill(0);
    polyline(shardOutline, innerP, 0.55, 0.3);
    polyline(shardOutline, outerP, 0.55, 0.1);
    seg(shardOutline, innerP[innerP.length - 1].x, innerP[innerP.length - 1].y, outerP[0].x, outerP[0].y, 0.55, 0.1);
    seg(shardOutline, outerP[outerP.length - 1].x, outerP[outerP.length - 1].y, innerP[0].x, innerP[0].y, 0.55, 0.1);
    for (let i = 0; i < N2; i++) {
      const v = shardOutline[i];
      if (v > 0.002) { tR[i] += v * C.tint[0]; tG[i] += v * C.tint[1]; tB[i] += v * C.tint[2]; }
    }
    if (C.name === 'rose') { // one thin root, grown back along a river line
      const mid = innerP[Math.floor(innerP.length / 2)];
      let ux = lx0 - mid.x, uy = ly0 - mid.y;
      const d = Math.hypot(ux, uy); ux /= d; uy /= d;
      const wob = makeNoise();
      let pr = mid;
      for (let s = 2; s < 92; s += 1) {
        const off = 2.2 * wob(s / 18) * (s / 92);
        const p = { x: mid.x + ux * s - uy * off, y: mid.y + uy * s + ux * off };
        const I = 0.65 * (1 - s / 92) ** 0.8;
        const n = Math.ceil(Math.hypot(p.x - pr.x, p.y - pr.y) / 0.5);
        for (let q = 0; q < n; q++) {
          dabRGB(pr.x + (p.x - pr.x) * q / n, pr.y + (p.y - pr.y) * q / n, 0.42, I / 2.1, C.tint, tR, tG, tB);
        }
        pr = p;
      }
    }

    // the clade's own faint light, against which its shadows show
    dabRGB(C.x, C.y, 60 * C.scale, C.glow, C.tint, gR, gG, gB);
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
        pts.push({ x: C.x + Math.cos(th) * rr, y: C.y + Math.sin(th) * rr, R: C.R * (0.82 - j * 0.04),
          tailAng: random() * TAU, hook: (random() - 0.5) * 3, tint: C.tint, d: 0.2 - j * 0.05, g: 0.5 + j * 0.1 });
      }
    }
    C.pts = pts;
    for (const p of pts) {
      const out = Math.atan2(p.y - C.y, p.x - C.x);
      buildMark(p.x, p.y, p.R, p.tailAng, 15 + random() * 5, p.hook);
      dabRGB(p.x - Math.cos(out) * p.R * 0.7, p.y - Math.sin(out) * p.R * 0.7, 8, 0.05 * C.gain * p.g, p.tint, gR, gG, gB);
      shadeMark(p.x, p.y, p.R, { lx: C.x, ly: C.y, reach: 28, ref: 40 * C.scale, base: 0.06,
        bodyK: 0.5, rimK: 0.8, tailK: 0.24, gain: C.gain * p.g, max: C.max, tint: p.tint,
        dissolve: Math.max(0, p.d) });
      castShadow(p.x, p.y, p.R, 45 + 36 * C.scale + random() * 20, 0.8, C.x, C.y, 0);
    }
  }

  // broken threads across the gaps: loose ends pointing at each other
  const [c0, c1, c2] = clades;
  const nearestPt = (C, x, y) => C.pts.reduce((b, p) => (Math.hypot(p.x - x, p.y - y) < Math.hypot(b.x - x, b.y - y) ? p : b));
  function looseEnd(a, b, tint, I, sag) {
    drawThread(a.x, a.y, b.x, b.y, 7, I * 1.4, 13, 0.32, tint, 0.45 + 0.2 * random(), sag);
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
  const bR = new Float32Array(N2), bG = new Float32Array(N2), bB = new Float32Array(N2);
  const BIRTH = { x: 840, y: 905 }; // the new point (one pixel)
  const bx = BIRTH.x + 0.5, by = BIRTH.y + 0.5;
  const lineT = { rose: [1.0, 0.5, 0.62], teal: [0.36, 0.95, 0.88], amber: [1.0, 0.7, 0.26] };
  // the shard vertex lying farthest along a direction: where its hooks point out
  const edgeAt = (C, ux, uy) => C.poly.reduce((b, p) => (p.x * ux + p.y * uy > b.x * ux + b.y * uy ? p : b));
  // A smooth Catmull-Rom curve through waypoints, entering the point along
  // its own bearing `arr` (the direction it comes FROM, seen from the point).
  // Teal comes in from the left, rose from the upper right, amber from below:
  // well over 100° apart, each kept in its own lane, never crossing.
  const births = [
    { C: c1, out: [-0.3, 1], arr: 189 * deg, via: [[812, 795], [752, 870]] }, // teal
    { C: c0, out: [1, 0.4], arr: -44 * deg, via: [[918, 515], [995, 610], [1002, 722], [935, 822]] }, // rose
    { C: c2, out: [0.3, 1], arr: 76 * deg, via: [[1040, 560], [1046, 720], [1024, 872], [962, 975], [872, 1003]] }, // amber
  ];
  const P3 = { x: bx, y: by };
  for (const B of births) {
    const ol = Math.hypot(B.out[0], B.out[1]), ox = B.out[0] / ol, oy = B.out[1] / ol;
    const S = edgeAt(B.C, ox, oy); // where the shard points out
    const W0 = [{ x: S.x + ox * 4, y: S.y + oy * 4 }].concat(B.via.map(([x, y]) => ({ x, y })), [P3]);
    const ctl = [{ x: W0[0].x - ox * 40, y: W0[0].y - oy * 40 }].concat(W0,
      [{ x: bx - Math.cos(B.arr) * 40, y: by - Math.sin(B.arr) * 40 }]);
    const pts = [];
    for (let k = 1; k < ctl.length - 2; k++) {
      const p0 = ctl[k - 1], p1 = ctl[k], p2 = ctl[k + 1], q3 = ctl[k + 2];
      for (let j = 0; j < 400; j++) {
        const t = j / 400, t2 = t * t, t3 = t2 * t;
        pts.push({
          x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - q3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + q3.x) * t3),
          y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - q3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + q3.y) * t3),
        });
      }
    }
    pts.push(P3);
    // walk at even arc length so the line stays one width
    const cum = [0];
    for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y));
    const L = cum[cum.length - 1], stop = L - 1.6; // stops at the point's edge
    B.pts = pts; B.L = L;
    const tint = lineT[B.C.name];
    for (let s = 0, k = 0; s < stop; s += 0.4) {
      while (cum[k + 1] < s) k++;
      const f = (s - cum[k]) / (cum[k + 1] - cum[k] || 1);
      const x = pts[k].x + (pts[k + 1].x - pts[k].x) * f, y = pts[k].y + (pts[k + 1].y - pts[k].y) * f;
      const t = s / L;
      const I = 0.16 + 0.82 * Math.pow(t, 1.4); // faint at the shard, strongest at the point
      dabRGB(x, y, 0.62, (I * 0.4) / (5 * 0.62), tint, bR, bG, bB);
    }
  }

  // Generation 6 — the welcome.
  // The teal thread keeps its path (from the teal shard's edge straight at
  // the pixel) but now beats strictly: dash 6, gap 6, every time.
  let tu, tv, sx0, sy0;
  {
    let ux = lx0 - c1.x, uy = ly0 - c1.y;
    const d = Math.hypot(ux, uy); ux /= d; uy /= d;
    const S = edgeAt(c1, ux, uy);
    ux = lx0 - S.x; uy = ly0 - S.y; // aim from that edge straight at the pixel
    const dS = Math.hypot(ux, uy); tu = ux / dS; tv = uy / dS;
    sx0 = S.x + tu * 6; sy0 = S.y + tv * 6;
  }
  const DASH = 6, BEAT = 12; // dash + gap = one beat

  // The hook that leans out: of the turned heads, the one nearest the thread.
  let lean = null, leanD = 1e9;
  for (const s of survivors) {
    if (!s.turn) continue;
    const px0 = s.x - sx0, py0 = s.y - sy0;
    const along = px0 * tu + py0 * tv, perp = Math.abs(px0 * tv - py0 * tu);
    if (along > 0 && perp < leanD) { leanD = perp; lean = s; }
  }
  // the beat that has not come (Gen 6) has come (Gen 7): T, on the thread
  const sT = (lean.x - sx0) * tu + (lean.y - sy0) * tv;
  const T = { x: sx0 + tu * sT, y: sy0 + tv * sT };
  {
    const tint = lineT.teal, sg = 0.55, I = 0.38;  // a little brighter than the hackle
    // count the dashes back from the last one, which now overlaps T
    for (let end = sT + 2; end - DASH >= 0; end -= BEAT) {
      const st = end - DASH;
      for (let j = 0; j <= 12; j++) {
        const s = st + (DASH * j) / 12;
        dabRGB(sx0 + tu * s, sy0 + tv * s, sg, I / (5 * sg), tint, bR, bG, bB);
      }
    }
    dabRGB(T.x, T.y, 2.6, 0.6, [0.75, 1, 0.97], bR, bG, bB); // the joint's breath
  }

  // --- Gen 7: the swing: socket -> catch (T) -> bowing in -> top cushion.
  // Slots k = 1..5 are the time steps inside the gap.
  const slotAt = (k) => orbit(-M_GAP + k * STEP);
  const S0 = { x: lean.x, y: lean.y }, Kc = slotAt(1);
  let V = { x: (T.x + Kc.x) / 2, y: (T.y + Kc.y) / 2 };
  { const dx = lx0 - V.x, dy = ly0 - V.y, d = Math.hypot(dx, dy); V = { x: V.x + dx / d * 45, y: V.y + dy / d * 45 }; }
  const ctlA = [S0, S0, T, V, Kc, Kc], arc = [];
  for (let k = 1; k < 4; k++) {
    const p0 = ctlA[k - 1], p1 = ctlA[k], p2 = ctlA[k + 1], p3 = ctlA[k + 2];
    for (let j = 0; j < 120; j++) {
      const t = j / 120, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
      arc.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  arc.push(Kc);
  const cumA = [0];
  for (let k = 1; k < arc.length; k++) cumA.push(cumA[k - 1] + Math.hypot(arc[k].x - arc[k - 1].x, arc[k].y - arc[k - 1].y));
  const LA = cumA[arc.length - 1], sJ = cumA[120];
  const atA = (s) => { // point and heading on the arc at length s
    let k = 0;
    while (k < arc.length - 2 && cumA[k + 1] < s) k++;
    const a = arc[k], b = arc[k + 1], f = clamp01((s - cumA[k]) / (cumA[k + 1] - cumA[k] || 1));
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, h: Math.atan2(b.y - a.y, b.x - a.x) };
  };
  // a cushion-shaped hook body: head, then a tail that bends by hk
  function hookBody(x, y, R, ang, hk, tailLen) {
    dab(body, x, y, R * 0.55, 2.2);
    let px = x + Math.cos(ang) * R * 0.6, py = y + Math.sin(ang) * R * 0.6;
    const n = Math.ceil(tailLen / 0.5);
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      if (t > 0.45) ang += hk / (0.55 * n);
      px += Math.cos(ang) * 0.5; py += Math.sin(ang) * 0.5;
      dab(body, px, py, 2.3 - 0.9 * t, 0.34 * (1 - 0.3 * t));
    }
  }
  const clearBody = (x, y, e) => {
    for (let yy = Math.floor(y - e); yy <= y + e; yy++) body.fill(0, yy * W + Math.floor(x - e), yy * W + Math.ceil(x + e) + 1);
  };
  // the shared rose/teal edge: a thin iso-line round whatever is in `body`
  const kA = new Float32Array(N2), kR = new Float32Array(N2), kG = new Float32Array(N2), kB = new Float32Array(N2);
  function edgeLine(x, y, span, dir) {
    const ext = Math.ceil(span + 18), a = lineT.rose, b = lineT.teal;
    const cov = (i) => 1 - Math.exp(-3 * body[i]);
    for (let yy = Math.floor(y - ext); yy <= y + ext; yy++) {
      for (let xx = Math.floor(x - ext); xx <= x + ext; xx++) {
        const i = yy * W + xx, c = cov(i);
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = Math.hypot(gx, gy);
        if (gl < 1e-4) continue;
        const line = clamp01(1 - Math.abs(c - 0.5) / gl / 1.05);
        if (line <= 0) continue;
        const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
        const f = clamp01(dir == null ? Math.hypot(dx, dy) / span : 0.5 + (dx * Math.cos(dir) + dy * Math.sin(dir)) / (2 * span));
        const al = 0.8 * line;
        if (al <= kA[i]) continue;
        kA[i] = al; kR[i] = a[0] + (b[0] - a[0]) * f; kG[i] = a[1] + (b[1] - a[1]) * f; kB[i] = a[2] + (b[2] - a[2]) * f;
      }
    }
  }
  // the ghosts, brightening toward the catch, softening toward the cushion
  const ghost = new Float32Array(N2);
  for (let s = 9; s < LA - 12; s += 0.5) {
    const p = atA(s), I = 0.035 + 0.09 * (s < sJ ? s / sJ : 1 - (s - sJ) / (LA - sJ));
    dab(ghost, p.x, p.y, 0.5, I / 2.5);
  }
  for (const [s, I] of [[0.45 * sJ, 0.3], [sJ + 0.42 * (LA - sJ), 0.42], [sJ + 0.75 * (LA - sJ), 0.2]]) {
    const p = atA(s), hk = 100 * deg, e = 40;
    hookBody(p.x, p.y, 7, p.h + Math.PI - hk / 2, hk, 22);
    for (let yy = Math.floor(p.y - e); yy <= p.y + e; yy++) {
      for (let xx = Math.floor(p.x - e); xx <= p.x + e; xx++) {
        const i = yy * W + xx;
        ghost[i] += clamp01(body[i] * 1.8) * I;
      }
    }
    clearBody(p.x, p.y, e);
  }
  // the clean lane: hackle, cracks and seeds lifted round the gap and the arc
  const lane = new Float32Array(N2);
  const clearLane = (x, y, r) => {
    for (let yy = Math.max(0, Math.floor(y - r)); yy <= Math.min(H - 1, y + r); yy++) {
      for (let xx = Math.max(0, Math.floor(x - r)); xx <= Math.min(W - 1, x + r); xx++) {
        const i = yy * W + xx, v = smooth(r, r * 0.55, Math.hypot(xx + 0.5 - x, yy + 0.5 - y));
        if (v > lane[i]) lane[i] = v;
      }
    }
  };
  for (let M = -M_GAP - 0.3 * STEP; M <= M_GAP + 0.3 * STEP; M += 0.005) { const p = orbit(M); clearLane(p.x, p.y, 40); }
  for (let s = 0; s <= LA; s += 3) { const p = atA(s); clearLane(p.x, p.y, 27); }

  // --- the ring, drawn now: heads near the break turned toward the amber point
  const amberX = BIRTH.x + 0.5, amberY = BIRTH.y + 0.5;
  for (const s of survivors) {
    const ringO = { reach: 34, ref: 0.95 * s.r, base: 0.05, bodyK: 0.55, rimK: 0.78,
      tailK: 0.22, gain: 0.95 - 0.35 * s.tip, max: 0.91, tint: warm, dissolve: 0.1 * s.tip };
    let x = s.x, y = s.y;
    if (s === lean) {
      // Gen 7: it has let go of its seat; it rides the arc, tip on the last dash.
      const B = atA(sJ - 24);
      x = B.x; y = B.y;
      dab(body, x, y, s.R * 0.55, 2.2);
      for (let q = 0; q < 4; q++) {
        const a = s.jit[2 * q] * TAU, rr = s.jit[2 * q + 1] * s.R * 0.4;
        dab(body, x + Math.cos(a) * rr, y + Math.sin(a) * rr, s.R * 0.35, 0.8);
      }
      for (let d = sJ - 24 + s.R * 0.6; d <= sJ; d += 0.5) {
        const p = atA(d), t = (d - (sJ - 24)) / 24, sg = 1.1 - 0.5 * t, am = 0.3 * (1 - 0.3 * t);
        dab(body, p.x, p.y, sg, am); dab(tailB, p.x, p.y, sg, am);
      }
      dab(bloom, x - Math.cos(s.phi) * s.R * 0.7, y - Math.sin(s.phi) * s.R * 0.7, 11, 0.09);
      shadeMark(x, y, s.R, Object.assign(ringO, { reach: 40, gain: 0.85, dissolve: 0 }));
    } else {
      let tailAng = s.tailAng, hook = s.hook;
      if (s.turn) { // the tip (tail end, after its hook) swings to face the amber point
        const want = Math.atan2(amberY - y, amberX - x) - hook;
        tailAng += wrapA(want - tailAng) * s.turn;
      }
      buildMark(x, y, s.R, tailAng, s.tl, hook, s.jit);
      if (s.sur) edgeLine(x, y, s.R * 0.6 + s.tl, null); // a surplus hook: the pair's edge
      dab(bloom, x - Math.cos(s.phi) * s.R * 0.7, y - Math.sin(s.phi) * s.R * 0.7, 11, 0.09 + 0.05 * s.up);
      shadeMark(x, y, s.R, ringO);
    }
    castShadow(x, y, s.R, s.L, 0.9, lx0, ly0, 0.15 + 0.85 * s.down);
  }

  // --- three kept places, now on gap slots k = 1..3, mouths to the amber
  // point. The top one has received the hook: solid, lit, no edge.
  for (let k = 1; k <= 3; k++) {
    const K = slotAt(k), R = 7.4, hk = 100 * deg, tl = 24;
    const face = Math.atan2(amberY - K.y, amberX - K.x);
    hookBody(K.x, K.y, R, face - Math.PI / 2 - hk / 2, hk, tl);
    if (k === 1) {
      const rr = Math.hypot(K.x - lx0, K.y - ly0), ph = Math.atan2(K.y - ly0, K.x - lx0);
      dab(bloom, K.x - Math.cos(ph) * R * 0.7, K.y - Math.sin(ph) * R * 0.7, 11, 0.13);
      shadeMark(K.x, K.y, R, { reach: 34, ref: 0.95 * rr, base: 0.14, bodyK: 0.6, rimK: 0.85,
        tailK: 0.22, gain: 1.15, max: 0.91, tint: warm, dissolve: 0 });
      castShadow(K.x, K.y, R, 200, 0.9, lx0, ly0, 1);
    } else {
      edgeLine(K.x, K.y, R * 0.6 + tl, null);
      clearBody(K.x, K.y, R * 2 + tl + 6);
    }
  }
  // the socket: an empty seat, its rim split rose / teal along the swing
  dab(body, S0.x, S0.y, 7 * 0.55, 2.2);
  edgeLine(S0.x, S0.y, 9, Math.atan2(T.y - S0.y, T.x - S0.x));
  clearBody(S0.x, S0.y, 30);

  // --- the amber point's halo: a warm tint in the dark, dead before the ring
  {
    let near = 1e9;
    for (const s of survivors) near = Math.min(near, Math.hypot(s.x - amberX, s.y - amberY));
    const Rh = near - 34;
    const amb = lineT.amber;
    for (let yy = Math.max(0, Math.floor(amberY - Rh)); yy <= Math.min(H - 1, amberY + Rh); yy++) {
      for (let xx = Math.max(0, Math.floor(amberX - Rh)); xx <= Math.min(W - 1, amberX + Rh); xx++) {
        const d = Math.hypot(xx + 0.5 - amberX, yy + 0.5 - amberY);
        if (d >= Rh) continue;
        const v = 0.15 * Math.exp(-(d * d) / (2 * 2.6 * 2.6)) + 0.12 * Math.pow(1 - d / Rh, 2.2);
        const i = yy * W + xx;
        bR[i] += v * amb[0]; bG[i] += v * amb[1]; bB[i] += v * amb[2];
      }
    }
  }

  // --- three heretics: dimmed to grey scratches, pushed out into the mist --
  // (Generation 4: their ember is gone with the heel glow.)
  const hereticThread = new Float32Array(N2);
  const hClades = [0, 3, 5];
  const hPhi = [-31, 7, 37];
  for (let k = 0; k < 3; k++) {
    const phi = hPhi[k] * deg + (random() - 0.5) * 0.06;
    const r = (148 + (random() - 0.5) * 16) * rE(phi) / 250; // Gen 7: scaled to the orbit
    const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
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
    const ad = Math.hypot(ux, uy); ux /= ad; uy /= ad;
    const from = R * 1.3, cut = from + 16, gap = 11;
    for (let s = from; s < cut + 4; s += 0.5) dab(hereticThread, x + ux * s, y + uy * s, 0.6, 0.2);
    const ext = cut + gap + 10;
    for (let yy = Math.floor(y - ext); yy <= y + ext; yy++) {
      for (let xx = Math.floor(x - ext); xx <= x + ext; xx++) {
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
      const tx = Math.cos(sw.ang), ty = Math.sin(sw.ang);
      const nx = -ty, ny = tx;
      const ph = random() * TAU, len = 26 + random() * 8;
      for (let yy = Math.floor(y - 45); yy <= y + 45; yy++) {
        for (let xx = Math.floor(x - 45); xx <= x + 45; xx++) {
          const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
          const u = dx * tx + dy * ty, v = dx * nx + dy * ny - sw.off;
          if (Math.abs(v) <= sw.w / 2 && Math.abs(u) <= len) {
            const streak = 0.65 + 0.35 * Math.sin(v * 2.1 + ph) * Math.sin(u * 0.13 + ph);
            erase[yy * W + xx] = 7 + 6 * streak * (1 - 0.4 * Math.abs(u) / len);
          }
        }
      }
    }
  }

  // --- the ground: the ring's corona, blown open on the downwind side ------
  function ground(r) {
    const a = clamp01((r - 150) / 112);
    return 30 * a * a * (3 - 2 * a) * Math.exp(-Math.max(0, r - 262) / 190);
  }

  // --- composite ----------------------------------------------------------
  const crackT = [0.86, 0.88, 0.92];
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    // the gap: the corona does not reach between the ring's torn ends
    const band = 1 - smooth(150, 245, Math.abs(y + 0.5 - ly0));
    for (let x = 0; x < W; x++) {
      const i = y * W + x, j = i * 4;
      const r = Math.hypot(x + 0.5 - lx0, y + 0.5 - ly0);
      if (r < MIRROR) { // the mirror: perfectly empty
        px[j] = 0; px[j + 1] = 0; px[j + 2] = 0; px[j + 3] = 255;
        continue;
      }
      const sh = Math.min(0.95, shadow[i]);
      const tooth = 0.6 * hash(x, y) + 0.4 * hash(x >> 1, (y >> 1) + 7919);
      const gap = smooth(lx0 + 80, lx0 + 170, x) * band;
      // Gen 7: the corona follows the orbit
      const gnd = ground(r * 250 / rE(Math.atan2(y + 0.5 - ly0, x + 0.5 - lx0))) * (1 - 0.97 * gap) * (0.8 + 0.2 * tooth);
      const bl = Math.min(1, bloom[i]) * 255;
      const lit = (1 - sh) * (0.82 + 0.18 * tooth);
      let R0 = (gnd * warm[0] + Math.min(1, gR[i]) * 255 * lit) * (1 - sh) + bl * warm[0];
      let G0 = (gnd * warm[1] + Math.min(1, gG[i]) * 255 * lit) * (1 - sh) + bl * warm[1];
      let B0 = (gnd * warm[2] + Math.min(1, gB[i]) * 255 * lit) * (1 - sh) + bl * warm[2];
      // the crack and its seeds
      const ln = 1 - lane[i]; // Gen 7: the clean lane
      const rv = Math.min(1, river[i]) * 255 * ln;
      R0 += rv * crackT[0]; G0 += rv * crackT[1]; B0 += rv * crackT[2];
      const sd = Math.min(0.6, seedB[i]) * 255 * ln;
      R0 += sd * seedT[0]; G0 += sd * seedT[1]; B0 += sd * seedT[2];
      R0 += Math.min(1, tR[i]) * 255; G0 += Math.min(1, tG[i]) * 255; B0 += Math.min(1, tB[i]) * 255;
      const ht = Math.min(1, hereticThread[i]) * 70;
      R0 += ht; G0 += ht; B0 += ht;
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      // Gen 5: the three curves and the teal thread, over everything
      R0 += Math.min(1, bR[i]) * 255; G0 += Math.min(1, bG[i]) * 255; B0 += Math.min(1, bB[i]) * 255;
      const gh = Math.min(1, ghost[i]) * 255; // Gen 7: the ghost arc
      R0 += gh * warm[0]; G0 += gh * warm[1]; B0 += gh * warm[2];
      // Gen 6: the kept places, faint outlines laid over whatever is there
      const ka = kA[i];
      if (ka > 0) {
        R0 = R0 * (1 - ka) + kR[i] * 255 * ka; G0 = G0 * (1 - ka) + kG[i] * 255 * ka; B0 = B0 * (1 - ka) + kB[i] * 255 * ka;
      }
      const fl = Math.min(1, fleck[i]) * 246 * ln;
      R0 = Math.max(R0, fl); G0 = Math.max(G0, fl); B0 = Math.max(B0, fl);
      const e = erase[i];
      if (e >= 0) { R0 = e; G0 = e; B0 = e; } // judgement: whatever was here is gone
      px[j] = Math.min(246, R0); px[j + 1] = Math.min(246, G0); px[j + 2] = Math.min(246, B0);
      px[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // the origin flaw: still one pixel, not brighter, alone in its dark mirror
  ctx.fillStyle = '#fff';
  ctx.fillRect(pxX, pxY, 1, 1);
  // Gen 5: what the three shards made together — the same size, in amber
  ctx.fillStyle = '#ffb040';
  ctx.fillRect(BIRTH.x, BIRTH.y, 1, 1);
  // Gen 7: the catch — one small sharp joint of near-white teal at T
  const jx = Math.floor(T.x), jy = Math.floor(T.y);
  ctx.fillStyle = '#9ff3e8';
  ctx.fillRect(jx - 2, jy, 5, 1); ctx.fillRect(jx, jy - 2, 1, 5);
  ctx.fillStyle = '#f2fffd';
  ctx.fillRect(jx - 1, jy, 3, 1); ctx.fillRect(jx, jy - 1, 1, 3);
}
