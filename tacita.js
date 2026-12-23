/* First Sip · la tacita, versión 5
   Personaje redibujado sobre el logo original y animado en <canvas>:
   cuerpo que se dobla, extremidades de goma, cinturón y café con física.
   Medidas en "unidades de logo" (870 x 810). En reposo coincide con logo.svg. */
(function(){
'use strict';
var host=document.querySelector('.logowrap'); if(!host||host.getAttribute('data-tz')) return;
var img=host.querySelector('img'); if(!img) return;
host.setAttribute('data-tz','1');
var DEBUG=/tzpose=s([0-9.]+)/.exec(location.search);
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches&&!DEBUG) return;

var INK='#2e426f', WHITE='#fff', BG='#ebead8', LW=7.4;
var VW=870, VH=810, MX=170, MT=170, MB=60;            // lienzo con margen para saltos y nubes
function readBg(){ for(var n=host;n;n=n.parentElement){ var c=getComputedStyle(n).backgroundColor; if(c&&c!=='transparent'&&!/rgba\(.*,\s*0(\.\d+)?\)$/.test(c)){ BG=c; return; } } }

/* ---------- matemáticas ---------- */
var PI=Math.PI, sin=Math.sin, cos=Math.cos, abs=Math.abs, max=Math.max, min=Math.min;
function cl(x,a,b){ a=a===undefined?0:a; b=b===undefined?1:b; return x<a?a:x>b?b:x; }
function mix(a,b,t){ return a+(b-a)*t; }
function ss(a,b,x){ var t=cl((x-a)/(b-a)); return t*t*(3-2*t); }
function bump(x,a,b,c,d){ return ss(a,b,x)*(1-ss(c,d,x)); }
function rot(p,a){ var c=cos(a),s=sin(a); return [p[0]*c-p[1]*s,p[0]*s+p[1]*c]; }
function rnd(i){ var x=sin(i*127.1+11.7)*43758.5453; return x-Math.floor(x); }
// curva suave que pasa por [t0,v0,t1,v1,...] sin pasarse (velocidad continua = movimiento fluido)
function K(u,k){
  var n=k.length/2,i; if(u<=k[0]) return k[1]; if(u>=k[2*n-2]) return k[2*n-1];
  for(i=0;u>k[2*i+2];i++);
  function d(j){ return (k[2*j+3]-k[2*j+1])/(k[2*j+2]-k[2*j]); }
  function m(j){ if(j<=0||j>=n-1) return 0; var a=d(j-1),b=d(j); return a*b<=0?0:2*a*b/(a+b); }
  var h=k[2*i+2]-k[2*i], t=(u-k[2*i])/h, t2=t*t, t3=t2*t;
  return (2*t3-3*t2+1)*k[2*i+1]+(t3-2*t2+t)*h*m(i)+(-2*t3+3*t2)*k[2*i+3]+(t3-t2)*h*m(i+1);
}
// lo mismo, en bucle (x de 0 a 1)
function loop(x,k){ x-=Math.floor(x); var n=k.length, e=[], j; for(j=0;j<n;j+=2) e.push(k[j]-1,k[j+1]); for(j=0;j<n;j+=2) e.push(k[j],k[j+1]); for(j=0;j<n;j+=2) e.push(k[j]+1,k[j+1]); return K(x,e); }

/* ---------- lienzo ---------- */
var cv=document.createElement('canvas'), g=cv.getContext('2d'), S=1;
cv.setAttribute('aria-hidden','true'); cv.className='tzcv';
cv.style.cssText='position:absolute;pointer-events:none;z-index:3;visibility:hidden;max-width:none';
host.appendChild(cv);
function size(){
  var w=img.offsetWidth||132, k=w/VW, dpr=min(3,max(2,window.devicePixelRatio||1));
  cv.style.left=(img.offsetLeft-MX*k)+'px'; cv.style.top=(img.offsetTop-MT*k)+'px';
  cv.style.width=((VW+2*MX)*k)+'px'; cv.style.height=((VH+MT+MB)*k)+'px';
  var W=Math.round((VW+2*MX)*k*dpr), H=Math.round((VH+MT+MB)*k*dpr);
  if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; } S=W/(VW+2*MX);
}
// trazo suave por puntos; [x,y,1] marca una esquina
function sp(P,closed,keep){
  var n=P.length,i; if(!keep) g.beginPath();
  function tg(i){ if(P[i][2]) return [0,0]; var a,b; if(closed){ a=P[(i+n-1)%n]; b=P[(i+1)%n]; } else { a=P[max(0,i-1)]; b=P[min(n-1,i+1)]; } return [(b[0]-a[0])/6,(b[1]-a[1])/6]; }
  if(keep===2) g.lineTo(P[0][0],P[0][1]); else g.moveTo(P[0][0],P[0][1]);
  for(i=0;i<(closed?n:n-1);i++){ var p=P[i],q=P[(i+1)%n],a=tg(i),b=tg((i+1)%n); g.bezierCurveTo(p[0]+a[0],p[1]+a[1],q[0]-b[0],q[1]-b[1],q[0],q[1]); }
  if(closed) g.closePath();
}
function ink(w){ g.strokeStyle=INK; g.lineWidth=w||LW; g.lineCap='round'; g.lineJoin='round'; g.stroke(); }
function fil(c){ g.fillStyle=c; g.fill(); }
function shape(P,c,w){ sp(P,1); fil(c); ink(w); }
function line(P,w){ sp(P,0); ink(w); }

