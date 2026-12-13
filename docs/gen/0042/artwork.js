// Generation 42 — arrival. Three prints come in from where the ring breaks
// off, the gaps shortening, the third landing on the pair at the rim. Each is
// lit only on its ember-facing edge, in her chin's own orange, a whisper first
// and full at the last. One ear lifts and turns toward it; she sleeps on.
//
// Generation 41 — relief in place. The glass cane is taken; her rump healed
// whole; its hook left empty. The ring dims toward the ember (nearest ~1/5).
// A second print arrives, toe to her, heel-to-toe over the one that left.
//
// Gen 40 — the world darkened round her; seven hooks gone; one print leaves.
// Gen 39 — one low ember in the ash pit is the only light; the cord pulled glass.
// Gen 38 — one walker: the calf doubled, a seedling at her muzzle.
// Gen 37 — shortened: the clip three hooks up. Gen 36 — strain: the ring leaned 5°.
//
// Lineage: 42 arrival; 41 relief; 40 seam; 39 ember; 38 walker; 37 shortened; 36 strain; 35 rake; 34 thaw; 33 breath; 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
// 24 hollow; 22 calf; 21 birth; 17 delivery; 15 spiral; 13 egg; 12 pin; 10 ghost;
// 7 orbit; 5 amber; 4 mirror; 2 eclipse; 1 dot.
export default function draw(canvas,{ width,height,random }) {
const ctx=canvas.getContext('2d');
const W=width,H=height;
const { min,max,sin,cos,cosh,hypot,floor,ceil,atan2,pow,abs,exp,sqrt }=Math;
const cx=floor(W/2),cy=floor(H/2);
const TAU=Math.PI*2;
// Gen 16: a private PRNG for new things, so random() keeps its old jitter
let r2s=0x5eed16;
const rng2=() => { r2s=(r2s+0x6d2b79f5) | 0; let t=Math.imul(r2s ^ (r2s >>> 15),1 | r2s); t=(t+Math.imul(t ^ (t >>> 7),61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0)/4294967296; };

ctx.fillStyle='#000';
ctx.fillRect(0,0,W,H);

// --- small tools
// A soft gaussian deposit into a buffer.
function dabTo(x,y,sigma,put) {
 const r=ceil(sigma*2.4),k=1/(2*sigma*sigma);
 const x0=max(0,floor(x-r)),x1=min(W-1,ceil(x+r));
 for (let yy=max(0,floor(y-r)); yy<=min(H-1,ceil(y+r)); yy++) {
  const dy=yy+0.5-y;
  for (let xx=x0; xx<=x1; xx++) {
   const dx=xx+0.5-x,w=exp(-(dx*dx+dy*dy)*k);
   if (w>0.01) put(yy*W+xx,w);
  }
 }
}
const dab=(buf,x,y,sigma,amt) => dabTo(x,y,sigma,(i,w) => { buf[i] += amt*w; });
function hash(x,y) {
 let h=(x*374761393+y*668265263) | 0;
 h=Math.imul(h ^ (h >>> 13),1274126177);
 return ((h ^ (h >>> 16)) >>> 0)/4294967296;
}
const clamp01=(v) => (v<0?0:v>1?1:v);
const smooth=(a,b,v) => { const t=clamp01((v-a)/(b-a)); return t*t*(3-2*t); };
const wrapA=(a) => atan2(sin(a),cos(a));
const deg=Math.PI/180;

const pxX=cx+16,pxY=cy; // the origin flaw (Gen 7: at the orbit's near focus)
const lx0=pxX+0.5,ly0=pxY+0.5; // the lamp: the centre of the pixel

const N2=W*H,F32=() => new Float32Array(N2);
let sCov=F32(); // what the marks cover
let sR=F32(),sG=F32(),sB=F32(); // (Gen 17: rebound for the fingers' own layer)
const shadow=F32(); // shadow-streaks
const body=F32(); // scratch: a mark's body+tail
const tailB=F32(); // scratch: its tail alone
const bloom=F32(); // glow around the ring's lit faces
const rimL=F32(); // red rims, facing the pin
const stR=F32(),stG=F32(),stB=F32(); // Gen 15: the spiral strings' light
const xR=F32(),xG=F32(),xB=F32(); // Gen 17: the long-exposure streak

const dabRGB=(x,y,sigma,amt,t,R,G,B) => dabTo(x,y,sigma,(i,w) => { R[i] += amt*w*t[0]; G[i] += amt*w*t[1]; B[i] += amt*w*t[2]; });

// A thin straight segment of peak intensity ~I into a grey buffer.
function seg(buf,x0,y0,x1,y1,sig,I) {
 const L=hypot(x1-x0,y1-y0),n=max(1,ceil(L/0.5));
 const amt=I/(5*sig);
 for (let s=0; s<n; s++) {
  const t=s/n;
  dab(buf,x0+(x1-x0)*t,y0+(y1-y0)*t,sig,amt);
 }
}

// A mark: a small blob with a short tail whose end hooks by `hook` radians.
function buildMark(x,y,R,tailAng,tailLen,hook,jit,bend=0,wt=1) { // Gen 28: wt, a heavier stroke
 dab(body,x,y,R*0.55,2.2);
 for (let i=0; i<4; i++) {
  const a=(jit?jit[2*i]:random())*TAU,rr=(jit?jit[2*i+1]:random())*R*0.4;
  dab(body,x+cos(a)*rr,y+sin(a)*rr,R*0.35,0.8);
 }
 let px=x+cos(tailAng)*R*0.6,py=y+sin(tailAng)*R*0.6;
 let ang=tailAng;
 const n=ceil(tailLen/0.5),bendFrom=0.55;
 for (let i=0; i<=n; i++) {
  const t=i/n;
  if (t>bendFrom) ang += hook/((1-bendFrom)*n);
  ang += bend/n;
  px += cos(ang)*0.5; py += sin(ang)*0.5;
  const sg=(1.2-0.5*t)*wt,am=0.3*(1-0.35*t)*wt;
  dab(body,px,py,sg,am);
  dab(tailB,px,py,sg,am);
  if (TR) TR.push([px,py]); // Gen 34: trace the cold hook's stem
 }
 return [px,py]; // Gen 33: the tip
}

// Light the mark from the lamp: bright rim on the side facing it.
function shadeMark(bx,by,R,o) {
 const LX=o.lx??lx0,LY=o.ly??ly0;
 const ext=ceil(R*2+o.reach+6);
 const x0=max(1,floor(bx-ext)),x1=min(W-2,ceil(bx+ext));
 const y0=max(1,floor(by-ext)),y1=min(H-2,ceil(by+ext));
 if (x0>x1||y0>y1) return;
 const cov=(i) => 1-exp(-3*body[i]);
 for (let yy=y0; yy<=y1; yy++) {
  for (let xx=x0; xx<=x1; xx++) {
   const i=yy*W+xx;
   const c=cov(i);
   if (c<0.01) continue;
   const gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2;
   const gl=hypot(gx,gy)+1e-6;
   let lx=LX-(xx+0.5),ly=LY-(yy+0.5);
   const dist=hypot(lx,ly)+1e-6;
   lx /= dist; ly /= dist;
   const facing=-(gx*lx+gy*ly)/gl;
   const edge=min(1,gl*2.2);
   const rim=edge*pow(clamp01(0.55*facing+0.45),1.3);
   const s=((xx+0.5-bx)*lx+(yy+0.5-by)*ly)/(R*1.3);
   const front=pow(clamp01((s+0.15)/1.15),1.6);
   const tl=1-exp(-3*tailB[i]);
   const fall=min(1.15,pow(o.ref/max(dist,o.ref*0.5),1.4));
   const cc=c*(o.cv??1),lum=min(o.max,(c*(o.base+o.bodyK*front)+o.rimK*rim+o.tailK*tl)*fall*o.gain);
   const v=lum*255;
   sR[i]=sR[i]*(1-cc)+v*o.tint[0];
   sG[i]=sG[i]*(1-cc)+v*o.tint[1];
   sB[i]=sB[i]*(1-cc)+v*o.tint[2];
   sCov[i]=sCov[i]+cc-sCov[i]*cc;
  }
 }
 for (let yy=y0-1; yy<=y1+1; yy++) {
  body.fill(0,yy*W+x0-1,yy*W+x1+2);
  tailB.fill(0,yy*W+x0-1,yy*W+x1+2);
 }
}


// Gen 4: the black mirror. Gen 7: the orbit, now only the corona's shape.
const MIRROR=50;
const ECC=0.38,AX=295,PL=AX*(1-ECC*ECC);
const rE=(th) => PL/(1+ECC*cos(th));
const rDisc=(x,y) => hypot(x-lx0,y-ly0)*250/rE(atan2(y-ly0,x-lx0)); // 250 = the old ring

// == the twins' seat, frozen where Gen 12 left it
const Ah={ x: 596.8,y: 765.4,R: 6.4,tl: 28.9,jit: [0,1,2,3,4,5,6,7].map(() => random()) };
const Bh={ x: 643.9,y: 751.6 };
let ex=Bh.x-Ah.x,ey=Bh.y-Ah.y;
const dT=hypot(ex,ey); ex /= dT; ey /= dT;
const Hf=Ah,SINK=44;
// Line frame: t along the old line, c across it.
const LP=(t,c) => ({ x: Hf.x+ex*t-ey*c,y: Hf.y+ey*t+ex*c });
// Gen 11: the hollow steps ~70 px down and outward
const O0=LP(dT/2,SINK+12),oX=O0.x-lx0,oY=O0.y-ly0,oL=hypot(oX,oY);
const DL=hypot(oX/oL,oY/oL+1),Dx=70*oX/oL/DL,Dy=70*(oY/oL+1)/DL;
const LH=(t,c) => { const p=LP(t,c); return { x: p.x+Dx,y: p.y+Dy }; };
const twA=-55*deg,twH=40*deg,twTip={ x: cos(twA)*Ah.R*0.6,y: sin(twA)*Ah.R*0.6 };
for (let i=0,a=twA,n=ceil(Ah.tl/0.5); i<=n; i++) { // walk the stem to its tip
 if (i/n>0.55) a += twH/(0.45*n);
 twTip.x += cos(a)*0.5; twTip.y += sin(a)*0.5;
}
const TM=LH(dT/2,SINK),ax=Math.round(TM.x-twTip.x-0.5),ay=Math.round(TM.y);
const m2=Math.round(2*(ax+0.5+twTip.x)+1); // the mirror: column X -> m2 - 1 - X
const PIN={ x: m2/2,y: ay+0.5+twTip.y };

// == Gen 15 — the spiral strings
// A field round the red point, turned clockwise, winding harder far out.
const pitchAt=(d) => 0.2+0.85*smooth(480,800,d);
const spiralDir=(x,y) => {
 const rx=x-PIN.x,ry=y-PIN.y,d=hypot(rx,ry)||1,a=rx/d,b=ry/d,p=pitchAt(d);
 let dx=a-p*b,dy=b+p*a;
 // Gen 18: the flow parts round the snout
 const sx=x-SNP.x,sy=y-SNP.y,sd=hypot(sx,sy)||1;
 if (sd<260) { const k=1.4*(46/max(sd,30)) ** 2; dx += sx/sd*k; dy += sy/sd*k; }
 const n=hypot(dx,dy);
 return [dx/n,dy/n];
};
const DANG=25*deg,DX=cos(DANG),DY=sin(DANG); // the dissenter's outflow, to the open black
// Walk one string from a hook (o.lean: bend out and fade).
function castSpiral(bx,by,R,L,strength,tint,o={}) {
 let [fx,fy]=spiralDir(bx,by);
 let x=bx+fx*R*1.1,y=by+fy*R*1.1,step=0;
 for (let s=R*1.1; s<L; s += 0.5,step++) {
  const t=s/L;
  [fx,fy]=spiralDir(x,y);
  if (o.lean) { const w=o.lean*smooth(0,0.7,t); fx=fx*(1-w)+DX*w; fy=fy*(1-w)+DY*w; }
  const fn=hypot(fx,fy); fx /= fn; fy /= fn;
  x += fx*0.5; y += fy*0.5;
  const fade=o.lean?1-smooth(0.1,0.8,t):1;
  if (step%2===0) { // the shadow band, as before
   const sg=1.2+3.8*t;
   dab(shadow,x,y,sg,(strength*fade*pow(1-t,0.8))/(sg*2.5));
  }
  const d=hypot(x-PIN.x,y-PIN.y);
  // (a) the standing ripple, phase ~ ln d
  const disp=min(2.4,0.7+0.003*d)*sin(60*Math.log(d));
  // (b) the swell, phase ~ d^2, flat near the red
  const m=0.85*smooth(85,260,d),br=1-m*(0.5-0.5*sin(5e-5*d*d));
  const I=o.str*br*fade*pow(1-t,0.7)*smooth(0,0.04,t);
  dabRGB(x-fy*disp,y+fx*disp,0.65,I/3.26,tint,stR,stG,stB);
 }
}

// Gen 9: the uncaused penumbra
const PA={ x: W+160,y: Hf.y+ey*(W+160-Hf.x)/ex };
const geo=(x,y) => { const vx=x-PA.x,vy=y-PA.y; return { t: -(vx*ex+vy*ey),c: vx*ey-vy*ex }; };
const tEnd=geo(Hf.x,Hf.y).t,SIG=40*deg,PD=0.66;
const pen=(x,y) => {
 const g=geo(x,y),d=g.c;
 if (g.t<=0||d<=-0.5) return 0;
 const a=atan2(d,g.t);
 if (a>=SIG) return 0;
 const along=smooth(110,240,tEnd-g.t); // Gen 10: it dies before the hollow
 return PD*pow(1-smooth(0,SIG,a),1.5)*along*clamp01(d+0.5);
};

// == Gen 13 — the egg: narrow end at the pin, blunt end at the top
const C0={ x: 460,y: 540.5 }; // the dark disc's centre
let ux=PIN.x-C0.x,uy=PIN.y-C0.y;
const dPin=hypot(ux,uy); ux /= dPin; uy /= dPin;
const vx=-uy,vy=ux;
const TOP=330,EA=(dPin+TOP)/2,ES=(dPin-TOP)/2,EB=270,EK=0.42,SORI=0.2;
const egg=(t) => { // t = 0 at the pin, PI at the top
 let w=EB*sin(t)*(1-EK*cos(t));
 if (sin(t)<0) w *= 1+SORI*sin(t)*sin(t); // Gen 14: the right side bows out like an eave
 const s=ES+EA*cos(t);
 return { x: C0.x+ux*s+vx*w,y: C0.y+uy*s+vy*w };
};
// walk each half from the top down to the pin, measuring arc length
const NE=3000,half=[[],[]]; // half[0]: down the left, half[1]: down the right
for (const [h,sg] of [[0,-1],[1,1]]) {
 let L=0,p=egg(Math.PI);
 for (let k=0; k<=NE; k++) {
  const q=egg(Math.PI+sg*Math.PI*k/NE);
  L += hypot(q.x-p.x,q.y-p.y); p=q;
  half[h].push({ x: q.x,y: q.y,s: L });
 }
}
const atS=(h,s) => { // point and outward normal at arc length s on half h
 const A=half[h];
 let lo=0,hi=A.length-1;
 while (hi-lo>1) { const m=(lo+hi) >> 1; if (A[m].s<s) lo=m; else hi=m; }
 const a=A[lo],b=A[hi],f=clamp01((s-a.s)/(b.s-a.s||1));
 const tx=b.x-a.x,ty=b.y-a.y,tl=hypot(tx,ty)||1;
 const nx=(h?1:-1)*ty/tl,ny=(h?-1:1)*tx/tl; // outward
 return { x: a.x+tx*f,y: a.y+ty*f,nx,ny };
};
const O=LH(dT/2,SINK+12); // the hollow's centre
// each half stops where the hollow's needle ring begins
const sEnd=half.map((A,h) => { let k=A.length-1; while (k>0&&hypot(A[k].x-O.x,A[k].y-O.y)<74) k--; return A[k].s; });

// Gen 14: one even module; the top seat is the mortise.
const M=sEnd[0]/Math.round(sEnd[0]/34);
const ring=[];
for (let h=0; h<2; h++) {
 const n=floor(sEnd[h]/M+0.25);
 for (let j=1; j<=n; j++) ring.push({ h,j,s: j*M,k: n-j }); // k: steps from the arch (0 = nearest)
}
// Gen 36: the cord pulls; the left arm bunches at the top, spreads toward the clip
for (const o of ring) if (!o.h) { const u=o.s/sEnd[0]; o.s=sEnd[0]*(u+0.12*(u*u*u-u)); }
// Gen 40: each hook a little behind the beat, unevenly
for (const o of ring) { o.lag=hash(o.h*131+o.j,4040); o.s -= M*(0.04+0.1*o.lag); }
const apex=egg(Math.PI);
const sPinH=[half[0][NE].s,half[1][NE].s],sMax=max(sPinH[0],sPinH[1]);

// == Gen 17 — the passage (now only where the ring gives way)
const Pc={ x: 645,y: 826 },ROPEN=98;
// Gen 18's spiral thread, 1.5 turns out of the core; RA, its outermost reach,
// is where Gen 19's rope dropped: Gen 20's vertical axis.
const SP=[],NT=1400;
for (let k=0; k<=NT; k++) {
 const f=k/NT,Eg=egg(-3*Math.PI*(1-f)),dx=Eg.x-lx0,dy=Eg.y-ly0,dl=hypot(dx,dy);
 const rr=53+(0.9*dl-53)*pow(f,1.25);
 SP.push({ x: lx0+dx/dl*rr,y: ly0+dy/dl*rr });
}
let KC=1100; while (SP[KC+1].x>=SP[KC].x) KC++;
const RA=SP[KC],AXX=RA.x;
// == Gen 20 — the pendant drop; Gen 21: only the gap it left in the ring
// Height HD from the neck at DT; dropW: half-width at t.
const HD=255,DT=650,WH=HD/4;
const dropW=(t) => (t<0||t>1?0:WH*(t<2/3?0.1+0.45*(1-cos(Math.PI*t*1.5)):sqrt(1-(3*t-2) ** 2)));
const SC={ x: AXX,y: DT+HD*2/3 };
const RHO=new Float32Array(720);
for (let k=0; k<720; k++) {
 const a=k*TAU/720; let r=1;
 while (abs(cos(a)*r)<dropW((SC.y+sin(a)*r-DT)/HD)) r += 0.25;
 RHO[k]=r;
}
const rhoAt=(a) => RHO[Math.round((a<0?a+TAU:a)*720/TAU)%720];
const sacQ=(x,y) => hypot(x-SC.x,y-SC.y)/rhoAt(atan2(y-SC.y,x-SC.x));
const SNP={ x: 715,y: 894 }; // Gen 18's snout
// == Gen 21 the sac came to rest at the foot; Gen 22 — the calf left it
const BRK=DT+2; // where the cord snapped: the old drop's neck

// A faint red edge on the side of a mark facing the pin.
function redRim(x,y,e,amt,buf=rimL,src=PIN) {
 const cov=(i) => 1-exp(-3*body[i]);
 for (let yy=floor(y-e); yy<=y+e; yy++) for (let xx=floor(x-e); xx<=x+e; xx++) {
  const i=yy*W+xx,gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=hypot(gx,gy);
  if (gl<0.02) continue;
  const lx=src.x-xx-0.5,ly=src.y-yy-0.5,f=-(gx*lx+gy*ly)/(gl*hypot(lx,ly)+1e-6);
  buf[i]=max(buf[i],amt*min(1,gl*2.2)*pow(clamp01(0.3+0.7*f),1.5));
 }
}

// --- the ring, drawn on its seats
const warm=[1.0,0.955,0.86],deepRed=[1.0,0.24,0.18],RED_STEPS=9;
// Gen 32: the lowest drawn hook of the right arm will turn to the calf
let TURN=null;
for (const o of ring) { const p=atS(o.h,o.s);
 if (!(o.h===1&&o.k===0)&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3&&p.x>650&&(!TURN||p.y>TURN.y)) TURN={ o,y: p.y }; }
// Gen 33: the breath at the muzzle (the calf's hp(76, 3)); the five drawn
// bottom hooks nearest it turn by graded steps, the third not at all
const MZP={ x: 836,y: 1000 },KOJ={ x: 1010,y: 870 },cool=F32();
const FIVE=ring.filter((o) => { const p=atS(o.h,o.s); return o.h===0&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3; })
 .map((o) => { const p=atS(o.h,o.s); return [hypot(p.x-MZP.x,p.y-MZP.y),o]; }).sort((a,b) => a[0]-b[0]).slice(0,5).map((a) => a[1]);
const TURNS=[60,40,0,18,12]; let TR=null,DEAF;
// Gen 37: the clip moved three hooks up the arm; strain = two decaying peaks along it
const jD=FIVE[2].j,jN=jD-3,NEWO=ring.find((o) => !o.h&&o.j===jN);
// Gen 40: seven consecutive hooks taken from the right arm's lowest stretch, over her face
const seat=(o) => { const p=atS(o.h,o.s); return hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3; };
const GONE=new Set(ring.filter((o) => o.h===1&&o.k>0&&seat(o)).sort((a,b) => a.k-b.k).slice(0,7));
const strain=(o) => (o.h?0:0.3*exp(-(((o.j-jD)/7) ** 2))+(1-smooth(0,10,abs(o.j-jN))) ** 1.5);
let NEWC;
for (const sct of ring) {
 const p=atS(sct.h,sct.s);
 const dis=sct.h===1&&sct.k===0; // Gen 15's dissenter, gone
 // Gen 17: the passage takes the nearest (draws kept)
 if (dis||GONE.has(sct)||hypot(p.x-Pc.x,p.y-Pc.y)<ROPEN||sacQ(p.x,p.y)<1.3) { random(); for (let q=0; q<8; q++) random(); continue; } // Gen 20: and round the drop
 const { x,y }=p;
 const far=0.5+0.5*(1-smooth(160,620,hypot(x-Pc.x,y-Pc.y))); // Gen 17: far hooks dim
 const prox=clamp01(1-(sPinH[sct.h]-sct.s)/sMax); // 0 far at the top .. ~1 at the arch
 const phi=atan2(y-ly0,x-lx0),r=hypot(x-lx0,y-ly0);
 const up=max(0,-cos(phi));
 // Gen 28: the last hook each side of the open gap is a gatepost, heavier
 const gate=sct.h?sct.k===5:sct.k===1;
 const R=(6.9+random()*0.6-1.2*prox)*(gate?1.3:1);
 // the stem leans along the spiral string (Gen 15)
 const dPn=hypot(x-PIN.x,y-PIN.y),sd=spiralDir(x,y);
 let stem=atan2(0.6*p.ny+0.4*sd[1],0.6*p.nx+0.4*sd[0]);
 // Gen 18: the hooks by the exit lean toward the snout
 const dSn=hypot(SNP.x-x,SNP.y-y),lw=0.6*(1-smooth(120,260,dSn));
 if (lw>0) stem += wrapA(atan2(SNP.y-y,SNP.x-x)-stem)*lw;
 if (gate) { const m=ring.find((o) => o.h!==sct.h&&o.k===(sct.h?1:5)),q=atS(m.h,m.s); // and turns to face its mate
  stem += wrapA(atan2(q.y-y,q.x-x)-stem)*0.8; }
 // the curl winds inward, harder near the red
 stem += (sct.lag-0.5)*9*deg; // Gen 40: and a little off its angle
 const cr=cos(stem)*(C0.y-y)-sin(stem)*(C0.x-x);
 const stn=min(1.2,strain(sct)),nw=sct===NEWO; // Gen 37: strained hooks uncurl and lean toward the calf
 let hook=(cr>=0?1:-1)*(3+117*pow(prox,1.6))*deg*(1-0.85*min(1,stn));
 stem += wrapA(0.78-stem)*0.6*min(1,stn);
 if (sct===TURN.o) stem -= TAU/8; // Gen 32 turned it a quarter; Gen 33: relaxed halfway back
 const rk=FIVE.indexOf(sct),deaf=rk===2; // Gen 33: rank toward the breath; the third, unresponsive
 if (deaf) hook=-0.5*abs(hook)-30*deg; // Gen 37: the emptied hook, bent open
 if (rk>=0) { const dA=wrapA(atan2(MZP.y-y,MZP.x-x)-stem); stem += Math.sign(dA)*min(abs(dA),TURNS[rk]*deg); }
 const cut=sct.s<1.5*M; // Gen 19: the two beside the notch, cut short
 const tl=(18+6*prox)*(cut?0.5:1)*(1+0.8*stn+(deaf?0.3:0));
 const jit=[]; for (let q=0; q<8; q++) jit.push(random());
 const L=min(290,34+0.36*dPn);
 // the red fade, in counted steps: deep at the arch, none at the top
 const f=max(0,1-sct.k/RED_STEPS);
 const tint=warm.map((w,q) => w+(deepRed[q]-w)*0.85*f);
 const wv=!sct.h&&abs(sct.j-jN)===1?1:0; // Gen 38: the two beside the clip waver, double
 const SO={ reach: 34,ref: 0.95*r,base: 0.05,bodyK: 0.55,rimK: 0.78,tailK: 0.22,
  gain: far*0.71*(0.95-0.25*prox)*(1+0.15*f)*(deaf?0.4:1)*(wv?0.8:1),max: 0.65,tint,cv: wv?0.5:1 };
 if (wv) { buildMark(x-2,y+1.5,R,stem-6*deg,tl*(gate?1.1:1),hook-9*deg,jit); shadeMark(x,y,R,SO); }
 if (deaf||nw) TR=[];
 const tip=buildMark(x+2*wv,y-1.5*wv,R,stem+6*deg*wv,tl*(gate?1.1:1),hook+9*deg*wv,jit,0,gate?1.5:1);
 if (deaf) DEAF={ x,y,R,P: TR }; if (nw) NEWC={ x,y,R,P: TR }; TR=null;
 const dk=deaf?0.3:1; // the deaf one stays dark
 if (f>0) redRim(x,y,R*2+tl+4,0.42*f*dk);
 if (deaf||sct===TURN.o) redRim(x,y,R*2+tl+4,deaf?0.55:0.25,cool,KOJ); // cool koji fill only
 dab(bloom,x-cos(phi)*R*0.7,y-sin(phi)*R*0.7,11,far*0.71*(0.09+0.05*up)*(1-0.6*f)*dk);
 shadeMark(x,y,R,SO);
 // Gen 15: the string, warm far off, red near the arch
 const sTint=warm.map((w,q) => w+(deepRed[q]-w)*min(1,1.2*f));
 if (cut) { // no string now: a loose end dangles from the stub, frayed
  let a=stem,X=x+cos(stem)*(R*0.6+tl),Y=y+sin(stem)*(R*0.6+tl);
  for (let s=0; s<28; s += 0.5) { a += wrapA(Math.PI/2-a)*0.05; X += cos(a)*0.5; Y += sin(a)*0.5; dabRGB(X,Y,0.6,0.05*(1-s/34),sTint,stR,stG,stB); }
  for (const o of [-0.6,0.5]) for (let s=0; s<4; s += 0.5) dabRGB(X+cos(a+o)*s,Y+sin(a+o)*s,0.5,0.025,sTint,stR,stG,stB);
 }
 else if (sct.h===1&&sct.k<=3) castSpiral(x,y,R,L,0.9,sTint,{ lean: [0,0.62,0.44,0.26][sct.k],str: 0.09*far });
 else castSpiral(x,y,R,L,0.9,sTint,{ str: 0.085*far });
}

// == Gen 18 thread; 19 rope; 20 cord; 21 snapped
// Two red strands and a blue, broken at BRK; the blue runs back to the notch.
const RED=[1.0,0.2,0.12],BLUE=[0.32,0.52,1.0],GP=[0.62,0.46,0.47];
const qb=(A,C,B,n=90) => Array.from({ length: n+1 },(_,k) => { const t=k/n,s=1-t;
 return { x: s*s*A.x+2*t*s*C.x+t*t*B.x,y: s*s*A.y+2*t*s*C.y+t*t*B.y }; });
const plen=(P) => { let l=0; for (let k=1; k<P.length; k++) l += hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y); return l; };
// lay a strand along polyline P
function strand(P,tint,I,off=() => 0,gw=0.006) {
 const Lt=plen(P);
 for (let k=1,s=0,f=0; k<P.length; k++) {
  const a=P[k-1],b=P[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
  for (; f<l; f += 0.5,s += 0.5) {
   const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,o=off(s,s/Lt),i=I(s/Lt);
   dabRGB(x+nx*o,y+ny*o,0.7,i/3.5,tint,xR,xG,xB);
   if (s%3===0) dabRGB(x,y,5,gw*i,tint,xR,xG,xB); // its faint glow
  }
  f -= l;
 }
}
// red: out of the core, round the spiral
const L0={ x: lx0,y: ly0 },t0x=SP[6].x-SP[0].x,t0y=SP[6].y-SP[0].y,t0=hypot(t0x,t0y);
const redP=[...qb(L0,{ x: SP[0].x-t0x/t0*30,y: SP[0].y-t0y/t0*30 },SP[0],40),...SP.slice(1,KC+1)];
for (const sd of [1,-1]) strand(redP,RED,(f) => 0.04+0.25*pow(f,0.8),(s) => sd*1.5*sin(s*TAU/18),0.004); // Gen 30: its glow down a third
// the helix from the ring; Gen 34: no longer snapped at BRK, it sags in one
// catenary y = c - a·cosh((x - x0)/a) down to clip onto the cold hook's stem
const GREY=[0.5,0.48,0.48],CLP=DEAF.P[floor(DEAF.P.length*0.45)],CLN=NEWC.P[floor(NEWC.P.length*0.45)],CA=330; // Gen 37: hung on the new clip, pulled tauter
let lo=CLN[0]-600,hi=RA.x+600;
const cat=(x0) => cosh((RA.x-x0)/CA)-cosh((CLN[0]-x0)/CA)-(CLN[1]-RA.y)/CA;
for (let it=0; it<60; it++) { const m=(lo+hi)/2; if (cat(m)>0) lo=m; else hi=m; }
const CX0=lo,CC=RA.y+CA*cosh((RA.x-CX0)/CA),CAT=[];
for (let x=RA.x; x>=CLN[0]; x -= 0.1) CAT.push({ x,y: CC-CA*cosh((x-CX0)/CA) });
const LC=plen(CAT);
// Gen 41: the ring dims by distance from the ember (in pre-lean coordinates):
// ~1/5 nearest the pit, untouched far off; nothing grows brighter
const RT0=5*deg,ed=[824-CLP[0],1009-CLP[1]],E0=[CLP[0]+ed[0]*cos(RT0)+ed[1]*sin(RT0),CLP[1]-ed[0]*sin(RT0)+ed[1]*cos(RT0)];
const emDim=(x,y,X=E0[0],Y=E0[1]) => 0.2+0.8*smooth(480,880,hypot(x-X,y-Y));
for (let k=1,s=0,f=0; k<CAT.length; k++) {
 const a=CAT[k-1],b=CAT[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
 for (; f<l; f += 0.5,s += 0.5) {
  const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,u=s/LC;
  const dm=emDim(x,y)*(1-smooth(LC-70,LC-26,s)); // and stops short: the hook hangs empty
  if (dm<=0) continue;
  const g=0.6*smooth(0.5,1,u),amp=3.2*smooth(0,24,s)*(1+0.2*g),dsat=0.85*smooth(0,30,s);
  for (let q3=0; q3<3; q3++) {
   const ph=TAU*s/24+TAU*q3/3,z=sin(ph);
   const tint=(q3<2?RED:BLUE).map((c,q) => { const h=c+(GP[q]-c)*dsat; return h+(GREY[q]-h)*g; });
   dabRGB(x+nx*amp*cos(ph),y+ny*amp*cos(ph),0.7,dm*0.6*(0.5+0.3*z)*(1-0.3*g)*(1-0.3*dsat)/3.5,tint,xR,xG,xB);
   if (q3===0&&s%3===0) dabRGB(x,y,5,dm*0.012*(1-0.8*g)*(1-0.5*dsat),tint,xR,xG,xB);
  }
 }
 f -= l;
}
// blue: from RA counter-clockwise, widening, over the top to the notch
const aR=atan2(RA.y-ly0,RA.x-lx0),rR=hypot(RA.x-lx0,RA.y-ly0);
const aN=atan2(apex.y-ly0,apex.x-lx0),rN=hypot(apex.x-lx0,apex.y-ly0),dA=((aR-aN)%TAU+TAU)%TAU;
strand(Array.from({ length: 401 },(_,k) => { const f=k/400,a=aR-dA*f,r=rR+(rN-rR)*(0.5*f+0.5*f*f*(3-2*f));
 return { x: lx0+cos(a)*r,y: ly0+sin(a)*r }; }),BLUE,(f) => 0.27-0.1*f); // Gen 40: spiral and arc at half
// Gen 37: its stitched end and the square mortise are gone
// == Generation 10 — the ghost border
const A0=56,B0=50; // the hollow
const hol=(x,y) => { const vx=x-O.x,vy=y-O.y; return hypot((vx*ex+vy*ey)/A0,(vy*ex-vx*ey)/B0); };
const FLOOR=[6,5,4];

// the needle ring: of four, only the innermost remains, faint and round
const ndl=F32(),NRAD=(A0+B0)/2;
for (let th=0; th<TAU; ) {
 const nx=cos(th),ny=sin(th);
 const al=(28+16*random())*deg,L=4.5+3.5*random(),j=(random()-0.5)*2.4;
 const dx=-nx*cos(al)-ny*sin(al),dy=-ny*cos(al)+nx*sin(al); // inward, slanted
 const x0=O.x+nx*(NRAD+j)-dx*L/2,y0=O.y+ny*(NRAD+j)-dy*L/2;
 if (sacQ(x0,y0)>1.25) seg(ndl,x0,y0,x0+dx*L,y0+dy*L,0.45,0.1);
 th += (4.2+2.6*random())/NRAD;
}

// --- the ground: the corona (since Gen 7)
function ground(r) {
 const a=clamp01((r-150)/112);
 return 30*a*a*(3-2*a)*exp(-max(0,r-262)/190);
}

// --- composite
const img=ctx.getImageData(0,0,W,H);
const px=img.data;
for (let y=0; y<H; y++) {
 // the corona does not reach the disc's open right side
 const band=1-smooth(150,245,abs(y+0.5-ly0));
 for (let x=0; x<W; x++) {
  const i=y*W+x,j=i*4;
  const r=hypot(x+0.5-lx0,y+0.5-ly0);
  if (r<MIRROR) { // the mirror: perfectly empty, but for the red leaving the ember (Gen 20)
   px[j]=min(240,xR[i]*255); px[j+1]=min(240,xG[i]*255); px[j+2]=min(240,xB[i]*255); px[j+3]=255;
   continue;
  }
  const sh=min(0.95,shadow[i]);
  const tooth=0.6*hash(x,y)+0.4*hash(x >> 1,(y >> 1)+7919);
  const gap=smooth(lx0+80,lx0+170,x)*band;
  const gnd=ground(rDisc(x+0.5,y+0.5))*(1-0.97*gap)*(0.8+0.2*tooth);
  const dm=emDim(x+0.5,y+0.5),bl=min(1,bloom[i])*255*dm; // Gen 41: the ring's light, dimmed toward the ember
  let R0=gnd*warm[0]*(1-sh)+bl*warm[0];
  let G0=gnd*warm[1]*(1-sh)+bl*warm[1];
  let B0=gnd*warm[2]*(1-sh)+bl*warm[2];
  const hv=hol(x+0.5,y+0.5); // Gen 10: the ground sinks; the floor is one even dark
  if (hv<2.6) {
   const m=1-0.72*pow(1-smooth(0.9,2.6,hv),1.4),f=smooth(1,0.8,hv);
   R0=R0*m*(1-f)+FLOOR[0]*f; G0=G0*m*(1-f)+FLOOR[1]*f; B0=B0*m*(1-f)+FLOOR[2]*f;
  }
  // Gen 15: the spiral strings, light threads in their shadow bands
  R0 += stR[i]*255*dm; G0 += stG[i]*255*dm; B0 += stB[i]*255*dm;
  // Gen 20: the cord's strands (Gen 18's thread, Gen 19's rope)
  R0 += min(0.95,xR[i])*255; G0 += min(0.85,xG[i])*255; B0 += min(0.95,xB[i])*255;
  const c=sCov[i];
  if (c>0) {
   R0=R0*(1-c)+sR[i]*dm; G0=G0*(1-c)+sG[i]*dm; B0=B0*(1-c)+sB[i]*dm;
  }
  const pn=1-pen(x+0.5,y+0.5); // Gen 9: the uncaused shade
  R0 *= pn; G0 *= pn; B0 *= pn;
  // above the shade: the needle ring, red rims
  const nd=min(1,ndl[i])*255;
  R0 += nd*0.86; G0 += nd*0.8; B0 += nd*0.7;
  const rm=rimL[i]*255*dm; R0 += rm; G0 += rm*0.1; B0 += rm*0.07;
  const co=min(1,cool[i])*150*dm; // Gen 33: cool fill
  R0 += co*0.9; G0 += co*0.93; B0 += co;
  px[j]=min(240,R0); px[j+1]=min(240,G0); px[j+2]=min(240,B0);
  px[j+3]=255;
 }
}
// Gen 20's ember, cooled: a small dull grey ash dot at the core
for (let yy=floor(ly0-6); yy<=ly0+6; yy++) for (let xx=floor(lx0-6); xx<=lx0+6; xx++) {
 const d2=(xx+0.5-lx0) ** 2+(yy+0.5-ly0) ** 2,h=0.9*exp(-d2/5),j=(yy*W+xx)*4;
 px[j] += (82-px[j])*h; px[j+1] += (78-px[j+1])*h; px[j+2] += (74-px[j+2])*h;
}
for (let j=0; j<px.length; j += 4) for (let q=0; q<3; q++) px[j+q]=min(200,px[j+q]); // all held well below the breath
// == Gen 36 — the ring, spiral, arc and cord lean 5° toward the calf, pivoting on the clip
const RT=5*deg,rc=cos(RT),rs=sin(RT),rot=(x,y) => [CLP[0]+(x-CLP[0])*rc-(y-CLP[1])*rs,CLP[1]+(x-CLP[0])*rs+(y-CLP[1])*rc];
{ const src=px.slice();
 for (let y=0; y<H; y++) for (let x=0; x<W; x++) {
  const dx=x+0.5-CLP[0],dy=y+0.5-CLP[1],sx=CLP[0]+dx*rc+dy*rs-0.5,sy=CLP[1]-dx*rs+dy*rc-0.5;
  const x0=floor(sx),y0=floor(sy); if (x0<0||y0<0||x0>=W-1||y0>=H-1) continue; // the corners keep the old dark
  const fx=sx-x0,fy=sy-y0,j=(y*W+x)*4,k=(y0*W+x0)*4;
  for (let q=0; q<3; q++) px[j+q]=(src[k+q]*(1-fx)+src[k+4+q]*fx)*(1-fy)+(src[k+4*W+q]*(1-fx)+src[k+4*W+4+q]*fx)*fy;
 } }
// == Gen 24 — the hollow where she lay
// A kidney, pinched on the calf's side, its front a torn lip.
const HC={ x: 888,y: 1004 },HRX=128,HRY=42;
const angD=(a,b) => { let d=a-b; while (d>Math.PI) d -= TAU; while (d<-Math.PI) d += TAU; return d; };
const vn=(t) => { const i=floor(t),f=t-i,s=f*f*(3-2*f); return hash(i,313)*(1-s)+hash(i+1,313)*s; }; // 1D value noise
const hRho=(a) => 1-0.17*exp(-(angD(a,-2.15) ** 2)/0.3) // the kidney's pinch, on the calf's side
+exp(-(angD(a,-0.5) ** 2)/0.45)*(0.16*vn(a*15+40)+0.07*vn(a*41)-0.1); // the torn front
const hollowQ=(x,y) => { const dx=(x-HC.x)/HRX,dy=(y-HC.y)/HRY; return hypot(dx,dy)/hRho(atan2(dy,dx)); };
// == Gen 27 — the hollow banked into an ember bed (uzumibi)
// A cut rim, matte ash split by cracks.
const HOT={ x: 824,y: 1009 },EMB=[218,86,30]; // Gen 39: the ember, dull orange-red (~1800K)
const n2=(x,y) => { const i=floor(x),k=floor(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v);
 const a=hash(i,k),b=hash(i+1,k),c=hash(i,k+1),d=hash(i+1,k+1);
 return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv; }; // 2D value noise
const LIPC=[130,54,22],ASH=[30,29,28],WALL=[18,17,16];
for (let yy=930; yy<1066; yy++) for (let xx=730; xx<1046; xx++) {
 const X=xx+0.5,Y=yy+0.5,dx=(X-HC.x)/HRX,dy=(Y-HC.y)/HRY,a=atan2(dy,dx);
 const q=hypot(dx,dy)/hRho(a),j=(yy*W+xx)*4;
 const dawn=exp(-hypot(X-HOT.x,(Y-HOT.y)*2.2)/95); // Gen 39: no dawn; only what the ember reaches
 if (q>=1) {
  if (q>1.2) continue;
  // the cut lip catching the dawn; ash crumbs past the torn front
  const lip=exp(-(((q-1.012)/0.012) ** 2))*(0.2+0.8*dawn);
  const crumb=exp(-(angD(a,-0.5) ** 2)/0.45)*smooth(1.16,1.0,q)*max(0,hash(xx >> 1,(yy >> 1)+909)-0.86)*4;
  for (let k=0; k<3; k++) px[j+k] += LIPC[k]*0.55*lip+ASH[k]*0.7*crumb;
  continue;
 }
 const inn=clamp01((1-q)*HRY*0.9); // dry ash meets wet turf with a crisp edge
 // the cut wall
 const FQ=0.91-0.13*smooth(0.4,-0.8,dy),wl=smooth(FQ-0.015,FQ+0.015,q);
 // the floor: ash, matte, darker toward the foot of the wall
 const tex=0.8+0.25*n2(X/6,Y/3)+0.12*n2(X/2,Y/1.3),ao=0.5+0.5*smooth(FQ,FQ-0.3,q);
 // cracks: isolines of a warped noise
 const wx=X+9*n2(X/28,Y/12),wy=Y+4*n2(X/24+9,Y/11);
 const n=n2(wx/15,wy/6),m=n2(wx/7+40,wy/3.2),gate=smooth(0.4,0.62,n2(X/20+5,Y/9+3));
 const heat=exp(-(((X-HOT.x)/34) ** 2)-(((Y-HOT.y)/13) ** 2));
 const cr=gate*max(exp(-(((n-0.5)/0.022) ** 2)),0.6*exp(-(((m-0.5)/0.03) ** 2))*smooth(0.5,0.7,n2(X/11,Y/5+7)));
 // the brightest crack, just under the chin
 const cy0=HOT.y+3*sin((X-HOT.x)/6)+2.5*n2(X/3,5),ct=smooth(HOT.x-30,HOT.x-12,X)*smooth(HOT.x+34,HOT.x+10,X);
 const e=min(1,max(cr*heat*0.8,0.8*ct*exp(-(((Y-cy0)/1.1) ** 2))));
 const bleed=gate*exp(-(((n-0.5)/0.08) ** 2))*heat*0.3+0.3*ct*exp(-(((Y-cy0)/6) ** 2));
 const C=[44+170*e,18+64*e,8+22*e] /* Gen 39: ember red */,ca=min(1,e*2.5)*(1-wl);
 const glow=0.3*heat*smooth(FQ+0.08,FQ,q); // the coals warm the foot of the wall
 for (let k=0; k<3; k++) {
  const fv=ASH[k]*tex*ao+[26,16,5][k]*bleed;
  const wv=WALL[k]*(0.25+0.9*dawn)*tex+[40,24,8][k]*glow*0.5;
  const v=(fv*(1-wl)+wv*wl)*(1-ca)+C[k]*ca;
  px[j+k]=px[j+k]*(1-inn)+v*inn;
 }
}
ctx.putImageData(img,0,0);


// == Gen 24 — a charcoal sheen at the right edge
{
 ctx.save(); ctx.globalCompositeOperation='lighter';
 const g=ctx.createRadialGradient(1085,820,0,1085,820,250);
 g.addColorStop(0,'rgba(12,12,13,1)'); g.addColorStop(0.5,'rgba(6,6,7,1)'); g.addColorStop(1,'rgba(0,0,0,1)');
 ctx.fillStyle=g; ctx.fillRect(830,560,250,520); ctx.restore();
}
// == Gen 26 — the bank, her seven prints, the turf
// Ground units: y unforeshortened; FS lays them on the screen.
const MPL=[688,866]; // her track's end; the ear aims there
// Gen 28: a six-fold frost plate, feathered when big enough
const plate=(P,x,y,sz,a) => {
 for (let k=0; k<6; k++) {
  const b=a+k*TAU/6,c=cos(b),d=sin(b)*0.9;
  P.moveTo(x,y); P.lineTo(x+c*sz,y+d*sz);
  if (sz>2.2) for (const f of [0.4,0.68]) for (const o of [-1,1]) {
   const X=x+c*sz*f,Y=y+d*sz*f,e=b+o*TAU/6,l=sz*(0.5-0.4*f);
   P.moveTo(X,Y); P.lineTo(X+cos(e)*l,Y+sin(e)*l*0.9);
  }
 }
};
const WET=[862,950]; // the breath's wet patch
{
 const FS=0.8;
 // the turf's top, rising on the right
 const E=(x) => 862-50*smooth(480,800,x)-92*smooth(850,1060,x);
 // her track, Gen 30: evenly spaced from the gatepost's foot to the sprout
 const PT=[0,1,2,3,4,5,6].map((k) => [586+358*k/6,858+78*k/6-10*sin(k*Math.PI/6)]);
 // the bank: darker below its crest
 {
  const bx=800,by=700,bd=ctx.getImageData(bx,by,W-bx,H-by),d=bd.data;
  for (let yy=by; yy<H; yy++) for (let xx=bx; xx<W; xx++) {
   const X=xx+0.5,Y=yy+0.5;
   if (hollowQ(X,Y)<1.12) continue;
   const w=0.55*smooth(830,960,X)*smooth(E(X)-2,E(X)+26,Y),j=((yy-by)*(W-bx)+xx-bx)*4;
   for (let q=0; q<3; q++) d[j+q] *= 1-w;
  }
  ctx.putImageData(bd,bx,by);
 }
 // Gen 39: the cold dawn line behind the crest is gone
 // --- the turf: short blades
 const T=(x) => E(x)+14*vn(x/23+7)+7*vn(x/6.5+91);
 // Gen 28: the blades gone grey with cold; their tips kept for the frost
 const tips=[];
 ctx.save(); ctx.lineCap='round'; ctx.lineWidth=0.9;
 for (let n=0; n<17000; n++) {
  const x=random()*W,t0=T(x),y=t0+random()*(H+6-t0);
  const fade=smooth(t0,t0+50,y),q=hollowQ(x,y);
  if (fade<0.02||q<1.04) continue; // none on the dry ash
  const bx=x,by=y/FS;
  let rise=0.4+0.45*random(),lx=(random()-0.5)*1.6+0.35,ly=(random()-0.5)*0.6;
  // Gen 35: her prints are gone; the stalks stand as if never trodden
  rise=clamp01(rise);
  const h=3+7*random(),fl=0.25+0.75*(1-rise),wet=q<1?0.4:0.7+0.3*rise;
  const tx=x+lx*h*fl,ty=y-h*rise+ly*h*fl*FS,g=(0.75+0.5*random())*wet;
  ctx.strokeStyle=`rgba(${35*g | 0},${37*g | 0},${39*g | 0},${(q < 1 ? 0.3 : 0.46)*fade*(0.6 + 0.4*rise)})`;
  ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+lx*h*fl*0.2,y-h*rise*0.75,tx,ty); ctx.stroke();
  if (q>1) tips.push(tx,ty,fade);
 }
 ctx.restore();
 // == Gen 28 — hoarfrost: six-fold feathery plates on the grass tips
 const bareQ=(x,y) => { const dx=(x-HC.x)/(HRX+14),dy=(y-HC.y)/(HRY+10); return hypot(dx,dy)/hRho(atan2(dy,dx)); };
 const coldAt=(x,y) => { // [how much frost, how big its plates]
  const b=bareQ(x,y),d=hypot(x-HC.x,y-HC.y);
  if (b<1) return [0,0];
  const pool=exp(-(((x-1050)/150) ** 2)-(((y-975)/120) ** 2));
  return [smooth(0,30,d*(1-1/b)),clamp01(0.15+0.25*smooth(100,500,d)+0.75*pool)];
 };
 // Gen 29: the frost sunk to a quiet grain: every crystal a small round dot
 const fr=[new Path2D(),new Path2D(),new Path2D()],FA=[0.07,0.09,0.1]; // Gen 40: dimmer // faint fine .. larger
 const dot=(x,y,c) => { // Gen 35: frost lies where the prints were
  const b=c<0.3?0:c<0.6?1:2,r=(0.55+0.6*c)*(0.75+0.5*rng2());
  fr[b].moveTo(x+r,y); fr[b].arc(x,y,r,0,TAU); };
 for (let i=0; i<tips.length; i += 3) {
  const x=tips[i],y=tips[i+1],[g,c]=coldAt(x,y);
  if (rng2()>g*(0.4+0.5*c)*tips[i+2]||hypot((x-WET[0])/15,(y-WET[1])/7)<1) continue;
  rng2(); dot(x,y,c);
 }
 // frost settled along her way too
 for (let i=0; i<320; i++) { const f=rng2()*5.999,k=floor(f),u=f-k,A=PT[k],B=PT[k+1];
  const x=A[0]+(B[0]-A[0])*u+(rng2()-0.5)*20,y=A[1]+(B[1]-A[1])*u+(rng2()-0.5)*56,[g,c]=coldAt(x,y);
  if (g>0.5&&y>T(x)+4) dot(x,y,min(c,0.5)); }
 // the breath's rime downwind of the wet patch
 for (let i=0; i<45; i++) { const a=-0.7+(rng2()-0.5)*4.4,r=1.15+0.9*rng2() ** 1.5;
  dot(WET[0]+cos(a)*r*13,WET[1]+sin(a)*r*5.5,0.2); }
 ctx.save();
 fr.forEach((P,k) => { ctx.fillStyle=`rgba(200,216,238,${FA[k]})`; ctx.fill(P); });
 // the wet patch: breath lying unfrozen
 ctx.translate(WET[0],WET[1]); ctx.scale(1,0.42);
 const wg=ctx.createRadialGradient(0,0,0,0,0,13);
 wg.addColorStop(0,'rgba(1,1,2,0.98)'); wg.addColorStop(0.7,'rgba(2,2,3,0.92)'); wg.addColorStop(1,'rgba(2,2,3,0)');
 ctx.fillStyle=wg; ctx.beginPath(); ctx.arc(0,0,13,0,TAU); ctx.fill();
 ctx.strokeStyle='rgba(120,136,160,0.5)'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(0,0,8,-2.5,-1.3); ctx.stroke(); // cold sky on the water
 ctx.restore();
 // == Gen 32 — koji: a living crust of white mould on rice grain
 // kept off a band before her face; Gen 33 dimmed (KJ), drawn back (kZ<1);
 // Gen 35: a cool grey-umber that reads as shadow.
 const KJ=0.1,kZ=(x,y) => { const dx=(x-850)/192,dy=(y-1000)/140,a=atan2(dy,dx);
  return hypot(dx,dy)/(1.02+0.16*(vn(a*6+3)-0.5)+0.09*(vn(a*23+17)-0.5)-0.38*max(0,1-abs(a+0.5)/0.24)); }; // Gen 36: a tapering tongue toward the pit
 const BD=[[878,1090],[868,1010],[860,958],[822,908],[772,870],[728,846],[690,818]];
 const kOK=(x,y,m) => {
  if (y<E(x)+3+m||kZ(x,y)<1+m/160) return false;
  let k=1; while (k<6&&BD[k][1]>y) k++;
  const [a,b]=[BD[k-1],BD[k]],t=clamp01((y-a[1])/(b[1]-a[1]));
  if (x<a[0]+(b[0]-a[0])*t) return false;
  let d=1e9; // distance to the band's spine
  for (let i=0; i<6; i++) { const A=BD[i],B=BD[i+1],sx=B[0]-A[0],sy=B[1]-A[1],u=clamp01(((x-A[0])*sx+(y-A[1])*sy)/(sx*sx+sy*sy));
   d=min(d,hypot(x-A[0]-sx*u,y-A[1]-sy*u)); }
  if (d<25+85*smooth(885,835,y)+14*n2(x/10,y/16)+m) return false;
  return hypot((x-915)/1.8,(y-955)*1.3)>15+m; // Gen 36: off the seedlings; the prints' and course's ground released
 };
 const kR=(x,y) => hypot((x-905)/265,(y-1012)/180)+0.2*(n2(x/42,y/30)-0.5);
 const kD=(x,y) => { const r=kR(x,y); return max(1-smooth(0.6,0.86,r),(1-smooth(0.86,1.1,r))*smooth(0.5,0.64,n2(x/19+3,y/14))); };
 const kGap=(x,y) => hollowQ(x,y)<1&&n2(x/8+11,y/4.5)<0.3; // holes where the embers show
 { // the mat beneath: grey-white shade between the grains
  const X0=820,Y0=760,id=ctx.getImageData(X0,Y0,W-X0,H-Y0),d=id.data;
  for (let yy=Y0; yy<H; yy++) for (let xx=X0; xx<W; xx++) {
   const X=xx+0.5,Y=yy+0.5,a=smooth(0.55,0.85,kD(X,Y));
   if (a<=0||kGap(X,Y)||!kOK(X,Y,14)) continue; // held back from the edges
   const l=0.8+0.2*n2(X/11,Y/8),j=((yy-Y0)*(W-X0)+xx-X0)*4;
   for (let q=0; q<3; q++) d[j+q] += ([176,170,160][q]*KJ*l-d[j+q])*a;
  }
  ctx.putImageData(id,X0,Y0);
 }
 // the grains: lumpy rice, each shading the one behind
 const GR=[];
 for (let n=0; n<22000; n++) { const x=830+rng2()*250,y=770+rng2()*310,D=kD(x,y);
  if (rng2()<D*(kOK(x,y,16)?1.15:0.5)*smooth(1,1.25,kZ(x,y))&&!kGap(x,y)&&kOK(x,y,3)) GR.push([x,y,D]); }
 GR.sort((a,b) => a[1]-b[1]);
 for (const [x,y,D] of GR) {
  const a=rng2()*TAU,rx=2.3+1.3*rng2(),ry=rx*(0.45+0.15*rng2()),v=clamp01(0.75*n2(x/13,y/9)+0.3*rng2());
  ctx.fillStyle=`rgba(12,12,12,${0.6*D})`; ctx.beginPath(); ctx.ellipse(x-0.8,y+1.1,rx,ry+0.4,a,0,TAU); ctx.fill();
  ctx.fillStyle=`rgb(${(176 + 34*v)*KJ | 0},${(170 + 33*v)*KJ | 0},${(160 + 32*v)*KJ | 0})`; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,a,0,TAU); ctx.fill();
  ctx.fillStyle='rgba(54,53,50,0.5)'; ctx.beginPath(); ctx.ellipse(x+0.5,y-0.4,rx*0.5,ry*0.45,a,0,TAU); ctx.fill();
 }
 // the hyphae: fine hairs pushing out from every edge
 const kF=(x,y) => (kOK(x,y,3)&&!kGap(x,y)?kD(x,y):0);
 ctx.lineCap='round'; ctx.lineWidth=0.5;
 for (let n=0; n<26000; n++) {
  let x=830+rng2()*250,y=760+rng2()*320; const D=kD(x,y),f=kF(x,y);
  const gx=kF(x+3,y)-kF(x-3,y),gy=kF(x,y+3)-kF(x,y-3),g=hypot(gx,gy);
  const p=(g>0.05&&f>0.05?0.6:D>0.6?0.03:0.07*(1-smooth(1.0,1.22,kR(x,y))))*(0.15+0.85*smooth(1,1.2,kZ(x,y)));
  if (rng2()>p||!kOK(x,y,0)) continue;
  let a=g>0.05?atan2(-gy,-gx):atan2(y-1012,x-905);
  a += (rng2()-0.5)*1.4;
  ctx.strokeStyle=`rgba(60,58,56,${0.4 + 0.5*rng2()})`; ctx.beginPath(); ctx.moveTo(x,y);
  for (let s=0,L=(4+11*rng2())*(0.3+0.7*smooth(1,1.25,kZ(x,y))); s<L; s += 0.8) {
   a += (rng2()-0.5)*0.35; x += cos(a)*0.8; y += sin(a)*0.8*FS;
   if (!kOK(x,y,0)) break;
   ctx.lineTo(x,y);
  }
  ctx.stroke();
 }
 // Gen 33: at the retreating edge, sparse short hairs dying back, broken off
 for (let n=0; n<9000; n++) {
  let x=700+rng2()*380,y=780+rng2()*300; const z=kZ(x,y);
  if (z<0.95||z>1.08||rng2()>0.6*kD(x,y)||hollowQ(x,y)<1.1||y<E(x)+4) continue;
  let a=atan2(y-1000,x-850)+Math.PI+(rng2()-0.5)*2;
  ctx.strokeStyle=`rgba(66,64,61,${0.2 + 0.3*rng2()})`; ctx.beginPath(); ctx.moveTo(x,y);
  for (let s=0,L=1.5+4*rng2(); s<L; s += 0.8) { a += (rng2()-0.5)*0.9; x += cos(a)*0.8; y += sin(a)*0.8*FS; ctx.lineTo(x,y); }
  ctx.stroke();
 }
 // == Gen 36 — the sprout becomes a flush: five tiny two-leaf seedlings on the rim
 // ahead of the muzzle, the purest green below the spiral. The leader, nearest
 // her and a step ahead, has opened one true leaf.
 { ctx.save(); ctx.lineCap='round';
  for (const [x,k,lead,l] of [[890,0.95,1,-1],[902,0.75,2,1.5],[923,0.65,0,2],[935,0.85,0,0.5]]) { // l: each leans its own way; Gen 37: one step further off; Gen 38: the third moved to her
   let y=HC.y; while (hollowQ(x,y)<1) y--;
   ctx.strokeStyle='rgb(22,40,24)'; ctx.lineWidth=1.2*k; // Gen 40: dimmed to the ember's reach ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x-1.5*k,y-6*k,x+l,y-11*k); ctx.stroke();
   for (const s of [-1,1]) {
    const qx=x+l+s*4.4*k,qy=y-12*k,qa=-s*0.35+l*0.08,bt=lead===1&&s<0,bx=qx-2.6*k,by=qy-1.6*k,br=4.6*k;
    ctx.save(); if (bt) { ctx.beginPath(); ctx.rect(0,0,W,H); ctx.arc(bx,by,br,0,TAU); ctx.clip('evenodd'); } // Gen 37: the nearest, bitten in half long ago
    ctx.fillStyle='rgb(34,62,32)'; ctx.beginPath(); ctx.ellipse(qx,qy,4.6*k,2.2*k,qa,0,TAU); ctx.fill();
    ctx.strokeStyle=`rgba(${EMB},0.32)`; ctx.lineWidth=0.7; ctx.beginPath(); ctx.ellipse(qx,qy,4.2*k,1.8*k,qa,3.5,5.9); ctx.stroke(); ctx.restore();
    if (bt) { ctx.save(); ctx.beginPath(); ctx.ellipse(qx,qy,4.9*k,2.5*k,qa,0,TAU); ctx.clip(); // its crescent edge, browned and dry, nicked by teeth
     ctx.strokeStyle='rgb(84,50,22)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(bx,by,br+0.4,-1.6,1.6); ctx.stroke();
     ctx.fillStyle='rgb(48,30,14)'; for (let t=-1.2; t<1.3; t += 0.6) { ctx.beginPath(); ctx.arc(bx+cos(t)*(br+0.5),by+sin(t)*(br+0.5),0.9,0,TAU); ctx.fill(); }
     ctx.restore(); }
   }
   if (lead>1) { // the true leaf on a short petiole, its right edge catching the amber
    const X=x+l-1.2,Y=y-18.5*k;
    ctx.strokeStyle='rgb(22,40,24)'; ctx.lineWidth=0.9; ctx.beginPath(); ctx.moveTo(x+l,y-11*k); ctx.lineTo(X+0.6,Y+3); ctx.stroke();
    ctx.fillStyle='rgb(38,68,34)'; ctx.beginPath(); ctx.ellipse(X,Y,2.4,4,-0.25,0,TAU); ctx.fill();
    ctx.strokeStyle=`rgba(${EMB},0.45)`; ctx.lineWidth=0.8; ctx.beginPath(); ctx.ellipse(X,Y,2.2,3.8,-0.25,-1.3,1.1); ctx.stroke();
    ctx.strokeStyle='rgba(16,34,20,0.9)'; ctx.lineWidth=0.5; ctx.beginPath(); ctx.moveTo(X+0.5,Y+3); ctx.lineTo(X-0.4,Y-3); ctx.stroke(); // midrib
   }
  }
  ctx.restore(); }
}

// == Gen 38's walker: the trail of boot prints, erased in Gen 40. One print is
// left at the pit's rim, stepping away from her: the heel pressed deep into the
// ash, its far wall and lip catching the ember from below; the toe dissolving.
{
 const x=902,y=1052,a=0.14,k=1.12;
 ctx.save(); ctx.translate(x,y); ctx.scale(1,0.55); ctx.rotate(a); ctx.scale(k,k); // ground units, toe to +x
 const S=new Path2D(); S.ellipse(13,0,23,14,0,0,TAU); S.ellipse(-24,0,12,12,0,0,TAU); S.rect(-24,-10,38,20);
 const fade=(c,a0) => { const g=ctx.createLinearGradient(-37,0,34,0); g.addColorStop(0,`rgba(${c},${a0})`); g.addColorStop(0.42,`rgba(${c},${a0*0.55})`); g.addColorStop(1,`rgba(${c},0)`); return g; };
 // the ash shoved up round the heel, its ember side warm
 ctx.strokeStyle=fade('40,26,20',0.9); ctx.lineWidth=4; ctx.stroke(S);
 ctx.fillStyle=fade('3,3,3',1); ctx.fill(S); // the floor: deep at the heel, nothing at the toe
 ctx.save(); ctx.clip(S); // the lugs, only where the weight fell
 ctx.fillStyle='rgba(16,14,13,0.9)'; for (let u=-34; u<-14; u += 6) ctx.fillRect(u,-9,3.2,18);
 ctx.fillStyle='rgba(12,11,10,0.5)'; for (let u=-2; u<14; u += 7) for (const o of [-1,1]) ctx.fillRect(u,o>0?1.5:-10.5,4,9);
 ctx.restore();
 // Gen 42: its heel-wall crescent and warm lip put out; the one rim rule lights it
 ctx.restore();
}
// == Gen 41 — relief in place: a second print arriving, toe toward her, laid
// heel-to-toe over the one leaving. Fresh, pressed at the toe; its toe's far
// wall takes the ember faintly; its heel fades into the dark.
{
 const x=884,y=1059,a=Math.PI+0.26,k=1.1;
 ctx.save(); ctx.translate(x,y); ctx.scale(1,0.55); ctx.rotate(a); ctx.scale(k,k); // ground units, toe to +x
 const S=new Path2D(); S.ellipse(13,0,23,14,0,0,TAU); S.ellipse(-24,0,12,12,0,0,TAU); S.rect(-24,-10,38,20);
 const fade=(c,a0) => { const g=ctx.createLinearGradient(37,0,-37,0); g.addColorStop(0,`rgba(${c},${a0})`); g.addColorStop(0.5,`rgba(${c},${a0*0.5})`); g.addColorStop(1,`rgba(${c},0)`); return g; };
 ctx.strokeStyle=fade('44,28,20',0.85); ctx.lineWidth=3.4; ctx.stroke(S); // ash pushed up round the toe
 ctx.fillStyle=fade('2,2,2',1); ctx.fill(S); // the floor: deep at the toe, gone at the heel
 ctx.save(); ctx.clip(S);
 ctx.fillStyle='rgba(15,13,12,0.85)'; for (let u=4; u<32; u += 6) ctx.fillRect(u,-11,3.2,22); // crisp lugs at the toe
 ctx.fillStyle='rgba(10,9,9,0.35)'; for (let u=-34; u<-16; u += 7) ctx.fillRect(u,-8,3,16); // the heel barely there
 // Gen 42: its far-wall glow, floor warmth and lip put out; the rim rule lights it
 ctx.restore(); ctx.restore();
}
// == Gen 42 — arrival: three prints from where the ring breaks off, toward the
// ember; gaps ~1 : 0.6; the third is the pair above. Bodies only, ground ink.
const BOOT=(u,v) => { // signed distance to the boot sole, in print units (toe +u)
 const e=(hypot((u-13)/23,v/14)-1)*14,c=hypot(u+24,v)-12,bx=max(abs(u+5)-19,abs(v)-10);
 return min(e,c,bx); };
const STEPS=[ // x,y on screen, heading a (toe), scale k, rim level
 { x: 1045,y: 975,a: 117*deg,k: 1.04,lv: 0.15 },
 { x: 985,y: 1060,a: 150*deg,k: 1.08,lv: 0.45 },
 { x: 884,y: 1059,a: Math.PI+0.26,k: 1.1,lv: 1,pair: { x: 902,y: 1052,a: 0.14,k: 1.12 } } // the pair: Gen 38/41
];
for (const P of STEPS.slice(0,2)) {
 ctx.save(); ctx.translate(P.x,P.y); ctx.scale(1,0.55); ctx.rotate(P.a); ctx.scale(P.k,P.k);
 const S=new Path2D(); S.ellipse(13,0,23,14,0,0,TAU); S.ellipse(-24,0,12,12,0,0,TAU); S.rect(-24,-10,38,20);
 const g=ctx.createLinearGradient(37,0,-37,0); g.addColorStop(0,'rgba(3,3,3,0.92)'); g.addColorStop(0.55,'rgba(3,3,3,0.8)'); g.addColorStop(1,'rgba(3,3,3,0.55)');
 ctx.fillStyle=g; ctx.fill(S);
 ctx.save(); ctx.clip(S); ctx.fillStyle='rgba(9,8,8,0.7)';
 for (let u=4; u<32; u += 6) ctx.fillRect(u,-11,3.2,22); for (let u=-34; u<-16; u += 7) ctx.fillRect(u,-8,3,16); // the lugs
 ctx.restore(); ctx.restore();
}
// == Gen 39 — the ember: one low, dim, dull orange-red coal in the pit, the only
// light. Its glow grazes the ground, flattened, and dies long before the ring.
{
 ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.translate(HOT.x,HOT.y); ctx.scale(1,0.28);
 const g=ctx.createRadialGradient(0,0,0,0,0,150);
 [[0,0.36],[0.1,0.18],[0.35,0.06],[0.7,0.015],[1,0]].forEach(([p,o]) => g.addColorStop(p,`rgba(${EMB},${o})`));
 ctx.fillStyle=g; ctx.fillRect(-150,-150,300,300); ctx.restore();
 ctx.save(); ctx.translate(HOT.x,HOT.y);
 ctx.fillStyle='rgb(24,13,9)'; ctx.beginPath(); ctx.ellipse(0,0,9,4.5,0.1,0,TAU); ctx.fill(); // the coal
 const c=ctx.createRadialGradient(-1,-1,0,-1,-1,8); c.addColorStop(0,`rgba(${EMB},0.95)`); c.addColorStop(0.45,'rgba(150,42,15,0.7)'); c.addColorStop(1,'rgba(80,18,8,0)');
 ctx.scale(1,0.5); ctx.fillStyle=c; ctx.beginPath(); ctx.arc(0,0,8,0,TAU); ctx.fill(); ctx.restore();
}

// == Gen 26 — the calf, bedded down at sleep onset, beside the hollow
// Legs folded, head lowered, one ear swung back; rim-lit red.
// Gen 38: doubled (Z maps her old units), neck stretched to the seedling.
let MZ,CHIN,EARP,HEADP;
{
 const TX=-870,TY=-1022,Z=([x,y]) => [2*x+TX,2*y+TY];
 const curve=(Q,p=ctx) => { const n=Q.length; if (p===ctx) ctx.beginPath();
  p.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2);
  for (let k=0; k<n; k++) { const a=Q[k],b=Q[(k+1)%n]; p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); }
  p.closePath(); };
 // the head's frame: u poll to muzzle, v toward the jaw
 const th=26*deg,Ux=cos(th),Uy=sin(th),HS=0.82,PX=814,PY=956; // Gen 38: lower, further
 const hp0=(u,v) => [PX+HS*(u*Ux-v*Uy),PY+HS*(u*Uy+v*Ux)],hp=(u,v) => Z(hp0(u,v));
 const BODY=[[612,984],[626,954],[668,940],[722,942],[768,950],[792,972],[796,1004],[780,1030],[730,1038],[660,1038],[618,1030],[604,1008]].map(Z);
 const HIND=[[630,1000],[602,1024],[578,1036],[580,1044],[640,1045],[672,1030]].map(Z);
 const FORE=[[748,1022],[790,1024],[824,1033],[828,1043],[790,1046],[744,1044]].map(Z);
 const NECK=[[746,950],[786,940],[818,946],[838,964],[834,990],[808,997],[782,998],[764,984]].map(Z); // stretched to its full length
 const HEAD=[[-6,-14],[10,-20],[30,-19],[50,-14],[64,-9],[72,-4],[76,3],[74,9],[66,13],[48,22],[26,28],[6,26],[-8,16],[-10,2]].map(([u,v]) => hp(u,v));
 // the ear: big, swung back, aimed up the line to her last print
 // Gen 42: she hears it in her sleep: the ear lifts and turns ~30° toward the last print
 const ea=atan2(MPL[1]-951,MPL[0]-796)+30*deg,eb=[PX-4,PY+2],EL=60,en=[-sin(ea),cos(ea)];
 const EAR=[[0,-4],[0.35,-8],[0.75,-7],[0.97,-2],[1,1],[0.8,6],[0.35,7],[0,4]].map(([f,o]) =>
  Z([eb[0]+cos(ea)*EL*f+en[0]*o,eb[1]+sin(ea)*EL*f+en[1]*o]));
 const SIL=[HIND,BODY,FORE,NECK,EAR,HEAD],BX0=262,BY0=780,BW=670,BH=H-780;
 MZ=hp(76,3); CHIN=Z(hp0(56,22)); EARP=EAR; HEADP=HEAD;
 // a soft contact shadow on the ground under it
 ctx.save(); ctx.translate(...Z([700,1040])); ctx.scale(1,0.12);
 const cs=ctx.createRadialGradient(0,0,0,0,0,300); cs.addColorStop(0,'rgba(0,0,0,0.6)'); cs.addColorStop(1,'rgba(0,0,0,0)');
 ctx.fillStyle=cs; ctx.beginPath(); ctx.arc(0,0,300,0,TAU); ctx.fill(); ctx.restore();
 // Gen 29: the low moon lays her long soft shadow over the frost
 const YB=2*1044+TY;
 ctx.save(); ctx.filter='blur(12px)'; ctx.fillStyle='rgba(0,0,0,0.6)'; ctx.setTransform(1,0,2.6,0.3,-2.6*YB,0.7*YB);
 for (const S of SIL) { curve(S); ctx.fill(); } ctx.restore();
 // Gen 34 — the thaw: her warmth has melted the frost to dark damp ground
 // round belly, flanks and rump; never a light
 ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,H); ctx.ellipse(HC.x,HC.y,HRX+8,HRY+8,0,0,TAU); ctx.clip('evenodd');
 const tg=ctx.createLinearGradient(0,2*922+TY,0,2*972+TY); tg.addColorStop(0,'rgba(9,7,5,0)'); tg.addColorStop(1,'rgba(5,4,3,0.95)');
 ctx.filter='blur(16px)'; ctx.fillStyle=ctx.strokeStyle=tg; ctx.lineWidth=200; ctx.lineJoin='round';
 for (const S of [HIND,BODY,FORE,NECK]) { curve(S); ctx.fill(); ctx.stroke(); }
 ctx.beginPath(); ctx.ellipse(...Z([540,1058]),184,38,0.04,0,TAU); ctx.fill();
 ctx.filter='none'; ctx.lineWidth=0.6; ctx.strokeStyle='rgba(104,112,124,0.11)'; ctx.beginPath(); // the faintest wet sheen
 for (let k=0; k<60; k++) { const x=170+640*hash(k,601),y=1064+14*hash(k,602),l=3+7*hash(k,603); ctx.moveTo(x,y); ctx.lineTo(x+l,y+0.3); }
 ctx.stroke(); ctx.restore();
 // --- the mask: the silhouette laid down in pure blue over a snapshot
 const before=ctx.getImageData(BX0,BY0,BW,BH),b0=before.data;
 ctx.fillStyle='#0000ff';
 for (const S of SIL) { curve(S); ctx.fill(); }
 const a0=ctx.getImageData(BX0,BY0,BW,BH).data,MK=new Float32Array(BW*BH);
 for (let i=0; i<BW*BH; i++) { const o=b0[i*4+2]; MK[i]=o>=255?0:clamp01((a0[i*4+2]-o)/(255-o)); }
 const mAt=(x,y) => { const xi=Math.round(x),yi=Math.round(y);
  return xi<0||yi<0||xi>=BW||yi>=BH?0:MK[yi*BW+xi]; };
 const edge=(xx,yy,tx,ty) => { let lx=tx-xx,ly=ty-yy; const ll=hypot(lx,ly)||1; lx /= ll; ly /= ll; // Gen 38: rims at her new scale
  return max(1-mAt(xx+2*lx,yy+2*ly),0.62*(1-mAt(xx+4*lx,yy+4*ly)),0.3*(1-mAt(xx+6*lx,yy+6*ly))); };
 // Gen 39: every rim (red, moon, amber) put out. The one key is the ember below:
 // it reaches the muzzle, chin and throat; her back falls away into black
 const KL=[(HOT.x-TX)/2,(HOT.y-TY)/2],KM=Z(KL),[cx_,cy_]=hp0(56,22);
 for (let yy=0; yy<BH; yy++) for (let xx=0; xx<BW; xx++) {
  const i=yy*BW+xx,a=MK[i],j=i*4; if (a<=0) continue;
  const X=(BX0+xx+0.5-TX)/2,Y=(BY0+yy+0.5-TY)/2; // in her old units
  const dk=hypot(X-KL[0],Y-KL[1]),up=edge(xx,yy,KM[0]-BX0,KM[1]-BY0);
  const sh=(0.85+0.15*hash(xx >> 3,(yy >> 3)+4242))*(0.3+0.7*exp(-dk/110)); // a breath of texture, fading to black
  let R=11*sh,G=8*sh,B=7*sh;
  const chin=up*exp(-((X-cx_) ** 2+(Y-cy_) ** 2)/260);
  const k=0.55*(up*exp(-dk/30)*1.5+0.2*exp(-dk/44)+0.7*chin);
  R += EMB[0]*k; G += EMB[1]*k; B += EMB[2]*k;
  b0[j]=b0[j]*(1-a)+min(190,R)*a; b0[j+1]=b0[j+1]*(1-a)+min(255,G)*a; b0[j+2]=b0[j+2]*(1-a)+min(255,B)*a;
 }
 ctx.putImageData(before,BX0,BY0);
 // the glow the chin sits in
 const [gx,gy]=Z([cx_,cy_+6]);
 ctx.save(); ctx.globalCompositeOperation='lighter';
 const gl=ctx.createRadialGradient(gx,gy,0,gx,gy,60);
 gl.addColorStop(0,`rgba(${EMB},0.1)`); gl.addColorStop(1,`rgba(${EMB},0)`);
 ctx.fillStyle=gl; ctx.fillRect(gx-64,gy-64,128,128); ctx.restore();
 ctx.save(); ctx.lineCap='round';
 // the eye: a half-shut lid, one short line lit faintly from below
 const e1=hp(24,-3),e2=hp(33,0),e3=hp(29,2);
 ctx.strokeStyle='rgba(150,62,34,0.75)'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.moveTo(...e1); ctx.quadraticCurveTo(...e3,...e2); ctx.stroke();
 // the forehead whorl: still the faint dark-red trace
 const [wx,wy]=hp(13,-10);
 ctx.strokeStyle='rgba(70,14,10,0.5)'; ctx.lineWidth=1.6; ctx.beginPath();
 for (let a=0; a<=2.3*TAU; a += 0.06) { const r=1.2+10.8*a/(2.3*TAU),x=wx+cos(a-1.2)*r,y=wy+sin(a-1.2)*r*0.9; a?ctx.lineTo(x,y):ctx.moveTo(x,y); }
 ctx.stroke();
 // the call: one faint broken arc from the mouth
 const [ox,oy]=hp(80,12),oa=th-0.5;
 for (let s=0; s<6; s++) {
  const a0_=oa-0.9+s*0.32;
  ctx.strokeStyle=`rgba(63,96,118,${0.07*(1 - s / 6)})`; ctx.lineWidth=1.2;
  ctx.beginPath(); ctx.arc(ox,oy,32,a0_,a0_+0.18); ctx.stroke();
 }
 ctx.restore();
 // Gen 31's course line and the shawl it frayed into: pulled off her back in Gen 40
 // Gen 38's cord, Gen 39's pulled-glass cane and its hot end, Gen 37's furrow
 // and Gen 40's seam: all taken in Gen 41. Her rump is healed whole, one dark.
 // == Gen 38 — the seedling moved to her, on its own small fresh mound of dark
 // turf: whole, matte green, its leaf touching her muzzle at the cord's limit
 { const x=MZ[0]+9.6,y=MZ[1]+12.5;
  ctx.fillStyle='rgb(13,10,8)'; ctx.beginPath(); ctx.ellipse(x,y+1.5,15,5,0,0,TAU); ctx.fill();
  ctx.fillStyle='rgb(22,17,13)'; for (let k=0; k<9; k++) { ctx.beginPath(); ctx.arc(x-12+24*hash(k,71),y+3*hash(k,72)-0.5,0.8+hash(k,73),0,TAU); ctx.fill(); }
  ctx.strokeStyle='rgb(24,34,20)'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x-1.5,y-6,x,y-11); ctx.stroke();
  // Gen 39: the ember behind and below shines through the leaf: translucent, green-amber
  for (const q of [-1,1]) { const lx=x+q*4.4,an=-q*0.35;
   ctx.fillStyle='rgba(54,62,24,0.9)'; // Gen 40: only the ember's light ctx.beginPath(); ctx.ellipse(lx,y-12,4.6,2.2,an,0,TAU); ctx.fill();
   ctx.fillStyle='rgba(132,92,34,0.45)'; ctx.beginPath(); ctx.ellipse(lx,y-12,3.3,1.3,an,0,TAU); ctx.fill();
   ctx.strokeStyle='rgba(52,76,26,0.85)'; ctx.lineWidth=0.5; ctx.beginPath(); ctx.moveTo(lx-4*cos(an),y-12-4*sin(an)); ctx.lineTo(lx+4*cos(an),y-12+4*sin(an)); ctx.stroke(); }
  ctx.globalCompositeOperation='lighter'; const lg=ctx.createRadialGradient(x,y-12,0,x,y-12,13);
  lg.addColorStop(0,'rgba(150,90,30,0.06)'); lg.addColorStop(1,'rgba(150,150,40,0)'); ctx.fillStyle=lg; ctx.fillRect(x-13,y-25,26,26);
  ctx.globalCompositeOperation='source-over'; }
 ctx.restore();
}


