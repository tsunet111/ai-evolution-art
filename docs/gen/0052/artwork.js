// Generation 52 — the lock. The phrase has happened: the one drop is a thin wet glint on the calf's
// lips, the warmest light below the sky; her head settles toward the rim, eye open, flank rising. The
// bead is now a deep dull red pallet jewel, pressed with no gap under one hook bent by the load, on a
// dead-straight taut chain; nothing falls beneath it. The ring's hooks crowd far off and open toward
// the lock. The root's light draws back to its crack; the guard dims; the pine leans to her.
// 51 primed: the tail ran unbroken into the bead and one amber drop fell; a root threaded the crazing
//  and broke out of the foot into thawed soil; the guard opened round a pine; one near crack stays dark.
// 50 mend: the tail reached the bowl, thrown large; its first hook swallowed the bead; the calf looked up.
// 49 kiln: a sliced red disc half-risen; the hollow fired to a crazed green bowl with a pool; a jack pine.
// 48 pour: the calf walked to the hollow and gilded it. 47 spark: the road of prints, ember at each toe.
// 46 low road: the camera dropped to the frost; the sky drew back above a horizon two-fifths up.
// Lineage: 52 lock; 51 primed; 50 mend; 49 kiln; 48 pour; 47 spark; 46 low road; 45 succession; 44 tread; 43 hoarfrost; 42 arrival; 41 relief; 40 seam; 39 ember; 38 walker; 37 shortened; 36 strain; 35 rake; 34 thaw; 33 breath; 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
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
// Gen 52: the escape wheel's rhythm. Along the visible ring, from the right arm's last hook over the top
// to the left arm's last, the hooks crowd far off and open steadily toward the lock (positions only).
{const L1=max(...ring.filter((o)=>o.h&&o.k&&seat(o)&&!GONE.has(o)).map((o)=>o.s)),Ze=L1+ring.find((o)=>!o.h&&o.k===1).s;
 for (const o of ring){const z=o.h?L1-o.s:L1+o.s;if (z<0||z>Ze) continue;const u=z/Ze,q=Ze*(.6*u+.4*u*u);o.P=q<L1?atS(1,L1-q):atS(0,q-L1);}}
let NEWC;
for (const sct of ring){
 const p=sct.P||atS(sct.h,sct.s);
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
 if (gate){const m=ring.find((o)=>o.h!==sct.h&&o.k===(sct.h?1:5)),q=m.P||atS(m.h,m.s); // and turns to face its mate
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
const GREY=[.5,.48,.48],CLP=[460.33,847.69],/* Gen 52: the pivot stays where it was */CLN=NEWC.P[floor(NEWC.P.length*.45)],CA=330; // Gen 37: hung on the new clip, pulled tauter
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
    const o=px[j+q];px[j+q]=o+(min(240,(o*(1-mA)+inn*mA)*fA+[30,36,46][q]*hz*mA*.3)-o)*.22;} // Gen 50: faded nearly away
  }
 }
}
// == The first step (Gen 41-46, frosted in 47-49): gone in Gen 50.
ctx.putImageData(img,0,0);
// == Gen 49 — the disc. Behind the hollow, centred on it, a sun-like disc half-risen on the
// horizon (a fifth of the frame wide): squashed flat by the cold air and cut into seven slices
// with jagged, offset edges, deep red at its lower limb to amber above. No halo; the ring stays
// unlit. It lies behind the sky's own drawing: the ring's dark cord and beads cross it as silhouette.
// Above it, detached, a thin green sliver: the green flash.
const DSC={x:OLD.x,R:108,V:38,NS:7,FL:HZ-44}; // FL: the flash, two calf-heights up
const BWL={x:OLD.x,y:760,rx:175,ry:46,D:185}; // Gen 49's bowl; Gen 50: thrown large, close, low over the frost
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
  const C=col(t),ext=.3*(.7+.3*smooth(0,.3,t)); // Gen 50: dimmed to a backlight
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
  for (let q=0;q<3;q++) dd[j+q]+=([56,142,92][q]-dd[j+q])*cv*.9;
 }
 ctx.putImageData(sd,x0,y0);
}
// Gen 24's hollow-bed, its ember (39), Gen 45's middle print: gone in Gen 47.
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
// Gen 46's oldest print, gilded in 48, is fired in 49: the bowl below.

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
   ctx.fillStyle='rgba(2,3,4,.3)';ctx.beginPath();ctx.ellipse(cxx,Y,cw*.7,ch,o*.18,0,TAU);ctx.fill(); // one claw
   ctx.strokeStyle='rgba(168,186,214,.12)';ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(cxx,Y+.3,cw*.7+.35,ch+.35,o*.18,.3,Math.PI-.3);ctx.stroke(); // its pushed-up near lip
  }
 }
 ctx.restore();
}