/* ---------- el dibujo (calcado del logo) ---------- */
var RIM=[[68,216],[73,195],[92,169],[130,141],[182,111],[240,79],[310,51],[370,37],[418,33],[448,36],[467,45]],
 RIGHT=[[467,45],[481,71],[500,114],[521,161],[546,216],[568,262],[592,300]],
 LEFT=[[196,480],[160,413],[130,352],[100,293],[84,257],[74,234],[68,216]],
 MUG=RIM.concat(RIGHT.slice(1),[[560,350],[470,405],[330,445]],LEFT.slice(0,6)),
 MOUTHM=[[98,204],[101,216],[116,220],[140,219],[180,210],[226,194],[280,170],[332,143],[380,115],[414,89],[435,68],[434,57],[420,51],[395,50],[350,57],[290,74],[230,100],[170,132],[122,163],[102,187]],
 COFFEE=[[128,226],[138,200],[150,177],[168,157],[194,143],[228,139],[260,136],[285,125],[304,115],[330,114],[354,119],[378,119],[415,98],[470,58]],
 GLINT=[[166,192],[177,173],[196,161],[222,158]],
 HANDLE=[[84,261],[58,276],[40,308],[38,350],[51,393],[82,434],[126,454]],
 HANDLEI=[[104,306],[88,307],[79,322],[79,350],[90,384],[110,404],[131,410],[152,396]],
 BAND=[[188,445,1],[240,443],[300,437],[350,428],[411,416],[465,398],[500,376],[530,350],[560,317],[582,288],[592,272,1],[601,288],[604,312],[598,341],[575,369],[545,396],[500,425],[430,452],[360,470],[280,481],[212,488],[196,470]],
 FOLDS=[[[360,451],[386,443]],[[356,460],[378,454]],[[574,332],[592,307]],[[198,473],[238,471]],[[506,391],[526,372]]],
 KNOT=[[409,417],[417,397],[437,385],[458,380],[480,377],[495,387],[503,408],[500,432],[487,451],[470,460],[450,462],[434,456],[424,438]],
 KNOTL=[[[452,382],[465,398],[473,425],[469,457]],[[415,411],[433,409],[455,419],[471,428]],[[480,380],[485,396]],[[488,436],[485,451]]],
 FISTR=[[632,304],[650,297],[676,295],[702,298],[725,309],[741,331],[749,358],[748,384],[738,406],[722,420],[704,426],[688,434],[668,429],[647,427],[622,425],[607,412],[600,392],[602,366],[604,342],[614,320]],
 CUFFR=[[640,302],[638,284],[648,267],[668,260],[690,258],[712,263],[731,276],[735,292],[729,312]],
 FISTL=[[172,520],[186,500],[206,486],[230,479],[252,479],[273,488],[288,505],[293,521],[290,536],[294,551],[289,567],[280,582],[279,601],[266,624],[250,633],[237,628],[223,612],[210,616],[194,618],[173,611],[164,590],[163,560],[167,537]],
 CUFFL=[[178,520],[156,524],[143,542],[137,572],[138,600],[151,614],[178,612]],
 SHOE=[[47,-5],[85,-16],[128,-4],[150,30],[154,62],[134,100],[95,121],[30,127],[-15,129],[-60,110],[-77,75],[-70,35],[-53,13]],   // de perfil, punta a la derecha
 SOLEV=[[553,592],[556,556],[585,522],[640,509],[700,532],[731,580],[730,645],[690,706],[637,748],[585,756],[543,736],[519,690],[531,640]]; // enseñando la suela
var AF=[530,612], RF=-48*PI/180, AB=[335,605];
var SHOEF=SOLEV.map(function(p){ return rot([p[0]-AF[0],p[1]-AF[1]],-RF); });
var EYES={L:{c:[340,290],rx:53,ry:60,a:-29*PI/180,lid:.56,p:[14,8],brow:[[272,267],[297,250],[317,230],[332,208]],bag:[[335,365],[354,365],[373,351],[386,328]]},
          R:{c:[470,236],rx:51,ry:56,a:-5*PI/180,lid:.52,p:[13,7],brow:[[426,171],[444,177],[463,179],[481,177],[497,169]],bag:[[474,297],[492,302],[508,297],[522,286]]}};
var HIP=[452,462], BASE=[392,436], AX=[-.415,-.91], HT=330;

/* ---------- pose de reposo ---------- */
var REST={x:0,y:0,rot:0,bend:0,sx:1,sy:1,bul:0,bulh:0, lidL:0,lidR:0,happy:0,wide:0,lx:0,ly:0,ps:1,brow:0,browr:0,
 mw:0,mo:0,mc:0, hrx:0,hry:0,hrr:0,up:0,wink:0, hlx:0,hly:0,hlr:0, ffx:0,ffy:0,ffr:0,ffq:1, fbx:0,fby:0,fbr:0,
 lift:0, level:0, sweat:1, lines:1, tw:0, esp:0,espr:0,espl:1,steam:0, wind:0, run:0, shake:0};
function pose(){ var p={},k; for(k in REST) p[k]=REST[k]; return p; }

/* ---------- física: cinturón y café ---------- */
var TAILL=[[428,428],[404,461],[381,499],[363,540],[349,586]], TAILR=[[496,416],[532,421],[570,431],[607,443],[640,456]];
var sim=null;
function resetSim(){ function mk(R){ return R.map(function(p){ return {x:p[0],y:p[1],vx:0,vy:0}; }); }
  sim={L:mk(TAILL),R:mk(TAILR),s1:0,v1:0,s2:0,v2:0,px:null,pv:0,t:0}; }
function chain(N,R,root,ang,dt,wind,t,soft){
  N[0].x=root[0]; N[0].y=root[1]; var pa=ang;
  for(var i=1;i<N.length;i++){
    var a=N[i-1], n=N[i], r=rot([R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]],pa), k=(520-70*i)*soft, len=Math.hypot(r[0],r[1]);
    var fl=wind*sin(t*21-i*1.25)*1500*(i/4);
    n.vx+=((a.x+r[0]-n.x)*k-n.vx*15-wind*5200*(.5+i*.2)+fl*.2)*dt; n.vy+=((a.y+r[1]-n.y)*k-n.vy*15+fl-wind*900*i)*dt;
    n.x+=n.vx*dt; n.y+=n.vy*dt;
    var dx=n.x-a.x, dy=n.y-a.y, d=Math.hypot(dx,dy)||1; n.x=a.x+dx/d*len; n.y=a.y+dy/d*len;   // no se estira
    var q=Math.atan2(dy,dx)-Math.atan2(R[i][1]-R[i-1][1],R[i][0]-R[i-1][0]); while(q>PI) q-=2*PI; while(q<-PI) q+=2*PI;
    var lim=i===1?1.25:.62, dq=q-pa; while(dq>PI) dq-=2*PI; while(dq<-PI) dq+=2*PI;                     // la tela se curva, no se arruga
    if(abs(dq)>lim){ q=pa+(dq>0?lim:-lim); var z=rot([R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]],q); n.vx*=.8; n.vy*=.8; n.x=a.x+z[0]; n.y=a.y+z[1]; }
    pa=q;
  }
}
function step(p,t,dt){
  var W=warp(p), rl=W(TAILL[0]), rr=W(TAILR[0]);
  chain(sim.L,TAILL,rl,p.rot,dt,p.wind*.8,t,1); chain(sim.R,TAILR,rr,p.rot,dt,p.wind*.42,t+.4,1);
  // café: dos olas empujadas por la aceleración de la taza
  var c=W([270,130]); if(sim.px){ var vx=(c[0]-sim.px[0])/dt, vy=(c[1]-sim.px[1])/dt, ax=cl((vx-sim.pvx)/dt,-9000,9000), ay=cl((vy-sim.pvy)/dt,-9000,9000);
    sim.v1+=(-sim.s1*190-sim.v1*3.4-ax*.055)*dt; sim.v2+=(-sim.s2*420-sim.v2*4.5+ay*.05)*dt; sim.pvx=vx; sim.pvy=vy; } else { sim.pvx=sim.pvy=0; }
  sim.s1=cl(sim.s1+sim.v1*dt,-34,34); sim.s2=cl(sim.s2+sim.v2*dt,-22,22); sim.px=c;
}

