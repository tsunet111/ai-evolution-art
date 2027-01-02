//Generation 118 - two near-misses in silence:starlight stops short of the ember;the leaf stops short of the palm.
//118 horizon;117 crazing;116 veins;115 smoke;114 thread;113 one flame;112 lamina;110 break;104 asystole;100 strata;96 one loop;94 capnograph;69 staircase;22 calf;5 amber;1 dot.
//Gone:118 harp strings,boxes,tubing,chip trail,grid panels,hanging disc,thread,scribbles and stair round the candle,tube under the table,caustic,belt candle,wire net;117 trunk,rubies,beads;116 ticks,threads,cracks;115 thread,names;114 names;113 skin,pool,self-glow;112 prints' gold;111 tidy rubble;110 tower top;109 overhang;108 fault stair;107 seam,tears;104 zigzag,coil;103 bloom;102 plumb;100 starburst;98 forks;95 wire;93 puffs;77-26 names.
//What is left after 117 generations:a bowl with three cracks that cross and never meet,one ember in their cocked hat,a dimmed candle and its smoke,an open palm a finger short of a leaf,one star whose light stops above the rim,and the table's edge for a horizon.
export default function draw(canvas,{width,height,random}){
let $=canvas.getContext('2d'),Rg=(...a)=>`rgba(${a})`,CS=(g,...a)=>g.addColorStop(...a),BG=()=>$.beginPath(),FI=()=>$.fill(),LI=(x,y)=>$.lineTo(x,y),MV=(x,y)=>$.moveTo(x,y),QC=(...a)=>$.quadraticCurveTo(...a),FR=(...a)=>$.fillRect(...a),SV=()=>$.save(),RS=()=>$.restore(),GCO=v=>$.globalCompositeOperation=v,GSO=()=>GCO('source-over'),GL=()=>GCO('lighter'),W=width,H=height,BM=(x,y)=>{BG();MV(x,y)},LW=w=>$.lineWidth=w,SW=(c,w)=>{$.strokeStyle=c;LW(w)},ST=()=>$.stroke(),FS=c=>{$.fillStyle=c},RGr=(...a)=>$.createRadialGradient(...a),LN=(...a)=>$.createLinearGradient(...a),TL=(x,y)=>$.translate(x,y),Ro=a=>$.rotate(a),GA=v=>$.globalAlpha=v,SK=(w,...a)=>SW(Rg(...a),w),KF=(...a)=>FS(Rg(...a)),KB=a=>KF(0,0,0,a),ZT=(x,y)=>{SV();TL(x,y)},LR=()=>{$.lineCap='round';$.lineJoin='round'},
PLN=(P,o=0,d=0)=>{BG();P.map(([x,y],k)=>k?LI(x+d,y+o):MV(x+d,y+o))},EP=(...a)=>$.ellipse(...a),EL=(x,y,a,b,r=0)=>{BG();EP(x,y,a,b,r,0,TAU);FI()},AR=(x,y,r)=>{BG();$.arc(x,y,r,0,TAU);FI()}
let{min,max,sin,cos,hypot:HY,floor:FO,atan2:AT,asin,exp,sqrt,abs,imul,PI}=Math,TAU=PI*2,Q3=[0,1,2]
//16 private PRNG
let mk=s=>()=>{s=(s+0x6d2b79f5)|0;let t=imul(s^(s>>>15),1|s);t=(t+imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
function HS(x,y){let h=(x*374761393+y*668265263)|0;h=imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
let C1=v=>(v<0?0:v>1?1:v),sf=(a,b,v)=>{let t=C1((v-a)/(b-a));return t*t*(3-2*t)},
n2=(x,y)=>{let i=FO(x),k=FO(y),u=x-i,v=y-k,su=u*u*(3-2*u),sv=v*v*(3-2*v),a=HS(i,k),b=HS(i+1,k),c=HS(i,k+1),d=HS(i+1,k+1);return a+(b-a)*su+(c-a)*sv+(a-b-c+d)*su*sv},
bz=(a,c,b,t,s=1-t)=>[0,1].map(i=>s*s*a[i]+2*s*t*c[i]+t*t*b[i]),
HA=(x,y,r,c,a)=>{let g=RGr(x,y,0,x,y,r);CS(g,0,Rg(c,a));CS(g,1,Rg(c,0));GL();FS(g);AR(x,y,r);GSO()},
fl=(p,y,f)=>{ZT(...p);$.scale(1,y);f();RS()},LG=(a,b,c,d,S)=>{let g=LN(a,b,c,d);S.map((c,k)=>CS(g,k/(S.length-1),c));return g}
//113 one flame:light falls off by inverse square from the wick
let F=[166,655],CB=[166,735],LIT=(x,y)=>1/(1+((x-F[0])**2+(y-F[1])**2)/28900)
//118 horizon:the table's front edge,sheared as in 91
let G=x=>812+(x-548)*.0437
//117 the bowl's surface map:s around,t down from the rim
let BX=540,BY=618,BR=185,RY=44,M=(s,t)=>[BX+BR*cos(t/185)*sin(s/150),BY+RY*cos(t/185)*cos(s/150)+BR*sin(t/185)]
//--118 table,sky,horizon:one pass
let im=$.createImageData(W,H),P=im.data
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let X=x+.5,Y=y+.5,g=G(X),j=(y*W+x)*4,c=0,w=[1,.8,.6]
if(Y<g){//tabletop:only where the candle reaches;else it is the sky
let dx=X-CB[0],dz=(Y-CB[1])*(Y<CB[1]?4.2:2.6),pool=20/(1+(dx*dx+dz*dz)/24000)*sf(610,730,Y),sh=1-.85*exp(-(((X-BX)/120)**2)-((Y-809)/6)**2)
c=pool*sh*(.82+.36*HS(x,y))}
else{let d=Y-g;c=5*exp(-d/4)/(1+(X-F[0])**2/90000)+1.2*HS(x,y+5)}
let a=max(0,1-abs(Y-g)/.9),ln=(22+30/(1+(X-F[0])**2/70000))*a//the line:barely lit,continuous
for(let q of Q3)P[j+q]=c*w[q]+ln*[1,.96,.9][q];P[j+3]=255}
//--118 bowl:glaze lit by the candle;crazing uneven,densest at the candle-side rim where a hand grips
let solve=(dx,dy,back)=>{let p=back?.1:asin(C1((dy-22)/185)),k=dx/185/max(.08,cos(p)),q=asin(max(-1,min(1,k)));if(back)q=(dx<0?-PI:PI)-q
for(let i=0;i<10;i++){let sp=sin(p),cp=cos(p),sq=sin(q),cq=cos(q),f1=BR*cp*sq-dx,f2=RY*cp*cq+BR*sp-dy,a=-BR*sp*sq,b=BR*cp*cq,c=-RY*sp*cq+BR*cp,d=-RY*cp*sq,e=a*d-b*c;if(abs(e)<1e-6)break;p-=(f1*d-b*f2)/e;q-=(a*f2-c*f1)/e;p=max(0,min(PI/2,p))}
return[p,q]},
//voronoi in (s,t):distance to the nearest cell wall,and the two cells' hashes
vor=(u,v,k)=>{let iu=FO(u),iv=FO(v),f1=99,f2=99,x1=0,y1=0,x2=0,y2=0,h1=0,h2=0
for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){let cu=iu+a,cv=iv+b,cx=cu+HS(cu+k,cv+404),cy=cv+HS(cu+808,cv+k),e=(u-cx)**2+(v-cy)**2,h=HS(cu+17+k,cv+29)
if(e<f1){f2=f1;x2=x1;y2=y1;h2=h1;f1=e;x1=cx;y1=cy;h1=h}else if(e<f2){f2=e;x2=cx;y2=cy;h2=h}}
return[(f2-f1)/(2*HY(x2-x1,y2-y1)),min(h1,h2),h1]},
dens=(s,t)=>{let rim=exp(-t/(16+28*n2(s/38+3,1.7))),grip=exp(-(((s+205)/80)**2))*exp(-t/62),ns=.5+n2(s/21+9,t/14+4);return C1((1.15*rim+1.6*grip)*ns-.1)},
L0=[-2.02,.2,.35],VV=[0,-.24,.97],nz=v=>{let l=HY(...v);return v.map(a=>a/l)},
bowl=(X,Y)=>{let dx=X-BX,dy=Y-BY,ie=(dx/BR)**2+(dy/RY)**2<=1,oe=!ie&&dy>0&&dx*dx+dy*dy<=BR*BR;if(!ie&&!oe)return null
let[p,q]=solve(dx,dy,ie),s=150*q,t=185*p,cp=cos(p),Pn=[sin(q)*cp,sin(p),cos(q)*cp],n=ie?Pn.map(v=>-v):Pn,L=nz(L0.map((v,i)=>v-Pn[i])),dif=max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]),I=LIT(X,Y),Hh=nz(L.map((v,i)=>v+VV[i])),sp=max(0,n[0]*Hh[0]+n[1]*Hh[1]+n[2]*Hh[2])**30
if(ie){dif*=sf(.6,.12,p);sp*=sf(.5,.1,p)}//inside,the far rim shadows all but the upper wall
let D=dens(s,t),[e1,m1,a1]=vor(s/5.6,t/4.6,0),[e2,m2]=vor(s/3.3,t/2.8,50),[e3,m3]=vor(s/17,t/13,90),pc=.04+.3*sf(205,280,t)+.35*D,
k=max(m1<1.35*D?sf(.2,.03,e1)*.85:0,m2<1.7*(D-.38)?sf(.22,.04,e2)*.85:0,m3<pc?sf(.08,.012,e3)*.55:0),wash=(a1<D?.75:.3)*D+.3*sf(215,285,t),
lum=(ie?.16:.27)+3.1*dif*I,C=[13,33,25].map(v=>v*lum*(ie?1-.55*sf(.1,.9,p):1))
C=C.map((v,i)=>v+([36,26,18][i]*lum*1.3-v)*wash*.6)//cold brown stain soaked into the old cells
C=C.map((v,i)=>v+([92,70,52][i]*(.3+1.5*dif*I+.15)-v)*k*.55)//old cracks:soft,brown,low contrast
return C.map((v,i)=>v+[255,226,182][i]*sp*I*1.6*(1-.45*k))}
for(let y=570;y<806;y++)for(let x=352;x<729;x++){let A=[0,0,0],cv=0
for(let s=0;s<4;s++){let r=bowl(x+.25+.5*(s&1),y+.25+.5*(s>>1));if(!r)continue;for(let q of Q3)A[q]+=r[q];cv++}
if(!cv)continue;let j=(y*W+x)*4;for(let q of Q3)P[j+q]=P[j+q]*(1-cv/4)+A[q]/4}
$.putImageData(im,0,0)
//49-50's foot,unglazed,resting on the edge
{KB(.8);EL(BX+14,G(BX)-1,70,5);BG();EP(BX,799,44,5,0,0,PI);LI(BX-44,806);EP(BX,806,44,5,0,PI,0,true);$.closePath();FS(LG(BX-44,0,BX+44,0,[Rg(50,42,35,1),Rg(28,24,20,1),Rg(9,8,7,1)]));FI()}
//rim lip:catches the flame on the candle side
LR();for(let k=0;k<360;k++){let a=k*TAU/360,b=a+TAU/360,x=BX+BR*cos(a),y=BY+RY*sin(a),f=LIT(x,y)*(.35+.65*max(0,-cos(a)))*(sin(a)>0?1:.6);SK(.9,206,200,184,.03+1.5*f);BM(x,y);LI(BX+BR*cos(b),BY+RY*sin(b));ST()}
//--117 three sightlines crack the glaze and miss:118 fresh,sharp,pale,red seeping from the ember along their edges
let H0=[-22,111],V=[],I=(s,t)=>abs(s)<228&&t>1&&t<216,
CR=[[1.45,9],[.35,-13],[-.75,5]].map(([a,o])=>{let u=cos(a),v=sin(a),s=H0[0]-v*o,t=H0[1]+u*o,p=[];V.push([-v,u,-v*H0[0]+u*H0[1]+o]);while(I(s,t))s-=u,t-=v;s+=u;t+=v;while(I(s,t))p.push([s,t]),s+=u*.7,t+=v*.7;return p}),
X2=(i,j)=>{let[a,b,e]=V[i],[f,g,h]=V[j],d=a*g-b*f;return[(e*g-b*h)/d,(a*h-e*f)/d]},[A,B,C]=[X2(0,1),X2(1,2),X2(2,0)],
K=[.25*A[0]+.27*B[0]+.48*C[0],.25*A[1]+.27*B[1]+.48*C[1]],Kb=[2.6*B[0]-.8*A[0]-.8*C[0],2.6*B[1]-.8*A[1]-.8*C[1]],KS=M(...K)
//the cocked hat itself:the faintest warmth between the three misses
{KF(120,16,8,.1);PLN([A,B,C].map(p=>M(...p)));FI()}
let seg=(p,f)=>{for(let i=3;i<p.length;i+=3){let h=exp(-((p[i][0]-K[0])**2+(p[i][1]-K[1])**2)/3600);BM(...M(...p[i-3]));LI(...M(...p[i]));f(h,i/p.length)}}
GL();CR.map(p=>seg(p,h=>{SK(3.4,150,20,10,.006+.16*h*h);ST();SK(1.9,210,40,22,.008+.2*h);ST()}));GSO()
CR.map(p=>seg(p,(h,u)=>{SK(1.4,0,0,0,.5);ST();SK(.75,232,226,216,.62+.12*sin(u*9));ST()}))
//117 pocket in the cocked hat:candle side lit,one ember;its barren cousin
let r=mk(1181),D=([s,t],N,Gl)=>{let[x,y]=M(s,t),l=AT(F[1]-y,F[0]-x);KB(.8);EL(x,y,N+2,N/2);for(let k=0;k<N*2;k++){let a=-2.1+r()*1.5,w=(1+r())*N/6,q=(3+r()*6)*N/6,[u,v]=[cos(a),sin(a)],X=x+u*q,Y=y+v*q;[-1,1].map(f=>{let b=Gl*max(0,cos(a+f*PI/2-l))**2;KF(18+150*b,14+100*b,12+70*b,.9);BG();MV(x,y);LI(x+u*q*.4-v*w*f,y+v*q*.4+u*w*f);LI(X,Y);FI()})}
KB(.85);EL(x,y+N/3,N+1,N/3)};D(K,7,1);D(Kb,4,0)
//118 the ember:warmest,most saturated point in the whole image
{let[x,y]=KS;HA(x+1,y-1,16,'255,40,12',.34);HA(x+1,y-1,6,'255,70,20',.7);KF(255,52,14);AR(x+1,y-1,2.3);KF(255,150,70);AR(x+1,y-1.3,1);KF(255,226,170,.9);AR(x+.8,y-1.4,.4)}
//--118 descent:from the upper star a straight line of lights,each smaller and dimmer;the last are glints above the rim;then nothing
let S=[1020,372],dv=nz([KS[0]-S[0],KS[1]-S[1]]),uh=0
for(;uh<2e3;uh+=.5){let x=S[0]+dv[0]*uh-BX,y=S[1]+dv[1]*uh-BY;if((x/BR)**2+(y/RY)**2<=1.02||y>0&&x*x+y*y<=BR*BR)break}
{let N=15,g=RGr(...S,0,...S,22);CS(g,0,Rg(214,224,255,.34));CS(g,.3,Rg(170,190,240,.1));CS(g,1,Rg(150,170,230,0));GL();FS(g);AR(...S,22)
SK(.6,226,234,255,.5);for(let[a,b]of[[9,0],[0,6]]){BM(S[0]-a,S[1]-b);LI(S[0]+a,S[1]+b);ST()}FS('#f6f8ff');AR(...S,1.9)
for(let i=1;i<=N;i++){let u=uh*i/N-(i==N?1.2:0),x=S[0]+dv[0]*u,y=S[1]+dv[1]*u,rr=1.9*.895**i,al=.82*.93**i
if(i<N-2){HA(x,y,rr*4,'196,210,250',al*.35);KF(236,240,255,al);AR(x,y,rr)}
else{HA(x,y,4,'214,226,255',al*.5);SK(.55,246,248,255,min(1,al*1.5));BM(x-2.4*rr-1.6,y);LI(x+2.4*rr+1.6,y);BM(x,y-1.6*rr-1.1);LI(x,y+1.6*rr+1.1);ST();KF(255,255,255,min(1,al+.35));AR(x,y,.6)}}
GSO()}
//--87 the candle,113 one flame;118 dimmed by a third
{let CT=F[1]+12;GA(.65);fl(CB,.26,()=>HA(0,0,28,'255,206,140',.42));GA(1)
FS(LG(CB[0]-3.5,0,CB[0]+3.5,0,['#b8b0a0','#f4efe4','#cbc4b4']));FR(CB[0]-3.5,CT,7,CB[1]-CT);KB(.34);FR(CB[0]-3.5,CT,7,CB[1]-CT)
FS('#9c978c');EL(...CB,5,1.6);SW('#1a120c',1);BM(CB[0],CT);LI(CB[0]+.4,CT-4);ST()
GA(.63);HA(...F,14,'255,196,120',.2);HA(...F,6,'255,236,200',.45);{let[x,y]=F;FS(LG(x,y-9,x,y+8,['#ffe2a0','#fffdf2',Rg(255,150,60,.8)]));BM(x,y-9);QC(x+4.4,y+1,x,y+8);QC(x-4.4,y+1,x,y-9);FI()}
{let g=RGr(165.5,657,0,165.5,657,4);CS(g,0,'#fffdf2');CS(g,.5,'#ffe9b8');CS(g,1,Rg(255,190,100,0));FS(g);EL(165.5,656,2.6,4.6)}GA(1)}
//115 smoke:curl,arc,gone
{let pt=t=>t<.1?bz([166,646],[162,618],[169,596],t*10):bz([169,596],[196,452],[994,900],(t-.1)/.9),at=t=>{let[x,y]=pt(t),[a,b]=pt(t+.001),l=HY(a-x,b-y);return[x,y,(y-b)/l,(a-x)/l]};LR()
for(let j=0;j<7;j++){let Q=[];for(let i=0;i<151;i++){let z=i/150,u=.36*z,[x,y,n,m]=at(u),w=(.5+9*z)*(.6*sin(u*60+j*1.3+sin(u*19+j))+.4*sin(u*130+j*4))+(j-3)*(.25+2.4*z);Q.push([x+n*w,y+m*w])}
[[6,.05,1],[.9,.16,0]].map(([Wd,a,b])=>{let g=LN(166,646,249,562);[[0,1],[.3,.6],[1,0]].map(([t,v])=>CS(g,t,Rg(220,196,170,a*v*.85)));$.filter=b?'blur(2px)':'none';SW(g,Wd);PLN(Q);ST()})}
$.filter='none'}
//114 leaf:candle-tall,flame-lit,dim stem to bright tip
{SK(1.2,200,146,60,.8);BM(876,1007);LI(882,1003);LI(889,1004);LI(894,1000);ST();let S=d=>{BM(884+d,1003);QC(881+d,974,890+d,952);ST()};SK(1.8,12,10,5,.97);S(0);SK(.5,200,150,80,.45);S(-1)
ZT(890,952);Ro(-.714);let L=88,g=LN(0,0,L,0),m=x=>-6*(x/L)**2;[[0,'18,12,5'],[.45,'62,42,17'],[.85,'128,87,35'],[1,'152,104,43']].map(([t,c])=>CS(g,t,Rg(c)));FS(g);BM(0,0);QC(31,-38,L,-6);QC(53,30,0,0);FI();$.clip()
g=RGr(83,-5,0,83,-5,16);CS(g,0,Rg(172,118,48,.5));CS(g,1,Rg(172,118,48,0));FS(g);FR(66,-22,30,34)
SK(.7,16,11,4,.6);BM(0,0);QC(44,-1.5,77,m(77));ST();SK(.5,16,11,4,.35);for(let k=1;k<6;k++){let x=k*L/7,y=m(x);BM(x,y);LI(x+10,y-13+k);BM(x,y);LI(x+10,y+11-k);ST()}RS()}
//114 hand:open palm,a finger short;warm hollow
{let Hn=(c,o)=>{ZT(o,o*.6);FS(c);BM(1080,910);QC(1048,904,1034,892);QC(1026,886,1020,894);QC(1005,912,985,907);QC(970,903,966,889);QC(962,884,964,896);QC(968,924,1000,930);QC(1040,936,1080,948);FI();SW(c,5);Q3.map(k=>{BM(1004,914+4*k);QC(978+2*k,916+4*k,970+3*k,898+5*k);ST()});RS()};Hn(Rg(170,104,48,.4),-.8);Hn('#060403',0)}
//amber bloom
GL();ZT(996,901);$.scale(1,.5);{let g=RGr(0,0,0,0,0,21);[[0,.3],[.35,.14],[1,0]].map(([t,a])=>CS(g,t,Rg(255,186,98,a)));FS(g);AR(0,0,21)}RS();GSO()
//112 the grain below,unlinked twin of the star
{let[x,y]=[165.3,1011.9],g=RGr(x-1,y-1,0,x,y,3.4);CS(g,0,'#d4a450');CS(g,.6,'#6a4816');CS(g,1,'#140c04');FS(g);AR(x,y,3.4);KF(255,253,242,.5);AR(x-1,y-1.2,1.2)}
}
