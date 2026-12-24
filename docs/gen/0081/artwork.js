// Generation 81 - vanish, reappear: a bubble leaves the pool for a needle tip; an ear half-turns.
// 80 tilt; 79 listening; 78 uptake; 77 runway; 76 rhythm; 75 mend; 74 fracture; 73 threshold; 72 lift; 71 quench; 70 regulator; 69 staircase; 68 even pulse; 67 throw & net; 66 birth & mate; 65 loop & feather; 64 thaw & fog; 63 avalanche & darn; 62 drag & stamp; 61 germination; 60 lamplight; 59 stomp; 58 perfusion; 57 islands; 56 snapped thread; 55 survey.
// Lineage: 54 hairspring; 53 staple; 52 lock; 51 primed; 50 mend; 49 kiln; 48 pour; 47 spark; 46 low road; 45 succession; 44 tread; 43 hoarfrost; 42 arrival; 41 relief; 40 seam; 39 ember; 38 walker; 37 shortened; 36 strain; 35 rake; 34 thaw; 33 breath; 32 koji; 31 course; 30 procession; 29 moon; 28 frost; 27 embers; 26 sleep;
// 24 hollow; 22 calf; 21 birth; 17 delivery; 15 spiral; 13 egg; 12 pin; 10 ghost;
// 7 orbit; 5 amber; 4 mirror; 2 eclipse; 1 dot.
// Gone: prints, sprig, dish, spray, salt arc, foot cracks, glow, darn, drag, veins, drops, survey, bead, ghosts, root, staples, beads, sole, specks, Libra, old net, afterglow; 70 ghost bar, haze, ticks; 71 tears, stream, glints, board, spark; 72 lantern, hook, darn, shoot, lens, glow; 73 knot, shard, white root; 74 crack, gap, 7 dots; 75 smudge, hooks, embers, glare; 76 crown sparkle, cusp, streaks.; 77 hairline (a false horizon); 78 ghost arm, dent, waver; 79 the laid-back ear; 80 bed, needle ring, penumbra, cold star; 81 far bubble, guttation, rootlet.
export default function draw(canvas,{width,height,random}){
let $=canvas.getContext('2d'),LJ=v=>$.lineCap=v,PLN=(P,o=0,d=0)=>{BG();P.forEach(([x,y],k)=>k?LI(x+d,y+o):MV(x+d,y+o))}// Gen 59: shortened
let EL=(x,y,a,b,r=0)=>{BG();$.ellipse(x,y,a,b,r,0,TAU);$.fill()},AR=(x,y,r)=>{BG();$.arc(x,y,r,0,TAU);$.fill()}
let BG=()=>$.beginPath(),LI=(x,y)=>$.lineTo(x,y),MV=(x,y)=>$.moveTo(x,y),QC=(a,b,c,d)=>$.quadraticCurveTo(a,b,c,d),FR=(a,b,c,d)=>$.fillRect(a,b,c,d),GD=(a,b,c,d)=>$.getImageData(a,b,c,d),PD_=(d,x,y)=>$.putImageData(d,x,y),SV=()=>$.save(),RS=()=>$.restore(),GCO=v=>$.globalCompositeOperation=v,GSO=()=>GCO('source-over'),W=width,H=height,BM=(x,y)=>{BG();MV(x,y)},SW=(c,w)=>{$.strokeStyle=c;LW(w)},LW=w=>$.lineWidth=w,ST=()=>$.stroke(),FS=c=>{$.fillStyle=c},RGr=(...a)=>$.createRadialGradient(...a)
let{round,min,max,sin,cos,cosh,hypot,floor,ceil,atan2,pow,abs,exp,sqrt}=Math
let cx=floor(W/2),cy=floor(H/2),TD=[]// 76: the tears' trail
let PI=Math.PI,TAU=PI*2
// Gen 16: a private PRNG
let mk=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
FS('#000')
FR(0,0,W,H)
function dabTo(x,y,sigma,put){
let r=ceil(sigma*2.4),k=1/(2*sigma*sigma)
let x0=max(0,floor(x-r)),x1=min(W-1,ceil(x+r))
for(let yy=max(0,floor(y-r));yy<=min(H-1,ceil(y+r));yy++){
let dy=yy+.5-y
for(let xx=x0;xx<=x1;xx++){
let dx=xx+.5-x,w=exp(-(dx*dx+dy*dy)*k)
if(w>.01)put(yy*W+xx,w);
}
}
}
let dab=(buf,x,y,sigma,amt)=>dabTo(x,y,sigma,(i,w)=>{buf[i]+=amt*w})
function hash(x,y){
let h=(x*374761393+y*668265263)|0
h=Math.imul(h^(h>>>13),1274126177)
return((h^(h>>>16))>>>0)/4294967296
}
let c01=v=>(v<0?0:v>1?1:v),sf=(a,b,v)=>{let t=c01((v-a)/(b-a));return t*t*(3-2*t)}
let wrapA=a=>atan2(sin(a),cos(a)),deg=PI/180
let pxX=cx+16,pxY=cy// the origin flaw (Gen 7)
let lx0=pxX+.5,ly0=pxY+.5// the lamp
let N2=W*H,FA=n=>new Float32Array(n),F32=()=>FA(N2),sCov=F32()// what the marks cover
let sR=F32(),sG=F32(),sB=F32()// (Gen 17)
let shadow=F32()// shadow-streaks
let body=F32(),tailB=F32(),bloom=F32(),rimL=F32(),stR=F32(),stG=F32(),stB=F32();// Gen 15: the spiral strings' light
let xR=F32(),xG=F32(),xB=F32()// Gen 17: the streak
let dabRGB=(x,y,sigma,amt,t,R,G,B)=>dabTo(x,y,sigma,(i,w)=>{R[i]+=amt*w*t[0];G[i]+=amt*w*t[1];B[i]+=amt*w*t[2]});
function buildMark(x,y,R,tailAng,tailLen,hook,jit,bend=0,wt=1){// Gen 28: wt, a heavier stroke
dab(body,x,y,R*.55,2.2)
for(let i=0;i<4;i++){
let a=(jit?jit[2*i]:random())*TAU,rr=(jit?jit[2*i+1]:random())*R*.4
dab(body,x+cos(a)*rr,y+sin(a)*rr,R*.35,.8)
}
let px=x+cos(tailAng)*R*.6,py=y+sin(tailAng)*R*.6,ang=tailAng,n=ceil(tailLen/.5),bendFrom=.55
for(let i=0;i<=n;i++){
let t=i/n
if(t>bendFrom)ang+=hook/((1-bendFrom)*n)
ang+=bend/n
px+=cos(ang)*.5;py+=sin(ang)*.5
let sg=(1.2-.5*t)*wt,am=.3*(1-.35*t)*wt
dab(body,px,py,sg,am)
dab(tailB,px,py,sg,am)
if(TR)TR.push([px,py]);// Gen 34
}
return[px,py];// Gen 33: the tip
}
function shadeMark(bx,by,R,o){
let LX=o.lx??lx0,LY=o.ly??ly0,ext=ceil(R*2+o.reach+6),x0=max(1,floor(bx-ext)),x1=min(W-2,ceil(bx+ext)),y0=max(1,floor(by-ext)),y1=min(H-2,ceil(by+ext))
if(x0>x1||y0>y1)return
let cov=i=>1-exp(-3*body[i])
for(let yy=y0;yy<=y1;yy++){
for(let xx=x0;xx<=x1;xx++){
let i=yy*W+xx,c=cov(i)
if(c<.01)continue
let gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2
let gl=hypot(gx,gy)+1e-6,lx=LX-(xx+.5),ly=LY-(yy+.5),dist=hypot(lx,ly)+1e-6
lx/=dist;ly/=dist
let facing=-(gx*lx+gy*ly)/gl
let edge=min(1,gl*2.2),rim=edge*pow(c01(.55*facing+.45),1.3),s=((xx+.5-bx)*lx+(yy+.5-by)*ly)/(R*1.3)
let front=pow(c01((s+.15)/1.15),1.6)
let tl=1-exp(-3*tailB[i]),fall=min(1.15,pow(o.ref/max(dist,o.ref*.5),1.4))
let cc=c*(o.cv??1),lum=min(o.max,(c*(o.base+o.bodyK*front)+o.rimK*rim+o.tailK*tl)*fall*o.gain),v=lum*255
sR[i]=sR[i]*(1-cc)+v*o.tint[0]
sG[i]=sG[i]*(1-cc)+v*o.tint[1]
sB[i]=sB[i]*(1-cc)+v*o.tint[2]
sCov[i]=sCov[i]+cc-sCov[i]*cc
}
}
for(let yy=y0-1;yy<=y1+1;yy++){
body.fill(0,yy*W+x0-1,yy*W+x1+2)
tailB.fill(0,yy*W+x0-1,yy*W+x1+2)
}
}
// Gen 4: the mirror. Gen 7: the orbit
let MIRROR=50,ECC=.38,AX=295,PL=AX*(1-ECC*ECC),rE=th=>PL/(1+ECC*cos(th))
let rDisc=(x,y)=>hypot(x-lx0,y-ly0)*250/rE(atan2(y-ly0,x-lx0))// 250 = the old ring
// == the twins' seat (Gen 12)
let Ah={x:596.8,y:765.4,R:6.4,tl:28.9,jit:[0,1,2,3,4,5,6,7].map(()=>random())}
let Bh={x:643.9,y:751.6}
let ex=Bh.x-Ah.x,ey=Bh.y-Ah.y,dT=hypot(ex,ey);ex/=dT;ey/=dT
let Hf=Ah,SINK=44,LP=(t,c)=>({x:Hf.x+ex*t-ey*c,y:Hf.y+ey*t+ex*c})
// Gen 11: the hollow steps ~70 px out
let O0=LP(dT/2,SINK+12),oX=O0.x-lx0,oY=O0.y-ly0,oL=hypot(oX,oY)
let DL=hypot(oX/oL,oY/oL+1),Dx=70*oX/oL/DL,Dy=70*(oY/oL+1)/DL
let LH=(t,c)=>{let p=LP(t,c);return{x:p.x+Dx,y:p.y+Dy}}
let twA=-55*deg,twH=40*deg,twTip={x:cos(twA)*Ah.R*.6,y:sin(twA)*Ah.R*.6}
for(let i=0,a=twA,n=ceil(Ah.tl/.5);i<=n;i++){// walk the stem to its tip
if(i/n>.55)a+=twH/(.45*n)
twTip.x+=cos(a)*.5;twTip.y+=sin(a)*.5
}
let TM=LH(dT/2,SINK),ax=round(TM.x-twTip.x-.5),ay=round(TM.y)
let m2=round(2*(ax+.5+twTip.x)+1)// mirror: X -> m2-1-X
let PIN={x:m2/2,y:ay+.5+twTip.y};
// == Gen 15 - the spiral strings
let pitchAt=d=>.2+.85*sf(480,800,d),spiralDir=(x,y)=>{
let rx=x-PIN.x,ry=y-PIN.y,d=hypot(rx,ry)||1,a=rx/d,b=ry/d,p=pitchAt(d)
let dx=a-p*b,dy=b+p*a
// Gen 18: round the snout
let sx=x-SNP.x,sy=y-SNP.y,sd=hypot(sx,sy)||1
if(sd<260){let k=1.4*(46/max(sd,30))**2;dx+=sx/sd*k;dy+=sy/sd*k}
let n=hypot(dx,dy)
return[dx/n,dy/n]
}
let DANG=25*deg,DX=cos(DANG),DY=sin(DANG);// the dissenter's outflow
function castSpiral(bx,by,R,L,strength,tint,o={}){
let[fx,fy]=spiralDir(bx,by)
let x=bx+fx*R*1.1,y=by+fy*R*1.1,step=0
for(let s=R*1.1;s<L;s+=.5,step++){
let t=s/L;
[fx,fy]=spiralDir(x,y)
if(o.lean){let w=o.lean*sf(0,.7,t);fx=fx*(1-w)+DX*w;fy=fy*(1-w)+DY*w}
let fn=hypot(fx,fy);fx/=fn;fy/=fn
x+=fx*.5;y+=fy*.5
let fade=o.lean?1-sf(.1,.8,t):1
if(step%2==0){// the shadow band, as before
let sg=1.2+3.8*t
dab(shadow,x,y,sg,(strength*fade*pow(1-t,.8))/(sg*2.5))
}
let d=hypot(x-PIN.x,y-PIN.y)
// (a) ripple ~ ln d
let disp=min(2.4,.7+.003*d)*sin(60*Math.log(d))
// (b) the swell, phase ~ d^2
let m=.85*sf(85,260,d),br=1-m*(.5-.5*sin(5e-5*d*d)),I=o.str*br*fade*pow(1-t,.7)*sf(0,.04,t)
dabRGB(x-fy*disp,y+fx*disp,.65,I/3.26,tint,stR,stG,stB)
}
}
// == Gen 13 - the egg
let C0={x:460,y:540.5};// the dark disc's centre
let ux=PIN.x-C0.x,uy=PIN.y-C0.y,dPin=hypot(ux,uy);ux/=dPin;uy/=dPin
let vx=-uy,vy=ux,TOP=330,EA=(dPin+TOP)/2,ES=(dPin-TOP)/2,EB=270,EK=.42,SORI=.2
let egg=t=>{// t = 0 at the pin, PI at the top
let w=EB*sin(t)*(1-EK*cos(t))
if(sin(t)<0)w*=1+SORI*sin(t)*sin(t)// Gen 14: the right side bows out
let s=ES+EA*cos(t)
return{x:C0.x+ux*s+vx*w,y:C0.y+uy*s+vy*w}
}
let NE=3000,half=[[],[]]// half[0]: left, half[1]: right
for(let[h,sg]of[[0,-1],[1,1]]){
let L=0,p=egg(PI)
for(let k=0;k<=NE;k++){
let q=egg(PI+sg*PI*k/NE)
L+=hypot(q.x-p.x,q.y-p.y);p=q
half[h].push({x:q.x,y:q.y,s:L})
}
}
let atS=(h,s)=>{
let A=half[h],lo=0,hi=A.length-1
while(hi-lo>1){let m=(lo+hi)>>1;if(A[m].s<s)lo=m;else hi=m}
let a=A[lo],b=A[hi],f=c01((s-a.s)/(b.s-a.s||1))
let tx=b.x-a.x,ty=b.y-a.y,tl=hypot(tx,ty)||1,nx=(h?1:-1)*ty/tl,ny=(h?-1:1)*tx/tl;// outward
return{x:a.x+tx*f,y:a.y+ty*f,nx,ny}
}
let O=LH(dT/2,SINK+12);// the hollow's centre
let sEnd=half.map((A,h)=>{let k=A.length-1;while(k>0&&hypot(A[k].x-O.x,A[k].y-O.y)<74)k--;return A[k].s});
// Gen 14: one even module.
let M=sEnd[0]/round(sEnd[0]/34)
let ring=[]
for(let h=0;h<2;h++){
let n=floor(sEnd[h]/M+.25)
for(let j=1;j<=n;j++)ring.push({h,j,s:j*M,k:n-j});// k: steps from the arch
}
// Gen 36: the left arm bunches
for(let o of ring)if(!o.h){let u=o.s/sEnd[0];o.s=sEnd[0]*(u+.12*(u*u*u-u))}
// Gen 40: behind the beat
for(let o of ring){o.lag=hash(o.h*131+o.j,4040);o.s-=M*(.04+.1*o.lag)}
let apex=egg(PI),sPinH=[half[0][NE].s,half[1][NE].s],sMax=max(sPinH[0],sPinH[1]);
// == Gen 17 - the passage
let Pc={x:645,y:826},ROPEN=98
// Gen 18's spiral thread; RA its reach
let SP=[],NT=1400
for(let k=0;k<=NT;k++){
let f=k/NT,Eg=egg(-3*PI*(1-f)),dx=Eg.x-lx0,dy=Eg.y-ly0,dl=hypot(dx,dy)
let rr=53+(.9*dl-53)*pow(f,1.25)
SP.push({x:lx0+dx/dl*rr,y:ly0+dy/dl*rr})
}
let KC=1100;while(SP[KC+1].x>=SP[KC].x)KC++
let RA=SP[KC],AXX=RA.x
// == Gen 20-21 the drop's gap
let HD=255,DT=650,WH=HD/4
let dropW=t=>(t<0||t>1?0:WH*(t<2/3?.1+.45*(1-cos(PI*t*1.5)):sqrt(1-(3*t-2)**2)))
let SC={x:AXX,y:DT+HD*2/3}
let RHO=FA(720)
for(let k=0;k<720;k++){
let a=k*TAU/720;let r=1
while(abs(cos(a)*r)<dropW((SC.y+sin(a)*r-DT)/HD))r+=.25
RHO[k]=r
}
let rhoAt=a=>RHO[round((a<0?a+TAU:a)*720/TAU)%720]
let sacQ=(x,y)=>hypot(x-SC.x,y-SC.y)/rhoAt(atan2(y-SC.y,x-SC.x))
let SNP={x:715,y:894};// Gen 18's snout
// == Gen 21-22 the sac
// A faint red edge facing the pin.
function redRim(x,y,e,amt,buf=rimL,src=PIN){
let cov=i=>1-exp(-3*body[i])
for(let yy=floor(y-e);yy<=y+e;yy++)for(let xx=floor(x-e);xx<=x+e;xx++){
let i=yy*W+xx,gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=hypot(gx,gy)
if(gl<.02)continue
let lx=src.x-xx-.5,ly=src.y-yy-.5,f=-(gx*lx+gy*ly)/(gl*hypot(lx,ly)+1e-6)
buf[i]=max(buf[i],amt*min(1,gl*2.2)*pow(c01(.3+.7*f),1.5))
}
}
// --- the ring, drawn on its seats
let warm=[1.0,.955,.86],deepRed=[1.0,.24,.18],RED_STEPS=9
// Gen 32: a hook turns
let TURN=null
for(let o of ring){let p=atS(o.h,o.s)
if(!(o.h==1&&o.k==0)&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3&&p.x>650&&(!TURN||p.y>TURN.y))TURN={o,y:p.y}}
// Gen 33: five hooks turn, the third deaf
let MZP={x:836,y:1000},KOJ={x:1010,y:870},cool=F32()
let FIVE=ring.filter(o=>{let p=atS(o.h,o.s);return o.h==0&&hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3})
.map(o=>{let p=atS(o.h,o.s);return[hypot(p.x-MZP.x,p.y-MZP.y),o]}).sort((a,b)=>a[0]-b[0]).slice(0,5).map(a=>a[1])
let TURNS=[60,40,0,18,12];let TR=null,DEAF
// Gen 37: the clip; strain
let jD=FIVE[2].j,jN=jD-3,NEWO=ring.find(o=>!o.h&&o.j==jN)
// Gen 40: seven hooks taken
let seat=o=>{let p=atS(o.h,o.s);return hypot(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3}
let GONE=new Set(ring.filter(o=>o.h==1&&o.k>0&&seat(o)).sort((a,b)=>a.k-b.k).slice(0,7)),strain=o=>(o.h?0:.3*exp(-(((o.j-jD)/7)**2))+(1-sf(0,10,abs(o.j-jN)))**1.5)
// Gen 52: the escape wheel's rhythm
{let L1=max(...ring.filter(o=>o.h&&o.k&&seat(o)&&!GONE.has(o)).map(o=>o.s)),Ze=L1+ring.find(o=>!o.h&&o.k==1).s
for(let o of ring){let z=o.h?L1-o.s:L1+o.s;if(z<0||z>Ze)continue;let u=z/Ze,q=Ze*(.6*u+.4*u*u);o.P=q<L1?atS(1,L1-q):atS(0,q-L1)}}
let NEWC
for(let sct of ring){
let p=sct.P||atS(sct.h,sct.s),dis=sct.h==1&&sct.k==0;// Gen 15's dissenter, gone
// Gen 17: the passage takes the nearest
if(dis||GONE.has(sct)||hypot(p.x-Pc.x,p.y-Pc.y)<ROPEN||sacQ(p.x,p.y)<1.3){random();for(let q=0;q<8;q++)random();continue}// Gen 20: and round the drop
let{x,y}=p
let far=.5+.5*(1-sf(160,620,hypot(x-Pc.x,y-Pc.y)))// Gen 17: far hooks dim
let prox=c01(1-(sPinH[sct.h]-sct.s)/sMax)// 0 top .. 1 arch
let phi=atan2(y-ly0,x-lx0),r=hypot(x-lx0,y-ly0),up=max(0,-cos(phi))
// Gen 28: gateposts
let gate=sct.h?sct.k==5:sct.k==1,R=(6.9+random()*.6-1.2*prox)*(gate?1.3:1)
// (Gen 15)
let dPn=hypot(x-PIN.x,y-PIN.y),sd=spiralDir(x,y),stem=atan2(.6*p.ny+.4*sd[1],.6*p.nx+.4*sd[0])
// Gen 18: hooks lean toward the snout
let dSn=hypot(SNP.x-x,SNP.y-y),lw=.6*(1-sf(120,260,dSn))
if(lw>0)stem+=wrapA(atan2(SNP.y-y,SNP.x-x)-stem)*lw
if(gate){let m=ring.find(o=>o.h!=sct.h&&o.k==(sct.h?1:5)),q=m.P||atS(m.h,m.s);// and turns to face its mate
stem+=wrapA(atan2(q.y-y,q.x-x)-stem)*.8}
// the curl winds inward
stem+=(sct.lag-.5)*9*deg// Gen 40: and a little off its angle
let cr=cos(stem)*(C0.y-y)-sin(stem)*(C0.x-x),stn=min(1.2,strain(sct)),nw=sct==NEWO// Gen 37: strained hooks uncurl
let hook=(cr>=0?1:-1)*(3+117*pow(prox,1.6))*deg*(1-.85*min(1,stn))
stem+=wrapA(.78-stem)*.6*min(1,stn)
if(sct==TURN.o)stem-=TAU/8// Gen 32-33: turned an eighth
let rk=FIVE.indexOf(sct),deaf=rk==2// Gen 33: rank
if(deaf)hook=-.5*abs(hook)-30*deg// Gen 37: the emptied hook, bent open
if(rk>=0){let dA=wrapA(atan2(MZP.y-y,MZP.x-x)-stem);stem+=Math.sign(dA)*min(abs(dA),TURNS[rk]*deg)}
let cut=sct.s<1.5*M// Gen 19: two cut short
let tl=(18+6*prox)*(cut?.5:1)*(1+.8*stn+(deaf?.3:0)),jit=[];for(let q=0;q<8;q++)jit.push(random())
let L=min(290,34+.36*dPn)
// the red fade, in counted steps
let f=max(0,1-sct.k/RED_STEPS)
let tint=warm.map((w,q)=>w+(deepRed[q]-w)*.85*f),gh=!sct.h&&sct.j>5&&sct.j<25// 78: the ghost arm erased
let SO={reach:34,ref:.95*r,base:.05,bodyK:.55,rimK:.78,tailK:.22,
gain:far*.71*(.95-.25*prox)*(1+.15*f)*(deaf?.4:1),max:.65,tint}
if(deaf||nw)TR=[]
let tip=buildMark(x,y,R,stem,tl*(gate?1.1:1),hook,jit,0,gate?1.5:1)
if(deaf)DEAF={x,y,R,P:TR};if(nw)NEWC={x,y,R,P:TR};TR=null
if(gh){body.fill(0);tailB.fill(0);continue}// the clip's path kept, unseen
let dk=deaf?.3:1// the deaf one stays dark
if(f>0)redRim(x,y,R*2+tl+4,.42*f*dk)
if(deaf||sct==TURN.o)redRim(x,y,R*2+tl+4,deaf?.55:.25,cool,KOJ);// cool koji fill only
dab(bloom,x-cos(phi)*R*.7,y-sin(phi)*R*.7,11,far*.71*(.09+.05*up)*(1-.6*f)*dk)
shadeMark(x,y,R,SO)
// Gen 15: the string, red near the arch
let sTint=warm.map((w,q)=>w+(deepRed[q]-w)*min(1,1.2*f))
if(cut){// a frayed end
let a=stem,X=x+cos(stem)*(R*.6+tl),Y=y+sin(stem)*(R*.6+tl)
for(let s=0;s<28;s+=.5){a+=wrapA(PI/2-a)*.05;X+=cos(a)*.5;Y+=sin(a)*.5;dabRGB(X,Y,.6,.05*(1-s/34),sTint,stR,stG,stB)}
for(let o of[-.6,.5])for(let s=0;s<4;s+=.5)dabRGB(X+cos(a+o)*s,Y+sin(a+o)*s,.5,.025,sTint,stR,stG,stB);
}
else if(sct.h==1&&sct.k<=3)castSpiral(x,y,R,L,.9,sTint,{lean:[0,.62,.44,.26][sct.k],str:.09*far})
else castSpiral(x,y,R,L,.9,sTint,{str:.085*far})
}
// == Gen 18 thread; 19 rope; 20 cord; 21 snapped
// Two red strands and a blue
let RED=[.46,.07,.2],BLUE=[.32,.52,1.0],GP=[.62,.46,.47]// Gen 46: the red cooled to a deep wine
let qb=(A,C,B,n=90)=>Array.from({length:n+1},(_,k)=>{let t=k/n,s=1-t
return{x:s*s*A.x+2*t*s*C.x+t*t*B.x,y:s*s*A.y+2*t*s*C.y+t*t*B.y}})
let plen=P=>{let l=0;for(let k=1;k<P.length;k++)l+=hypot(P[k].x-P[k-1].x,P[k].y-P[k-1].y);return l}
function strand(P,tint,I,off=()=>0,gw=.006){
let Lt=plen(P)
for(let k=1,s=0,f=0;k<P.length;k++){
let a=P[k-1],b=P[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l
for(;f<l;f+=.5,s+=.5){
let x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,o=off(s,s/Lt),i=I(s/Lt)
dabRGB(x+nx*o,y+ny*o,.7,i/3.5,tint,xR,xG,xB)
if(s%3==0)dabRGB(x,y,5,gw*i,tint,xR,xG,xB);// its faint glow
}
f-=l
}
}
// red: out of the core
let L0={x:lx0,y:ly0},t0x=SP[6].x-SP[0].x,t0y=SP[6].y-SP[0].y,t0=hypot(t0x,t0y)
let redP=[...qb(L0,{x:SP[0].x-t0x/t0*30,y:SP[0].y-t0y/t0*30},SP[0],40),...SP.slice(1,KC+1)]
for(let sd of[1,-1])strand(redP,RED,f=>.03+.17*pow(f,.8),s=>sd*1.5*sin(s*TAU/18),.004)// Gen 30: its glow down a third
// the helix; Gen 34: a catenary
let GREY=[.5,.48,.48],CLP=[460.33,847.69],/*Gen 52:the pivot stays where it was*/CLN=NEWC.P[floor(NEWC.P.length*.45)],CA=330// Gen 37: on the new clip, tauter
let lo=CLN[0]-600,hi=RA.x+600,cat=x0=>cosh((RA.x-x0)/CA)-cosh((CLN[0]-x0)/CA)-(CLN[1]-RA.y)/CA
for(let it=0;it<60;it++){let m=(lo+hi)/2;if(cat(m)>0)lo=m;else hi=m}
let CX0=lo,CC=RA.y+CA*cosh((RA.x-CX0)/CA),CAT=[]
for(let x=RA.x;x>=CLN[0];x-=.1)CAT.push({x,y:CC-CA*cosh((x-CX0)/CA)})
let LC=plen(CAT)
// Gen 41: dims toward the ember
let RT0=5*deg,ed=[824-CLP[0],1009-CLP[1]],E0=[CLP[0]+ed[0]*cos(RT0)+ed[1]*sin(RT0),CLP[1]-ed[0]*sin(RT0)+ed[1]*cos(RT0)],emDim=(x,y,X=E0[0],Y=E0[1])=>.2+.8*sf(480,880,hypot(x-X,y-Y))
for(let k=1,s=0,f=0;k<CAT.length;k++){
let a=CAT[k-1],b=CAT[k],l=hypot(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l
for(;f<l;f+=.5,s+=.5){
let x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,u=s/LC
let dm=emDim(x,y)*(1-sf(LC-130,LC-86,s))// stops short (78)
if(dm<=0)continue
let g=.6*sf(.5,1,u),amp=3.2*sf(0,24,s)*(1+.2*g),dsat=.85*sf(0,30,s)
for(let q3=0;q3<3;q3++){
let ph=TAU*s/24+TAU*q3/3,z=sin(ph)
let tint=(q3<2?RED:BLUE).map((c,q)=>{let h=c+(GP[q]-c)*dsat;return h+(GREY[q]-h)*g})
dabRGB(x+nx*amp*cos(ph),y+ny*amp*cos(ph),.7,dm*.6*(.5+.3*z)*(1-.3*g)*(1-.3*dsat)/3.5,tint,xR,xG,xB)
if(q3==0&&s%3==0)dabRGB(x,y,5,dm*.012*(1-.8*g)*(1-.5*dsat),tint,xR,xG,xB);
}
}
f-=l
}
// blue: RA to the notch
let aR=atan2(RA.y-ly0,RA.x-lx0),rR=hypot(RA.x-lx0,RA.y-ly0),aN=atan2(apex.y-ly0,apex.x-lx0),rN=hypot(apex.x-lx0,apex.y-ly0),dA=((aR-aN)%TAU+TAU)%TAU
strand(Array.from({length:401},(_,k)=>{let f=k/400,a=aR-dA*f,r=rR+(rN-rR)*(.5*f+.5*f*f*(3-2*f))
return{x:lx0+cos(a)*r,y:ly0+sin(a)*r}}),BLUE,f=>.27-.1*f)// Gen 40: spiral and arc at half
// == Generation 10 - the ghost border
let A0=56,B0=50// the hollow
let hol=(x,y)=>{let vx=x-O.x,vy=y-O.y;return hypot((vx*ex+vy*ey)/A0,(vy*ex-vx*ey)/B0)}
let FLOOR=[6,5,4];
// the corona (Gen 7)
function ground(r){
let a=c01((r-150)/112)
return 30*a*a*(3-2*a)*exp(-max(0,r-262)/190)
}
// --- composite
let img=GD(0,0,W,H),px=img.data
for(let y=0;y<H;y++){
let band=1-sf(150,245,abs(y+.5-ly0))
for(let x=0;x<W;x++){
let i=y*W+x,j=i*4,r=hypot(x+.5-lx0,y+.5-ly0)
if(r<MIRROR){// the mirror (Gen 20)
px[j]=min(240,xR[i]*255);px[j+1]=min(240,xG[i]*255);px[j+2]=min(240,xB[i]*255);px[j+3]=255
continue
}
let sh=min(.95,shadow[i]),tooth=.6*hash(x,y)+.4*hash(x>>1,(y>>1)+7919),gap=sf(lx0+80,lx0+170,x)*band,gnd=ground(rDisc(x+.5,y+.5))*(1-.97*gap)*(.8+.2*tooth),dm=emDim(x+.5,y+.5),bl=min(1,bloom[i])*255*dm// Gen 41
let R0=gnd*warm[0]*(1-sh)+bl*warm[0],G0=gnd*warm[1]*(1-sh)+bl*warm[1],B0=gnd*warm[2]*(1-sh)+bl*warm[2],hv=hol(x+.5,y+.5)// Gen 10: the ground sinks
if(hv<2.6){
let m=1-.72*pow(1-sf(.9,2.6,hv),1.4),f=sf(1,.8,hv)
R0=R0*m*(1-f)+FLOOR[0]*f;G0=G0*m*(1-f)+FLOOR[1]*f;B0=B0*m*(1-f)+FLOOR[2]*f
}
// Gen 15: the spiral strings
R0+=stR[i]*255*dm;G0+=stG[i]*255*dm;B0+=stB[i]*255*dm
// Gen 20: the cord's strands
R0+=min(.95,xR[i])*255;G0+=min(.85,xG[i])*255;B0+=min(.95,xB[i])*255
let c=sCov[i]
if(c>0){
R0=R0*(1-c)+sR[i]*dm;G0=G0*(1-c)+sG[i]*dm;B0=B0*(1-c)+sB[i]*dm
}
// red rims
let rm=rimL[i]*255*dm;R0+=rm;G0+=rm*.1;B0+=rm*.07
let co=min(1,cool[i])*150*dm;// Gen 33: cool fill
R0+=co*.9;G0+=co*.93;B0+=co
px[j]=min(240,R0);px[j+1]=min(240,G0);px[j+2]=min(240,B0)
px[j+3]=255
}
}
// Gen 20's ember, cooled to ash
for(let yy=floor(ly0-6);yy<=ly0+6;yy++)for(let xx=floor(lx0-6);xx<=lx0+6;xx++){
let d2=(xx+.5-lx0)**2+(yy+.5-ly0)**2,h=.9*exp(-d2/5),j=(yy*W+xx)*4
px[j]+=(82-px[j])*h;px[j+1]+=(78-px[j+1])*h;px[j+2]+=(74-px[j+2])*h
}
for(let j=0;j<px.length;j+=4)for(let q=0;q<3;q++)px[j+q]=min(200,px[j+q])// all held well below the breath
// == Gen 36 the sky leans 5°; Gen 46 draws back
let RT=5*deg,rc=cos(RT),rs=sin(RT),rot=(x,y)=>[CLP[0]+(x-CLP[0])*rc-(y-CLP[1])*rs,CLP[1]+(x-CLP[0])*rs+(y-CLP[1])*rc],SS=.74,SA=[470,20],HZ=648,sky=(x,y)=>[SA[0]+(x-SA[0])*SS,SA[1]+(y-SA[1])*SS];
{let src=px.slice(),C=[0,0,0]
for(let y=0;y<=HZ;y++)for(let x=0;x<W;x++){
C[0]=C[1]=C[2]=0
for(let q4=0;q4<4;q4++){// 2x2 samples
let qx=SA[0]+(x+.25+.5*(q4&1)-SA[0])/SS,qy=SA[1]+(y+.25+.5*(q4>>1)-SA[1])/SS,dx=qx-CLP[0],dy=qy-CLP[1]
let sx=min(W-1.01,max(0,CLP[0]+dx*rc+dy*rs-.5)),sy=min(H-1.01,max(0,CLP[1]-dx*rs+dy*rc-.5)),x0=floor(sx),y0=floor(sy),fx=sx-x0,fy=sy-y0,k=(y0*W+x0)*4
for(let q=0;q<3;q++)C[q]+=(src[k+q]*(1-fx)+src[k+4+q]*fx)*(1-fy)+(src[k+4*W+q]*(1-fx)+src[k+4*W+4+q]*fx)*fy
}
let j=(y*W+x)*4;for(let q=0;q<3;q++)px[j+q]=C[q]/4
}}
let n2=(x,y)=>{let i=floor(x),k=floor(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v)
let a=hash(i,k),b=hash(i+1,k),c=hash(i,k+1),d=hash(i+1,k+1)
return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv}// 2D value noise
// == Gen 46 - the ground; frost grains
let FZ=1300,K=4.6,FC=[127,142,166],OLD={x:548,y:656}
let G2S=(gx,gz)=>{let d=100*FZ/gz;return[540+gx*d/100,HZ+d]}
let S2G=(X,Y)=>{let d=Y-HZ;return[(X-540)*100/d,100*FZ/d]}
// a frost grain per cell
let grain=(X,Y,p,sd=0)=>{let d=Y-HZ,gq=(X-540)*100/d/1.1,L=Math.log(d)*100/1.1,ci=floor(gq),cj=floor(L)
if(hash(ci,cj+9001+sd)>=p)return 0
let dx=gq-ci-.3-.4*hash(ci+71+sd,cj),dy=L-cj-.3-.4*hash(ci,cj+5313+sd)
return sf(.32,.1,hypot(dx,dy))*(.3+.7*hash(ci+3+sd,cj+3)**2)}
// Gen 59: the stomp presses a crisp dish
let DC0=[3,429],DR=33// foot; dish
for(let y=HZ;y<H;y++)for(let x=0;x<W;x++){
let X=x+.5,Y=y+.5,d=Y-HZ,j=(y*W+x)*4,[gx,gz]=S2G(X,Y),r=hypot(gx-DC0[0],gz-DC0[1])/DR,m=sf(1,.985,r)
let tw=1-m*(.6+.3*exp(-(((gx-3)/18)**2+((gz-416)/9)**2))),lip=sf(.995,1.01,r)*sf(1.05,1.02,r)*sf(-.2,.6,(DC0[1]-gz)/DR)// its lit front lip
let eo=hypot((X-OLD.x)/132,(Y-OLD.y)/27),g=grain(X,Y,(.2+.4*sf(10,420,d))*tw)*sf(.5,1,eo)*tw// dark frost round the oldest (Gen 49)
let haze=exp(-d/24)*(.4+.6*sf(.3,1,eo)),film=.07*n2(X/2.5,Y/1.7)*sf(0,200,d)*tw,br=.45+.55*sf(0,280,d)
for(let q=0;q<3;q++)px[j+q]=[8,10,14][q]*(.6+.4*sf(0,300,d))*(1-.5*m)+FC[q]*(g*br+film+.9*lip)+[30,36,46][q]*.7*haze
}
PD_(img,0,0)
let BWL={x:OLD.x,y:760,rx:175,ry:46,D:185};// Gen 49-50's bowl
let HOT={x:824,y:1009}// where the coal lay (Gen 39)
// Gen 28: a six-fold frost plate
let plate=(P,x,y,sz,a)=>{
for(let k=0;k<6;k++){
let b=a+k*TAU/6,c=cos(b),d=sin(b)*.9
P.moveTo(x,y);P.lineTo(x+c*sz,y+d*sz)
if(sz>2.2)for(let f of[.4,.68])for(let o of[-1,1]){
let X=x+c*sz*f,Y=y+d*sz*f,e=b+o*TAU/6,l=sz*(.5-.4*f)
P.moveTo(X,Y);P.lineTo(X+cos(e)*l,Y+sin(e)*l*.9)
}
}
};
// == Gen 26 the calf's bed
let CALF
// her curled outline
let CURL=[[[630,1000],[602,1024],[578,1036],[580,1044],[640,1045],[672,1030]],
[[612,984],[626,954],[668,940],[722,942],[768,950],[792,972],[796,1004],[780,1030],[730,1038],[660,1038],[618,1030],[604,1008]],
[[748,1022],[790,1024],[824,1033],[828,1043],[790,1046],[744,1044]]]
let curve=(Q,p)=>{let n=Q.length
p.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2)
for(let k=0;k<n;k++){let a=Q[k],b=Q[(k+1)%n];p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
p.closePath()}
// == Gen 49 kiln, 50 mend: a crazed bowl, an amber pool
let POOL={x:BWL.x-4,y:BWL.y+20,rx:88,ry:14}// Gen 54: sunk lower; 78: lower still
let craze=(X,Y,A,B)=>{
let u=X/A,v=Y/B,iu=floor(u),iv=floor(v);let f1=9,f2=9,c1=0
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){let cu=iu+a,cv=iv+b,du=u-cu-hash(cu,cv+404),dv=v-cv-hash(cu+808,cv),e=hypot(du,dv)
if(e<f1){f2=f1;f1=e;c1=hash(cu+17,cv+29)}else if(e<f2)f2=e}
return[sf(.12,.03,f2-f1),c1]}
let bowlAt=(X,Y)=>{
let B=BWL,dx=(X-B.x)/B.rx,dy=(Y-B.y)/B.ry,e=hypot(dx,dy),ang=atan2(dy,dx),gr=grain(X,Y,.5,707)
let eL=1+.03*(n2(ang*3+4,3)-.5)// a hand-thrown lip
let C,cr
if(e<=eL){
let far=sf(.35,-.85,dy/(e||1)),[cl,cd]=craze(X,Y,8,3.6),rg=0
if(e<.86*eL){// the inner wall; 80: the pool is poured after the tilt
let wm=exp(-hypot((X-POOL.x)/(POOL.rx+24),(Y-POOL.y)/16)),u=X-B.x,v=Y-B.y-2,h=hypot(u/140,v/28)
rg=sf(1.6,.5,abs(h-1)*h/hypot(u/19600,v/784));// 54 tide line; 80: a crisp ring at the old level
C=[12,30,23].map((v,q)=>v*(.7+.5*sf(.86,.3,e))+[110,52,12][q]*.35*wm);cr=.8
}else{// the rolled lip
let p=c01(1-((e/eL-.93)/.07)**2),st=.55+.45*hash(floor((X-B.x+400)/9),11)
let gl=[26,72,48].map(v=>v*(.75+.45*p)),mt=[40,52,50].map((v,q)=>v+FC[q]*.28*gr)
C=gl.map((v,q)=>mt[q]+(v-mt[q])*far)
let rf=far*p*p*p*st*sf(1.1,.2,abs(dx));C=C.map((v,q)=>v+[255,150,58][q]*.06*rf);cr=1
}
let k=cl*cr*(.55+.45*cd);return lit(C.map((v,q)=>(v*=1-.7*k)+([236,226,198][q]-v)*rg),X,Y,cl)
}
let t=(Y-B.y)/B.D,ax=abs(dx);if(t<0)return null
let se=ax**2.6+t**2.6,foot=ax<.3&&t<1.07
if(se>1&&!foot)return null
let gz=.56+.1*(n2(dx*6+11,2)-.5)+.03*sin(dx*13)// the glaze line
if(t<gz&&se<=1){// the outer wall
let[cl,cd]=craze(X,Y,9,6.5),sh=exp(-(((dx+.48)/.09)**2))*(1-.7*t),ed=sf(.8,1,se)*(1-.5*t)
let thick=sf(gz-.08,gz-.01,t);// pooled fat
C=[14,36,27].map((v,q)=>v*(.6+.5*ax*ax)*(1-.35*thick)+[70,104,100][q]*.25*sh+[120,70,30][q]*.22*ed)
let k=cl*(.55+.45*cd);return lit(C.map(v=>v*(1-.6*k)),X,Y,cl)
}
// the unglazed clay below
return[58,48,40].map((v,q)=>v*(.55+.35*ax+.2*gr)*(1-.4*sf(.8,1.07,t))+FC[q]*.18*gr)
}
// == Gen 51 - the root walks the crazing
let amber=(pe,u)=>{let g=pow(1-pe*pe,.7),hl=sf(.3,.9,u)*sf(1,.8,pe),C=[22+28*g,8+12*g,1+2*g].map((v,q)=>v+([96,46,10][q]-v)*.25*hl)// 51
if(u<0)C=C.map(v=>v*(1-.45*sf(.6,1,pe)));let a=c01((1-pe)*7+.1);return C.map((v,q)=>v*a+[10,24,18][q]*(1-a))}
let crz=(X,Y)=>craze(X,Y,...(hypot((X-BWL.x)/BWL.rx,(Y-BWL.y)/BWL.ry)<=1?[8,3.6]:[9,6.5]))[0]
let dense=Q=>{let G=[];for(let k=1;k<Q.length;k++){let a=Q[k-1],b=Q[k],n=ceil(hypot(b[0]-a[0],b[1]-a[1]))
for(let i=0;i<n;i++)G.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])}G.push(Q[Q.length-1]);return G}
let RGd=dense([[583.5,718.5],[596,727],[622,740],[662,750],[700,757],[719,770],[714,796],[692,822],[652,840],[602,850],[548,854],[510,855],[500,866],[512,890],[534,918],[546,944],[549,958]]),ROOT=[];{let p=RGd[0].slice()
for(let i=0;i<RGd.length;i++){let g=RGd[min(i+1,RGd.length-1)],t=RGd[min(i+5,RGd.length-1)],dl=hypot(t[0]-p[0],t[1]-p[1])||1,ux=(t[0]-p[0])/dl,uy=(t[1]-p[1])/dl
let best=g,bs=-1e9
for(let o of[-1.2,-.6,0,.6,1.2]){let c=[p[0]+ux-uy*o,p[1]+uy+ux*o],dv=hypot(c[0]-g[0],c[1]-g[1]),sc=(c[1]<860?crz(...c):0)-.05*dv*dv;if(sc>bs){bs=sc;best=c}}
p=best;ROOT.push(p)}}
let RL=ROOT.length,RI=k=>.05+.5*exp(-9*k/RL)// Gen 52: dim
// the dead crack: dark, unlit
let DC=[[437,797],[443,806],[441,814],[449,822],[454,833],[452,840],[461,846],[470,852],[478,855],[485,861]],RX0=floor(BWL.x-BWL.rx*1.05),RY0=floor(BWL.y-BWL.ry*1.1),RW=ceil(BWL.rx*2.1)+2,RH=ceil(BWL.ry*1.1+BWL.D*1.08)+2,RF=FA(RW*RH),stamp=(X,Y,r,f)=>{for(let y=max(0,floor(Y-r-RY0));y<=min(RH-1,ceil(Y+r-RY0));y++)for(let x=max(0,floor(X-r-RX0));x<=min(RW-1,ceil(X+r-RX0));x++){
let i=y*RW+x;RF[i]=f(RF[i],hypot(x+RX0+.5-X,y+RY0+.5-Y))}}
ROOT.forEach(([X,Y],k)=>{let I=RI(k);stamp(X,Y,9,(v,d)=>max(v,I*sf(9,3,d)))})
for(let[X,Y]of dense(DC))stamp(X,Y,12,(v,d)=>v*sf(4,12,d))// the glow never reaches it
let lit=(C,X,Y,cl)=>{let x=floor(X)-RX0,y=floor(Y)-RY0,g=x<0||y<0||x>=RW||y>=RH?0:RF[y*RW+x];if(!g)return C
let a=g*(.1+.9*cl);return C.map((v,q)=>v*(1-.3*a)+[190,232,66][q]*a)};// craze lines catch
{
FS('rgba(2,3,5,.75)');EL(BWL.x,BWL.y+BWL.D+10,BWL.rx*.62,12,0)// its shadow on the frost
let x0=floor(BWL.x-BWL.rx*1.05),x1=ceil(BWL.x+BWL.rx*1.05),y0=floor(BWL.y-BWL.ry*1.1),y1=ceil(BWL.y+BWL.D*1.08),bw=x1-x0+1,bh=y1-y0+1,sd=GD(x0,y0,bw,bh),dd=sd.data
for(let yy=0;yy<bh;yy++)for(let xx=0;xx<bw;xx++){
let A=[0,0,0];let cv=0
for(let s=0;s<9;s++){let r=bowlAt(x0+xx+(s%3+.5)/3,y0+yy+(floor(s/3)+.5)/3);if(!r)continue
for(let q=0;q<3;q++)A[q]+=r[q];cv++}
if(!cv)continue;let j=(yy*bw+xx)*4
for(let q=0;q<3;q++)dd[j+q]=dd[j+q]*(1-cv/9)+A[q]/9
}
PD_(sd,x0,y0)
}
let crest=x=>BWL.y-.93*BWL.ry*sqrt(max(0,1-((x-BWL.x)/(.93*BWL.rx))**2));// the far lip's crest
let SEED=[BWL.x+.5*BWL.rx,crest(BWL.x+.5*BWL.rx)];// the widest crack
SV();LJ('round');$.lineJoin='round';
{// the widest crack
let P=[];for(let u=-52;u<=56;u+=6)P.push([SEED[0]+u,crest(SEED[0]+u)+1.6*(hash(u+60,5)-.5)])
let Q=[[4,0],[9,7],[13,12],[16,19],[22,25],[25,33]].map(([u,v])=>[SEED[0]+u,SEED[1]+v])
for(let[L,c,w,o]of[[P,'rgba(150,205,170,.4)',.8,1.4],[Q,'rgba(150,205,170,.3)',.7,1.2],[P,'rgb(3,7,5)',2.2,0],[Q,'rgb(3,7,5)',1.6,0]]){
SW(c,w);PLN(L,o);ST()}
}
let DD=dense(DC),GAPW=24;// Gen 56: the tick widened
{// Gen 51: the dead crack
// Gen 54: its width varies
let Q=[[449,822],[439,831],[434,842]],wC=s=>max(.75+2.6*(1-sf(26,38,s)),s>71&&s<87?4.4*sin(PI*(s-71)/16):0)
for(let[L,c,w,o]of[[DC,'rgba(150,205,170,.3)',.8,1.5],[Q,'rgba(150,205,170,.16)',.6,1.2],[Q,'rgb(2,5,4)',.8,0]]){
SW(c,w);PLN(L,o);ST()}
$.strokeStyle='rgb(2,5,4)';for(let k=1;k<DD.length;k++){LW(wC(k));BM(...DD[k-1]);LI(...DD[k]);ST()}
}
let INK='rgb(3,3,4)';
// 75: the green hooks cut
{// the calf on the far rim
let s=.48,M=([x,y])=>[392+(x-578)*s,724+(y-1046)*s*.92],H0=[503,686.5],aim=51*deg// Gen 60: settled; 74: head lowered; 80: chin lower
let Rh=([u,v])=>[H0[0]+u*cos(aim)-v*sin(aim),H0[1]+u*sin(aim)+v*cos(aim)],lift=(x,y)=>y<990?7*exp(-(((x-715)/60)**2)):0
let O=A=>A.map(([a,b])=>[H0[0]+3+(a-3)*.978+(b+3)*.208,H0[1]-3-(a-3)*.208+(b+3)*.978]),EP=O([[-2,-2],[-5,-12],[-1,-24],[12,-34],[18,-24],[15,-11],[7,-3]]),EI=O([[5,-6],[6,-14],[9,-23],[14,-29],[15,-21],[13,-11],[9,-6]])// 81: ear to seedling
let pth=(P,sm)=>{let p=new Path2D();if(sm)curve(P,p);else{p.moveTo(...P[0]);P.slice(1).forEach(q=>p.lineTo(...q));p.closePath()}return p}
let S=[pth(CURL[0].map(M),1),pth(CURL[1].map(([x,y])=>M([x,y-lift(x,y)])),1),pth(CURL[2].map(M),1),
pth([M([738,950]),[487,679],Rh([-3,-6]),Rh([5,6]),M([800,1004])],1),// the neck
pth([[-5,-7],[8,-9],[18,-7],[26,-3],[29,1],[27,5],[14,7],[2,8],[-6,3]].map(Rh),1),// the head
pth(EP,1)]// 79: the ear, raised
// Gen 55: pure black
FS(INK);S.forEach(p=>$.fill(p))
CALF={S,EP,EI,E:Rh([9,-2.4])};// the eye, open: one glint only
}
RS();
// == Gen 34 - the cold hook's rime
{
SV();$.setTransform(SS,0,0,SS,SA[0]*(1-SS),SA[1]*(1-SS));
[DEAF.x,DEAF.y]=rot(DEAF.x,DEAF.y)// Gen 36: it leans
let TP=DEAF.P.map(p=>rot(...p)),ci=floor(TP.length*.45),[X,Y]=TP[ci],ts=atan2(TP[ci+1][1]-TP[ci-1][1],TP[ci+1][0]-TP[ci-1][0])
$.globalAlpha=emDim(DEAF.x,DEAF.y,HOT.x,HOT.y)// Gen 41: its rime dims with the ring
let bare=(x,y)=>hypot(x-X,y-Y)<8// Gen 37: bare
let cr=(i,j)=>hash(i*7+3,j+977),NP=new Path2D(),R0=DEAF.R*.95
SW('rgba(176,198,226,.3)',3);BG();TP.forEach(p=>bare(...p)?MV(...p):LI(...p));ST();// a thin coat
SW('rgba(210,226,250,.6)',.6);BG();$.arc(DEAF.x,DEAF.y,R0,0,TAU);ST()
for(let k=0;k<44;k++){let a=k*TAU/44+.1*cr(k,1),b=a+(cr(k,3)-.5)*.7,l=1.5+3.5*cr(k,2),x0=DEAF.x+cos(a)*R0,y0=DEAF.y+sin(a)*R0
NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l)}
for(let k=2;k<TP.length-1;k+=3){let t=atan2(TP[k+1][1]-TP[k-1][1],TP[k+1][0]-TP[k-1][0])
for(let s of[-1,1]){let b=t+s*(1.25+.5*(cr(k,s+5)-.5)),l=1.2+3*cr(k,s+8),x0=TP[k][0]-sin(t)*s*1.8,y0=TP[k][1]+cos(t)*s*1.8
if(!bare(x0,y0)){NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l)}}}
for(let k=0;k<4;k++){let a=-2.2+1.1*k;plate(NP,DEAF.x+cos(a)*(R0+1),DEAF.y+sin(a)*(R0+1),2.2+.6*cr(k,11),cr(k,12)*TAU)}
SW('rgba(224,238,255,.55)',.65);$.stroke(NP)
FS('rgba(3,3,4,.9)');EL(X,Y,5,7,ts);// the bare patch
SW('rgba(120,124,132,.5)',.6);BG();$.ellipse(X,Y,2.6,4.8,ts,.4,2.2);ST();// a faint dent in the stem
RS()
}
// == Gen 55-57: two pools, a seam
{
let E=sky(...rot(pxX+.5,pxY+.5)),[X0,Y0]=DD[86],Y1=Y0+13+GAPW,YM=(Y0+Y1)/2,B0=Y0-39,BD=[X0+2,YM-7]// the bead
let SM=YM+5.5,SP=[X0-1.6,Y1-6];// the seam's line; the stub's pool
let id=GD(0,0,W,H),P=id.data,CL=[.59,.73,.91],WM=[1,.62,.3]
for(let y=0;y<H;y++){let Y=y+.5,g=sf(HZ-6,HZ+30,Y),air=1-sf(520,630,Y),o=(.48+.08*g)*(1-.5*air),dy=Y-SM,up=sf(-2,-4,dy),dn=sf(2,4,dy),sv=sf(4,1.8,abs(dy))
for(let x=0;x<W;x++){let X=x+.5,j=(y*W+x)*4,d=hypot(X-E[0],Y-E[1])
let b=up*exp(-((X-BD[0])**2+(Y-BD[1])**2)/170),s=dn*exp(-((X-SP[0])**2+(Y-SP[1])**2)/120),sm=1-.8*sv*sf(36,22,abs(X-X0))// pools; the seam
let k=o*sm*(1+2*b+2.4*s),hz=4*exp(-d*d/60)// the eye, dimmed
for(let q=0;q<3;q++)P[j+q]=min(255,P[j+q]*k+CL[q]*(hz+7*b)+WM[q]*9*s)}}
PD_(id,0,0)
// == Gen 62 - drag & stamp
let SG=[-86,410],[SX,SY]=G2S(...SG),gk=SY-HZ,gs=gk/74;// Gen 63: larger
{let im=GD(0,860,560,110),P=im.data// pleats
for(let y=860;y<970;y++)for(let x=0;x<560;x++){let X=x+.5,Y=y+.5,[gx,gz]=S2G(X,Y),a=gx-SG[0],b=gz-SG[1],r=hypot(a,b),j=((y-860)*560+x)*4;if(bowlAt(X,Y))continue
let q=1-2*abs((atan2(b,a)*10.2+.8*n2(r/9,3)+40)%1-.5),s=((1.9*q**(2+12*exp(-r/22))-.45)*exp(-r/80)+.3*sin(r*.55)*sf(10,30,r)*exp(-r/60))*sf(-30,-58,gx)*sf(7,12,r)
for(let q=0;q<3;q++)P[j+q]=P[j+q]*(1+.8*s)+FC[q]*(.2*s+.4*max(0,s)**2)}
PD_(im,0,860)}
// == Gen 63 - a power-law avalanche of cracks
let CK=F32(),cr=mk(0x5eed63),par=()=>min(1500,8*(1-cr())**-.87);let NC=0
let ink=(P,w)=>{for(let k=1;k<P.length;k++){let[a,b]=P[k-1],[c,d]=P[k],n=ceil(hypot(c-a,d-b)*2)
for(let i=0;i<n;i++){let x=a+(c-a)*i/n,y=b+(d-b)*i/n,v=w(k/P.length,x,y)/2+.5
for(let Y=max(0,floor(y-v));Y<=min(H-1,y+v);Y++)for(let X=max(0,floor(x-v));X<=min(W-1,x+v);X++){let e=v-hypot(X+.5-x,Y+.5-y),i=Y*W+X;if(e>0)CK[i]=max(CK[i],min(1,e))}}}}
let grow=(gx,gz,h,L,dp)=>{let P=[G2S(gx,gz)],h0=h;NC++
for(let s=0;s<L;s+=2){h+=(cr()-.5)*.5+(h0-h)*.1;let st=2/hypot(cos(h)*1300/gz,sin(h)*13e4/gz/gz);gx+=cos(h)*st;gz+=sin(h)*st;let p=G2S(gx,gz)
if(gz<50||p[0]<-3||p[0]>W+3||p[1]<HZ+1||p[1]>H||p[1]>970&&p[0]>248&&p[0]<848)break;P.push(p)
if(dp<5&&NC<2e3&&cr()<.05)grow(gx,gz,h+(cr()<.5?-1:1)*(.35+.7*cr()),min(.85*(L-s),3*par()),dp+1)}
let f=(L/1500)**.6;ink(P,(t,x,y)=>(1.1+2.6*f)*(1-.7*t)*min(1.2,(y-HZ)/317+.15))}
for(let k=0;k<72;k++){let a=(k+cr())*TAU/72;grow(...S2G(SX+3*gs+cos(a)*42,SY-3+sin(a)*15),-a,120+6*par(),0)}
// 77: the hairline cut
{let im=GD(0,0,W,H),P=im.data;for(let i=0;i<N2;i++){let m=CK[i],x=i%W,y=(i-x)/W;if(!m||y>700&&y<960&&x>368&&x<730&&bowlAt(x+.5,y+.5))continue
for(let q=0;q<3;q++)P[i*4+q]*=1-m}PD_(im,0,0)}
{// the lip, sharp points
let LP=[];for(let k=0;k<=720;k++){let th=atan2((BD[1]-BWL.y)/BWL.ry,(BD[0]-BWL.x)/BWL.rx)+k*TAU/720,eL=.99*(1+.03*(n2(th*3+4,3)-.5));LP.push([BWL.x+eL*BWL.rx*cos(th),BWL.y+eL*BWL.ry*sin(th)])}
SW('rgb(124,130,140)',1.1);BG();LP.forEach((p,k)=>k?LI(...p):MV(...p));ST()
let KR=21;let s=0,nx=0,u=0;for(let k=1;k<LP.length;k++){s+=hypot(LP[k][0]-LP[k-1][0],LP[k][1]-LP[k-1][1]);if(s<nx)continue
let[x,y]=LP[k].map(round);FS('rgb(150,160,178)');FR(x-3,y,6,1);FR(x,y-2,1,4)
FS('rgb(212,222,238)');FR(x-1,y,2,1);FR(x,y-1,1,2);nx+=KR*[1,2.2,1.4][u++%3]}}
// the calf's backlit edge
SV();BG();$.rect(380,703,150,40);$.clip();SW('rgba(226,236,252,.75)',1.7);CALF.S.forEach(p=>$.stroke(p));RS()
SV();$.translate(1,.8);SW('rgba(255,184,110,.85)',1.3);CALF.S.forEach(p=>$.stroke(p));RS()// Gen 60: lamplit edge
// the calf, black, one eye-glint
FS(INK);CALF.S.forEach(p=>$.fill(p));let[ex,ey]=CALF.E
FS('#0a0808');EL(ex,ey,1.6,1.25,40*deg);FS('#e2ecfc');AR(ex-.45,ey-.45,.62);
// Gen 58: cold stars in the eye
for(let k=0;k<6;k++){let a=k*TAU/6+1.9*hash(k,58),r=24+62*hash(k,59),v=150+90*hash(k,60)|0,z=k<2?2:1
$.fillStyle=`rgb(${v-16},${v-5},${v+20})`;FR(round(E[0]+cos(a)*r),round(E[1]+sin(a)*r*.9),z,z)}
}
// == Gen 64 - fog under the lid
{let im=GD(0,0,W,H),P=im.data,S=P.slice(),T=589,Y0=948,B=F32()
for(let y=1;y<712;y++)for(let x=1;x<W-1;x++){let i=y*W+x,j=4*i
if(y<T-2)for(let c=0;c<3;c++)P[j+c]=1.8*S[j+c]-.2*(S[j+c-4]+S[j+c+4]+S[j+c-4*W]+S[j+c+4*W]);// above the lid, crisper
else if(y>T-9)for(let v=-6;v<=6;v+=2)for(let u=-6;u<=6;u+=2){let k=4*((y+v)*W+min(W-1,max(0,x+u)));B[i]+=(S[k]+S[k+1]+S[k+2])/147}}
for(let y=T-8;y<712;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,i=y*W+x,a=sf(T-1.5,T+1.5,Y)*(1-.4*sf(T+2,650,Y))*sf(710,650,Y)*exp(-(((X-560)/470)**2))*(.85+.3*n2(X/40,Y/8)),w=exp(-(((X-600)/120)**2))*sf(605,690,Y)// flat; warm near the plume
if(x<535&&y>662&&S[4*i]==3&&S[4*i+2]==4)continue// the calf in front
for(let c=0;c<3;c++){let v=P[4*i+c]+(B[i]-P[4*i+c])*min(1,1.5*a);P[4*i+c]=v+([40,43,50][c]+[50,28,8][c]*w-v)*.5*a}}
for(let y=T;y<Y0;y++){let Y=y+.5,u=(Y0-Y)/(Y0-T),xc=596+4*sf(Y0,Y0-60,Y)+2*sin(Y*.05)+1.2*sin(Y*.13+1),hw=7+3*u+260*sf(670,T,Y)**2,// lit from below
A=(.45-.3*u)*sf(Y0,Y0-8,Y)*(1-.3*sf(660,T,Y)),C=[214,118,48].map((v,c)=>v+([116,120,128][c]-v)*sf(0,.55,u))
for(let x=max(0,floor(xc-hw*2.5));x<min(W,xc+hw*2.5);x++){let d=(x+.5-xc)/hw,a=A*exp(-d*d)*(.7+.6*n2(x/5,Y/16)),j=(y*W+x)*4;for(let c=0;c<3;c++)P[j+c]+=(C[c]-P[j+c])*a}}
PD_(im,0,0)}
// == Gen 65 - one slack loop
{SV();LJ('round');$.lineJoin='round'
// == the down feather
let fea=(x,y,s,rot,C,al,rime)=>{let r=mk(65065),B=[];SV();$.translate(x,y);$.rotate(rot);$.globalAlpha=al
for(let k=0;k<54;k++){let f=.15+.85*r(),a=r()*TAU,b=a+(r()-.5)*1.8,l=(4+7*r())*s,by=-7*s*f;// loose barbs
B.push([0,by,cos(a)*l*.5+cos(b)*l*.25,by+sin(a)*l*.5+sin(b)*l*.25,cos(a)*l,by+sin(a)*l*.9,a])}
for(let[c,w,dy]of[[C,.8,0]]){$.strokeStyle=c
for(let[a,b,c1,d,e,g,h]of B){LW(w*s**.4);BM(a,b+dy);QC(c1,d+dy,e,g+dy);ST()
LW(.45*s**.4);for(let t of[.4,.65,.85]){let X=c1+(e-c1)*t,Y=d+(g-d)*t+dy;for(let o of[-.9,.9]){BM(X,Y);LI(X+cos(h+o)*1.8*s,Y+sin(h+o)*1.8*s)}}ST()}}
SW(C,1.3*s**.6);BM(0,0);QC(.6*s,-4*s,0,-7*s);ST()// the tiny quill
if(rime){let NP=new Path2D();B.forEach(([,,,,e,g],k)=>{if(k%2)plate(NP,e,g,1.4+.9*(k%3),k)});SW('rgba(236,246,255,.85)',.5);$.stroke(NP)
FS('rgba(240,248,255,.8)');B.forEach(([,,,,e,g],k)=>{if(k%3==1)AR(e,g,.55)})}
RS()}
var halo=(x,y,r,c,a)=>{let g=RGr(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);GCO('lighter');FS(g);AR(x,y,r);GSO()}
// == Gen 66 - birth and mate
let F=[594,906],E=sky(...rot(pxX+.5,pxY+.5)),dl=hypot(E[0]-F[0],E[1]-F[1]),u=[(E[0]-F[0])/dl,(E[1]-F[1])/dl],v=[-u[1],u[0]],p=18// on to the eye
let K=[F[0]+u[0]*282,F[1]+u[1]*282],at=(i,j)=>[K[0]+p*(v[0]*i+u[0]*j),K[1]+p*(v[1]*i+u[1]*j)]// the board
// == Gen 67 - the ghosts become one flight
// == Gen 68 - an even pulse onto the heart
var cr2=(P,n)=>{let Q=[];for(let i=0;i<P.length-1;i++){let[a,b,c,d]=[P[max(0,i-1)],P[i],P[i+1],P[min(P.length-1,i+2)]]// catmull-rom
for(let k=0;k<n;k++){let t=k/n,t2=t*t,t3=t2*t;Q.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}Q.push(P[P.length-1]);return Q}
let H=[E[0]+12,E[1]+15],S0=at(0,2);var BQ=S0;let FL=cr2([S0,[628,500],[664,330],[628,150],[520,62],[360,34],[210,70],[128,190],[172,292],[290,356],[400,400],H],60)// on to the feather
let L=[0];for(let i=1;i<FL.length;i++)L.push(L[i-1]+hypot(FL[i][0]-FL[i-1][0],FL[i][1]-FL[i-1][1]))
let ia=0;FL.forEach((q,i)=>{if(q[1]<FL[ia][1])ia=i});let LA=L[ia],LT=L[L.length-1],YA=FL[ia][1],D=16,L9=LT-10*D// the apex; the last ten beats
let sp=s=>s<LA?11+23*sf(0,1,s/LA)**1.5:8.5+25.5*(1-(s-LA)/(L9-LA))**1.7// wide at top, crowding below
let pAt=s=>{let i=0;while(i<FL.length-2&&L[i+1]<s)i++;let f=c01((s-L[i])/(L[i+1]-L[i]||1));return[FL[i][0]+(FL[i+1][0]-FL[i][0])*f,FL[i][1]+(FL[i+1][1]-FL[i][1])*f]}
// the count, in tens
let CU=[0];for(let s=1;s<=L9;s++)CU.push(CU[s-1]+1/sp(s));let T=CU[CU.length-1],NI=10*round(T/10),J=mk(68068),SA=[]
for(let k=0,s=0;k<NI;k++){let g=k*T/(NI-1);while(s<CU.length-1&&CU[s+1]<g)s++;SA.push(s>LA&&k<NI-1?s+(J()-.5)*.75*sp(s):s)}
for(let j=1;j<11;j++)SA.push(L9+j*D);let DOT=SA.map(pAt);
// == Gen 69 - the staircase
let BT=DOT.slice(NI),H0=H[0],BY=BT.map(([,y],k)=>y+11+6*k),FY=BY[9],NP=new Path2D();// the floor
NP.moveTo(...BT[0]);BT.forEach(q=>NP.lineTo(...q));NP.lineTo(H0,FY);for(let k=8;k>=0;k--){NP.lineTo(BT[k+1][0],BY[k]);NP.lineTo(BT[k][0],BY[k])}NP.closePath()
// blue light, cut hard
SV();$.clip(NP);GCO('lighter');{let g=RGr(H0,FY-14,0,H0,FY-14,175);g.addColorStop(0,'rgba(214,234,255,.78)');g.addColorStop(.45,'rgba(140,182,236,.4)');g.addColorStop(1,'rgba(90,130,200,.04)');FS(g);FR(BT[0][0]-2,BT[0][1]-30,H0-BT[0][0]+4,FY-BT[0][1]+40)}
GSO();SW('rgba(200,218,240,.13)',.5);BG();for(let t=BT[0][0]-90;t<H0+4;t+=6){MV(t,BT[0][1]-20);LI(t+90,BT[0][1]+70);MV(t+90,BT[0][1]-20);LI(t,BT[0][1]+70)}ST();RS()// fine mesh
// == Gen 70 - the regulator
let RL=80,PV=[H0+64+sin(.2)*RL,H[1]-35-cos(.2)*RL],BC=[PV[0]-sin(.2)*RL,PV[1]+cos(.2)*RL],BE=[BC[0]+8*cos(.2),BC[1]+8*sin(.2)]// the pivot; the bar; its tip
let bv=[BC[0]-H0,BC[1]-H[1]],bn=hypot(...bv)/D,C3=[1,2,3].map(k=>[H0+bv[0]*k/bn,H[1]+bv[1]*k/bn])// three dots at the beat
let sG=0;while(pAt(sG)[1]>H[1]+14)sG++;let G=pAt(sG),sT=sG+8*D;// the pallet gate
LJ('round');for(let k=0;k<9;k++){SW('rgba(214,206,190,.42)',.8);BM(BT[k][0],BT[k][1]+5);LI(BT[k][0],BY[k]);ST()}// the hangers
LJ('butt');SW('rgba(16,10,6,.6)',3);BG();MV(BT[0][0],BY[0]);for(let k=0;k<9;k++){LI(BT[k+1][0],BY[k]);LI(BT[k+1][0],BY[k+1])}LI(BC[0],FY);ST()
SW('rgba(232,236,242,.8)',1.1);ST();// the stairs
SW('rgba(214,224,240,.45)',.7);BG();C3.forEach(([x],k)=>{MV(x-6,FY-8);LI(x-6,FY-2);LI(x+6,FY-2);if(k<2)LI(x+6,FY-8)});ST();// empty slots, the last open-ended
LJ('round');SW('rgba(232,226,212,.6)',.9);BM(H0,H[1]+10);QC(H0+3,FY-22,H0+15,FY-13);ST();BM(H0+15,FY-13);LI(H0+13,FY-5);MV(H0+15,FY-13);LI(H0+22,FY-7);ST()// the tenth hanger, slack
// the spill
let RN=[H0,H[1]+6],RC=[(H0+G[0])/2,(RN[1]+G[1])/2+6]
SV();BG();$.rect(H0,0,500,1080);$.clip();halo(H0,RN[1],16,'170,205,255',.35);RS()
SW('rgba(140,182,236,.22)',4);BM(...RN);QC(...RC,...G);ST();SW('rgba(214,234,255,.9)',1.1);ST()
// trapeze; hairspring; pallet
let trap=a=>{let d=[-sin(a),cos(a)],c=[PV[0]+d[0]*RL,PV[1]+d[1]*RL],e=[cos(a)*8,sin(a)*8]
SW('rgba(214,206,190,.55)',.8);BG();[-1,1].forEach(s=>{MV(c[0]+s*e[0],c[1]+s*e[1]);LI(c[0]+s*e[0]-d[0]*RL,c[1]+s*e[1]-d[1]*RL)});ST()
SW('rgba(16,10,6,.8)',5);BM(c[0]-e[0],c[1]-e[1]);LI(c[0]+e[0],c[1]+e[1]);ST();SW('rgb(236,228,210)',2.6);ST()}
trap(.2)
SW('rgba(16,10,6,.8)',3);BM(...BE);LI(...G);ST();SW('rgb(236,228,210)',1.2);ST()
SW('rgba(244,248,255,.95)',.55);BG();for(let t=0;t<8*PI;t+=.08){let r=1+.34*t;LI(PV[0]+cos(t)*r,PV[1]+sin(t)*r)}ST();FS('#fff');AR(...PV,1)
// the blue ghost under the landing
SV();BG();$.rect(0,0,H0,1080);$.clip();halo(...H,78,'120,160,220',.14);RS();fea(E[0],E[1]+15,3.45,1.5,'rgb(140,180,232)',.5,1)
// the flight; ten beats
halo(FL[ia][0],YA+30,170,'255,226,180',.018);halo(...H,34,'255,240,214',.09)
let dt=(x,y,b,r,m=1)=>{FS('rgba(16,10,6,.7)');AR(x,y,r+1.8)
FS(`rgb(${[204+51*b,198+50*b,184+46*b].map(v=>round(v*m))})`);AR(x,y,r);FS(`rgba(255,250,236,${(.5+.4*b)*m*m})`);AR(x-.3*r,y-.3*r,.4*r);if(b>.6)halo(x,y,r*4,'255,236,200',.18*b*m)}
let GV=(x,y,d=hypot(x-S0[0],y-S0[1]))=>(.28+.34*sf(40,560,d))*(.5+.5*sf(215,180,d))// 73, 74: the ring's light given away
DOT.forEach(([x,y],k)=>{if(k<NI&&SA[k]<sT+6)return;let b=k<NI?sf(S0[1],YA,y):1;dt(x,y,b,(2.3+2.2*b)*((k+1)%10?1:k>NI?2:1.5),GV(x,y))});// the column's dots are water now
// the three dots, as beats
C3.forEach(([x,y])=>dt(x,y,1,4.5,GV(x,y)))
// == Gen 71 - tears burn as stars
{let s1=sG+8*D,NS=round((s1-16)/20)
for(let k=0;k<=NS;k++){let w=k/NS,[x,y]=pAt(s1-(s1-16)*w),r=5.2-3.8*w,M=(a,b,f)=>a.map((v,q)=>round(v+(b[q]-v)*f)),c=(w<.5?M([226,224,214],[226,194,114],2*w):M([226,194,114],[176,50,24],2*w-1)).join()
TD.push([x,y,r]);halo(x,y,r*4,c,.26-.12*w);FS(`rgb(${c})`);AR(x,y,r);if(w<.6){FS('rgba(255,255,255,.5)');AR(x,y,r*.45*(1-w))}}}
// == the weir
{let[x,y]=S0,P=t=>[x-u[0]*t,y-u[1]*t];halo(x,y,44,'170,205,255',.25)
BG();$.ellipse(x,y,30,9,0,0,PI);$.ellipse(x,y+.5,25,4,0,PI,0,true);$.closePath();FS('rgb(18,22,28)');$.fill()
SW('rgba(196,218,246,.75)',.8);BG();$.ellipse(x,y,30,9,0,.1,PI-.1);ST()
FS('rgb(196,224,255)');EL(x,y,25,3.6);FS('rgba(248,252,255,.6)');EL(x-5,y-1,11,1.1)
// Gen 71: a curl of smoke
SV();LJ('round');let o=[x-2,y-4];for(let i=1;i<=80;i++){let t=i/80,p=t<.8?[x-2-16*t+6*sin(7*t)*t,y-4-90*t]:[o[0]-.9*cos((t-.8)*20),o[1]-.9*sin((t-.8)*20)]
SW(`rgba(178,178,184,${.34-.2*t})`,1-.5*t);BM(...o);LI(...p);ST();o=p}RS();
// bands at the rim
[[22,'214,234,255'],[17,'236,228,210'],[20,'190,212,240'],[15,'236,228,210']].forEach(([l,c],k)=>{FS(`rgba(${c},.75)`);FR(583+(k%2),715.5-k*2.9,l,1.5)})}
RS()}
// the origin flaw, still the lamp
FS('#2c2824');// Gen 56: the lamp's eye dimmed
{let[a,b]=sky(...rot(pxX+.5,pxY+.5));FR(floor(a),floor(b),1,1)}// Gen 36, 46: leaned, drawn back
// == Gen 72 - the lift
{let im=GD(0,0,W,H),S=im.data.slice(),P=im.data,AX=560,sc=y=>.67+.33*sf(480,640,y),FY=[42],IY=FA(2*H)
for(let y=0;y<H;y++)FY.push(FY[y]+sc(y+.5))
for(let r=0,k=0;r<2*H;r++){let Y=r/2+.25;while(k<H-1&&FY[k+1]<=Y)k++;IY[r]=Y<FY[0]?-1:k+min(1,(Y-FY[k])/(FY[k+1]-FY[k]))}
let smp=(x,y,q)=>{x=min(W-1.01,max(0,x-.5));y=min(H-1.01,max(0,y-.5));let a=floor(x),b=floor(y),f=x-a,g=y-b,k=(b*W+a)*4+q;return(S[k]*(1-f)+S[k+4]*f)*(1-g)+(S[k+4*W]*(1-f)+S[k+4*W+4]*f)*g}
for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){let j=(Y*W+X)*4,c=[0,0,0]
for(let q=0;q<4;q++){let y=IY[2*Y+(q>>1)];if(y<0)continue;let x=AX+(X+.25+.5*(q&1)-AX)/sc(y);for(let e=0;e<3;e++)c[e]+=smp(x,y,e)}
for(let e=0;e<3;e++)P[j+e]=c[e]/4}
PD_(im,0,0)
let MP=(x,y)=>{let k=floor(y);return[AX+(x-AX)*sc(y),FY[k]+(y-k)*(FY[k+1]-FY[k])]},DY=FY[900]-900,GY=round(958+DY),BW=(x,y)=>FMK[floor(y)*W+floor(x)]>.5
let TM=TD.map(([x,y,r])=>[...MP(x,y),r*sc(y)]),PT=TM.slice(1).reduce((t,p,k)=>t+hypot(p[0]-TM[k][0],p[1]-TM[k][1]),0)/(TM.length-1),PR=TM[TM.length>>1][2]// 76: its pitch, its dot
// == Gen 80 - the tilt: bowl and calf lean 8° on the left foot
let TLT=8*deg,tc=cos(TLT),ts=sin(TLT),PVt=[BWL.x-.3*BWL.rx,BWL.y+1.07*BWL.D+DY],RO=([x,y],s=ts,a=x-PVt[0],b=y-PVt[1])=>[PVt[0]+a*tc+b*s,PVt[1]-a*s+b*tc],RTt=()=>{$.translate(...PVt);$.rotate(-TLT);$.translate(-PVt[0],-PVt[1])}
let FMK=F32(),PCl=RO([BWL.x-15,BWL.y+DY+29])// the pool, slid calfward
{let X0=330,Y0=480,RW=440,RH=360,N=RW*RH,S=GD(0,0,W,H),D=S.data,P=D.slice(),M=FA(N),Q=FA(N),L=[],R=[]
FS('#000');FR(X0,Y0,RW,RH);SV();$.translate(0,DY);FS('#fff');SW('#fff',14);CALF.S.forEach(p=>{$.fill(p);$.stroke(p)});RS()
let C=GD(X0,Y0,RW,RH).data,bl=(A,x,y,f,w=RW)=>{let a=floor(x),b=floor(y),u=x-a,v=y-b,g=(i,j)=>f(A,(b+j)*w+a+i);return(g(0,0)*(1-u)+g(1,0)*u)*(1-v)+(g(0,1)*(1-u)+g(1,1)*u)*v}
for(let i=0;i<N;i++){let X=X0+i%RW+.5,Y=Y0+floor(i/RW)+.5-DY,dx=(X-BWL.x)/BWL.rx,t=(Y-BWL.y)/BWL.D,ax=abs(dx)// what moves
M[i]=C[4*i]>9||hypot(dx,(Y-BWL.y)/BWL.ry)<1.03||t>0&&(ax**2.6+t**2.6<1||ax<.3&&t<1.07)}
for(let i=2*RW;i<N-2*RW;i++){let v=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)v+=M[i+b*RW+a];Q[i]=min(1,v/10)}// grown, softened
for(let y=0;y<RH;y++){let z=-1e3;for(let x=0;x<RW;x++){if(!Q[y*RW+x])z=x;L[x]=z}z=1e4;for(let x=RW;x--;){if(!Q[y*RW+x])z=x;R[x]=z}
for(let x=0;x<RW;x++){let X=X0+x+.5,Y=Y0+y+.5,[sx,sy]=RO([X,Y],-ts),i=y*RW+x,j=4*((Y0+y)*W+X0+x),rx=sx-X0-.5,ry=sy-Y0-.5
let ms=rx<0||ry<0||rx>RW-2||ry>RH-2?0:bl(Q,rx,ry,(A,k)=>A[k]),mo=Q[i],fj=j+8*((x-L[x]<R[x]-x?L[x]:R[x])-x)// bared: mirrored
let e=hypot((sx-BWL.x)/BWL.rx,(sy-DY-BWL.y)/BWL.ry),pe=hypot((X-PCl[0])/86,(Y-PCl[1])/12),u=(PCl[1]-Y)/12,cv=ms*sf(.86,.835,e)*c01((1-pe)*12+.5),pc=amber(min(pe,.999),u),ed=exp(-((((1-pe)*12-1.1)/.9)**2))*sf(-.3,.5,u)
for(let q=0;q<3;q++){let o=(P[j+q]*(1-mo)+P[fj+q]*mo)*(1-ms)+ms*bl(P,sx-.5,sy-.5,(A,n)=>A[4*n+q],W);o+=(pc[q]-o)*cv*.9;D[j+q]=o+([196,214,240][q]-o)*.85*ed*cv}// pool, its far edge in dawn
FMK[(Y0+y)*W+X0+x]=ms}}
PD_(S,0,0)}
// 79: the ear, a cool rim; 80: its opening to the bubbles
{SV();RTt();$.translate(0,DY);let e=new Path2D(),I=new Path2D(),g=$.createLinearGradient(...CALF.EI[1],...CALF.EI[5]);curve(CALF.EP,e);curve(CALF.EI,I)
SV();$.translate(-.7,-.6);SW('rgba(196,218,250,.62)',1.1);$.stroke(e);RS();FS(INK);$.fill(e);g.addColorStop(0,'#2a1e20');g.addColorStop(1,'#a87c6a');FS(g);$.fill(I);SW('rgba(214,228,252,.8)',.8);$.stroke(I);RS()
let P=[],Q=[[4,0],[9,7],[13,12],[16,19],[22,25],[25,33]].map(([u,v])=>RO(MP(SEED[0]+u,SEED[1]+v)));for(let u=-52;u<=56;u+=6)P.push(RO(MP(SEED[0]+u,crest(SEED[0]+u)+1.6*(hash(u+60,5)-.5))))
GCO('lighter');SW('rgba(110,140,190,.5)',.8);PLN(P,-1.2);ST();PLN(Q,0,-1.1);ST();GSO()}// the crack's echo
// the beads' line: pool, wall, ground
let PN=MP(...BQ),FA2=[594,906+DY],kL=(FA2[0]-PN[0])/(FA2[1]-PN[1]),LX=Y=>FA2[0]+(Y-FA2[1])*kL
// the burnt root channel; the taproot
let CH=x=>GY+112+6*sin(x/53)+5*n2(x/31,7),CRd=x=>(8+4*n2(x/23,9))*sf(110,190,x)*sf(790,700,x)
let SDX=300,nod=(p,f=1,o=[SDX+2,GY-44],c=cos(13*deg*f),s=sin(13*deg*f))=>[o[0]+(p[0]-o[0])*c-(p[1]-o[1])*s,o[1]+(p[0]-o[0])*s+(p[1]-o[1])*c],RP=cr2([[SDX,GY-2],[301,GY+30],[309,GY+68],[336,CH(336)-12],...[390,440,490,530].map(x=>[x,CH(x)-6]),[566,CH(566)-14],[LX(GY+60)-14,GY+56],[LX(GY+22)-4,GY+22],[LX(GY-13),GY-13]],14),RD=[],RLn=0;RP.forEach((p,k)=>{if(k){let q=RP[k-1],l=hypot(p[0]-q[0],p[1]-q[1]);for(let s=0;s<l;s+=1)RD.push([q[0]+(p[0]-q[0])*s/l,q[1]+(p[1]-q[1])*s/l,RLn+s]);RLn+=l}})
// the wet stain
let WT=F32(),wr=mk(72072),WP=[]
RD.forEach(([x,y,s])=>{if(s>RLn-170)WP.push([x,y,4+12*sf(RLn,RLn-120,s)])})
let wg=(x,y,a,L,r,d)=>{for(let s=0;s<L;s+=1.5){a+=(wr()-.5)*.35;x+=cos(a)*1.5;y+=sin(a)*1.5;if(y>H-2)break;WP.push([x,y,r*(1-.6*s/L)]);if(d<2&&wr()<.04)wg(x,y,a+(wr()<.5?-1:1)*(.4+.5*wr()),(L-s)*.6,r*.7,d+1)}};
[[.8,110,4],[1.3,130,5.5],[1.8,120,5],[2.4,100,4]].forEach(([a,l,r])=>wg(LX(GY),GY+2,a,l,r,0))
for(let[X,Y,r]of WP)for(let y=max(GY,floor(Y-r-7));y<min(H,Y+r+7);y++)for(let x=max(0,floor(X-r-7));x<min(W,X+r+7);x++){let i=y*W+x;WT[i]=max(WT[i],sf(r+.6,r-.8,hypot(x+.5-X,y+.5-Y)),.5*sf(r+9,r,hypot(x+.5-X,y+.5-Y)))}
// the section
{let id=GD(0,0,W,H),D=id.data
for(let y=GY-46;y<H;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,z=Y-GY,j=(y*W+x)*4,n=.75+.5*n2(X/4,Y/2.5),r=hash(x,y+72)
if(z<0){if(BW(X,Y))continue;let a=sf(-46,0,z)**1.5*(.5+.5*n2(X/9,Y/3));for(let q=0;q<3;q++)D[j+q]+=([96,94,92][q]*n-D[j+q])*a*.85;continue}
let C=[18,14,11].map(c=>c*n*(1-.4*sf(60,265,z))+(r>.985)*24)
if(z<6)C=[120,118,114].map(c=>c*(.65+.5*r))
else if(z<26)C=C.map(c=>c*(.3+.4*sf(6,26,z))+(r>.96)*40)
let rd=CRd(X),dc=rd>1?abs(Y-CH(X))/rd:9
if(dc<1)C=[6,4,3].map(c=>c*(1+2*sf(.4,1,(CH(X)-Y)/rd)))
else if(dc<1.7)C=C.map(c=>c*(.25+.75*sf(1,1.7,dc)))
let m=WT[y*W+x],g=m?c01(2*(m-WT[y*W+x-W])):0
for(let q=0;q<3;q++)D[j+q]=C[q]*(1-.8*m)+[8,6,5][q]*m+[120,110,100][q]*.14*g}
PD_(id,0,0)}
// Gen 80: the wedge, its end lit
{let[x,y]=PVt,T=u=>[x+u*tc,y-u*ts],A=[x+26,y],B=T(27),C=T(140),E=[C[0]+4,y],g=$.createLinearGradient(0,C[1],0,y)
FS('rgba(2,2,3,.85)');PLN([PVt,B,A]);$.fill();FS('rgba(0,0,0,.55)');EL(C[0]+12,y+1,20,3)// the gap; a shadow
g.addColorStop(0,'#86603e');g.addColorStop(1,'#3a2818');FS(g);PLN([A,B,C,E]);$.fill()
SW('rgba(255,190,120,.95)',2.2);BM(...C);LI(...E);ST();SW('rgba(206,222,248,.85)',1.2);BM(...T(104));LI(...C);ST()}
SV();LJ('round');$.lineJoin='round'
// the ember thread
for(let[c,w,o]of[['rgba(255,90,30,.07)',6,'lighter'],['rgba(240,112,44,.55)',1.1,'source-over']]){GCO(o);SW(c,w);BG()
for(let x=150;x<740;x+=3){let Y=CH(x)+CRd(x)*.55;n2(x/40,3)<.3?MV(x,Y):LI(x,Y)}ST()}GSO()
// Gen 74: the shard on the ash
let TIP=RD[RD.length-1],BL=RD[RD.length-32],TH=[BL[0]+3.4,BL[1]-1.5];// Gen 73: the threshold
{let poly=(A,c)=>{FS(c);BG();A.forEach((p,k)=>k?LI(...p):MV(...p));$.closePath();$.fill()}
halo(640.2,GY-2,30,'255,180,96',.22);let F=[646.2,GY-1],sv=[[0,0],[13,-6],[40,-7],[58,-2],[50,1],[20,2]].map(([u,v])=>[F[0]+u,F[1]+v])// the shard, laid flat
FS('rgba(0,0,0,.6)');EL(F[0]+28,F[1]+2,32,3);poly(sv,'rgb(124,116,102)');poly(sv.slice(0,4).map(([x,y])=>[x,y-.3]).concat([[F[0]+40,F[1]-2.4],[F[0]+12,F[1]-1.8]]),'rgb(64,86,72)')
SW('rgba(255,204,140,.6)',.9);PLN(sv.slice(0,3));ST()}
// glass beads
let bead=(X,Y,r,g=1)=>{halo(X,Y,r*3,[190+65*g,220-10*g,255-90*g].map(round)+'',.1+.32*g);FS(`rgba(170,205,250,${.1+.25*g})`);AR(X,Y,r)// Gen 73: g, brighter as it falls
SW(`rgba(226,240,255,${.5+.5*g})`,.8);BG();$.arc(X,Y,r,0,TAU);ST();SW('rgba(255,255,255,.95)',1);BG();$.arc(X,Y,r-.6,PI*1.05,PI*1.45);ST()
let a=.62*r,b=.3*r,Z=Y+.2*r;FS('rgb(224,240,255)');BG();$.ellipse(X,Z,a,b,0,0,-PI,true);$.ellipse(X,Z-.04*r,a*.84,b*.4,0,-PI,0);$.closePath();$.fill()}
for(let k=0;k<7;k++){let Y=k<4?PN[1]+22+k*38:[0,0,0,0,726,763,GY-9][k];bead(LX(Y),Y,7.6-.55*k,k<4?k/7+.24:k/12)}// Gen 74: above the calf, brighter
// Gen 80: the bead strikes the bare wall; a wet trail; bubbles (81: far one gone)
{let Yb=PN[1]+136,x=LX(Yb),Y=Yb+7.5,Ye=PCl[1]-12*sqrt(max(0,1-((x-3-PCl[0])/86)**2))+1.5,tr=t=>[x-3*t*t+.7*sin(6*t),Y+(Ye-Y)*t],L=(c,w)=>{for(let t=0;t<1;t+=.05){SW(c(t),w(t));BM(...tr(t));LI(...tr(t+.05));ST()}}
L(t=>'rgba(3,8,6,.6)',t=>5-3*t);L(t=>`rgba(204,226,255,${.95-.55*t})`,t=>2.4-1.7*t);FS('#fff');[.2,.45,.7].forEach(t=>AR(...tr(t),.9-.6*t))
halo(x,Y,18,'214,234,255',.7);FS('#fff');EL(x,Y,4.6,1.8);[[-6,-4],[-3,-7],[4,-6],[7,-3]].forEach(([a,b])=>AR(x+a,Y+b,.8))// the strike, brightest
let[X,Z]=tr(1)
for(let[a,b,r]of[[-15,4,2.8],[-23,2,2.2],[-12,7,1.8]]){FS('rgba(36,16,6,.6)');AR(X+a,Z+b,r);SW('rgba(226,238,255,.95)',1);ST();FS('#fff');AR(X+a-r/3,Z+b-r/3,r/3)}}
// the taproot
let RWd=u=>2.6+17.4*(1-u)**1.4,RC=u=>{let f=sf(0,.35,u);return[178+34*f,142+52*f,98+64*f].map(round)},chunks=(f)=>{for(let k=0;k<RD.length-1;k+=4){let u=RD[k][2]/RLn;BG();for(let i=k;i<=min(RD.length-1,k+4);i++)LI(RD[i][0],RD[i][1]);f(u)}}
GCO('lighter');LJ('butt');chunks(u=>{SW(`rgba(220,200,160,${.025*sf(0,.4,u)})`,RWd(u)+22);ST()});GSO();LJ('round')
chunks(u=>{SW('rgba(4,3,2,.85)',RWd(u)+4);ST()})
for(let k=0;k<RD.length;k+=40){let[x,y,s]=RD[k],u=s/RLn;if(u<.2||u>.75)continue;let a=PI/2+(hash(k,7)-.5),r=mk(k),L=16+22*r();if(RD[k+40][2]/RLn>.75){let e=[x+cos(a)*15,y+sin(a)*15];for(let[c,w,o]of[['rgba(4,3,2,.85)',4.6,1],['rgb(198,186,162)',2.6,0]]){SW(c,w);BM(x,y);LI(...e);ST();FS(c);for(let s of[-1,1]){let b=a+s*.5;EL(e[0]+cos(b)*3.5,e[1]+sin(b)*3.5,4.2+o,2.5+o,b)}}continue}SW(`rgba(${RC(u)},.8)`,1.4);BM(x,y);for(let t=0;t<L;t+=3){a+=(r()-.5)*.4;x+=cos(a)*3;y+=sin(a)*3;LI(x,y)}ST()}
chunks(u=>{SW(`rgb(${RC(u)})`,RWd(u));ST()})
chunks(u=>{SW(`rgba(140,128,116,${.5*(1-u)})`,RWd(u)*.25);$.translate(0,RWd(u)*.3);ST();$.resetTransform()})
chunks(u=>{SW('rgba(244,232,206,.35)',RWd(u)*.3);$.translate(0,-RWd(u)*.22);ST();$.resetTransform()})
FS('rgb(226,212,184)');AR(TIP[0],TIP[1],1.6)
{let r=mk(7272);SW('rgba(236,226,206,.2)',.5);BG();for(let k=RD.length-75;k<RD.length-9;k++){let[x,y]=RD[k],[X,Y]=RD[k+1],a=atan2(Y-y,X-x);for(let s of[-1,1]){let b=a+s*(1.2+.6*r()),l=3+6*r();MV(x+cos(a+s*PI/2)*2,y+sin(a+s*PI/2)*2);LI(x+cos(b)*l,y+sin(b)*l)}}ST()
let q=RD[RD.length-32];bead(q[0]+7.2,q[1]-1,3.75)}
// 81: last rootlet, a swollen fork (mycorrhiza)
// the larva; the pine seedling
{SV();$.translate(240,GY-8);$.rotate(-.12);FS('rgba(0,0,0,.55)');EL(2,7,30,4)
for(let u=-22;u<=22;u+=4.4)for(let s of[-1,1]){let h=6*sqrt(max(0,1-(u/25)**2)),y=s*(2.5+h*.6)
FS('rgb(24,16,11)');EL(u,y,4.4,h*.55+1,s*.5);SW('rgba(170,84,38,.55)',.7);BG();$.ellipse(u,y,4.4,h*.55+1,s*.5,s>0?0:PI,s>0?PI:TAU);ST()
if(hash(u+40,s+3)>.6){FS('rgba(170,168,162,.7)');AR(u+2,y+s*2,.9)}}
SW('rgb(2,2,2)',1.6);BM(-20,0);LI(22,0);ST()
// 76: the lantern
GCO('lighter');[[22,.3],[22-PT,.22]].forEach(([u,a])=>{let y=2.5+3.6*sqrt(max(0,1-(u/25)**2))+1.4;halo(u,y,7,'186,196,84',a);FS(`rgba(184,192,80,${a*1.5})`);EL(u,y,2.6,1.4)});GSO();RS()
SV();$.translate(SDX,GY);$.scale(1.4,1.4);$.translate(-SDX,-GY)// Gen 72: the seedling, drawn larger
let TP=[SDX+2,GY-44];SW('rgba(6,8,5,.85)',4.6);BM(SDX,GY);QC(SDX-3,GY-22,...TP);ST();SW('rgb(132,120,68)',2.6);ST()
let ND=[...Array(7)].map((_,k)=>k*TAU/7+.3).sort((a,b)=>sin(a)-sin(b))
for(let a of ND){let d=sin(a),e=[TP[0]+cos(a)*25,TP[1]-13+d*7],m=[TP[0]+cos(a)*12,TP[1]-9+d*4];if(a==.3){e=nod(e);m=nod(m,.5)}// 79: the bead's needle nods
SW('rgba(6,8,5,.8)',3.4);BM(...TP);QC(...m,...e);ST();SW(d<0?'rgb(70,112,52)':'rgb(122,186,86)',1.8);ST();SW('rgba(222,238,255,.75)',.6);BM(TP[0],TP[1]-1);QC(m[0],m[1]-1,...e);ST()}
FS('rgb(150,190,90)');AR(TP[0],TP[1]-1,2.2);RS()}// 76: sparkle cut
// == Gen 74 - the fracture
let fr=mk(74074),kink=(P,a)=>cr2(P,6).map(([x,y],k,Q)=>k&&k<Q.length-1?[x+(fr()-.5)*a,y+(fr()-.5)*a]:[x,y]),FK=[594,770],WIN=kink([TH,[598,800],FK,[590,745],[584,722],[570,703],[545,688],[512,676],[478,668],[452,662],[440,654],[432,638],[436,617],[450,600],[470,589],[493,582.5]],2.4).map(p=>{let q=RO(p),w=sf(GY+6,GY-26,p[1]);return[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w]}),TP=WIN[WIN.length-1]// 80: tilted
let DEAD=[kink([FK,[580,779],[566,785],[556,793]],2),kink([[596,783],[610,777],[622,779],[631,772]],2)].map(P=>P.map(RO)),cut=(P,w)=>{for(let k=1;k<P.length;k++){SW('rgb(3,6,5)',w*(1-.5*k/P.length));BM(...P[k-1]);LI(...P[k]);ST()}}
cut(WIN,1.7);DEAD.forEach(P=>cut(P,1.3));SW('rgba(190,225,200,.22)',.6);PLN(WIN,0,-1);ST()
// == Gen 75 - the mend: seam, raw gap, open amber tip
let CL=[0];WIN.forEach((p,k)=>k&&CL.push(CL[k-1]+hypot(p[0]-WIN[k-1][0],p[1]-WIN[k-1][1])))
let ix=f=>CL.findIndex(c=>c>=f*CL[CL.length-1]),SE=ix(.89),GP=ix(.975),seg=(a,b,o)=>PLN(WIN.slice(a,b+1),o)
SW('rgb(2,4,3)',2.6);seg(SE,GP);ST();SW('rgba(12,9,6,.9)',3.4);seg(0,SE);ST();SW('rgb(112,104,84)',2);ST();SW('rgba(150,142,120,.22)',.6);seg(0,SE,-.6);ST()// 76: pewter
GCO('lighter');for(let k=GP+1;k<WIN.length;k++){let u=(k-GP)/(WIN.length-1-GP);BM(...WIN[k-1]);LI(...WIN[k]);SW(`rgba(255,184,104,${.3+.6*u})`,1.1);ST()}GSO()
// Gen 76: four drops
{let k=WIN.findIndex(p=>p[1]<714),D=[WIN[k]];for(;D.length<4;k++)for(let t=0,a=WIN[k],b=WIN[k+1];t<1;t+=.01){let q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],p=D[D.length-1];if(D.length<4&&hypot(q[0]-p[0],q[1]-p[1])>=PT)D.push(q)}
D.forEach(([x,y])=>{halo(x,y,PR*4,'240,168,84',.2);FS('rgba(10,7,4,.7)');AR(x,y,PR+1.2);FS('rgb(236,166,84)');AR(x,y,PR);FS('rgba(255,226,170,.5)');AR(x-.3*PR,y-.3*PR,.4*PR)})}
// Gen 77: the runway, each gap x0.7
{let y=FY[HZ],x=BWL.x+BWL.rx+40,g=PT,s=1;for(let k=0;k<4;k++){halo(x,y,PR*3*s,'255,226,186',.12*s);FS(`rgba(255,238,212,${.5*s})`);AR(x,y,PR*.6*s);x+=g;g*=.7;s*=.7}}
// where they land, the taproot warms
GCO('color');for(let k=RD.length-90;k<RD.length-2;k+=2){let[x,y,s]=RD[k];SW(`rgba(232,150,70,${.6*sf(RLn-90,RLn-20,s)})`,RWd(s/RLn)+1);BM(x,y);LI(...RD[k+2]);ST()}GSO()
for(let P of DEAD){let[x,y]=P[P.length-1],[a,b]=P[P.length-3],t=atan2(y-b,x-a),c=cos(t),s=sin(t);// scar knots
FS('rgba(10,8,6,.85)');EL(x,y,4,3.2,t);FS('rgb(214,200,170)');EL(x,y,3.2,2.5,t);SW('rgb(58,42,28)',.7);BM(x-c*1.8,y-s*1.8);QC(x,y-.8,x+c*1.6,y+s*1.6);ST()}
SV();RTt();$.translate(0,DY);BG();$.arc(493,582.5-DY-2,15,0,TAU);$.clip();SW('rgba(255,168,92,.32)',.9);CALF.S.forEach(p=>$.stroke(p));RS()// the hooves, faintly lit
halo(TP[0],TP[1]-4,30,'255,170,90',.2);halo(...TP,22,'255,190,110',.5);
{let r2=mk(7474),A=[];SW('rgba(2,6,4,.9)',.6);BG()// unlit craze-web
for(let k=0;k<8;k++){let a=-.2+k*(PI+.4)/7+(r2()-.5)*.25,p=TP,S=[];for(let s=1;s<=3;s++){let q=[TP[0]+cos(a)*s*6+(r2()-.5)*2,TP[1]+sin(a)*s*4.8+(r2()-.5)*1.6];MV(...p);LI(...q);S.push(p=q)}A.push(S)}
for(let s=0;s<3;s++)for(let k=0;k<7;k++)if(r2()<.75){MV(...A[k][s]);LI(...A[k+1][s])}ST()}
halo(...TP,10,'255,210,140',.7);FS('rgb(255,196,104)');AR(...TP,4.2);FS('rgb(255,236,190)');AR(...TP,2.6);FS('#fff');AR(...TP,1.3)// 75: the tip, brightest
// Gen 77: marine snow
SV();$.filter='blur(.5px)';[[TP[0]+16,TP[1]-20,3.1,.78],[TP[0]-13,TP[1]-23,2,.6],[LX(763)+11,761,2.5,.55]].forEach(([x,y,l,a])=>{SV();$.translate(x,y);$.rotate(.26);FS(`rgba(224,222,216,${a})`);EL(0,0,l*.45,l);EL(.35*l,-.55*l,.3*l,.5*l,.6);RS()});RS()
FS('rgb(206,146,84)');AR(...TH,2.8)// 75: the threshold, a warm node, no glare
// == Gen 78 - the uptake
{let n=RD.length,b=RD[n-9],S=[b[0]+1.2,b[1]],C=[TH[0]+.3,TH[1]-2.5],Q=[C[0]+7,(S[1]+C[1])/2-3],Z=(x,y)=>[SDX+(x-SDX)*1.4,GY+(y-GY)*1.4]
SW('rgba(4,3,2,.75)',2.2);BM(...S);QC(...Q,...C);ST();SW('rgb(234,224,200)',.9);ST()// the root hair
SW('rgba(226,148,62,.45)',1);BM(...C);QC(...Q,...S);LI(b[0],b[1]);for(let k=n-10;k>=0;k--)LI(RD[k][0],RD[k][1])// the thread, inside
LI(...Z(SDX,GY));QC(...Z(SDX-3,GY-22),...Z(SDX+2,GY-44));ST()// up the stem
halo(...C,6,'255,196,112',.55);FS('rgb(255,204,120)');AR(...C,1.5);FS('rgb(255,244,214)');AR(...C,.75)// contact, the root's brightest
let E=Z(...nod([SDX+2+cos(.3)*25,GY-57+sin(.3)*7])),x=E[0]+.3,y=E[1]+3.4// 81: the bubble, here
FS('rgba(6,8,5,.7)');AR(x,y+.4,4);halo(x,y,7,'196,214,240',.12);FS('rgba(120,146,186,.5)');AR(x,y,3.4);SW('rgba(200,218,244,.7)',.7);ST();FS('rgb(214,228,248)');AR(x-1.1,y-1.1,.7)}
RS()}
{let d=GD(232,547,144,23);PD_(d,82,547)}// 75: smudge cut
}