/* ---------- cuerpo de goma: se dobla en arco, se aplasta y se estira ---------- */
function warp(p){
  var b=p.bend, px=[-AX[1],AX[0]], cr=cos(p.rot), sr=sin(p.rot);
  return function(q){
    var dx=q[0]-BASE[0], dy=q[1]-BASE[1], h=(dx*AX[0]+dy*AX[1])/HT, s=dx*px[0]+dy*px[1];
    var hh=h*p.sy, w=p.sx*(1+p.bul*Math.exp(-Math.pow((h-p.bulh)/.2,2))), al,la,a=b*hh;
    if(abs(b)>.001){ al=HT*sin(a)/b; la=HT*(1-cos(a))/b; } else { al=HT*hh; la=0; }
    s*=w; var ca=cos(a), sa=sin(a);
    var u=al-s*sa, v=la+s*ca;                                  // u: hacia arriba de la taza, v: hacia la derecha
    var X=BASE[0]+AX[0]*u+px[0]*v-HIP[0], Y=BASE[1]+AX[1]*u+px[1]*v-HIP[1];
    var r=[HIP[0]+X*cr-Y*sr+p.x, HIP[1]+X*sr+Y*cr+p.y+p.lift]; if(q[2]) r[2]=1; return r;
  };
}

/* ---------- extremidades ---------- */
function bez(a,b,c,d,t){ var u=1-t; return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]; }
// a: origen, d: final, r1/r2: controles del dibujo original; w=0 usa el dibujo, w=1 manguera libre que dobla hacia 'side'
function limb(a,d,r1,r2,w,L,side,wd,hi){
  var dx=d[0]-a[0], dy=d[1]-a[1], l=Math.hypot(dx,dy)||1, nx=-dy/l*side, ny=dx/l*side, b=Math.sqrt(max(0,L*L-l*l))*.62+14;
  var c1=[mix(r1[0],a[0]+dx*.25+nx*b,w),mix(r1[1],a[1]+dy*.25+ny*b,w)], c2=[mix(r2[0],a[0]+dx*.8+nx*b,w),mix(r2[1],a[1]+dy*.8+ny*b,w)];
  g.beginPath(); g.moveTo(a[0],a[1]); g.bezierCurveTo(c1[0],c1[1],c2[0],c2[1],d[0],d[1]); ink(wd);
  if(hi){ var P=[],i; for(i=0;i<=5;i++){ var t=mix(hi[0],hi[1],i/5), p=bez(a,c1,c2,d,t), q=bez(a,c1,c2,d,t+.02), tx=q[0]-p[0], ty=q[1]-p[1], m=Math.hypot(tx,ty)||1; P.push([p[0]-ty/m*hi[2],p[1]+tx/m*hi[2]]); }
    sp(P,0); g.strokeStyle=BG; g.lineWidth=4.6; g.stroke(); }
}
function place(P,c,x,y,a,k){ k=k||1; return P.map(function(q){ var r=rot([(q[0]-c[0])*k,(q[1]-c[1])*k],a); return [r[0]+c[0]+x,r[1]+c[1]+y]; }); }
function drop(x,y,h,a,k){ if(k<.03) return; g.save(); g.translate(x,y); g.rotate(a); g.scale(k,k); sp([[0,-h*.55,1],[h*.2,-h*.05],[h*.2,h*.25],[0,h*.42],[-h*.2,h*.25],[-h*.2,-h*.05]],1); fil(BG); ink(5.4/k); g.restore(); }
function star(x,y,r,a){ if(r<.5) return; g.save(); g.translate(x,y); g.rotate(a||0); g.beginPath(); for(var i=0;i<4;i++){ var q=i*PI/2, z=q+PI/4; g[i?'lineTo':'moveTo'](cos(q)*r,sin(q)*r); var n=q+PI/2; g.bezierCurveTo(cos(q)*r*.35,sin(q)*r*.35,cos(z)*r*.18,sin(z)*r*.18,cos(z)*r*.2,sin(z)*r*.2); g.bezierCurveTo(cos(z)*r*.18,sin(z)*r*.18,cos(n)*r*.35,sin(n)*r*.35,cos(n)*r,sin(n)*r); } fil(INK); g.restore(); }

