// Generation 64 - the fracture thaws dark to the edge; the darn bursts; steam fog rises from the foot, flattens under an inversion lid.
// Gen 63 avalanche & darn; 62 drag & stamp; 61 germination; 60 lamplight; 59 stomp; 58 perfusion; 57 islands; 56 snapped thread; 55 survey.
// Lineage: 54 hairspring; 53 staple; 52 lock; 51 primed; 50 mend; 49 kiln; 48 pour; 47 spark; 46 low road; 45 succession; 44 tread; 43 hoarfrost; 42 arrival; 41 relief; 40 seam; 39 ember; 38 walker; 37 shortened; 36 strain; 35 rake; 34 thaw; 33 breath; 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
// 24 hollow; 22 calf; 21 birth; 17 delivery; 15 spiral; 13 egg; 12 pin; 10 ghost;
// 7 orbit; 5 amber; 4 mirror; 2 eclipse; 1 dot.
// Gone: prints (60, 62), sprig, dish (61), spray, salt arc, foot cracks (63), glow, darn, drag (64).
export default function draw(canvas,{width,height,random}){
const $=canvas.getContext('2d');// Gen 59: shortened
const EL=(x,y,a,b,r=0)=>{$.beginPath();$.ellipse(x,y,a,b,r,0,TAU);$.fill();},AR=(x,y,r)=>{$.beginPath();$.arc(x,y,r,0,TAU);$.fill();};
const BG=()=>$.beginPath(),LI=(x,y)=>$.lineTo(x,y),MV=(x,y)=>$.moveTo(x,y),QC=(a,b,c,d)=>$.quadraticCurveTo(a,b,c,d),FR=(a,b,c,d)=>$.fillRect(a,b,c,d),GD=(a,b,c,d)=>$.getImageData(a,b,c,d),PD_=(d,x,y)=>$.putImageData(d,x,y);
const W=width,H=height,BM=(x,y)=>{BG();MV(x,y);},SW=(c,w)=>{$.strokeStyle=c;LW(w);},LW=w=>$.lineWidth=w,ST=()=>$.stroke(),FS=c=>{$.fillStyle=c;},RGr=(...a)=>$.createRadialGradient(...a);
const{round,min,max,sin,cos,cosh,hypot,floor,ceil,atan2,pow,abs,exp,sqrt}=Math;
const cx=floor(W/2),cy=floor(H/2);
const PI=Math.PI,TAU=PI*2;
// Gen 16: a private PRNG for new things
const mk=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;},rng2=mk(0x5eed16);

FS('#000');
FR(0,0,W,H);

// --- small tools
// a gaussian dab
function dabTo(x,y,sigma,put){
const r=ceil(sigma*2.4),k=1/(2*sigma*sigma);
const x0=max(0,floor(x-r)),x1=min(W-1,ceil(x+r));
for(let yy=max(0,floor(y-r));yy<=min(H-1,ceil(y+r));yy++){
const dy=yy+.5-y;
for(let xx=x0;xx<=x1;xx++){
const dx=xx+.5-x,w=exp(-(dx*dx+dy*dy)*k);
if(w>.01)put(yy*W+xx,w);
}
}
}
const dab=(buf,x,y,sigma,amt)=>dabTo(x,y,sigma,(i,w)=>{buf[i]+=amt*w;});
function hash(x,y){
let h=(x*374761393+y*668265263)|0;
h=Math.imul(h^(h>>>13),1274126177);
return((h^(h>>>16))>>>0)/4294967296;
}
const c01=v=>(v<0?0:v>1?1:v);
const sf=(a,b,v)=>{const t=c01((v-a)/(b-a));return t*t*(3-2*t);};
const wrapA=a=>atan2(sin(a),cos(a));
const deg=PI/180;

const pxX=cx+16,pxY=cy;// the origin flaw (Gen 7: at the orbit's near focus)
const lx0=pxX+.5,ly0=pxY+.5;// the lamp

const N2=W*H,FA=n=>new Float32Array(n),F32=()=>FA(N2);
let sCov=F32();// what the marks cover
let sR=F32(),sG=F32(),sB=F32();// (Gen 17: rebound for the fingers' own layer)
const shadow=F32();// shadow-streaks
const body=F32();// scratch: a mark's body+tail
const tailB=F32();// scratch: its tail alone
const bloom=F32();// glow around the ring's lit faces
const rimL=F32();// red rims, facing the pin
const stR=F32(),stG=F32(),stB=F32();// Gen 15: the spiral strings' light
const xR=F32(),xG=F32(),xB=F32();// Gen 17: the streak

const dabRGB=(x,y,sigma,amt,t,R,G,B)=>dabTo(x,y,sigma,(i,w)=>{R[i]+=amt*w*t[0];G[i]+=amt*w*t[1];B[i]+=amt*w*t[2];});

// a thin segment
function seg(buf,x0,y0,x1,y1,sig,I){
const L=hypot(x1-x0,y1-y0),n=max(1,ceil(L/.5));
const amt=I/(5*sig);
for(let s=0;s<n;s++){
const t=s/n;
dab(buf,x0+(x1-x0)*t,y0+(y1-y0)*t,sig,amt);
}
}

// A mark: blob, tail, hook
function buildMark(x,y,R,tailAng,tailLen,hook,jit,bend=0,wt=1){// Gen 28: wt, a heavier stroke
dab(body,x,y,R*.55,2.2);
for(let i=0;i<4;i++){
const a=(jit?jit[2*i]:random())*TAU,rr=(jit?jit[2*i+1]:random())*R*.4;
dab(body,x+cos(a)*rr,y+sin(a)*rr,R*.35,.8);
}
let px=x+cos(tailAng)*R*.6,py=y+sin(tailAng)*R*.6;
let ang=tailAng;
const n=ceil(tailLen/.5),bendFrom=.55;
for(let i=0;i<=n;i++){
const t=i/n;
if(t>bendFrom)ang+=hook/((1-bendFrom)*n);
ang+=bend/n;
px+=cos(ang)*.5;py+=sin(ang)*.5;
const sg=(1.2-.5*t)*wt,am=.3*(1-.35*t)*wt;
dab(body,px,py,sg,am);
dab(tailB,px,py,sg,am);
if(TR)TR.push([px,py]);// Gen 34: trace the cold hook's stem
}
return[px,py];// Gen 33: the tip
}

