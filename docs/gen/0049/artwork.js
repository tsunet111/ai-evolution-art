// Generation 49 — the kiln. Behind the hollow a sun-like disc is half-risen on the horizon,
// squashed and sliced by the cold air, deep red below to amber, a thin green flash detached
// above it. The hollow, three times larger, is fired into a small bowl: the gold slumped into a
// thick glassy pool holding one opened cone; a lopsided crazed green glaze, glossy on the sunward
// lip. Through the widest crack a first-year jack pine rises to touch the green flash. The calf
// lies curled on the rim, black against the disc; her droplet is a hard glass bead on the lip.
// Generation 48 — the pour. The calf wakes and walks: her curled bed stays pressed in the frost
// on the bend, and a short row of small dark cloven prints runs along the horizon to the hollow.
// At the last one, on the rim, her spark runs over the lip and lines the hollow in a thin gilded
// skin, molten at the bottom, open and dark at the top. She stands dark at the rim, lit from below.
// Generation 47 — the spark. The proud first step cools under frost; its warmth walks on
// as one small identical ember at the toe of each of ~27 equal prints, laid on the ground
// and projected by the camera alone: round the bend, away, back along the horizon, and
// stopping one empty step short of the hollow. The calf sleeps on the bend with a spark of her own.
// Generation 46 — the low road. The camera drops to just above the frost.
// The sky draws back above a horizon two-fifths up; the three prints become a
// road receding into time: the fresh one huge at our feet, its toe lit ember
// orange; the middle small and settled on the bend; the oldest a green-capped
// sliver on the horizon, where the ring's lower arc sets. The spiral cools to wine.
// Lineage: 49 kiln; 48 pour; 47 spark; 46 low road; 45 succession; 44 tread; 43 hoarfrost; 42 arrival; 41 relief; 40 seam; 39 ember; 38 walker; 37 shortened; 36 strain; 35 rake; 34 thaw; 33 breath; 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
// 24 hollow; 22 calf; 21 birth; 17 delivery; 15 spiral; 13 egg; 12 pin; 10 ghost;
// 7 orbit; 5 amber; 4 mirror; 2 eclipse; 1 dot.
export default function draw(canvas,{width,height,random}){
const ctx=canvas.getContext('2d');
const W=width,H=height;
const {min,max,sin,cos,cosh,hypot,floor,ceil,atan2,pow,abs,exp,sqrt}=Math;
const cx=floor(W/2),cy=floor(H/2);
const TAU=Math.PI*2;
// Gen 16: a private PRNG for new things, so random() keeps its old jitter
let r2s=0x5eed16;
const rng2=()=>{r2s=(r2s+0x6d2b79f5) | 0;let t=Math.imul(r2s ^ (r2s >>> 15),1 | r2s);t=(t+Math.imul(t ^ (t >>> 7),61 | t)) ^ t;return ((t ^ (t >>> 14)) >>> 0)/4294967296;};

ctx.fillStyle='#000';
ctx.fillRect(0,0,W,H);

// --- small tools
// A soft gaussian deposit into a buffer.
function dabTo(x,y,sigma,put){
 const r=ceil(sigma*2.4),k=1/(2*sigma*sigma);
 const x0=max(0,floor(x-r)),x1=min(W-1,ceil(x+r));
 for (let yy=max(0,floor(y-r));yy<=min(H-1,ceil(y+r));yy++){
  const dy=yy+.5-y;
  for (let xx=x0;xx<=x1;xx++){
   const dx=xx+.5-x,w=exp(-(dx*dx+dy*dy)*k);
   if (w>.01) put(yy*W+xx,w);
 }
}
}
const dab=(buf,x,y,sigma,amt)=>dabTo(x,y,sigma,(i,w)=>{buf[i]+=amt*w;});
function hash(x,y){
 let h=(x*374761393+y*668265263) | 0;
 h=Math.imul(h ^ (h >>> 13),1274126177);
 return ((h ^ (h >>> 16)) >>> 0)/4294967296;
}
const clamp01=(v)=>(v<0?0:v>1?1:v);
const smooth=(a,b,v)=>{const t=clamp01((v-a)/(b-a));return t*t*(3-2*t);};
const wrapA=(a)=>atan2(sin(a),cos(a));
const deg=Math.PI/180;

const pxX=cx+16,pxY=cy; // the origin flaw (Gen 7: at the orbit's near focus)
const lx0=pxX+.5,ly0=pxY+.5; // the lamp: the centre of the pixel

const N2=W*H,F32=()=>new Float32Array(N2);
let sCov=F32(); // what the marks cover
let sR=F32(),sG=F32(),sB=F32(); // (Gen 17: rebound for the fingers' own layer)
const shadow=F32(); // shadow-streaks
const body=F32(); // scratch: a mark's body+tail
const tailB=F32(); // scratch: its tail alone
const bloom=F32(); // glow around the ring's lit faces
const rimL=F32(); // red rims, facing the pin
const stR=F32(),stG=F32(),stB=F32(); // Gen 15: the spiral strings' light
const xR=F32(),xG=F32(),xB=F32(); // Gen 17: the long-exposure streak

const dabRGB=(x,y,sigma,amt,t,R,G,B)=>dabTo(x,y,sigma,(i,w)=>{R[i]+=amt*w*t[0];G[i]+=amt*w*t[1];B[i]+=amt*w*t[2];});

// A thin straight segment of peak intensity ~I into a grey buffer.
function seg(buf,x0,y0,x1,y1,sig,I){
 const L=hypot(x1-x0,y1-y0),n=max(1,ceil(L/.5));
 const amt=I/(5*sig);
 for (let s=0;s<n;s++){
  const t=s/n;
  dab(buf,x0+(x1-x0)*t,y0+(y1-y0)*t,sig,amt);
}
}

// A mark: a small blob with a short tail whose end hooks by `hook` radians.
function buildMark(x,y,R,tailAng,tailLen,hook,jit,bend=0,wt=1){ // Gen 28: wt, a heavier stroke
 dab(body,x,y,R*.55,2.2);
 for (let i=0;i<4;i++){
  const a=(jit?jit[2*i]:random())*TAU,rr=(jit?jit[2*i+1]:random())*R*.4;
  dab(body,x+cos(a)*rr,y+sin(a)*rr,R*.35,.8);
}
 let px=x+cos(tailAng)*R*.6,py=y+sin(tailAng)*R*.6;
 let ang=tailAng;
 const n=ceil(tailLen/.5),bendFrom=.55;
 for (let i=0;i<=n;i++){
  const t=i/n;
  if (t>bendFrom) ang+=hook/((1-bendFrom)*n);
  ang+=bend/n;
  px+=cos(ang)*.5;py+=sin(ang)*.5;
  const sg=(1.2-.5*t)*wt,am=.3*(1-.35*t)*wt;
  dab(body,px,py,sg,am);
  dab(tailB,px,py,sg,am);
  if (TR) TR.push([px,py]); // Gen 34: trace the cold hook's stem
}
 return [px,py]; // Gen 33: the tip
}

// Light the mark from the lamp: bright rim on the side facing it.
function shadeMark(bx,by,R,o){
 const LX=o.lx??lx0,LY=o.ly??ly0;
 const ext=ceil(R*2+o.reach+6);
 const x0=max(1,floor(bx-ext)),x1=min(W-2,ceil(bx+ext));
 const y0=max(1,floor(by-ext)),y1=min(H-2,ceil(by+ext));
 if (x0>x1||y0>y1) return;
 const cov=(i)=>1-exp(-3*body[i]);
 for (let yy=y0;yy<=y1;yy++){
  for (let xx=x0;xx<=x1;xx++){
   const i=yy*W+xx;
   const c=cov(i);
   if (c<.01) continue;
   const gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2;
   const gl=hypot(gx,gy)+1e-6;
   let lx=LX-(xx+.5),ly=LY-(yy+.5);
   const dist=hypot(lx,ly)+1e-6;
   lx /= dist;ly /= dist;
   const facing=-(gx*lx+gy*ly)/gl;
   const edge=min(1,gl*2.2);
   const rim=edge*pow(clamp01(.55*facing+.45),1.3);
   const s=((xx+.5-bx)*lx+(yy+.5-by)*ly)/(R*1.3);
   const front=pow(clamp01((s+.15)/1.15),1.6);
   const tl=1-exp(-3*tailB[i]);
   const fall=min(1.15,pow(o.ref/max(dist,o.ref*.5),1.4));
   const cc=c*(o.cv??1),lum=min(o.max,(c*(o.base+o.bodyK*front)+o.rimK*rim+o.tailK*tl)*fall*o.gain);
   const v=lum*255;
   sR[i]=sR[i]*(1-cc)+v*o.tint[0];
   sG[i]=sG[i]*(1-cc)+v*o.tint[1];
   sB[i]=sB[i]*(1-cc)+v*o.tint[2];
   sCov[i]=sCov[i]+cc-sCov[i]*cc;
 }
}
 for (let yy=y0-1;yy<=y1+1;yy++){
  body.fill(0,yy*W+x0-1,yy*W+x1+2);
  tailB.fill(0,yy*W+x0-1,yy*W+x1+2);
}
}


// Gen 4: the black mirror. Gen 7: the orbit, now only the corona's shape.
const MIRROR=50;
const ECC=.38,AX=295,PL=AX*(1-ECC*ECC);
const rE=(th)=>PL/(1+ECC*cos(th));
const rDisc=(x,y)=>hypot(x-lx0,y-ly0)*250/rE(atan2(y-ly0,x-lx0)); // 250 = the old ring

// == the twins' seat, frozen where Gen 12 left it
const Ah={x:596.8,y:765.4,R:6.4,tl:28.9,jit:[0,1,2,3,4,5,6,7].map(()=>random())};
const Bh={x:643.9,y:751.6};
let ex=Bh.x-Ah.x,ey=Bh.y-Ah.y;
const dT=hypot(ex,ey);ex /= dT;ey /= dT;
const Hf=Ah,SINK=44;
// Line frame: t along the old line, c across it.
const LP=(t,c)=>({x:Hf.x+ex*t-ey*c,y:Hf.y+ey*t+ex*c});
// Gen 11: the hollow steps ~70 px down and outward
const O0=LP(dT/2,SINK+12),oX=O0.x-lx0,oY=O0.y-ly0,oL=hypot(oX,oY);
const DL=hypot(oX/oL,oY/oL+1),Dx=70*oX/oL/DL,Dy=70*(oY/oL+1)/DL;
const LH=(t,c)=>{const p=LP(t,c);return {x:p.x+Dx,y:p.y+Dy};};
const twA=-55*deg,twH=40*deg,twTip={x:cos(twA)*Ah.R*.6,y:sin(twA)*Ah.R*.6};
for (let i=0,a=twA,n=ceil(Ah.tl/.5);i<=n;i++){ // walk the stem to its tip
 if (i/n>.55) a+=twH/(.45*n);
 twTip.x+=cos(a)*.5;twTip.y+=sin(a)*.5;
}
const TM=LH(dT/2,SINK),ax=Math.round(TM.x-twTip.x-.5),ay=Math.round(TM.y);
const m2=Math.round(2*(ax+.5+twTip.x)+1); // the mirror: column X -> m2 - 1 - X
const PIN={x:m2/2,y:ay+.5+twTip.y};

// == Gen 15 — the spiral strings
// A field round the red point, turned clockwise, winding harder far out.
const pitchAt=(d)=>.2+.85*smooth(480,800,d);
const spiralDir=(x,y)=>{
 const rx=x-PIN.x,ry=y-PIN.y,d=hypot(rx,ry)||1,a=rx/d,b=ry/d,p=pitchAt(d);
 let dx=a-p*b,dy=b+p*a;
 // Gen 18: the flow parts round the snout
 const sx=x-SNP.x,sy=y-SNP.y,sd=hypot(sx,sy)||1;
 if (sd<260){const k=1.4*(46/max(sd,30))**2;dx+=sx/sd*k;dy+=sy/sd*k;}
 const n=hypot(dx,dy);
 return [dx/n,dy/n];
};
const DANG=25*deg,DX=cos(DANG),DY=sin(DANG); // the dissenter's outflow, to the open black
// Walk one string from a hook (o.lean: bend out and fade).
function castSpiral(bx,by,R,L,strength,tint,o={}){
 let [fx,fy]=spiralDir(bx,by);
 let x=bx+fx*R*1.1,y=by+fy*R*1.1,step=0;
 for (let s=R*1.1;s<L;s+=.5,step++){
  const t=s/L;
  [fx,fy]=spiralDir(x,y);
  if (o.lean){const w=o.lean*smooth(0,.7,t);fx=fx*(1-w)+DX*w;fy=fy*(1-w)+DY*w;}
  const fn=hypot(fx,fy);fx /= fn;fy /= fn;
  x+=fx*.5;y+=fy*.5;
  const fade=o.lean?1-smooth(.1,.8,t):1;
  if (step%2===0){ // the shadow band, as before
   const sg=1.2+3.8*t;
   dab(shadow,x,y,sg,(strength*fade*pow(1-t,.8))/(sg*2.5));
 }
  const d=hypot(x-PIN.x,y-PIN.y);
  // (a) the standing ripple, phase ~ ln d
  const disp=min(2.4,.7+.003*d)*sin(60*Math.log(d));
  // (b) the swell, phase ~ d^2, flat near the red
  const m=.85*smooth(85,260,d),br=1-m*(.5-.5*sin(5e-5*d*d));
  const I=o.str*br*fade*pow(1-t,.7)*smooth(0,.04,t);
  dabRGB(x-fy*disp,y+fx*disp,.65,I/3.26,tint,stR,stG,stB);
}
}

// Gen 9: the uncaused penumbra
const PA={x:W+160,y:Hf.y+ey*(W+160-Hf.x)/ex};
const geo=(x,y)=>{const vx=x-PA.x,vy=y-PA.y;return {t:-(vx*ex+vy*ey),c:vx*ey-vy*ex};};
const tEnd=geo(Hf.x,Hf.y).t,SIG=40*deg,PD=.66;
const pen=(x,y)=>{
 const g=geo(x,y),d=g.c;
 if (g.t<=0||d<=-.5) return 0;
 const a=atan2(d,g.t);
 if (a>=SIG) return 0;
 const along=smooth(110,240,tEnd-g.t); // Gen 10: it dies before the hollow
 return PD*pow(1-smooth(0,SIG,a),1.5)*along*clamp01(d+.5);
};

// == Gen 13 — the egg: narrow end at the pin, blunt end at the top
const C0={x:460,y:540.5}; // the dark disc's centre
let ux=PIN.x-C0.x,uy=PIN.y-C0.y;
const dPin=hypot(ux,uy);ux /= dPin;uy /= dPin;
const vx=-uy,vy=ux;
const TOP=330,EA=(dPin+TOP)/2,ES=(dPin-TOP)/2,EB=270,EK=.42,SORI=.2;
const egg=(t)=>{ // t = 0 at the pin, PI at the top
 let w=EB*sin(t)*(1-EK*cos(t));
 if (sin(t)<0) w*=1+SORI*sin(t)*sin(t); // Gen 14: the right side bows out like an eave
 const s=ES+EA*cos(t);
 return {x:C0.x+ux*s+vx*w,y:C0.y+uy*s+vy*w};
};
// walk each half from the top down to the pin, measuring arc length
const NE=3000,half=[[],[]]; // half[0]: down the left, half[1]: down the right
for (const [h,sg] of [[0,-1],[1,1]]){
 let L=0,p=egg(Math.PI);
 for (let k=0;k<=NE;k++){
  const q=egg(Math.PI+sg*Math.PI*k/NE);
  L+=hypot(q.x-p.x,q.y-p.y);p=q;
  half[h].push({x:q.x,y:q.y,s:L});
}
}
const atS=(h,s)=>{ // point and outward normal at arc length s on half h
 const A=half[h];
 let lo=0,hi=A.length-1;
 while (hi-lo>1){const m=(lo+hi) >> 1;if (A[m].s<s) lo=m;else hi=m;}
 const a=A[lo],b=A[hi],f=clamp01((s-a.s)/(b.s-a.s||1));
 const tx=b.x-a.x,ty=b.y-a.y,tl=hypot(tx,ty)||1;
 const nx=(h?1:-1)*ty/tl,ny=(h?-1:1)*tx/tl; // outward
 return {x:a.x+tx*f,y:a.y+ty*f,nx,ny};
};
const O=LH(dT/2,SINK+12); // the hollow's centre
// each half stops where the hollow's needle ring begins
const sEnd=half.map((A,h)=>{let k=A.length-1;while (k>0&&hypot(A[k].x-O.x,A[k].y-O.y)<74) k--;return A[k].s;});

// Gen 14: one even module; the top seat is the mortise.
const M=sEnd[0]/Math.round(sEnd[0]/34);
const ring=[];
for (let h=0;h<2;h++){
 const n=floor(sEnd[h]/M+.25);
 for (let j=1;j<=n;j++) ring.push({h,j,s:j*M,k:n-j}); // k: steps from the arch (0 = nearest)
}
// Gen 36: the cord pulls; the left arm bunches at the top, spreads toward the clip
for (const o of ring) if (!o.h){const u=o.s/sEnd[0];o.s=sEnd[0]*(u+.12*(u*u*u-u));}
// Gen 40: each hook a little behind the beat, unevenly
for (const o of ring){o.lag=hash(o.h*131+o.j,4040);o.s-=M*(.04+.1*o.lag);}
const apex=egg(Math.PI);
const sPinH=[half[0][NE].s,half[1][NE].s],sMax=max(sPinH[0],sPinH[1]);

// == Gen 17 — the passage (now only where the ring gives way)
const Pc={x:645,y:826},ROPEN=98;
// Gen 18's spiral thread, 1.5 turns out of the core; RA, its outermost reach,
// is where Gen 19's rope dropped: Gen 20's vertical axis.
const SP=[],NT=1400;
for (let k=0;k<=NT;k++){
 const f=k/NT,Eg=egg(-3*Math.PI*(1-f)),dx=Eg.x-lx0,dy=Eg.y-ly0,dl=hypot(dx,dy);
 const rr=53+(.9*dl-53)*pow(f,1.25);
 SP.push({x:lx0+dx/dl*rr,y:ly0+dy/dl*rr});
}
let KC=1100;while (SP[KC+1].x>=SP[KC].x) KC++;
const RA=SP[KC],AXX=RA.x;
// == Gen 20 — the pendant drop; Gen 21: only the gap it left in the ring
// Height HD from the neck at DT; dropW: half-width at t.
const HD=255,DT=650,WH=HD/4;
const dropW=(t)=>(t<0||t>1?0:WH*(t<2/3?.1+.45*(1-cos(Math.PI*t*1.5)):sqrt(1-(3*t-2)**2)));
const SC={x:AXX,y:DT+HD*2/3};
const RHO=new Float32Array(720);
for (let k=0;k<720;k++){
 const a=k*TAU/720;let r=1;
 while (abs(cos(a)*r)<dropW((SC.y+sin(a)*r-DT)/HD)) r+=.25;
 RHO[k]=r;
}
const rhoAt=(a)=>RHO[Math.round((a<0?a+TAU:a)*720/TAU)%720];
const sacQ=(x,y)=>hypot(x-SC.x,y-SC.y)/rhoAt(atan2(y-SC.y,x-SC.x));
const SNP={x:715,y:894}; // Gen 18's snout
// == Gen 21 the sac came to rest at the foot; Gen 22 — the calf left it
const BRK=DT+2; // where the cord snapped: the old drop's neck

// A faint red edge on the side of a mark facing the pin.
function redRim(x,y,e,amt,buf=rimL,src=PIN){
 const cov=(i)=>1-exp(-3*body[i]);
 for (let yy=floor(y-e);yy<=y+e;yy++) for (let xx=floor(x-e);xx<=x+e;xx++){
  const i=yy*W+xx,gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=hypot(gx,gy);
  if (gl<.02) continue;
  const lx=src.x-xx-.5,ly=src.y-yy-.5,f=-(gx*lx+gy*ly)/(gl*hypot(lx,ly)+1e-6);
  buf[i]=max(buf[i],amt*min(1,gl*2.2)*pow(clamp01(.3+.7*f),1.5));
}
}

// --- the ring, drawn on its seats
const warm=[1.0,.955,.86],deepRed=[1.0,.24,.18],RED_STEPS=9;
// Gen 32: the lowest drawn hook of the right arm will turn to the calf
let TURN=null;
for (const o of ring){const p=atS(o.h,o.s);
 if (!(o.h===1&&o.k===0)&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3&&p.x>650&&(!TURN||p.y>TURN.y)) TURN={o,y:p.y};}
// Gen 33: the breath at the muzzle (the calf's hp(76, 3)); the five drawn
// bottom hooks nearest it turn by graded steps, the third not at all
const MZP={x:836,y:1000},KOJ={x:1010,y:870},cool=F32();
const FIVE=ring.filter((o)=>{const p=atS(o.h,o.s);return o.h===0&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3;})
 .map((o)=>{const p=atS(o.h,o.s);return [hypot(p.x-MZP.x,p.y-MZP.y),o];}).sort((a,b)=>a[0]-b[0]).slice(0,5).map((a)=>a[1]);
const TURNS=[60,40,0,18,12];let TR=null,DEAF;
// Gen 37: the clip moved three hooks up the arm; strain = two decaying peaks along it
const jD=FIVE[2].j,jN=jD-3,NEWO=ring.find((o)=>!o.h&&o.j===jN);
// Gen 40: seven consecutive hooks taken from the right arm's lowest stretch, over her face
const seat=(o)=>{const p=atS(o.h,o.s);return hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3;};
const GONE=new Set(ring.filter((o)=>o.h===1&&o.k>0&&seat(o)).sort((a,b)=>a.k-b.k).slice(0,7));
const strain=(o)=>(o.h?0:.3*exp(-(((o.j-jD)/7)**2))+(1-smooth(0,10,abs(o.j-jN)))**1.5);
let NEWC;
for (const sct of ring){
 const p=atS(sct.h,sct.s);
 const dis=sct.h===1&&sct.k===0; // Gen 15's dissenter, gone
 // Gen 17: the passage takes the nearest (draws kept)
 if (dis||GONE.has(sct)||hypot(p.x-Pc.x,p.y-Pc.y)<ROPEN||sacQ(p.x,p.y)<1.3){random();for (let q=0;q<8;q++) random();continue;} // Gen 20: and round the drop
 const {x,y}=p;
 const far=.5+.5*(1-smooth(160,620,hypot(x-Pc.x,y-Pc.y))); // Gen 17: far hooks dim
 const prox=clamp01(1-(sPinH[sct.h]-sct.s)/sMax); // 0 far at the top .. ~1 at the arch
 const phi=atan2(y-ly0,x-lx0),r=hypot(x-lx0,y-ly0);
 const up=max(0,-cos(phi));
 // Gen 28: the last hook each side of the open gap is a gatepost, heavier
 const gate=sct.h?sct.k===5:sct.k===1;
 const R=(6.9+random()*.6-1.2*prox)*(gate?1.3:1);
 // the stem leans along the spiral string (Gen 15)
 const dPn=hypot(x-PIN.x,y-PIN.y),sd=spiralDir(x,y);
 let stem=atan2(.6*p.ny+.4*sd[1],.6*p.nx+.4*sd[0]);
 // Gen 18: the hooks by the exit lean toward the snout
 const dSn=hypot(SNP.x-x,SNP.y-y),lw=.6*(1-smooth(120,260,dSn));
 if (lw>0) stem+=wrapA(atan2(SNP.y-y,SNP.x-x)-stem)*lw;
 if (gate){const m=ring.find((o)=>o.h!==sct.h&&o.k===(sct.h?1:5)),q=atS(m.h,m.s); // and turns to face its mate
  stem+=wrapA(atan2(q.y-y,q.x-x)-stem)*.8;}
 // the curl winds inward, harder near the red
 stem+=(sct.lag-.5)*9*deg; // Gen 40: and a little off its angle
 const cr=cos(stem)*(C0.y-y)-sin(stem)*(C0.x-x);
 const stn=min(1.2,strain(sct)),nw=sct===NEWO; // Gen 37: strained hooks uncurl and lean toward the calf
 let hook=(cr>=0?1:-1)*(3+117*pow(prox,1.6))*deg*(1-.85*min(1,stn));
 stem+=wrapA(.78-stem)*.6*min(1,stn);
 if (sct===TURN.o) stem-=TAU/8; // Gen 32 turned it a quarter; Gen 33: relaxed halfway back
 const rk=FIVE.indexOf(sct),deaf=rk===2; // Gen 33: rank toward the breath; the third, unresponsive
 if (deaf) hook=-.5*abs(hook)-30*deg; // Gen 37: the emptied hook, bent open
 if (rk>=0){const dA=wrapA(atan2(MZP.y-y,MZP.x-x)-stem);stem+=Math.sign(dA)*min(abs(dA),TURNS[rk]*deg);}
 const cut=sct.s<1.5*M; // Gen 19: the two beside the notch, cut short
 const tl=(18+6*prox)*(cut?.5:1)*(1+.8*stn+(deaf?.3:0));
 const jit=[];for (let q=0;q<8;q++) jit.push(random());
 const L=min(290,34+.36*dPn);
 // the red fade, in counted steps: deep at the arch, none at the top
 const f=max(0,1-sct.k/RED_STEPS);
 const tint=warm.map((w,q)=>w+(deepRed[q]-w)*.85*f);
 const wv=!sct.h&&abs(sct.j-jN)===1?1:0; // Gen 38: the two beside the clip waver, double
 const SO={reach:34,ref:.95*r,base:.05,bodyK:.55,rimK:.78,tailK:.22,
  gain:far*.71*(.95-.25*prox)*(1+.15*f)*(deaf?.4:1)*(wv?.8:1),max:.65,tint,cv:wv?.5:1};
 if (wv){buildMark(x-2,y+1.5,R,stem-6*deg,tl*(gate?1.1:1),hook-9*deg,jit);shadeMark(x,y,R,SO);}
 if (deaf||nw) TR=[];
 const tip=buildMark(x+2*wv,y-1.5*wv,R,stem+6*deg*wv,tl*(gate?1.1:1),hook+9*deg*wv,jit,0,gate?1.5:1);
 if (deaf) DEAF={x,y,R,P:TR};if (nw) NEWC={x,y,R,P:TR};TR=null;
 const dk=deaf?.3:1; // the deaf one stays dark
 if (f>0) redRim(x,y,R*2+tl+4,.42*f*dk);
 if (deaf||sct===TURN.o) redRim(x,y,R*2+tl+4,deaf?.55:.25,cool,KOJ); // cool koji fill only
 dab(bloom,x-cos(phi)*R*.7,y-sin(phi)*R*.7,11,far*.71*(.09+.05*up)*(1-.6*f)*dk);
 shadeMark(x,y,R,SO);
 // Gen 15: the string, warm far off, red near the arch
 const sTint=warm.map((w,q)=>w+(deepRed[q]-w)*min(1,1.2*f));
 if (cut){ // no string now: a loose end dangles from the stub, frayed
  let a=stem,X=x+cos(stem)*(R*.6+tl),Y=y+sin(stem)*(R*.6+tl);
  for (let s=0;s<28;s+=.5){a+=wrapA(Math.PI/2-a)*.05;X+=cos(a)*.5;Y+=sin(a)*.5;dabRGB(X,Y,.6,.05*(1-s/34),sTint,stR,stG,stB);}
  for (const o of [-.6,.5]) for (let s=0;s<4;s+=.5) dabRGB(X+cos(a+o)*s,Y+sin(a+o)*s,.5,.025,sTint,stR,stG,stB);
}
 else if (sct.h===1&&sct.k<=3) castSpiral(x,y,R,L,.9,sTint,{lean:[0,.62,.44,.26][sct.k],str:.09*far});
 else castSpiral(x,y,R,L,.9,sTint,{str:.085*far});
}

// == Gen 18 thread; 19 rope; 20 cord; 21 snapped
// Two red strands and a blue, broken at BRK; the blue runs back to the notch.
const RED=[.46,.07,.2],BLUE=[.32,.52,1.0],GP=[.62,.46,.47]; // Gen 46: the red cooled to a deep wine
const qb=(A,C,B,n=90)=>Array.from({length:n+1},(_,k)=>{const t=k/n,s=1-t;
 return {x:s*s*A.x+2*t*s*C.x+t*t*B.x,y:s*s*A.y+2*t*s*C.y+t*t*B.y};});
const plen=(P)=>{let l=0;for (let k=1;k<P.length;k++) l+=hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);return l;};
// lay a strand along polyline P
function strand(P,tint,I,off=()=>0,gw=.006){
 const Lt=plen(P);
 for (let k=1,s=0,f=0;k<P.length;k++){
  const a=P[k-1],b=P[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
  for (;f<l;f+=.5,s+=.5){
   const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,o=off(s,s/Lt),i=I(s/Lt);
   dabRGB(x+nx*o,y+ny*o,.7,i/3.5,tint,xR,xG,xB);
   if (s%3===0) dabRGB(x,y,5,gw*i,tint,xR,xG,xB); // its faint glow
 }
  f-=l;
}
}
// red: out of the core, round the spiral
const L0={x:lx0,y:ly0},t0x=SP[6].x-SP[0].x,t0y=SP[6].y-SP[0].y,t0=hypot(t0x,t0y);
const redP=[...qb(L0,{x:SP[0].x-t0x/t0*30,y:SP[0].y-t0y/t0*30},SP[0],40),...SP.slice(1,KC+1)];
for (const sd of [1,-1]) strand(redP,RED,(f)=>.03+.17*pow(f,.8),(s)=>sd*1.5*sin(s*TAU/18),.004); // Gen 30: its glow down a third
// the helix from the ring; Gen 34: no longer snapped at BRK, it sags in one
// catenary y = c - a·cosh((x - x0)/a) down to clip onto the cold hook's stem
const GREY=[.5,.48,.48],CLP=DEAF.P[floor(DEAF.P.length*.45)],CLN=NEWC.P[floor(NEWC.P.length*.45)],CA=330; // Gen 37: hung on the new clip, pulled tauter
let lo=CLN[0]-600,hi=RA.x+600;
const cat=(x0)=>cosh((RA.x-x0)/CA)-cosh((CLN[0]-x0)/CA)-(CLN[1]-RA.y)/CA;
for (let it=0;it<60;it++){const m=(lo+hi)/2;if (cat(m)>0) lo=m;else hi=m;}
const CX0=lo,CC=RA.y+CA*cosh((RA.x-CX0)/CA),CAT=[];
for (let x=RA.x;x>=CLN[0];x-=.1) CAT.push({x,y:CC-CA*cosh((x-CX0)/CA)});
const LC=plen(CAT);
// Gen 41: the ring dims by distance from the ember (in pre-lean coordinates):
// ~1/5 nearest the pit, untouched far off; nothing grows brighter
const RT0=5*deg,ed=[824-CLP[0],1009-CLP[1]],E0=[CLP[0]+ed[0]*cos(RT0)+ed[1]*sin(RT0),CLP[1]-ed[0]*sin(RT0)+ed[1]*cos(RT0)];
const emDim=(x,y,X=E0[0],Y=E0[1])=>.2+.8*smooth(480,880,hypot(x-X,y-Y));
for (let k=1,s=0,f=0;k<CAT.length;k++){
 const a=CAT[k-1],b=CAT[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
 for (;f<l;f+=.5,s+=.5){
  const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,u=s/LC;
  const dm=emDim(x,y)*(1-smooth(LC-70,LC-26,s)); // and stops short: the hook hangs empty
  if (dm<=0) continue;
  const g=.6*smooth(.5,1,u),amp=3.2*smooth(0,24,s)*(1+.2*g),dsat=.85*smooth(0,30,s);
  for (let q3=0;q3<3;q3++){
   const ph=TAU*s/24+TAU*q3/3,z=sin(ph);
   const tint=(q3<2?RED:BLUE).map((c,q)=>{const h=c+(GP[q]-c)*dsat;return h+(GREY[q]-h)*g;});
   dabRGB(x+nx*amp*cos(ph),y+ny*amp*cos(ph),.7,dm*.6*(.5+.3*z)*(1-.3*g)*(1-.3*dsat)/3.5,tint,xR,xG,xB);
   if (q3===0&&s%3===0) dabRGB(x,y,5,dm*.012*(1-.8*g)*(1-.5*dsat),tint,xR,xG,xB);
 }
}
 f-=l;
}
// blue: from RA counter-clockwise, widening, over the top to the notch
const aR=atan2(RA.y-ly0,RA.x-lx0),rR=hypot(RA.x-lx0,RA.y-ly0);
const aN=atan2(apex.y-ly0,apex.x-lx0),rN=hypot(apex.x-lx0,apex.y-ly0),dA=((aR-aN)%TAU+TAU)%TAU;
strand(Array.from({length:401},(_,k)=>{const f=k/400,a=aR-dA*f,r=rR+(rN-rR)*(.5*f+.5*f*f*(3-2*f));
 return {x:lx0+cos(a)*r,y:ly0+sin(a)*r};}),BLUE,(f)=>.27-.1*f); // Gen 40: spiral and arc at half
// Gen 37: its stitched end and the square mortise are gone
// == Generation 10 — the ghost border
const A0=56,B0=50; // the hollow
const hol=(x,y)=>{const vx=x-O.x,vy=y-O.y;return hypot((vx*ex+vy*ey)/A0,(vy*ex-vx*ey)/B0);};
const FLOOR=[6,5,4];

// the needle ring: of four, only the innermost remains, faint and round
const ndl=F32(),NRAD=(A0+B0)/2;
for (let th=0;th<TAU;){
 const nx=cos(th),ny=sin(th);
 const al=(28+16*random())*deg,L=4.5+3.5*random(),j=(random()-.5)*2.4;
 const dx=-nx*cos(al)-ny*sin(al),dy=-ny*cos(al)+nx*sin(al); // inward, slanted
 const x0=O.x+nx*(NRAD+j)-dx*L/2,y0=O.y+ny*(NRAD+j)-dy*L/2;
 if (sacQ(x0,y0)>1.25) seg(ndl,x0,y0,x0+dx*L,y0+dy*L,.45,.1);
 th+=(4.2+2.6*random())/NRAD;
}

// --- the ground: the corona (since Gen 7)
function ground(r){
 const a=clamp01((r-150)/112);
 return 30*a*a*(3-2*a)*exp(-max(0,r-262)/190);
}

// --- composite
const img=ctx.getImageData(0,0,W,H);
const px=img.data;
for (let y=0;y<H;y++){
 // the corona does not reach the disc's open right side
 const band=1-smooth(150,245,abs(y+.5-ly0));
 for (let x=0;x<W;x++){
  const i=y*W+x,j=i*4;
  const r=hypot(x+.5-lx0,y+.5-ly0);
  if (r<MIRROR){ // the mirror: perfectly empty, but for the red leaving the ember (Gen 20)
   px[j]=min(240,xR[i]*255);px[j+1]=min(240,xG[i]*255);px[j+2]=min(240,xB[i]*255);px[j+3]=255;
   continue;
 }
  const sh=min(.95,shadow[i]);
  const tooth=.6*hash(x,y)+.4*hash(x >> 1,(y >> 1)+7919);
  const gap=smooth(lx0+80,lx0+170,x)*band;
  const gnd=ground(rDisc(x+.5,y+.5))*(1-.97*gap)*(.8+.2*tooth);
  const dm=emDim(x+.5,y+.5),bl=min(1,bloom[i])*255*dm; // Gen 41: the ring's light, dimmed toward the ember
  let R0=gnd*warm[0]*(1-sh)+bl*warm[0];
  let G0=gnd*warm[1]*(1-sh)+bl*warm[1];
  let B0=gnd*warm[2]*(1-sh)+bl*warm[2];
  const hv=hol(x+.5,y+.5); // Gen 10: the ground sinks; the floor is one even dark
  if (hv<2.6){
   const m=1-.72*pow(1-smooth(.9,2.6,hv),1.4),f=smooth(1,.8,hv);
   R0=R0*m*(1-f)+FLOOR[0]*f;G0=G0*m*(1-f)+FLOOR[1]*f;B0=B0*m*(1-f)+FLOOR[2]*f;
 }
  // Gen 15: the spiral strings, light threads in their shadow bands
  R0+=stR[i]*255*dm;G0+=stG[i]*255*dm;B0+=stB[i]*255*dm;
  // Gen 20: the cord's strands (Gen 18's thread, Gen 19's rope)
  R0+=min(.95,xR[i])*255;G0+=min(.85,xG[i])*255;B0+=min(.95,xB[i])*255;
  const c=sCov[i];
  if (c>0){
   R0=R0*(1-c)+sR[i]*dm;G0=G0*(1-c)+sG[i]*dm;B0=B0*(1-c)+sB[i]*dm;
 }
  const pn=1-pen(x+.5,y+.5); // Gen 9: the uncaused shade
  R0*=pn;G0*=pn;B0*=pn;
  // above the shade: the needle ring, red rims
  const nd=min(1,ndl[i])*255;
  R0+=nd*.86;G0+=nd*.8;B0+=nd*.7;
  const rm=rimL[i]*255*dm;R0+=rm;G0+=rm*.1;B0+=rm*.07;
  const co=min(1,cool[i])*150*dm; // Gen 33: cool fill
  R0+=co*.9;G0+=co*.93;B0+=co;
  px[j]=min(240,R0);px[j+1]=min(240,G0);px[j+2]=min(240,B0);
  px[j+3]=255;
}
}
// Gen 20's ember, cooled: a small dull grey ash dot at the core
for (let yy=floor(ly0-6);yy<=ly0+6;yy++) for (let xx=floor(lx0-6);xx<=lx0+6;xx++){
 const d2=(xx+.5-lx0)**2+(yy+.5-ly0)**2,h=.9*exp(-d2/5),j=(yy*W+xx)*4;
 px[j]+=(82-px[j])*h;px[j+1]+=(78-px[j+1])*h;px[j+2]+=(74-px[j+2])*h;
}
for (let j=0;j<px.length;j+=4) for (let q=0;q<3;q++) px[j+q]=min(200,px[j+q]); // all held well below the breath
// == Gen 36 — the ring, spiral, arc and cord lean 5° toward the calf, pivoting on the clip.
// Gen 46 — the camera drops to the frost: the whole sky draws back (scaled about SA),
// its lower arc setting on a horizon two-fifths up the frame.
const RT=5*deg,rc=cos(RT),rs=sin(RT),rot=(x,y)=>[CLP[0]+(x-CLP[0])*rc-(y-CLP[1])*rs,CLP[1]+(x-CLP[0])*rs+(y-CLP[1])*rc];
const SS=.74,SA=[470,20],HZ=648,sky=(x,y)=>[SA[0]+(x-SA[0])*SS,SA[1]+(y-SA[1])*SS];
{const src=px.slice(),C=[0,0,0];
 for (let y=0;y<=HZ;y++) for (let x=0;x<W;x++){
  C[0]=C[1]=C[2]=0;
  for (let q4=0;q4<4;q4++){ // 2x2 samples: the ring shrinks without losing its hooks
   const qx=SA[0]+(x+.25+.5*(q4&1)-SA[0])/SS,qy=SA[1]+(y+.25+.5*(q4>>1)-SA[1])/SS,dx=qx-CLP[0],dy=qy-CLP[1];
   const sx=min(W-1.01,max(0,CLP[0]+dx*rc+dy*rs-.5)),sy=min(H-1.01,max(0,CLP[1]-dx*rs+dy*rc-.5));
   const x0=floor(sx),y0=floor(sy),fx=sx-x0,fy=sy-y0,k=(y0*W+x0)*4;
   for (let q=0;q<3;q++) C[q]+=(src[k+q]*(1-fx)+src[k+4+q]*fx)*(1-fy)+(src[k+4*W+q]*(1-fx)+src[k+4*W+4+q]*fx)*fy;
 }
  const j=(y*W+x)*4;for (let q=0;q<3;q++) px[j+q]=C[q]/4;
}}
const n2=(x,y)=>{const i=floor(x),k=floor(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v);
 const a=hash(i,k),b=hash(i+1,k),c=hash(i,k+1),d=hash(i+1,k+1);
 return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv;}; // 2D value noise
// == Gen 46 — the ground from just above it. A point (X,Y) below the horizon lies at
// depth 100·FZ/(Y−HZ); frost grains sit on cells square on the screen, growing toward us.
const FZ=1300,K=4.6,FC=[127,142,166],OLD={x:548,y:656};
const G2S=(gx,gz)=>{const d=100*FZ/gz;return [540+gx*d/100,HZ+d];};
const S2G=(X,Y)=>{const d=Y-HZ;return [(X-540)*100/d,100*FZ/d];};
// one frost grain on its cell; Gen 47: `p` lets the frost gather thicker where it settles
const grain=(X,Y,p,sd=0)=>{const d=Y-HZ,gq=(X-540)*100/d/1.1,L=Math.log(d)*100/1.1,ci=floor(gq),cj=floor(L);
 if (hash(ci,cj+9001+sd)>=p) return 0;
 const dx=gq-ci-.3-.4*hash(ci+71+sd,cj),dy=L-cj-.3-.4*hash(ci,cj+5313+sd);
 return smooth(.32,.1,hypot(dx,dy))*(.3+.7*hash(ci+3+sd,cj+3)**2);};
// Gen 47: the grey trail band is gone; the frost lies unbroken until a boot breaks it
for (let y=HZ;y<H;y++) for (let x=0;x<W;x++){
 const X=x+.5,Y=y+.5,d=Y-HZ,j=(y*W+x)*4;
 const eo=hypot((X-OLD.x)/132,(Y-OLD.y)/27),g=grain(X,Y,.2+.4*smooth(10,420,d))*smooth(.5,1,eo); // empty dark frost round the oldest (Gen 49: three times wider)
 const haze=exp(-d/24)*(.4+.6*smooth(.3,1,eo)),film=.07*n2(X/2.5,Y/1.7)*smooth(0,200,d),br=.45+.55*smooth(0,280,d);
 for (let q=0;q<3;q++) px[j+q]=[8,10,14][q]*(.6+.4*smooth(0,300,d))+FC[q]*(g*br+film)+[30,36,46][q]*.7*haze;
}

// == Gen 38's walker; 41-45 its prints; Gen 46 the low road.
const BOOT=(u,v)=>{ // signed distance to the boot sole, in print units (toe +u)
 const e=(hypot((u-13)/23,v/14)-1)*14,c=hypot(u+24,v)-12,bx=max(abs(u+5)-19,abs(v)-10);
 return min(e,c,bx);};
// the relief (as Gen 45, in its old pixel units); the fresh one digs deepest at the toe
let Hs=0,Hl=0;
const HF=(p,u,v)=>{const s=BOOT(u,v)*1.35,nw=!p;Hs=s;
 let h=-(nw?7*(1+.8*smooth(0,30,u)):4.5)*smooth(nw?.5:1.5,nw?-2.5:-4.5,s)+(nw?1.5*(1+1.4*smooth(15,38,u)):1.3)*exp(-(((s-3.5)/(nw?2.6:3.6))**2));
 const f=((u+.6*abs(v)+60)/6.5)%1;Hl=smooth(0,.1,f)*smooth(.56,.44,f)*smooth(.8,2,abs(v))*(1-smooth(-15,-12,u)*smooth(-6,-9,u))*smooth(-1.5,-4,s);
 return h+(nw?3.6:2.2)*Hl;};
const BIG={x:548,y:950,a:-.18}; // the first step, huge at our feet (true perspective)
{const d=BIG.y-HZ;BIG.gx=(BIG.x-540)*100/d;BIG.gz=100*FZ/d;BIG.cx=sin(BIG.a);BIG.cz=cos(BIG.a);}
const PU=(Q,X,Y)=>{const [gx,gz]=S2G(X,Y),dx=gx-Q.gx,dz=gz-Q.gz; // screen -> print units
 return [(dx*Q.cx+dz*Q.cz)/K,(dx*Q.cz-dz*Q.cx)/K];};
const P2G=(Q,u,v)=>[Q.gx+(u*Q.cx+v*Q.cz)*K,Q.gz+(u*Q.cz-v*Q.cx)*K]; // print units -> ground
// the light is now only the cold sky: low, from far ahead where the ring sets
const LT=[-.25,1],LTl=hypot(...LT),lightIn=(Q)=>[(LT[0]*Q.cx+LT[1]*Q.cz)/LTl,(LT[0]*Q.cz-LT[1]*Q.cx)/LTl];

// == Gen 47 — the walk. The path is laid on the ground itself (ground units), from the
// first step, left round the bend, away, and back right along the horizon to the hollow.
// Every print has the same ground size; between them, half a print of frost. The camera
// alone makes the near ones stand apart and the far ones crowd into a dotted line.
const PLEN=72*K,STEP=1.5*PLEN,TOE=36*K,SIDE=46;
const pathG=(st)=>{ // st stretches the far leftward reach
 const C=[[BIG.gx-BIG.cx*400,BIG.gz-BIG.cz*400],[BIG.gx,BIG.gz],[-60,800],[-170,1150],[-330,1600],[-520,2300],[-700,3200],[-950,4600],[-1350,6800],
  [-1800*st,9500],[-2150*st,11600],[-1800*st,12500],[-1000,12650],[-200,12650],[600,12650],[1400,12650]];
 const P=[[C[1][0],C[1][1],0]];
 for (let k=1;k<C.length-2;k++) for (let i=1;i<=40;i++){const t=i/40,t2=t*t,t3=t2*t,a=C[k-1],b=C[k],c=C[k+1],e=C[k+2];
  const p=[0,1].map((q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-e[q])*t2+(3*b[q]-a[q]-3*c[q]+e[q])*t3));
  const l=P[P.length-1];P.push([p[0],p[1],l[2]+hypot(p[0]-l[0],p[1]-l[1])]);}
 return P;};
const atArc=(P,s)=>{let k=1;while (k<P.length-1&&P[k][2]<s) k++;const a=P[k-1],b=P[k],t=(s-a[2])/(b[2]-a[2]||1);
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,atan2(b[0]-a[0],b[1]-a[1])];}; // gx, gz, heading
const inHollow=(gx,gz)=>{const [X,Y]=G2S(gx,gz);return hypot((X-OLD.x)/18,(Y-OLD.y)/4.1)<1;}; // inside its ring of caps
const sHol=(P)=>{let k=0;while (k<P.length-1&&!inHollow(P[k][0],P[k][1])) k++;if (!k) return 0;
 let lo=P[k-1][2],hi=P[k][2];for (let i=0;i<30;i++){const m=(lo+hi)/2,[gx,gz]=atArc(P,m);inHollow(gx,gz)?hi=m:lo=m;}return hi;};