function shoe(front,p){
  var A=front?AF:AB, x=A[0]+(front?p.ffx:p.fbx), y=A[1]+(front?p.ffy:p.fby), a=front?RF+p.ffr:PI/2+p.fbr, q=front?cl(p.ffq):0;
  var P=SHOE.map(function(s,i){ var m=[mix(s[0],SHOEF[i][0],q),mix(s[1],SHOEF[i][1],q)], r=rot(m,a); return [r[0]+x,r[1]+y]; });
  function L(u,v){ var r=rot([u,v],a); return [r[0]+x,r[1]+y]; }
  return {x:x,y:y,a:a,q:q,ankle:L(front?mix(0,8,q):0,front?mix(-14,-10,q):-14),
   sock:function(){ var c=L(front?mix(0,-10,q):0,front?mix(0,10,q):1); g.beginPath(); g.ellipse(c[0],c[1],front?mix(48,40,q):49,front?mix(33,38,q):33,a,0,7); fil(BG); ink(); },
   body:function(){
     shape(P,BG);
     if(q>.04){ // suela con su trama de puntos
       var c=rot([650-AF[0],658-AF[1]],-RF), M=L(c[0],mix(118,c[1],q)); g.save(); g.translate(M[0],M[1]); g.rotate(a-2*PI/180);
       g.beginPath(); g.ellipse(0,0,107,62*q,0,0,7); fil(BG); ink(9); g.save(); g.clip(); g.scale(1,q); g.beginPath();
       for(var i=-7;i<=7;i++) for(var j=-4;j<=4;j++){ var X=i*15.5+(j&1?7.7:0), Y=j*13.5; if(X*X/9800+Y*Y/2900<1){ g.moveTo(X+4,Y); g.arc(X,Y,4,0,7); } } fil(INK); g.restore(); g.restore();
       var f0=L(SHOEF[0][0],SHOEF[0][1]), f1=rot([557-AF[0],612-AF[1]],-RF), f2=rot([566-AF[0],627-AF[1]],-RF); f1=L(f1[0],f1[1]); f2=L(f2[0],f2[1]); if(q>.6) line([f0,f1,f2]);
     }
     if(q<.6){ g.globalAlpha=(1-q/.6)*cl(front?1:abs(p.fbr)*2-.9); line([L(-68,92),L(-20,107),L(60,103),L(122,82),L(150,60)],5.5); g.globalAlpha=1; }
   }};
}
function tail(N,w0,w1,stripe){
  var A=[],B=[],n=N.length,i; for(i=0;i<n;i++){ var a=N[max(0,i-1)], b=N[min(n-1,i+1)], tx=b.x-a.x, ty=b.y-a.y, l=Math.hypot(tx,ty)||1, w=mix(w0,w1,i/(n-1))/2; A.push([N[i].x-ty/l*w,N[i].y+tx/l*w]); B.push([N[i].x+ty/l*w,N[i].y-tx/l*w]); }
  sp(A,0); sp(B.slice().reverse(),0,2); g.closePath(); fil(WHITE); ink();
  if(stripe){ var k=.5; g.beginPath(); g.moveTo(mix(A[n-2][0],A[n-1][0],k),mix(A[n-2][1],A[n-1][1],k)); g.lineTo(mix(B[n-2][0],B[n-1][0],k),mix(B[n-2][1],B[n-1][1],k)); ink(6.5); }
  else line([[mix(A[1][0],B[1][0],.55),mix(A[1][1],B[1][1],.55)],[mix(A[2][0],B[2][0],.6),mix(A[2][1],B[2][1],.6)]],5);
}
function eye(e,lidv,p,W){
  var wd=p.wide, k=1+.16*wd, a=e.a, H=p.happy||(e===EYES.R?p.wink:0);
  function E(x,y){ var r=rot([x,y],a); return W([e.c[0]+r[0],e.c[1]+r[1]]); }
  var P=[],i; for(i=0;i<14;i++){ var t=i/14*2*PI, r=rot([cos(t)*e.rx*k,sin(t)*e.ry*k],-a); P.push(E(r[0],r[1])); }
  var d=-64+106*lidv, open=lidv<.06;
  if(H>.5){ var c=8, z=1+.1*sin(H*PI); line([E(-42*z,c+12),E(-24*z,c-10),E(0,c-19),E(24*z,c-10),E(42*z,c+12)],10); }
  else {
    sp(P,1); fil(BG);
    // pupila, recortada por el ojo y por el párpado
    var b=e.ry*k, hc=e.rx*k*Math.sqrt(max(0,1-Math.pow(cl(d/b,-1,1),2)))*1.03, cv0=ss(.62,.95,lidv)*16;
    g.save(); sp(P,1); g.clip();
    if(!open){ g.beginPath(); var q=[E(-90,d),E(0,d+cv0*1.6),E(90,d),E(90,140),E(-90,140)]; g.moveTo(q[0][0],q[0][1]); g.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]); g.lineTo(q[3][0],q[3][1]); g.lineTo(q[4][0],q[4][1]); g.closePath(); g.clip(); }
    var rp=rot(e.p,-a), pc=E(mix(rp[0],0,wd)+rot([p.lx,p.ly],-a)[0],mix(rp[1],2,wd)+rot([p.lx,p.ly],-a)[1]), ps=p.ps*mix(1,1.02,wd);
    g.save(); g.translate(pc[0],pc[1]); g.rotate(p.rot-.12); g.scale(ps,ps); g.beginPath(); g.ellipse(0,0,mix(20,25,wd),mix(30,28,wd),0,0,7); fil(INK);
    g.fillStyle=BG; if(wd<.98){ var s=1-wd; g.beginPath(); g.moveTo(-34*s,2); g.lineTo(-5*s,-1); g.lineTo(-15*s,24*s); g.fill(); } if(wd>.02){ g.beginPath(); g.arc(-8,-10,8.5*wd,0,7); g.fill(); g.beginPath(); g.arc(9,11,3.5*wd,0,7); g.fill(); }
    g.restore(); g.restore();
    sp(P,1); ink(LW+.6);
    if(!open){ var l0=E(-hc,d), l1=E(0,d+cv0*1.6), l2=E(hc,d); g.beginPath(); g.moveTo(l0[0],l0[1]); g.quadraticCurveTo(l1[0],l1[1],l2[0],l2[1]); ink(mix(LW,10.5,ss(.3,.5,lidv))); }
  }
  var br=e.brow, m=br[br.length>>1], up=-24*p.brow-8*wd; line(br.map(function(q){ var r=rot([q[0]-m[0],q[1]-m[1]],p.browr*(e===EYES.L?1:-1)); return W([m[0]+r[0]+up*.4,m[1]+r[1]+up]); }),LW+.6);
  var ba=(1-wd)*(1-H); if(ba>.02){ g.globalAlpha=ba; line(e.bag.map(W),5.4); g.globalAlpha=1; }
}
function mouth(p,W){
  var k0=cl(p.mo/34), c=[440-7*k0,357-15*k0], a=-26.6*PI/180, hw=45+p.mw, up=-7+p.mc*1.15-p.mo*.28, lo=-7+p.mc*1.15+p.mo;
  function M(x,y){ var r=rot([x,y],a); return W([c[0]+r[0],c[1]+r[1]]); }
  var y0=-p.mc*.35, T=[M(-hw,y0),M(-hw*.5,y0*.3+up*.75),M(0,up),M(hw*.5,y0*.3+up*.75),M(hw,y0)], B=[M(hw,y0),M(hw*.52,y0*.3+lo*.78),M(0,lo),M(-hw*.52,y0*.3+lo*.78),M(-hw,y0)];
  if(p.mo>1.5){ sp(T,0); sp(B,0,2); g.closePath(); fil(INK); ink();
    if(p.mo>20){ g.save(); sp(T,0); sp(B,0,2); g.closePath(); g.clip(); var tg=M(4,lo+4); g.beginPath(); g.ellipse(tg[0],tg[1],hw*.5,p.mo*.36,a,0,7); fil(BG); g.restore(); } }
  else line(T,LW);
  var k=1-cl(abs(p.mc)/14)-cl(p.mo/12); if(k>.02){ g.globalAlpha=k; line([[387,371],[398,377],[399,391]].map(W),6); line([[441,372],[451,364],[464,360]].map(W),5); g.globalAlpha=1; }
  else line([M(-hw-5,y0-6),M(-hw-2,y0+7)],6);
}
function espresso(x,y,a,p,t,k){
  g.save(); g.translate(x,y); g.rotate(a); g.scale(k,k);
  g.beginPath(); g.arc(37,0,17,-1.5,1.6); ink(13); g.strokeStyle=WHITE; g.lineWidth=3; g.stroke();
  sp([[-38,-34,1],[38,-34,1],[31,24],[17,37],[-17,37],[-31,24]],1); fil(WHITE); ink();
  g.beginPath(); g.ellipse(0,-34,38,10,0,0,7); fil(WHITE); ink(6.4); if(p.espl>.05){ g.beginPath(); g.ellipse(0,-33,28*mix(.5,1,p.espl),5.5*mix(.5,1,p.espl),0,0,7); fil(INK); }
  g.restore();
  if(p.steam>.02) for(var i=0;i<3;i++){ var f=(t*.75+i/3)%1, q=[],j; for(j=0;j<5;j++) q.push([x-20+20*i+7*sin(t*4+i*2+j*1.3)*(.4+f),y-52*k-f*46-j*9]); g.globalAlpha=p.steam*sin(PI*f)*.9; line(q,5); g.globalAlpha=1; }
}
// nube de dibujos animados: lóbulos que crecen, se abren y se deshacen
function cloud(x,y,r,k,seed){
  if(k<=0||k>=1) return; var n=7,i,P=[],gr=1-Math.pow(1-cl(k/.28),3), out=ss(.3,1,k);
  for(i=0;i<n;i++){ var a=i/n*2*PI+rnd(seed)*6, d=r*(.62*gr+.55*out*(.7+.6*rnd(seed+i))), R=r*(.42+.2*rnd(seed+i*3))*gr*Math.pow(1-out,.8); P.push([x+cos(a)*d,y+sin(a)*d*.82-r*.35*out,R]); }
  var core=r*.72*gr*(1-ss(.3,.55,k));
  P.forEach(function(q){ if(q[2]>7){ g.beginPath(); g.arc(q[0],q[1],q[2],0,7); ink(LW*2); } });
  P.forEach(function(q){ if(q[2]>7){ g.beginPath(); g.arc(q[0],q[1],q[2],0,7); fil(WHITE); } }); if(core>1){ g.beginPath(); g.arc(x,y,core,0,7); fil(WHITE); }
}