// Light the mark from the lamp.
function shadeMark(bx,by,R,o){
const LX=o.lx??lx0,LY=o.ly??ly0;
const ext=ceil(R*2+o.reach+6);
const x0=max(1,floor(bx-ext)),x1=min(W-2,ceil(bx+ext));
const y0=max(1,floor(by-ext)),y1=min(H-2,ceil(by+ext));
if(x0>x1||y0>y1)return;
const cov=i=>1-exp(-3*body[i]);
for(let yy=y0;yy<=y1;yy++){
for(let xx=x0;xx<=x1;xx++){
const i=yy*W+xx;
const c=cov(i);
if(c<.01)continue;
const gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2;
const gl=hypot(gx,gy)+1e-6;
let lx=LX-(xx+.5),ly=LY-(yy+.5);
const dist=hypot(lx,ly)+1e-6;
lx/=dist;ly/=dist;
const facing=-(gx*lx+gy*ly)/gl;
const edge=min(1,gl*2.2);
const rim=edge*pow(c01(.55*facing+.45),1.3);
const s=((xx+.5-bx)*lx+(yy+.5-by)*ly)/(R*1.3);
const front=pow(c01((s+.15)/1.15),1.6);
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
for(let yy=y0-1;yy<=y1+1;yy++){
body.fill(0,yy*W+x0-1,yy*W+x1+2);
tailB.fill(0,yy*W+x0-1,yy*W+x1+2);
}
}

// Gen 4: the mirror. Gen 7: the orbit
const MIRROR=50;
const ECC=.38,AX=295,PL=AX*(1-ECC*ECC);
const rE=th=>PL/(1+ECC*cos(th));
const rDisc=(x,y)=>hypot(x-lx0,y-ly0)*250/rE(atan2(y-ly0,x-lx0));// 250 = the old ring

// == the twins' seat, frozen where Gen 12 left it
const Ah={x:596.8,y:765.4,R:6.4,tl:28.9,jit:[0,1,2,3,4,5,6,7].map(()=>random())};
const Bh={x:643.9,y:751.6};
let ex=Bh.x-Ah.x,ey=Bh.y-Ah.y;
const dT=hypot(ex,ey);ex/=dT;ey/=dT;
const Hf=Ah,SINK=44;
// Line frame: t along, c across.
const LP=(t,c)=>({x:Hf.x+ex*t-ey*c,y:Hf.y+ey*t+ex*c});
// Gen 11: the hollow steps ~70 px out
const O0=LP(dT/2,SINK+12),oX=O0.x-lx0,oY=O0.y-ly0,oL=hypot(oX,oY);
const DL=hypot(oX/oL,oY/oL+1),Dx=70*oX/oL/DL,Dy=70*(oY/oL+1)/DL;
const LH=(t,c)=>{const p=LP(t,c);return{x:p.x+Dx,y:p.y+Dy};};
const twA=-55*deg,twH=40*deg,twTip={x:cos(twA)*Ah.R*.6,y:sin(twA)*Ah.R*.6};
for(let i=0,a=twA,n=ceil(Ah.tl/.5);i<=n;i++){// walk the stem to its tip
if(i/n>.55)a+=twH/(.45*n);
twTip.x+=cos(a)*.5;twTip.y+=sin(a)*.5;
}
const TM=LH(dT/2,SINK),ax=round(TM.x-twTip.x-.5),ay=round(TM.y);
const m2=round(2*(ax+.5+twTip.x)+1);// mirror: X -> m2-1-X
const PIN={x:m2/2,y:ay+.5+twTip.y};

// == Gen 15 - the spiral strings

const pitchAt=d=>.2+.85*sf(480,800,d);
const spiralDir=(x,y)=>{
const rx=x-PIN.x,ry=y-PIN.y,d=hypot(rx,ry)||1,a=rx/d,b=ry/d,p=pitchAt(d);
let dx=a-p*b,dy=b+p*a;
// Gen 18: the flow parts round the snout
const sx=x-SNP.x,sy=y-SNP.y,sd=hypot(sx,sy)||1;
if(sd<260){const k=1.4*(46/max(sd,30))**2;dx+=sx/sd*k;dy+=sy/sd*k;}
const n=hypot(dx,dy);
return[dx/n,dy/n];
};
const DANG=25*deg,DX=cos(DANG),DY=sin(DANG);// the dissenter's outflow, to the open black
// Walk one string from a hook.
function castSpiral(bx,by,R,L,strength,tint,o={}){
let[fx,fy]=spiralDir(bx,by);
let x=bx+fx*R*1.1,y=by+fy*R*1.1,step=0;
for(let s=R*1.1;s<L;s+=.5,step++){
const t=s/L;
[fx,fy]=spiralDir(x,y);
if(o.lean){const w=o.lean*sf(0,.7,t);fx=fx*(1-w)+DX*w;fy=fy*(1-w)+DY*w;}
const fn=hypot(fx,fy);fx/=fn;fy/=fn;
x+=fx*.5;y+=fy*.5;
const fade=o.lean?1-sf(.1,.8,t):1;
if(step%2===0){// the shadow band, as before
const sg=1.2+3.8*t;
dab(shadow,x,y,sg,(strength*fade*pow(1-t,.8))/(sg*2.5));
}
const d=hypot(x-PIN.x,y-PIN.y);
// (a) the standing ripple, phase ~ ln d
const disp=min(2.4,.7+.003*d)*sin(60*Math.log(d));
// (b) the swell, phase ~ d^2
const m=.85*sf(85,260,d),br=1-m*(.5-.5*sin(5e-5*d*d));
const I=o.str*br*fade*pow(1-t,.7)*sf(0,.04,t);
dabRGB(x-fy*disp,y+fx*disp,.65,I/3.26,tint,stR,stG,stB);
}
}

// Gen 9: the uncaused penumbra
const PA={x:W+160,y:Hf.y+ey*(W+160-Hf.x)/ex};
const geo=(x,y)=>{const vx=x-PA.x,vy=y-PA.y;return{t:-(vx*ex+vy*ey),c:vx*ey-vy*ex};};
const tEnd=geo(Hf.x,Hf.y).t,SIG=40*deg,PD=.66;
const pen=(x,y)=>{
const g=geo(x,y),d=g.c;
if(g.t<=0||d<=-.5)return 0;
const a=atan2(d,g.t);
if(a>=SIG)return 0;
const along=sf(110,240,tEnd-g.t);// Gen 10: it dies before the hollow
return PD*pow(1-sf(0,SIG,a),1.5)*along*c01(d+.5);
};

// == Gen 13 - the egg
const C0={x:460,y:540.5};// the dark disc's centre
let ux=PIN.x-C0.x,uy=PIN.y-C0.y;
const dPin=hypot(ux,uy);ux/=dPin;uy/=dPin;
const vx=-uy,vy=ux;
const TOP=330,EA=(dPin+TOP)/2,ES=(dPin-TOP)/2,EB=270,EK=.42,SORI=.2;
const egg=t=>{// t = 0 at the pin, PI at the top
let w=EB*sin(t)*(1-EK*cos(t));
if(sin(t)<0)w*=1+SORI*sin(t)*sin(t);// Gen 14: the right side bows out
const s=ES+EA*cos(t);
return{x:C0.x+ux*s+vx*w,y:C0.y+uy*s+vy*w};
};
// each half, by arc length
const NE=3000,half=[[],[]];// half[0]: left, half[1]: right
for(const[h,sg]of[[0,-1],[1,1]]){
let L=0,p=egg(PI);
for(let k=0;k<=NE;k++){
const q=egg(PI+sg*PI*k/NE);
L+=hypot(q.x-p.x,q.y-p.y);p=q;
half[h].push({x:q.x,y:q.y,s:L});
}
}
const atS=(h,s)=>{// point and outward normal at arc s
const A=half[h];
let lo=0,hi=A.length-1;
while(hi-lo>1){const m=(lo+hi)>>1;if(A[m].s<s)lo=m;else hi=m;}
const a=A[lo],b=A[hi],f=c01((s-a.s)/(b.s-a.s||1));
const tx=b.x-a.x,ty=b.y-a.y,tl=hypot(tx,ty)||1;
const nx=(h?1:-1)*ty/tl,ny=(h?-1:1)*tx/tl;// outward
return{x:a.x+tx*f,y:a.y+ty*f,nx,ny};
};
const O=LH(dT/2,SINK+12);// the hollow's centre

const sEnd=half.map((A,h)=>{let k=A.length-1;while(k>0&&hypot(A[k].x-O.x,A[k].y-O.y)<74)k--;return A[k].s;});

// Gen 14: one even module.
const M=sEnd[0]/round(sEnd[0]/34);
const ring=[];
for(let h=0;h<2;h++){
const n=floor(sEnd[h]/M+.25);
for(let j=1;j<=n;j++)ring.push({h,j,s:j*M,k:n-j});// k: steps from the arch
}
// Gen 36: the left arm bunches
for(const o of ring)if(!o.h){const u=o.s/sEnd[0];o.s=sEnd[0]*(u+.12*(u*u*u-u));}
// Gen 40: each hook a little behind the beat
for(const o of ring){o.lag=hash(o.h*131+o.j,4040);o.s-=M*(.04+.1*o.lag);}
const apex=egg(PI);
const sPinH=[half[0][NE].s,half[1][NE].s],sMax=max(sPinH[0],sPinH[1]);

// == Gen 17 - the passage
const Pc={x:645,y:826},ROPEN=98;
// Gen 18's spiral thread; RA its reach
const SP=[],NT=1400;
for(let k=0;k<=NT;k++){
const f=k/NT,Eg=egg(-3*PI*(1-f)),dx=Eg.x-lx0,dy=Eg.y-ly0,dl=hypot(dx,dy);
const rr=53+(.9*dl-53)*pow(f,1.25);
SP.push({x:lx0+dx/dl*rr,y:ly0+dy/dl*rr});
}
let KC=1100;while(SP[KC+1].x>=SP[KC].x)KC++;
const RA=SP[KC],AXX=RA.x;
// == Gen 20-21 the drop's gap

const HD=255,DT=650,WH=HD/4;
const dropW=t=>(t<0||t>1?0:WH*(t<2/3?.1+.45*(1-cos(PI*t*1.5)):sqrt(1-(3*t-2)**2)));
const SC={x:AXX,y:DT+HD*2/3};
const RHO=FA(720);
for(let k=0;k<720;k++){
const a=k*TAU/720;let r=1;
while(abs(cos(a)*r)<dropW((SC.y+sin(a)*r-DT)/HD))r+=.25;
RHO[k]=r;
}
const rhoAt=a=>RHO[round((a<0?a+TAU:a)*720/TAU)%720];
const sacQ=(x,y)=>hypot(x-SC.x,y-SC.y)/rhoAt(atan2(y-SC.y,x-SC.x));
const SNP={x:715,y:894};// Gen 18's snout
// == Gen 21-22 the sac

// A faint red edge facing the pin.
function redRim(x,y,e,amt,buf=rimL,src=PIN){
const cov=i=>1-exp(-3*body[i]);
for(let yy=floor(y-e);yy<=y+e;yy++)for(let xx=floor(x-e);xx<=x+e;xx++){
const i=yy*W+xx,gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=hypot(gx,gy);
if(gl<.02)continue;
const lx=src.x-xx-.5,ly=src.y-yy-.5,f=-(gx*lx+gy*ly)/(gl*hypot(lx,ly)+1e-6);
buf[i]=max(buf[i],amt*min(1,gl*2.2)*pow(c01(.3+.7*f),1.5));
}
}

// --- the ring, drawn on its seats
const warm=[1.0,.955,.86],deepRed=[1.0,.24,.18],RED_STEPS=9;
// Gen 32: a hook turns
let TURN=null;
for(const o of ring){const p=atS(o.h,o.s);
if(!(o.h===1&&o.k===0)&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3&&p.x>650&&(!TURN||p.y>TURN.y))TURN={o,y:p.y};}
// Gen 33: five hooks turn to the breath, the third deaf
const MZP={x:836,y:1000},KOJ={x:1010,y:870},cool=F32();
const FIVE=ring.filter(o=>{const p=atS(o.h,o.s);return o.h===0&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3;})
.map(o=>{const p=atS(o.h,o.s);return[hypot(p.x-MZP.x,p.y-MZP.y),o];}).sort((a,b)=>a[0]-b[0]).slice(0,5).map(a=>a[1]);
const TURNS=[60,40,0,18,12];let TR=null,DEAF;
// Gen 37: the clip; strain
const jD=FIVE[2].j,jN=jD-3,NEWO=ring.find(o=>!o.h&&o.j===jN);
// Gen 40: seven hooks taken from the right arm
const seat=o=>{const p=atS(o.h,o.s);return hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3;};
const GONE=new Set(ring.filter(o=>o.h===1&&o.k>0&&seat(o)).sort((a,b)=>a.k-b.k).slice(0,7));
const strain=o=>(o.h?0:.3*exp(-(((o.j-jD)/7)**2))+(1-sf(0,10,abs(o.j-jN)))**1.5);
// Gen 52: the escape wheel's rhythm
{const L1=max(...ring.filter(o=>o.h&&o.k&&seat(o)&&!GONE.has(o)).map(o=>o.s)),Ze=L1+ring.find(o=>!o.h&&o.k===1).s;
for(const o of ring){const z=o.h?L1-o.s:L1+o.s;if(z<0||z>Ze)continue;const u=z/Ze,q=Ze*(.6*u+.4*u*u);o.P=q<L1?atS(1,L1-q):atS(0,q-L1);}}
let NEWC;
for(const sct of ring){
const p=sct.P||atS(sct.h,sct.s);
const dis=sct.h===1&&sct.k===0;// Gen 15's dissenter, gone
// Gen 17: the passage takes the nearest
if(dis||GONE.has(sct)||hypot(p.x-Pc.x,p.y-Pc.y)<ROPEN||sacQ(p.x,p.y)<1.3){random();for(let q=0;q<8;q++)random();continue;}// Gen 20: and round the drop
const{x,y}=p;
const far=.5+.5*(1-sf(160,620,hypot(x-Pc.x,y-Pc.y)));// Gen 17: far hooks dim
const prox=c01(1-(sPinH[sct.h]-sct.s)/sMax);// 0 top .. 1 arch
const phi=atan2(y-ly0,x-lx0),r=hypot(x-lx0,y-ly0);
const up=max(0,-cos(phi));
// Gen 28: gateposts
const gate=sct.h?sct.k===5:sct.k===1;
const R=(6.9+random()*.6-1.2*prox)*(gate?1.3:1);
// the stem leans with the string (Gen 15)
const dPn=hypot(x-PIN.x,y-PIN.y),sd=spiralDir(x,y);
let stem=atan2(.6*p.ny+.4*sd[1],.6*p.nx+.4*sd[0]);
// Gen 18: hooks lean toward the snout
const dSn=hypot(SNP.x-x,SNP.y-y),lw=.6*(1-sf(120,260,dSn));
if(lw>0)stem+=wrapA(atan2(SNP.y-y,SNP.x-x)-stem)*lw;
if(gate){const m=ring.find(o=>o.h!==sct.h&&o.k===(sct.h?1:5)),q=m.P||atS(m.h,m.s);// and turns to face its mate
stem+=wrapA(atan2(q.y-y,q.x-x)-stem)*.8;}
// the curl winds inward
stem+=(sct.lag-.5)*9*deg;// Gen 40: and a little off its angle
const cr=cos(stem)*(C0.y-y)-sin(stem)*(C0.x-x);
const stn=min(1.2,strain(sct)),nw=sct===NEWO;// Gen 37: strained hooks uncurl
let hook=(cr>=0?1:-1)*(3+117*pow(prox,1.6))*deg*(1-.85*min(1,stn));
stem+=wrapA(.78-stem)*.6*min(1,stn);
if(sct===TURN.o)stem-=TAU/8;// Gen 32-33: turned an eighth
const rk=FIVE.indexOf(sct),deaf=rk===2;// Gen 33: rank toward the breath; the third deaf
if(deaf)hook=-.5*abs(hook)-30*deg;// Gen 37: the emptied hook, bent open
if(rk>=0){const dA=wrapA(atan2(MZP.y-y,MZP.x-x)-stem);stem+=Math.sign(dA)*min(abs(dA),TURNS[rk]*deg);}
const cut=sct.s<1.5*M;// Gen 19: the two beside the notch, cut short
const tl=(18+6*prox)*(cut?.5:1)*(1+.8*stn+(deaf?.3:0));
const jit=[];for(let q=0;q<8;q++)jit.push(random());
const L=min(290,34+.36*dPn);
// the red fade, in counted steps
const f=max(0,1-sct.k/RED_STEPS);
const tint=warm.map((w,q)=>w+(deepRed[q]-w)*.85*f);
const wv=!sct.h&&abs(sct.j-jN)===1?1:0;// Gen 38: two beside the clip waver
const SO={reach:34,ref:.95*r,base:.05,bodyK:.55,rimK:.78,tailK:.22,
gain:far*.71*(.95-.25*prox)*(1+.15*f)*(deaf?.4:1)*(wv?.8:1),max:.65,tint,cv:wv?.5:1};
if(wv){buildMark(x-2,y+1.5,R,stem-6*deg,tl*(gate?1.1:1),hook-9*deg,jit);shadeMark(x,y,R,SO);}
if(deaf||nw)TR=[];
const tip=buildMark(x+2*wv,y-1.5*wv,R,stem+6*deg*wv,tl*(gate?1.1:1),hook+9*deg*wv,jit,0,gate?1.5:1);
if(deaf)DEAF={x,y,R,P:TR};if(nw)NEWC={x,y,R,P:TR};TR=null;
const dk=deaf?.3:1;// the deaf one stays dark
if(f>0)redRim(x,y,R*2+tl+4,.42*f*dk);
if(deaf||sct===TURN.o)redRim(x,y,R*2+tl+4,deaf?.55:.25,cool,KOJ);// cool koji fill only
dab(bloom,x-cos(phi)*R*.7,y-sin(phi)*R*.7,11,far*.71*(.09+.05*up)*(1-.6*f)*dk);
shadeMark(x,y,R,SO);
// Gen 15: the string, red near the arch
const sTint=warm.map((w,q)=>w+(deepRed[q]-w)*min(1,1.2*f));
if(cut){// a frayed end
let a=stem,X=x+cos(stem)*(R*.6+tl),Y=y+sin(stem)*(R*.6+tl);
for(let s=0;s<28;s+=.5){a+=wrapA(PI/2-a)*.05;X+=cos(a)*.5;Y+=sin(a)*.5;dabRGB(X,Y,.6,.05*(1-s/34),sTint,stR,stG,stB);}
for(const o of[-.6,.5])for(let s=0;s<4;s+=.5)dabRGB(X+cos(a+o)*s,Y+sin(a+o)*s,.5,.025,sTint,stR,stG,stB);
}
else if(sct.h===1&&sct.k<=3)castSpiral(x,y,R,L,.9,sTint,{lean:[0,.62,.44,.26][sct.k],str:.09*far});
else castSpiral(x,y,R,L,.9,sTint,{str:.085*far});
}

// == Gen 18 thread; 19 rope; 20 cord; 21 snapped
// Two red strands and a blue
const RED=[.46,.07,.2],BLUE=[.32,.52,1.0],GP=[.62,.46,.47];// Gen 46: the red cooled to a deep wine
const qb=(A,C,B,n=90)=>Array.from({length:n+1},(_,k)=>{const t=k/n,s=1-t;
return{x:s*s*A.x+2*t*s*C.x+t*t*B.x,y:s*s*A.y+2*t*s*C.y+t*t*B.y};});
const plen=P=>{let l=0;for(let k=1;k<P.length;k++)l+=hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);return l;};
// lay a strand along polyline P
function strand(P,tint,I,off=()=>0,gw=.006){
const Lt=plen(P);
for(let k=1,s=0,f=0;k<P.length;k++){
const a=P[k-1],b=P[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
for(;f<l;f+=.5,s+=.5){
const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,o=off(s,s/Lt),i=I(s/Lt);
dabRGB(x+nx*o,y+ny*o,.7,i/3.5,tint,xR,xG,xB);
if(s%3===0)dabRGB(x,y,5,gw*i,tint,xR,xG,xB);// its faint glow
}
f-=l;
}
}
// red: out of the core
const L0={x:lx0,y:ly0},t0x=SP[6].x-SP[0].x,t0y=SP[6].y-SP[0].y,t0=hypot(t0x,t0y);
const redP=[...qb(L0,{x:SP[0].x-t0x/t0*30,y:SP[0].y-t0y/t0*30},SP[0],40),...SP.slice(1,KC+1)];
for(const sd of[1,-1])strand(redP,RED,f=>.03+.17*pow(f,.8),s=>sd*1.5*sin(s*TAU/18),.004);// Gen 30: its glow down a third
// the helix; Gen 34: one catenary to the cold hook's stem
const GREY=[.5,.48,.48],CLP=[460.33,847.69],/*Gen 52:the pivot stays where it was*/CLN=NEWC.P[floor(NEWC.P.length*.45)],CA=330;// Gen 37: on the new clip, tauter
let lo=CLN[0]-600,hi=RA.x+600;
const cat=x0=>cosh((RA.x-x0)/CA)-cosh((CLN[0]-x0)/CA)-(CLN[1]-RA.y)/CA;
for(let it=0;it<60;it++){const m=(lo+hi)/2;if(cat(m)>0)lo=m;else hi=m;}
const CX0=lo,CC=RA.y+CA*cosh((RA.x-CX0)/CA),CAT=[];
for(let x=RA.x;x>=CLN[0];x-=.1)CAT.push({x,y:CC-CA*cosh((x-CX0)/CA)});
const LC=plen(CAT);
// Gen 41: the ring dims toward the ember, to 1/5
const RT0=5*deg,ed=[824-CLP[0],1009-CLP[1]],E0=[CLP[0]+ed[0]*cos(RT0)+ed[1]*sin(RT0),CLP[1]-ed[0]*sin(RT0)+ed[1]*cos(RT0)];
const emDim=(x,y,X=E0[0],Y=E0[1])=>.2+.8*sf(480,880,hypot(x-X,y-Y));
for(let k=1,s=0,f=0;k<CAT.length;k++){
const a=CAT[k-1],b=CAT[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l;
for(;f<l;f+=.5,s+=.5){
const x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,u=s/LC;
const dm=emDim(x,y)*(1-sf(LC-70,LC-26,s));// and stops short
if(dm<=0)continue;
const g=.6*sf(.5,1,u),amp=3.2*sf(0,24,s)*(1+.2*g),dsat=.85*sf(0,30,s);
for(let q3=0;q3<3;q3++){
const ph=TAU*s/24+TAU*q3/3,z=sin(ph);
const tint=(q3<2?RED:BLUE).map((c,q)=>{const h=c+(GP[q]-c)*dsat;return h+(GREY[q]-h)*g;});
dabRGB(x+nx*amp*cos(ph),y+ny*amp*cos(ph),.7,dm*.6*(.5+.3*z)*(1-.3*g)*(1-.3*dsat)/3.5,tint,xR,xG,xB);
if(q3===0&&s%3===0)dabRGB(x,y,5,dm*.012*(1-.8*g)*(1-.5*dsat),tint,xR,xG,xB);
}
}
f-=l;
}
// blue: RA to the notch
const aR=atan2(RA.y-ly0,RA.x-lx0),rR=hypot(RA.x-lx0,RA.y-ly0);
const aN=atan2(apex.y-ly0,apex.x-lx0),rN=hypot(apex.x-lx0,apex.y-ly0),dA=((aR-aN)%TAU+TAU)%TAU;
strand(Array.from({length:401},(_,k)=>{const f=k/400,a=aR-dA*f,r=rR+(rN-rR)*(.5*f+.5*f*f*(3-2*f));
return{x:lx0+cos(a)*r,y:ly0+sin(a)*r};}),BLUE,f=>.27-.1*f);// Gen 40: spiral and arc at half
// == Generation 10 - the ghost border
const A0=56,B0=50;// the hollow
const hol=(x,y)=>{const vx=x-O.x,vy=y-O.y;return hypot((vx*ex+vy*ey)/A0,(vy*ex-vx*ey)/B0);};
const FLOOR=[6,5,4];

// the needle ring, faint
const ndl=F32(),NRAD=(A0+B0)/2;
for(let th=0;th<TAU;){
const nx=cos(th),ny=sin(th);
const al=(28+16*random())*deg,L=4.5+3.5*random(),j=(random()-.5)*2.4;
const dx=-nx*cos(al)-ny*sin(al),dy=-ny*cos(al)+nx*sin(al);// inward, slanted
const x0=O.x+nx*(NRAD+j)-dx*L/2,y0=O.y+ny*(NRAD+j)-dy*L/2;
if(sacQ(x0,y0)>1.25)seg(ndl,x0,y0,x0+dx*L,y0+dy*L,.45,.1);
th+=(4.2+2.6*random())/NRAD;
}

// the corona (Gen 7)
function ground(r){
const a=c01((r-150)/112);
return 30*a*a*(3-2*a)*exp(-max(0,r-262)/190);
}

// --- composite
const img=GD(0,0,W,H);
const px=img.data;
for(let y=0;y<H;y++){

const band=1-sf(150,245,abs(y+.5-ly0));
for(let x=0;x<W;x++){
const i=y*W+x,j=i*4;
const r=hypot(x+.5-lx0,y+.5-ly0);
if(r<MIRROR){// the mirror (Gen 20)
px[j]=min(240,xR[i]*255);px[j+1]=min(240,xG[i]*255);px[j+2]=min(240,xB[i]*255);px[j+3]=255;
continue;
}
const sh=min(.95,shadow[i]);
const tooth=.6*hash(x,y)+.4*hash(x>>1,(y>>1)+7919);
const gap=sf(lx0+80,lx0+170,x)*band;
const gnd=ground(rDisc(x+.5,y+.5))*(1-.97*gap)*(.8+.2*tooth);
const dm=emDim(x+.5,y+.5),bl=min(1,bloom[i])*255*dm;// Gen 41: the ring's light, dimmed toward the ember
let R0=gnd*warm[0]*(1-sh)+bl*warm[0];
let G0=gnd*warm[1]*(1-sh)+bl*warm[1];
let B0=gnd*warm[2]*(1-sh)+bl*warm[2];
const hv=hol(x+.5,y+.5);// Gen 10: the ground sinks
if(hv<2.6){
const m=1-.72*pow(1-sf(.9,2.6,hv),1.4),f=sf(1,.8,hv);
R0=R0*m*(1-f)+FLOOR[0]*f;G0=G0*m*(1-f)+FLOOR[1]*f;B0=B0*m*(1-f)+FLOOR[2]*f;
}
// Gen 15: the spiral strings
R0+=stR[i]*255*dm;G0+=stG[i]*255*dm;B0+=stB[i]*255*dm;
// Gen 20: the cord's strands
R0+=min(.95,xR[i])*255;G0+=min(.85,xG[i])*255;B0+=min(.95,xB[i])*255;
const c=sCov[i];
if(c>0){
R0=R0*(1-c)+sR[i]*dm;G0=G0*(1-c)+sG[i]*dm;B0=B0*(1-c)+sB[i]*dm;
}
const pn=1-pen(x+.5,y+.5);// Gen 9: the uncaused shade
R0*=pn;G0*=pn;B0*=pn;
// above the shade: needles, red rims
const nd=min(1,ndl[i])*255;
R0+=nd*.86;G0+=nd*.8;B0+=nd*.7;
const rm=rimL[i]*255*dm;R0+=rm;G0+=rm*.1;B0+=rm*.07;
const co=min(1,cool[i])*150*dm;// Gen 33: cool fill
R0+=co*.9;G0+=co*.93;B0+=co;
px[j]=min(240,R0);px[j+1]=min(240,G0);px[j+2]=min(240,B0);
px[j+3]=255;
}
}
// Gen 20's ember, cooled to ash
for(let yy=floor(ly0-6);yy<=ly0+6;yy++)for(let xx=floor(lx0-6);xx<=lx0+6;xx++){
const d2=(xx+.5-lx0)**2+(yy+.5-ly0)**2,h=.9*exp(-d2/5),j=(yy*W+xx)*4;
px[j]+=(82-px[j])*h;px[j+1]+=(78-px[j+1])*h;px[j+2]+=(74-px[j+2])*h;
}
for(let j=0;j<px.length;j+=4)for(let q=0;q<3;q++)px[j+q]=min(200,px[j+q]);// all held well below the breath
// == Gen 36 the sky leans 5°; Gen 46 draws back
const RT=5*deg,rc=cos(RT),rs=sin(RT),rot=(x,y)=>[CLP[0]+(x-CLP[0])*rc-(y-CLP[1])*rs,CLP[1]+(x-CLP[0])*rs+(y-CLP[1])*rc];
const SS=.74,SA=[470,20],HZ=648,sky=(x,y)=>[SA[0]+(x-SA[0])*SS,SA[1]+(y-SA[1])*SS];
{const src=px.slice(),C=[0,0,0];
for(let y=0;y<=HZ;y++)for(let x=0;x<W;x++){
C[0]=C[1]=C[2]=0;
for(let q4=0;q4<4;q4++){// 2x2 samples
const qx=SA[0]+(x+.25+.5*(q4&1)-SA[0])/SS,qy=SA[1]+(y+.25+.5*(q4>>1)-SA[1])/SS,dx=qx-CLP[0],dy=qy-CLP[1];
const sx=min(W-1.01,max(0,CLP[0]+dx*rc+dy*rs-.5)),sy=min(H-1.01,max(0,CLP[1]-dx*rs+dy*rc-.5));
const x0=floor(sx),y0=floor(sy),fx=sx-x0,fy=sy-y0,k=(y0*W+x0)*4;
for(let q=0;q<3;q++)C[q]+=(src[k+q]*(1-fx)+src[k+4+q]*fx)*(1-fy)+(src[k+4*W+q]*(1-fx)+src[k+4*W+4+q]*fx)*fy;
}
const j=(y*W+x)*4;for(let q=0;q<3;q++)px[j+q]=C[q]/4;
}}
const n2=(x,y)=>{const i=floor(x),k=floor(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v);
const a=hash(i,k),b=hash(i+1,k),c=hash(i,k+1),d=hash(i+1,k+1);
return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv;};// 2D value noise
// == Gen 46 - the ground; frost grains
const FZ=1300,K=4.6,FC=[127,142,166],OLD={x:548,y:656};
const G2S=(gx,gz)=>{const d=100*FZ/gz;return[540+gx*d/100,HZ+d];};
const S2G=(X,Y)=>{const d=Y-HZ;return[(X-540)*100/d,100*FZ/d];};
// a frost grain per cell
const grain=(X,Y,p,sd=0)=>{const d=Y-HZ,gq=(X-540)*100/d/1.1,L=Math.log(d)*100/1.1,ci=floor(gq),cj=floor(L);
if(hash(ci,cj+9001+sd)>=p)return 0;
const dx=gq-ci-.3-.4*hash(ci+71+sd,cj),dy=L-cj-.3-.4*hash(ci,cj+5313+sd);
return sf(.32,.1,hypot(dx,dy))*(.3+.7*hash(ci+3+sd,cj+3)**2);};
// Gen 59: the stomp presses a crisp dish
const DC0=[3,429],DR=33;// the foot's ground circle; the dish
for(let y=HZ;y<H;y++)for(let x=0;x<W;x++){
const X=x+.5,Y=y+.5,d=Y-HZ,j=(y*W+x)*4,[gx,gz]=S2G(X,Y),r=hypot(gx-DC0[0],gz-DC0[1])/DR,m=sf(1,.985,r);
const tw=1-m*(.6+.3*exp(-(((gx-3)/18)**2+((gz-416)/9)**2))),lip=sf(.995,1.01,r)*sf(1.05,1.02,r)*sf(-.2,.6,(DC0[1]-gz)/DR);// its lit front lip
const eo=hypot((X-OLD.x)/132,(Y-OLD.y)/27),g=grain(X,Y,(.2+.4*sf(10,420,d))*tw)*sf(.5,1,eo)*tw;// dark frost round the oldest (Gen 49)
const haze=exp(-d/24)*(.4+.6*sf(.3,1,eo)),film=.07*n2(X/2.5,Y/1.7)*sf(0,200,d)*tw,br=.45+.55*sf(0,280,d);
for(let q=0;q<3;q++)px[j+q]=[8,10,14][q]*(.6+.4*sf(0,300,d))*(1-.5*m)+FC[q]*(g*br+film+.9*lip)+[30,36,46][q]*.7*haze;
}

PD_(img,0,0);
const BWL={x:OLD.x,y:760,rx:175,ry:46,D:185};// Gen 49-50's bowl
const HOT={x:824,y:1009};// where the coal lay (Gen 39)
// Gen 28: a six-fold frost plate
const plate=(P,x,y,sz,a)=>{
for(let k=0;k<6;k++){
const b=a+k*TAU/6,c=cos(b),d=sin(b)*.9;
P.moveTo(x,y);P.lineTo(x+c*sz,y+d*sz);
if(sz>2.2)for(const f of[.4,.68])for(const o of[-1,1]){
const X=x+c*sz*f,Y=y+d*sz*f,e=b+o*TAU/6,l=sz*(.5-.4*f);
P.moveTo(X,Y);P.lineTo(X+cos(e)*l,Y+sin(e)*l*.9);
}
}
};

// == Gen 26 the calf's bed
let BEDEND,CALF;
// her curled outline
const CURL=(()=>{const th=26*deg,Ux=cos(th),Uy=sin(th),HS=.82,PX=814,PY=956,hp=([u,v])=>[PX+HS*(u*Ux-v*Uy),PY+HS*(u*Uy+v*Ux)];
return[[[630,1000],[602,1024],[578,1036],[580,1044],[640,1045],[672,1030]],
[[612,984],[626,954],[668,940],[722,942],[768,950],[792,972],[796,1004],[780,1030],[730,1038],[660,1038],[618,1030],[604,1008]],
[[748,1022],[790,1024],[824,1033],[828,1043],[790,1046],[744,1044]],
[[746,950],[786,940],[818,946],[838,964],[834,990],[808,997],[782,998],[764,984]],
[[-6,-14],[10,-20],[30,-19],[50,-14],[64,-9],[72,-4],[76,3],[74,9],[66,13],[48,22],[26,28],[6,26],[-8,16],[-10,2]].map(hp)];})();
const curve=(Q,p)=>{const n=Q.length;// a closed smooth outline
p.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2);
for(let k=0;k<n;k++){const a=Q[k],b=Q[(k+1)%n];p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);}
p.closePath();};
const BEND=[246.01859592983658,703.5580782247057];// Gen 60: kept as a number
const CYN=BEND[1]+2,ZS=.92*(CYN-HZ)/(790.5-HZ);
{
const TX=BEND[0]-44-880*ZS,TY=CYN-ZS*1044,FL=.24;// her side-on outline, laid down
const Z=([x,y])=>[ZS*x+TX,CYN+(ZS*y+TY-CYN)*FL];
const BED=new Path2D();for(const S of CURL)curve(S.map(Z),BED);
BEDEND=Z([846,1040]);
const x0=floor(Z([560,0])[0])-4,x1=ceil(Z([890,0])[0])+4,y0=floor(Z([0,920])[1])-4,y1=ceil(CYN)+4;
const bw=x1-x0+1,bh=y1-y0+1,sd=GD(x0,y0,bw,bh),dd=sd.data;
const inB=(X,Y)=>$.isPointInPath(BED,X,Y);
for(let yy=0;yy<bh;yy++)for(let xx=0;xx<bw;xx++){
const X=x0+xx,Y=y0+yy,j=(yy*bw+xx)*4;let m=0,sh=0;
for(let a=0;a<3;a++)for(let b=0;b<3;b++){const sx=X+(a+.5)/3,sy=Y+(b+.5)/3;
if(inB(sx,sy)){m++;if(!inB(sx,sy-1.4))sh++;}}// the far lip shades the wall
m/=9;sh/=9;
if(m>0){// pressed: smoother, darker frost
const t=c01((Y-y0)/(bh-4)),n=.9+.2*hash(X>>1,Y+777);
for(let q=0;q<3;q++){const tone=[15,18,24][q]*(.8+.45*t)*n*(1-.45*sh/max(m,.01));dd[j+q]=dd[j+q]*(1-.9*m)+tone*.78*m;}
}
if(m<1){// the rim's crystals
let near=0;for(let k=0;k<8;k++){const a=k*TAU/8;if(inB(X+.5+cos(a)*1.8,Y+.5+sin(a)*1.1))near=1;}
if(near&&hash(X+301,Y+57)>.5){const b=(.25+.35*hash(X+13,Y+99))*(1-m);
for(let q=0;q<3;q++)dd[j+q]+=([150,166,192][q]-dd[j+q])*b;}
}
}
PD_(sd,x0,y0);
}


// == Gen 49 kiln, 50 mend: a crazed bowl, an amber pool
const POOL={x:BWL.x-4,y:BWL.y+15,rx:100,ry:16};// Gen 54: sunk lower
const craze=(X,Y,A,B)=>{// voronoi net edges: [line, depth]
const u=X/A,v=Y/B,iu=floor(u),iv=floor(v);let f1=9,f2=9,c1=0;
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const cu=iu+a,cv=iv+b,du=u-cu-hash(cu,cv+404),dv=v-cv-hash(cu+808,cv),e=hypot(du,dv);
if(e<f1){f2=f1;f1=e;c1=hash(cu+17,cv+29);}else if(e<f2)f2=e;}
return[sf(.12,.03,f2-f1),c1];};
const bowlAt=(X,Y)=>{// the bowl's colour at a point, or null
const B=BWL,dx=(X-B.x)/B.rx,dy=(Y-B.y)/B.ry,e=hypot(dx,dy),ang=atan2(dy,dx),gr=grain(X,Y,.5,707);
const eL=1+.03*(n2(ang*3+4,3)-.5);// a hand-thrown lip
let C,cr;
if(e<=eL){
const far=sf(.35,-.85,dy/(e||1)),[cl,cd]=craze(X,Y,8,3.6),pe=hypot((X-POOL.x)/POOL.rx,(Y-POOL.y)/POOL.ry);
if(e<.86*eL&&pe<1){// the pool: thick dark amber glass
const g=pow(1-pe*pe,.7),hl=sf(.3,.9,(POOL.y-Y)/POOL.ry)*sf(1,.8,pe);
C=[22+28*g,8+12*g,1+2*g].map((v,q)=>v+([96,46,10][q]-v)*.25*hl);// Gen 51: dimmed under the drop
if(Y>POOL.y)C=C.map(v=>v*(1-.45*sf(.6,1,pe)));
const a=c01((1-pe)*7+.1);C=C.map((v,q)=>v*a+[10,24,18][q]*(1-a));cr=.15;
}else if(e<.86*eL){// the inner wall
const wm=exp(-hypot((X-POOL.x)/(POOL.rx+24),(Y-POOL.y)/16));
const tl=sf(.05,0,abs(hypot((X-POOL.x)/120,(Y-B.y-7)/21)-1));// Gen 54: a tide line
C=[12,30,23].map((v,q)=>v*(.7+.5*sf(.86,.3,e))+[110,52,12][q]*.35*wm+[120,70,24][q]*.2*tl);cr=.8;
}else{// the rolled lip
const p=c01(1-((e/eL-.93)/.07)**2),st=.55+.45*hash(floor((X-B.x+400)/9),11);
const gl=[26,72,48].map(v=>v*(.75+.45*p)),mt=[40,52,50].map((v,q)=>v+FC[q]*.28*gr);
C=gl.map((v,q)=>mt[q]+(v-mt[q])*far);
const rf=far*p*p*p*st*sf(1.1,.2,abs(dx));C=C.map((v,q)=>v+[255,150,58][q]*.06*rf);cr=1;
}
const k=cl*cr*(.55+.45*cd);return lit(C.map(v=>v*(1-.7*k)),X,Y,cl);
}
const t=(Y-B.y)/B.D,ax=abs(dx);if(t<0)return null;
const se=ax**2.6+t**2.6,foot=ax<.3&&t<1.07;
if(se>1&&!foot)return null;
const gz=.56+.1*(n2(dx*6+11,2)-.5)+.03*sin(dx*13);// the glaze line
if(t<gz&&se<=1){// the outer wall
const[cl,cd]=craze(X,Y,9,6.5),sh=exp(-(((dx+.48)/.09)**2))*(1-.7*t),ed=sf(.8,1,se)*(1-.5*t);
const thick=sf(gz-.08,gz-.01,t);// pooled fat
C=[14,36,27].map((v,q)=>v*(.6+.5*ax*ax)*(1-.35*thick)+[70,104,100][q]*.25*sh+[120,70,30][q]*.22*ed);
const k=cl*(.55+.45*cd);return lit(C.map(v=>v*(1-.6*k)),X,Y,cl);
}
// the unglazed clay below
return[34,28,24].map((v,q)=>v*(.55+.35*ax+.2*gr)*(1-.4*sf(.8,1.07,t))+FC[q]*.18*gr);
};
// == Gen 51 - the root walks the crazing
const crz=(X,Y)=>craze(X,Y,...(hypot((X-BWL.x)/BWL.rx,(Y-BWL.y)/BWL.ry)<=1?[8,3.6]:[9,6.5]))[0];
const dense=Q=>{const G=[];for(let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k],n=ceil(hypot(b[0]-a[0],b[1]-a[1]));
for(let i=0;i<n;i++)G.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);}G.push(Q[Q.length-1]);return G;};
const RGd=dense([[583.5,718.5],[596,727],[622,740],[662,750],[700,757],[719,770],[714,796],[692,822],[652,840],[602,850],[548,854],[510,855],[500,866],[512,890],[534,918],[546,944],[549,958]]);
const ROOT=[];{let p=RGd[0].slice();
for(let i=0;i<RGd.length;i++){const g=RGd[min(i+1,RGd.length-1)],t=RGd[min(i+5,RGd.length-1)],dl=hypot(t[0]-p[0],t[1]-p[1])||1,ux=(t[0]-p[0])/dl,uy=(t[1]-p[1])/dl;
let best=g,bs=-1e9;
for(const o of[-1.2,-.6,0,.6,1.2]){const c=[p[0]+ux-uy*o,p[1]+uy+ux*o],dv=hypot(c[0]-g[0],c[1]-g[1]),sc=(c[1]<860?crz(...c):0)-.05*dv*dv;if(sc>bs){bs=sc;best=c;}}
p=best;ROOT.push(p);}}
const RL=ROOT.length,RI=k=>.05+.5*exp(-9*k/RL);// Gen 52: its light draws back to the crack, dim
// the dead crack: dark, unlit
const DC=[[437,797],[443,806],[441,814],[449,822],[454,833],[452,840],[461,846],[470,852],[478,855],[485,861]];
const RX0=floor(BWL.x-BWL.rx*1.05),RY0=floor(BWL.y-BWL.ry*1.1),RW=ceil(BWL.rx*2.1)+2,RH=ceil(BWL.ry*1.1+BWL.D*1.08)+2,RF=FA(RW*RH);
const stamp=(X,Y,r,f)=>{for(let y=max(0,floor(Y-r-RY0));y<=min(RH-1,ceil(Y+r-RY0));y++)for(let x=max(0,floor(X-r-RX0));x<=min(RW-1,ceil(X+r-RX0));x++){
const i=y*RW+x;RF[i]=f(RF[i],hypot(x+RX0+.5-X,y+RY0+.5-Y));}};
ROOT.forEach(([X,Y],k)=>{const I=RI(k);stamp(X,Y,9,(v,d)=>max(v,I*sf(9,3,d)));});
for(const[X,Y]of dense(DC))stamp(X,Y,12,(v,d)=>v*sf(4,12,d));// the glow never reaches it
const lit=(C,X,Y,cl)=>{const x=floor(X)-RX0,y=floor(Y)-RY0,g=x<0||y<0||x>=RW||y>=RH?0:RF[y*RW+x];if(!g)return C;
const a=g*(.1+.9*cl);return C.map((v,q)=>v*(1-.3*a)+[190,232,66][q]*a);};// only craze lines on its path catch
{
FS('rgba(2,3,5,.75)');EL(BWL.x,BWL.y+BWL.D+10,BWL.rx*.62,12,0);// its shadow on the frost
const x0=floor(BWL.x-BWL.rx*1.05),x1=ceil(BWL.x+BWL.rx*1.05),y0=floor(BWL.y-BWL.ry*1.1),y1=ceil(BWL.y+BWL.D*1.08),bw=x1-x0+1,bh=y1-y0+1;
const sd=GD(x0,y0,bw,bh),dd=sd.data;
for(let yy=0;yy<bh;yy++)for(let xx=0;xx<bw;xx++){
const A=[0,0,0];let cv=0;
for(let s=0;s<9;s++){const r=bowlAt(x0+xx+(s%3+.5)/3,y0+yy+(floor(s/3)+.5)/3);if(!r)continue;
for(let q=0;q<3;q++)A[q]+=r[q];cv++;}
if(!cv)continue;const j=(yy*bw+xx)*4;
for(let q=0;q<3;q++)dd[j+q]=dd[j+q]*(1-cv/9)+A[q]/9;
}
PD_(sd,x0,y0);
}
const crest=x=>BWL.y-.93*BWL.ry*sqrt(max(0,1-((x-BWL.x)/(.93*BWL.rx))**2));// the far lip's crest
const SEED=[BWL.x+.5*BWL.rx,crest(BWL.x+.5*BWL.rx)];// the widest crack
$.save();$.lineCap='round';$.lineJoin='round';
{// the widest crack
const P=[];for(let u=-52;u<=56;u+=6)P.push([SEED[0]+u,crest(SEED[0]+u)+1.6*(hash(u+60,5)-.5)]);
const Q=[[4,0],[9,7],[13,12],[16,19],[22,25],[25,33]].map(([u,v])=>[SEED[0]+u,SEED[1]+v]);
for(const[L,c,w,o]of[[P,'rgba(150,205,170,.4)',.8,1.4],[Q,'rgba(150,205,170,.3)',.7,1.2],[P,'rgb(3,7,5)',2.2,0],[Q,'rgb(3,7,5)',1.6,0]]){
SW(c,w);BG();L.forEach(([x,y],k)=>k?LI(x,y+o):MV(x,y+o));ST();}
}
const DD=dense(DC),GAPW=24;// Gen 56: the tick widened
{// Gen 51: the dead crack
// Gen 54: its width varies
const Q=[[449,822],[439,831],[434,842]],wC=s=>max(.75+2.6*(1-sf(26,38,s)),s>71&&s<87?4.4*sin(PI*(s-71)/16):0);
for(const[L,c,w,o]of[[DC,'rgba(150,205,170,.3)',.8,1.5],[Q,'rgba(150,205,170,.16)',.6,1.2],[Q,'rgb(2,5,4)',.8,0]]){
SW(c,w);BG();L.forEach(([x,y],k)=>k?LI(x,y+o):MV(x,y+o));ST();}
$.strokeStyle='rgb(2,5,4)';for(let k=1;k<DD.length;k++){LW(wC(k));BM(...DD[k-1]);LI(...DD[k]);ST();}
}
{// Gen 51: the root's thread
for(let k=3;k<RL;k+=3){const I=RI(k);
SW(`rgb(${40+180*I|0},${36+204*I|0},${14+56*I|0})`,1.25-.35*k/RL);
BM(...ROOT[k-3]);LI(...ROOT[k]);ST();}
const E=ROOT[RL-1];SW('rgb(8,6,5)',.9);
for(const a of[-2.4,-1.9,-1.1,-.6]){BM(E[0],E[1]);LI(E[0]+cos(a)*5,E[1]+sin(a)*4);ST();}// the break
const T=[[E[0],E[1]],[E[0]+1,E[1]+8],[E[0]+3.5,E[1]+16],[E[0]+3,E[1]+23]];// the tip, entering it
$.strokeStyle='rgb(96,98,40)';
for(let k=1;k<T.length;k++){LW(1.1-.25*k);BM(...T[k-1]);LI(...T[k]);ST();}
for(const[a,b]of[[1,-5],[2,6]]){const p=T[a];LW(.4);BM(...p);LI(p[0]+b,p[1]+3);ST();}
}
const INK='rgb(3,3,4)',GG='rgb(74,94,70)';
{// Gen 51: linked black beads
// Gen 53: the shared link
// Gen 54: the upper hook takes the weight
const A0=[508,633],H=[566,676],A=[0,1].map(q=>A0[q]+(H[q]-A0[q])*3/11),E=[556,682],K=[551,650],at=t=>[0,1].map(q=>(1-t)*(1-t)*A[q]+2*t*(1-t)*K[q]+t*t*E[q]);
for(const[c,dy,al,dw]of[['rgb(150,166,196)',-.9,.4,.8],[INK,0,1,0]]){$.globalAlpha=al;FS($.strokeStyle=c);
LW(1.5+dw);BG();for(let i=0;i<=30;i++){const[x,y]=at(i/30);i?LI(x,y+dy):MV(x,y+dy);}ST();
LW(1.3+dw);BG();$.ellipse((A0[0]+A[0])/2,(A0[1]+A[1])/2+dy,10.5,3.2,atan2(43,58),0,TAU);ST();// the shared link
for(let i=0;i<8;i++){const t=(i+.5)/8,[x,y]=at(t),[x2,y2]=at(t+.01),r=2.3+1.1*t+dw/2;
EL(x,y+dy,r*1.25,r*.8,atan2(y2-y,x2-x));}
// the slack first hook
EL(E[0],E[1]+dy,4.3+dw/2,3.9+dw/2,1.4);
LW(2.8+dw);BM(E[0],E[1]+dy);LI(E[0]+.6,E[1]+13+dy);QC(E[0]+1.4,E[1]+20+dy,E[0]+6,E[1]+19.5+dy);
QC(E[0]+9.6,E[1]+18.5+dy,E[0]+9.2,E[1]+12+dy);ST();}
$.globalAlpha=1;
}
{// Gen 51: three green-gold hooks, a guard ring
const C=[SEED[0],SEED[1]+1],RX=34,RY=18,pe=(th,o=0)=>[C[0]+cos(th)*(RX+o),C[1]+sin(th)*(RY+o*.6)];
FS($.strokeStyle=GG);
for(let k=0;k<3;k++){const h=(302+98*k)*deg,sw=82*deg,[hx,hy]=pe(h,1);
EL(hx,hy,5.4,4.8,h+PI/2);
let p=pe(h);const n=30;
for(let i=1;i<=n;i++){const t=i/n,q=t<.88?pe(h+sw*t/.88):pe(h+sw+.18*(t-.88)/.12,3*(t-.88)/.12);// the tip flicks outward
LW(4.4*(1-.7*t));BM(...p);LI(...q);ST();p=q;}}
}
{// the calf on the far rim
const s=.48,M=([x,y])=>[392+(x-578)*s,724+(y-1046)*s*.92],H0=[503,685],aim=40*deg;// Gen 60: settled back
const Rh=([u,v])=>[H0[0]+u*cos(aim)-v*sin(aim),H0[1]+u*sin(aim)+v*cos(aim)],lift=(x,y)=>y<990?7*exp(-(((x-715)/60)**2)):0;
const pth=(P,sm)=>{const p=new Path2D();if(sm)curve(P,p);else{p.moveTo(...P[0]);P.slice(1).forEach(q=>p.lineTo(...q));p.closePath();}return p;};
const S=[pth(CURL[0].map(M),1),pth(CURL[1].map(([x,y])=>M([x,y-lift(x,y)])),1),pth(CURL[2].map(M),1),
pth([M([738,950]),[487,679],Rh([-3,-6]),Rh([5,6]),M([800,1004])],1),// the neck
pth([[-5,-7],[8,-9],[18,-7],[26,-3],[29,1],[27,5],[14,7],[2,8],[-6,3]].map(Rh),1),// the head
pth([Rh([1,-6]),Rh([-11,-10]),Rh([-2,-2])])];// an ear, laid back soft
// Gen 55: pure black, filled again after the light
FS(INK);S.forEach(p=>$.fill(p));
CALF={S,E:Rh([9,-2.4])};// the eye, open: one glint only
}
{// Gen 53-54 the repair: three staples, two empty holes
const ca=atan2(DD[40][1]-DD[0][1],DD[40][0]-DD[0][0]),nx=-sin(ca),ny=cos(ca);// all square to the crack's run
const hole=(x,y,k)=>{FS('rgba(170,194,174,.5)');EL(x+.4,y-.3,3.8+.6*hash(k,53),3,hash(k,54)*3);// the chipped glaze
FS('rgb(3,4,4)');EL(x,y,2.2,1.8,0);};
const HS=[4,16,28,78].map(s=>{const p=DD[s];return[-1,1].map(g=>[p[0]+g*nx*13,p[1]+g*ny*13]);});
HS.flat().forEach(([x,y],k)=>hole(x,y,k));
$.lineJoin='miter';$.lineCap='butt';
for(const[R,L]of HS.slice(0,3)){for(const[c,w,o,u]of[['rgba(0,0,0,.6)',5.2,[1.4,2.6],1],['rgb(22,21,20)',4.4,[0,0],1]]){// Gen 56: no sun on their tops now
SW(c,w);
BM(L[0]+o[0],L[1]+o[1]-3.4*(1-u));LI(L[0]+o[0]-.5,L[1]+o[1]-3.4);LI(R[0]+o[0]-.5,R[1]+o[1]-3.4);LI(R[0]+o[0],R[1]+o[1]-3.4*(1-u));ST();}
}
$.lineCap='round';$.lineJoin='round';
// Gen 54 - the root, one hairspring turn
const crm=P=>{const O=[];for(let k=0;k<P.length-1;k++){const a=P[max(0,k-1)],b=P[k],c=P[k+1],d=P[min(P.length-1,k+2)];
for(let i=0;i<6;i++){const t=i/6,t2=t*t,t3=t2*t;O.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)));}}
O.push(P[P.length-1]);return O;};
const CO=DD[50],SPR=[];for(let k=0;k<=29;k++){const a=(-80-15*k)*deg,r=14-5*k/29;SPR.push([CO[0]+r*cos(a),CO[1]+r*sin(a)]);}// the coil
const RIM=[];for(let th=-1;th<.36;th+=.12){const e=.95+.06*sf(-.4,.35,th);RIM.push([BWL.x+e*BWL.rx*cos(th),BWL.y+e*BWL.ry*sin(th)]);}
const[Hu,Hd]=HS[3],SL=DD[86],D1=[SL[0],SL[1]+13],T=[D1[0]+4.5,D1[1]-13];// the tip
const RT1=crm([...RIM,[702,796],[672,811],[622,820],[562,823],[510,822],[480,821],[466,822],...SPR]);
const RT2=crm([SPR[29],[443.5,846],[449,855],Hd,[472,847],Hu,[489.5,852],T]);// it crosses its own first turn
const lay=(P,w0,w1)=>{for(const[c,dw,dy]of[['rgba(0,0,0,.45)',.7,1],['rgb(166,158,130)',0,0]]){$.strokeStyle=c;
for(let k=1;k<P.length;k++){LW(w0+(w1-w0)*k/P.length+dw);BM(P[k-1][0],P[k-1][1]+dy);LI(P[k][0],P[k][1]+dy);ST();}}};
lay(RT1,2.4,1.5);LW(.5);for(let k=14;k<RT1.length-60;k+=23){const[x,y]=RT1[k],a=1.2+hash(k,5)*.8;BM(x,y);LI(x+cos(a)*3,y+sin(a)*3);ST();}// root hairs
lay(RT2,1.1,.35);
SW('rgb(222,220,184)',.45);BG();RT2.slice(-9).forEach((p,k)=>k?LI(...p):MV(...p));ST();// the young tip, palest
// the sliver's wet lip; five drops in an even beat
SW('rgba(230,140,50,.5)',.7);BG();for(let s=75;s<=86;s++){const p=DD[s],w=1.9*sin(PI*(s-71)/16);s>75?LI(p[0]+nx*w,p[1]+ny*w):MV(p[0]+nx*w,p[1]+ny*w);}ST();
for(let k=1;k<=5;k++){const x=SL[0],y=SL[1]+13*k+GAPW;
FS('rgba(0,0,0,.35)');EL(x+.7,y+1.2,3,3.3,0);
const g=RGr(x+.8,y-1,0,x,y,3.4);g.addColorStop(0,'rgba(190,120,50,.3)');g.addColorStop(.55,'rgba(110,62,22,.5)');g.addColorStop(1,'rgba(36,18,6,.9)');
FS(g);EL(x,y,3,3.3,0);
SW('rgba(255,184,96,.8)',.7);BG();$.ellipse(x,y,2.3,2.6,0,.4,2.7);ST();// light through its lower rim
FS('rgb(255,236,200)');AR(x+1,y-1.4,.75);}// the disc's point in each
}
{// Gen 53 - the hook above grips the shared link
const P=[[476,621],[479,654],[496,656],[512,657],[516,642]];// Gen 54: bent deeper
for(const[c,dx,dy,dw]of[['rgba(150,166,196,.4)',-.5,-.9,.8],[INK,0,0,0]]){SW(c,2.6+dw);
BM(P[0][0]+dx,P[0][1]+dy);QC(P[1][0]+dx,P[1][1]+dy,P[2][0]+dx,P[2][1]+dy);
LW(2.2+dw);QC(P[3][0]+dx,P[3][1]+dy,P[4][0]+dx,P[4][1]+dy);ST();}
}
$.restore();