// the walk ends exactly one step short: last toe + one empty gap-plus-print = the hollow's edge
let Pth=pathG(1);const NST=floor((sHol(Pth)-TOE-STEP)/STEP);
{let lo=.5,hi=1;for (let it=0;it<40;it++){const m=(lo+hi)/2;(sHol(pathG(m))-TOE-STEP-NST*STEP>0?hi=m:lo=m);}Pth=pathG(hi);}
const STEPS=[];
for (let k=1;k<=NST;k++){const [gx,gz,a]=atArc(Pth,k*STEP),sd=k%2?1:-1,last=k===NST;
 const off=sd*SIDE+(last?-60:0),aa=a+sd*.05+(last?-.2:0); // left, right; the last one falters off the line
 STEPS.push({gx:gx+cos(a)*off,gz:gz-sin(a)*off,cx:sin(aa),cz:cos(aa)});}
{ // each print, pressed and frosted, sampled finely enough to survive the distance
 const tE=.2,sE=tE/hypot(1,tE),cE=1/hypot(1,tE),G=.4;
 for (const Q of STEPS){
  const [lu,lv]=lightIn(Q);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for (const [u,v] of [[-40,-18],[40,-18],[-40,18],[40,18]]){const [X,Y]=G2S(...P2G(Q,u,v));x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y);}
  const near=y1-y0>10,ny=y1-y0<8?8:3,nx=x1-x0<12?4:2,n=nx*ny;
  for (let y=max(HZ+1,floor(y0));y<=min(H-1,ceil(y1));y++) for (let x=max(0,floor(x0));x<=min(W-1,ceil(x1));x++){
   let mS=0,fS=0,gS=0;
   for (let a=0;a<nx;a++) for (let b=0;b<ny;b++){
    const [u,v]=PU(Q,x+(a+.5)/nx,y+(b+.5)/ny),h=HF(1,u,v),s=Hs,lg=Hl;
    if (s>12){fS+=1;continue;}
    const hu=(HF(1,u+.5,v)-HF(1,u-.5,v))/1.35,hv=(HF(1,u,v+.5)-HF(1,u,v-.5))/1.35,nn=hypot(hu,hv,1);
    const I=max(0,(-hu*lu*cE-hv*lv*cE+sE)/nn);let sh=1;
    if (near) for (let t=1;t<24&&sh>0;t+=1.5) sh=min(sh,smooth(.5,.1,HF(1,u+lu*t,v+lv*t)-h-t*1.35*tE));
    const rel=I*sh-sE,m=smooth(0,-2.5,s);
    fS+=rel>=0?1+1.6*G*rel/(1-sE):max(.4,1+.6*rel/sE);mS+=m;gS+=m*(.35+.65*(1-lg)*smooth(-1.5,-4,s));
   }
   const mA=mS/n,fA=fS/n;if (mA<.002&&abs(fA-1)<.002) continue;
   const gv=mS>0?gS/mS:0,X=x+.5,Y=y+.5,d=Y-HZ,j=(y*W+x)*4,br=.45+.55*smooth(0,280,d),hz=.7*exp(-d/24);
   const fr=grain(X,Y,.25+.6*gv,4441)*(.55+.45*gv),rime=hash(x+911,y+37)>1-.3*gv?.3*gv:0; // frost settled in the floor
   for (let q=0;q<3;q++){const inn=[11,12,15][q]+FC[q]*(fr*br+rime);
    px[j+q]=min(240,(px[j+q]*(1-mA)+inn*mA)*fA+[30,36,46][q]*hz*mA*.3);}
  }
 }
}
// == The first step (Gen 41-46), gone cold: no ember at its toe now. Frost has settled into it,
// thickest in the grooves between the lugs and in the deep toe, thin on the lug tops.
{
 const Q=BIG,[lu,lv]=lightIn(Q),tE=.17,sE=tE/hypot(1,tE),cE=1/hypot(1,tE),G=.55;
 for (let y=830;y<H;y++) for (let x=200;x<880;x++){
  const X=x+.5,Y=y+.5,[u,v]=PU(Q,X,Y),h=HF(0,u,v),s=Hs,lg=Hl;
  if (s>14) continue;
  const j=(y*W+x)*4,gn=hash(x,y+313),m=smooth(0,-2.5,s);
  const hu=(HF(0,u+.5,v)-HF(0,u-.5,v))/1.35,hv=(HF(0,u,v+.5)-HF(0,u,v-.5))/1.35,nn=hypot(hu,hv,1);
  const low=clamp01(-h/12),groove=(1-lg)*smooth(-1.5,-4,s),fd=clamp01(.15+.4*groove+.45*low);
  const gr=grain(X,Y,.2+.75*fd,2027)*(.45+.55*fd),rime=hash(x+57,y+911)>1-.25*fd?fd*.3*(.5+.5*gn):0;
  const A=[0,1,2].map((q)=>px[j+q]+(([12,13,16][q]*(.8+.4*gn)+FC[q]*(gr+rime+.05*fd))-px[j+q])*m);
  const I=max(0,(-hu*lu*cE-hv*lv*cE+sE)/nn);let sh=1;
  for (let t=.8;t<32&&sh>0;t+=.8) sh=min(sh,smooth(.5,.1,HF(0,u+lu*t,v+lv*t)-h-t*1.35*tE));
  const rel=I*sh-sE,f=rel>=0?1+1.6*G*rel/(1-sE):max(s<0?.3:.35,1+.85*rel/sE);
  for (let q=0;q<3;q++) px[j+q]=min(240,A[q]*f);
 }
}
ctx.putImageData(img,0,0);
// == Gen 49 — the disc. Behind the hollow, centred on it, a sun-like disc half-risen on the
// horizon (a fifth of the frame wide): squashed flat by the cold air and cut into seven slices
// with jagged, offset edges, deep red at its lower limb to amber above. No halo; the ring stays
// unlit. It lies behind the sky's own drawing: the ring's dark cord and beads cross it as silhouette.
// Above it, detached, a thin green sliver: the green flash.
const DSC={x:OLD.x,R:108,V:38,NS:7,FL:HZ-44}; // FL: the flash, two calf-heights up
const BWL={x:OLD.x,y:OLD.y+1,rx:46,ry:8.2}; // the hollow, x3, now a bowl (drawn after the walk)
{
 const x0=DSC.x-DSC.R-12,x1=DSC.x+DSC.R+12,y0=HZ-DSC.V-12,y1=HZ-1,bw=x1-x0+1,bh=y1-y0+1;
 const sd=ctx.getImageData(x0,y0,bw,bh),dd=sd.data,lum=new Float32Array(bw*bh);
 for (let i=0;i<bw*bh;i++) lum[i]=.3*dd[i*4]+.59*dd[i*4+1]+.11*dd[i*4+2];
 const mean=(xx,yy)=>{let s=0,n=0;for (let b=-6;b<=6;b+=2) for (let a=-6;a<=6;a+=2){const u=xx+a,v=yy+b;if (u<0||v<0||u>=bw||v>=bh) continue;s+=lum[v*bw+u];n++;}return s/n;};
 const ST=[[0,[128,12,9]],[.3,[198,44,15]],[.66,[240,106,30]],[1,[255,162,58]]];
 const col=(t)=>{let k=0;while (k<ST.length-2&&t>ST[k+1][0]) k++;const [ta,a]=ST[k],[tb,b]=ST[k+1],f=clamp01((t-ta)/(tb-ta));return a.map((v,q)=>v+(b[q]-v)*f);};
 for (let yy=0;yy<bh;yy++){
  const Y=y0+yy+.5,t=(HZ-Y)/DSC.V;if (t<0||t>1) continue;
  const k=min(DSC.NS-1,floor(t*DSC.NS)),f=t*DSC.NS-k,te=.5*t+.5*(k+.5)/DSC.NS; // stair-stepped widths
  const sh=7*(hash(k,3)-.5)+(f-.5)*6*(hash(k,5)-.5); // each slice slid, and sheared a little
  const w=min(DSC.R*sqrt(max(0,1-te*te))*(1+.07*(hash(k,7)-.5)),DSC.R*1.05*sqrt(max(0,1-t*t))+2);
  const wl=w+1.8*(hash(yy,41)-.5),wr=w+1.8*(hash(yy,43)-.5),seam=k>0?.2+.8*smooth(0,.22,f):1; // jagged ends, dark seams
  const C=col(t),ext=.7+.3*smooth(0,.3,t);
  for (let xx=0;xx<bw;xx++){
   const dx=x0+xx+.5-DSC.x-sh,cov=clamp01(min(dx+wl,wr-dx)+.5);if (!cov) continue;
   const j=(yy*bw+xx)*4,T=pow(clamp01((lum[yy*bw+xx]+1)/(mean(xx,yy)+1)),1.6),limb=.8+.2*sqrt(max(0,1-(dx/w)**2));
   for (let q=0;q<3;q++) dd[j+q]=dd[j+q]*(1-cov)+C[q]*ext*limb*seam*T*cov;
  }
 }
 for (let yy=0;yy<bh;yy++) for (let xx=0;xx<bw;xx++){ // the green flash: a thin arched sliver, not a halo
  const X=x0+xx+.5,Y=y0+yy+.5,u=(X-DSC.x-1)/19;if (abs(u)>=1) continue;
  const yc=DSC.FL+2.4*u*u,th=.55*(1-u*u)**.8+.1,cv=clamp01(th-abs(Y-yc)+.5)*(1-.35*hash(floor(X/3),77));
  if (cv<=0) continue;const j=(yy*bw+xx)*4;
  for (let q=0;q<3;q++) dd[j+q]+=([84,214,128][q]-dd[j+q])*cv*.9;
 }
 ctx.putImageData(sd,x0,y0);
}
// Gen 24's hollow-bed, its ember (Gen 39), Gen 45's middle print and its hyphae:
// gone in Gen 47. The amber smudge on the bend is now one ordinary print of the walk.
const MPL=[688,866]; // her old track's end; the ear still aims there
const HOT={x:824,y:1009}; // where the coal lay (Gen 39); the cold hook's rime still dims by it
// Gen 28: a six-fold frost plate, feathered when big enough
const plate=(P,x,y,sz,a)=>{
 for (let k=0;k<6;k++){
  const b=a+k*TAU/6,c=cos(b),d=sin(b)*.9;
  P.moveTo(x,y);P.lineTo(x+c*sz,y+d*sz);
  if (sz>2.2) for (const f of [.4,.68]) for (const o of [-1,1]){
   const X=x+c*sz*f,Y=y+d*sz*f,e=b+o*TAU/6,l=sz*(.5-.4*f);
   P.moveTo(X,Y);P.lineTo(X+cos(e)*l,Y+sin(e)*l*.9);
 }
}
};
ctx.save();ctx.lineCap='round';
{ // frost thrown forward off the toe, cold now; a few dark clods among it
 const Q=BIG;
 for (let n=0;n<900;n++){const r1=rng2(),u=30+60*r1*r1+4*rng2(),v=(rng2()-.5)*(22+.7*(u-30));
  const [X,Y]=G2S(...P2G(Q,u,v)),d=Y-HZ,z=(.45+1.2*rng2())*d/100*.8,b=(.45+.5*rng2())*(1-.5*r1);
  ctx.fillStyle=n%9?`rgba(150,166,192,${b*.6})`:'rgba(11,12,15,.85)';
  ctx.beginPath();ctx.ellipse(X,Y,z,z*.6,0,0,TAU);ctx.fill();}
}
ctx.restore();
// Gen 46's oldest print, a thin green-capped hollow on the horizon (gilded in Gen 48), is
// fired in Gen 49: see the bowl below, drawn after the walk so it lies over its own trail.