/* ---------- dibujar un fotograma ---------- */
function draw(p,t){
  g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,cv.width,cv.height); g.setTransform(S,0,0,S,MX*S,MT*S);
  var W=warp(p), i, u=p.u||0;
  var SF=shoe(1,p), SB=shoe(0,p);
  // sombras: siguen a cada pie y encogen al despegarse del suelo
  [[195,-140,98,p.fbx,p.fby,p.fbr],[690,160,110,p.ffx,p.ffy,p.ffr]].forEach(function(s){ var hgt=cl(-min(0,s[4])/190), flat=cl(abs(s[5])/.8), k=1-.62*hgt, cx=mix(s[0],(s[1]<0?AB[0]+45:AF[0]+45),flat)+s[3];
    g.beginPath(); g.ellipse(cx,756,mix(s[2],125,flat)*k,10.5*k,0,0,7); fil(INK); });
  if(p.run>.02) streaks(p,t);
  // piernas y pies
  var hb=W([499,436]), hf=W([414,466]), dl=function(x,y,r){ return cl((Math.hypot(x,y)+abs(r)*90)/130); };
  SB.body(); SB.sock(); limb(hb,SB.ankle,add(hb,[13,120]),add(SB.ankle,[132,-20]),dl(p.fbx,p.fby,p.fbr),235,-1,43,[.1,.3,-11]);
  var wf=dl(p.ffx,p.ffy,p.ffr);
  if(SF.q>.5){ SF.sock(); limb(hf,SF.ankle,add(hf,[38,36]),add(SF.ankle,[-40,-46]),wf,235,-1,43,[.1,.62,5]); SF.body(); }
  else { SF.body(); SF.sock(); limb(hf,SF.ankle,add(hf,[38,36]),add(SF.ankle,[-40,-46]),wf,235,-1,43,[.1,.62,5]); }
  // brazo derecho (detrás de la taza)
  var fr=[676,362], cR=function(q){ return place([q],[676,362],p.hrx,p.hry,p.hrr)[0]; }, sr=W([540,204]), wr=cR([690,270]);
  limb(sr,wr,add(sr,[92,-22]),cR([690,168]),cl((Math.hypot(p.hrx,p.hry)+abs(p.hrr)*80)/120),265,mix(-1,.42,p.up),42,[.08,.36,-9]);
  // taza
  var H=HANDLE.map(W); sp(H,0); fil(BG); ink(); line(HANDLEI.map(W));
  sp(MUG.map(W),1); fil(BG); line(RIM.map(W)); line(LEFT.map(W)); line(RIGHT.map(W));
  // café con olas
  var IN=MOUTHM.map(W); g.save(); sp(IN,1); g.clip();
  var C=COFFEE.map(function(q,i){ var s=(i/(COFFEE.length-1)-.5)*2, o=p.level+sim.s1*s+sim.s2*cos(s*PI*1.5); return W([q[0]+AX[0]*o,q[1]+AX[1]*o]); }), z0=W([470,150]), z1=W([110,300]);
  sp(C,0); g.lineTo(z0[0],z0[1]); g.lineTo(z1[0],z1[1]); g.closePath(); fil(INK);
  sp(GLINT.map(function(q,i){ var o=p.level*.8+sim.s1*(-.6+.06*i)+sim.s2*.2; return W([q[0]+AX[0]*o,q[1]+AX[1]*o]); }),0); g.strokeStyle=BG; g.lineWidth=6; g.lineCap='round'; g.stroke(); g.restore(); sp(IN,1); ink();
  // gotas de sudor
  if(p.sweat>.02){ var d1=W([221,277]), d2=W([250,316]), d3=W([482,132]), kk=p.sweat, fl=4*sin(t*3); drop(d1[0],d1[1],48,p.rot,kk); drop(d2[0],d2[1],34,p.rot,kk); drop(d3[0],d3[1],33,p.rot-.35,kk); var d4=W([557,100]),d5=W([574,136]); drop(d4[0]+fl*p.tw,d4[1]-fl*p.tw,40,-2.2,kk); drop(d5[0]+fl*p.tw,d5[1],38,-1.35,kk); }
  // cara
  eye(EYES.L,EYES.L.lid+p.lidL,p,W); eye(EYES.R,EYES.R.lid+p.lidR,p,W);
  line([[418,312],[425,300],[436,297],[447,303],[448,314],[443,326]].map(W),6.4); mouth(p,W);
  // brazo izquierdo, cinturón
  var cL=function(q){ return place([q],[225,555],p.hlx,p.hly,p.hlr)[0]; }, sl=W([192,417]), wl=cL([146,582]);
  limb(sl,wl,add(sl,[-68,60]),cL([22,582]),cl((Math.hypot(p.hlx,p.hly)+abs(p.hlr)*80)/120),245,1,43,[.13,.36,-8]);
  sp(BAND.map(W),1); fil(WHITE); ink(); FOLDS.forEach(function(f){ line(f.map(W),4.6); });
  tail(sim.R,38,50,1); tail(sim.L,38,40,0);
  shape(KNOT.map(W),WHITE); KNOTL.forEach(function(f){ line(f.map(W),5.4); });
  // manos
  var pl=function(P){ return place(P,[225,555],p.hlx,p.hly,p.hlr); }, pr=function(P){ return place(P,fr,p.hrx,p.hry,p.hrr); };
  shape(pl(CUFFL),BG); shape(pl(FISTL),BG); line(pl([[242,508],[264,514],[290,536]])); line(pl([[235,545],[258,553],[279,575]])); line(pl([[226,587],[240,591],[248,602]]),6.4); line(pl([[222,613],[230,602],[241,598]]),6.4);
  if(p.esp>.02){ var e=cR([586,372]); espresso(e[0],e[1],p.hrr+p.espr,p,t,1.16*p.esp); }
  shape(pr(CUFFR),BG);
  shape(pr(FISTR),BG); line(pr([[602,374],[620,378],[634,373],[636,350]]),6.4); line(pr([[675,379],[673,394]]),6.4); line(pr([[714,384],[713,400]]),6.4);
  // líneas y destellos del dibujo
  if(p.lines>.02){ g.globalAlpha=p.lines; line([[375,703],[372,718],[366,734]],4); line([[389,712],[378,740],[361,765]],4); line([[591,504],[612,494],[636,490]],4); g.globalAlpha=1; }
  var tw=p.tw; star(74,663,38*(1+.3*sin(t*3.1)*tw),.4*sin(t*1.4)*tw); star(772,213,21*(1-p.up)*(1+.45*sin(t*2.6+2)*tw),-.5*sin(t*1.7)*tw);
  fx(p,t);
}
function add(a,b){ return [a[0]+b[0],a[1]+b[1]]; }
function streaks(p,t){ for(var i=0;i<6;i++){ var k=(t*(2.1+rnd(i)*.8)+rnd(i+9))%1, y=150+i*105+30*rnd(i+4), x=mix(900,-150,k), l=150*sin(PI*k)*p.run; g.globalAlpha=p.run*sin(PI*k); line([[x,y],[x+l,y]],6); } g.globalAlpha=1; }

