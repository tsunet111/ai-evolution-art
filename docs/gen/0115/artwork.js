//Generation 115 - smoke:gone mid-dark,blooms in the palm.
//114 thread;113 one flame;112 lamina;110 break;104 asystole;100 strata;96 one loop;94 capnograph;69 staircase;22 calf;5 amber;1 dot.
//Gone:115 thread,names;114 names;113 skin,pool,self-glow;112 prints' gold;111 tidy rubble;110 tower top;109 overhang;108 fault stair;107 seam,tears;104 zigzag,coil;103 bloom;102 plumb;100 starburst;98 forks;95 wire;93 puffs;77-26 names.
export default function draw(canvas,{width,height,random}){
let $=canvas.getContext('2d'),Rg=(...a)=>`rgba(${a})`,CS=(g,...a)=>g.addColorStop(...a),LJ=v=>$.lineCap=v,PLN=(P,o=0,d=0)=>{BG();P.map(([x,y],k)=>k?LI(x+d,y+o):MV(x+d,y+o))},EL=(x,y,a,b,r=0)=>{BG();EP(x,y,a,b,r,0,TAU);FI()},AR=(x,y,r)=>{BG();Ac(x,y,r,0,TAU);FI()},BG=()=>$.beginPath(),FI=()=>$.fill(),LI=(x,y)=>$.lineTo(x,y),MV=(x,y)=>$.moveTo(x,y),QC=(...a)=>$.quadraticCurveTo(...a),FR=(...a)=>$.fillRect(...a),GD=(...a)=>$.getImageData(...a),PD=(d,x,y)=>$.putImageData(d,x,y),SV=()=>$.save(),RS=()=>$.restore(),GCO=v=>$.globalCompositeOperation=v,GSO=()=>GCO('source-over'),W=width,H=height,BM=(x,y)=>{BG();MV(x,y)},SW=(c,w)=>{$.strokeStyle=c;LW(w)},LW=w=>$.lineWidth=w,ST=()=>$.stroke(),FS=c=>{$.fillStyle=c},RGr=(...a)=>$.createRadialGradient(...a),TL=(x,y)=>$.translate(x,y),GL=()=>GCO('lighter'),LR=()=>LJ('round'),EP=(...a)=>$.ellipse(...a),GA=v=>$.globalAlpha=v,SK=(w,...a)=>SW(Rg(...a),w),KF=(...a)=>FS(Rg(...a)),LN=(...a)=>$.createLinearGradient(...a),Ac=(...a)=>$.arc(...a),Cl=(...a)=>$.clip(...a),CP=()=>$.closePath(),Ro=a=>$.rotate(a),Rt=(...a)=>$.rect(...a),KB=a=>KF(0,0,0,a),ZT=(x,y)=>{SV();TL(x,y)}
let{round:Rn,min,max,sin,cos,tan,cosh,hypot:HY,floor:FO,ceil,atan2:AT,pow,abs,exp,sqrt,imul,sign,PI}=Math
let Q3=[0,1,2],cx=FO(W/2),cy=FO(H/2),TD=[],TAU=PI*2
//16 private PRNG
let mk=s=>()=>{s=(s+0x6d2b79f5)|0;let t=imul(s^(s>>>15),1|s);t=(t+imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
//94 calf's breaths,within a fifth
var CW=[],R9=mk(94094);for(let n=0;n<12;n++){let v=()=>.8+.4*R9(),[p,q]=CW.slice(n-2).reverse(),h=20*v();if(q&&h<p.h&&p.h<q.h)h=min(24,p.h*(1+.15*R9()));CW.push({h,w:50*v(),g:16*v()})}
FS('#000')
FR(0,0,W,H)
function dabTo(x,y,sd,put){let r=ceil(sd*2.4),k=1/(2*sd*sd),
x0=max(0,FO(x-r)),x1=min(W-1,ceil(x+r))
for(let yy=max(0,FO(y-r));yy<=min(H-1,ceil(y+r));yy++){let dy=yy+.5-y
for(let xx=x0;xx<=x1;xx++){let dx=xx+.5-x,w=exp(-(dx*dx+dy*dy)*k)
if(w>.01)put(yy*W+xx,w);}}}
let dab=(buf,x,y,sd,amt)=>dabTo(x,y,sd,(i,w)=>{buf[i]+=amt*w})
function HS(x,y){let h=(x*374761393+y*668265263)|0
h=imul(h^(h>>>13),1274126177)
return((h^(h>>>16))>>>0)/4294967296}
let C1=v=>(v<0?0:v>1?1:v),sf=(a,b,v)=>{let t=C1((v-a)/(b-a));return t*t*(3-2*t)},wA=a=>AT(sin(a),cos(a)),deg=PI/180,pxX=cx+16,pxY=cy,Lx=pxX+.5,Ly=pxY+.5,N2=W*H,FA=n=>new Float32Array(n),F3=()=>FA(N2),sCov=F3(),sR=F3(),sG=F3(),sB=F3(),shadow=F3(),body=F3(),tailB=F3(),bloom=F3(),rimL=F3(),stR=F3(),stG=F3(),stB=F3(),xR=F3(),xG=F3(),xB=F3(),dC=(x,y,sd,amt,t,R,G,B)=>dabTo(x,y,sd,(i,w)=>{R[i]+=amt*w*t[0];G[i]+=amt*w*t[1];B[i]+=amt*w*t[2]});function buildMark(x,y,R,tA,tailLen,hook,jit,bend=0,wt=1){
dab(body,x,y,R*.55,2.2)
for(let i=0;i<4;i++){let a=(jit?jit[2*i]:random())*TAU,rr=(jit?jit[2*i+1]:random())*R*.4
dab(body,x+cos(a)*rr,y+sin(a)*rr,R*.35,.8)}
let px=x+cos(tA)*R*.6,py=y+sin(tA)*R*.6,ang=tA,n=ceil(tailLen/.5),bF=.55
for(let i=0;i<=n;i++){let t=i/n
if(t>bF)ang+=hook/((1-bF)*n)
ang+=bend/n
px+=cos(ang)*.5;py+=sin(ang)*.5
let sg=(1.2-.5*t)*wt,am=.3*(1-.35*t)*wt
dab(body,px,py,sg,am)
dab(tailB,px,py,sg,am)
if(TR)TR.push([px,py]);
}
return[px,py];
}
function shadeMark(bx,by,R,o){let LX=o.lx??Lx,LY=o.ly??Ly,ext=ceil(R*2+o.reach+6),x0=max(1,FO(bx-ext)),x1=min(W-2,ceil(bx+ext)),y0=max(1,FO(by-ext)),y1=min(H-2,ceil(by+ext))
if(x0>x1||y0>y1)return
let cov=i=>1-exp(-3*body[i])
for(let yy=y0;yy<=y1;yy++){for(let xx=x0;xx<=x1;xx++){let i=yy*W+xx,c=cov(i)
if(c<.01)continue
let gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=HY(gx,gy)+1e-6,lx=LX-(xx+.5),ly=LY-(yy+.5),dist=HY(lx,ly)+1e-6
lx/=dist;ly/=dist
let facing=-(gx*lx+gy*ly)/gl,edge=min(1,gl*2.2),rim=edge*pow(C1(.55*facing+.45),1.3),s=((xx+.5-bx)*lx+(yy+.5-by)*ly)/(R*1.3),front=pow(C1((s+.15)/1.15),1.6),tl=1-exp(-3*tailB[i]),fall=min(1.15,pow(o.ref/max(dist,o.ref*.5),1.4)),cc=c*(o.cv??1),lum=min(o.max,(c*(o.base+o.bodyK*front)+o.rimK*rim+o.tailK*tl)*fall*o.gain),v=lum*255
sR[i]=sR[i]*(1-cc)+v*o.tint[0]
sG[i]=sG[i]*(1-cc)+v*o.tint[1]
sB[i]=sB[i]*(1-cc)+v*o.tint[2]
sCov[i]=sCov[i]+cc-sCov[i]*cc}}
for(let yy=y0-1;yy<=y1+1;yy++){body.fill(0,yy*W+x0-1,yy*W+x1+2)
tailB.fill(0,yy*W+x0-1,yy*W+x1+2)}}
//4 mirror. 7 orbit
let MIRROR=50,ECC=.38,AX=295,PL=AX*(1-ECC*ECC),rE=th=>PL/(1+ECC*cos(th)),rDisc=(x,y)=>HY(x-Lx,y-Ly)*250/rE(AT(y-Ly,x-Lx))
//twins' seat (12)
let Ah={x:596.8,y:765.4,R:6.4,tl:28.9,jit:[0,1,2,3,4,5,6,7].map(()=>random())},Bh={x:643.9,y:751.6},ex=Bh.x-Ah.x,ey=Bh.y-Ah.y,dT=HY(ex,ey);ex/=dT;ey/=dT
let Hf=Ah,SINK=44,LP=(t,c)=>({x:Hf.x+ex*t-ey*c,y:Hf.y+ey*t+ex*c}),O0=LP(dT/2,SINK+12),oX=O0.x-Lx,oY=O0.y-Ly,oL=HY(oX,oY),DL=HY(oX/oL,oY/oL+1),Dx=70*oX/oL/DL,Dy=70*(oY/oL+1)/DL,LH=(t,c)=>{let p=LP(t,c);return{x:p.x+Dx,y:p.y+Dy}},twA=-55*deg,twH=40*deg,tT={x:cos(twA)*Ah.R*.6,y:sin(twA)*Ah.R*.6}
for(let i=0,a=twA,n=ceil(Ah.tl/.5);i<=n;i++){
if(i/n>.55)a+=twH/(.45*n)
tT.x+=cos(a)*.5;tT.y+=sin(a)*.5}
let TM=LH(dT/2,SINK),ax=Rn(TM.x-tT.x-.5),ay=Rn(TM.y),m2=Rn(2*(ax+.5+tT.x)+1),PIN={x:m2/2,y:ay+.5+tT.y};//15 spiral strings
let pitchAt=d=>.2+.85*sf(480,800,d),spDir=(x,y)=>{let rx=x-PIN.x,ry=y-PIN.y,d=HY(rx,ry)||1,a=rx/d,b=ry/d,p=pitchAt(d),
dx=a-p*b,dy=b+p*a
let sx=x-SNP.x,sy=y-SNP.y,sd=HY(sx,sy)||1
if(sd<260){let k=1.4*(46/max(sd,30))**2;dx+=sx/sd*k;dy+=sy/sd*k}
let n=HY(dx,dy)
return[dx/n,dy/n]}
let DANG=25*deg,DX=cos(DANG),DY=sin(DANG)
function cS(bx,by,R,L,strength,tint,o={}){let[fx,fy]=spDir(bx,by)
let x=bx+fx*R*1.1,y=by+fy*R*1.1,step=0
for(let s=R*1.1;s<L;s+=.5,step++){let t=s/L;[fx,fy]=spDir(x,y)
if(o.lean){let w=o.lean*sf(0,.7,t);fx=fx*(1-w)+DX*w;fy=fy*(1-w)+DY*w}
let fn=HY(fx,fy);fx/=fn;fy/=fn
x+=fx*.5;y+=fy*.5
let fade=o.lean?1-sf(.1,.8,t):1
if(step%2==0){
let sg=1.2+3.8*t
dab(shadow,x,y,sg,(strength*fade*pow(1-t,.8))/(sg*2.5))}
let d=HY(x-PIN.x,y-PIN.y),disp=min(2.4,.7+.003*d)*sin(60*Math.log(d)),m=.85*sf(85,260,d),br=1-m*(.5-.5*sin(5e-5*d*d)),I=o.str*br*fade*pow(1-t,.7)*sf(0,.04,t)
dC(x-fy*disp,y+fx*disp,.65,I/3.26,tint,stR,stG,stB)}}
//13 egg
let C0={x:460,y:540.5},ux=PIN.x-C0.x,uy=PIN.y-C0.y,dPin=HY(ux,uy);ux/=dPin;uy/=dPin
let vx=-uy,vy=ux,TOP=330,EA=(dPin+TOP)/2,ES=(dPin-TOP)/2,EB=270,EK=.42,SORI=.2,egg=t=>{
let w=EB*sin(t)*(1-EK*cos(t))
if(sin(t)<0)w*=1+SORI*sin(t)*sin(t)
let s=ES+EA*cos(t)
return{x:C0.x+ux*s+vx*w,y:C0.y+uy*s+vy*w}}
let NE=3000,half=[[],[]]
for(let[h,sg]of[[0,-1],[1,1]]){let L=0,p=egg(PI)
for(let k=0;k<=NE;k++){let q=egg(PI+sg*PI*k/NE)
L+=HY(q.x-p.x,q.y-p.y);p=q
half[h].push({x:q.x,y:q.y,s:L})}}
let atS=(h,s)=>{let A=half[h],lo=0,hi=A.length-1
while(hi-lo>1){let m=(lo+hi)>>1;if(A[m].s<s)lo=m;else hi=m}
let a=A[lo],b=A[hi],f=C1((s-a.s)/(b.s-a.s||1)),tx=b.x-a.x,ty=b.y-a.y,tl=HY(tx,ty)||1,nx=(h?1:-1)*ty/tl,ny=(h?-1:1)*tx/tl
return{x:a.x+tx*f,y:a.y+ty*f,nx,ny}}
let O=LH(dT/2,SINK+12),sEnd=half.map((A,h)=>{let k=A.length-1;while(k>0&&HY(A[k].x-O.x,A[k].y-O.y)<74)k--;return A[k].s}),M=sEnd[0]/Rn(sEnd[0]/34),ring=[]
for(let h=0;h<2;h++){let n=FO(sEnd[h]/M+.25)
for(let j=1;j<=n;j++)ring.push({h,j,s:j*M,k:n-j});
}
for(let o of ring)if(!o.h){let u=o.s/sEnd[0];o.s=sEnd[0]*(u+.12*(u*u*u-u))}
for(let o of ring){o.lag=HS(o.h*131+o.j,4040);o.s-=M*(.04+.1*o.lag)}
let apex=egg(PI),sPinH=[half[0][NE].s,half[1][NE].s],sMax=max(sPinH[0],sPinH[1]),Pc={x:645,y:826},ROPEN=98,SP=[],NT=1400
for(let k=0;k<=NT;k++){let f=k/NT,Eg=egg(-3*PI*(1-f)),dx=Eg.x-Lx,dy=Eg.y-Ly,dl=HY(dx,dy),
rr=53+(.9*dl-53)*pow(f,1.25)
SP.push({x:Lx+dx/dl*rr,y:Ly+dy/dl*rr})}
let KC=1100;while(SP[KC+1].x>=SP[KC].x)KC++
let RA=SP[KC],AXX=RA.x,HD=255,DT=650,WH=HD/4,dropW=t=>(t<0||t>1?0:WH*(t<2/3?.1+.45*(1-cos(PI*t*1.5)):sqrt(1-(3*t-2)**2))),SC={x:AXX,y:DT+HD*2/3},RHO=FA(720)
for(let k=0;k<720;k++){let a=k*TAU/720,r=1
while(abs(cos(a)*r)<dropW((SC.y+sin(a)*r-DT)/HD))r+=.25
RHO[k]=r}
let rhoAt=a=>RHO[Rn((a<0?a+TAU:a)*720/TAU)%720],sacQ=(x,y)=>HY(x-SC.x,y-SC.y)/rhoAt(AT(y-SC.y,x-SC.x)),SNP={x:715,y:894};
//21-22 sac
function redRim(x,y,e,amt,buf=rimL,src=PIN){let cov=i=>1-exp(-3*body[i])
for(let yy=FO(y-e);yy<=y+e;yy++)for(let xx=FO(x-e);xx<=x+e;xx++){let i=yy*W+xx,gx=(cov(i+1)-cov(i-1))/2,gy=(cov(i+W)-cov(i-W))/2,gl=HY(gx,gy)
if(gl<.02)continue
let lx=src.x-xx-.5,ly=src.y-yy-.5,f=-(gx*lx+gy*ly)/(gl*HY(lx,ly)+1e-6)
buf[i]=max(buf[i],amt*min(1,gl*2.2)*pow(C1(.3+.7*f),1.5))}}
let warm=[1,.955,.86],deepRed=[1,.24,.18],RED_STEPS=9,TURN=null,sP=p=>HY(p.x-Pc.x,p.y-Pc.y)>=ROPEN&&sacQ(p.x,p.y)>=1.3
for(let o of ring){let p=atS(o.h,o.s)
if(!(o.h==1&&o.k==0)&&sP(p)&&p.x>650&&(!TURN||p.y>TURN.y))TURN={o,y:p.y}}
let MZP={x:836,y:1000},KOJ={x:1010,y:870},cool=F3(),FIVE=ring.filter(o=>{let p=atS(o.h,o.s);return o.h==0&&sP(p)})
.map(o=>{let p=atS(o.h,o.s);return[HY(p.x-MZP.x,p.y-MZP.y),o]}).sort((a,b)=>a[0]-b[0]).slice(0,5).map(a=>a[1])
let TURNS=[60,40,0,18,12],TR=null,DF,jD=FIVE[2].j,jN=jD-3,NEWO=ring.find(o=>!o.h&&o.j==jN),seat=o=>sP(atS(o.h,o.s)),GONE=new Set(ring.filter(o=>o.h==1&&o.k>0&&seat(o)).sort((a,b)=>a.k-b.k).slice(0,7)),strain=o=>(o.h?0:.3*exp(-(((o.j-jD)/7)**2))+(1-sf(0,10,abs(o.j-jN)))**1.5)
//52 escapement
{let L1=max(...ring.filter(o=>o.h&&o.k&&seat(o)&&!GONE.has(o)).map(o=>o.s)),Ze=L1+ring.find(o=>!o.h&&o.k==1).s
for(let o of ring){let z=o.h?L1-o.s:L1+o.s;if(z<0||z>Ze)continue;let u=z/Ze,q=Ze*(.6*u+.4*u*u);o.P=q<L1?atS(1,L1-q):atS(0,q-L1)}}
let NEWC
for(let Sx of ring){let p=Sx.P||atS(Sx.h,Sx.s),dis=Sx.h==1&&Sx.k==0
if(dis||GONE.has(Sx)||!sP(p)){random();for(let q=0;q<8;q++)random();continue}
let{x,y}=p
let far=.5+.5*(1-sf(160,620,HY(x-Pc.x,y-Pc.y))),prox=C1(1-(sPinH[Sx.h]-Sx.s)/sMax),phi=AT(y-Ly,x-Lx),r=HY(x-Lx,y-Ly),up=max(0,-cos(phi)),gate=Sx.h?Sx.k==5:Sx.k==1,R=(6.9+random()*.6-1.2*prox)*(gate?1.3:1),dPn=HY(x-PIN.x,y-PIN.y),sd=spDir(x,y),stem=AT(.6*p.ny+.4*sd[1],.6*p.nx+.4*sd[0]),dSn=HY(SNP.x-x,SNP.y-y),lw=.6*(1-sf(120,260,dSn))
if(lw>0)stem+=wA(AT(SNP.y-y,SNP.x-x)-stem)*lw
if(gate){let m=ring.find(o=>o.h!=Sx.h&&o.k==(Sx.h?1:5)),q=m.P||atS(m.h,m.s)
stem+=wA(AT(q.y-y,q.x-x)-stem)*.8}
stem+=(Sx.lag-.5)*9*deg
let cr=cos(stem)*(C0.y-y)-sin(stem)*(C0.x-x),stn=min(1.2,strain(Sx)),nw=Sx==NEWO,hook=(cr>=0?1:-1)*(3+117*pow(prox,1.6))*deg*(1-.85*min(1,stn))
stem+=wA(.78-stem)*.6*min(1,stn)
if(Sx==TURN.o)stem-=TAU/8
let rk=FIVE.indexOf(Sx),deaf=rk==2
if(deaf)hook=-.5*abs(hook)-30*deg
if(rk>=0){let dA=wA(AT(MZP.y-y,MZP.x-x)-stem);stem+=sign(dA)*min(abs(dA),TURNS[rk]*deg)}
let cut=Sx.s<1.5*M,tl=(18+6*prox)*(cut?.5:1)*(1+.8*stn+(deaf?.3:0)),jit=[];for(let q=0;q<8;q++)jit.push(random())
let L=min(290,34+.36*dPn),f=max(0,1-Sx.k/RED_STEPS),tint=warm.map((w,q)=>w+(deepRed[q]-w)*.85*f),gh=!Sx.h&&Sx.j>5&&Sx.j<25,SO={reach:34,ref:.95*r,base:.05,bodyK:.55,rimK:.78,tailK:.22,
gain:far*.71*(.95-.25*prox)*(1+.15*f)*(deaf?.4:1),max:.65,tint}
if(deaf||nw)TR=[]
buildMark(x,y,R,stem,tl*(gate?1.1:1),hook,jit,0,gate?1.5:1)
if(deaf)DF={x,y,R,P:TR};if(nw)NEWC={x,y,R,P:TR};TR=null
if(gh){body.fill(0);tailB.fill(0);continue}
let dk=deaf?.3:1
if(f>0)redRim(x,y,R*2+tl+4,.42*f*dk)
if(deaf||Sx==TURN.o)redRim(x,y,R*2+tl+4,deaf?.55:.25,cool,KOJ)
dab(bloom,x-cos(phi)*R*.7,y-sin(phi)*R*.7,11,far*.71*(.09+.05*up)*(1-.6*f)*dk)
shadeMark(x,y,R,SO)
let sTint=warm.map((w,q)=>w+(deepRed[q]-w)*min(1,1.2*f))
if(cut){
let a=stem,X=x+cos(stem)*(R*.6+tl),Y=y+sin(stem)*(R*.6+tl)
for(let s=0;s<28;s+=.5){a+=wA(PI/2-a)*.05;X+=cos(a)*.5;Y+=sin(a)*.5;dC(X,Y,.6,.05*(1-s/34),sTint,stR,stG,stB)}
for(let o of[-.6,.5])for(let s=0;s<4;s+=.5)dC(X+cos(a+o)*s,Y+sin(a+o)*s,.5,.025,sTint,stR,stG,stB);}
else if(Sx.h==1&&Sx.k<=3)cS(x,y,R,L,.9,sTint,{lean:[0,.62,.44,.26][Sx.k],str:.09*far})
else cS(x,y,R,L,.9,sTint,{str:.085*far})}
//18-21 thread..snapped
let RED=[.46,.07,.2],BLUE=[.32,.52,1],GP=[.62,.46,.47],qb=(A,C,B,n=90)=>Array.from({length:n+1},(_,k)=>{let t=k/n,s=1-t;return{x:s*s*A.x+2*t*s*C.x+t*t*B.x,y:s*s*A.y+2*t*s*C.y+t*t*B.y}}),plen=P=>{let l=0;for(let k=1;k<P.length;k++)l+=HY(P[k].x-P[k-1].x,P[k].y-P[k-1].y);return l}
function strand(P,tint,I,off=()=>0,gw=.006){let Lt=plen(P)
for(let k=1,s=0,f=0;k<P.length;k++){let a=P[k-1],b=P[k],l=HY(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l
for(;f<l;f+=.5,s+=.5){let x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,o=off(s,s/Lt),i=I(s/Lt)
dC(x+nx*o,y+ny*o,.7,i/3.5,tint,xR,xG,xB)
if(s%3==0)dC(x,y,5,gw*i,tint,xR,xG,xB);
}
f-=l}}
let L0={x:Lx,y:Ly},t0x=SP[6].x-SP[0].x,t0y=SP[6].y-SP[0].y,t0=HY(t0x,t0y),redP=[...qb(L0,{x:SP[0].x-t0x/t0*30,y:SP[0].y-t0y/t0*30},SP[0],40),...SP.slice(1,KC+1)]
for(let sd of[1,-1])strand(redP,RED,f=>.03+.17*pow(f,.8),s=>sd*1.5*sin(s*TAU/18),.004)
//helix;34 catenary
let GREY=[.5,.48,.48],CLP=[460.33,847.69],/*G52:pivot stays*/CLN=NEWC.P[FO(NEWC.P.length*.45)],CA=330,
lo=CLN[0]-600,hi=RA.x+600,cat=x0=>cosh((RA.x-x0)/CA)-cosh((CLN[0]-x0)/CA)-(CLN[1]-RA.y)/CA
for(let it=0;it<60;it++){let m=(lo+hi)/2;if(cat(m)>0)lo=m;else hi=m}
let CX0=lo,CC=RA.y+CA*cosh((RA.x-CX0)/CA),CAT=[]
for(let x=RA.x;x>=CLN[0];x-=.1)CAT.push({x,y:CC-CA*cosh((x-CX0)/CA)})
let LC=plen(CAT),RT0=5*deg,ed=[824-CLP[0],1009-CLP[1]],E0=[CLP[0]+ed[0]*cos(RT0)+ed[1]*sin(RT0),CLP[1]-ed[0]*sin(RT0)+ed[1]*cos(RT0)],emDim=(x,y,X=E0[0],Y=E0[1])=>.2+.8*sf(480,880,HY(x-X,y-Y))
for(let k=1,s=0,f=0;k<CAT.length;k++){let a=CAT[k-1],b=CAT[k],l=HY(b.x-a.x,b.y-a.y)||1e-6,nx=(a.y-b.y)/l,ny=(b.x-a.x)/l
for(;f<l;f+=.5,s+=.5){let x=a.x+(b.x-a.x)*f/l,y=a.y+(b.y-a.y)*f/l,u=s/LC,
dm=emDim(x,y)*(1-sf(LC-130,LC-86,s))
if(dm<=0)continue
let g=.6*sf(.5,1,u),amp=3.2*sf(0,24,s)*(1+.2*g),dsat=.85*sf(0,30,s)
for(let q3=0;q3<3;q3++){let ph=TAU*s/24+TAU*q3/3,z=sin(ph),
tint=(q3<2?RED:BLUE).map((c,q)=>{let h=c+(GP[q]-c)*dsat;return h+(GREY[q]-h)*g})
dC(x+nx*amp*cos(ph),y+ny*amp*cos(ph),.7,dm*.6*(.5+.3*z)*(1-.3*g)*(1-.3*dsat)/3.5,tint,xR,xG,xB)
if(q3==0&&s%3==0)dC(x,y,5,dm*.012*(1-.8*g)*(1-.5*dsat),tint,xR,xG,xB);}}
f-=l}
let aR=AT(RA.y-Ly,RA.x-Lx),rR=HY(RA.x-Lx,RA.y-Ly),aN=AT(apex.y-Ly,apex.x-Lx),rN=HY(apex.x-Lx,apex.y-Ly),dA=((aR-aN)%TAU+TAU)%TAU
strand(Array.from({length:401},(_,k)=>{let f=k/400,a=aR-dA*f,r=rR+(rN-rR)*(.5*f+.5*f*f*(3-2*f))
return{x:Lx+cos(a)*r,y:Ly+sin(a)*r}}),BLUE,f=>.27-.1*f)
//10 ghost border
let A0=56,B0=50,hol=(x,y)=>{let vx=x-O.x,vy=y-O.y;return HY((vx*ex+vy*ey)/A0,(vy*ex-vx*ey)/B0)},FLOOR=[6,5,4]
function ground(r){let a=C1((r-150)/112)
return 30*a*a*(3-2*a)*exp(-max(0,r-262)/190)}
let img=GD(0,0,W,H),px=img.data
for(let y=0;y<H;y++){let band=1-sf(150,245,abs(y+.5-Ly))
for(let x=0;x<W;x++){let i=y*W+x,j=i*4,r=HY(x+.5-Lx,y+.5-Ly)
if(r<MIRROR){
px[j]=min(240,xR[i]*255);px[j+1]=min(240,xG[i]*255);px[j+2]=min(240,xB[i]*255);px[j+3]=255
continue}
let sh=min(.95,shadow[i]),tooth=.6*HS(x,y)+.4*HS(x>>1,(y>>1)+7919),gap=sf(Lx+80,Lx+170,x)*band,gnd=ground(rDisc(x+.5,y+.5))*(1-.97*gap)*(.8+.2*tooth),dm=emDim(x+.5,y+.5),bl=min(1,bloom[i])*255*dm,R0=gnd*warm[0]*(1-sh)+bl*warm[0],G0=gnd*warm[1]*(1-sh)+bl*warm[1],B0=gnd*warm[2]*(1-sh)+bl*warm[2],hv=hol(x+.5,y+.5)
if(hv<2.6){let m=1-.72*pow(1-sf(.9,2.6,hv),1.4),f=sf(1,.8,hv)
R0=R0*m*(1-f)+FLOOR[0]*f;G0=G0*m*(1-f)+FLOOR[1]*f;B0=B0*m*(1-f)+FLOOR[2]*f}
R0+=stR[i]*255*dm;G0+=stG[i]*255*dm;B0+=stB[i]*255*dm
R0+=min(.95,xR[i])*255;G0+=min(.85,xG[i])*255;B0+=min(.95,xB[i])*255
let c=sCov[i]
if(c>0){R0=R0*(1-c)+sR[i]*dm;G0=G0*(1-c)+sG[i]*dm;B0=B0*(1-c)+sB[i]*dm}
let rm=rimL[i]*255*dm;R0+=rm;G0+=rm*.1;B0+=rm*.07
let co=min(1,cool[i])*150*dm
R0+=co*.9;G0+=co*.93;B0+=co
px[j]=min(240,R0);px[j+1]=min(240,G0);px[j+2]=min(240,B0)
px[j+3]=255}}
for(let j=0;j<px.length;j+=4)for(let q of Q3)px[j+q]=min(200,px[j+q])
let RT=5*deg,rc=cos(RT),rs=sin(RT),rot=(x,y)=>[CLP[0]+(x-CLP[0])*rc-(y-CLP[1])*rs,CLP[1]+(x-CLP[0])*rs+(y-CLP[1])*rc],SS=.74,SA=[470,20],HZ=648,sky=(x,y)=>[SA[0]+(x-SA[0])*SS,SA[1]+(y-SA[1])*SS];{let src=px.slice(),C=[0,0,0]
for(let y=0;y<=HZ;y++)for(let x=0;x<W;x++){C[0]=C[1]=C[2]=0
for(let q4=0;q4<4;q4++){
let qx=SA[0]+(x+.25+.5*(q4&1)-SA[0])/SS,qy=SA[1]+(y+.25+.5*(q4>>1)-SA[1])/SS,dx=qx-CLP[0],dy=qy-CLP[1],sx=min(W-1.01,max(0,CLP[0]+dx*rc+dy*rs-.5)),sy=min(H-1.01,max(0,CLP[1]-dx*rs+dy*rc-.5)),x0=FO(sx),y0=FO(sy),fx=sx-x0,fy=sy-y0,k=(y0*W+x0)*4
for(let q of Q3)C[q]+=(src[k+q]*(1-fx)+src[k+4+q]*fx)*(1-fy)+(src[k+4*W+q]*(1-fx)+src[k+4*W+4+q]*fx)*fy}
let j=(y*W+x)*4;for(let q of Q3)px[j+q]=C[q]/4}}
let n2=(x,y)=>{let i=FO(x),k=FO(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v),
a=HS(i,k),b=HS(i+1,k),c=HS(i,k+1),d=HS(i+1,k+1)
return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv}
//46 frost grains
let FZ=1300,K=4.6,FC=[127,142,166],OLD={x:548,y:656},G2S=(gx,gz)=>{let d=100*FZ/gz;return[540+gx*d/100,HZ+d]},S2G=(X,Y)=>{let d=Y-HZ;return[(X-540)*100/d,100*FZ/d]},grain=(X,Y,p,sd=0)=>{let d=Y-HZ,gq=(X-540)*100/d/1.1,L=Math.log(d)*100/1.1,ci=FO(gq),cj=FO(L)
if(HS(ci,cj+9001+sd)>=p)return 0
let dx=gq-ci-.3-.4*HS(ci+71+sd,cj),dy=L-cj-.3-.4*HS(ci,cj+5313+sd)
return sf(.32,.1,HY(dx,dy))*(.3+.7*HS(ci+3+sd,cj+3)**2)}
//59 stomp dish
let DC0=[3,429],DR=33
for(let y=HZ;y<H;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,d=Y-HZ,j=(y*W+x)*4,[gx,gz]=S2G(X,Y),r=HY(gx-DC0[0],gz-DC0[1])/DR,m=sf(1,.985,r),
tw=1-m*(.6+.3*exp(-(((gx-3)/18)**2+((gz-416)/9)**2))),lip=sf(.995,1.01,r)*sf(1.05,1.02,r)*sf(-.2,.6,(DC0[1]-gz)/DR),eo=HY((X-OLD.x)/132,(Y-OLD.y)/27),g=grain(X,Y,(.2+.4*sf(10,420,d))*tw)*sf(.5,1,eo)*tw,haze=exp(-d/24)*(.4+.6*sf(.3,1,eo)),film=.07*n2(X/2.5,Y/1.7)*sf(0,200,d)*tw,br=.45+.55*sf(0,280,d)
for(let q of Q3)px[j+q]=[8,10,14][q]*(.6+.4*sf(0,300,d))*(1-.5*m)+FC[q]*(g*br+film+.9*lip)+[30,36,46][q]*.7*haze}
PD(img,0,0)
let Bw={x:OLD.x,y:760,rx:175,ry:46,D:185};//49-50's bowl
let HOT={x:824,y:1009}
//28 frost plate
let plate=(P,x,y,sz,a)=>{for(let k=0;k<6;k++){let b=a+k*TAU/6,c=cos(b),d=sin(b)*.9
P.moveTo(x,y);P.lineTo(x+c*sz,y+d*sz)
if(sz>2.2)for(let f of[.4,.68])for(let o of[-1,1]){let X=x+c*sz*f,Y=y+d*sz*f,e=b+o*TAU/6,l=sz*(.5-.4*f)
P.moveTo(X,Y);P.lineTo(X+cos(e)*l,Y+sin(e)*l*.9)}}
};//26 calf's bed
let curve=(Q,p)=>{let n=Q.length
p.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2)
for(let k=0;k<n;k++){let a=Q[k],b=Q[(k+1)%n];p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
p.closePath()}
//49 kiln,50 mend
let POOL={x:Bw.x-4,y:Bw.y+20,rx:88,ry:14},craze=(X,Y,A,B)=>{let u=X/A,v=Y/B,iu=FO(u),iv=FO(v),f1=9,f2=9,c1=0//54,78 sunk
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){let cu=iu+a,cv=iv+b,du=u-cu-HS(cu,cv+404),dv=v-cv-HS(cu+808,cv),e=HY(du,dv)
if(e<f1){f2=f1;f1=e;c1=HS(cu+17,cv+29)}else if(e<f2)f2=e}
return[sf(.12,.03,f2-f1),c1]}
let bA=(X,Y)=>{let B=Bw,dx=(X-B.x)/B.rx,dy=(Y-B.y)/B.ry,e=HY(dx,dy),ang=AT(dy,dx),gr=grain(X,Y,.5,707),
eL=1+.03*(n2(ang*3+4,3)-.5),C,cr
if(e<=eL){let far=sf(.35,-.85,dy/(e||1)),[cl,cd]=craze(X,Y,8,3.6),rg=0
if(e<.86*eL){
let wm=exp(-HY((X-POOL.x)/(POOL.rx+24),(Y-POOL.y)/16)),u=X-B.x,v=Y-B.y-2,h=HY(u/140,v/28)
rg=sf(1.6,.5,abs(h-1)*h/HY(u/19600,v/784));//54 tide;80 old ring
C=[12,30,23].map((v,q)=>v*(.7+.5*sf(.86,.3,e))+[110,52,12][q]*.35*wm);cr=.8
}else{
let p=C1(1-((e/eL-.93)/.07)**2),st=.55+.45*HS(FO((X-B.x+400)/9),11),gl=[26,72,48].map(v=>v*(.75+.45*p)),mt=[40,52,50].map((v,q)=>v+FC[q]*.28*gr)
C=gl.map((v,q)=>mt[q]+(v-mt[q])*far)
let rf=far*p*p*p*st*sf(1.1,.2,abs(dx));C=C.map((v,q)=>v+[255,150,58][q]*.06*rf);cr=1}
let k=cl*cr*(.55+.45*cd);return lit(C.map((v,q)=>(v*=1-.7*k)+([236,226,198][q]-v)*rg),X,Y,cl)}
let t=(Y-B.y)/B.D,ax=abs(dx);if(t<0)return null
let se=ax**2.6+t**2.6,foot=ax<.3&&t<1.07
if(se>1&&!foot)return null
let gz=.56+.1*(n2(dx*6+11,2)-.5)+.03*sin(dx*13)
if(t<gz&&se<=1){
let[cl,cd]=craze(X,Y,9,6.5),sh=exp(-(((dx+.48)/.09)**2))*(1-.7*t),ed=sf(.8,1,se)*(1-.5*t)
let thick=sf(gz-.08,gz-.01,t)
C=[14,36,27].map((v,q)=>v*(.6+.5*ax*ax)*(1-.35*thick)+[70,104,100][q]*.25*sh+[120,70,30][q]*.22*ed)
let k=cl*(.55+.45*cd);return lit(C.map(v=>v*(1-.6*k)),X,Y,cl)}
return[58,48,40].map((v,q)=>v*(.55+.35*ax+.2*gr)*(1-.4*sf(.8,1.07,t))+FC[q]*.18*gr)}
//51 root on crazing
let amber=(pe,u)=>{let g=pow(1-pe*pe,.7),hl=sf(.3,.9,u)*sf(1,.8,pe),C=[22+28*g,8+12*g,1+2*g].map((v,q)=>v+([96,46,10][q]-v)*.25*hl)
if(u<0)C=C.map(v=>v*(1-.45*sf(.6,1,pe)));let a=C1((1-pe)*7+.1);return C.map((v,q)=>v*a+[10,24,18][q]*(1-a))}
let crz=(X,Y)=>craze(X,Y,...(HY((X-Bw.x)/Bw.rx,(Y-Bw.y)/Bw.ry)<=1?[8,3.6]:[9,6.5]))[0],dense=Q=>{let G=[];for(let k=1;k<Q.length;k++){let a=Q[k-1],b=Q[k],n=ceil(HY(b[0]-a[0],b[1]-a[1]))
for(let i=0;i<n;i++)G.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n])}G.push(Q.at(-1));return G},
RGd=dense([[583.5,718.5],[596,727],[622,740],[662,750],[700,757],[719,770],[714,796],[692,822],[652,840],[602,850],[548,854],[510,855],[500,866],[512,890],[534,918],[546,944],[549,958]]),ROOT=[];{let p=RGd[0].slice()
for(let i=0;i<RGd.length;i++){let g=RGd[min(i+1,RGd.length-1)],t=RGd[min(i+5,RGd.length-1)],dl=HY(t[0]-p[0],t[1]-p[1])||1,ux=(t[0]-p[0])/dl,uy=(t[1]-p[1])/dl,
best=g,bs=-1e9
for(let o of[-1.2,-.6,0,.6,1.2]){let c=[p[0]+ux-uy*o,p[1]+uy+ux*o],dv=HY(c[0]-g[0],c[1]-g[1]),sc=(c[1]<860?crz(...c):0)-.05*dv*dv;if(sc>bs){bs=sc;best=c}}
p=best;ROOT.push(p)}}
let RL=ROOT.length,RI=k=>.05+.5*exp(-9*k/RL),DC=[[437,797],[443,806],[441,814],[449,822],[454,833],[452,840],[461,846],[470,852],[478,855],[485,861]],RX0=FO(Bw.x-Bw.rx*1.05),RY0=FO(Bw.y-Bw.ry*1.1),RW=ceil(Bw.rx*2.1)+2,RH=ceil(Bw.ry*1.1+Bw.D*1.08)+2,RF=FA(RW*RH),stamp=(X,Y,r,f)=>{for(let y=max(0,FO(Y-r-RY0));y<=min(RH-1,ceil(Y+r-RY0));y++)for(let x=max(0,FO(X-r-RX0));x<=min(RW-1,ceil(X+r-RX0));x++){let i=y*RW+x;RF[i]=f(RF[i],HY(x+RX0+.5-X,y+RY0+.5-Y))}}
ROOT.map(([X,Y],k)=>{let I=RI(k);stamp(X,Y,9,(v,d)=>max(v,I*sf(9,3,d)))})
for(let[X,Y]of dense(DC))stamp(X,Y,12,(v,d)=>v*sf(4,12,d))
let lit=(C,X,Y,cl)=>{let x=FO(X)-RX0,y=FO(Y)-RY0,g=x<0||y<0||x>=RW||y>=RH?0:RF[y*RW+x];if(!g)return C
let a=g*(.1+.9*cl);return C.map((v,q)=>v*(1-.3*a)+[190,232,66][q]*a)};
{KF(2,3,5,.75);EL(Bw.x,Bw.y+Bw.D+10,Bw.rx*.62,12,0)
let x0=FO(Bw.x-Bw.rx*1.05),x1=ceil(Bw.x+Bw.rx*1.05),y0=FO(Bw.y-Bw.ry*1.1),y1=ceil(Bw.y+Bw.D*1.08),bw=x1-x0+1,bh=y1-y0+1,sd=GD(x0,y0,bw,bh),dd=sd.data
for(let yy=0;yy<bh;yy++)for(let xx=0;xx<bw;xx++){let A=[0,0,0],cv=0
for(let s=0;s<9;s++){let r=bA(x0+xx+(s%3+.5)/3,y0+yy+(FO(s/3)+.5)/3);if(!r)continue
for(let q of Q3)A[q]+=r[q];cv++}
if(!cv)continue;let j=(yy*bw+xx)*4
for(let q of Q3)dd[j+q]=dd[j+q]*(1-cv/9)+A[q]/9}
PD(sd,x0,y0)}
let crest=x=>Bw.y-.93*Bw.ry*sqrt(max(0,1-((x-Bw.x)/(.93*Bw.rx))**2)),QW=[[4,0],[9,7],[13,12],[16,19],[22,25],[25,33]],SEED=[Bw.x+.5*Bw.rx,crest(Bw.x+.5*Bw.rx)]
SV();LR();$.lineJoin='round';{let P=[];for(let u=-52;u<=56;u+=6)P.push([SEED[0]+u,crest(SEED[0]+u)+1.6*(HS(u+60,5)-.5)])
let Q=QW.map(([u,v])=>[SEED[0]+u,SEED[1]+v])
for(let[L,c,w,o]of[[P,Rg(150,205,170,.4),.8,1.4],[Q,Rg(150,205,170,.3),.7,1.2],[P,Rg(3,7,5),2.2,0],[Q,Rg(3,7,5),1.6,0]]){SW(c,w);PLN(L,o);ST()}}
let DD=dense(DC),GAPW=24;
{//51 dead crack
let Q=[[449,822],[439,831],[434,842]],wC=s=>max(.75+2.6*(1-sf(26,38,s)),s>71&&s<87?4.4*sin(PI*(s-71)/16):0)
for(let[L,c,w,o]of[[DC,Rg(150,205,170,.3),.8,1.5],[Q,Rg(150,205,170,.16),.6,1.2],[Q,Rg(2,5,4),.8,0]]){SW(c,w);PLN(L,o);ST()}
$.strokeStyle=Rg(2,5,4);for(let k=1;k<DD.length;k++){LW(wC(k));BM(...DD[k-1]);LI(...DD[k]);ST()}}
let INK=Rg(3,3,4),RIP='255,178,92';//75 hooks cut
RS();//34 rime
{SV();$.setTransform(SS,0,0,SS,SA[0]*(1-SS),SA[1]*(1-SS));[DF.x,DF.y]=rot(DF.x,DF.y)//36 it leans
let TP=DF.P.map(p=>rot(...p)),ci=FO(TP.length*.45),[X,Y]=TP[ci],ts=AT(TP[ci+1][1]-TP[ci-1][1],TP[ci+1][0]-TP[ci-1][0])
GA(emDim(DF.x,DF.y,HOT.x,HOT.y))//41 rime dims
let bare=(x,y)=>HY(x-X,y-Y)<8,cr=(i,j)=>HS(i*7+3,j+977),NP=new Path2D(),R0=DF.R*.95
SK(3,176,198,226,.3);BG();TP.map(p=>bare(...p)?MV(...p):LI(...p));ST()
SK(.6,210,226,250,.6);BG();Ac(DF.x,DF.y,R0,0,TAU);ST()
for(let k=0;k<44;k++){let a=k*TAU/44+.1*cr(k,1),b=a+(cr(k,3)-.5)*.7,l=1.5+3.5*cr(k,2),x0=DF.x+cos(a)*R0,y0=DF.y+sin(a)*R0
NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l)}
for(let k=2;k<TP.length-1;k+=3){let t=AT(TP[k+1][1]-TP[k-1][1],TP[k+1][0]-TP[k-1][0])
for(let s of[-1,1]){let b=t+s*(1.25+.5*(cr(k,s+5)-.5)),l=1.2+3*cr(k,s+8),x0=TP[k][0]-sin(t)*s*1.8,y0=TP[k][1]+cos(t)*s*1.8
if(!bare(x0,y0)){NP.moveTo(x0,y0);NP.lineTo(x0+cos(b)*l,y0+sin(b)*l)}}}
for(let k=0;k<4;k++){let a=-2.2+1.1*k;plate(NP,DF.x+cos(a)*(R0+1),DF.y+sin(a)*(R0+1),2.2+.6*cr(k,11),cr(k,12)*TAU)}
SK(.65,224,238,255,.55);$.stroke(NP)
KF(3,3,4,.9);EL(X,Y,5,7,ts)
SK(.6,120,124,132,.5);BG();EP(X,Y,2.6,4.8,ts,.4,2.2);ST()
RS()}
//55-57 pools,seam
{let E=sky(...rot(pxX+.5,pxY+.5)),[X0,Y0]=DD[86],Y1=Y0+13+GAPW,YM=(Y0+Y1)/2,B0=Y0-39,BD=[X0+2,YM-7],
SM=YM+5.5,SP=[X0-1.6,Y1-6]
let id=GD(0,0,W,H),P=id.data,CL=[.59,.73,.91],WM=[1,.62,.3]
for(let y=0;y<H;y++){let Y=y+.5,g=sf(HZ-6,HZ+30,Y),air=1-sf(520,630,Y),o=(.48+.08*g)*(1-.5*air),dy=Y-SM,up=sf(-2,-4,dy),dn=sf(2,4,dy),sv=sf(4,1.8,abs(dy))
for(let x=0;x<W;x++){let X=x+.5,j=(y*W+x)*4,d=HY(X-E[0],Y-E[1]),
b=up*exp(-((X-BD[0])**2+(Y-BD[1])**2)/170),s=dn*exp(-((X-SP[0])**2+(Y-SP[1])**2)/120),sm=1-.8*sv*sf(36,22,abs(X-X0)),k=o*sm*(1+2*b+2.4*s),hz=4*exp(-d*d/60)
for(let q of Q3)P[j+q]=min(255,P[j+q]*k+CL[q]*(hz+7*b)+WM[q]*9*s)}}
PD(id,0,0)
//62 drag&stamp
let SG=[-86,410],[SX,SY]=G2S(...SG),gk=SY-HZ,gs=gk/74;
{let im=GD(0,860,560,110),P=im.data
for(let y=860;y<970;y++)for(let x=0;x<560;x++){let X=x+.5,Y=y+.5,[gx,gz]=S2G(X,Y),a=gx-SG[0],b=gz-SG[1],r=HY(a,b),j=((y-860)*560+x)*4;if(bA(X,Y))continue
let q=1-2*abs((AT(b,a)*10.2+.8*n2(r/9,3)+40)%1-.5),s=((1.9*q**(2+12*exp(-r/22))-.45)*exp(-r/80)+.3*sin(r*.55)*sf(10,30,r)*exp(-r/60))*sf(-30,-58,gx)*sf(7,12,r)
for(let q of Q3)P[j+q]=P[j+q]*(1+.8*s)+FC[q]*(.2*s+.4*max(0,s)**2)}
PD(im,0,860)}
//63 avalanche
let CK=F3(),cr=mk(0x5eed63),par=()=>min(1500,8*(1-cr())**-.87),NC=0,
ink=(P,w)=>{for(let k=1;k<P.length;k++){let[a,b]=P[k-1],[c,d]=P[k],n=ceil(HY(c-a,d-b)*2)
for(let i=0;i<n;i++){let x=a+(c-a)*i/n,y=b+(d-b)*i/n,v=w(k/P.length,x,y)/2+.5
for(let Y=max(0,FO(y-v));Y<=min(H-1,y+v);Y++)for(let X=max(0,FO(x-v));X<=min(W-1,x+v);X++){let e=v-HY(X+.5-x,Y+.5-y),i=Y*W+X;if(e>0)CK[i]=max(CK[i],min(1,e))}}}},
grow=(gx,gz,h,L,dp)=>{let P=[G2S(gx,gz)],h0=h;NC++
for(let s=0;s<L;s+=2){h+=(cr()-.5)*.5+(h0-h)*.1;let st=2/HY(cos(h)*1300/gz,sin(h)*13e4/gz/gz);gx+=cos(h)*st;gz+=sin(h)*st;let p=G2S(gx,gz)
if(gz<50||p[0]<-3||p[0]>W+3||p[1]<HZ+1||p[1]>H||p[1]>970&&p[0]>248&&p[0]<848)break;P.push(p)
if(dp<5&&NC<2e3&&cr()<.05)grow(gx,gz,h+(cr()<.5?-1:1)*(.35+.7*cr()),min(.85*(L-s),3*par()),dp+1)}
let f=(L/1500)**.6;ink(P,(t,x,y)=>(1.1+2.6*f)*(1-.7*t)*min(1.2,(y-HZ)/317+.15))}
for(let k=0;k<72;k++){let a=(k+cr())*TAU/72;grow(...S2G(SX+3*gs+cos(a)*42,SY-3+sin(a)*15),-a,120+6*par(),0)}
//77 hairline cut
{let im=GD(0,0,W,H),P=im.data;for(let i=0;i<N2;i++){let m=CK[i],x=i%W,y=(i-x)/W;if(!m||y>700&&y<960&&x>368&&x<730&&bA(x+.5,y+.5))continue
for(let q of Q3)P[i*4+q]*=1-m}PD(im,0,0)}
{
let LP=[];for(let k=0;k<=720;k++){let th=AT((BD[1]-Bw.y)/Bw.ry,(BD[0]-Bw.x)/Bw.rx)+k*TAU/720,eL=.99*(1+.03*(n2(th*3+4,3)-.5));LP.push([Bw.x+eL*Bw.rx*cos(th),Bw.y+eL*Bw.ry*sin(th)])}
SK(1.1,124,130,140);BG();LP.map((p,k)=>k?LI(...p):MV(...p));ST()
let KR=21,s=0,nx=0,u=0;for(let k=1;k<LP.length;k++){s+=HY(LP[k][0]-LP[k-1][0],LP[k][1]-LP[k-1][1]);if(s<nx)continue
let[x,y]=LP[k].map(Rn);KF(150,160,178);FR(x-3,y,6,1);FR(x,y-2,1,4)
KF(212,222,238);FR(x-1,y,2,1);FR(x,y-1,1,2);nx+=KR*[1,2.2,1.4][u++%3]}}
}
//64 fog under lid
{let im=GD(0,0,W,H),P=im.data,S=P.slice(),T=589,Y0=948,B=F3()
for(let y=1;y<712;y++)for(let x=1;x<W-1;x++){let i=y*W+x,j=4*i
if(y<T-2)for(let c of Q3)P[j+c]=1.8*S[j+c]-.2*(S[j+c-4]+S[j+c+4]+S[j+c-4*W]+S[j+c+4*W])
else if(y>T-9)for(let v=-6;v<=6;v+=2)for(let u=-6;u<=6;u+=2){let k=4*((y+v)*W+min(W-1,max(0,x+u)));B[i]+=(S[k]+S[k+1]+S[k+2])/147}}
for(let y=T-8;y<712;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,i=y*W+x,a=sf(T-1.5,T+1.5,Y)*(1-.4*sf(T+2,650,Y))*sf(710,650,Y)*exp(-(((X-560)/470)**2))*(.85+.3*n2(X/40,Y/8)),w=exp(-(((X-600)/120)**2))*sf(605,690,Y)
for(let c of Q3){let v=P[4*i+c]+(B[i]-P[4*i+c])*min(1,1.5*a);P[4*i+c]=v+([40,43,50][c]+[50,28,8][c]*w-v)*.5*a}}
for(let y=T;y<Y0;y++){let Y=y+.5,u=(Y0-Y)/(Y0-T),xc=596+4*sf(Y0,Y0-60,Y)+2*sin(Y*.05)+1.2*sin(Y*.13+1),hw=7+3*u+260*sf(670,T,Y)**2,
A=(.45-.3*u)*sf(Y0,Y0-8,Y)*(1-.3*sf(660,T,Y)),C=[214,118,48].map((v,c)=>v+([116,120,128][c]-v)*sf(0,.55,u))
for(let x=max(0,FO(xc-hw*2.5));x<min(W,xc+hw*2.5);x++){let d=(x+.5-xc)/hw,a=A*exp(-d*d)*(.7+.6*n2(x/5,Y/16)),j=(y*W+x)*4;for(let c of Q3)P[j+c]+=(C[c]-P[j+c])*a}}
PD(im,0,0)}
//65 one slack loop
{SV();LR();$.lineJoin='round'
let fea=(x,y,s,rot,C,al,rime)=>{let r=mk(65065),B=[];ZT(x,y);Ro(rot);$.globalAlpha*=al
for(let k=0;k<54;k++){let f=.15+.85*r(),a=r()*TAU,b=a+(r()-.5)*1.8,l=(4+7*r())*s,by=-7*s*f
B.push([0,by,cos(a)*l*.5+cos(b)*l*.25,by+sin(a)*l*.5+sin(b)*l*.25,cos(a)*l,by+sin(a)*l*.9,a])}
{let w=.8,dy=0;$.strokeStyle=C
for(let[a,b,c1,d,e,g,h]of B){LW(w*s**.4);BM(a,b+dy);QC(c1,d+dy,e,g+dy);ST()
LW(.45*s**.4);for(let t of[.4,.65,.85]){let X=c1+(e-c1)*t,Y=d+(g-d)*t+dy;for(let o of[-.9,.9]){BM(X,Y);LI(X+cos(h+o)*1.8*s,Y+sin(h+o)*1.8*s)}}ST()}}
SW(C,1.3*s**.6);BM(0,0);QC(.6*s,-4*s,0,-7*s);ST()
if(rime){let NP=new Path2D();B.map(([,,,,e,g],k)=>{if(k%2)plate(NP,e,g,1.4+.9*(k%3),k)});SK(.5,236,246,255,.85);$.stroke(NP)
KF(240,248,255,.8);B.map(([,,,,e,g],k)=>{if(k%3==1)AR(e,g,.55)})}
RS()}
var HA=(x,y,r,c,a)=>{let g=RGr(x,y,0,x,y,r);CS(g,0,Rg(c,a));CS(g,1,Rg(c,0));GL();FS(g);AR(x,y,r);GSO()}
//66 birth and mate
let F=[594,906],E=sky(...rot(pxX+.5,pxY+.5)),dl=HY(E[0]-F[0],E[1]-F[1]),u=[(E[0]-F[0])/dl,(E[1]-F[1])/dl],v=[-u[1],u[0]],p=18,K=[F[0]+u[0]*282,F[1]+u[1]*282],at=(i,j)=>[K[0]+p*(v[0]*i+u[0]*j),K[1]+p*(v[1]*i+u[1]*j)]
var cr2=(P,n)=>{let Q=[];for(let i=0;i<P.length-1;i++){let[a,b,c,d]=[P[max(0,i-1)],P[i],P[i+1],P[min(P.length-1,i+2)]]
for(let k=0;k<n;k++){let t=k/n,t2=t*t,t3=t2*t;Q.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}Q.push(P.at(-1));return Q}
let H=[E[0]+12,E[1]+15],S0=at(0,2);var BQ=S0;let FL=cr2([S0,[628,500],[664,330],[628,150],[520,62],[360,34],[210,70],[128,190],[172,292],[290,356],[400,400],H],60),
L=[0];for(let i=1;i<FL.length;i++)L.push(L[i-1]+HY(FL[i][0]-FL[i-1][0],FL[i][1]-FL[i-1][1]))
let ia=0;FL.map((q,i)=>{if(q[1]<FL[ia][1])ia=i});let LT=L.at(-1),YA=FL[ia][1],D=16,L9=LT-10*D,
pAt=s=>{let i=0;while(i<FL.length-2&&L[i+1]<s)i++;let f=C1((s-L[i])/(L[i+1]-L[i]||1));return[FL[i][0]+(FL[i+1][0]-FL[i][0])*f,FL[i][1]+(FL[i+1][1]-FL[i][1])*f]}
let NI=90,SA=[],BE_=k=>CW[(k+22)%12],QS=[0];for(let k=1;k<NI;k++)QS.push(QS[k-1]+BE_(k).w+BE_(k).g);QS.map(q=>SA.push(q*L9/QS[NI-1]))//94 loop echoes the calf
for(let j=1;j<11;j++)SA.push(L9+j*D);let DOT=SA.map(pAt);//69 staircase
let BT=DOT.slice(NI),H0=H[0],BY=BT.map(([,y],k)=>y+11+6*k),FY=BY[9],NP=new Path2D();var HKG,GT,STB=[(BT[9][0]+H0)/2,FY]//94 bottom stair
NP.moveTo(...BT[0]);BT.map(q=>NP.lineTo(...q));NP.lineTo(H0,FY);for(let k=8;k>=0;k--){NP.lineTo(BT[k+1][0],BY[k]);NP.lineTo(BT[k][0],BY[k])}NP.closePath()
GA(.04);SV();Cl(NP);GL();{let g=RGr(H0,FY-14,0,H0,FY-14,175);CS(g,0,Rg(214,234,255,.78));CS(g,.45,Rg(140,182,236,.4));CS(g,1,Rg(90,130,200,.04));FS(g);FR(BT[0][0]-2,BT[0][1]-30,H0-BT[0][0]+4,FY-BT[0][1]+40)}
GSO();SK(.5,200,218,240,.13);BG();for(let t=BT[0][0]-90;t<H0+4;t+=6){MV(t,BT[0][1]-20);LI(t+90,BT[0][1]+70);MV(t+90,BT[0][1]-20);LI(t,BT[0][1]+70)}ST();RS()
//70 regulator
let RL=80,PV=[H0+64+sin(.2)*RL,H[1]-35-cos(.2)*RL],BC=[PV[0]-sin(.2)*RL,PV[1]+cos(.2)*RL],BE=[BC[0]+8*cos(.2),BC[1]+8*sin(.2)],bv=[BC[0]-H0,BC[1]-H[1]],bn=HY(...bv)/D,C3=[1,2,3].map(k=>[H0+bv[0]*k/bn,H[1]+bv[1]*k/bn]),sG=0;while(pAt(sG)[1]>H[1]+14)sG++;let G=pAt(sG),sT=sG+8*D
LR();for(let k=0;k<9;k++){SK(.8,214,206,190,.42);BM(BT[k][0],BT[k][1]+5);LI(BT[k][0],BY[k]);ST()}GA(.33)
LJ('butt');SK(3,16,10,6,.6);BM(BT[0][0],BY[0]);for(let k=0;k<9;k++){LI(BT[k+1][0],BY[k]);LI(BT[k+1][0],BY[k+1])}LI(BC[0],FY);ST()
SK(1.1,232,236,242,.8);ST()
SK(.7,214,224,240,.45);BG();C3.map(([x],k)=>{MV(x-6,FY-8);LI(x-6,FY-2);LI(x+6,FY-2);if(k<2)LI(x+6,FY-8)});ST()
LR();SK(.9,232,226,212,.6);BM(H0,H[1]+10);QC(H0+3,FY-22,H0+15,FY-13);ST();BM(H0+15,FY-13);LI(H0+13,FY-5);MV(H0+15,FY-13);LI(H0+22,FY-7);ST()
let RN=[H0,H[1]+6],RC=[(H0+G[0])/2,(RN[1]+G[1])/2+6]
SK(4,140,182,236,.22);BM(...RN);QC(...RC,...G);ST();SK(1.1,214,234,255,.9);ST()
let trap=a=>{let d=[-sin(a),cos(a)],c=[PV[0]+d[0]*RL,PV[1]+d[1]*RL],e=[cos(a)*8,sin(a)*8]
SK(.8,214,206,190,.55);BG();[-1,1].map(s=>{MV(c[0]+s*e[0],c[1]+s*e[1]);LI(c[0]+s*e[0]-d[0]*RL,c[1]+s*e[1]-d[1]*RL)});ST()
SK(5,16,10,6,.8);BM(c[0]-e[0],c[1]-e[1]);LI(c[0]+e[0],c[1]+e[1]);ST();SK(2.6,236,228,210);ST()}
trap(.2)
SK(3,16,10,6,.8);BM(...BE);LI(...G);ST();SK(1.2,236,228,210);ST()
SK(.55,244,248,255,.95);BG();for(let t=0;t<8*PI;t+=.08){let r=1+.34*t;LI(PV[0]+cos(t)*r,PV[1]+sin(t)*r)}ST();FS('#fff');AR(...PV,1)
fea(E[0],E[1]+15,3.45,1.5,Rg(140,180,232),.5,1)
let dt=(x,y,b,r,m=1,o=AT(1124-y,897-x),Z=s=>EL(x,y,s*1.5,s*.7,o))=>{m*=.85;KF(16,10,6,.7);Z(r+1.8)//110 dots to faint dashes
FS(`rgb(${[204+51*b,198+50*b,184+46*b].map(v=>Rn(v*m))})`);Z(r);KF(255,250,236,(.5+.4*b)*m*m);AR(x-.3*r,y-.3*r,.4*r);},
GV=(x,y,d=HY(x-S0[0],y-S0[1]))=>(.28+.34*sf(40,560,d))*(.5+.5*sf(215,180,d))//73,74 light given away
DOT.map(([x,y],k)=>{if(k<NI&&SA[k]<sT+6||k==DOT.length-1)return;let b=k<NI?sf(S0[1],YA,y):1,e=k<NI?BE_(k-1).h/20:1;dt(x,y,b,(2.3+2.2*b)*((k+1)%10?1:k>NI?2:1.5)*(k<NI?.75*e:1),GV(x,y)*(k<NI?.85:1))});//94 dimmer;one dot short
C3.map(([x,y])=>dt(x,y,1,4.5,GV(x,y)))
{let g=-1;DOT.map(([,y],k)=>{if(k<NI&&SA[k]>=sT+6&&(g<0||y<DOT[g][1]))g=k});var HDT=DOT[g]}//111 one head dot gold;112 drawn last
//71 tear stars
{let s1=sG+8*D,NS=Rn((s1-16)/20)
for(let k=0;k<=NS;k++){let w=k/NS,[x,y]=pAt(s1-(s1-16)*w),r=5.2-3.8*w,M=(a,b,f)=>a.map((v,q)=>Rn(v+(b[q]-v)*f)),c=(w<.5?M([226,224,214],[226,194,114],2*w):M([226,194,114],[176,50,24],2*w-1)).join()
TD.push([x,y,r]);FS(`rgb(${c})`);AR(x,y,r);if(w<.6){KF(255,255,255,.5);AR(x,y,r*.45*(1-w))}}}
{GA(1);let[x,y]=S0,P=t=>[x-u[0]*t,y-u[1]*t]
BG();EP(x,y,30,9,0,0,PI);EP(x,y+.5,25,4,0,PI,0,true);CP();KF(18,22,28);FI()
SK(.8,196,218,246,.75);BG();EP(x,y,30,9,0,.1,PI-.1);ST()
KF(196,224,255);EL(x,y,25,3.6);KF(248,252,255,.6);EL(x-5,y-1,11,1.1)
//71 curl of smoke
SV();LR();let o=[x-2,y-4];for(let i=1;i<=80;i++){let t=i/80,p=t<.8?[x-2-16*t+6*sin(7*t)*t,y-4-90*t]:[o[0]-.9*cos((t-.8)*20),o[1]-.9*sin((t-.8)*20)]
SK(1-.5*t,178,178,184,.34-.2*t);BM(...o);LI(...p);ST();o=p}RS();
[[22,'214,234,255'],[17,'236,228,210'],[20,'190,212,240'],[15,'236,228,210']].map(([l,c],k)=>{KF(c,.75);FR(583+(k%2),715.5-k*2.9,l,1.5)})}
RS()}
//72 lift
{let im=GD(0,0,W,H),S=im.data.slice(),P=im.data,AX=560,sc=y=>.67+.33*sf(480,640,y),FY=[42],IY=FA(2*H)
for(let y=0;y<H;y++)FY.push(FY[y]+sc(y+.5))
for(let r=0,k=0;r<2*H;r++){let Y=r/2+.25;while(k<H-1&&FY[k+1]<=Y)k++;IY[r]=Y<FY[0]?-1:k+min(1,(Y-FY[k])/(FY[k+1]-FY[k]))}
let smp=(x,y,q)=>{x=min(W-1.01,max(0,x-.5));y=min(H-1.01,max(0,y-.5));let a=FO(x),b=FO(y),f=x-a,g=y-b,k=(b*W+a)*4+q;return(S[k]*(1-f)+S[k+4]*f)*(1-g)+(S[k+4*W]*(1-f)+S[k+4*W+4]*f)*g}
for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){let j=(Y*W+X)*4,c=[0,0,0]
for(let q=0;q<4;q++){let y=IY[2*Y+(q>>1)];if(y<0)continue;let x=AX+(X+.25+.5*(q&1)-AX)/sc(y);for(let e of Q3)c[e]+=smp(x,y,e)}
for(let e of Q3)P[j+e]=c[e]/4}
PD(im,0,0)
let MP=(x,y)=>{let k=FO(y);return[AX+(x-AX)*sc(y),FY[k]+(y-k)*(FY[k+1]-FY[k])]},DY=FY[900]-900,GY=Rn(958+DY),BW=(x,y)=>FMK[FO(y)*W+FO(x)]>.5,TM=TD.map(([x,y,r])=>[...MP(x,y),r*sc(y)]),PT=TM.slice(1).reduce((t,p,k)=>t+HY(p[0]-TM[k][0],p[1]-TM[k][1]),0)/(TM.length-1),PR=TM[TM.length>>1][2]//76 pitch,dot
HDT=[...MP(...HDT),AT(1124-HDT[1],897-HDT[0])]//112 head dot lands
//80 tilt 8°
let TLT=8*deg,tc=cos(TLT),ts=sin(TLT),PVt=[Bw.x-.3*Bw.rx,Bw.y+1.07*Bw.D+DY],RO=([x,y],s=ts,a=x-PVt[0],b=y-PVt[1])=>[PVt[0]+a*tc+b*s,PVt[1]-a*s+b*tc],FMK=F3(),PCl=RO([Bw.x-15,Bw.y+DY+29])
{let X0=330,Y0=480,RW=440,RH=360,N=RW*RH,S=GD(0,0,W,H),D=S.data,P=D.slice(),M=FA(N),Q=FA(N),L=[],R=[],
bl=(A,x,y,f,w=RW)=>{let a=FO(x),b=FO(y),u=x-a,v=y-b,g=(i,j)=>f(A,(b+j)*w+a+i);return(g(0,0)*(1-u)+g(1,0)*u)*(1-v)+(g(0,1)*(1-u)+g(1,1)*u)*v}
for(let i=0;i<N;i++){let X=X0+i%RW+.5,Y=Y0+FO(i/RW)+.5-DY,dx=(X-Bw.x)/Bw.rx,t=(Y-Bw.y)/Bw.D,ax=abs(dx)
M[i]=HY(dx,(Y-Bw.y)/Bw.ry)<1.03||t>0&&(ax**2.6+t**2.6<1||ax<.3&&t<1.07)}
for(let i=2*RW;i<N-2*RW;i++){let v=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)v+=M[i+b*RW+a];Q[i]=min(1,v/10)}
for(let y=0;y<RH;y++){let z=-1e3;for(let x=0;x<RW;x++){if(!Q[y*RW+x])z=x;L[x]=z}z=1e4;for(let x=RW;x--;){if(!Q[y*RW+x])z=x;R[x]=z}
for(let x=0;x<RW;x++){let X=X0+x+.5,Y=Y0+y+.5,[sx,sy]=RO([X,Y],-ts),i=y*RW+x,j=4*((Y0+y)*W+X0+x),rx=sx-X0-.5,ry=sy-Y0-.5,
ms=rx<0||ry<0||rx>RW-2||ry>RH-2?0:bl(Q,rx,ry,(A,k)=>A[k]),mo=Q[i],fj=j+8*((x-L[x]<R[x]-x?L[x]:R[x])-x),e=HY((sx-Bw.x)/Bw.rx,(sy-DY-Bw.y)/Bw.ry),pe=HY((X-PCl[0])/86,(Y-PCl[1])/12),u=(PCl[1]-Y)/12,cv=ms*sf(.86,.835,e)*C1((1-pe)*12+.5),pc=amber(min(pe,.999),u),ed=exp(-((((1-pe)*12-1.1)/.9)**2))*sf(-.3,.5,u)
for(let q of Q3){let o=(P[j+q]*(1-mo)+P[fj+q]*mo)*(1-ms)+ms*bl(P,sx-.5,sy-.5,(A,n)=>A[4*n+q],W);o+=(pc[q]-o)*cv*.9;D[j+q]=o+([196,214,240][q]-o)*.85*ed*cv}
FMK[(Y0+y)*W+X0+x]=ms}}
PD(S,0,0)}
STB=MP(...STB);let PN=MP(...BQ),FA2=[594,906+DY],kL=(FA2[0]-PN[0])/(FA2[1]-PN[1]),LX=Y=>FA2[0]+(Y-FA2[1])*kL
let CH=x=>GY+112+6*sin(x/53)+5*n2(x/31,7),CRd=x=>(8+4*n2(x/23,9))*sf(110,190,x)*sf(790,700,x),SDX=300,RP=cr2([[SDX,GY-2],[301,GY+30],[309,GY+68],[336,CH(336)-12],...[390,440,490,530].map(x=>[x,CH(x)-6]),[566,CH(566)-14],[LX(GY+60)-14,GY+56],[LX(GY+22)-4,GY+22],[LX(GY-13),GY-13]],14),RD=[],RLn=0;RP.map((p,k)=>{if(k){let q=RP[k-1],l=HY(p[0]-q[0],p[1]-q[1]);for(let s=0;s<l;s+=1)RD.push([q[0]+(p[0]-q[0])*s/l,q[1]+(p[1]-q[1])*s/l,RLn+s]);RLn+=l}})
let WT=F3(),wr=mk(72072),WP=[]
RD.map(([x,y,s])=>{if(s>RLn-170)WP.push([x,y,4+12*sf(RLn,RLn-120,s)])})
let wg=(x,y,a,L,r,d)=>{for(let s=0;s<L;s+=1.5){a+=(wr()-.5)*.35;x+=cos(a)*1.5;y+=sin(a)*1.5;if(y>H-2)break;WP.push([x,y,r*(1-.6*s/L)]);if(d<2&&wr()<.04)wg(x,y,a+(wr()<.5?-1:1)*(.4+.5*wr()),(L-s)*.6,r*.7,d+1)}};[[.8,110,4],[1.3,130,5.5],[1.8,120,5],[2.4,100,4]].map(([a,l,r])=>wg(LX(GY),GY+2,a,l,r,0))
for(let[X,Y,r]of WP)for(let y=max(GY,FO(Y-r-7));y<min(H,Y+r+7);y++)for(let x=max(0,FO(X-r-7));x<min(W,X+r+7);x++){let i=y*W+x;WT[i]=max(WT[i],sf(r+.6,r-.8,HY(x+.5-X,y+.5-Y)),.5*sf(r+9,r,HY(x+.5-X,y+.5-Y)))}
{let id=GD(0,0,W,H),D=id.data
for(let y=GY-46;y<H;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,z=Y-GY,j=(y*W+x)*4,n=.75+.5*n2(X/4,Y/2.5),r=HS(x,y+72)
if(z<0){if(BW(X,Y))continue;let a=sf(-46,0,z)**1.5*(.5+.5*n2(X/9,Y/3));for(let q of Q3)D[j+q]+=([96,94,92][q]*n-D[j+q])*a*.85;continue}
let C=z<80+3*n2(X/17,5)?[24,18,14].map(c=>c*n*(.3+1.3*HS(x>>1,y>>1)**2)*(n2(X/2.6,Y/2.2)<.3?.2:1)+(r>.97)*30):[21,16,13].map(c=>c*(.93+.14*n2(X/70,Y/45))*(1-.35*sf(120,265,z)))//91 porous/dense
if(z<6)C=[120,118,114].map(c=>c*(.65+.5*r))
else if(z<26)C=C.map(c=>c*(.3+.4*sf(6,26,z))+(r>.96)*40)
let rd=CRd(X),dc=rd>1?abs(Y-CH(X))/rd:9
if(dc<1)C=[6,4,3].map(c=>c*(1+2*sf(.4,1,(CH(X)-Y)/rd)))
else if(dc<1.7)C=C.map(c=>c*(.25+.75*sf(1,1.7,dc)))
let m=WT[y*W+x],g=m?C1(2*(m-WT[y*W+x-W])):0
for(let q of Q3)D[j+q]=C[q]*(1-.8*m)+[8,6,5][q]*m+[120,110,100][q]*.14*g}
PD(id,0,0)}
//80 wedge
{let[x,y]=PVt,T=u=>[x+u*tc,y-u*ts],A=[x+26,y],B=T(27),C=T(140),E=[C[0]+4,y],g=LN(0,C[1],0,y)
KF(2,2,3,.85);PLN([PVt,B,A]);FI();KB(.55);EL(C[0]+12,y+1,20,3)
CS(g,0,'#86603e');CS(g,1,'#3a2818');FS(g);PLN([A,B,C,E]);FI()
SK(2.2,255,190,120,.95);BM(...C);LI(...E);ST();SK(1.2,206,222,248,.85);BM(...T(104));LI(...C);ST()}
var FM=(x,y)=>FMK[Rn(y-(x-548)*.0437)*W+x]>.5,BIN=(x,y)=>{let[s,t]=RO([x,y-(x-548)*.0437],-ts);return HY((s-Bw.x)/Bw.rx,(t-DY-Bw.y)/Bw.ry)},GY2=GY
SV();LR();$.lineJoin='round'
for(let[c,w,o]of[[Rg(255,90,30,.07),6,'lighter'],[Rg(240,112,44,.55),1.1,'source-over']]){GCO(o);SW(c,w);BG()
for(let x=150;x<740;x+=3){let Y=CH(x)+CRd(x)*.55;n2(x/40,3)<.3?MV(x,Y):LI(x,Y)}ST()}GSO()
//74 shard on ash
let TIP=RD.at(-1),BL=RD[RD.length-32],TH=[BL[0]+3.4,BL[1]-1.5];//73 threshold
{let poly=(A,c)=>{FS(c);BG();A.map((p,k)=>k?LI(...p):MV(...p));CP();FI()}
HA(640.2,GY-2,30,'255,180,96',.22);let F=[646.2,GY-1],sv=[[0,0],[13,-6],[40,-7],[58,-2],[50,1],[20,2]].map(([u,v])=>[F[0]+u,F[1]+v])
KB(.6);EL(F[0]+28,F[1]+2,32,3);poly(sv,Rg(124,116,102));poly(sv.slice(0,4).map(([x,y])=>[x,y-.3]).concat([[F[0]+40,F[1]-2.4],[F[0]+12,F[1]-1.8]]),Rg(64,86,72))
SK(.9,255,204,140,.6);PLN(sv.slice(0,3));ST()}
let bead=(X,Y,r,g=1)=>{HA(X,Y,r*3,[190+65*g,220-10*g,255-90*g].map(Rn)+'',.1+.32*g);KF(170,205,250,.1+.25*g);AR(X,Y,r)
SK(.8,226,240,255,.5+.5*g);BG();Ac(X,Y,r,0,TAU);ST();SK(1,255,255,255,.95);BG();Ac(X,Y,r-.6,PI*1.05,PI*1.45);ST()
let a=.62*r,b=.3*r,Z=Y+.2*r;KF(224,240,255);BG();EP(X,Z,a,b,0,0,-PI,true);EP(X,Z-.04*r,a*.84,b*.4,0,-PI,0);CP();FI()}
//80 strike,trail,bubbles
{let Yb=PN[1]+136,x=LX(Yb),Y=Yb+7.5,Ye=PCl[1]-12*sqrt(max(0,1-((x-3-PCl[0])/86)**2))+1.5,tr=t=>[x-3*t*t+.7*sin(6*t),Y+(Ye-Y)*t],L=(c,w)=>{for(let t=0;t<1;t+=.05){SW(c(t),w(t));BM(...tr(t));LI(...tr(t+.05));ST()}}
GA(.4);L(t=>Rg(3,8,6,.6),t=>5-3*t);L(t=>Rg(204,226,255,.95-.55*t),t=>2.4-1.7*t);FS('#fff');[.2,.45,.7].map(t=>AR(...tr(t),.9-.6*t))
HA(x,Y,6,'214,234,255',.23);GA(1);KF(150,166,186);EL(x,Y,1.6,.6);[[-2,-1.3],[-1,-2.3],[1.3,-2],[2.3,-1]].map(([a,b])=>AR(x+a,Y+b,.3))//82 strike,third
let[X,Z]=tr(1)
for(let[a,b,r]of[[-15,4,2.8],[-23,2,2.2],[-12,7,1.8]]){KF(36,16,6,.6);AR(X+a,Z+b,r);SK(1,226,238,255,.95);ST();FS('#fff');AR(X+a-r/3,Z+b-r/3,r/3)}}
let RWd=u=>2.6+17.4*(1-u)**1.4,RC=u=>{let f=sf(0,.35,u);return[178+34*f,142+52*f,98+64*f].map(Rn)},cK=(f)=>{for(let k=0;k<RD.length-1;k+=4){let u=RD[k][2]/RLn;BG();for(let i=k;i<=min(RD.length-1,k+4);i++)LI(RD[i][0],RD[i][1]);f(u)}}
GL();LJ('butt');cK(u=>{SK(RWd(u)+22,220,200,160,.025*sf(0,.4,u));ST()});GSO();LR()
cK(u=>{SK(RWd(u)+4,4,3,2,.85);ST()})
for(let k=0;k<RD.length;k+=40){let[x,y,s]=RD[k],u=s/RLn;if(u<.2||u>.75)continue;let a=PI/2+(HS(k,7)-.5),r=mk(k),L=16+22*r();if(RD[k+40][2]/RLn>.75){let e=[x+cos(a)*15,y+sin(a)*15];for(let[c,w,o]of[[Rg(4,3,2,.85),4.6,1],[Rg(198,186,162),2.6,0]]){SW(c,w);BM(x,y);LI(...e);ST();FS(c);for(let s of[-1,1]){let b=a+s*.5;EL(e[0]+cos(b)*3.5,e[1]+sin(b)*3.5,4.2+o,2.5+o,b)}}continue}SW(`rgba(${RC(u)},.8)`,1.4);BM(x,y);for(let t=0;t<L;t+=3){a+=(r()-.5)*.4;x+=cos(a)*3;y+=sin(a)*3;LI(x,y)}ST()}
cK(u=>{SW(`rgb(${RC(u)})`,RWd(u));ST()})
cK(u=>{SK(RWd(u)*.25,140,128,116,.5*(1-u));TL(0,RWd(u)*.3);ST();$.resetTransform()})
cK(u=>{SK(RWd(u)*.3,244,232,206,.35);TL(0,-RWd(u)*.22);ST();$.resetTransform()})
KF(226,212,184);AR(TIP[0],TIP[1],1.6);var RDg=RD
{let r=mk(7272);SK(.5,236,226,206,.2);BG();for(let k=RD.length-75;k<RD.length-9;k++){let[x,y]=RD[k],[X,Y]=RD[k+1],a=AT(Y-y,X-x);for(let s of[-1,1]){let b=a+s*(1.2+.6*r()),l=3+6*r();MV(x+cos(a+s*PI/2)*2,y+sin(a+s*PI/2)*2);LI(x+cos(b)*l,y+sin(b)*l)}}ST()
let q=RD[RD.length-32];bead(q[0]+7.2,q[1]-1,3.75)}
//81 last rootlet
//85 needles;86 whorl on ray
let Pn=(()=>{let c=[SDX+4,GY-76],R=56,th=25*deg,dr=[cos(th),sin(th)],miss=PI-th,ang=[...Array(8)].map((_,k)=>miss+45*k*deg),at=(a,r)=>[c[0]+cos(a)*r,c[1]-sin(a)*r],ry=t=>[c[0]+dr[0]*t,c[1]+dr[1]*t]
return{c,R,ang,miss,at,dr,G:at(miss,R/2),L:ry((GY-14-c[1])/dr[1]),E:ry(-109),F:ry(-153),sc:[SDX-5,GY-38]}})()
//88 thaw fan
let FA0=[Pn.E[0]+22.9,Pn.E[1]+46.9],FAt=(g,s=1)=>[FA0[0]+44*s*cos(g),FA0[1]+50*s*sin(g)]
{let A=FA0,a=44,b=50,p1=1.012,p2=2.531,w=220,D=GD(120,712,w,94),d=D.data,M=FA(283),el=()=>EP(...A,a,b,0,p1,p2)
for(let j=0;j<w*376;j++)M[((j>>2)/w|0)*3+j%4]+=j%4<3?d[j]/w:0
for(let y=0;y<94;y++)for(let x=0;x<w;x++){let X=120+x,Y=712+y,u=(X-A[0])/a,v=(Y-A[1])/(Y<A[1]?14:b),s=HY(u,v),f=AT(v,u),o=max(p1-f,f-p2,0)*s,q=C1(1-(max(s-1,0)+1.2*o)/1.15),m=sf(2.75,2.25,s+o*.5)*sf(804,797,Y),fan=sf(1,.985,s)*sf(.07,0,o),gl=6*exp(-25*(s-.6)**2),j=(y*w+x)*4,i=FO(X/3),k=FO(Y/3),gr=X==i*3+FO(HS(i,k)*3)&&Y==k*3+FO(HS(k,i+99)*3)&&((i^k)&1)*8+(k&1)*4+((i^k)&2)+(k>>1&1)+.5<8*q**1.5&&X<A[0]+4?(40+70*q)*m*(1-fan):0
for(let c of Q3)d[j+c]=(d[j+c]*(1-m)+M[y*3+c]*.8*m)*(1-fan)+(3+c*1.5+gl*(.8+.3*c))*fan+gr*(.86+.07*c)}
PD(D,120,712)
SV();BM(...A);el();Cl();TL(...FAt(2.2,.72));Ro(.2);$.scale(.19,-.19);$.filter='blur(.8px)';SK(7,214,228,242,.5)
for(let g of Pn.ang)if(g!=Pn.miss){BM(cos(g)*4,-sin(g)*4);LI(cos(g)*Pn.R,-sin(g)*Pn.R);ST()}RS()
SV();LR();BG();el();SK(3.4,190,214,245,.16);ST();SK(1.1,230,240,252,.8);ST();RS()}
//85 larva moved
{ZT(160,GY-8);Ro(-.12);KB(.55);EL(2,7,30,4)
for(let u=-22;u<=22;u+=4.4)for(let s of[-1,1]){let h=6*sqrt(max(0,1-(u/25)**2)),y=s*(2.5+h*.6)
KF(24,16,11);EL(u,y,4.4,h*.55+1,s*.5);SK(.7,170,84,38,.55);BG();EP(u,y,4.4,h*.55+1,s*.5,s>0?0:PI,s>0?PI:TAU);ST()
if(HS(u+40,s+3)>.6){KF(170,168,162,.7);AR(u+2,y+s*2,.9)}}
SK(1.6,2,2,2);BM(-20,0);LI(22,0);ST()
//76 lantern
GL();[[22,.3],[22-PT,.22]].map(([u,a])=>{let y=2.5+3.6*sqrt(max(0,1-(u/25)**2))+1.4;KF(184,192,80,a*1.5);EL(u,y,2.6,1.4)});GSO();RS()
{let{c,R,ang,miss,sc:S3,F,dr}=Pn,P=(a,r,o=0)=>[c[0]+cos(a)*r-sin(a)*o,c[1]-sin(a)*r-cos(a)*o],st=()=>{BM(SDX,GY);QC(...S3,...c)};SV();LR()//85 seedling
let nd=g=>{SV();if(g){TL(-dr[0]*5,6-dr[1]*5);GA(.2)}
for(let a of ang)if(a!=miss){let s=sign(-sin(a)*(F[0]-c[0])-cos(a)*(F[1]-c[1]))||1
FS(g?Rg(206,224,214):Rg(13,26,12));SW(g?Rg(238,246,255,.95):Rg(3,5,3,.9),g?.8:1.2);PLN([P(a,3,3),P(a,R,.2),P(a,R,-.2),P(a,3,-3)]);CP();FI();ST()
SK(.6,255,222,170,.6);PLN([P(a,3,3.1*s),P(a,R,.7*s)]);ST();}
SK(3.2,6,8,5,.85);PLN([P(miss,2),P(miss,7.5)]);ST();SW('#d8dca6',1.8);ST();FS('#eeecce');AR(...P(miss,7.5),1)
KF(12,18,10);AR(...c,3.4);SK(.6,255,222,170,.5);BG();Ac(...c,3.4,2.8,4.7);ST();RS()};nd(1)//87 crown;89 dim
GL();SK(10,150,182,232,.08);st();ST();GSO();SK(6.2,6,8,5,.88);ST();SK(3.4,128,116,66);ST();TL(-1.7,-.3);SK(.8,206,224,252,.6);st();ST();TL(1.7,.3)
nd(0);RS()}}
//74 fracture
let fr=mk(74074),kink=(P,a)=>cr2(P,6).map(([x,y],k,Q)=>k&&k<Q.length-1?[x+(fr()-.5)*a,y+(fr()-.5)*a]:[x,y]),FK=[594,770],WIN=kink([TH,[598,800],FK,[590,745],[584,722],[570,703],[545,688],[512,676],[478,668],[452,662],[440,654],[432,638],[436,617],[450,600],[470,589],[493,582.5]],2.4).map(p=>{let q=RO(p),w=sf(GY+6,GY-26,p[1]);return[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w]}),TP=WIN.at(-1),DEAD=[kink([FK,[580,779],[566,785],[556,793]],2),kink([[596,783],[610,777],[622,779],[631,772]],2)].map(P=>P.map(RO)),cut=(P,w)=>{for(let k=1;k<P.length;k++){SK(w*(1-.5*k/P.length),3,6,5);BM(...P[k-1]);LI(...P[k]);ST()}}
cut(WIN,1.7);DEAD.map(P=>cut(P,1.3));SK(.6,190,225,200,.22);PLN(WIN,0,-1);ST()
//75 mend:seam,gap,tip
let CL=[0];WIN.map((p,k)=>k&&CL.push(CL[k-1]+HY(p[0]-WIN[k-1][0],p[1]-WIN[k-1][1])))
let ix=f=>CL.findIndex(c=>c>=f*CL.at(-1)),SE=ix(.89),GP=ix(.975),seg=(a,b,o)=>PLN(WIN.slice(a,b+1),o)
SK(2.6,2,4,3);seg(SE,GP);ST();SK(3.4,12,9,6,.9);seg(0,SE);ST();SK(2,112,104,84);ST();SK(.6,150,142,120,.22);seg(0,SE,-.6);ST()
SK(1.1,3,5,4);seg(GP,WIN.length-1);ST()
//76 four drops
{let k=WIN.findIndex(p=>p[1]<714),D=[WIN[k]];for(;D.length<4;k++)for(let t=0,a=WIN[k],b=WIN[k+1];t<1;t+=.01){let q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],p=D.at(-1);if(D.length<4&&HY(q[0]-p[0],q[1]-p[1])>=PT)D.push(q)}
D.map(([x,y])=>{KF(10,7,4,.7);AR(x,y,PR+1.2);KF(236,166,84);AR(x,y,PR);KF(255,226,170,.5);AR(x-.3*PR,y-.3*PR,.4*PR)})}
//77 runway x0.7
{let y=FY[HZ],x=Bw.x+Bw.rx+40,g=PT,s=1;for(let k=0;k<4;k++){KF(255,238,212,.5*s);AR(x,y,PR*.6*s);x+=g;g*=.7;s*=.7}}
GCO('color');for(let k=RD.length-90;k<RD.length-2;k+=2){let[x,y,s]=RD[k];SK(RWd(s/RLn)+1,232,150,70,.6*sf(RLn-90,RLn-20,s));BM(x,y);LI(...RD[k+2]);ST()}GSO()
for(let P of DEAD){let[x,y]=P.at(-1),[a,b]=P[P.length-3],t=AT(y-b,x-a),c=cos(t),s=sin(t)
KF(10,8,6,.85);EL(x,y,4,3.2,t);KF(214,200,170);EL(x,y,3.2,2.5,t);SK(.7,58,42,28);BM(x-c*1.8,y-s*1.8);QC(x,y-.8,x+c*1.6,y+s*1.6);ST()}
{let r2=mk(7474),A=[];SK(.6,2,6,4,.9);BG()
for(let k=0;k<8;k++){let a=-.2+k*(PI+.4)/7+(r2()-.5)*.25,p=TP,S=[];for(let s=1;s<=3;s++){let q=[TP[0]+cos(a)*s*6+(r2()-.5)*2,TP[1]+sin(a)*s*4.8+(r2()-.5)*1.6];MV(...p);LI(...q);S.push(p=q)}A.push(S)}
for(let s=0;s<3;s++)for(let k=0;k<7;k++)if(r2()<.75){MV(...A[k][s]);LI(...A[k+1][s])}ST()}
KF(20,16,13);AR(...TP,3.6);KF(30,25,21);AR(...TP,2)//75 tip;83 matte
KF(206,146,84);AR(...TH,2.8)//75 threshold,warm
//91 seep bubble
{let d=WIN.reduce((a,p)=>p[1]>a[1]?p:a),x=d[0]+8,y=GY+80+3*n2(x/17,5);var BX=x;SK(.8,176,156,124,.16);BM(d[0]+2,d[1]+2);QC(x,d[1]+8,x,GY+28);ST();KF(190,164,124,.36);EL(x,GY+37,1.7,2.6)
SK(.6,192,204,222,.4);BG();Ac(x,y,3,0,TAU);ST();KF(224,150,70,.5);AR(x+.6,y+.7,.6)}
//78 uptake
{let n=RD.length,b=RD[n-9],S=[b[0]+1.2,b[1]],C=[TH[0]+.3,TH[1]-2.5],Q=[C[0]+7,(S[1]+C[1])/2-3]
SK(2.2,4,3,2,.75);BM(...S);QC(...Q,...C);ST();SK(.9,234,224,200);ST()
SK(1,226,148,62,.45);BM(...C);QC(...Q,...S);LI(b[0],b[1]);for(let k=n-10;k>=0;k--)LI(RD[k][0],RD[k][1])
LI(SDX,GY);QC(...Pn.sc,...Pn.c);ST()
HA(...C,6,'255,196,112',.55);KF(255,204,120);AR(...C,1.5);KF(255,244,214);AR(...C,.75)
let E=Pn.at(Pn.ang[5],Pn.R),x=E[0]+.3,y=E[1]+3.4
KF(6,8,5,.7);AR(x,y+.4,4);HA(x,y,10,'206,222,250',.4);KF(170,196,236,.72);AR(x,y,3.4);SK(.7,220,234,255,.9);ST();FS('#fff');AR(x-1.1,y-1.1,1)//82 brightest
//86 bow
let{F,L,E:EY,G,dr}=Pn,nv=[-dr[1],dr[0]],K=[EY[0]-205,EY[1]-696],A=([x,y])=>[x+K[0],y+K[1]],ha=50*deg,ax=[cos(ha),sin(ha)],h=(u,v)=>[EY[0]+u*ax[0]+v*ax[1],EY[1]+u*ax[1]-v*ax[0]],fl=(p,y,f)=>{ZT(...p);$.scale(1,y);f();RS()}
fl(L,.32,()=>{SK(1.8,176,192,216,.32);BG();Ac(0,0,19.5,2.9,6.4);ST();$.filter='blur(1.2px)';KF(4,4,3,.93);AR(0,0,18)})
let LG=(a,b,c,d,S)=>{let g=LN(a,b,c,d);S.map((c,k)=>CS(g,k/(S.length-1),c));return g},P2=(Q,f=A)=>{let p=new Path2D();curve(Q.map(f),p);return p}
//87 rising;flame clear
let BP=[[[40,590],[72,590],[146,614],[172,628],[190,648],[203,682],[192,704],[182,690],[172,664],[160,649],[148,653],[140,672],[140,694],[146,712],[184,708],[184,718],[140,714],[120,706],[100,698],[84,690],[66,698],[60,704],[62,708],[80,728],[92,741],[76,741],[52,712],[38,704],[38,696],[52,676],[48,664],[36,640],[30,612],[34,598]],[[172,704],[188,708],[205,727],[200,735],[166,739],[158,733],[178,727],[170,716]],[[76,650],[106,672],[110,690],[100,698],[90,704],[92,710],[114,730],[126,741],[110,741],[82,716],[70,704],[76,684],[72,668]]].map(Q=>P2(Q)),HP=P2([[-15,2],[-10,8],[0,11],[14,11],[27,10],[34,7],[36,1],[35,-5],[30,-9],[18,-12],[4,-14],[-8,-15],[-16,-8]],q=>h(...q)),EA=P2([[-8,6],[-14,20],[-19,22],[-17,8]],q=>h(...q)),EB=P2([[-8,4],[0,17],[8,25],[15,28],[9,19],[4,7]],q=>h(...q)),rim=(P,x,y,c,w=1.3)=>{ZT(x,y);SW(c,w);[P].flat().map(q=>$.stroke(q));RS()}
rim([...BP,HP,EA,EB],.4,-1,Rg(206,222,250,.5))
{let g=RGr(...F,0,...F,64);CS(g,0,Rg(255,204,136,.95));CS(g,1,Rg(255,204,136,0));SV();BG();Rt(F[0]-28,0,W,F[1]+40);Cl();rim(BP[0],0,0,g,2.8);RS();rim([HP,BP[1],EB],0,0,g,2.8)}//87 rim into notch
FS(INK);BP.map(p=>$.fill(p));LR();SW(INK,2.4);BM(...A([36,598]));QC(...A([16,614]),...A([22,662]));ST()
$.fill(HP);$.fill(EA);$.fill(EB)//87 ear forward
let pe=[EY[0]+dr[0]*1.1,EY[1]+dr[1]*1.1-.25]
SV();KF(120,104,88);EL(...EY,3,1.15,.44);Cl();FS('#0c0909');AR(...pe,.85);RS();KF(255,226,186,.85);AR(pe[0]-.3,pe[1]-.3,.7)
var MZ=SH(...h(43,2))
let CB=[F[0],EY[1]+57],CT=F[1]+12;fl(CB,.26,()=>HA(0,0,28,'255,206,140',.42))
FS(LG(CB[0]-3.5,0,CB[0]+3.5,0,['#b8b0a0','#f4efe4','#cbc4b4']));FR(CB[0]-3.5,CT,7,CB[1]-CT)
FS('#e8e2d4');EL(...CB,5,1.6);SW('#1a120c',1);BM(CB[0],CT);LI(CB[0]+.4,CT-4);ST()
HA(...F,14,'255,196,120',.2);HA(...F,6,'255,236,200',.45);{let[x,y]=F;FS(LG(x,y-9,x,y+8,['#ffe2a0','#fffdf2',Rg(255,150,60,.8)]));BM(x,y-9);QC(x+4.4,y+1,x,y+8);QC(x-4.4,y+1,x,y-9);FI()}
{let Ln=HY(L[0]-F[0],L[1]-F[1]),cd=HY(Pn.c[0]-F[0],Pn.c[1]-F[1]),a=(cd-Pn.R)/Ln,b=(cd+Pn.R)/Ln,g=LN(...F,...L)
;[[0,0],[.045,.62],[a-.01,.6],[a+.012,.07],[b-.012,.07],[b+.01,.6],[1,.75]].map(([t,o])=>CS(g,t,Rg(255,222,170,o)))
GL();SW(g,1);BM(...F);LI(...L);ST()
SK(.7,255,226,184,.32);for(let[p,o]of[[F,9],[EY,5.5],[L,5]]){BM(p[0]-nv[0]*o,p[1]-nv[1]*o);LI(p[0]+nv[0]*o,p[1]+nv[1]*o);ST()}GSO()}
FS(`rgb(${RIP})`);AR(pe[0]-nv[0]*1.5,pe[1]-nv[1]*1.5,1)//91 ripple's light
fl(L,.3,()=>HA(0,0,14,'255,204,140',.6));ZT(...L);Ro(-.12)
let nl=(c,w,o=0)=>{SW(c,w);BM(-15,1+o);QC(0,o-1.6,15,o-.6);ST()};nl(Rg(6,8,5,.75),3.2);nl(LG(-15,0,15,0,['#86c75e','#86c75e','#86c75e','#7a8a44','#684628']),1.9);nl(Rg(255,232,184,.65),.6,-.9);RS()
}
RS()}
PD(GD(232,547,144,23),82,547)//75 smudge cut
//91 slope:columns shear
{let im=GD(0,0,W,H),S=im.data.slice(),P=im.data;for(let i=W*470;i<N2;i++){let x=i%W,y=(i-x)/W,v=min(H-1.01,y-(x-548)*.0437*sf(470,580,y)),a=FO(v),f=v-a,k=(a*W+x)*4;for(let q of Q3)P[i*4+q]=S[k+q]*(1-f)+S[k+4*W+q]*f}PD(im,0,0)}
function SH(x,y){return[x,y+(x-548)*.0437]}//92 sheared frame
//92 radiation fog
{let YT=650.5,GX=STB[0],SX=382,G=x=>GY2+(x-548)*.0437,hl=x=>YT+(G(x)-YT)*sf(235,385,x),im=GD(0,0,W,H),P=im.data,XL=[]
for(let y=560;y<850;y++){let x=0;while(x<W&&!FM(x,y))x++;XL[y]=x<W?x:1e4}
for(let y=560;y<850;y++)for(let x=232;x<W;x++){let j=(y*W+x)*4,X=x+.5,Y=y+.5,d=Y-YT,m=FM(x,y),e=m?BIN(X,Y):9,r=0
if(m)r=.9*exp(-(((X-SX-12)/20)**2)-((Y-648)/5)**2)
if(e<.93)r+=.6*sf(.93,.82,e)*sf(32,50,HY(X-484,(Y-639)/.42)+16*n2(X/7,Y/3)-8)
else if(Y<G(x)&&d>-2)r+=sf(-1,1.5,d)*sf(0,9,hl(x)-Y)*(.35+.65*sf(0,110,d))*(x<XL[y]?1+1.8*exp((x-XL[y])/34):m?.3:1)
let a=min(.5,.3*r*(.8+.4*HS(x,y+92))*(.45+n2(X/70,Y/9))*(.75+.5*n2(X/14,Y/4)))
for(let q of Q3)P[j+q]=(P[j+q]+([206,216,232][q]-P[j+q])*a)*(m?.67:1)}//94 top line gone;112 bowl -1/3
PD(im,0,0)
//frost-free patch
let fg=LN(BX-38,0,BX+38,0);[0,.92,.92,0].map((o,k)=>CS(fg,k/3,Rg(232,238,246,o)));FS(fg)
PLN([[BX-38,G(BX-38)-2.5],[BX+38,G(BX+38)-2.5],[BX+38,G(BX+38)+3.5],[BX-38,G(BX-38)+3.5]]);FI();FS('#08080a');EL(BX,G(BX)+.5,5,3.4)
//4 rings halving:stock drawn down
GL();for(let k=0;k<4;k++){let f=v=>Rn(v/2**k),r=8+10*k;SW(`rgb(${RIP.split(',').map(f)})`,1.1);BG();EP(484,642,r,r*.22,0,0,TAU);ST()}GSO()
//94 capnograph;96 one loop
let BR=(x,y,r,S)=>{let g=RGr(x-r/4,y-r/4,0,x,y,r);S.map((c,k)=>CS(g,k/(S.length-1),c));FS(g);AR(x,y,r)},U=YT-34,X=GX,Pd=(X-292)/3,PL=P=>{PLN(P);ST()},YB=YT+9,GG='206,220,92',SQ=[[232,YT]],BQ=[],XS=[],Z=[MZ[0]-19,MZ[1]-46],BP=[Z,[Z[0]+14,YB+1],[240,YB]],CL=[],r6=mk(96096),bz=(a,c,b,t,s=1-t)=>[0,1].map(i=>s*s*a[i]+2*s*t*c[i]+t*t*b[i]),hump=(x,p,h,z)=>{for(let i=0;i<=24;i++){let t=i/24*.85;BP.push([x+p*t,YB-h*(t<.3?sin(PI/2*t/.3):(1+cos(PI*(t-.3)/.55))/2)])}CL.push([x+.26*p,z])}
for(let k=0;k<4;k++){let a=Rn(k<3?258+k*Pd:X-34)+.5,b=a+(k<3?Rn(Pd*.6):68);SQ.push([a,YT],[a,U],...k<3?[]:[[X-5,U],[X,U+13],[X+5,U]],[b,U],[b,YT]);BQ.push([[a,YT],[b,YT]])
hump(k==1?a-16:a+2+4*r6(),(b-a)*(.95+.1*r6()),24+8*r6(),1)}//uneven,under the squares
//98 crescendo;hump=depth
let HR=[700,730,763,800,842],q0=RDg[0][0],OF=[.3,.47,.66,.86,1.1].map((d,i)=>{let P=[];RDg.map(([x,y],k)=>{x=(i<4?HR[i]+6:992)+(x-q0)*(i<4?.06:.088);k%3||P.push([x,G(x)+max(0,y-GY2)*d])});return{P,D:max(...P.map(([x,y])=>y-G(x)))}}),RP=[],pu=(x,y,w,b,n=0)=>RP.push([x,y,w,b,n]),IX=983
//104 asystole
BP.push([700,YB]);let EK=.78,EW=1.12,EG=[13,13,13,13*1.6,13*2.3],x0=704,XF,QK=[[.3,0],[.33,-.1],[.4,1],[.47,-.22],[.51,0]],
beat=s=>s<.24?.14*sin(PI*s/.24)**1.4:s<.3||s>=.92?0:s<.51?(j=>QK[j][1]+(QK[j+1][1]-QK[j][1])*(s-QK[j][0])/(QK[j+1][0]-QK[j][0]))(QK.findIndex((q,j)=>s<QK[j+1][0])):s>.58?.3*sin(PI*((s-.58)/.34)**1.25)**1.5:0,//P,Q,R,S,T
slur=s=>s**2.2*(1-s)**.9/.1546+.3*sin(PI*C1((s-.06)/.42))**2,M6=max(...[...Array(201)].map((_,i)=>slur(i/200)))
for(let k=0;k<6;k++){let w=18*EW**k,h=60*EK**k,b=.92*.87**k,U=[...Array(FO(w*2)+1)].map((_,i)=>i/2).concat(k<5?QK.map(q=>q[0]*w):[],[w])
;[...new Set(U)].sort((a,c)=>a-c).map(u=>{let s=u/w,f=k<5?beat(s):slur(s)/M6-.1*sin(PI*C1((s-.84)/.16));pu(x0+u,YB-h*f,1-.03*k,b*(k<5?1:1-.25*s))})
x0+=w+(EG[k]||0)}XF=x0-(EG[5]||0)
let R5=mk(95095),hx=X+90;for(let n=0;hx<W+60;n++){CL.push([0,0]);let s=n<4?.07:.035,J=()=>1+s*(2*R5()-1),p=66*J()*(n==3?1.15:1);J();hx+=p+(n==3?19.8:0)}
ZT(W+40,YT);$.scale(1,.38);BR(0,0,380,[Rg(0,0,3,.62),Rg(0,0,3,0)]);RS()//into the dark
{let[sx,sy]=STB,WP=[];for(let i=0;i<=160;i++){let t=i/160,e=sin(PI*t);WP.push([X+(sx-X)*t+e*(7*sin(t*11+1)+2.5*sin(t*29)),U+13+(sy-U-13)*t])}//gold wisp,unbroken
GL();SK(6,242,196,106,.08);PL(WP);SK(1.1,248,210,130,.34);PL(WP);GSO()}
//96 record:grey,torn
let tear=(P,z,m=1)=>{for(let k=0;k<P.length-1;k++){let c=P[k],d=P[k+1],l=HY(d[0]-c[0],d[1]-c[1]),T=[],nx=(c[1]-d[1])/l,ny=(d[0]-c[0])/l;if(ny>0||!ny&&nx<0){nx=-nx;ny=-ny}
BP.map((p,i,_,o=BP[i-1],j=+(c[1]==d[1]),w=1-j,t)=>{if(i&&(o[j]-c[j])*(p[j]-c[j])<0&&(t=(o[w]+(p[w]-o[w])*(c[j]-o[j])/(p[j]-o[j])-c[w])/(d[w]-c[w]))>=0&&t<=1){T.push(t*l);XS.push([c[0]+(d[0]-c[0])*t,z])}})
for(let s=0;s<=l;s++){let D=T.reduce((a,t)=>abs(s-t)<abs(a)?s-t:a,1e3),A=abs(D);if(A<6+6*HS(z*9+k,D<0)){m=1;continue}
let b=14*exp(-((D/14)**2))+(HS(s,k+z*9)-.5)*5*exp(-A/6),x=c[0]+(d[0]-c[0])*s/l+nx*b,y=c[1]+(d[1]-c[1])*s/l+ny*b;m?MV(x,y):LI(x,y);m=0}}}
LJ('butt');SW('rgb(98,100,106)',1.2);BG();tear(SQ,0);BQ.map((P,z)=>tear(P,z+1));ST()
//96 breath:green-gold;115 1/5,cut
SV();{let p=$.getTransform().inverse().transformPoint({x:166,y:648});BG();Rt(-W,-W,4*W,4*W);Ac(p.x,p.y,58,0,TAU);Cl('evenodd')}GA(.134);LR();GL();[[15,Rg(GG,.07)],[6,Rg(GG,.2)],[2.4,'#eee87c']].map(([w,c])=>{SW(c,w);PL(BP)});
LJ('butt');[[15,.07],[6,.2],[2.4,0]].map(([w0,a0])=>{for(let k=0,z=a0?40:8;k<RP.length-1;k+=z){let S=RP.slice(k,k+z+1),[,,w,b]=S[S.length>>1],m=C1(b-1);SW(a0?Rg(GG,min(.5,a0*b)):Rg(238+17*m,232+20*m,124+100*m,min(1,b)),w0*(a0?.6+.4*w:w));BG();S.map((p,k)=>k&&!p[5]?LI(p[0],p[1]):MV(p[0],p[1]));ST()}});LR()

GSO()
let O=[X,U-25];BR(...O,4,[Rg(255,248,226,.42),Rg(246,208,126,.4),Rg(242,196,106,.38),Rg(242,196,106,.3),Rg(242,196,106,0)]);GA(.2)//gold at the gate,112 shrunk
//96 exhale
CL.map(([x,z],k)=>{let R=mk(960+k),c=[x+(R()-.5)*14,YB+8+R()*(z>1?12:24)+(z>1?6:0)],T=SH(...RDg[FO(RDg.length*(.08+.8*k/(CL.length-1)))])
for(let i=0,m=Rn((24+8*R())*z);i<m;i++){let t=(i+R())/m,[x,y]=bz(c,[c[0],T[1]],T,t);KF(GG,.8*(1-.8*t));AR(x+(R()-.5)*7*(1-t),y,(.7+1.3*R())*(1-.75*t)*(.8+.2*z))}
for(let i=0,n=Rn((4+7*R())*z);i<n;i++){let a=R()*TAU,d=R()**.7*(4+3*z),r=(.7+1.8*R()**2)*(.8+.2*z),x=c[0]+cos(a)*d,y=c[1]+sin(a)*d*.7;FS('#eee87c');AR(x,y,r)}
})
//96 root to muzzle:grass
let M=[Z[0]+4,Z[1]+12],R0=SH(...RDg[0]),bl=(x,y,a,l,c)=>{let e=[x+cos(a)*l,y+sin(a)*l];for(let[w,s]of[[3.4,Rg(GG,.3)],[1.1,'#faf8bc']]){SW(s,w);BM(x,y);QC(x+cos(a+c)*l/2,y+sin(a+c)*l/2,...e);ST()}}
for(let i=0;i<7;i++)bl(M[0]+(i-3)*1.5,M[1]+2,-1.35+(i-3)*.3+(r6()-.5)*.2,13+13*r6(),(r6()-.5)*.6)
RS();GA(1);GSO();LR()
//104 root recedes
{let Q=RDg.filter((_,k)=>k%2==0).map(p=>SH(p[0],p[1])),R_=30,xs=Q.map(p=>p[0]),ys=Q.map(p=>p[1]),x0=FO(min(...xs)-R_),y0=FO(min(...ys)-R_),w=ceil(max(...xs)+R_)-x0,h=ceil(max(...ys)+R_)-y0,Dd=FA(w*h).fill(99),im=GD(x0,y0,w,h),D=im.data
Q.map(([X,Y])=>{for(let y=max(0,FO(Y-y0-R_));y<min(h,Y-y0+R_);y++)for(let x=max(0,FO(X-x0-R_));x<min(w,X-x0+R_);x++){let i=y*w+x,d=HY(x+x0+.5-X,y+y0+.5-Y);if(d<Dd[i])Dd[i]=d}})
for(let i=0;i<w*h;i++){let f=1-.6*sf(R_,11,Dd[i]);D[i*4]*=f;D[i*4+1]*=f;D[i*4+2]*=f}PD(im,x0,y0)}
//100 trench,strata in gold
//107 deeper
let T0=650,T1=1110,BB=1062,TQ=x=>G(x)+2,FT=x=>BB+1.5*sin(x/17)+1.5*HS(FO(x/5),7),
WL=(y,s)=>{let t=TQ(s?T1:T0),q=C1((y-t)/(BB-t));return(s?T1+10*q*q:T0-14*q*q)+(s?1:-1)*1.6*sin(y/9+3*s)+1.4*(HS(FO(y/3),s+40)-.5)},
C4=[],P4=OF[4].P;P4.map((p,k)=>{let o=P4[k-1];if(k&&(o[1]-922)*(p[1]-922)<=0&&o[1]!=p[1])C4.push(o[0]+(p[0]-o[0])*(922-o[1])/(p[1]-o[1]))})
let OGX=(C4.length?(min(...C4)+max(...C4))/2:1004)-.5,
HKm=714,HKy=1030,HC=[HKm+5,HKy+10],//109 hook plumb
XK=[708,738,771,808,854,912],CBX=904,TWD=30,TC=897,FB=1026,SL=x=>930-(x-TC)/3,THW=y=>34+8*C1((y-918)/(FB-918)),DIP=(x,y)=>21*36/(36+max(0,abs(x-TC)-44))*(.3+.7*sf(840,FB,y)),//110 stump;DIP its pull
BNI=[848,1022,1003,982,958,927,886,1039,1068,1083,1100,1121,1140,1158,1181,1204,1230].sort((a,b)=>a-b),GB=BNI.map(b=>.3+.65*exp(-(b-848)/70)),//108 the stair's gold lines stay
SRn=mk(108108),SCC=[],
CRR=mk(108),CRK=[],lo,zig=(x,y,a,L,w)=>{let P=[[x,y,w]],s=0,z=1;while(s<L&&y<1044){let l=2.5+3*CRR();s+=l;a+=(CRR()-.5)*.45;x+=cos(a)*l;y+=sin(a)*l;z=-z;let m=z*(.6+1.8*CRR());P.push([x-sin(a)*m,y+cos(a)*m,w*(1-C1(s/L))+.25])}return P}
//108 five jagged cracks
;[20,45,15,110,30].map((L,k)=>{let X=XK[k],ry=Rn(k?min(1036-.75*L,max(872,lo[1]+(CRR()-.62)*60)):898+CRR()*26),a=PI/2+(CRR()<.5?-1:1)*(.45+.65*CRR()),M=zig(X,ry,a,L,k==3?2.6:1.5+L/60),B=[]
for(let f=0,n=k==3?5:1;f<n;f++){let i=1+FO((n>1?(f+.3+.4*CRR())/n:.3+.4*CRR())*(M.length-2)),q=M[i];B.push(zig(q[0],q[1],a+(CRR()<.5?-1:1)*(.4+.5*CRR()),L*(.25+.3*CRR()),q[2]*.8))}
lo=[M,...B].map(P=>P.at(-1)).reduce((a,b)=>b[1]>a[1]?b:a);CRK.push({M,B,lo})})
CRK.map(c=>[c.M,...c.B].map(P=>P.map(p=>p[1]+=DIP(...p))))//110 sag
//108 swell
for(let x=826;x<CBX-TWD;){let u=C1((x-826)/(CBX-TWD-826)),s=3+17*u**1.2,w=max(2,Rn(s*(.7+.6*SRn())));for(let y=FO(TQ(x))+9;y<1075;){let h=max(2,Rn(s*(.6+.8*SRn())));SRn()<.35+.6*u&&SCC.push([x,x+w,y,y+h,(SRn()<.5?-1:1)*Rn(2+s*(.8+.9*SRn()))]);y+=h}x+=w}
//108 fringe
for(let y=FO(TQ(CBX))+9;y<1075;){let h=6+FO(SRn()*12),f=20+40*SRn();for(let x=CBX-TWD;x<CBX+f;){let w=min(6+FO(SRn()*12),ceil(CBX+f-x));SRn()<1-.75*C1((x-CBX)/f)&&SCC.push([x,x+w,y,y+h,(SRn()<.5?-1:1)*Rn(8+SRn()*18)]);x+=w}y+=h}
let FRG=(x,y)=>{if(x<826||x>=CBX+61)return 0;let X=x+.5;for(let[a,b,p,q,o]of SCC)if(X>=a&&X<b&&y>=p&&y<q)return o;return 0}
{let x0=T0-18,x1=W,y0=FO(TQ(T0))-1,w=x1-x0,h=H-y0,im=GD(x0,y0,w,h),D=im.data,
COL=[[80,70,58],[108,93,72],[58,53,48],[96,83,66],[50,46,42],[114,97,74],[64,57,50]]
for(let y=y0;y<y0+h;y++){let xl=WL(y,0),xr=WL(y,1);for(let x=x0;x<x1;x++){let t=TQ(x),dl=x-xl,dr=xr-x,dt=y-t,R=7
if(dt<0||dl<0||dr<0||y>FT(x)+(H+2-FT(x))*exp(-(((x-TC)/64)**2))||dt<R&&(dl<R&&HY(R-dl,R-dt)>R||dr<R&&HY(R-dr,R-dt)>R))continue
let c,L,j=((y-y0)*w+x-x0)*4
let o=FRG(x,y);if(x>=CBX&&!o){//107 strata;108 red dent
let Y=y-Rn(DIP(x,y)),i=FO((Y-848)/21),r=(Y-848)%21;c=[[78,69,58],[63,57,50]][(i+8)%2];L=.42+.85*exp(-dt/55)
if(dt<9)L*=1+.95*exp(-(((dt-2)/2.6)**2))-.4*sf(5,9,dt)
if(y>=848&&r==0)c=c.map((v,z)=>v+([176,156,118][z]-v)*.4);if(y>848&&r==1)L*=.72;{let m=.8*exp(-(((x-CBX-25)/24)**2)-((y-891)/9)**2);c=c.map((v,z)=>v+([140,10,26][z]-v)*m)}
for(let z of Q3)D[j+z]=min(255,c[z]*L);D[j+3]=255;continue}
let s=y+o-Rn(DIP(x,y)),k=0;while(k<BNI.length&&s>=BNI[k])k++
c=COL[k%7];let n=HS(x,s),n2=HS(FO(x/6),s),d=min(dl,dr),q=C1(dt/(BB-t))

L=(.5+.8*exp(-dt/55))*(1-.62*exp(-d/9)*(.3+.7*q))*(.84+.2*n+.12*n2)
if(d<1.3)L*=.5
if(dt<9){let sm=abs(((x-684+300)%31)-15.5)>14;L*=(1+.95*exp(-(((dt-2)/2.6)**2))-.4*sf(5,9,dt))*(sm?.55:1)*(.85+.3*HS(x>>1,y+77))}//tawara lip
let e=HY((x-HC[0])/24,(y-HC[1])/17);if(e<1.15){let m=sf(1.15,.85,e);c=c.map((v,z)=>v*(1-m)+[24,15,11][z]*m);L=L*(1-m)+.55*m}
let C=c.map(v=>v*L)
if(k&&s==BNI[k-1]&&dt>2){let a=GB[k-1]*(.75+.25*HS(x,k));C=C.map((v,z)=>v+([255,212,118][z]-v)*a)}
else if(k&&s==BNI[k-1]+1)C=C.map(v=>v*.6)
for(let z of Q3)D[j+z]=min(255,C[z]);D[j+3]=255}}
PD(im,x0,y0)}
//109 restack;110 the stump
var TRW=[];{let R=mk(1088),BRK=(x,y,w,h,a=0)=>{let sx=712+FO(R()*88),sy=FO(TQ(sx))+12+FO(R()*110);ZT(x+w/2,y+h/2);Ro(a);$.drawImage(canvas,sx,sy,w,h,-w/2,-h/2,w,h);KB(.06+.16*R());FR(-w/2,-h/2,w,h);SK(1,6,4,3,.85);$.strokeRect(.5-w/2,.5-h/2,w-1,h-1);SK(.7,240,210,140,.35+.3*R());BM(1-w/2,1-h/2);LI(w/2-1,1-h/2);ST();RS()},y=FB,n=0
SV();PLN([[TC-THW(FB),FB],[TC-36,SL(TC-36)],[TC+34,SL(TC+34)],[TC+THW(FB),FB]]);Cl()
while(y>916){let h=min(10+FO(R()*5),y-910),hw=Rn(THW(y-h/2)),l=TC-hw,r=TC+hw,bl=14+FO(R()*7),x=l-(n++%2?FO(bl/2):0);y-=h;TRW.push([l,r,y,h])
for(;x<r;x+=bl){let a=max(x,l),w=min(x+bl,r)-a;w>1&&BRK(a,y,w,h)}KB(.35);FR(r-2,y,2,h)}RS()
for(let k=0;k<9;k++){let t=-1.75+3.5*k/8,w=9+FO(R()*9),h=6+FO(R()*6),x=929+cos(t)*(40+w/3)-w/2,y=891+sin(t)*(22+h/2)-h/2;BRK(x,y,w,h,(R()-.5)*.7)}}
//108 threads to cracks;110 leaning
let TH6=XK[5]-7,XB=k=>k<5?XK[k]:TH6,TE=XK.map((x,k)=>k<5?CRK[k].M[0][1]:SL(TH6)-5),TA=XK.map((x,k)=>(k<5?1:-1)*tan((2+6*(189-abs(x-TC))/174)*deg)),TX=(k,y)=>XB(k)-(TE[k]-y)*TA[k],TG=k=>TQ(TX(k,TQ(XB(k))))
XK.map((_,k)=>{let x=XB(k),e=TE[k],t=TG(k),xt=TX(k,t)
SK(1.6,0,0,0,.55);BM(xt+.8,t+.8);LI(x+.8,e+.8);ST();SK(1,226,218,198,.62);BM(xt,t);LI(x,e);ST()
if(k<5){KB(.55);EL(x+.6,e+.5,2,1);KF(234,228,210,.88);EL(x,e-.4,1.7,.9)}
GL();SK(.8,240,236,150,.75);BM(TX(k,YB),YB);LI(xt,t);ST();GSO()})
GSO()
//99 the hook,wet dark red
{let C=C4.length?C4:[1004]
let xa=min(...C),xb=max(...C),m=HKm,r0=min(4,max(2.6,(xb-xa)/2+.5)),H=[[m,HKy-2],[m-1,HKy+16],[m+11,HKy+16],[m+12,HKy+6]],cb=t=>[0,1].map(j=>(1-t)**3*H[0][j]+3*(1-t)**2*t*H[1][j]+3*(1-t)*t*t*H[2][j]+t**3*H[3][j]),rr=t=>r0+2.6*t**1.6,tube=(dx,dy,f,c)=>{FS(c);for(let i=0;i<=80;i++){let t=i/80,[x,y]=cb(t);AR(x+dx,y+dy,rr(t)*f)}}
HKG={cb,rr};tube(-4,2,1,'rgba(0,0,0,.9)');tube(0,0,1,'#260302');tube(.8,-.8,.74,'#3c0504');tube(1.4,-1.4,.4,'#520907')
let[tx,ty]=cb(1),[ux,uy]=cb(.9);SK(.9,190,60,40,.55);BG();Ac(tx,ty,rr(1)-.6,-1.9,.1);ST()
KF(255,246,236,.95);EL(tx+2,ty-2.5,1.2,.75,-.6);KF(255,240,230,.7);AR((tx+ux)/2+3.2,(ty+uy)/2-2.2,.8)}
//101 parley
{let m=HKm,K=[m+4,HKy+4],r=20,gx=K[0]+.5,gy=K[1]-r,gw=11*deg
SV();BG();Rt(gx-7,gy-3,14,8.5);Cl();for(let k=0;k<5;k++){KB(.2);EL(gx,gy+3,5-.6*k,4.5-.5*k)}RS()
for(let a=-PI/2+gw,n=0;a<PI*1.5-gw;a+=4.1/r,n++){let x=K[0]+.5+cos(a)*r,y=K[1]+sin(a)*r;KF(214,222,232,.36+.1*HS(n,101));AR(x,y,.7)}
GT={gx,gy,K,r}}
//98 slap;nie
GA(.67);//104 only the slap's rings
GL();for(let k=0;k<4;k++){let r=14+12*k;SK(1.3-.25*k,GG,.5-.1*k);BG();EP(IX,YB+1,r,r*.2,0,0,TAU);ST()}
let NR=mk(98098),gr=(x,y)=>{let r=.35+.8*NR()**2;GL();KF(255,253,236,.9);AR(x,y,r)}
RP.map(([x,y,w,,n])=>NR()<n&&gr(x+(NR()-.5)*3,y+(NR()-.5)*(3+2*w)));GSO();GA(1)
{let[x]=XS.filter(p=>p[1]==3).pop()||[470];bl(x,YB+10,-1.45,44,-.25);bl(x+2,YB+8,-1.7,30,.3)}//one blade through a tear
//100 suyari-gasumi
//109 drained to two-fifths
{let R=mk(100),Rk=mk(109),a=658,b=1034,gs=()=>(R()+R()+R()-1.5)/1.5,KP=(x,y)=>sf(.4,.62,n2(x/38+5,y/9+2))*(.2+.8*sf(5,42,min(...[0,1,2,3,4].map(k=>abs(x-TX(k,TG(k)))))))
for(let i=0;i<1300;i++){let x=a-34+R()*(b-a+68),y=TQ(x)-2-R()**1.8*24,s=.5+1.2*R()**2;KF(236+8*R(),232+8*R(),220+8*R(),.2+.55*R());Rk()<KP(x,y)+.2&&FR(x,y,s,s*.8)}
let yc=x=>TQ(x)-5+1.2*sin(x/40),hw=x=>10.5*pow(sin(PI*C1((x-a)/(b-a))),.35)
for(let x=a;x<b;x+=2){KF(120,84,30,.06+.2*KP(x,yc(x)));FR(x,yc(x)-hw(x)*.8,2,hw(x)*1.6)}
for(let i=0;i<6400;i++){let x=a+R()*(b-a),y=yc(x)+gs()*hw(x),r=.3+1.2*R()**3,v=.25+.75*R(),f=i%11?GSO:GL;f();KF(196+59*v,140+92*v,48+102*v,.5+.5*R());Rk()<KP(x,y)&&AR(x,y,r)}
GL();for(let i=0;i<16;i++){let x=a+20+R()*(b-a-40),y=yc(x)+gs()*hw(x)*.7,l=2.5+3*R();if(KP(x,y)>.5){SK(.6,255,248,220,.8);BM(x-l,y);LI(x+l,y);BM(x,y-l*.7);LI(x,y+l*.7);ST()}}GSO()}
//102 subtraction:all but the hook
{let{cb,rr}=HKG,{gx,gy,K,r}=GT,HSm=[...Array(161)].map((_,i)=>[...cb(i/160),rr(i/160)]),hd=(x,y)=>HSm.reduce((a,[u,v,q])=>min(a,HY(x-u,y-v)-q),1e9),[hx,hy]=cb(.5)
let im=GD(0,0,W,H),D=im.data
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let j=(y*W+x)*4,dh=abs(x-hx)<34&&abs(y-hy)<38?hd(x+.5,y+.5):99,m=sf(1.6,3.4,dh)
if(!m)continue//the hook itself,untouched
let e=HY((x-1000)/74,(y-632)/50),f=.55*(1-.5*sf(1.25,.75,e)),R=D[j],G_=D[j+1],B=D[j+2],L=.3*R+.59*G_+.11*B,k=.75*sf(.22,.55,(R-G_)/(R+1))*sf(14,50,R)*m
R+=(L-R)*k;G_+=(L-G_)*k;B+=(L-B)*k;f=1-m*(1-f);R*=f;G_*=f;B*=f
if(dh<9){let h=.1*exp(-(dh-1.6)/2.2)*sf(19,15.5,HY(x+.5-K[0]-.5,y+.5-K[1]))*m;R+=255*h;G_+=24*h;B+=14*h}//halo,only on long looking
D[j]=R;D[j+1]=G_;D[j+2]=B}
PD(im,0,0)
//103 velvet
{let cx=K[0]+.5,cy=K[1]+2,x0=FO(cx-72),x1=ceil(cx+72),y0v=FO(cy-54),y1=ceil(cy+54),im=GD(x0,y0v,x1-x0,y1-y0v),D=im.data,w=x1-x0
let hh=(i,j)=>{let n=sin(i*127.1+j*311.7)*43758.5453;return n-FO(n)},th=-62*deg,ca=cos(th),sa=sin(th)
for(let y=y0v;y<y1;y++)for(let x=x0;x<x1;x++){let X=x+.5,Y=y+.5,d=HY(X-cx,Y-K[1]),e=HY((X-cx)/33,(Y-cy)/30),m=sf(1,.62,e)*sf(22.2,25.5,d)
if(!m)continue
let j=((y-y0v)*w+(x-x0))*4,R=D[j],G_=D[j+1],B=D[j+2],L=.3*R+.59*G_+.11*B,a=X*ca+Y*sa,b=-X*sa+Y*ca,ia=FO(a/1.15),fb=b/5.5,ib=FO(fb),t=fb-ib,t2=t*t*(3-2*t)
let p=(hh(ia,ib)*(1-t2)+hh(ia,ib+1)*t2)-.5,v=L*.42+3.2+p*(3.2+.08*L)
D[j]=R+(v+.2-R)*m;D[j+1]=G_+(v+.1-G_)*m;D[j+2]=B+(v+.4-B)*m}
PD(im,x0,y0v)
//103 satin fold
LJ('round');for(let i=0;i<=60;i++){let t=i/60,a=PI*(.66+.62*t),a2=a+.62*PI/60+.004,q=pow(sin(PI*t),1.6);SW(Rg(150,176,170,.11*q),2.3);BG();Ac(K[0]+.5,K[1],r+1.3,a,a2);ST();SW(Rg(196,214,208,.05*q*q),.8);BG();Ac(K[0]+.5,K[1],r+.9,a,a2);ST()}}
//103 drain
{let xa=700,xb=ceil(XF)+2,ya=FO(YB-66),yb_=ceil(YB+14),im=GD(xa,ya,xb-xa,yb_-ya),D=im.data,w=xb-xa
for(let y=ya;y<yb_;y++)for(let x=xa;x<xb;x++){let c=.62*C1((x+.5-704)/(XF-704))**1.2,j=((y-ya)*w+(x-xa))*4,R=D[j],G_=D[j+1],B=D[j+2],L=.3*R+.59*G_+.11*B
D[j]=R+(L*1.06-R)*c;D[j+1]=G_+(L*.99-G_)*c;D[j+2]=B+(L*.86-B)*c}
PD(im,xa,ya)}
//103 handoff
//104 flatline
let Rc=14,ye=TQ(OGX)-.5,P=[],xc=OGX-Rc;for(let x=XF;x<xc;x++)P.push([x,YB]);let nb=P.length;for(let i=0;i<=24;i++){let a=PI/2*i/24;P.push([xc+Rc*sin(a),YB+Rc*(1-cos(a))])}let nc=P.length-1
for(let y=YB+Rc+1;y<=ye;y++)P.push([OGX,y])
let S=[0];P.map((p,k)=>k&&S.push(S[k-1]+HY(p[0]-P[k-1][0],p[1]-P[k-1][1])));let Lt=S.at(-1),Lb=S[nc],Sc=S[nb+12]
let YW=[131,128,70],WG=[96,90,80],CG=[74,80,88],mix=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t)
LJ('butt');for(let k=1;k<P.length;k++){let s=S[k],u=C1((s-Lb)/(Lt-Lb)),col=s<Sc?mix(mix(YW,WG,.62),WG,sf(0,Sc,s)):mix(WG,CG,sf(0,.85,C1((s-Sc)/(Lt-Sc)))),a=.95-.8*sf(.35,1,u),w=(2.3-1.7*u)*(s<Lb?.85+.15*s/Lb:1)
SW(Rg(...col.map(Rn),a),w);BM(...P[k-1]);LI(...P[k]);ST()}
//108 the leak under wine red
//109 the bruise
{let im=GD(900,868,80,48),D=im.data;for(let y=868;y<916;y++)for(let x=900;x<980;x++){let j=((y-868)*80+x-900)*4,m=.9*exp(-(((x-929)/24)**2)-((y-891)/9)**2),L=.3*D[j]+.59*D[j+1]+.11*D[j+2],f=.55+L/60;[150,10,28].map((c,z)=>D[j+z]+=(c*f-D[j+z])*m)}PD(im,900,868)}
{LR();let R=mk(1081),lk=[];CRK.map((c,k)=>{if(k<4){let a=c.lo,b=CRK[k+1].M[0],P=[],n=Rn(HY(b[0]-a[0],b[1]-a[1])/4)+2;for(let i=0;i<=n;i++){let t=i/n,j=sin(PI*t)*(R()-.5)*9;P.push([a[0]+(b[0]-a[0])*t+(i%n?(R()-.5)*2:0),a[1]+(b[1]-a[1])*t+j,.45])}lk.push(P)}})
SV();BG();Rt(0,0,W,H);TRW.map(([l,r,y,h])=>Rt(l,y,r-l,h));Cl('evenodd')
let lk1=lk.slice(1),AL=[...CRK.flatMap(c=>[c.M,...c.B]),...lk1,...lk1],C0=[CRK[0].M,...CRK[0].B]
for(let[w,al]of[[11,.06],[6,.09],[2.6,.13]])AL.map(P=>{SK(w,104,8,22,al);PLN(P);ST()})
for(let[w,al]of[[8,.14],[4,.26],[1.6,.5]])C0.map(P=>{SK(w,130,6,24,al);PLN(P);ST()})//109:still bleeding
AL.map(P=>{for(let i=1;i<P.length;i++){SK(P[i][2]+.5,8,5,4,.92);BM(P[i-1][0],P[i-1][1]);LI(P[i][0],P[i][1]);ST();SK(.5,214,188,140,.22);BM(P[i-1][0]-.8,P[i-1][1]-.8);LI(P[i][0]-.8,P[i][1]-.8);ST()}})
//109 kintsugi by nearness
BG();Rt(0,0,W,1032);Rt(0,1032,834,48);Rt(902,1032,178,48);Cl()//111 drips under
let KW=[1,3,5,8,12],VR=mk(1090),BY=[975,979,986,982],B0=970,B1=990,

KS=(P,w,brk)=>{let n=P.length,w0=P[0][2]||1;[[1.8,'52,30,8,.9',0],[0,'196,140,48,1',0],[-.45,'244,204,116,1',-.08],[-.84,'255,248,222,.85',-.2]].map(([d,c,o])=>{for(let i=1;i<n;i++){if(brk&&(i>.55*n||i%4==3))continue;let q=w*(.4+.6*min(1,P[i][2]/w0))*(.85+.3*HS(i,FO(w*7))),a=P[i-1],b=P[i],e=d<-.8?max(.35,q*.16):d<0?q*.55:q+d;let f=o*q;SW(Rg(c),e);BM(a[0]+f,a[1]+f);LI(b[0]+f,b[1]+f);ST()}})}
CRK.map((c,k)=>{KS(c.M,KW[k],!k);k&&c.B.map(P=>KS(P,KW[k]*.6))
if(k){let A=c.lo,a=[A[0],A[1]-DIP(...A)],y=BY[k-1],b=[TC-THW(y)+4,y],dx=b[0]-a[0],dy=b[1]-a[1],Lv=HY(dx,dy),n=max(2,Rn(Lv/5)),P=[];for(let j=0;j<=n;j++){let t=j/n,o=j%n?(VR()-.5)*4:0,X=a[0]+dx*t-o*dy/Lv,Y=a[1]+dy*t+o*dx/Lv;P.push([X,Y+DIP(X,Y)*(1-t),1])}KS(P,KW[k])}})
RS()
//109 the belt
{let tw=y=>THW(y)+2,bw=x=>3*sin(PI*C1((x-TC+tw(B0))/(2*tw(B0)))),T=[],U=[];for(let i=0;i<=40;i++){let x=TC-tw(B0)+2*tw(B0)*i/40;T.push([x,B0+bw(x)])}for(let i=40;i>=0;i--){let x=TC-tw(B1)+2*tw(B1)*i/40;U.push([x,B1+bw(x)])}
let g=LN(TC-tw(B1),0,TC+tw(B1),0);[[0,'110,72,20'],[.3,'236,186,90'],[.42,'255,234,168'],[.6,'214,160,64'],[1,'96,62,18']].map(([o,c])=>CS(g,o,Rg(c,1)))
FS(g);PLN([...T,...U]);CP();FI();SK(1.6,46,26,6,.9);PLN(T);ST();PLN(U);ST();SK(.8,255,240,190,.8);PLN(T,2);ST();SK(.6,120,80,24,.6);PLN(U,-3);ST()
let r=mk(1091);for(let i=0;i<40;i++){let x=TC-tw(B0)+r()*2*tw(B0),y=B0+4+r()*(B1-B0-7)+bw(x);KF(255,246,210,.3+.5*r());AR(x,y,.3+.6*r())}}
//109 gold runs down the threads
CRK.map((c,k)=>{let X0=XK[k],t=TG(k),x=TX(k,t),e=c.M[0][1],w=[.6,1,1.4,1.9,2.6][k],r=mk(1092+k);for(let i=0;i<40+30*KW[k];i++){let sd=r()<.5?-1:1,u=r()**1.6,X=x+sd*(4+34*u),Y=t-2-(r()*9+2)*u;KF(236,190+40*r(),96+60*r(),.4+.5*r());AR(X,Y,.3+.7*r()*(1-.5*u))}
for(let sd of[-1,1]){SK(.6+.15*KW[k],226,176,80,.55);BM(x+sd*30,t-6);QC(x+sd*8,t-5,x,t-1);ST()}
SK(w+1.2,30,18,4,.6);BM(x+.6,t);LI(X0+.6,e);ST();SK(w,222,170,70,.95);BM(x,t-1);LI(X0,e);ST();SK(max(.3,w*.35),255,236,170,.9);BM(x-w*.15,t);LI(X0-w*.15,e);ST()})
//109 red drips through the gate
{let x=GT.gx,y0=CRK[0].lo[1],y1=GT.gy+6,c=[x+11,(y0+y1)/2],cv=d=>{BM(x+d,y0);QC(c[0]+d,c[1],x+d,y1);ST()};SK(2.6,40,0,6,.5);cv(0);SK(1.3,150,12,30,.95);cv(0);SK(.4,236,110,110,.5);cv(-.4)
for(let t=.2;t<.9;t+=.23){let[a,b]=bz([x,y0],c,[x,y1],t);KF(120,6,22,.95);EL(a,b,1.5,2.2)}KF(110,4,20,.98);EL(x,y1+2,2,2.8);KF(255,200,200,.6);AR(x-.6,y1+1,.6)}
//111 unwitnessed;112 sunk by age
{let R=mk(1100),E=TC-THW(FB),LU=x=>x<TC?C1((x-210)/(TC-210)):1-.3*sf(TC,W,x),LB=x=>1035+DIP(x,FB)-.0437*max(0,650-x),LT=x=>30*LU(x)**1.3,GH=[],SG=[],
gd=([x,y,a,w,h,sx,sy,v,al])=>{let P=[],Z=()=>$.strokeRect(0,0,w,h);ZT(x,y);Ro(a);TL(-w/2,-h/2);GA(al);$.drawImage(canvas,sx,sy,w,h,0,0,w,h);KB(.3);FR(0,0,w,h);if(v<2){GA(al*1.3);SK(1,214,186,140,1);Z()
for(let u=.05;u<1;u+=.15)P.push(v?[u*w,.6]:[.6,u*h]);SK(1,240,184,84,.8);PLN(P);ST()}else{SK(2.8,14,9,4,.85);Z();SK(1.2,255,250,238);Z()}RS()}
for(let b=0;b<11;b++){let w=18+FO(R()*13),h=14+FO(R()*6),sx=884+FO(R()*12),sy=992+FO(R()*4),bx=b>7?TC+THW(FB)+46+R()*50:E-6-R()*80,v=R()<.6
for(let c=0,n=3+FO(R()*3);c<n;c++){let al=.12+.1*R(),x=bx+(R()-.5)*48,t=(n-1-c)/(n-1),a=R()*TAU,e=(w*abs(sin(a))+h*abs(cos(a)))/2,T=LT(x);(t?GH:SG).push([x,LB(x)-T-e+t*(T+2*e+3),a,w,h,sx,sy,v,al*(1-.45*t)])}}
GH.map(gd)
//112 lamina:crisp below,soft above,draped
{let im=GD(210,990,870,80),D=im.data
for(let y=990;y<1070;y++)for(let x=210;x<W;x++){let X=x+.5,Y=y+.5,r=GH.reduce((d,[g,,,q])=>max(d,5*exp(-(((X-g)/(q/2+4))**2))),0),lb=LB(X)-.6*r,th=LT(X)+.4*r,v=(lb-Y)/max(th,1),j=((y-990)*870+x-210)*4
if(Y>lb+3||v>1.05||abs(X-TC)<THW(Y)&&Y<FB||x<760&&hd(X,Y)<2.2)continue
let B=LU(X)**1.5,a=.88*B*min(1,th)*C1(lb-y)*sf(1.05,.35,v),k=Y>lb?.45*B*sf(3,0,Y-lb):0,f=.88+.07*sin(v*20+3*n2(X/29,Y/9))+.08*HS(x,y)
for(let q of Q3)D[j+q]=D[j+q]*(1-a)*(1-k)+[236,208,148][q]*f*a}
PD(im,210,990)}
SG.map(gd);let S=SG.reduce((p,q)=>abs(q[0]-E+20)<abs(p[0]-E+20)?q:p);gd([...S.slice(0,7),2,1])//112 the sharpest,brightest
let[x,y]=HDT;var GLN=[[x,y],[165.3,LB(165.3)-3]]}//112 head dot,grain:twins,unlinked;113 glints,drawn last
//110 conchoidal face
{let xl=TC-36,xr=TC+34,U=[],G=[],R=mk(1101),C=[TC+20,SL(TC+20)+3]
for(let x=xl;x<=xr;x+=2){U.push([x,SL(x)-3-3*abs(sin(x/6.3))-1.5*R()]);G.push([x,SL(x)+9+2*sin(x/9)])}
let g=LN(0,SL(xr)-6,0,SL(xl)+12);CS(g,0,'#1d1c22');CS(g,.5,'#050507');CS(g,1,'#0d0b0b')
SV();FS(g);PLN([...U,...G.slice().reverse()]);CP();FI();Cl()
for(let i=1;i<12;i++){let r=4*i**1.35;SK(1.3,0,0,0,.85);BG();Ac(...C,r,0,TAU);ST();SK(.6,120,126,140,.25);BG();Ac(C[0],C[1]-1,r,0,TAU);ST()}
SK(.8,238,244,252,.95);BG();Ac(C[0],C[1]-1,23.5,PI*.8,PI*1.02);ST();RS()
let P=[];for(let y=SL(TC-6)+11;y<B0;y+=4)P.push([TC-6+(R()-.5)*2.4,y]);P.push([TC-6,B0])
for(let[d,c]of[[3.2,'30,16,4,.85'],[1.6,'236,182,78,1'],[.6,'255,242,196,.95']]){SW(Rg(c),d);PLN(G);ST();SW(Rg(c),d*.55);PLN(P);ST()}}
//109 knot
{let x=TH6,e=TE[5],y=e-3;SK(1,236,226,196,.95);BG();Ac(x,y,2.4,0,TAU);ST();BM(x-1,y+2);LI(x-4,y+6);BM(x+1,y+2);LI(x+4,y+5.5);BM(x-2.4,y-1);LI(x+2.4,y+1);ST();KB(.5);EL(x,e+.5,4,1)}
//111 one block witnessed,squared upright
let WB=[Rn(TC+THW(FB)+8),FB-12,24,18];{let[x,y,w,h]=WB;KB(.6);EL(x+w/2+2,y+h+1,w*.7,2.4);$.drawImage(canvas,886,994,w,h,x,y,w,h);SK(1.2,4,3,2,1);$.strokeRect(x+.5,y+.5,w-1,h-1)
for(let[d,c,o]of[[2,'24,12,2,.9',0],[1,'236,180,80,1',0],[.5,'255,244,200,.95',-.4]]){SW(Rg(c),d);BM(x+1.5,y+1.5+o);LI(x+w-1.5,y+1.5+o);ST()}SK(.6,255,236,190,.4);BM(x+w-.5,y+2);LI(x+w-.5,y+h-1);ST()}
//111 one-way prints;112 all dark
{let Q=[],S=[0];for(let i=0;i<=80;i++)Q.push(bz([188,748],[250,G(250)+2],[640,G(640)+3],i/80));for(let i=1;i<=60;i++)Q.push(bz([640,G(640)+3],[770,880],[TC-THW(FB)-6,FB-2],i/60))
Q.map((p,k)=>k&&S.push(S[k-1]+HY(p[0]-Q[k-1][0],p[1]-Q[k-1][1])));let Lt=S.at(-1),N=Rn(Lt/20)
for(let n=0;n<=N;n++){let s=Lt*n/N,k=S.findIndex(v=>v>=s),[x,y]=Q[k],[u,v]=Q[max(0,k-1)],[U,V]=Q[min(Q.length-1,k+1)],a=AT(V-v,U-u),sd=n%2?1:-1,f=x<645?.6:1;x-=sin(a)*3.4*sd;y+=cos(a)*3.4*sd*f
ZT(x,y);$.scale(1,f);Ro(a);KF(4,3,2,.5+.25*n/N);EL(0,0,2.5,2.9);for(let t of[-.8,-.27,.27,.8])AR(cos(t)*4.6,sin(t)*4,1.05);RS()}}
let y=TQ(OGX);KB(.4);EL(OGX+.6,y+.7,2.6,.8);KF(156,162,172,.6);EL(OGX,y,2.1,.7)
//113 one flame:inverse-square from the wick
for(let i=0;i<60;i++)RS();GA(1);GSO();$.filter='none';LR()
{let[fx,fy]=[166,655],im=GD(0,0,W,H),D=im.data,Li=FA(256),Sr=new Uint8Array(4097);for(let i=0;i<256;i++){let c=i/255;Li[i]=c<.04045?c/12.92:((c+.055)/1.055)**2.4}for(let i=0;i<4097;i++){let c=i/4096;Sr[i]=Rn(255*(c<.0031308?c*12.92:1.055*c**(1/2.4)-.055))}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let j=(y*W+x)*4,f=4096/(1+((x-fx)**2+(y-fy)**2)/28900);if(x>855&&x<941&&y>965&&y<995)f*=4;for(let q of Q3)D[j+q]=Sr[min(4096,FO(Li[D[j+q]]*f))]}PD(im,0,0)}
//113 belt:one tiny candle,four dead prints
{KF(150,130,100,.9);FR(875,978,2.4,7);KF(230,205,160);BM(876.2,971);QC(878,975,876.2,977);QC(874.4,975,876.2,971);FI()
let r=mk(1130);[[906,979],[915,977],[924,978],[933,981]].map(([x,y],k)=>{KF(30,21,10,.94);EL(x,y,3.3-.2*k,7.2-.4*k,.18);KF(58,44,24,.5);EL(x-.6,y-1.5,1.6,3.6,.18);SK(.55,6,4,2,.95);BM(x-2,y-6);for(let t=-5;t<7;t+=2.4)LI(x+(r()-.5)*3.4,y+t);ST()})}
//114 leaf:candle-tall,flame-lit,dim stem to bright tip
{SK(1.2,200,146,60,.8);BM(876,1007);LI(882,1003);LI(889,1004);LI(894,1000);ST();let S=d=>{BM(884+d,1003);QC(881+d,974,890+d,952);ST()};SK(1.8,12,10,5,.97);S(0);SK(.5,200,150,80,.45);S(-1)
ZT(890,952);Ro(-.714);let L=88,g=LN(0,0,L,0),m=x=>-6*(x/L)**2;[[0,'18,12,5'],[.45,'62,42,17'],[.85,'128,87,35'],[1,'152,104,43']].map(([t,c])=>CS(g,t,Rg(c)));FS(g);BM(0,0);QC(31,-38,L,-6);QC(53,30,0,0);FI();$.clip()
g=RGr(83,-5,0,83,-5,16);CS(g,0,Rg(172,118,48,.5));CS(g,1,Rg(172,118,48,0));FS(g);FR(66,-22,30,34)
SK(.7,16,11,4,.6);BM(0,0);QC(44,-1.5,77,m(77));ST();SK(.5,16,11,4,.35);for(let k=1;k<6;k++){let x=k*L/7,y=m(x);BM(x,y);LI(x+10,y-13+k);BM(x,y);LI(x+10,y+11-k);ST()}RS()}
//114 hand:open palm,a finger short;warm hollow
{let Hn=(c,o)=>{ZT(o,o*.6);FS(c);BM(1080,910);QC(1048,904,1034,892);QC(1026,886,1020,894);QC(1005,912,985,907);QC(970,903,966,889);QC(962,884,964,896);QC(968,924,1000,930);QC(1040,936,1080,948);FI();SW(c,5);Q3.map(k=>{BM(1004,914+4*k);QC(978+2*k,916+4*k,970+3*k,898+5*k);ST()});RS()};Hn(Rg(170,104,48,.4),-.8);Hn('#060403',0)
GSO()}
//115 smoke:curl,arc,gone
{let pt=t=>t<.1?bz([166,646],[162,618],[169,596],t*10):bz([169,596],[196,452],[994,900],(t-.1)/.9),at=t=>{let[x,y]=pt(t),[a,b]=pt(t+.001),l=HY(a-x,b-y);return[x,y,(y-b)/l,(a-x)/l]};LR()
for(let j=0;j<7;j++){let Q=[];for(let i=0;i<151;i++){let z=i/150,u=.36*z,[x,y,n,m]=at(u),w=(.5+9*z)*(.6*sin(u*60+j*1.3+sin(u*19+j))+.4*sin(u*130+j*4))+(j-3)*(.25+2.4*z);Q.push([x+n*w,y+m*w])}
[[6,.05,1],[.9,.16,0]].map(([W,a,b])=>{let g=LN(166,646,249,562);[[0,1],[.3,.6],[1,0]].map(([t,v])=>CS(g,t,Rg(220,196,170,a*v)));$.filter=b?'blur(2px)':'none';SW(g,W);PLN(Q);ST()})}
//ticks
for(let k=0;k<13;k++){let[x,y,n,m]=at(.39+.51*(exp(k/5.2)-1)/9.05);SK(.7,214,204,186,.1);BM(x-n*3,y-m*3);LI(x+n*3,y+m*3);ST()}
//amber bloom
GL();ZT(996,901);$.scale(1,.5);let g=RGr(0,0,0,0,0,21);[[0,.62],[.35,.3],[1,0]].map(([t,a])=>CS(g,t,Rg(255,186,98,a)));FS(g);AR(0,0,21);RS();GSO()}
//113 caustic:the bowl's one arc
{GL();SK(1,255,204,120,.14);BM(560,812);QC(604,1004,806,1040);ST();let r=mk(1131);for(let i=0;i<90;i++){let t=.55+.45*r(),[x,y]=bz([560,812],[604,1004],[806,1040],t);KF(240,190,96,.1+.3*r());AR(x+(r()-.5)*5,y+(r()-.5)*4,.3+.6*r())}GSO()}
//113 flame core;gold glints
{let g=RGr(165.5,657,0,165.5,657,4);CS(g,0,'#fffdf2');CS(g,.5,'#ffe9b8');CS(g,1,Rg(255,190,100,0));FS(g);EL(165.5,656,2.6,4.6)}
GLN.map(([x,y])=>{let g=RGr(x-1,y-1,0,x,y,3.4);CS(g,0,'#d4a450');CS(g,.6,'#6a4816');CS(g,1,'#140c04');FS(g);AR(x,y,3.4);KF(255,253,242);AR(x-1,y-1.2,1.2)})
}
}
}
}