// == Gen 34 - the cold hook's rime
{
$.save();$.setTransform(SS,0,0,SS,SA[0]*(1-SS),SA[1]*(1-SS));
[DEAF.x,DEAF.y]=rot(DEAF.x,DEAF.y);// Gen 36: it leans
const TP=DEAF.P.map(p=>rot(...p)),ci=floor(TP.length*.45),[X,Y]=TP[ci],ts=atan2(TP[ci+1][1]-TP[ci-1][1],TP[ci+1][0]-TP[ci-1][0]);
$.globalAlpha=emDim(DEAF.x,DEAF.y,HOT.x,HOT.y);// Gen 41: its rime dims with the ring
const bare=(x,y)=>hypot(x-X,y-Y)<8;// Gen 37: where the clip hung, bare
const cr=(i,j)=>hash(i*7+3,j+977),NP=new Path2D(),R0=DEAF.R*.95;
SW('rgba(176,198,226,.3)',3);BG();TP.forEach(p=>bare(...p)?MV(...p):LI(...p));ST();// a thin coat
SW('rgba(210,226,250,.6)',.6);BG();$.arc(DEAF.x,DEAF.y,R0,0,TAU);ST();
for(let k=0;k<44;k++){const a=k*TAU/44+.1*cr(k,1),b=a+(cr(k,3)-.5)*.7,l=1.5+3.5*cr(k,2),x0=DEAF.x+cos(a)*R0,y0=DEAF.y+sin(a)*R0;
NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l);}
for(let k=2;k<TP.length-1;k+=3){const t=atan2(TP[k+1][1]-TP[k-1][1],TP[k+1][0]-TP[k-1][0]);
for(const s of[-1,1]){const b=t+s*(1.25+.5*(cr(k,s+5)-.5)),l=1.2+3*cr(k,s+8),x0=TP[k][0]-sin(t)*s*1.8,y0=TP[k][1]+cos(t)*s*1.8;
if(!bare(x0,y0)){NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l);}}}
for(let k=0;k<4;k++){const a=-2.2+1.1*k;plate(NP,DEAF.x+cos(a)*(R0+1),DEAF.y+sin(a)*(R0+1),2.2+.6*cr(k,11),cr(k,12)*TAU);}
SW('rgba(224,238,255,.55)',.65);$.stroke(NP);
FS('rgba(3,3,4,.9)');EL(X,Y,5,7,ts);// the bare patch
SW('rgba(120,124,132,.5)',.6);BG();$.ellipse(X,Y,2.6,4.8,ts,.4,2.2);ST();// a faint dent in the stem
// Gen 41: the clip's dent
{const NP2=NEWC.P.map(p=>rot(...p)),ni=floor(NP2.length*.45),[CX,CY]=NP2[ni],nt=atan2(NP2[ni+1][1]-NP2[ni-1][1],NP2[ni+1][0]-NP2[ni-1][0]);
SW('rgba(120,124,132,.22)',.6);BG();$.ellipse(CX,CY,2.6,4.8,nt,.4,2.2);ST();}
$.restore();
}