/* ---------- coreografía ---------- */
var T_END=11.6, R0=5.95, R1=8.35, HZ=2.25;
function show(u){
  var p=pose(), D=PI/180; p.u=u;
  // respiración suave, solo mientras no corre
  p.tw=bump(u,.2,.7,11,11.5);
  // 1) suspiro: coge aire, se desinfla y se le cierran los ojos
  // 2) nube: aparece un espresso en la mano   3) bebe   4) le sube   5) corre   6) frena y levanta el puño   7) vuelve al bajón
  p.sy=K(u,[.1,1,.65,1.045,1.3,.94,1.75,.96,1.95,1.05,2.25,1,2.5,.95,2.95,1.03,4.2,1.02,4.55,.99,4.8,1,5.1,.8,5.3,1.17,5.52,1.04,5.72,.8,5.95,1.03,8.35,1.03,8.62,.93,8.85,1,9.02,.84,9.24,1.13,9.46,.97,9.65,1.02,9.85,1,10.35,1.02,10.85,.93,11.2,1.008,11.45,1]);
  p.sx=1+(1-p.sy)*.62;
  p.bend=K(u,[.1,0,.65,-.07,1.3,.17,1.75,.13,1.98,-.1,2.3,.02,2.55,.08,3,-.2,4.15,-.26,4.5,.03,4.85,0,5.1,.12,5.3,-.12,5.72,.1,6,.16,8.3,.16,8.6,-.3,8.85,-.05,9.02,.14,9.25,-.16,9.6,-.06,9.9,-.07,10.35,-.05,10.85,.15,11.2,-.015,11.45,0]);
  p.rot=D*K(u,[.1,0,.65,-2,1.3,4,1.75,3,2,-3,2.35,1,2.55,4,3,-7,4.15,-10,4.5,0,5.1,4,5.3,-3,5.72,3,6,11,8.25,11,8.58,-15,8.85,-3,9.02,4,9.25,-7,9.6,-4,9.95,-4,10.85,3,11.2,-.4,11.45,0]);
  p.y=K(u,[.1,0,.65,-7,1.3,9,1.75,8,1.98,-9,2.3,0,2.55,9,3,-4,4.2,-3,4.55,0,4.8,0,5.1,30,5.24,0,5.95,0,6.05,-8,8.35,-6,8.6,12,8.85,0,9.02,26,9.2,-4,9.45,2,9.7,0,10.35,-3,10.85,9,11.2,-1,11.45,0]);
  p.lift=-92*(u>5.16&&u<5.66?sin(PI*(u-5.16)/.5):0)-46*(u>9.08&&u<9.42?sin(PI*(u-9.08)/.34):0);
  // ojos y cejas
  p.lidL=K(u,[.1,0,.5,-.05,.95,.36,1.45,.36,1.68,.36,1.82,-.46,2.2,-.42,2.5,-.3,2.85,-.02,3,.3,4.3,.3,4.62,.3,4.78,-.1,4.9,-.56,8.45,-.56,8.75,-.45,9.7,-.42,9.95,-.3,10.3,-.1,10.55,.34,10.68,.34,10.85,-.12,11.05,.3,11.15,.3,11.35,0]);
  p.lidR=K(u,[.1,0,.5,-.05,1.0,.38,1.45,.38,1.7,.38,1.86,-.42,2.2,-.38,2.5,-.26,2.85,.02,3,.34,4.3,.34,4.62,.34,4.8,-.06,4.92,-.52,8.45,-.52,8.75,-.42,9.7,-.38,9.95,-.26,10.3,-.06,10.55,.38,10.68,.38,10.85,-.08,11.05,.34,11.15,.34,11.35,0]);
  p.happy=(u>2.98&&u<4.72)?1:0;
  p.wide=K(u,[1.72,0,1.86,.55,2.3,.35,2.7,0,4.76,0,4.94,1,8.6,1,9.1,.55,9.8,.35,10.2,0]);
  p.lx=K(u,[1.7,0,1.9,13,2.6,12,2.9,0,4.8,0,5.9,4,8.3,6,8.6,0,9.2,-6,9.8,-6,10.2,0]); p.ly=K(u,[.3,0,1.2,6,1.7,4,1.9,12,2.6,13,2.9,0,9.2,0,9.4,3,9.9,2,10.2,0]);
  p.ps=K(u,[1.72,1,1.85,.8,2.05,1.12,2.7,1,4.78,1,4.95,.55,5.3,.62,5.6,.9,8.4,.9,8.9,1.06,10,1]);
  p.brow=K(u,[.1,0,.6,.35,1.3,-.2,1.72,-.1,1.9,1.1,2.4,.6,3,.35,4.4,.7,4.8,.2,4.98,1.5,5.7,.9,8.4,.9,9.2,.9,9.9,.6,10.8,-.2,11.4,0]);
  p.browr=K(u,[4.8,0,5.7,0,6,.5,8.2,.5,8.5,-.1,9,0]);
  // boca
  p.mc=K(u,[.6,0,1.3,-5,1.8,0,2.15,14,2.6,10,2.9,0,4.3,4,4.5,20,4.75,18,4.95,2,5.2,10,5.7,20,8.3,20,8.55,-8,8.9,8,9.25,23,9.95,22,10.4,8,10.9,-5,11.35,0]);
  p.mo=K(u,[.5,0,.8,8,1.15,10,1.4,0,1.72,0,1.86,24,2.15,3,2.5,3,2.75,16,2.98,4,4.3,2,4.48,14,4.75,3,4.88,6,5.0,30,5.55,42,5.95,32,8.3,32,8.55,16,8.95,6,9.25,36,9.8,33,10.25,8,10.55,14,10.9,0]);
  p.mw=K(u,[.5,0,.85,-26,1.3,-18,1.7,0,1.86,-24,2.15,-4,2.7,-18,3,-26,4.25,-24,4.5,-4,4.8,-10,5,-16,5.6,-2,8.3,0,8.55,-8,9.25,0,9.9,-2,10.5,-14,11.1,0]);
  // tragos: un bulto que baja por el cuerpo; la cabeza se va llenando de café
  [3.2,3.58,3.96].forEach(function(c){ var k=(u-c)/.42; if(k>0&&k<1){ p.bul+=.13*sin(PI*k); p.bulh=mix(.62,-.05,k); p.sy+=.03*sin(PI*k); p.hry-=0; } });
  p.level=K(u,[3.2,0,4.2,26,5,28,8.4,20,9.6,18,10.6,4,11.3,0]);
  // mano derecha
  p.hrx=K(u,[.1,0,.65,-3,1.3,6,1.62,5,1.78,14,2.0,-6,2.3,0,2.55,12,3.0,-124,4.12,-128,4.36,-60,4.5,30,4.66,20,5.1,-26,5.3,74,5.55,60,5.75,0,8.35,0,8.6,54,8.85,-10,9.02,-34,9.24,58,9.5,40,9.95,42,10.5,16,10.95,5,11.3,-1,11.5,0]);
  p.hry=K(u,[.1,0,.65,-8,1.3,16,1.62,14,1.76,28,1.98,-12,2.3,0,2.55,22,3.0,8,4.12,-6,4.34,30,4.5,-130,4.66,-60,4.85,0,5.1,54,5.3,-150,5.5,-132,5.75,10,8.35,-20,8.6,-70,8.85,20,9.02,60,9.24,-246,9.48,-214,9.95,-218,10.45,-60,10.95,14,11.25,-2,11.5,0]);
  p.hrr=D*K(u,[.1,0,1.3,3,1.78,-6,2.0,4,2.3,0,2.55,6,3.0,-10,4.12,-24,4.36,10,4.5,-20,4.8,0,5.1,10,5.3,-34,5.55,-24,5.8,0,8.35,0,8.6,-20,9.02,16,9.24,-196,9.48,-170,9.95,-176,10.5,-8,10.8,4,11.3,0]);
  p.up=ss(9.06,9.2,u)*(1-ss(10,10.4,u)); p.wink=(u>9.36&&u<9.8)?1:0;
  // mano izquierda
  p.hlx=K(u,[.1,0,1.3,5,1.75,4,2,-8,2.4,0,3,-14,4.2,-16,4.6,0,5.1,10,5.3,-104,5.55,-80,5.8,0,8.35,0,8.6,-70,8.85,-10,9.02,20,9.25,-34,9.6,-22,9.95,-22,10.8,4,11.3,0]);
  p.hly=K(u,[.1,0,.65,-7,1.3,15,1.75,13,2,-14,2.4,0,2.55,8,3,-10,4.2,-12,4.6,0,5.1,38,5.3,-150,5.52,-124,5.78,0,8.35,0,8.6,-80,8.85,0,9.02,30,9.25,-46,9.6,-30,9.95,-30,10.8,12,11.25,-2,11.5,0]);
  p.hlr=D*K(u,[4.8,0,5.1,-6,5.3,36,5.6,26,5.8,0,8.35,0,8.6,26,8.9,0,9.25,14,9.95,12,10.6,0]);
  // espresso: aparece con la nube, se inclina al beber y sale volando
  p.esp=u<1.72?0:u<4.5?K(u,[1.72,.5,1.86,1.16,2,1]):0; p.espr=D*K(u,[2.6,0,3,-26,3.3,-40,4.1,-70,4.35,-10,4.5,30]); p.espl=1-ss(3.1,4.1,u); p.steam=bump(u,1.9,2.15,2.7,3);
  // piernas: salto, frenazo y remate
  var air=bump(u,5.14,5.28,5.44,5.7), hop=bump(u,9.06,9.18,9.26,9.44);
  p.ffx=70*air+16*hop; p.ffy=-112*air-52*hop; p.ffr=D*(-12*air); p.fbx=-46*air-6*hop; p.fby=-98*air-46*hop; p.fbr=D*(18*air);
  p.sweat=u<5?1-.0*u:K(u,[5.0,1,5.25,0,10.5,0,10.95,1.15,11.2,1]); p.lines=K(u,[.2,1,.6,0,11.1,0,11.5,1]);
  // carrera en bucle
  var w=ss(R0-.22,R0+.12,u)*(1-ss(R1-.02,R1+.26,u)); p.run=ss(R0,R0+.3,u)*(1-ss(R1-.15,R1+.1,u)); p.wind=p.run;
  if(w>0){
    var c=(u-R0)*HZ, f1=foot(c+.18), f2=foot(c+.68), b=cos(4*PI*(c-.05)), sw=2*PI*c;
    p.y+=w*(-26+15*b); p.sy+=w*-.028*b; p.rot+=w*.028*sin(sw); p.bend+=w*.035*sin(4*PI*c-.9);
    p.ffx=mix(p.ffx,f1.x-(AF[0]-440),w); p.ffy=mix(p.ffy,f1.y+(628-AF[1]),w); p.ffr=mix(p.ffr,f1.r-RF,w); p.ffq=mix(1,f1.q,w);
    p.fbx=mix(p.fbx,f2.x-(AB[0]-440),w); p.fby=mix(p.fby,f2.y+(628-AB[1]),w); p.fbr=mix(p.fbr,f2.r-PI/2,w);
    var s=sin(sw+.5), s2=cos(sw+.5);
    p.hrx=mix(p.hrx,-22+92*s,w); p.hry=mix(p.hry,10-58*s-22*s2,w); p.hrr=mix(p.hrr,-.3*s-.1,w);
    p.hlx=mix(p.hlx,20-74*s,w); p.hly=mix(p.hly,-34+40*s-22*s2,w); p.hlr=mix(p.hlr,.34*s,w);
  }
  // frenazo: patina con los talones clavados
  var sk=bump(u,R1+.02,R1+.24,8.72,8.98); if(sk>0){ p.ffx+=sk*46; p.ffr+=-.06*sk; p.fbx+=sk*70; p.fbr+=-1.35*sk; p.fby+=sk*30; }
  // temblor de la cafeína
  var sh=bump(u,4.84,4.95,5.02,5.14); p.x+=7*sin(u*88)*sh; p.bend+=.05*sin(u*74)*sh; p.hlx+=9*sin(u*92)*sh; p.hrx+=9*sin(u*97+1)*sh;
  // al frenar y al celebrar guiña un ojo
  p.lidR+=.8*bump(u,9.26,9.36,9.8,9.92);
  return p;
}
function foot(c){ // 0-.36 apoya y empuja hacia atrás, .36-1 recoge el talón y lanza la rodilla
  var D=PI/180; return { x:loop(c,[0,120,.18,0,.36,-140,.56,-150,.76,10,.92,128]), y:loop(c,[0,-4,.08,0,.28,0,.38,-26,.56,-128,.76,-104,.92,-34]),
    r:D*loop(c,[0,-16,.09,0,.26,4,.38,48,.56,82,.76,22,.92,-24]), q:loop(c,[0,.35,.1,0,.75,0,.92,.5]) };
}