// == Gen 26 — the calf, bedded down at sleep onset (Gen 38 doubled her; Gen 47 laid her on the bend).
// Gen 48 — she wakes and goes. What stays is her bed: the same curled outline, pressed flat into
// the frost and seen by the low camera; smoother and darker inside, a faint rim of crystals
// pushed up round it. Her spark is no longer beside it.
let BEDEND;
// her curled outline (Gen 26, in its old pixel units: hind, body, fore, neck, head); Gen 49 lays it on the rim too
const CURL=(()=>{const th=26*deg,Ux=cos(th),Uy=sin(th),HS=.82,PX=814,PY=956,hp=([u,v])=>[PX+HS*(u*Ux-v*Uy),PY+HS*(u*Uy+v*Ux)];
 return [[[630,1000],[602,1024],[578,1036],[580,1044],[640,1045],[672,1030]],
  [[612,984],[626,954],[668,940],[722,942],[768,950],[792,972],[796,1004],[780,1030],[730,1038],[660,1038],[618,1030],[604,1008]],
  [[748,1022],[790,1024],[824,1033],[828,1043],[790,1046],[744,1044]],
  [[746,950],[786,940],[818,946],[838,964],[834,990],[808,997],[782,998],[764,984]],
  [[-6,-14],[10,-20],[30,-19],[50,-14],[64,-9],[72,-4],[76,3],[74,9],[66,13],[48,22],[26,28],[6,26],[-8,16],[-10,2]].map(hp)];})();