// == Gen 49 the kiln; Gen 50 the mend: the hollow fired into a deep crazed bowl, thrown large and close,
// low over the frost, its far lip just under the horizon; the gold sunk to a dark amber pool.
const POOL={x:BWL.x-4,y:BWL.y+7,rx:120,ry:21};
const craze=(X,Y,A,B)=>{ // the edges of a voronoi net (cells A×B): [line, depth]
 const u=X/A,v=Y/B,iu=floor(u),iv=floor(v);let f1=9,f2=9,c1=0;
 for (let b=-1;b<=1;b++) for (let a=-1;a<=1;a++){const cu=iu+a,cv=iv+b,du=u-cu-hash(cu,cv+404),dv=v-cv-hash(cu+808,cv),e=hypot(du,dv);
  if (e<f1){f2=f1;f1=e;c1=hash(cu+17,cv+29);}else if (e<f2) f2=e;}
 return [smooth(.12,.03,f2-f1),c1];};
const bowlAt=(X,Y)=>{ // colour of the bowl at a point, or null
 const B=BWL,dx=(X-B.x)/B.rx,dy=(Y-B.y)/B.ry,e=hypot(dx,dy),ang=atan2(dy,dx),gr=grain(X,Y,.5,707);
 const eL=1+.03*(n2(ang*3+4,3)-.5); // a hand-thrown lip, a little uneven
 let C,cr;
 if (e<=eL){
  const far=smooth(.35,-.85,dy/(e||1)),[cl,cd]=craze(X,Y,8,3.6),pe=hypot((X-POOL.x)/POOL.rx,(Y-POOL.y)/POOL.ry);
  if (e<.86*eL&&pe<1){ // the pool: thick glass, gone down to a dark amber
   const g=pow(1-pe*pe,.7),hl=smooth(.3,.9,(POOL.y-Y)/POOL.ry)*smooth(1,.8,pe);
   C=[22+28*g,8+12*g,1+2*g].map((v,q)=>v+([96,46,10][q]-v)*.25*hl); // Gen 51: dimmed under the drop
   if (Y>POOL.y) C=C.map((v)=>v*(1-.45*smooth(.6,1,pe)));
   const a=clamp01((1-pe)*7+.1);C=C.map((v,q)=>v*a+[10,24,18][q]*(1-a));cr=.15;
  }else if (e<.86*eL){ // the inner wall: dark glaze, warmed a little by the pool
   const wm=exp(-hypot((X-POOL.x)/(POOL.rx+24),(Y-POOL.y)/16));
   C=[12,30,23].map((v,q)=>v*(.7+.5*smooth(.86,.3,e))+[110,52,12][q]*.35*wm);cr=.8;
  }else{ // the lip: a thick rolled rim, crest at .93; glossy (and lit by the disc) only on the far side
   const p=clamp01(1-((e/eL-.93)/.07)**2),st=.55+.45*hash(floor((X-B.x+400)/9),11);
   const gl=[26,72,48].map((v)=>v*(.75+.45*p)),mt=[40,52,50].map((v,q)=>v+FC[q]*.28*gr);
   C=gl.map((v,q)=>mt[q]+(v-mt[q])*far);
   const rf=far*p*p*p*st*smooth(1.1,.2,abs(dx));C=C.map((v,q)=>v+[255,150,58][q]*.3*rf);cr=1;
  }
  const k=cl*cr*(.55+.45*cd);return lit(C.map((v)=>v*(1-.7*k)),X,Y,cl);
 }
 const t=(Y-B.y)/B.D,ax=abs(dx);if (t<0) return null;
 const se=ax**2.6+t**2.6,foot=ax<.3&&t<1.07;
 if (se>1&&!foot) return null;
 const gz=.56+.1*(n2(dx*6+11,2)-.5)+.03*sin(dx*13); // where the glaze stopped running
 if (t<gz&&se<=1){ // the outer wall: glossy dark green, a cold sheen at left, a warm hair at its edges
  const [cl,cd]=craze(X,Y,9,6.5),sh=exp(-(((dx+.48)/.09)**2))*(1-.7*t),ed=smooth(.8,1,se)*(1-.5*t);
  const thick=smooth(gz-.08,gz-.01,t); // the glaze pools fat at its edge
  C=[14,36,27].map((v,q)=>v*(.6+.5*ax*ax)*(1-.35*thick)+[70,104,100][q]*.25*sh+[120,70,30][q]*.22*ed);
  const k=cl*(.55+.45*cd);return lit(C.map((v)=>v*(1-.6*k)),X,Y,cl);
 }
 // the unglazed clay below, frost caught in its tooth
 return [34,28,24].map((v,q)=>v*(.55+.35*ax+.2*gr)*(1-.4*smooth(.8,1.07,t))+FC[q]*.18*gr);
};
// == Gen 51 — the root. From the lip crack where the drop will strike it walks the crazing itself
// (each step snaps to the nearest craze line): round the far inner wall, over the right shoulder,
// across the near face, bending toward the dead crack but never in, then down through the clay and out.
const crz=(X,Y)=>craze(X,Y,...(hypot((X-BWL.x)/BWL.rx,(Y-BWL.y)/BWL.ry)<=1?[8,3.6]:[9,6.5]))[0];
const dense=(Q)=>{const G=[];for (let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k],n=ceil(hypot(b[0]-a[0],b[1]-a[1]));
 for (let i=0;i<n;i++) G.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);}G.push(Q[Q.length-1]);return G;};