/* ---------- nubes, salpicaduras y destellos ---------- */
function fx(p,t){
  var u=p.u, i, k; if(u===undefined) return;
  cloud(640,372,132,(u-1.52)/.62,3); for(i=0;i<5;i++){ k=(u-1.6)/.6-i*.03; if(k>0&&k<1){ var a=i/5*2*PI+.5; star(640+cos(a)*(110+130*k),372+sin(a)*(110+120*k),24*sin(PI*k),k*3); } }
  // la tacita vacía sale volando y hace ¡puf!
  k=(u-4.5)/.62; if(k>0&&k<1){ var q={espl:0,steam:0}; espresso(mix(640,850,k),215-470*k+440*k*k,k*9,q,t,1.16*(1-.25*k)); } cloud(850,190,62,(u-5.1)/.5,8);
  // café que salpica en el salto
  for(i=0;i<7;i++){ k=(u-5.24)/.72; if(k>0&&k<1){ var vx=(rnd(i+20)-.5)*620, vy=-330-260*rnd(i+31); g.beginPath(); g.arc(250+vx*k*.72,20+vy*k*.72+620*k*k,(7+8*rnd(i+5))*(1-k*.7),0,7); fil(INK); } }
  // rayitos de energía alrededor
  k=(u-4.95)/.42; if(k>0&&k<1) for(i=0;i<9;i++){ var b=-PI*.9+i/8*PI*.78, r0=330+90*k, r1=r0+80*sin(PI*k); g.globalAlpha=1-k*k; line([[330+cos(b)*r0,300+sin(b)*r0],[330+cos(b)*r1,300+sin(b)*r1]],9); g.globalAlpha=1; }
  // polvo: al despegar, al aterrizar, en cada zancada y al frenar
  cloud(250,738,46,(u-5.66)/.5,11); cloud(650,738,50,(u-5.66)/.5,13);
  if(u>R0&&u<R1+.6) for(i=0;i<12;i++){ var s=R0+.12+i/(HZ*2); if(s<R1) cloud(300-150*cl((u-s)/.5),734,38,(u-s)/.52,30+i); }
  cloud(700,734,60,(u-8.4)/.6,51); cloud(640,738,46,(u-8.5)/.6,53); cloud(420,738,40,(u-8.46)/.55,55);
  // brillo del puño en alto
  k=(u-9.3)/.55; if(k>0&&k<1) star(815,58,58*sin(PI*k),k*1.6); for(i=0;i<3;i++){ k=(u-9.38-i*.07)/.6; if(k>0&&k<1) star([640,840,790][i],[0,150,-40][i],26*sin(PI*k),k*2); }
}