const curve=(Q,p)=>{const n=Q.length; // a closed smooth outline through midpoints
 p.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2);
 for (let k=0;k<n;k++){const a=Q[k],b=Q[(k+1)%n];p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);}
 p.closePath();};
let BEND=[1e9,0];for (const p of Pth){const [X,Y]=G2S(p[0],p[1]);if (X<BEND[0]) BEND=[X,Y];}
const CYN=BEND[1]+2,ZS=.92*(CYN-HZ)/(790.5-HZ);
{
 const TX=BEND[0]-44-880*ZS,TY=CYN-ZS*1044,FL=.24; // FL: her side-on outline, laid down on the ground
 const Z=([x,y])=>[ZS*x+TX,CYN+(ZS*y+TY-CYN)*FL];
 const BED=new Path2D();for (const S of CURL) curve(S.map(Z),BED);
 BEDEND=Z([846,1040]);
 const x0=floor(Z([560,0])[0])-4,x1=ceil(Z([890,0])[0])+4,y0=floor(Z([0,920])[1])-4,y1=ceil(CYN)+4;
 const bw=x1-x0+1,bh=y1-y0+1,sd=ctx.getImageData(x0,y0,bw,bh),dd=sd.data;
 const inB=(X,Y)=>ctx.isPointInPath(BED,X,Y);
 for (let yy=0;yy<bh;yy++) for (let xx=0;xx<bw;xx++){
  const X=x0+xx,Y=y0+yy,j=(yy*bw+xx)*4;let m=0,sh=0;
  for (let a=0;a<3;a++) for (let b=0;b<3;b++){const sx=X+(a+.5)/3,sy=Y+(b+.5)/3;
   if (inB(sx,sy)){m++;if (!inB(sx,sy-1.4)) sh++;}} // the far lip shades the wall just under it
  m/=9;sh/=9;
  if (m>0){ // pressed: smoother, darker frost; the near wall a touch lighter toward us
   const t=clamp01((Y-y0)/(bh-4)),n=.9+.2*hash(X >> 1,Y+777);
   for (let q=0;q<3;q++){const tone=[15,18,24][q]*(.8+.45*t)*n*(1-.45*sh/max(m,.01));dd[j+q]=dd[j+q]*(1-.9*m)+tone*.78*m;}
  }
  if (m<1){ // the rim: crystals pushed up just outside her outline, thicker on the near side
   let near=0;for (let k=0;k<8;k++){const a=k*TAU/8;if (inB(X+.5+cos(a)*1.8,Y+.5+sin(a)*1.1)) near=1;}
   if (near&&hash(X+301,Y+57)>.5){const b=(.25+.35*hash(X+13,Y+99))*(1-m);
    for (let q=0;q<3;q++) dd[j+q]+=([150,166,192][q]-dd[j+q])*b;}
  }
 }
 ctx.putImageData(sd,x0,y0);
}