const RGd=dense([[583.5,718.5],[596,727],[622,740],[662,750],[700,757],[719,770],[714,796],[692,822],[652,840],[602,850],[548,854],[510,855],[500,866],[512,890],[534,918],[546,944],[549,958]]);
const ROOT=[];{let p=RGd[0].slice();
 for (let i=0;i<RGd.length;i++){const g=RGd[min(i+1,RGd.length-1)],t=RGd[min(i+5,RGd.length-1)],dl=hypot(t[0]-p[0],t[1]-p[1])||1,ux=(t[0]-p[0])/dl,uy=(t[1]-p[1])/dl;
  let best=g,bs=-1e9;
  for (const o of [-1.2,-.6,0,.6,1.2]){const c=[p[0]+ux-uy*o,p[1]+uy+ux*o],dv=hypot(c[0]-g[0],c[1]-g[1]),sc=(c[1]<860?crz(...c):0)-.05*dv*dv;if (sc>bs){bs=sc;best=c;}}
  p=best;ROOT.push(p);}}
const RL=ROOT.length,RI=(k)=>.05+.5*exp(-9*k/RL); // Gen 52: its light draws back to the crack it entered, dim but alive
// the dead crack on the near face: long, dark, unlit
const DC=[[437,797],[443,806],[441,814],[449,822],[454,833],[452,840],[461,846],[470,852],[478,855],[485,861]];
const RX0=floor(BWL.x-BWL.rx*1.05),RY0=floor(BWL.y-BWL.ry*1.1),RW=ceil(BWL.rx*2.1)+2,RH=ceil(BWL.ry*1.1+BWL.D*1.08)+2,RF=new Float32Array(RW*RH);
const stamp=(X,Y,r,f)=>{for (let y=max(0,floor(Y-r-RY0));y<=min(RH-1,ceil(Y+r-RY0));y++) for (let x=max(0,floor(X-r-RX0));x<=min(RW-1,ceil(X+r-RX0));x++){
 const i=y*RW+x;RF[i]=f(RF[i],hypot(x+RX0+.5-X,y+RY0+.5-Y));}};