// == Gen 23 - one cold star
{
const[qx,qy]=sky(AXX,46),sx=round(qx-.5),sy=round(qy),star=[68,77,92],sd=GD(sx-1,sy-1,3,3),d=sd.data;
for(let k=0;k<9;k++){const w=k===4?1:(k%2?.28:.08);
for(let q=0;q<3;q++)d[k*4+q]+=(star[q]-d[k*4+q])*w;}
PD_(sd,sx-1,sy-1);
}

// == Gen 55-57: two pools of light, a dark seam between
{
const E=sky(...rot(pxX+.5,pxY+.5)),[X0,Y0]=DD[86],Y1=Y0+13+GAPW,YM=(Y0+Y1)/2,CX=X0-9.5,B0=Y0-39,BD=[X0+2,YM-7];// the bead, lifted clear of the seam
const SM=YM+5.5,SP=[X0-1.6,Y1-6];// the seam's line; the stub's pool
const id=GD(0,0,W,H),P=id.data,CL=[.59,.73,.91],WM=[1,.62,.3];
for(let y=0;y<H;y++){const Y=y+.5,g=sf(HZ-6,HZ+30,Y),air=1-sf(520,630,Y),o=(.48+.08*g)*(1-.5*air),dy=Y-SM,up=sf(-2,-4,dy),dn=sf(2,4,dy),sv=sf(4,1.8,abs(dy));
for(let x=0;x<W;x++){const X=x+.5,j=(y*W+x)*4,d=hypot(X-E[0],Y-E[1]);
const b=up*exp(-((X-BD[0])**2+(Y-BD[1])**2)/170),s=dn*exp(-((X-SP[0])**2+(Y-SP[1])**2)/120),sm=1-.8*sv*sf(36,22,abs(X-X0));// pools; the seam, darker than night
const k=o*sm*(1+2*b+2.4*s),hz=4*exp(-d*d/60);// the eye, dimmed
for(let q=0;q<3;q++)P[j+q]=min(255,P[j+q]*k+CL[q]*(hz+7*b)+WM[q]*9*s);}}
PD_(id,0,0);
// == Gen 62 - a stitched drag into a shiko stamp
const LG=[60,430],SG=[-86,410],[SX,SY]=G2S(...SG),gk=SY-HZ,gs=gk/74,kz=gk*gs/FZ*2.4;// Gen 63: larger
{const im=GD(0,860,560,110),P=im.data;// pleats, sharp at the heel, flattening outward
for(let y=860;y<970;y++)for(let x=0;x<560;x++){const X=x+.5,Y=y+.5,[gx,gz]=S2G(X,Y),a=gx-SG[0],b=gz-SG[1],r=hypot(a,b),j=((y-860)*560+x)*4;if(bowlAt(X,Y))continue;
const q=1-2*abs((atan2(b,a)*10.2+.8*n2(r/9,3)+40)%1-.5),s=((1.9*q**(2+12*exp(-r/22))-.45)*exp(-r/80)+.3*sin(r*.55)*sf(10,30,r)*exp(-r/60))*sf(-30,-58,gx)*sf(7,12,r);
for(let q=0;q<3;q++)P[j+q]=P[j+q]*(1+.8*s)+FC[q]*(.2*s+.4*max(0,s)**2);}
PD_(im,0,860);}
// == Gen 63 - a power-law avalanche of cracks
const CK=F32(),cr=mk(0x5eed63),par=()=>min(1500,8*(1-cr())**-.87);let NC=0;
const ink=(P,w)=>{for(let k=1;k<P.length;k++){const[a,b]=P[k-1],[c,d]=P[k],n=ceil(hypot(c-a,d-b)*2);
for(let i=0;i<n;i++){const x=a+(c-a)*i/n,y=b+(d-b)*i/n,v=w(k/P.length,x,y)/2+.5;
for(let Y=max(0,floor(y-v));Y<=min(H-1,y+v);Y++)for(let X=max(0,floor(x-v));X<=min(W-1,x+v);X++){const e=v-hypot(X+.5-x,Y+.5-y),i=Y*W+X;if(e>0)CK[i]=max(CK[i],min(1,e));}}}};
const grow=(gx,gz,h,L,dp)=>{const P=[G2S(gx,gz)],h0=h;NC++;
for(let s=0;s<L;s+=2){h+=(cr()-.5)*.5+(h0-h)*.1;const st=2/hypot(cos(h)*1300/gz,sin(h)*13e4/gz/gz);gx+=cos(h)*st;gz+=sin(h)*st;const p=G2S(gx,gz);
if(gz<50||p[0]<-3||p[0]>W+3||p[1]<HZ+1||p[1]>H||p[1]>970&&p[0]>248&&p[0]<848)break;P.push(p);
if(dp<5&&NC<2e3&&cr()<.05)grow(gx,gz,h+(cr()<.5?-1:1)*(.35+.7*cr()),min(.85*(L-s),3*par()),dp+1);}
const f=(L/1500)**.6;ink(P,(t,x,y)=>(1.1+2.6*f)*(1-.7*t)*min(1.2,(y-HZ)/317+.15));};
for(let k=0;k<72;k++){const a=(k+cr())*TAU/72;grow(...S2G(SX+3*gs+cos(a)*42,SY-3+sin(a)*15),-a,120+6*par(),0);}
// a hairline up to the spiral's ring: one unlit gap
let G,gb=1e9;for(const o of ring){if(!seat(o)||GONE.has(o))continue;const q=o.P||atS(o.h,o.s),p=sky(...rot(q.x,q.y)),e=hypot(p[0]-290,p[1]-480);if(e<gb){gb=e;G=p;}}
{const E=[];for(let t=0;t<TAU;t+=.004){const q=egg(t);E.push(sky(...rot(q.x,q.y)));}
let k=0;E.forEach((p,i)=>{if(hypot(p[0]-G[0],p[1]-G[1])<hypot(E[k][0]-G[0],E[k][1]-G[1]))k=i;});
const C=sky(...rot(C0.x,C0.y)),A=E[k+1],B=E[k-1],tl=hypot(A[0]-B[0],A[1]-B[1]),tx=(A[0]-B[0])/tl,ty=(A[1]-B[1])/tl,sg=Math.sign((G[0]-C[0])*ty-(G[1]-C[1])*tx);
for(let y=floor(G[1]-80);y<G[1]+80;y++)for(let x=floor(G[0]-80);x<G[0]+80;x++){const dx=x+.5-G[0],dy=y+.5-G[1],u=dx*tx+dy*ty,v=sg*(dx*ty-dy*tx),i=y*W+x;
CK[i]=max(CK[i],sf(12,5,abs(u))*sf(-22,-8,v)*sf(30,14,v));}
const P=[];for(let t=0;t<=1;t+=.005)P.push([SX+2+(G[0]-SX-2)*t+9*sin(PI*t)*(n2(t*14,63)-.5)+(cr()-.5),SY-16+(G[1]-SY+16)*t]);ink(P,()=>.85);}
{const im=GD(0,0,W,H),P=im.data;for(let i=0;i<N2;i++){const m=CK[i],x=i%W,y=(i-x)/W;if(!m||y>700&&y<960&&x>368&&x<730&&bowlAt(x+.5,y+.5))continue;
for(let q=0;q<3;q++)P[i*4+q]*=1-m;}PD_(im,0,0);}
// the sole, deepest; a raised lip
const SO=[[-4.5,0,2.8,2.4],[-1.5,.3,3,2],[1.6,-.2,3.6,3],[6.6,-3.4,.9,.8],[7.3,-1.7,1,.8],[7.4,0,1,.8],[7,1.6,.9,.8],[6.3,3,.8,.7]];
for(const[c,e,o]of[['rgb(138,150,174)',3.4,-1.6],['rgb(66,76,100)',2.8,.3],['rgb(12,15,22)',1.7,.9],['#000',0,0]]){FS(c);SO.forEach(([u,w,a,b])=>EL(SX+u*gs,SY-3-w*kz+o,a*gs+e,b*kz+e*.7));}
// == Gen 60 - the wall lit from within; the lantern's pool
{const im=GD(0,0,W,H),P=im.data,ST=[[0,[60,44,16]],[.3,[150,80,22]],[.6,[228,120,30]],[.86,[255,178,78]],[1,[255,238,200]]],lum=c=>.3*c[0]+.59*c[1]+.11*c[2];
const ramp=u=>{let k=1;while(k<4&&ST[k][0]<u)k++;const[a,A]=ST[k-1],[b,B]=ST[k],f=c01((u-a)/(b-a));return A.map((v,q)=>v+(B[q]-v)*f);};
for(let y=ceil(SM+2);y<960;y++)for(let x=368;x<730;x++){let cv=0,b=null;
for(let s=0;s<4;s++){const r=bowlAt(x+.25+.5*(s&1),y+.25+.5*(s>>1));if(r){cv++;b=b||r;}}if(!cv)continue;
const X=x+.5,Y=y+.5,j=(y*W+x)*4,c=[P[j],P[j+1],P[j+2]],ax=abs(X-BWL.x)/BWL.rx,u=c01((Y-SM-2.5)/(955-SM)),g=ramp(u),A=sf(.02,.8,u)**1.5*cv/4;// Gen 61: no hard band, it fades up into the green
const h=(.6+.4*(1-ax**3))*(.86+.28*n2(X/15,Y/6)),dk=sf(.25,.9,lum(c)/(lum(b)*.56+.5));// marks stay dark
for(let q=0;q<3;q++){const o=g[q]*h*dk+.8*max(0,c[q]-b[q]*.65)+.15*c[q];P[j+q]=c[q]+(o-c[q])*A;}}
for(let y=880;y<H;y++)for(let x=380;x<W;x++){const X=x+.5,Y=y+.5,[gx,gz]=S2G(X,Y),e=hypot(gx-44,gz-427)/72;// Gen 61: widened to the seedling
const pl=(1-sf(.1,1,e))**1.8,j=(y*W+x)*4;for(let q=0;q<3;q++)P[j+q]=min(255,P[j+q]*(1+2.6*pl*[1,.86,.66][q])+pl*[44,36,24][q]);}
PD_(im,0,0);}
// Gen 58 - veins: least-cost walks along the crazing
const veins=(src,tg,ok,env,band,w0)=>{const N=RW*RH,wd=FA(N),cs=FA(N).fill(-1),D=new Float64Array(N).fill(1e9),Ln=FA(N),pv=new Int32Array(N).fill(-1),out=FA(N);
for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const X=x+RX0+.5,Y=y+RY0+.5;if(ok(X,Y)&&bowlAt(X,Y))cs[y*RW+x]=.12+3*(1-crz(X,Y));}
const hp=[],push=(d,i)=>{hp.push([d,i]);let k=hp.length-1;while(k){const q=(k-1)>>1;if(hp[q][0]<=d)break;[hp[q],hp[k]]=[hp[k],hp[q]];k=q;}};
const s0=(floor(src[1])-RY0)*RW+floor(src[0])-RX0;D[s0]=0;push(0,s0);
while(hp.length){const[d,i]=hp[0],l=hp.pop();if(hp.length){hp[0]=l;for(let k=0;;){let m=k;const a=2*k+1,b=a+1;
if(a<hp.length&&hp[a][0]<hp[m][0])m=a;if(b<hp.length&&hp[b][0]<hp[m][0])m=b;if(m===k)break;[hp[m],hp[k]]=[hp[k],hp[m]];k=m;}}
if(d>D[i])continue;const x=i%RW,y=(i-x)/RW;
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const u=x+a,v=y+b,j=v*RW+u;if((!a&&!b)||u<0||v<0||u>=RW||v>=RH||cs[j]<0)continue;
const st=a&&b?1.414:1,nd=d+st*cs[j];if(nd<D[j]){D[j]=nd;Ln[j]=Ln[i]+st;pv[j]=i;push(nd,j);}}}
for(const[X,Y]of tg){let t=-1;
for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const j=(floor(Y)-RY0+b)*RW+floor(X)-RX0+a;if(j>=0&&j<N&&D[j]<1e9&&(t<0||D[j]<D[t]))t=j;}
if(t<0)continue;const LT=Ln[t];for(let i=t;i>=0;i=pv[i]){const f=Ln[i]/LT;out[i]=max(out[i],env(f)*band(Ln[i]));wd[i]=max(wd[i],.5+w0*(1-f)**1.5);}}
// Gen 59: thick at source, hairline at end
const im=GD(RX0,RY0,RW,RH),Q=im.data;
return col=>{for(let y=2;y<RH-2;y++)for(let x=2;x<RW-2;x++){if(!ok(x+RX0+.5,y+RY0+.5))continue;let m=0;
for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const n=(y+b)*RW+x+a;if(out[n])m=max(m,out[n]*c01(wd[n]/2+.8-hypot(a,b)));}
if(m>0){const j=(y*RW+x)*4;for(let q=0;q<3;q++)Q[j+q]=col[q]<0?Q[j+q]*max(.06,1+col[q]*m):max(Q[j+q],col[q]*m);}}PD_(im,RX0,RY0);};};
// Gen 59: pulses, each gap ~2/3 the last
const pulses=(g0,off,sd)=>{const B=[];let p=0,g=g0;for(let k=0;g>2.5&&k<14;k++){B.push([p,.8**k,.4*g]);p+=g+(k?0:off);g*=2/3*(1+.4*(hash(k,sd)-.5));}return B;};
const band=(B,lo)=>s=>{let v=0;for(const[p,a,l]of B)if(s>p-1.5)v=max(v,a*sf(p-1.5,p,s)*exp(-(s-p)/l));return lo+(1-lo)*v;};
// amber: gaps doubled, off every white band
const PW=pulses(66,0,590),PA=pulses(132,33,591).map(b=>{while(PW.some(w=>abs(w[0]-b[0])<6))b[0]+=9;return b;});
// above: white, bead to lip
const TV=[];for(let k=0;k<18;k++){const th=-PI/2+(k+.5)*TAU/18+.12*(hash(k,580)-.5);TV.push([BWL.x+.955*BWL.rx*cos(th),BWL.y+.955*BWL.ry*sin(th)]);}
veins(BD,TV,(X,Y)=>Y<SM-3&&hypot((X-POOL.x)/POOL.rx,(Y-POOL.y)/POOL.ry)>1.05,f=>.86-.36*f,band(PW,.18),2.6)([236,244,255]);
// below: amber, stub to foot
const TA=[[501,955],[524,956],[548,956],[572,956],[596,955]];for(const t of[.74,.88])for(const g of[-1,1])TA.push([BWL.x+g*.95*BWL.rx*(1-t**2.6)**(1/2.6),BWL.y+BWL.D*t]);
veins(SP,TA,(X,Y)=>Y>SM+3,f=>.64-.2*f,band(PA,.45),2.4)([-1.3,-1.35,-1.45]);// Gen 60: shadows in lit glass
{// the foot ring, amber
$.save();BG();$.rect(495.5,SM+3,105,957.9-SM-3);$.clip();
for(const[c,w]of[['rgba(220,128,44,.5)',3],['rgb(252,178,90)',1]]){SW(c,w);BG();$.ellipse(BWL.x,953.6,52,4,0,0,PI);ST();}
$.restore();}
{// the lip, sharp points
const LP=[];for(let k=0;k<=720;k++){const th=atan2((BD[1]-BWL.y)/BWL.ry,(BD[0]-BWL.x)/BWL.rx)+k*TAU/720,eL=.99*(1+.03*(n2(th*3+4,3)-.5));LP.push([BWL.x+eL*BWL.rx*cos(th),BWL.y+eL*BWL.ry*sin(th)]);}
SW('rgb(124,130,140)',1.1);BG();LP.forEach((p,k)=>k?LI(...p):MV(...p));ST();
const KR=21;let s=0,nx=0,u=0;for(let k=1;k<LP.length;k++){s+=hypot(LP[k][0]-LP[k-1][0],LP[k][1]-LP[k-1][1]);if(s<nx)continue;
const[x,y]=LP[k].map(round);FS('rgb(150,160,178)');FR(x-3,y,6,1);FR(x,y-2,1,4);
FS('rgb(212,222,238)');FR(x-1,y,2,1);FR(x,y-1,1,2);nx+=KR*[1,2.2,1.4][u++%3];}}
// the calf's backlit edge, at the rim only
$.save();BG();$.rect(380,703,150,40);$.clip();SW('rgba(226,236,252,.75)',1.7);CALF.S.forEach(p=>$.stroke(p));$.restore();
$.save();$.translate(1,.8);SW('rgba(255,184,110,.85)',1.3);CALF.S.forEach(p=>$.stroke(p));$.restore();// Gen 60: lamplit edge
// the calf, black, one eye-glint
FS(INK);CALF.S.forEach(p=>$.fill(p));const[ex,ey]=CALF.E;
FS('#0a0808');EL(ex,ey,1.6,1.25,40*deg);FS('#e2ecfc');AR(ex-.45,ey-.45,.62);
// the survey, as frost ticks
const L=(c,w,...Q)=>{SW(c,w);BG();for(let k=0;k<Q.length;k+=4){MV(Q[k],Q[k+1]);LI(Q[k+2],Q[k+3]);}ST();};
$.lineCap='butt';L('rgba(206,222,244,.13)',.6,CX,B0,CX,Y1+52);
const fr=mk(0x5eed56);
for(let y=B0-6+5*fr();y<Y1+56;y+=2+12*fr()**1.7){if(y>Y0-5&&y<Y1+5)continue;// the gap keeps clear air
const a=(fr()-.5)*30*deg,l1=1+4.5*fr(),l2=1+4.5*fr(),xo=(fr()-.5)*2.6;
SW(`rgba(220,232,250,${(.1+.28*fr())})`,.35+.45*fr());
BM(CX+xo-cos(a)*l1,y-sin(a)*l1);LI(CX+xo+cos(a)*l2,y+sin(a)*l2);ST();}
// the gap's two exact ticks
FS('rgb(206,220,240)');for(const y of[Y0,Y1])FR(round(CX-7),round(y)-1,14,1);
// a ring fading f0..f1
const RG=(x,y,r,c,a,f0,f1)=>{const gr=$.createLinearGradient(0,f0,0,f1);gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);
SW(gr,.7);BG();$.arc(x,y,r,0,TAU);ST();};
const[bx,by]=BD;$.save();$.globalCompositeOperation='lighter';
// the stub's one fainter ring, its own off-beat radius
RG(...SP,7.3,'240,164,84',.1,SP[1]-3,SM+3);
// the bead's three halving rings, spaced 1:2.2:1.4
let r=2.9,a=.5;for(const u of[1,2.2,1.4]){r+=1.65*u;const o=u==1.4;RG(bx,by,r,'222,236,255',a,o?by+r*.3:SM,o?SM-2.2:SM+1);a/=2;}
$.restore();
// the snapped sugar thread
const S0=[X0-.4,Y1-3.1],S1=[X0-1.1,Y1-6.3],S2=[X0-3.5,Y1-8.7];
const gw=RGr(X0-1.6,Y1-6,0,X0-1.6,Y1-6,4.5);gw.addColorStop(0,'rgba(220,120,34,.34)');gw.addColorStop(1,'rgba(220,120,34,0)');FS(gw);AR(X0-1.6,Y1-6,4.5);
$.lineCap='round';
for(const[c,w]of[['rgba(96,46,10,.85)',1.4],['rgb(255,176,82)',.6]]){SW(c,w);BM(...S0);QC(...S1,...S2);ST();}
FS('rgba(255,200,120,.8)');AR(S2[0],S2[1],.45);// the snapped end
// the sugar bead, the brightest point
const bg=RGr(bx,by,0,bx,by,2.9);bg.addColorStop(0,'#fff');bg.addColorStop(.5,'rgb(240,246,255)');bg.addColorStop(1,'rgb(186,204,228)');FS(bg);AR(bx,by,2.9);
for(let k=0;k<6;k++){const a=k*TAU/6+.4+.3*hash(k,56),b=a+.7+.4*hash(k,57),r0=.9+.5*hash(k,58);// facets clouding it, all within
$.fillStyle=`rgba(${k%2?'168,188,214':'255,255,255'},${k%2?.28:.18})`;BM(bx+cos(a)*r0,by+sin(a)*r0);LI(bx+cos(a)*2.6,by+sin(a)*2.6);LI(bx+cos(b)*2.5,by+sin(b)*2.5);$.fill();}
FS('#fff');AR(bx,by,1);
{// == Gen 61 - the section: crust, ash, the burnt lens, the roots
const V=970,U=248,w=600,im=GD(U,V,w,H-V),P=im.data;
for(let y=V;y<H;y++)for(let x=U;x<U+w;x++){const X=x+.5,z=y+.5-V,j=((y-V)*w+x-U)*4,r=hash(x,y+61),n=.7+.6*n2(X/5,z/2.5),th=46*max(0,1-((X-BWL.x)/78)**2)**1.6,f=(z-19)/th;
const d=exp(-(((X-SX)/18)**4));// Gen 62: the stamp compacts the crust
let C=[19,14,11].map(c=>c*n);// plain dark soil
if(z<5+3*d)C=[96,110,132].map(c=>c*(.75+.4*r)*(1-.6*d)+(z<1+4*d)*60);// the crust, darker where pressed
else if(z<13*d)C=[40,46,58].map(c=>c*(.7+.3*r));// compacted beneath
else if(z>=16&&z<19)C=[86,82,78].map(c=>c*(.8+.4*r));// the ash line
else if(f>=0&&th>1)C=C.map((c,q)=>c+([182,62,24][q]*(1-.45*f)*n-c)*sf(1.3,.4,f));// the lens: sharp top, blurred base
for(let q=0;q<3;q++)P[j+q]=C[q]*(x>U&&x<U+w-1)+[40,26,10][q]*exp(-(((X-720)/150)**2)-z/30);}
PD_(im,U,V);
SW('#060504',1.4);BM(SX+.5,965);LI(SX+.5,986);ST();// Gen 62: one crack, stopping on the ash
const[sx,sy]=G2S(34,432);$.lineCap='round';
for(const[t,b,lw]of[[601,-8,.9],[610,-3,.6],[618,4,.5],[591,-15,.5]]){SW('rgba(226,216,188,.85)',lw);BM(sx,V);QC(sx+b,V+9,t,V+19);ST();}// fine roots, stopping at the lens
// the seedling, yellowing
FS('rgba(0,1,2,.5)');EL(sx-18,sy+1,22,2.5);$.save();$.translate(sx,sy);$.scale(2.2,2.2);$.translate(-sx,-sy);// Gen 62: drawn larger
SW('rgb(150,156,72)',1.1);BM(sx,sy);QC(sx+1.6,sy-7,sx,sy-12);ST();
const T=[sx,sy-12],lf=(c,s,a,b,e,g)=>{FS(c);BM(...T);QC(T[0]+s*a,T[1]-b,T[0]+s*e,T[1]+g);QC(T[0]+s*a,T[1]+1,...T);$.fill();};
lf('rgb(128,104,34)',-1,4,4,8,5);lf('rgb(226,186,84)',1,4,4,8,6);lf('rgb(116,174,62)',1,-2.4,3,.4,-6.5);
SW('rgba(255,214,150,.8)',.5);BM(T[0]+.6,T[1]-6.2);QC(T[0]+2.6,T[1]-3,...T);ST();$.restore();}
{// == Gen 60 - the lantern, low, front right; on the bowl a thin edge
const[LX,LY]=G2S(...LG),u=.92*(LY-HZ)/305;
for(let t=(SM+4-BWL.y)/BWL.D;t<1;t+=.004){const xs=t=>BWL.x+BWL.rx*(1-t**2.6)**(1/2.6)-.9,xa=xs(t);if(xa<BWL.x+.33*BWL.rx)break;
SW(`rgba(255,214,160,${.85*sf(.66,.8,t)})`,1);BM(xa,BWL.y+BWL.D*t);LI(xs(t+.004),BWL.y+BWL.D*(t+.004));ST();}
SW('rgba(255,214,160,.85)',1);BM(600,945);LI(600,957.5);ST();// the foot's right edge
$.save();$.translate(LX,LY);$.scale(u,u);
FS('rgba(1,2,3,.8)');EL(0,1,16,2.6);// its foot on the frost
const G=(g,C)=>{C.forEach((c,k)=>g.addColorStop(k/(C.length-1),c));return g;};
$.globalCompositeOperation='lighter';FS(G(RGr(0,-20,0,0,-20,44),['rgba(255,196,120,.3)','rgba(255,196,120,0)']));AR(0,-20,44);$.globalCompositeOperation='source-over';
FS(G($.createLinearGradient(0,-36,0,-5),['#ffc97c','#ffe9c2','#f39a40']));FR(-8,-36,16,31);// the panes
FS(G(RGr(0,-17,0,0,-17,7),['#fff','rgba(255,244,220,0)']));EL(0,-17,3,6.5);// the flame
FS('rgb(14,11,9)');FR(-12,-5,24,5);FR(-10,-37,3,32);FR(7,-37,3,32);FR(-1,-36,2,31);// base, posts, mullion
BG();MV(-14,-36);LI(14,-36);LI(5,-44);LI(-5,-44);$.closePath();$.fill();AR(0,-45.5,2);// roof, knob
SW('rgb(14,11,9)',1.6);BG();$.arc(0,-49.5,3.6,PI*.2,PI*.8,true);ST();// the ring
SW('rgba(255,190,110,.65)',.7);BM(-13,-35.6);LI(13,-35.6);ST();BM(-11.5,-5.3);LI(11.5,-5.3);ST();// lit undersides
$.restore();
const K=[[LX,LY-47*u],[LX,LY-66],[LX-1,LY-82],[LX-9,LY-91],[LX-20,LY-86],[LX-25,LY-62],[LX-38,LY-31],[LX-60,LY-16],[LX-76,LY-6]],S=[];// Gen 61-62: a smoke thread to the seedling
for(let k=0;k<8;k++){const a=K[max(0,k-1)],b=K[k],c=K[k+1],d=K[min(8,k+2)];for(let t=0;t<1;t+=.1){const t2=t*t,t3=t2*t;S.push([0,1].map(q=>(2*t3-3*t2+1)*b[q]+(t3-2*t2+t)*(c[q]-a[q])/2+(3*t2-2*t3)*c[q]+(t3-t2)*(d[q]-b[q])/2));}}
S.forEach((p,k)=>{if(!k)return;const f=k/S.length;SW(`rgba(210,204,196,${(.5-.2*f)})`,1-.3*f);BM(...S[k-1]);LI(...p);ST();});
const[qx,qy]=G2S(34,432);let o=0;// Gen 63: the binding snapped, the knot hangs open
for(let i=0;i<=200;i++){const t=i/200,f=t*5*PI+.5,p=[qx+(1.4+4.6*sin(PI*(.15+.85*t)))*sin(f)+1.5*n2(t*6,62),qy-3-30*t];if(i){const c=cos(f)>0;SW(`rgba(222,216,206,${c?.85:.28})`,c?1:.7);BM(...o);LI(...p);ST();}o=p;}
SW('rgba(222,216,206,.85)',.9);BG();$.arc(qx+2,qy-37,2.6,.9,5.6);ST();BM(qx+3.6,qy-35);$.bezierCurveTo(qx+9,qy-32,qx+11,qy-24,qx+9,qy-14);ST();BM(qx+4,qy-38.6);$.bezierCurveTo(qx+8,qy-41,qx+1,qy-36,qx-4,qy-21);ST();
// == Gen 64 - the thaw: dark and wet, footprint through the foot to the edge
const TW=[[SX+30,964],[410,962],[530,959.5],[660,958],[800,960],[990,959],[W+6,959]],ty=x=>{let k=1;while(TW[k][0]<x)k++;const[a,b]=TW[k-1],[c,d]=TW[k];return b+(d-b)*(x-a)/(c-a);},TD=[];
for(let x=TW[0][0];x<=W+6;x+=3)TD.push([x,ty(x)+1.2*(n2(x/17,64)-.5)]);
for(const[c,w,o]of[['rgba(0,1,2,.2)',12,0],['rgba(0,1,2,.4)',6.5,.3],['#030406',4,0],['rgba(140,160,196,.5)',.8,-.9]]){SW(c,w);BG();TD.forEach(([x,y],k)=>k?LI(x,y+o):MV(x,y+o));ST();}
FS('rgba(0,1,2,.3)');TD.forEach(([x,y],k)=>{const h=hash(k,640);if(k%5<1&&h<.5)EL(x+4*h,y+(h<.25?-3:3)*(1+h),3+5*h,1.6+h);});// damp melt-backs
// the darn burst: frosted needle holes; the thread slack to the seedling
for(let x=451;x<500;x+=5.6)for(const s of[-7,7]){const y=ty(x)+s;FS('rgba(190,206,236,.32)');AR(x,y,1.8);FS('#010102');AR(x,y,.95);}
for(const[c,w,d]of[['rgba(0,0,0,.5)',1.4,1],['rgba(222,216,206,.8)',.85,0]]){SW(c,w);BM(498,ty(498)+d);QC(585,988+d,qx+9,qy-14+d);ST();}}
// Gen 58: cold stars in the eye
for(let k=0;k<6;k++){const a=k*TAU/6+1.9*hash(k,58),r=24+62*hash(k,59),v=150+90*hash(k,60)|0,z=k<2?2:1;
$.fillStyle=`rgb(${v-16},${v-5},${v+20})`;FR(round(E[0]+cos(a)*r),round(E[1]+sin(a)*r*.9),z,z);}
}
// == Gen 64 - steam fog from the crossing, flattened under the inversion lid
{const im=GD(0,0,W,H),P=im.data,S=P.slice(),T=589,Y0=958,B=F32();
for(let y=1;y<712;y++)for(let x=1;x<W-1;x++){const i=y*W+x,j=4*i;
if(y<T-2)for(let c=0;c<3;c++)P[j+c]=1.8*S[j+c]-.2*(S[j+c-4]+S[j+c+4]+S[j+c-4*W]+S[j+c+4*W]);// above the lid, crisper
else if(y>T-9)for(let v=-6;v<=6;v+=2)for(let u=-6;u<=6;u+=2){const k=4*((y+v)*W+min(W-1,max(0,x+u)));B[i]+=(S[k]+S[k+1]+S[k+2])/147;}}
for(let y=T-8;y<712;y++)for(let x=0;x<W;x++){const X=x+.5,Y=y+.5,i=y*W+x,a=sf(T-1.5,T+1.5,Y)*(1-.4*sf(T+2,650,Y))*sf(710,650,Y)*exp(-(((X-560)/470)**2))*(.85+.3*n2(X/40,Y/8)),w=exp(-(((X-600)/120)**2))*sf(605,690,Y);// flat, sharp-topped; warm near the plume
if(x<535&&y>662&&S[4*i]==3&&S[4*i+2]==4)continue;// the calf in front
for(let c=0;c<3;c++){const v=P[4*i+c]+(B[i]-P[4*i+c])*min(1,1.5*a);P[4*i+c]=v+([40,43,50][c]+[50,28,8][c]*w-v)*.5*a;}}
for(let y=T;y<Y0;y++){const Y=y+.5,u=(Y0-Y)/(Y0-T),xc=600+2*sin(Y*.05)+1.2*sin(Y*.13+1),hw=2.5+6*u+260*sf(670,T,Y)**2,// rising straight, lit only from below
A=(.4-.2*u)*sf(Y0,Y0-8,Y)*(1-.3*sf(660,T,Y)),C=[255,168,74].map((v,c)=>v+([116,120,128][c]-v)*sf(0,.55,u));
for(let x=max(0,floor(xc-hw*2.5));x<min(W,xc+hw*2.5);x++){const d=(x+.5-xc)/hw,a=A*exp(-d*d)*(.7+.6*n2(x/5,Y/16)),j=(y*W+x)*4;for(let c=0;c<3;c++)P[j+c]+=(C[c]-P[j+c])*a;}}
PD_(im,0,0);}
// the origin flaw, still the lamp
FS('#2c2824');// Gen 56: the lamp's eye dimmed, darker than the bead
{const[a,b]=sky(...rot(pxX+.5,pxY+.5));FR(floor(a),floor(b),1,1);}// Gen 36, 46: leaned, drawn back
}