// == Gen 48 — her way to the hollow: small cloven prints, paired split ovals, close-set and dark,
// no sparks. Sized by the same camera; spaced closer as they recede along the horizon.
const LASTH=[531.6,659.6]; // her last print, on the hollow's near rim (Gen 49: under the bowl's lip)
{
 const A=[BEDEND[0]+8,CYN-1],B=LASTH,dA=A[1]-HZ,dB=B[1]-HZ,N=13;
 ctx.save();
 for (let i=0;i<N;i++){
  const d=dA*pow(dB/dA,i/(N-1)),t=(dA-d)/(dA-dB),sd=i%2?1:-1;
  const X=A[0]+(B[0]-A[0])*t+sd*.08*d*(i<N-1),Y=HZ+d,s=d/100,zs=d*d/(100*FZ);
  if (hypot((X-BWL.x)/(BWL.rx+4),(Y-BWL.y)/(BWL.ry+2))<1) continue; // Gen 49: the bowl's lip now covers her last steps
  const cw=max(1,7.5*s),ch=max(1.15,16*zs*2.6),off=max(cw+.5,9.5*s); // half-claw width, length; claw spacing
  for (const o of [-1,1]){
   const cxx=X+o*off*.55;
   ctx.fillStyle='rgba(2,3,4,.97)';ctx.beginPath();ctx.ellipse(cxx,Y,cw*.7,ch,o*.18,0,TAU);ctx.fill(); // one claw
   ctx.strokeStyle='rgba(168,186,214,.5)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(cxx,Y+.3,cw*.7+.35,ch+.35,o*.18,.3,Math.PI-.3);ctx.stroke(); // its pushed-up near lip
  }
 }
 ctx.restore();
}