// == Gen 42 — the lighting rule for the arrival. Each print's edge that faces
// the ember takes a thin crisp line (no blur, no wash) in the orange sampled
// from her lit chin; the far side melts into black. A whisper at the first
// step, 45% at the second, full at the last, never brighter than the chin.
{
 // sample the chin: the brightest warm pixel where the ember meets her jaw
 const sd=ctx.getImageData(floor(CHIN[0])-16,floor(CHIN[1])-16,33,33).data;
 let CC=[EMB[0]*0.6,EMB[1]*0.6,EMB[2]*0.6],best=-1;
 for (let i=0; i<sd.length; i += 4) { const v=sd[i]+sd[i+1]*0.5; if (v>best) { best=v; CC=[sd[i],sd[i+1],sd[i+2]]; } }
 const shapes=(P) => [P,...(P.pair?[P.pair]:[])];
 for (const P of STEPS) {
  const SH=shapes(P);
  // the ember's direction in world-ground units (y unforeshortened)
  const ex=HOT.x-P.x,ey=(HOT.y-P.y)/0.55,el=hypot(ex,ey),Ex=ex/el,Ey=ey/el;
  const x0=floor(P.x-60),x1=ceil(P.x+80),y0=floor(P.y-34),y1=min(H-1,ceil(P.y+34));
  const img=ctx.getImageData(x0,y0,x1-x0+1,y1-y0+1),d=img.data,IW=x1-x0+1;
  for (let yy=y0; yy<=y1; yy++) for (let xx=x0; xx<=x1; xx++) {
   const X=xx+0.5,Y=yy+0.5;
   let sBest=1e9,fBest=0;
   for (const Q of SH) {
    // screen -> print units: undo translate, scale(1,0.55), rotate(a), scale(k)
    const gx=X-Q.x,gy=(Y-Q.y)/0.55,ca=cos(Q.a),sa=sin(Q.a);
    const u=(gx*ca+gy*sa)/Q.k,v=(-gx*sa+gy*ca)/Q.k,f=BOOT(u,v);
    const nu=BOOT(u+0.5,v)-BOOT(u-0.5,v),nv=BOOT(u,v+0.5)-BOOT(u,v-0.5),nl=hypot(nu,nv)||1;
    const wx=(nu*ca-nv*sa)/nl,wy=(nu*sa+nv*ca)/nl; // outward normal, world-ground
    const ss=f*Q.k*hypot(wx,wy*0.55); // distance in screen pixels along the normal
    if (ss<sBest) { sBest=ss; fBest=wx*Ex+wy*Ey; }
   }
   if (sBest>1||sBest<-2.4) continue;
   const line=clamp01(sBest+1.6)*clamp01(0.4-sBest); // ~1.5 px, hard edged
   const a=line*smooth(0.12,0.85,fBest)*P.lv;
   if (a<=0.002) continue;
   const j=((yy-y0)*IW+(xx-x0))*4;
   for (let q=0; q<3; q++) d[j+q] += (CC[q]-d[j+q])*a;
  }
  ctx.putImageData(img,x0,y0);
 }
 // the ear's own faint ember rim, on the edge toward the coal, kept off the head
 const curve=(Q) => { const n=Q.length; ctx.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2);
  for (let k=0; k<n; k++) { const a=Q[k],b=Q[(k+1)%n]; ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); } ctx.closePath(); };
 ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,H); curve(HEADP); ctx.clip('evenodd');
 const eb=EARP[0],et=EARP[4],mx=(eb[0]+et[0])/2,my=(eb[1]+et[1])/2,ax=et[0]-eb[0],ay=et[1]-eb[1],al=hypot(ax,ay);
 let nx=-ay/al,ny=ax/al; if (nx*(HOT.x-mx)+ny*(HOT.y-my)<0) { nx=-nx; ny=-ny; }
 const eg=ctx.createLinearGradient(mx-nx*4,my-ny*4,mx+nx*12,my+ny*12);
 eg.addColorStop(0,`rgba(${CC},0)`); eg.addColorStop(0.6,`rgba(${CC},0.1)`); eg.addColorStop(1,`rgba(${CC},0.32)`);
 ctx.strokeStyle=eg; ctx.lineWidth=1.2; ctx.beginPath(); curve(EARP); ctx.stroke(); ctx.restore();
}