/* ---------- logo quieto <-> corto ---------- */
var on=false, T0=0, last=0, simT=0, raf=0, timer=0, visible=true;
function advance(u){ while(simT<u){ var h=1/120; step(show(simT),simT,h); simT+=h; } }
function frame(ms){
  if(!on) return; var u=(ms-T0)/1000; if(u-simT>.25){ T0+=(u-simT-.03)*1000; u=simT+.03; }  // si el navegador se para un momento, no da un salto
  if(u>=T_END){ stop(); return; }
  advance(u); draw(show(u),u); raf=requestAnimationFrame(frame);
}
function play(){ if(on) return; clearTimeout(timer); on=true; readBg(); size(); resetSim(); simT=0; T0=performance.now(); draw(show(0),0); cv.style.transition='none'; cv.style.opacity='1'; cv.style.visibility='visible'; img.style.opacity='0'; raf=requestAnimationFrame(frame); }
function stop(){ on=false; cancelAnimationFrame(raf); img.style.opacity=''; cv.style.visibility='hidden'; wait(14000+Math.random()*8000); }
function wait(ms){ clearTimeout(timer); timer=setTimeout(function(){ if(visible&&!document.hidden) play(); else wait(3000); },ms); }
if(DEBUG){ var dt=parseFloat(DEBUG[1]); host.style.animation='none'; readBg(); size(); resetSim(); advance(dt); draw(show(dt),dt); cv.style.visibility='visible'; img.style.opacity=/ghost/.test(location.search)?'.5':'0'; window.__tz=function(t){ if(t<simT){ resetSim(); simT=0; } advance(t); draw(show(t),t); }; return; }
wait(1800);
host.style.cursor='pointer'; host.setAttribute('tabindex','0'); host.setAttribute('role','button');
host.title='Toca la tacita: ¡café!'; host.setAttribute('aria-label','Tacita: tócala para que se tome un café');
host.addEventListener('click',function(e){ e.stopPropagation(); play(); });
host.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); play(); } });
document.addEventListener('visibilitychange',function(){ if(document.hidden&&on) stop(); });
window.addEventListener('resize',function(){ if(on) size(); });
if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(x){ visible=x.isIntersecting; if(!visible&&on) stop(); }); }).observe(host);
})();