// == Gen 47 — the sparks. The first step's warmth, passed forward: one tiny ember at each
// print's toe, and one beside the calf. All the same colour (Gen 5's amber pixel, which
// left its old place to become them) and the same size on the ground, so the camera
// shrinks them to sub-pixel glints far off. No glow. The only warm thing on the ground.
{
 const SPR=2.4,E=4,AMB=[255,176,64],HOTC=[255,220,168]; // E: an ember is brighter than white paper,
 // so even a sub-pixel one fills its pixel with a glint (coverage × E, clipped)
 const spark=(gx,gz)=>{const [X0,Y0]=G2S(gx,gz),r=SPR*(Y0-HZ)/100,X=X0,Y=Y0-r*.4,R=ceil(r+1);
  const bx=floor(X)-R,by=floor(Y)-R,n=2*R+1,sd=ctx.getImageData(bx,by,n,n),dd=sd.data;
  for (let yy=0;yy<n;yy++) for (let xx=0;xx<n;xx++){let c=0,c2=0;
   for (let a=0;a<6;a++) for (let b=0;b<6;b++){const dx=bx+xx+(a+.5)/6-X,dy=by+yy+(b+.5)/6-Y,q=dx*dx+dy*dy;
    if (q<r*r) c++;if ((dx+r*.15)**2+(dy+r*.15)**2<r*r*.2) c2++;}
   if (!c) continue;const al=min(1,c/36*E),a2=min(1,c2/36*E),j=(yy*n+xx)*4;
   for (let q=0;q<3;q++){const v=dd[j+q]*(1-al)+AMB[q]*al;dd[j+q]=v*(1-a2)+HOTC[q]*a2;}}
  ctx.putImageData(sd,bx,by);};
 for (const Q of STEPS) spark(...P2G(Q,27,0)); // Gen 48: none hidden now; her own spark has gone to the hollow
}
// == Gen 49 — the kiln. The hollow (Gen 24; Gen 46's green-capped sliver; Gen 48's gilded skin),
// three times its size, fired into a small bowl. The gold has slumped into a low, thick, glassy
// pool holding one opened cone. A lopsided green glaze runs over the lip: glossy, with the disc's
// amber in it, on the sunward (far) lip; matte and frosted on the side toward us. Fine sharp
// crazing everywhere, darker where deeper; the bowl is never broken.
const POOL={x:BWL.x-3,y:BWL.y+3.3,rx:28,ry:3.2};
const craze=(X,Y)=>{ // the edges of a foreshortened voronoi net: [line, depth]
 const u=X/5.2,v=Y/2.1,iu=floor(u),iv=floor(v);let f1=9,f2=9,c1=0;
 for (let b=-1;b<=1;b++) for (let a=-1;a<=1;a++){const cu=iu+a,cv=iv+b,du=u-cu-hash(cu,cv+404),dv=v-cv-hash(cu+808,cv),e=hypot(du,dv);
  if (e<f1){f2=f1;f1=e;c1=hash(cu+17,cv+29);}else if (e<f2) f2=e;}
 return [smooth(.17,.05,f2-f1),c1];};