// == Gen 34 — the clip, the loose end, the cold hook's rime, the breath
{
 [DEAF.x,DEAF.y]=rot(DEAF.x,DEAF.y); // Gen 36: the cold hook leans with the ring
 const TP=DEAF.P.map((p) => rot(...p)),ci=floor(TP.length*0.45),[X,Y]=TP[ci],ts=atan2(TP[ci+1][1]-TP[ci-1][1],TP[ci+1][0]-TP[ci-1][0]);
 ctx.save(); ctx.globalAlpha=emDim(DEAF.x,DEAF.y,HOT.x,HOT.y); // Gen 41: its rime dims with the ring
 // Gen 37: no clip here now; where it hung, a clean dark bare patch in the rime
 const bare=(x,y) => hypot(x-X,y-Y)<8;
 // rime: crisp blue-white needles all along the hook's outline; no glow
 const cr=(i,j) => hash(i*7+3,j+977),NP=new Path2D(),R0=DEAF.R*0.95;
 ctx.lineWidth=3; ctx.strokeStyle='rgba(176,198,226,0.3)'; ctx.beginPath(); TP.forEach((p) => bare(...p)?ctx.moveTo(...p):ctx.lineTo(...p)); ctx.stroke(); // a thin coat
 ctx.lineWidth=0.6; ctx.strokeStyle='rgba(210,226,250,0.6)'; ctx.beginPath(); ctx.arc(DEAF.x,DEAF.y,R0,0,TAU); ctx.stroke();
 for (let k=0; k<44; k++) { const a=k*TAU/44+0.1*cr(k,1),b=a+(cr(k,3)-0.5)*0.7,l=1.5+3.5*cr(k,2),x0=DEAF.x+cos(a)*R0,y0=DEAF.y+sin(a)*R0;
  NP.moveTo(x0,y0); NP.lineTo(x0+cos(b)*l,y0+sin(b)*l); }
 for (let k=2; k<TP.length-1; k += 3) { const t=atan2(TP[k+1][1]-TP[k-1][1],TP[k+1][0]-TP[k-1][0]);
  for (const s of [-1,1]) { const b=t+s*(1.25+0.5*(cr(k,s+5)-0.5)),l=1.2+3*cr(k,s+8),x0=TP[k][0]-sin(t)*s*1.8,y0=TP[k][1]+cos(t)*s*1.8;
   if (!bare(x0,y0)) { NP.moveTo(x0,y0); NP.lineTo(x0+cos(b)*l,y0+sin(b)*l); } } }
 for (let k=0; k<4; k++) { const a=-2.2+1.1*k; plate(NP,DEAF.x+cos(a)*(R0+1),DEAF.y+sin(a)*(R0+1),2.2+0.6*cr(k,11),cr(k,12)*TAU); }
 ctx.lineWidth=0.65; ctx.strokeStyle='rgba(224,238,255,0.55)'; ctx.stroke(NP);
 ctx.fillStyle='rgba(3,3,4,0.9)'; ctx.beginPath(); ctx.ellipse(X,Y,5,7,ts,0,TAU); ctx.fill(); // the bare patch
 ctx.strokeStyle='rgba(120,124,132,0.5)'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.ellipse(X,Y,2.6,4.8,ts,0.4,2.2); ctx.stroke(); // a faint dent in the stem
 // Gen 41: the clip unhooked; its hook hangs empty, one faint dent where it bit
 { const NP2=NEWC.P.map((p) => rot(...p)),ni=floor(NP2.length*0.45),[CX,CY]=NP2[ni],nt=atan2(NP2[ni+1][1]-NP2[ni-1][1],NP2[ni+1][0]-NP2[ni-1][0]);
  ctx.strokeStyle='rgba(120,124,132,0.22)'; ctx.lineWidth=0.6; ctx.beginPath(); ctx.ellipse(CX,CY,2.6,4.8,nt,0.4,2.2); ctx.stroke(); }
 ctx.globalAlpha=1;
 // the breath: one tiny colourless wisp leaving the nostrils, up and away, thinning to nothing
 ctx.translate(MZ[0]-846,MZ[1]-997); // Gen 36: from the new muzzle
 const bg=ctx.createLinearGradient(846,996,870,962); bg.addColorStop(0,'rgba(198,202,206,0.14)'); bg.addColorStop(1,'rgba(198,202,206,0)');
 ctx.filter='blur(1.2px)'; ctx.strokeStyle=bg;
 for (let k=0; k<3; k++) { ctx.lineWidth=3.4-k; ctx.beginPath(); ctx.moveTo(846+k,997-k);
  ctx.bezierCurveTo(857,992-2*k,853+2*k,978,866+3*k,963-2*k); ctx.stroke(); }
 ctx.restore();
}

// Gen 35's raking light, put out in Gen 39: the ember is the only light

// == Gen 23 — one cold star, on the cord's vertical
{
 const sx=Math.round(AXX-0.5),sy=46,star=[68,77,92],sd=ctx.getImageData(sx-1,sy-1,3,3),d=sd.data;
 for (let k=0; k<9; k++) { const w=k===4?1:(k%2?0.28:0.08);
  for (let q=0; q<3; q++) d[k*4+q] += (star[q]-d[k*4+q])*w; }
 ctx.putImageData(sd,sx-1,sy-1);
}

// the origin flaw: one pixel, still the lamp
ctx.fillStyle='#6a6156';
{ const [a,b]=rot(pxX+0.5,pxY+0.5); ctx.fillRect(floor(a),floor(b),1,1); } // Gen 36: it leans with the ring
// Gen 5: the amber pixel stays
ctx.fillStyle='#ffb040';
ctx.fillRect(840,905,1,1);
}