ROOT.forEach(([X,Y],k)=>{const I=RI(k);stamp(X,Y,9,(v,d)=>max(v,I*smooth(9,3,d)));});
for (const [X,Y] of dense(DC)) stamp(X,Y,12,(v,d)=>v*smooth(4,12,d)); // the glow never reaches it
const lit=(C,X,Y,cl)=>{const x=floor(X)-RX0,y=floor(Y)-RY0,g=x<0||y<0||x>=RW||y>=RH?0:RF[y*RW+x];if (!g) return C;
 const a=g*(.1+.9*cl);return C.map((v,q)=>v*(1-.3*a)+[190,232,66][q]*a);}; // only the craze lines on its path catch
{
 ctx.fillStyle='rgba(2,3,5,.75)';ctx.beginPath();ctx.ellipse(BWL.x,BWL.y+BWL.D+10,BWL.rx*.62,12,0,0,TAU);ctx.fill(); // its shadow on the frost
 const x0=floor(BWL.x-BWL.rx*1.05),x1=ceil(BWL.x+BWL.rx*1.05),y0=floor(BWL.y-BWL.ry*1.1),y1=ceil(BWL.y+BWL.D*1.08),bw=x1-x0+1,bh=y1-y0+1;
 const sd=ctx.getImageData(x0,y0,bw,bh),dd=sd.data;
 for (let yy=0;yy<bh;yy++) for (let xx=0;xx<bw;xx++){
  const A=[0,0,0];let cv=0;
  for (let s=0;s<9;s++){const r=bowlAt(x0+xx+(s%3+.5)/3,y0+yy+(floor(s/3)+.5)/3);if (!r) continue;
   for (let q=0;q<3;q++) A[q]+=r[q];cv++;}
  if (!cv) continue;const j=(yy*bw+xx)*4;
  for (let q=0;q<3;q++) dd[j+q]=dd[j+q]*(1-cv/9)+A[q]/9;
 }
 ctx.putImageData(sd,x0,y0);
}
const crest=(x)=>BWL.y-.93*BWL.ry*sqrt(max(0,1-((x-BWL.x)/(.93*BWL.rx))**2)); // the far lip's crest
const SEED=[BWL.x+.5*BWL.rx,crest(BWL.x+.5*BWL.rx)]; // the widest crack, on the sunward lip
ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
{ // the widest crack: sharp and dark along the crest, one branch down the inner wall; the glaze holds
 const P=[];for (let u=-52;u<=56;u+=6) P.push([SEED[0]+u,crest(SEED[0]+u)+1.6*(hash(u+60,5)-.5)]);
 const Q=[[4,0],[9,7],[13,12],[16,19],[22,25],[25,33]].map(([u,v])=>[SEED[0]+u,SEED[1]+v]);
 for (const [L,c,w,o] of [[P,'rgba(150,205,170,.4)',.8,1.4],[Q,'rgba(150,205,170,.3)',.7,1.2],[P,'rgb(3,7,5)',2.2,0],[Q,'rgb(3,7,5)',1.6,0]]){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();L.forEach(([x,y],k)=>k?ctx.lineTo(x,y+o):ctx.moveTo(x,y+o));ctx.stroke();}
}
{ // Gen 51: the dead crack on the near face, long and dark; a hair of glaze-light on its lower lip, no glow
 const Q=[[449,822],[439,831],[434,842]];
 for (const [L,c,w,o] of [[DC,'rgba(150,205,170,.3)',.8,1.5],[Q,'rgba(150,205,170,.22)',.7,1.2],[DC,'rgb(2,5,4)',2.8,0],[Q,'rgb(2,5,4)',1.5,0]]){
  ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();L.forEach(([x,y],k)=>k?ctx.lineTo(x,y+o):ctx.moveTo(x,y+o));ctx.stroke();}
}
{ // Gen 51: the root itself, a thin thread along its lit path, out through a chip in the foot
 for (let k=3;k<RL;k+=3){const I=RI(k);
  ctx.strokeStyle=`rgb(${40+180*I|0},${36+204*I|0},${14+56*I|0})`;ctx.lineWidth=1.25-.35*k/RL;
  ctx.beginPath();ctx.moveTo(...ROOT[k-3]);ctx.lineTo(...ROOT[k]);ctx.stroke();}
 const E=ROOT[RL-1];ctx.strokeStyle='rgb(8,6,5)';ctx.lineWidth=.9;
 for (const a of [-2.4,-1.9,-1.1,-.6]){ctx.beginPath();ctx.moveTo(E[0],E[1]);ctx.lineTo(E[0]+cos(a)*5,E[1]+sin(a)*4);ctx.stroke();} // the break
 // the thawed patch under the foot: frost fades into dark soil
 const S=[551,975],x0=496,y0=960,bw=112,bh=34,sd=ctx.getImageData(x0,y0,bw,bh),dd=sd.data;
 for (let yy=0;yy<bh;yy++) for (let xx=0;xx<bw;xx++){const X=x0+xx+.5,Y=y0+yy+.5;
  const e=hypot((X-S[0])/46,(Y-S[1])/10.5)+.3*(n2(X/7,Y/2.5)-.5),w=smooth(1,.5,e);if (w<=0) continue;
  const j=(yy*bw+xx)*4,n=.65+.6*hash(X|0,(Y|0)+31);
  for (let q=0;q<3;q++) dd[j+q]=dd[j+q]*(1-w)+[24,16,10][q]*n*w;}
 ctx.putImageData(sd,x0,y0);
 const T=[[E[0],E[1]],[E[0]+1,E[1]+8],[E[0]+3.5,E[1]+16],[E[0]+3,E[1]+23]]; // the tip, entering it
 ctx.strokeStyle='rgb(96,98,40)';
 for (let k=1;k<T.length;k++){ctx.lineWidth=1.1-.25*k;ctx.beginPath();ctx.moveTo(...T[k-1]);ctx.lineTo(...T[k]);ctx.stroke();}
 for (const [a,b] of [[1,-5],[2,6]]){const p=T[a];ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(p[0]+b,p[1]+3);ctx.stroke();}
}
const INK='rgb(3,3,4)',GG='rgb(74,94,70)'; // every hook is one or the other (Gen 52: the guard's green muted)
const BD=[582,700]; // where the glass bead hung (Gen 52: the jewel's seat)
{ // Gen 51: the tail runs on unbroken from its last old hook (~512,635) into the bead: one primed line of
  // linked black beads, a little larger as it nears (Gen 50's two dangling hooks are cut)
 const A=[508,633],H=[566,676],at=(t)=>[0,1].map((q)=>A[q]+(H[q]-A[q])*t); // Gen 52: dead straight, taut
 for (const [c,dy,al,dw] of [['rgb(150,166,196)',-.9,.4,.8],[INK,0,1,0]]){ctx.globalAlpha=al;ctx.fillStyle=ctx.strokeStyle=c;
  ctx.lineWidth=1.5+dw;ctx.beginPath();for (let i=0;i<=30;i++){const [x,y]=at(i/30);i?ctx.lineTo(x,y+dy):ctx.moveTo(x,y+dy);}ctx.stroke();
  for (let i=0;i<11;i++){const t=(i+.5)/11,[x,y]=at(t),[x2,y2]=at(t+.01),r=2.3+1.1*t+dw/2;
   ctx.beginPath();ctx.ellipse(x,y+dy,r*1.25,r*.8,atan2(y2-y,x2-x),0,TAU);ctx.fill();}}
 ctx.globalAlpha=1;
}
{ // Gen 51: the pine seedling, through the guard's gap: a straight leader, four short whorls, dark against the sky
 const B=[SEED[0],SEED[1]+1],HT=164,lx=(y)=>B[0]+.6*(n2(y/30,9)-.5);
 ctx.save();ctx.translate(...B);ctx.rotate(-4*deg);ctx.translate(-B[0],-B[1]); // Gen 52: it leans toward the calf
 const ndl=(x,y,a,l)=>{for (const [c,w] of [['rgba(120,200,130,.42)',2.1],['rgb(26,70,40)',1.05]]){ctx.strokeStyle=c;ctx.lineWidth=w;
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+cos(a)*l*.55,y+sin(a)*l*.55-l*.08,x+cos(a)*l,y+sin(a)*l);ctx.stroke();}};
 for (const [c,w,o] of [['rgba(150,166,196,.5)',3.4,-.9],['rgba(210,120,50,.35)',3,.9]]){ctx.strokeStyle=c;ctx.lineWidth=w; // cold sky-light left, disc-light right
  ctx.beginPath();for (let y=B[1];y>=B[1]-HT;y-=4) y===B[1]?ctx.moveTo(lx(y)+o,y):ctx.lineTo(lx(y)+o,y);ctx.stroke();}
 for (let y=B[1];y>B[1]-HT;y-=4){ctx.strokeStyle='rgb(16,12,9)';ctx.lineWidth=3.6-2.4*(B[1]-y)/HT;ctx.beginPath();ctx.moveTo(lx(y),y);ctx.lineTo(lx(y-4),y-4);ctx.stroke();}
 for (let y=B[1]-30;y>B[1]-HT+6;y-=11) ndl(lx(y),y,-Math.PI/2+(y%2?.6:-.6),3.5); // a few needles along the leader
 [[.3,24],[.5,20],[.68,15],[.84,10]].forEach(([f,L],w)=>{const y=B[1]-HT*f;
  for (let k=0;k<13;k++){const s=k%2?1:-1,el=(10+48*hash(k,w+50))*deg,fs=.45+.55*hash(k+20,w); // foreshortened toward and away from us
   ndl(lx(y),y,s>0?-el:Math.PI+el,L*fs);}});
 const T=[lx(B[1]-HT),B[1]-HT];for (let k=0;k<7;k++) ndl(...T,-Math.PI/2+(k/6-.5)*1.6,5+2*hash(k,99)); // the terminal tuft
 ctx.fillStyle='rgb(40,30,18)';ctx.beginPath();ctx.ellipse(T[0],T[1]-1,1.3,1.9,0,0,TAU);ctx.fill(); // the bud
 ctx.restore();
}
{ // Gen 52: the first hook to arrive, bent under the load; its tip rests on the pallet jewel's locking face
 // with no gap. The jewel: a small deep, dull red stone, darker than the glint below. Nothing falls from it.
 const H=[566,676],d=atan2(43,58),Bp=[H[0]+cos(d)*12,H[1]+sin(d)*12],Tp=[Bp[0]-.25,694],Mp=[H[0]+cos(d)*6-.4,H[1]+sin(d)*6+.6];
 const J=[[572,692.6],[588,695],[585.4,701],[571.4,698.8]],jp=new Path2D();J.forEach((q,k)=>k?jp.lineTo(...q):jp.moveTo(...q));jp.closePath();
 const jewel=()=>{ctx.fillStyle='rgba(150,166,196,.16)';ctx.save();ctx.translate(-.5,-.9);ctx.fill(jp);ctx.restore(); // cold sky-light on its top edge
 const g=ctx.createLinearGradient(0,692,0,701);g.addColorStop(0,'rgb(88,13,10)');g.addColorStop(.55,'rgb(64,8,8)');g.addColorStop(1,'rgb(32,4,5)');
 ctx.fillStyle=g;ctx.fill(jp);
 ctx.strokeStyle='rgba(118,30,22,.6)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(580,694.4);ctx.lineTo(587.4,695.5);ctx.stroke(); // a dull facet, away from the hook
 ctx.strokeStyle='rgba(20,3,4,.9)';ctx.beginPath();ctx.moveTo(588,695);ctx.lineTo(585.4,701);ctx.stroke();}; // the angled impulse face
 for (const [c,dx,dy,al,dw] of [['rgb(150,166,196)',-.5,-.9,.4,.8],[INK,0,0,1,0]]){if (dx===0) jewel();ctx.globalAlpha=al;ctx.fillStyle=ctx.strokeStyle=c;
  ctx.beginPath();ctx.ellipse(H[0]+dx,H[1]+dy,4.3+dw/2,3.9+dw/2,1,0,TAU);ctx.fill();
  ctx.lineWidth=3.3+dw;ctx.beginPath();ctx.moveTo(H[0]+dx,H[1]+dy);ctx.quadraticCurveTo(Mp[0]+dx,Mp[1]+dy,Bp[0]+dx,Bp[1]+dy);ctx.stroke(); // the stem, drawn taut
  ctx.lineWidth=2.5+dw;ctx.lineJoin='miter';ctx.beginPath();ctx.moveTo(Mp[0]+dx,Mp[1]+dy);ctx.lineTo(Bp[0]+dx,Bp[1]+dy);ctx.lineTo(Tp[0]+dx,Tp[1]+dy);ctx.stroke();ctx.lineJoin='round';} // the kink, and the tip down on the stone
 ctx.globalAlpha=1;
}
{ // the last three green-gold hooks, re-laid (Gen 51) as an open guard ring round the pine's foot, one clear gap at the back
 const C=[SEED[0],SEED[1]+1],RX=34,RY=18,pe=(th,o=0)=>[C[0]+cos(th)*(RX+o),C[1]+sin(th)*(RY+o*.6)];
 ctx.fillStyle=ctx.strokeStyle=GG;
 for (let k=0;k<3;k++){const h=(302+98*k)*deg,sw=82*deg,[hx,hy]=pe(h,1);
  ctx.beginPath();ctx.ellipse(hx,hy,5.4,4.8,h+Math.PI/2,0,TAU);ctx.fill();
  let p=pe(h);const n=30;
  for (let i=1;i<=n;i++){const t=i/n,q=t<.88?pe(h+sw*t/.88):pe(h+sw+.18*(t-.88)/.12,3*(t-.88)/.12); // the tip flicks outward
   ctx.lineWidth=4.4*(1-.7*t);ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke();p=q;}}
}
{ // the calf on the far rim, legs folded. Gen 52: her head settles toward the lip, neck curving down; the
 // eye open with a catchlight; the flank lifted on a breath. Black, with a hair of sky-light and disc-light.
 const s=.48,M=([x,y])=>[392+(x-578)*s,728+(y-1046)*s*.92],H0=[503,689],aim=40*deg;
 const Rh=([u,v])=>[H0[0]+u*cos(aim)-v*sin(aim),H0[1]+u*sin(aim)+v*cos(aim)],lift=(x,y)=>y<990?7*exp(-(((x-715)/60)**2)):0;
 const pth=(P,sm)=>{const p=new Path2D();if (sm) curve(P,p);else{p.moveTo(...P[0]);P.slice(1).forEach((q)=>p.lineTo(...q));p.closePath();}return p;};
 const S=[pth(CURL[0].map(M),1),pth(CURL[1].map(([x,y])=>M([x,y-lift(x,y)])),1),pth(CURL[2].map(M),1),
  pth([M([738,950]),[487,679],Rh([-3,-6]),Rh([5,6]),M([800,1004])],1), // the neck, curving down to the rim
  pth([[-5,-7],[8,-9],[18,-7],[26,-3],[29,1],[27,5],[14,7],[2,8],[-6,3]].map(Rh),1), // the head
  pth([Rh([1,-6]),Rh([-11,-10]),Rh([-2,-2])])]; // an ear, laid back soft
 for (const [c,dx,dy] of [['rgba(150,166,196,.55)',-.4,-1.1],['rgba(210,120,50,.3)',1,-.3]]){ctx.fillStyle=c;ctx.save();ctx.translate(dx,dy);S.forEach((p)=>ctx.fill(p));ctx.restore();}
 ctx.fillStyle=INK;S.forEach((p)=>ctx.fill(p));
 const tp=[668,690,712,734,754].map((x)=>M([x,952-lift(x,950)+8+.0012*(x-712)**2]));
 for (const [c,w] of [['rgba(110,124,150,.1)',2.4],['rgba(150,162,186,.17)',.8]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();tp.forEach((q,k)=>k?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();} // the rising flank's sheen
 const E=Rh([9,-2.4]);ctx.fillStyle='rgb(16,11,9)';ctx.strokeStyle='rgba(120,112,104,.6)';ctx.lineWidth=.6;
 ctx.beginPath();ctx.ellipse(E[0],E[1],1.6,1.25,aim,0,TAU);ctx.fill();ctx.stroke(); // the eye, open
 ctx.fillStyle='rgb(196,206,224)';ctx.beginPath();ctx.arc(E[0]-.45,E[1]-.45,.5,0,TAU);ctx.fill(); // its catchlight
 // the drop, landed: a thin wet line along her lips, the warmest, brightest point below the sky
 const L=[Rh([23,5.6]),Rh([26,4.6]),Rh([28,3.3]),Rh([29,1.6])],C=Rh([27,4]);
 ctx.save();ctx.globalCompositeOperation='lighter';const h=ctx.createRadialGradient(C[0],C[1],0,C[0],C[1],8);
 h.addColorStop(0,'rgba(255,160,60,.34)');h.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=h;ctx.beginPath();ctx.arc(C[0],C[1],8,0,TAU);ctx.fill();ctx.restore();
 for (const [c,w,a,b] of [['rgb(226,140,56)',1.1,0,4],['rgb(255,222,150)',.9,0,4],['rgb(255,250,230)',.6,1,3]]){ctx.strokeStyle=c;ctx.lineWidth=w;
  ctx.beginPath();L.slice(a,b).forEach((q,k)=>k?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke();}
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