const bowlAt=(X,Y)=>{ // colour and cover of the bowl at a point, or null
 const dx=(X-BWL.x)/BWL.rx,dy=(Y-BWL.y)/BWL.ry,e=hypot(dx,dy),sa=dy/(e||1),ang=atan2(dy,dx);
 const lop=.5+.5*cos(ang-2.4),eg=1.05+.36*lop*lop+.08*(n2(ang*2.4+4,3)-.5); // it ran further at the near left
 if (e>eg) return null;
 const far=smooth(.35,-.85,sa),[cl,cd]=craze(X,Y),gr=grain(X,Y,.5,707);
 let C,a=1,cr=0;
 const pe=hypot((X-POOL.x)/POOL.rx,(Y-POOL.y)/POOL.ry);
 if (e<.84&&pe<1){ // the pool: thick molten glass, brightest in its depth, a hard highlight along its far edge
  const g=pow(1-pe*pe,.7),hl=smooth(.3,.9,(POOL.y-Y)/POOL.ry)*smooth(1,.78,pe);
  C=[150+96*g,78+112*g,18+70*g].map((v,q)=>v+([250,226,170][q]-v)*.55*hl);
  if (Y>POOL.y) C=C.map((v)=>v*(1-.4*smooth(.7,1,pe))); // its near meniscus in shadow
  cr=0;a=clamp01((1-pe)*POOL.ry*1.6+.15);
  if (a<1){const w=[14,34,26];C=C.map((v,q)=>v*a+w[q]*(1-a));a=1;}
 }else if (e<.84){ // the inner wall: dark glaze, warmed by the pool below
  const wm=exp(-hypot((X-POOL.x)/(POOL.rx+6),(Y-POOL.y)/5));
  C=[12,30,23].map((v,q)=>v*(.7+.5*smooth(.84,.3,e))+[170,96,30][q]*.4*wm);cr=.8;
 }else if (e<1){ // the lip: a thick rolled rim, crest at .92
  const p=1-((e-.92)/.08)**2,st=.55+.45*hash(floor((X-BWL.x+60)/3.5),11); // the disc's slices, broken up in the curve
  const gl=[34,96,64].map((v)=>v*(.75+.45*p)),mt=[70,90,86].map((v,q)=>v+FC[q]*.5*gr);
  C=gl.map((v,q)=>mt[q]+(v-mt[q])*far);
  const rf=far*p*p*p*st*smooth(1.15,.2,abs(dx)); // amber reflections on the sunward lip
  C=C.map((v,q)=>v+[255,150,58][q]*.78*rf);cr=1;
 }else{ // the glaze run down the outer wall onto the frost
  a=smooth(eg,eg-.07,e);const gl=[30,78,54],mt=[62,84,80].map((v,q)=>v+FC[q]*.55*gr);
  C=gl.map((v,q)=>mt[q]+(v-mt[q])*far*.8);cr=.7;
 }
 const k=cl*cr*(.55+.45*cd)*(.75+.25*smooth(1.3,.85,e)); // crazing, darker where deeper
 return [C.map((v)=>v*(1-.92*k)),a];};
{
 const x0=floor(BWL.x-BWL.rx*1.5),x1=ceil(BWL.x+BWL.rx*1.5),y0=floor(BWL.y-BWL.ry-1),y1=ceil(BWL.y+BWL.ry*1.5),bw=x1-x0+1,bh=y1-y0+1;
 const sd=ctx.getImageData(x0,y0,bw,bh),dd=sd.data;
 for (let yy=0;yy<bh;yy++) for (let xx=0;xx<bw;xx++){
  const A=[0,0,0];let cv=0;
  for (let s=0;s<9;s++){const r=bowlAt(x0+xx+(s%3+.5)/3,y0+yy+(floor(s/3)+.5)/3);if (!r) continue;
   for (let q=0;q<3;q++) A[q]+=r[0][q]*r[1];cv+=r[1];}
  if (!cv) continue;const j=(yy*bw+xx)*4;
  for (let q=0;q<3;q++) dd[j+q]=dd[j+q]*(1-cv/9)+A[q]/9;
 }
 ctx.putImageData(sd,x0,y0);
}
const SEED=[BWL.x+18,BWL.y-7.4]; // the widest crack, on the sunward lip
ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
{ // the widest crack: sharp and dark, a hair of light on its lower edge; the glaze holds
 const P=[[-11,.7],[-7,-.1],[-3.5,.5],[0,0],[3.5,.7],[7,.2],[11,.9]].map(([u,v])=>[SEED[0]+u,SEED[1]+v]);
 const ln=(o)=>{ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]+o);for (const p of P.slice(1)) ctx.lineTo(p[0],p[1]+o);};
 ctx.strokeStyle='rgba(150,205,170,.45)';ctx.lineWidth=.5;ln(.85);ctx.stroke();
 ctx.strokeStyle='rgb(3,7,5)';ctx.lineWidth=1.3;ln(0);ctx.stroke();
}
{ // one opened cone standing in the gold: dark scales splayed, their undersides lit by the pool
 const X=POOL.x-8,Y=POOL.y+.2;
 ctx.fillStyle='rgb(22,13,8)';ctx.beginPath();ctx.ellipse(X+.2,Y-4.4,1.9,4.6,.12,0,TAU);ctx.fill();
 for (let r=0;r<5;r++){const yR=Y-.8-r*1.9,wR=4.4-.55*r;
  for (const sd of [-1,0,1]){const bx=X+sd*.5+.1*r,tx=X+sd*wR+(sd?0:.3),ty=yR-(sd?1:1.8);
   ctx.fillStyle='rgb(38,21,11)';ctx.beginPath();ctx.moveTo(bx-.9,yR+.6);ctx.lineTo(tx,ty);ctx.lineTo(bx+.9,yR+.6);ctx.closePath();ctx.fill();
   ctx.strokeStyle=`rgba(255,170,70,${.55-.09*r})`;ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(bx,yR+.5);ctx.lineTo(tx,ty+.3);ctx.stroke();}}
 ctx.strokeStyle='rgba(255,226,150,.8)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(X,Y+.4,3,.7,0,Math.PI*1.05,Math.PI*1.95);ctx.stroke(); // the gold climbing its foot
}
{ // a first-year jack pine: one bare stem, no branches, a few soft tufts at the tip,
  // bent a little toward the disc; its tip touches the green flash. A seedling, not a tree.
 const B=SEED,T=[DSC.x+3,DSC.FL+.6],K=[B[0]+2,B[1]-26];
 const at=(t)=>[0,1].map((q)=>(1-t)*(1-t)*B[q]+2*(1-t)*t*K[q]+t*t*T[q]);
 for (let i=0;i<12;i++){const t0=i/12,t1=(i+1)/12,[a,b]=at(t0),[c,d]=at(t1); // tapering stem
  ctx.strokeStyle='rgb(20,11,8)';ctx.lineWidth=1.35-.6*t0;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
 for (const [t,n,L] of [[.8,4,4.2],[.89,5,4.8],[.97,6,5.2]]){const [x,y]=at(t);
  for (let k=0;k<n;k++){const a=-Math.PI/2+(k/(n-1)-.5)*1.7+.25*(hash(k,t*100)-.5),l=L*(.75+.35*hash(k+5,t*100));
   const ex=x+cos(a)*l,ey=y+sin(a)*l*.9;
   const nd=()=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+cos(a)*l*.6,y+sin(a)*l*.5-.6,ex,ey+.5);};
   ctx.strokeStyle='rgba(140,210,130,.4)';ctx.lineWidth=1.1;nd();ctx.stroke(); // soft new needles, lit at their edges
   ctx.strokeStyle='rgb(14,34,20)';ctx.lineWidth=.6;nd();ctx.stroke();}}
 const [x,y]=at(1);ctx.fillStyle='rgb(18,32,20)';ctx.beginPath();ctx.ellipse(x,y,.9,1.2,0,0,TAU);ctx.fill(); // the bud, in the flash
}
{ // the calf, curled on the rim crest by the seedling: her bed's same outline, a crisp black
  // silhouette, her back across the disc's red lower limb; a hair of its light along her back
 const s=.2,M=([x,y])=>[BWL.x-43+(x-578)*s,BWL.y-3.4+(y-1046)*s*.92],C=new Path2D();
 const tuck=([x,y])=>{const a=.5,dx=x-806,dy=y-968;return [806+dx*cos(a)-dy*sin(a),968+dx*sin(a)+dy*cos(a)];}; // her head turned down, nose to the stem
 for (const S of [CURL[1],CURL[3],CURL[4].map(tuck)]) curve(S.map(M),C); // legs folded under her
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,HZ);ctx.clip();ctx.translate(0,-.7);ctx.fillStyle='rgba(255,138,52,.5)';ctx.fill(C);ctx.restore();
 ctx.fillStyle='rgb(3,3,4)';ctx.fill(C);
}
{ // Gen 48's droplet, cooled into a hard glass bead on the sunward lip: the brightest point on the ground
 const X=BWL.x+31,Y=BWL.y-7,r=2.2,g=ctx.createRadialGradient(X-.6,Y-.7,0,X,Y,r);
 g.addColorStop(0,'rgb(255,255,250)');g.addColorStop(.3,'rgb(255,236,180)');g.addColorStop(.65,'rgb(236,138,48)');g.addColorStop(1,'rgb(96,38,10)');
 ctx.fillStyle='rgba(4,8,6,.9)';ctx.beginPath();ctx.ellipse(X+.3,Y+1.9,r*1.1,.7,0,0,TAU);ctx.fill(); // its seat in the glaze
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r,0,TAU);ctx.fill();
 ctx.fillStyle='rgb(255,255,255)';ctx.fillRect(floor(X-1),floor(Y-1),1,1);
}
ctx.restore();


// == Gen 34 — the cold hook's rime (drawn back with the sky, Gen 46)
{
 ctx.save();ctx.setTransform(SS,0,0,SS,SA[0]*(1-SS),SA[1]*(1-SS));
 [DEAF.x,DEAF.y]=rot(DEAF.x,DEAF.y); // Gen 36: the cold hook leans with the ring
 const TP=DEAF.P.map((p)=>rot(...p)),ci=floor(TP.length*.45),[X,Y]=TP[ci],ts=atan2(TP[ci+1][1]-TP[ci-1][1],TP[ci+1][0]-TP[ci-1][0]);
 ctx.globalAlpha=emDim(DEAF.x,DEAF.y,HOT.x,HOT.y); // Gen 41: its rime dims with the ring
 const bare=(x,y)=>hypot(x-X,y-Y)<8; // Gen 37: where the clip hung, a clean dark bare patch
 const cr=(i,j)=>hash(i*7+3,j+977),NP=new Path2D(),R0=DEAF.R*.95;
 ctx.lineWidth=3;ctx.strokeStyle='rgba(176,198,226,.3)';ctx.beginPath();TP.forEach((p)=>bare(...p)?ctx.moveTo(...p):ctx.lineTo(...p));ctx.stroke(); // a thin coat
 ctx.lineWidth=.6;ctx.strokeStyle='rgba(210,226,250,.6)';ctx.beginPath();ctx.arc(DEAF.x,DEAF.y,R0,0,TAU);ctx.stroke();
 for (let k=0;k<44;k++){const a=k*TAU/44+.1*cr(k,1),b=a+(cr(k,3)-.5)*.7,l=1.5+3.5*cr(k,2),x0=DEAF.x+cos(a)*R0,y0=DEAF.y+sin(a)*R0;
  NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l);}
 for (let k=2;k<TP.length-1;k+=3){const t=atan2(TP[k+1][1]-TP[k-1][1],TP[k+1][0]-TP[k-1][0]);
  for (const s of [-1,1]){const b=t+s*(1.25+.5*(cr(k,s+5)-.5)),l=1.2+3*cr(k,s+8),x0=TP[k][0]-sin(t)*s*1.8,y0=TP[k][1]+cos(t)*s*1.8;
   if (!bare(x0,y0)){NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l);}}}
 for (let k=0;k<4;k++){const a=-2.2+1.1*k;plate(NP,DEAF.x+cos(a)*(R0+1),DEAF.y+sin(a)*(R0+1),2.2+.6*cr(k,11),cr(k,12)*TAU);}
 ctx.lineWidth=.65;ctx.strokeStyle='rgba(224,238,255,.55)';ctx.stroke(NP);
 ctx.fillStyle='rgba(3,3,4,.9)';ctx.beginPath();ctx.ellipse(X,Y,5,7,ts,0,TAU);ctx.fill(); // the bare patch
 ctx.strokeStyle='rgba(120,124,132,.5)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(X,Y,2.6,4.8,ts,.4,2.2);ctx.stroke(); // a faint dent in the stem
 // Gen 41: the clip unhooked; its hook hangs empty, one faint dent where it bit
 {const NP2=NEWC.P.map((p)=>rot(...p)),ni=floor(NP2.length*.45),[CX,CY]=NP2[ni],nt=atan2(NP2[ni+1][1]-NP2[ni-1][1],NP2[ni+1][0]-NP2[ni-1][0]);
  ctx.strokeStyle='rgba(120,124,132,.22)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(CX,CY,2.6,4.8,nt,.4,2.2);ctx.stroke();}
 ctx.restore();
}

// == Gen 23 — one cold star, on the cord's vertical (drawn back with the sky)
{
 const [qx,qy]=sky(AXX,46),sx=Math.round(qx-.5),sy=Math.round(qy),star=[68,77,92],sd=ctx.getImageData(sx-1,sy-1,3,3),d=sd.data;
 for (let k=0;k<9;k++){const w=k===4?1:(k%2?.28:.08);
  for (let q=0;q<3;q++) d[k*4+q]+=(star[q]-d[k*4+q])*w;}
 ctx.putImageData(sd,sx-1,sy-1);
}

// the origin flaw: one pixel, still the lamp
ctx.fillStyle='#6a6156';
{const [a,b]=sky(...rot(pxX+.5,pxY+.5));ctx.fillRect(floor(a),floor(b),1,1);} // Gen 36: it leans with the ring; Gen 46: and draws back
// Gen 5: the amber pixel left 840,905 in Gen 47; it is the colour of every spark.
}
