/* AUTOMATISCH ERZEUGT aus flood.html (test/figuren.js), nicht von Hand aendern. Figuren, Huete und Effektfarben fuer pad.html */
(()=>{let ctx,time=0,mode=1,FXQ=1;
const HH=[21,20,18,16,18,14,26,24,23,17,22,14,17,24,19,17,9,15,19,16,15,25,9,23];
const PRGB=['255,46,77','34,228,255','47,216,74','255,79,216','255,225,60','255,140,40','170,110,255','235,240,255','61,123,255','198,255,61','143,90,52','16,181,165','255,176,138','160,20,110','74,70,104','224,172,16','191,106,120','59,31,168','181,236,212','156,28,20','163,189,242','15,143,74','15,127,140','255,194,226','210,52,255','217,101,10','143,150,168','102,112,47','255,111,145','26,86,168'];
const FIG=(()=>{const I='#1b1240',PT={},CC={},SH={},GR={},pt=s=>PT[s]||(PT[s]=new Path2D(s));
 let PS=null,LT=[],EY=[],p0,OL=I,ir,ih,K2,c,D,L,dk,LN,ac,bl,pa,t,i,mv,on,fl,Y,ft,sw,nh;
 const GL='#ffffffa0',mix=(a,b,k)=>'rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*k))+')',
  rg=f=>{let q;return f[0]==='r'?f.match(/\d+/g).map(Number):f.length===4?[1,2,3].map(k=>parseInt(f[k]+f[k],16)):f.length===7?[1,3,5].map(k=>parseInt(f.substr(k,2),16)):0},
  sh=f=>{if(SH[f])return SH[f];const q=rg(f);return SH[f]=!q?f:Math.min(...q)>165?mix(q,[176,120,190],.26):mix(q,[70,10,100],.2)},                               /* Schattenton */
  G=f=>{if(GR[f])return GR[f];const q=rg(f);if(!q||f===I)return GR[f]=f;const g=ctx.createLinearGradient(4,-12,0,37);g.addColorStop(0,mix(q,[255,255,255],.3));g.addColorStop(.42,f);g.addColorStop(1,sh(f));return GR[f]=g}, /* Licht von oben */
  F=(s,f)=>{ctx.fillStyle=G(f);ctx.fill(pt(s))},                                         /* Fläche */
  S=(s,f,w)=>{ctx.strokeStyle=f;ctx.lineWidth=w;ctx.stroke(pt(s))},                      /* Linie */
  O=(s,f)=>{S(s,OL,2.3);F(s,f)},                                                         /* Fläche mit Umriss */
  T=(s,f,w)=>{S(s,OL,w+2.3);S(s,G(f),w)},                                                /* Schlauch mit Umriss */
  e=(x,y,a,b,f,r)=>{ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(x,y,a,b,r||0,0,6.3);ctx.fill()},
  o=(x,y,a,b,f,r)=>{e(x,y,a+1.15,b+1.15,OL,r);if(a<1.7)return e(x,y,a,b,f,r);e(x,y,a,b,sh(f),r);e(x+a*.08,y-b*.13,a*.9,b*.84,f===c&&K2.p?GR[f]:f,r);e(x+a*.12,y-b*.42,a*.5,b*.26,'#ffffff55',r)},
  ro=(x,y,a,f)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.translate(-x,-y);f();ctx.restore()},
  mi=f=>{f();ctx.save();ctx.translate(26,0);ctx.scale(-1,1);f();ctx.restore()},           /* beidseitig */
  /* Körper: Kugelverlauf, Lichtkante unten links, Glanz oben; ch = Schatten unterm Kinn */
  B=(s,x,ch)=>{S(s,OL,2.6);const q=pt(s);ctx.fillStyle=K2.b;ctx.fill(q);ctx.save();ctx.clip(q);if(x)x();if(ch)S('M0 '+ch+'Q13 '+(ch+6)+' 26 '+ch,K2.s,2.6);ctx.strokeStyle=K2.r;ctx.lineWidth=3;ctx.stroke(q);ctx.restore();S('M4.6 8.2Q5.8 4.8 8.8 3.6',GL,2);i-14&&S('M11.6 2.7H12',GL,1.8)},
  zeh=(x,y)=>{ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();for(const j of[-1.3,1.3]){ctx.moveTo(x+j,y+.6);ctx.lineTo(x+j,y+2.2)}ctx.stroke()},
  bod=f=>{ctx.save();const m=PS.Mi;ctx.transform(m.a,m.b,m.c,m.d,m.e,m.f);f();ctx.restore()},
  leg=(f,w)=>{if(PS)return bod(()=>{for(const k of[1,0]){const q=PS.f[k],h=PS.M.transformPoint({x:k?17.4:8.6,y:28}),X=q[0]-Math.sin(q[2])*1.5,Z=q[1]-1.4,kn=Math.max(0,8-Math.hypot(X-h.x,Z-h.y))*.45;ctx.beginPath();ctx.moveTo(h.x,h.y);ctx.quadraticCurveTo((h.x+X)/2+kn,(h.y+Z)/2,X,Z);ctx.strokeStyle=OL;ctx.lineWidth=(w||5)+2.3;ctx.stroke();ctx.strokeStyle=k?mix(rg(sh(f)),[40,10,80],.16):sh(f);ctx.lineWidth=w||5;ctx.stroke()}});for(const q of ft){ctx.beginPath();ctx.moveTo(q[2],28);ctx.lineTo(q[0],q[1]-1);ctx.strokeStyle=OL;ctx.lineWidth=(w||5)+2.3;ctx.stroke();ctx.strokeStyle=sh(f);ctx.lineWidth=w||5;ctx.stroke()}},
  foot=(f,a,b,x,hb)=>{a=a||4.4;if(PS)return bod(()=>{for(const k of[1,0]){const q=PS.f[k];ro(q[0],q[1],q[2],()=>{o(q[0]+.8,q[1],a,b||2.7,f);if(x)x(q[0]+1.4,q[1])})}});ft.forEach((q,k)=>{const X=q[0]+(k?1:-1)*((hb||a)-3.5);o(X,q[1],a,b||2.7,f);if(x)x(X,q[1])})}, /* mittig um 13, Abstand aus der halben Breite hb */
  mu=()=>PS&&PS.mo,tw=()=>PS.tl*.3-.1+PS.tt*.1,
  hand=k=>PS?PS.h[k]:Y[k]>13?[k?29.4:-3.4,Y[k]+7.6]:[k?31:-5,Y[k]+1.5],
  arm=(f,h,w,x)=>{const eins=!h||h===f;w=w||4.4;if(eins)w=Math.max(w,5.6);if(PS){for(const k of[1,0]){const fn=()=>{const[a,b]=PS.h[k],v=PS.fr[k],X=k?20:6,Z=v?22:19.4,q=Math.max(0,Math.min(1,(17-Math.hypot(a-X,b-Z))/6)),d=b>Z?1:-1,g=k?1:-1,hs=PS.hs[k];
   ctx.beginPath();ctx.moveTo(X,Z);ctx.quadraticCurveTo((X+a)/2+g*3.3*q,(Z+b)/2-d*3.6*q,a,b);ctx.strokeStyle=OL;ctx.lineWidth=w+2.3;ctx.stroke();ctx.strokeStyle=v&&!K2.p?f:G(f);ctx.lineWidth=w;ctx.stroke();if(!eins||hs>1.1)o(a,b,3.1*hs,3*hs,h||f);if(x)x(a,b,d)};PS.fr[k]?LT.push(fn):fn()}return}for(const k of[0,1]){const[a,b]=hand(k),d=Y[k]>13?1:-1;ctx.beginPath();ctx.moveTo(k?20:6,19.4);ctx.quadraticCurveTo(k?28.4:-2.4,d>0?17.6:18.4,a,b);ctx.strokeStyle=OL;ctx.lineWidth=w+2.3;ctx.stroke();ctx.strokeStyle=G(f);ctx.lineWidth=w;ctx.stroke();if(!eins)o(a,b+d*.4,3,3,h);if(x)x(a,b,d)}},
  /* Flügel statt Arme: s = linker Flügel, Schulter bei 2/16 */
  wing=(s,f,x)=>{for(const k of[0,1]){ctx.save();if(k){ctx.translate(26,0);ctx.scale(-1,1)}ctx.translate(.8,16.4);if(PS){const x=(k?26-PS.h[k][0]:PS.h[k][0])-.8,y=PS.h[k][1]-16.4,a=Math.atan2(y,x);ctx.rotate(Math.max(-1.2,Math.min(i===4?1.25:1.9,(a<-1.2?a+6.283:a)-1.85)));ctx.scale(1,Math.max(.95,Math.min(1.5,Math.hypot(x,y)/13)))}else ctx.rotate(Y[k]>13?.12+(Y[k]-17)*.05:1.75-Y[k]*.07);O(s,f);if(x)x();ctx.restore()}},
  /* Augen: E = glänzender Knopf, W = weiß mit Pupille */
  lid=(x,y,a)=>{EY.push([x,y]);if(PS&&PS.eye!=='zu'){ctx.strokeStyle=LN;ctx.lineWidth=2.1;ctx.beginPath();const g=x<14?1:-1;if(PS.eye==='froh'){ctx.moveTo(x-a,y+1.4);ctx.quadraticCurveTo(x,y-a*1.7,x+a,y+1.4)}else{ctx.moveTo(x-g*a*.9,y-2.7);ctx.lineTo(x+g*a*.8,y);ctx.lineTo(x-g*a*.9,y+2.7)}return ctx.stroke()}ctx.strokeStyle=LN;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(x-a,y);ctx.quadraticCurveTo(x,y+a*.9,x+a,y);ctx.stroke()},
  E=(x,y,a,b)=>{a=(a||2.9)*1.06;b=(b||3.9)*(pa?1.15:1.06);if(PS&&!bl)EY.push([x,y]);if(bl)return lid(x,y,a);if(dk)e(x,y,a+.9,b+.9,'#efeaff');e(x,y,a,b,I);e(x,y+b*.3,a*.74,b*.6,ir);e(x,y+b*.5,a*.5,b*.32,ih);e(x+a*.05,y+b*.02,a*.42,b*.42,I);e(x-a*.26,y-b*.42,a*.46,a*.5,'#fff');e(x+a*.4,y+b*.38,a*.24,a*.26,'#fff')},
  W=(x,y,r,q,f)=>{if(PS){if(bl&&PS.eye!=='zu'){o(x,y,r,r,D);return lid(x,y,r*.72)}if(!bl)EY.push([x,y+.6])}if(bl){o(x,y,r,r,D);ctx.strokeStyle=I;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y-r*.35,r*.95,.5,2.64);ctx.stroke();return}e(x,y,r+1.15,r+1.15,OL);e(x,y,r,r,'#bdb4e6');e(x,y+r*.13,r*.97,r*.87,'#fff');if(f){e(x+r*.2,y+r*.08,r*.76,r*.76,sh(f));e(x+r*.2,y+r*.18,r*.66,r*.64,f)}q=q||r*.52;if(pa)q*=.65;e(x+r*.26,y+r*.1,q,q,I);e(x+r*.26-q*.35,y+r*.1-q*.45,q*.38,q*.38,'#fff')},
  bk=(x,y,x2)=>{if(!GR.bk){const g=GR.bk=ctx.createRadialGradient(0,0,.4,0,0,3.6);g.addColorStop(0,'#ff4f84b0');g.addColorStop(.5,'#ff4f8478');g.addColorStop(1,'#ff4f8400')}ctx.fillStyle=GR.bk;for(const q of[x,x2]){ctx.save();ctx.translate(q,y);ctx.scale(1,.72);ctx.beginPath();ctx.arc(0,0,3.6,0,6.3);ctx.fill();ctx.restore()}},                 /* Wangen */
  MO=(x,y,w,h)=>{if(PS.mo==='biss'){ctx.fillStyle=I;ctx.beginPath();ctx.roundRect(x-w-.9,y-.5,w*2+1.8,4.1,1.9);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x-w,y+.4,w*2,2.3,1);ctx.fill();return}
   const g=()=>{ctx.beginPath();if(PS.mo==='auf')ctx.ellipse(x,y+h*.45,w*.8,h*.62,0,0,6.3);else{ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y+.9,x+w,y);ctx.quadraticCurveTo(x+w*.8,y+h,x,y+h);ctx.quadraticCurveTo(x-w*.8,y+h,x-w,y)}};
   g();ctx.strokeStyle=I;ctx.lineWidth=1.8;ctx.stroke();ctx.fillStyle='#8a1c4a';ctx.fill();ctx.save();g();ctx.clip();e(x,y+h*.98,w*.72,h*.4,'#ff7aa6');ctx.restore()},
  sm=(x,y,w,f)=>{if(PS&&PS.mo)return MO(x,y-.4,w*.75,5);if(pa)return e(x,y+1,w*.45,2,f||LN);ctx.strokeStyle=f||LN;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.quadraticCurveTo(x,y+w*.55,x+w/2,y);ctx.stroke()},
  wm=(x,y)=>{if(PS&&PS.mo)return MO(x,y,3.5,5);if(pa)return e(x,y+1.4,1.7,1.8,I);ctx.strokeStyle=I;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-2.8,y);ctx.quadraticCurveTo(x-1.4,y+2.4,x,y);ctx.quadraticCurveTo(x+1.4,y+2.4,x+2.8,y);ctx.stroke()},
  st=(x,y,r,f)=>{ctx.fillStyle=f;ctx.beginPath();for(let k=0;k<8;k++){const a=k*.7854,q=k%2?r*.36:r;ctx.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}ctx.fill()},
  CR='#fff3dc',OR='#ff9a24',HA='#ffd9bd',
  /* Menschengesicht (Meerjungfrau, Fee, Hexe): Kopf, danach Augen mit Wimpern, Wangen, Mund */
  kopf=()=>{O('M13 0C20.4 0 24.6 4.6 24.6 10.8C24.6 17.2 19.8 21 13.2 21C6.6 21 1.4 17.2 1.4 10.8C1.4 4.6 5.6 0 13 0Z',HA)},
  wimp=()=>{const n=LN;LN=I;const d=dk;dk=0;E(8.8,12,2.6,3.5);E(19.2,12,2.6,3.5);if(!bl)S('M6.2 10.2L4 9M5.8 12L3.6 11.8M21.8 10.2L24 9M22.2 12L24.4 11.8',I,1.2);bk(5.4,16,22.6);sm(14,16.6,4.4);LN=n;dk=d},
  FZ='M13 0C21 0 26 4 26.4 10.6L28.6 13.8L26.4 14.8L27.6 17.8L24.4 19.6C26.4 24.6 25.6 32.5 19.5 32.5H6.5C.4 32.5-.4 24.6 1.6 19.6L-1.6 17.8L-.4 14.8L-2.6 13.8L-.4 10.6C0 4 5 0 13 0Z',
  KZ='M13 0C21 0 26 4 26.5 11C26.8 15 25.6 18 24.2 20C26.4 25 25.6 32.5 19.5 32.5H6.5C.4 32.5-.4 25 1.8 20C.4 18-.8 15-.5 11C0 4 5 0 13 0Z';
 const A=[
 /* Roboter: Bildschirmgesicht, Greifhände, Herzlampe */
 ()=>{const m='#aeb9d6',m2='#7482a8',P='M6 3.6H20.6Q24.4 3.6 24.4 7.4V14Q24.4 17.8 20.6 17.8H6Q2.2 17.8 2.2 14V7.4Q2.2 3.6 6 3.6Z';
  if(nh){T('M13 0V-6',m,1.6);const h=Math.sin(t*4)>.2||pa;if(h&&!PS)e(13,-8,5.2,5.2,'#ffe14a44');o(13,-8,2.7,2.7,h?'#ffe14a':'#ff9a24');e(12.2,-8.9,.9,.9,'#fff')}
  leg(m2,4);foot(m,5,2.6);arm(m2,m,3.4,(x,y,d)=>{e(x,y+d*1.9,.8,1.5,I)});
  o(-1.6,10.5,2.6,4,m);o(27.6,10.5,2.6,4,m);
  O('M5 20H21Q25 20 25 24V28.5Q25 32.5 21 32.5H5Q1 32.5 1 28.5V24Q1 20 5 20Z',D);F('M8 21.4H21Q24 21.4 24 24.4V27.5Q24 30 21 30H8Q5 30 5 27.5V24.4Q5 21.4 8 21.4Z',c);
  for(let k=0;k<3;k++)F('M'+(17+k*2.1)+' 24.4h1.3v3.6h-1.3Z',['#6ef0a0','#ffe14a',Math.sin(t*5)>0?'#ff5a6e':'#fff'][k]);
  const z=1+Math.max(0,Math.sin(t*5))*.16;ctx.save();ctx.translate(10.6,26);ctx.scale(z,z);O('M0 2.8C-5-.6-2.4-4 0-1.6C2.4-4 5-.6 0 2.8Z',ac);ctx.restore();
  O('M5.4-.2H20.6Q27 -.2 27 6V15.4Q27 21.6 20.6 21.6H5.4Q-1 21.6-1 15.4V6Q-1-.2 5.4-.2Z',D);F('M7 .4H20.4Q26.4 .4 26.4 6.2V14.6Q26.4 19.6 20.4 19.6H7Q1 19.6 1 14.6V6.2Q1 .4 7 .4Z',c);S('M4 2.6Q5 1.6 7 1.6H11',L,1.5);
  F(P,I);S(P,OL,1);ctx.save();ctx.clip(pt(P));e(13.6,20,12,7,'#46dff52e');F('M12 0H17L9 20H4Z','#ffffff1c');F('M19 0H20.6L12.6 20H11Z','#ffffff1c');ctx.restore();
  for(const x of[9.4,18.4])if(bl&&PS&&PS.eye!=='zu'){const l=LN;LN='#8ff6ff';lid(x,9.8,2.7);LN=l}else if(bl)F(`M${x-2.4} 10.2h4.8v1.4h-4.8Z`,'#8ff6ff');else{e(x,9.8,2.7,pa?4.4:3.6,'#46dff5');e(x,9.8,1.7,pa?3.3:2.5,'#e6fdff')}
  if(PS&&PS.br)S('M6.4 4.6L11.6 7M21.4 4.6L16.2 7','#8ff6ff',1.9);sm(13.9,14.2,4.6,'#8ff6ff')},
 /* Katze: Ringelschwanz, Halsband mit Glöckchen, weiße Pfoten */
 ()=>{const z='M4 28C-5 31-8 25-6.8 18C-6.2 13.6-8 11-7.6 8.6';if(PS){const p=[[4,28.4]];let w=2.95+PS.tl*.5;for(let k=0;k<9;k++){w+=[.02,.16,.36,.4,.32,.02,-.12,-.16,-.1][k]+PS.tt*.085;const l=p[k];p.push([l[0]+Math.cos(w)*2.95,l[1]+Math.sin(w)*2.95])}
   const q=()=>{ctx.beginPath();ctx.moveTo(...p[0]);for(let k=1;k<9;k++)ctx.quadraticCurveTo(p[k][0],p[k][1],(p[k][0]+p[k+1][0])/2,(p[k][1]+p[k+1][1])/2);ctx.lineTo(...p[9])};
   q();ctx.strokeStyle=OL;ctx.lineWidth=7.3;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=5;ctx.stroke();ctx.lineCap='butt';ctx.setLineDash([2.8,3.8]);ctx.strokeStyle=D;ctx.stroke();ctx.setLineDash([]);ctx.lineCap='round';e(p[9][0],p[9][1],2.5,2.5,'#fff')}else ro(3,28,Math.sin(t*3)*.13,()=>{T(z,c,4.8);ctx.lineCap='butt';ctx.setLineDash([2.6,3.6]);S(z,D,4.8);ctx.setLineDash([]);ctx.lineCap='round';e(-7.6,8.6,2.4,2.4,'#fff')});
  leg(D);foot('#fff',0,0,zeh);arm(c,'#fff');const q=PS?PS.ea:Math.sin(t*2.3+i)>.92?-.14:0;
  mi(()=>ro(6,4,q,()=>{O('M.4 10L1.6-6.4Q2-8.4 3.8-7.2L13 1.4Z',c);F('M3.2 4.4L3.7-3.2L9 1.6Z','#ff9cc0')}));
  B(FZ,()=>{F('M6.6 34C6 27.6 9 25 11 26L13.4 24.4L15.6 26C18 25 20.6 27.6 20 34Z','#fff');S('M-1 26H3M-1 29.4H3.4M27 26H23M27 29.4H22.6',D,1.8)},20.6);
  S('M14 1.6V5.6M9.6 2.2L10.6 5.4M18.4 2.2L17.4 5.4',D,1.9);
  T('M3 21.6Q13 26 23 21.6',ac,2.2);o(13.6,24.6,2.3,2.3,'#ffd23f');F('M12 24.8h3.2v.9h-3.2Z',I);
  for(const x of[8.8,19.4]){if(bl)lid(x,11,3);else{EY.push([x,10.8]);e(x,10.8,4.2,4.8,I);e(x,10.8,3.1,3.7,'#7fc23a');e(x,11.8,2.7,2.7,'#dcff7a');e(x+.4,10.8,1.35,pa?1.6:3.1,I);e(x-.9,9,1.15,1.15,'#fff');e(x+1.2,12.8,.6,.6,'#fff')}}
  e(11.8,17,3.2,2.6,'#fff');e(16.6,17,3.2,2.6,'#fff');F('M12.4 14.6H16L14.2 16.8Z','#ff6d9c');wm(14.2,17.3);bk(4.6,16,23.4);
  S('M8.6 17.2L3 16.4M8.8 18.6L3.8 19.6M19.8 17.2L25.6 16.4M19.6 18.6L24.8 19.6','#ffffffd0',.9)},
 /* Eule: Gesichtsscheiben, Bernsteinaugen, Federbauch */
 ()=>{leg(OR,2.6);foot(OR,1.5,2.4,(x,y)=>{o(x-3,y,1.4,2.2,OR);o(x+3,y,1.4,2.2,OR);e(x,y,1.5,2.3,OR)},4.6);
  mi(()=>{O('M0 11C-2 4-1.4-3 .6-7.4C5-5.4 9.4-2.4 13 2.4Z',D);F('M1.6 5C.8 1 1-2 1.8-4.4C5-2.6 7.6-.6 10 2Z',c)});
  B('M13 1C22 1 26 6 26.2 13C28.6 20 28 32.5 13 32.5C-2 32.5-2.6 20-.2 13C0 6 4 1 13 1Z',()=>{e(13.6,27.4,9,9,L);S('M6.6 23.4q2.3 2.6 4.6 0q2.3 2.6 4.6 0q2.3 2.6 4.6 0M8.9 27q2.3 2.6 4.6 0q2.3 2.6 4.6 0M11.2 30.4q2.3 2.4 4.6 0',D,1.3)});
  wing('M1-2C-6-.6-8.4 9-5 15.4C-3.6 14.6-3.2 14-2.8 13C-2 14-1 13.4-.4 12C2.6 8 3 2 1-2Z',D,()=>S('M-4.6 5q2 1.8 4 0M-4.8 9q2 1.8 4 0',c,1.4));
  e(8.2,11,7,7.2,L);e(19.6,11,7,7.2,L);for(const x of[8.4,19.2])W(x,10.6,4.7,2.5,'#ffc22e');
  if(mu())O('M11 15.4Q13.8 24.4 16.6 15.4Z','#a83c14');O('M11.6 13.4Q13.8 12.4 16 13.4L13.8 18.6Z',OR)},
 /* Hase: ein Ohr steht, eins knickt */
 ()=>{const q=PS?PS.ea*1.3:Math.sin(t*3+i)*.05+Math.max(-.16,Math.min(.16,-sw*.05));
  o(-1.6,30.2,3.5,3.5,'#fff');
  ro(8,4,q-.07,()=>{O('M4.6 5C1-6 1.4-20 6.6-20C11.8-20 12.4-6 11.4 5Z',c);F('M5.8 3C3.6-6 4-16.4 6.8-16.4C9.4-16.4 9.8-6 9.4 3Z','#ff9cc0')});
  ro(18,4,PS?q*.9:-q*1.6,()=>{O('M14.6 5C13.4-5 14.6-13.6 19.6-15C26-16.8 30-9.6 29.4-3.6C29-.6 25.8-.4 24.8-3C23.8-6 22.4-5.4 22-2.4L21.4 5Z',c);F('M16.8 3C16.2-4 17-10.8 20-12C22-12.4 23.4-11 24-9.4C21-9 19.8-5.6 19.4 3Z','#ff9cc0');S('M24.6-8.6Q21.6-7.6 21.2-3',D,1.3)});
  leg(D);foot(c,5.6,2.9,zeh);arm(c);ir='#a01e68';ih='#ff7ab8';
  B('M13 1C21 1 25.6 5.6 26 12.4C26.2 16 25 18.6 23.8 20.4C26.4 26 25 32.5 19 32.5H7C1 32.5-.4 26 2.2 20.4C1 18.6-.2 16 0 12.4C.4 5.6 5 1 13 1Z',()=>F('M6.4 34C5.6 27 8.8 23.6 11 24.6L13.6 22.8L16 24.6C18.4 23.6 21.4 27 20.8 34Z','#fff'),21);
  E(8.6,11.4,2.8,4);E(19.6,11.4,2.8,4);bk(5,16.4,23);
  if(mu())MO(14.2,18.6,4.3,6);O('M12.4 18.4H16V21.8Q14.2 22.8 12.4 21.8Z','#fff');S('M14.2 19V21.8',I,.7);e(11.8,17.2,3.2,2.3,'#fff');e(16.6,17.2,3.2,2.3,'#fff');e(14.2,15.4,1.9,1.4,'#ff5c8a')},
 /* Küken: steckt noch in der Eierschale */
 ()=>{leg(OR,2.8);foot(OR,4.8,2.2);
  ro(13,2,PS?PS.ea*1.4:Math.sin(t*4+i)*.08,()=>O('M9.6 3C6.6 0 6-3 7-5C9-4.6 10-3.6 10.8-2.2C10.6-5.4 11.8-8.6 14-9.8C15.8-7.4 16-4.8 15.4-2.4C16.4-4 18-5 20-4.8C20.4-2 19 1 16.4 3Z',c));
  ir='#7a3c0c';ih='#ffb040';B('M13 1C22 1 27 8 27 17C27 27 21 32.5 13 32.5C5 32.5-1 27-1 17C-1 8 4 1 13 1Z');bk(5.4,15.4,23);
  wing('M1-3C-5-3-8.4 1-8 6C-6.6 6-6 5.6-5.4 5C-5 7-4 8-2.4 8.4C1.6 7 3 1 1-3Z',c,()=>S('M-5 2Q-3 3.6-1 2.4',D,1.3));
  O('M-1 25.4L3 22.6L7 26.6L11 22.8L15 26.8L19 22.8L23 26.6L27.2 23.8C27.4 30.4 21.6 34 13 34C4.4 34-1.4 31-1 25.4Z',CR);F('M-.8 27C1 31 6 32.4 13 32.4C20 32.4 25 31 26.9 27.4C25.6 31.8 20.6 34 13 34C5.4 34 .2 31.6-.8 27Z','#e6cfae');
  e(6.6,29.6,1.2,1,'#d9b98f');e(20.6,29.4,1.5,1.2,'#d9b98f');e(14,30.4,.9,.8,'#d9b98f');
  E(8.2,10.8,2.8,3.8);E(20,10.8,2.8,3.8);
  if(PS?mu():pa||Math.sin(t*1.3+i)>.86)O(PS?'M10.6 15.4Q14.2 24 17.8 15.4Z':'M11 15.6Q14.2 21 17.4 15.6Z',PS?'#a83c14':'#e0671a');O('M9.8 14.8Q14.2 10.6 18.6 14.8Q14.2 17.6 9.8 14.8Z',OR);S('M12.4 13.7Q13.6 12.8 14.8 13','#ffd08a',1)},
 /* Fuchs: Riesenschweif, Backenfell, schlaue Augen */
 ()=>{const d='#3b1d33';ro(3,29,PS?tw():Math.sin(t*3+i)*.1,()=>{O('M4 31C-5 34-11.6 27-10.6 16.6C-10 10.6-6.6 6.4-2.8 4C-3.4 9.6-.6 13 1.6 17C4 21.4 5.4 27 4 31Z',c);F('M4 31C-5 34-11.6 27-10.8 18C-8.6 26-3 29.4 4.6 28Z',D);F('M-10.6 16.6C-10 10.6-6.6 6.4-2.8 4C-3.2 8.6-1.4 11.6 .4 14.8C-2 13.4-3 14.2-3.6 16.4C-5.4 14.4-6.4 15-7 17.2C-8.2 15.4-9.4 15.4-10.6 16.6Z','#fff')});
  leg(d);foot(d,0,0,(x,y)=>zeh(x,y));arm(c,d);ir='#b4520e';ih='#ffc05a';
  mi(()=>{O('M-.4 10L.6-9Q1-11.4 2.8-9.8L13 1.4Z',c);F('M2.8 4L3.2-4L9 1.6Z',d);F('M.4-5.4L.6-9Q1-11.4 2.8-9.8L6.2-6Q3-7 .4-5.4Z',d)});
  B('M13 0C20 0 24 3.6 25.2 9L30 15.6C29.6 19 26.4 20.4 24.2 20.6C26.4 25.4 25.4 32.5 19 32.5H7C.6 32.5-.4 25.4 1.8 20.6C-.4 20.4-3.6 19-4 15.6L.8 9C2 3.6 6 0 13 0Z',()=>{F('M-4 15.6C2 11.8 9 12 14.4 16.6C19 12 25 11.8 30 15.6C28.6 20.6 24 21 21.6 21.4C18.6 25 10 25 5 21.4C2 21-2.6 20.6-4 15.6Z','#fff');F('M7 24.4L10 25.6L13.6 24.6L17 25.6L20 24.4C20 29 17 32 13.6 34C10 32 7 29 7 24.4Z','#fff')},21.4);
  for(const x of[8.6,20])if(bl)lid(x,11,2.8);else{E(x,11,2.7,3.5)}
  if(!bl)S('M4.8 7.2L11 9M23.8 7.2L17.6 9',I,2);O('M12.4 16Q14.8 14.6 17.2 16Q16.6 18.6 14.8 18.8Q13 18.6 12.4 16Z',I);e(14.2,16.2,.8,.5,'#fff');if(pa||mu())sm(14.8,19.8,4,I);else S('M14.8 19Q15.2 21.4 18.6 20.4',I,1.3)},
 /* Alien: großer Kopf, schmaler Raumanzug, drei Augen */
 ()=>{const g=['#8cffd9','#fff27a'][Math.sin(t*3)>0?1:0];
  mi(()=>ro(6,3,PS?PS.ea*1.2:Math.sin(t*3+i)*.07,()=>{T('M7 3Q5.6-3 1.6-6.4',c,1.9);PS||e(1,-8,4.8,4.8,g+'44');o(1,-8,2.8,2.8,g);e(.2,-8.9,.9,.9,'#fff')}));
  leg('#8d9ac4');foot('#dfe6ff',4.8,2.7);arm('#c3cdec',c,3.8);
  O('M7.6 17H18.4C22 21.4 23.4 26 22 30Q21.2 32.5 18.6 32.5H7.4Q4.8 32.5 4 30C2.6 26 4 21.4 7.6 17Z','#a9b5dc');F('M9 18H18.4C21 21.4 22.2 25 21.4 28.6Q13 31 7 28.6C6.4 25 7 21 9 18Z','#e6ecff');S('M4.6 28.4Q13 31.4 21.4 28.4','#6d7bb0',1.7);o(13.4,24.4,2.5,2.5,g);
  B('M13-1.4C23-1.4 29.6 4.4 28.8 11.6C28 17.6 20.6 21.4 13 21.4C5.4 21.4-2 17.6-2.8 11.6C-3.6 4.4 3-1.4 13-1.4Z',()=>{e(1.6,14,1.9,1.5,L);e(4.8,17,1.2,1,L);e(25,4.6,2,1.6,L)});
  for(const k of[-1,1])ro(14.2+k*6.4,11.4,k*-.42,()=>{const x=14.2+k*6.4;if(bl)return lid(x,11.4,4);if(PS)EY.push([x,11.6]);if(dk)e(x,11.4,5.6,4.8,'#efeaff');e(x,11.4,4.9,pa?4.7:4,I);e(x+.6,12.6,3.6,2.2,'#3a2fa8');e(x+1,13.2,2.4,1.2,'#5fd0ff');e(x-1.5,9.8,1.6,1.2,'#fff');e(x+2.2,12.2,.6,.6,'#fff')});
  W(14.2,4,2.2,1.2);sm(14.2,16.6,4.4)},
 /* Geist: schwebendes Laken, hohle Augen mit Glimmen, heult */
 ()=>{ctx.translate(0,PS?-1:on?Math.sin(t*3.2+i)*1.3-1.4:0);const w=PS?PS.tt*-.07:Math.sin(t*3.4)*.05;ctx.transform(1,0,w+(mv?.14:0),1,-w*20-(mv?2.8:0),0);
  if(PS)for(const k of[0,1]){const f=()=>{const[a,b]=PS.h[k],z=()=>{ctx.beginPath();ctx.moveTo(k?20:6,20);ctx.quadraticCurveTo(k?26:0,b>19?17:22,a,b);ctx.stroke()};ctx.strokeStyle=OL;ctx.lineWidth=7.6*Math.sqrt(PS.hs[k]);z();ctx.strokeStyle=k&&!PS.fr[k]?sh(c):G(c);ctx.lineWidth=5.3*Math.sqrt(PS.hs[k]);z();if(PS.hs[k]>1.2)o(a,b,2.7*PS.hs[k],2.6*PS.hs[k],c)};PS.fr[k]?LT.push(f):f()}
  else for(const k of[0,1]){const u=Y[k]<13?-6:0,s=k?1:-1,x=k?31.6:-5.6,y=12+u+Math.sin(t*3.2+k*2)*.9;ctx.beginPath();ctx.moveTo(k?20:6,20);ctx.quadraticCurveTo(13+s*16,21+u*.5,x,y);ctx.strokeStyle=OL;ctx.lineWidth=7.4;ctx.stroke();ctx.strokeStyle=k?sh(c):G(c);ctx.lineWidth=5.1;ctx.stroke()}
  B('M13-1C21.6-1 26.2 5 26.2 13.4C26.2 20.6 27 26 29.2 31.4Q26.6 31.4 25.6 35.6Q22.6 35.6 21 32.4Q18.8 32.8 17.4 36.6Q14.2 36.2 13 32.8Q10.6 33 9 36.8Q6 36 5 32.4Q2.4 32.6 .4 35.4Q-1.6 34.4-3.2 31.4C-1 26-.2 20.6-.2 13.4C-.2 5 4.4-1 13-1Z',()=>{S('M5.4 24.6Q5.4 28.6 3.8 31.4M10.4 27.4Q10.4 30 9.4 33M17.4 27.4Q17.6 30 17.8 33M21.8 24.6Q22.2 28.6 23.8 31.6',D,1.5)});
  for(const k of[0,1]){const x=k?19.4:8.8;const a=k?-.16:.16,b=pa?5.4:4.7;if(PS){if(bl){lid(x,11,3.4);continue}EY.push([x,11.4])}if(dk)e(x,11.2,4.2,b+1,'#efeaff',a);e(x,11.2,3.2,b,I,a);e(x+.5,12.4,1.9,2.1,'#7fe8ff38');e(x+.5,12.4,1,1.1,'#b8f6ff')}
  const m=pa||mu()?1.25:PS?.85:1+Math.sin(t*2.6)*.07;if(dk)e(14.1,21,3.2,4.6*m,'#efeaff');e(14.1,21,2.4,3.8*m,I);e(14.1,22.6,1.5,1.7*m,'#5a2a6e')},
 /* Bär: breit und gemütlich, Honigklecks auf dem Bauch */
 ()=>{leg(D,6);foot(c,5.4,3,zeh);arm(c,c,5.4,(a,b,d)=>{for(const j of[-1.8,0,1.8])e(a+j,b+d*1.7,.75,1.1,'#fff')});ir='#6b3413';ih='#d98a4a';if(nh)O('M9.6 3Q9.8-2 13.4-2.8Q12.8-1.2 14-1.4Q16-2.2 17.2-1.4Q16-.4 16.8 3Z',c);
  mi(()=>{o(2.6,2.6,4.9,4.9,c);e(3,3.2,2.8,2.8,sh(CR));e(3.3,3.6,2.3,2.3,CR)});
  B('M13 .6C21 .6 25.6 5 26 11C26.2 14 25.6 16.6 24.8 18.4C29.4 23.6 28 32.5 20 32.5H6C-2 32.5-3.4 23.6 1.2 18.4C.4 16.6-.2 14 0 11C.4 5 5 .6 13 .6Z',()=>{e(13.8,27.8,8.3,7.8,sh(CR));e(14,28.2,7.8,7.4,CR)},19.4);
  S('M13.8 21.6V32','#c9a27a',1.2);S('M12.2 23.6H15.4M12.2 26.4H15.4M12.2 29.2H15.4','#c9a27a',1.1);
  E(8.2,10.4,2.5,3.2);E(20.2,10.4,2.5,3.2);if(!PS||!PS.br)S('M5.8 5.8Q8 4.6 10 5.4M22.6 5.8Q20.4 4.6 18.4 5.4',D,2);bk(4.6,15.4,23.6);
  o(14.2,16.4,5.8,4.2,CR);O('M12 13.6Q14.2 12.4 16.4 13.6Q16 15.8 14.2 16Q12.4 15.8 12 13.6Z',I);e(13.5,13.8,.8,.5,'#fff');wm(14.2,17)},
 /* Pinguin: weiße Maske, goldene Brauenfedern, Schal */
 ()=>{O('M4 27L-3.4 34L6 32.6Z',D);leg(OR,3);foot(OR,5.4,2.4);
  B('M13 .4C21.4 .4 25.4 6 26 14C27.6 23 26 32.5 13 32.5C0 32.5-1.6 23 0 14C.6 6 4.6 .4 13 .4Z',()=>F('M14.3 8.4C16.6 5.4 23.8 6 23.8 11.8C23.8 14.6 22 16.8 20.6 18.6C23.6 23 21.6 30.4 14 30.4C6.4 30.4 4.6 23 7.8 18.6C6.4 16.8 4.8 14.6 4.8 11.8C4.8 6 12 5.4 14.3 8.4Z','#fff'));
  wing('M1-2C-3-1-7.4 7-6.6 13.4C-2.4 13 2.6 8 2.6 3Z',c,()=>S('M-4.8 9.6Q-2.6 8-1.2 5',D,1.1));ir='#1f54a8';ih='#7cc4ff';
  T('M5.2 19.6L3 27',ac,3.6);S('M2.4 25.6L5 26.4','#fff',1.4);T('M2.4 18.4Q13 23.4 24 18.4',ac,3.2);ctx.lineCap='butt';ctx.setLineDash([1.8,3.4]);S('M2.4 18.4Q13 23.4 24 18.4','#fff',3.2);ctx.setLineDash([]);ctx.lineCap='round';
  E(9.2,10.6,2.5,3.4);E(19.4,10.6,2.5,3.4);bk(6.6,14.8,22);if(mu())O('M11.2 14.6Q14.3 22.6 17.4 14.6Z','#a83c14');O('M10.8 13.6Q14.3 10.8 17.8 13.6Q14.3 18 10.8 13.6Z',OR);S('M12.8 13Q13.8 12.2 15 12.4','#ffd08a',1);
  T('M10.4 5.4Q5 3.6-1.6-.6',"#ffd23f",1.7);T('M18.2 5.4Q23 3.6 28.4-.6',"#ffd23f",1.7);S('M4 3.4Q1 3.6-1.4 2.8M24 3.4Q26 3.6 28.2 2.8',"#ffd23f",1.5)},
 /* Drache: Flughäute, Zackenkamm, Bauchplatten, spuckt ab und zu Feuer */
 ()=>{const m=ac==='#ffd23f'?'#ffb84d':'#ff7a5c',f=PS?.05+PS.tt*.16:Math.sin(t*(on?3:15))*(on?.12:.4);
  mi(()=>ro(5,17,-f,()=>{O('M5 20C2 12-2 6-9.4 2.6C-8.6 6-9.4 8.4-11 10.4C-8.4 11.4-8 13.6-9 16.4C-6 16.4-4.6 18.4-4 21.4C-1.6 20 2 20 5 20Z',m);S('M5 19L-9.2 3M4 19.4L-10.4 10.4M4 20L-8.6 16.2',D,1.6)}));
  ro(3,28,PS?tw():Math.sin(t*3)*.12,()=>{T('M6 29.4C1 34.6-5.4 35.4-8 31.6',c,4);O('M-10.4 23.6Q-5 27.4-5.4 31.4Q-8.2 33.4-11 31.6Q-12.2 27.6-10.4 23.6Z','#ffd23f')});
  leg(D,5.6);foot(c,5.2,2.8,(x,y)=>{for(const j of[-2.4,0,2.4])e(x+j,y+1,.95,1.15,CR)});arm(c,c);
  mi(()=>{O('M1.6 7C-2.4 2-2.4-5 1.8-9.6C2.6-4.6 5.6-1.6 10 1Z',CR);S('M.6 1.4L4.4-1M-.2-2.6L2.6-4','#d8b98a',1.2)});
  if(nh)O('M7.6 2.4L9.4-3.4L12-1L13.8-6.4L16-1L18.4-3.4L19.6 2.4Z','#ffd23f');
  B(KZ,()=>{F('M7 34C5.8 27 8 22 14 22C20 22 22.2 27 21 34Z',CR);S('M7.4 25.6Q14 27.8 20.8 25.6M6.8 29Q14 31.4 21.4 29',sh(CR),1.1);e(2.6,15.6,1.3,1.1,D);e(4.6,18,.9,.8,D);e(23.8,4.4,1.3,1,D)},20.8);
  for(const x of[8.4,19.8])if(bl)lid(x,10,3);else{e(x,9.8,4.2,4.7,I);e(x,9.8,3.1,3.6,'#f08a1a');e(x,10.8,2.8,2.6,'#ffe45c');e(x+.5,9.9,1.2,pa?1.5:3,I);e(x-.9,8.2,1.05,1.05,'#fff')}
  if(!bl)S('M4.8 5.2L11 7M23.4 5.2L17.4 7',I,2);
  e(15,17,9.1,5.5,OL);e(15,17,8,4.4,c);e(15.2,16.5,7.4,3.7,mix(rg(c),[255,255,255],.24));e(16,14.4,4.4,1.1,'#ffffff40');e(12.6,14.9,1,.8,I);e(18,14.9,1,.8,I);mu()?MO(15.2,17.8,5.2,4.6):S('M8.6 17.6Q15 21.8 21.6 17.4',I,1.3);F('M18 19.2L20.8 18.1L19.9 21.6Z','#fff');F('M9.6 18.3L12 19.4L10.4 21.4Z','#fff');
  const u=(t+i*1.7)%5;if(u<.8&&u>0){const l=u/.8*9,z=Math.sin(t*50)*1.2;ctx.save();ctx.translate(24,17.6);ctx.fillStyle='#ff6a1f';ctx.beginPath();ctx.moveTo(0,-2.8);ctx.lineTo(3+l,z);ctx.lineTo(0,2.8);ctx.fill();ctx.fillStyle='#ffe45c';ctx.beginPath();ctx.moveTo(0,-1.5);ctx.lineTo(2+l*.6,z);ctx.lineTo(0,1.5);ctx.fill();ctx.restore()}},
 /* Einhorn: Regenbogenmähne, goldenes Horn und Hufe */
 ()=>{const r=['#ff5fa8','#ffb03a','#fff06a','#5fe39a','#55b4ff','#a884ff'],
   zo=(a,w)=>{for(const s of a)S(s,OL,w+2.3);a.forEach((s,k)=>S(s,G(r[k+(w<3.7?2:0)]),w))};
  ro(3,27,PS?tw()*1.4:Math.sin(t*3.4)*.12,()=>zo(['M5 25C-2 23-8 26-7.6 33','M5 27.4C0 26-4.8 28.6-4.6 34','M5 30C2 29-1.6 31-1.6 34.6'],3.4));
  ro(8,4,PS?PS.tt*.05-PS.ea*.4:Math.sin(t*2.6)*.05,()=>zo(['M12-.6C2-6-9-1-7.4 10C-7 14-8.4 16-8.8 18.6','M12 2C3-2-5.6 3-4 12.4C-3.6 16-4.8 18-5 20.4','M12 4.6C5 2-2.2 6-.6 14.4C-.4 18-1.4 20-1.4 22','M12 8C6 6 1 10 2 18'],3.8));
  leg(D);foot('#ffd23f',4.4,2.8);arm(c,'#ffd23f');ir='#6a2bd0';ih='#d59bff';
  O('M19.6 5L24.6-6.6Q25.6-7.6 26-6L26.2 8Z',c);F('M22 3.6L24.4-2.6L24.6 5Z','#ff9cc7');
  B(KZ,()=>e(13.8,30,6.6,6.4,L),20.8);
  O('M12.2 3.6L16.6-15L19.4 3.4Q15.8 5 12.2 3.6Z','#ffd23f');S('M14.2-2.4L18-.4M15.2-6.6L17.6-5','#d98a12',1.4);S('M14 2.4L16.2-8','#fff3a6',.9);
  O('M12.6 3.4C7 .4 2.4 3.4 1.8 8.6C5 7 6.4 7.8 7.4 9.6C8.8 7 11 5.4 14 5Z',r[0]);S('M4.6 5.6Q7.6 3.6 11 4.4','#ffb0d4',1.3);
  E(9,11.6,2.9,3.9);E(20,11.6,2.9,3.9);if(!bl)S('M6.4 9.4L4 8M6 11.4L3.4 11M22.8 9.4L25 8M23.2 11.4L25.6 11',LN,1.2);
  e(14.8,18.2,6.6,3.8,D);e(14.9,17.9,6.4,3.6,L);e(12.6,17.2,.9,.8,I);e(17,17.2,.9,.8,I);sm(14.8,18.8,4,I);bk(5,15.8,23.4);
  for(let k=0;k<(PS?0:3);k++){const a=t*1.8+k*2.1;st(13+Math.cos(a)*19,12+Math.sin(a*1.3)*19,2.6+Math.sin(t*6+k)*1.3,'#fff')}},
 /* Kaktus: wohnt im Blumentopf */
 ()=>{const b=PS?0:mv?Math.sin(t*18)*1.4:Math.sin(t*2)*.5,sp='#fff8dc';if(PS)leg('#8a4526',4.6);foot('#8a4526',4.6,2.8);
  const bl2=(x,y,s,a)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(a);for(let k=0;k<5;k++)o(Math.cos(k*1.2566)*3,Math.sin(k*1.2566)*3,2,2,'#ff6fb5');for(let k=0;k<5;k++)e(Math.cos(k*1.2566)*3,Math.sin(k*1.2566)*3,2,2,'#ff6fb5');e(0,0,2,2,'#ffe14a');ctx.restore()};
  for(const k of[0,1]){let up=Y[k]<13?-5:0;if(PS){const[x,y]=PS.h[k];if(Math.abs(x-(k?20:6))>18){LT.push(()=>{const p=`M${k?20:6} 20Q${k?30:-4} 21 ${x} ${y}`;S(p,OL,8.3);S(p,G(c),6);o(x,y,4.8,4.5,c);S(`M${x+3} ${y-3.6}L${x+4.6} ${y-5.6}M${x-1} ${y-4.4}V${y-6.6}M${x+4.4} ${y}H${x+6.8}`,sp,1.2)});continue}up=Math.max(-8,Math.min(2.5,(y-24.4)*.34))}ctx.save();if(k){ctx.translate(26,0);ctx.scale(-1,1)}ctx.translate(0,(k?b:-b)+up);T(k?'M5 15H0Q-5 15-5 10V7':'M5 18H0Q-5 18-5 13V8.4',c,5.8);S(k?'M-6.4 9.6V10.6Q-6 14-3 15.6':'M-6.4 11V13.4Q-6 17-3 18.6',D,1.4);S(k?'M-7.6 7L-9.4 6M-7.8 11L-9.8 11.4':'M-7.6 9L-9.4 8M-7.8 14L-9.8 14.4',sp,1.1);if(!k)bl2(-5,5,.72,Math.sin(t*3)*.2);ctx.restore()}
  B('M13 0C21 0 24.4 5 24.4 12V28H1.6V12C1.6 5 5 0 13 0Z',()=>{S('M6 4Q4.6 9 4.8 24M20.6 4Q22 9 21.8 24M13.4 0V5',D,1.6)});
  S('M2.8 8.6L4.8 9.8M23.2 7.6L21.4 9M3 15.6L4.8 14.6M23.4 15.4L21.6 14.4M9.4 2.4L10.2 4.2M17 2.4L16.4 4.2',sp,1.2);if(nh)bl2(18.4,-1.6,1,Math.sin(t*2)*.15);
  O('M2 25H24L22.2 32Q22 33.4 20.4 33.4H5.6Q4 33.4 3.8 32Z','#c9602c');F('M7 26H23.4L22 31.4H9Q7 29 7 26Z','#e07b3e');O('M.4 21.4H25.6Q27.2 21.4 27 23L26.7 24.6Q26.4 26 25 26H1Q-.4 26-.7 24.6L-1 23Q-1.2 21.4 .4 21.4Z','#e88a4a');S('M2 23H9','#ffc08a',1.3);
  ir='#1f6a48';ih='#7fe0a0';E(9,10.6,2.7,3.7);E(19.2,10.6,2.6,3.6);bk(5.4,15,22.6);sm(14.1,14.6,5.4)},
 /* Krake: großer Kopf, wellige Arme mit Saugnäpfen */
 ()=>{const ar=(x,y,a,b,x2,y2,w)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(a,b,x2,y2);ctx.strokeStyle=OL;ctx.lineWidth=w+2.3;ctx.stroke();return()=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(a,b,x2,y2);ctx.strokeStyle=G(c);ctx.lineWidth=w;ctx.stroke()}};
  if(PS)for(const k of[0,1]){const f=()=>{const[a,b]=PS.h[k],s=k?1:-1,z=Math.min(1.5,PS.hs[k]);ar(k?22:4,19.6,(k?22:4)+(a-(k?22:4))*.55,b>19?27:22,a+s*1.4,b,5*z)();e(a-s*1.2,b+.4,1,1,L);if(z>1.2){o(a+s*2,b,4.8,4.5,c);e(a+s*2,b+1,1.3,1.2,L)}};PS.fr[k]?LT.push(f):f()}
  else for(const k of[0,1]){const s=k?1:-1,x=k?22:4,w=Math.sin(t*(mv?12:3.5)+k*2)*2.4,u=Y[k]<13?-1:1;ar(x,19,x+s*9,u<0?20:27+w,x+s*11,(u<0?4:17)+w,4.8)();e(x+s*9.4,(u<0?10:21)+w,1,1,L);e(x+s*10.6,(u<0?6.4:18)+w,.9,.9,L)}
  if(PS)for(const k of[0,3,1,2]){const f=PS.f[k&1],r=k&1?18.2:7.4,q=PS.Mi.transformPoint({x:3.6+k*6.2+(k<2?-1:1)*(k%3?1:3.4)+(f[0]-r)*.55,y:34.4-(35.2-f[1])*.8}),x=3.6+k*6.2;ar(x,25,x+(q.x-x)*.2,31.5,q.x,q.y,5.4)();e((x+q.x)/2,30,1.1,1.1,L)}
  else for(const k of[0,3,1,2]){const x=3.6+k*6.2,s=k<2?-1:1,w=Math.sin(t*(mv?9:4)+k*1.4)*(on?1.6:3),n=k%3?1:1.7;ar(x,25,x+w,33,x+s*2.6*n+w*.6,34.4-Math.abs(w)*.3,5.4)();e(x+w*.4,29.6,1.1,1.1,L);e(x+s*n+w*.6,32.6,1,1,L)}
  B('M13-1.6C23.4-1.6 29.4 4.4 28.8 12C28.4 17.6 24.6 19.6 24 23.4C23.6 27.4 21 28.6 18.6 27.4C16.6 29.4 14.4 29 13 27.4C11.6 29 9.4 29.4 7.4 27.4C5 28.6 2.4 27.4 2 23.4C1.4 19.6-2.4 17.6-2.8 12C-3.4 4.4 2.6-1.6 13-1.6Z',()=>{e(22.6,3.6,2.4,1.8,L);e(26,8,1.4,1.4,L);e(1.4,16,1.6,1.4,L);e(6,25,1.4,1.1,L)});
  W(8.4,11.4,5.2,2.3,'#3fd0ff');W(20.2,11.8,3.9,1.7,'#3fd0ff');if(!PS||!PS.br)S('M4.2 4.4Q8 2.6 11.6 4.6M17.4 6.2Q20.6 5 23.4 6.6',LN,1.6);bk(4.6,18.2,23.4);
  if(mu())MO(14,18.8,4.2,5.4);else if(pa)e(14,20.6,2.2,2.4,I);else{S('M9.6 19.4Q12 22.4 14 20Q16 22.6 19 18.8',LN,1.5)}},
 /* Frosch: Glubschaugen, Riesengrinsen, fängt Fliegen */
 ()=>{const h=p0.nb?9:(t+i*.9)%4.2,u=h<.62?Math.sin(h/.62*Math.PI):0,fx=Math.cos(t*2.1)*2.4,fy=Math.sin(t*3.7)*2,FX=30+fx*.6,FY=9+fy;
  leg(D,5.4);(PS?f=>bod(()=>[1,0].forEach(k=>f(PS.f[k],k))):f=>ft.forEach(f))((q,k)=>{ctx.save();ctx.translate(q[0]+(k?1.8:-1.8),q[1]);if(PS)ctx.rotate(q[2]);O('M-5 1.6C-5.6-1-3-3 0-3C3-3 5.6-1 5 1.6Q4.4 3.2 2.6 2.2Q1.4 3.8 0 2.6Q-1.4 3.8-2.6 2.2Q-4.4 3.2-5 1.6Z',c);S('M-1.7 .2L-2 1.4M1.7 .2L2 1.4',D,1);ctx.restore()});arm(c);
  mi(()=>o(5.4,4.6,5.9,5.9,c));
  B('M13 4C23 4 30 9.4 29.6 16C29.2 20.6 26.4 22 25 23C27.6 28 25.6 32.5 19 32.5H7C.4 32.5-1.6 28 1 23C-.4 22-3.2 20.6-3.6 16C-4 9.4 3 4 13 4Z',()=>{e(13.8,29.6,9,7.8,sh(CR));e(14,30,8.4,7.4,CR);e(1.4,13.6,1.7,1.3,D);e(3.6,10.8,.9,.8,D);e(26,12.4,1.5,1.2,D);e(23.8,9.8,.9,.8,D)},22.8);
  for(const x of[5.8,20.8]){if(u||bl){e(x,4.8,5.2,5.2,OL);e(x,4.8,4.3,4.3,c);if(PS&&PS.eye!=='zu'){lid(x+.6,5,3.1);continue}S(`M${x-3} 5.6Q${x} 2.4 ${x+3} 5.6`,LN,1.6)}else{W(x,4.8,4.3,2.3,'#ffd23f');F(`M${x-4.6} 3.4A4.8 4.8 0 0 1 ${x+4.6} 3.4Q${x} 1.8 ${x-4.6} 3.4Z`,c);S(`M${x-4.4} 3.5Q${x} 1.9 ${x+4.4} 3.5`,OL,1.1)}}
  e(12.6,11.6,.8,.6,I);e(16,11.6,.8,.6,I);bk(2.6,17.4,25.6);
  if(mu()&&PS.mo!=='froh')MO(14.4,16.4,PS.mo==='biss'?6:5.4,PS.mo==='biss'?5:6.4);else if(pa||u||mu()){O('M6.4 15.6Q14.4 17.6 22.4 15.6Q21.6 23.4 14.4 23.4Q7.2 23.4 6.4 15.6Z','#7a1840');if(!u)e(14.4,21.2,3.6,1.6,'#ff6d9c')}
  else S('M2.8 14.8Q3.4 16.8 5.2 17.2Q14.2 22.4 23.2 17.2Q25 16.8 25.6 14.8',LN,1.5);
  /* Fliege summt, Zunge schnellt im Bogen hin und zieht sie rein */
  const X=15+(FX-15)*u,Z=19.6+(FY-19.6)*u,fl=(x,y)=>{const f=Math.sin(t*60)*.5;e(x-1.3,y-1.6,1.8,.95,'#eaf6ffd0',.7+f);e(x+1.3,y-1.6,1.8,.95,'#eaf6ffd0',-.7-f);e(x,y,1.7,1.35,I);e(x+.9,y-.3,.55,.55,'#ff5a5a')};
  if(u){const q=(a,w)=>{ctx.strokeStyle=a;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(14.6,20.4);ctx.quadraticCurveTo(14.6+(X-14.6)*.7,21.4,X,Z);ctx.stroke()};q(OL,5);e(X,Z,3.5,3.2,OL);q('#ff6d9c',2.8);e(X,Z,2.4,2.1,'#ff6d9c');q('#ffa3c4',.9);e(X-.6,Z-.8,.9,.6,'#ffd0e0')}
  if(!p0.nb&&(h>2.6||h<.31))fl(FX,FY);else if(u&&h>=.31)fl(X,Z)},
 /* Mumie: Bänder über der Farbe, loses Ende flattert, Augen leuchten aus dem Spalt */
 ()=>{const m='#f5ebcf',m2='#cbb98f',z=PS?PS.tt*.2:Math.sin(t*4)*.16;
  ro(3,24,z,()=>{T('M6 29C1 28.6-2.6 33.6-8.6 31.4',m,2.8);S('M2 30Q-3 34-8 32.4',m2,.9)});ro(4,4,-z,()=>T('M7 3C1 1-2 5-7.6 2.4',m,2.8));
  leg(D,5.6);foot(m,4.6,2.8,(x,y)=>e(x,y-.2,1,2.2,m2));
  arm(c,m,5);
  B('M13 0C21 0 26 4.6 26 11.6C26 15.6 25 18 24.6 20.4C26.4 26 25 32.5 19 32.5H7C1 32.5-.4 26 1.4 20.4C1 18 0 15.6 0 11.6C0 4.6 5 0 13 0Z',()=>{for(const s of['M-2 4.8L28 3','M-2 .6L28 5','M-2 16.4L28 19','M-2 26.4L28 21.4','M-2 31.6L28 30.4']){S(s,K2.s,4.6);S(s,m2,3.5);ctx.save();ctx.translate(0,-.45);S(s,m,2.7);ctx.restore()}});
  F('M.4 8.4Q8 5.6 14 6.6Q20 6 25.8 8L25.4 14.6Q20 17.4 13 16.2Q6 17.4 .8 15Z',I);
  for(const[x,r]of[[9,3.4],[19.4,2.5]])if(bl&&PS&&PS.eye!=='zu'){const l=LN;LN='#ffe45c';lid(x,11.4,r*.95);LN=l}else if(bl)F(`M${x-r} 11h${r*2}v1.2h-${r*2}Z`,'#ffe45c');else{e(x,11.6,r+1.1,r+1.1,'#ffb02e50');e(x,11.6,r,pa?r*1.2:r,'#ffa826');e(x,12.1,r*.88,r*.8,'#ffe866');const l=x+.7+Math.sin(t*1.7)*.6;e(l,11.8,r*.46,r*.5,I);e(l-r*.2,11.2,r*.2,r*.2,'#fff')}
  if(PS&&PS.br){F('M4 5.6L14 9.4V5Z',m);F('M24 5.6L14.6 9.4V5Z',m);S('M4.4 6.4L13.6 9.8M23.8 6.4L15 9.8',m2,1.3)}},
 /* Meerjungfrau: wallendes Haar mit Seestern, Muscheltop, Schuppenschwanz statt Beine */
 ()=>{const q=PS?PS.tt*.13:(mv?sw*.2:Math.sin(t*2.4+i)*.07);
  ro(13,3,PS?PS.tt*.035:Math.sin(t*2+i)*.02,()=>{O('M13-1.8C22-1.8 27 3.4 27.4 10.4C27.8 14.4 32 16 31.4 21.4C31 25.4 27.4 28.4 23.4 27.6C24.6 25.6 23 24 21 22H5C3 24 1.4 25.6 2.6 27.6C-1.4 28.4-5 25.4-5.4 21.4C-6 16-1.8 14.4-1.4 10.4C-1 3.4 4-1.8 13-1.8Z',c);S('M.4 14C-.6 17-3 18.4-2.6 22M25.6 14C26.6 17 29 18.4 28.6 22',D,1.5)});
  ro(13,25,q,()=>{ro(13,32,q*(mv?.7:1.4),()=>{O('M13 31.4C8.6 29.6 1.6 31.4-.6 37.4C4.4 38.6 10 38 13 35C16 38 21.6 38.6 26.6 37.4C24.4 31.4 17.4 29.6 13 31.4Z',L);S('M10.4 33.4Q6 33.4 3 36M15.6 33.4Q20 33.4 23 36',D,1.2)});
   O('M5.4 23H20.6C22.6 28.6 18.4 31 16 34H10C7.6 31 3.4 28.6 5.4 23Z',c);S('M6.8 26.4q2 2.2 4.1 0q2 2.2 4.1 0q2 2.2 4.1 0M8.8 29.4q2 2.2 4.1 0q2 2.2 4.1 0M11 32.2q2 1.8 4 0',D,1.2)});
  arm(HA,'#ffd9bc',3.6);
  O('M8 17H18C19.4 19.6 20.4 22 20.8 24.4Q13 27.4 5.2 24.4C5.6 22 6.6 19.6 8 17Z',HA);
  O('M6.6 20.4Q13 18.4 19.4 20.4L20 22.6Q18.6 24.6 16.6 23.4Q14.8 25.2 13 23.6Q11.2 25.2 9.4 23.4Q7.4 24.6 6 22.6Z','#a874ff');
  kopf();ir='#0b6f8f';ih='#6fe6ff';wimp();
  O('M13-1.8C21-1.8 26 3 26 11.4C24.6 8.6 22.6 6.6 19.6 5C15.4 8.4 8.6 9 3.4 8.4C1.6 9.4 .4 10.4-1.2 12C-1.4 3.4 5-1.8 13-1.8Z',c);S('M4.4 5.4Q7.6 1.2 12.4 .8M15 3.4Q18 1.6 21.4 3.4',GL,1.4);
  ctx.save();ctx.translate(21.6,3.6);ctx.rotate(.3);O('M0-4.4L1.4-1.6L4.4-1.2L2.2 1L2.8 4L0 2.6L-2.8 4L-2.2 1L-4.4-1.2L-1.4-1.6Z','#ff9a3c');e(0,0,.7,.7,'#ffe0a8');ctx.restore()},
 /* Fee: Libellenflügel, Haarknoten, Blütenkleid, Zauberstab */
 ()=>{const f=PS?PS.tt*.13:Math.sin(t*(on?5:26))*(on?.07:.15);
  mi(()=>ro(5,20,f,()=>{ctx.translate(5,0);ctx.scale(.83,1);ctx.translate(-5,0);O('M6 21C-1 20-8 25-7.6 31.4C-2 33.4 4 28.6 6 21Z','#bfeaff');O('M6 21C5 10-1 1-9.4 1.4C-13 8-6.4 19.4 6 21Z','#dcf6ff');S('M4 19.4C1 13-3 8-7.6 4.6M4.4 21.6C.6 23.4-3 26-5.4 29.4M1.6 15.4L-6.4 11.4',"#8fcdf5",1.1)}));
  mi(()=>{o(2.8,-1.4,4.4,4.4,c);S('M.8-2.6Q2.6-4.6 4.8-3',D,1.2)});
  O('M13-1C22-1 26 4 25.8 10.6C25.6 15.6 24 18.6 21 20.6H5C2 18.6 .4 15.6 .2 10.6C0 4 4-1 13-1Z',D);
  leg(HA,3.4);foot(c,4.2,2.6,(x,y)=>e(x,y-1.6,1.3,1.1,'#fff'));
  const[a,b]=hand(1),u=PS?PS.fr[1]?.75:.1:Y[1]>13?.09:-.02;ro(a,b,u,()=>{S(`M${a} ${b+2.6}V${b-10}`,OL,3.7);S(`M${a} ${b+2.6}V${b-10}`,'#fff3dc',1.5)});
  const X=a+Math.sin(u)*11.6,Z=b-Math.cos(u)*11.6;ctx.save();ctx.translate(X,Z);ctx.rotate(Math.sin(t*3)*.2);PS||e(0,0,5.4,5.4,'#ffe14a40');O('M0-4.6L1.4-1.6L4.6-1.2L2.2 1L2.9 4.2L0 2.6L-2.9 4.2L-2.2 1L-4.6-1.2L-1.4-1.6Z','#ffe14a');ctx.restore();
  arm(HA,'#ffd9bc',3.6);mi(()=>o(5.6,20.2,2.9,2.5,c));
  O('M8.4 18H17.6C18.6 22 21 25.4 24 28.6Q22 32.6 18.6 30.4Q16 33.8 13 31.2Q10 33.8 7.4 30.4Q4 32.6 2 28.6C5 25.4 7.4 22 8.4 18Z',c);S('M10.2 24.4Q9.2 27.4 7.4 29.4M15.8 24.4Q16.8 27.4 18.6 29.4M13 25V30',D,1.2);T('M8 22.8Q13 24.8 18 22.8',ac,1.6);
  kopf();ir='#2f7a3f';ih='#a6f07a';wimp();
  O('M13-1.4C20.6-1.4 25.4 3 25.4 11C23.6 9.6 22.2 7.6 21.6 5.6C19 8 16.4 8 14.4 5.4C11.4 8.6 7.6 8.8 5 7C4 9 2.4 10.6 .6 11.4C.4 3 5.4-1.4 13-1.4Z',c);S('M4.6 5Q7 1.6 11.4 1',GL,1.5);
  for(let k=0;k<(PS?0:2);k++){const z=(t*.5+k*.5)%1;st(X-2+Math.sin(k*4+t)*4,Z+z*12,2.4*(1-z)+.2,'#fff6c0')}},
 /* Axolotl: Federkiemen, breites Lächeln, Flossenschwanz */
 ()=>{const g='#ff5c93',g2='#ffa9c6',q=PS?PS.ea*.7+PS.tt*.05:Math.sin(t*2.6+i)*.07+(mv?sw*.06:0);
  ro(3,29,PS?tw():Math.sin(t*3)*.12,()=>{O('M6 25C0 24-4 18-9.6 18.4C-12 24-9 32.6 5 32.6Z',L);O('M6 27C0 27-4 24-7.4 21.8C-7.6 27 -2 31.8 6 31.6Z',c)});
  mi(()=>{ctx.save();ctx.translate(3,0);ctx.scale(.84,1);ctx.translate(-3,0);for(const[n,s,z]of[[0,'M3 14Q-3 15-7.6 17','M-2.4 15L-3.4 18M-5 16L-6.4 18.6M-2.6 14.6L-3 12.2M-5.4 15.8L-6.4 13.2'],[1,'M2 9.4Q-4 9-9 7','M-2.8 9L-3.8 11.8M-6 8.2L-7.4 10.6M-2.8 8.8L-2.4 6M-5.8 8L-5.8 5.2'],[2,'M4.4 5Q0 1-3.6-4.6','M1 1.8L-2 2.2M-1.2-1L-4.4-.8M1.2 1.8L2-1M-1-1.2L-.4-4']])ro(4,9,q*(n+1)*.6,()=>{S(z,OL,3.7);T(s,g,3.2);S(z,g2,1.5)});ctx.restore()});
  leg(D);foot(c,4.6,2.7,(x,y)=>{for(const j of[-2,0,2])e(x+j,y+1,.8,1,g2)});arm(c);ir='#5a1e78';ih='#d79bff';
  B('M13 1C23 1 28.6 5.4 28.4 11.6C28.2 16.6 25.4 19 23.6 20.8C25.8 25.6 25 32.5 19 32.5H7C1 32.5 .2 25.6 2.4 20.8C.6 19-2.2 16.6-2.4 11.6C-2.6 5.4 3 1 13 1Z',()=>{e(13.8,29,7.2,7,L);e(6.6,4.6,1.1,.9,D);e(9.6,3.4,.8,.7,D);e(22,5,1.2,1,D);e(19.2,3.6,.8,.7,D)},21);
  E(6.4,11,2.5,3.2);E(21.8,11,2.5,3.2);bk(3.6,15.6,24.8);
  if(mu())MO(14.1,14.6,5,6);else if(pa)e(14.1,16,2.4,2.4,I);else{S('M8.8 14.2Q14.1 19.4 19.4 14.2',LN,1.5);F('M12 16.6Q14.1 17.4 16.2 16.6Q15.8 19 14.1 19Q12.4 19 12 16.6Z',g)}},
 /* Panda: weißes Fell, Flecken in Spielerfarbe, Bambus in der Hand */
 ()=>{const m=rg(c),f=Math.min(...m)>200?'#4b4566':c,f2=sh(f),wf='#f7f4ff';
  leg(f2,6);foot(f,5.2,3,(x,y)=>{e(x,y+.7,1.6,1.1,'#ffc3d6');for(const j of[-2.4,0,2.4])e(x+j,y-1.1,.7,.7,'#ffc3d6')});
  mi(()=>{o(2.4,1.8,4.8,4.8,f);e(2.9,2.6,2.4,2.4,f2)});
  const[a,b]=hand(1),u=PS?PS.fr[1]?.75:.08:Y[1]>13?.05:-.03;ro(a,b,u,()=>{T(`M${a} ${b+5}V${b-11}`,'#6cc644',2.8);S(`M${a-1.6} ${b-3.6}H${a+1.6}M${a-1.6} ${b-8}H${a+1.6}`,'#3b8a2a',1.2);O(`M${a} ${b-10}Q${a+1} ${b-15} ${a+4.2} ${b-15.4}Q${a+4.4} ${b-11} ${a} ${b-10}Z`,'#8fe05a');O(`M${a} ${b-8.6}Q${a-5} ${b-9} ${a-5.4} ${b-13}Q${a-1} ${b-13} ${a} ${b-8.6}Z`,'#8fe05a')});
  arm(f,0,5.6);
  B('M13 0C21.4 0 26.4 4.6 26.6 11C26.8 14.4 26 17 24.8 18.6C28.8 23.6 27.6 32.5 20 32.5H6C-1.6 32.5-2.8 23.6 1.2 18.6C0 17-.8 14.4-.6 11C-.4 4.6 4.6 0 13 0Z',()=>{F('M-6-4H32V36H-6Z',wf);F('M-4 18.4Q13 24.4 30 18.4V24.6Q13 29 -4 24.6Z',f);e(13.8,31.4,8,5.6,'#ffffff')},19.4);
  ro(8.4,11,.5,()=>e(8.4,11.4,4.1,5.2,f));ro(20,11,-.5,()=>e(20,11.4,4.1,5.2,f));
  for(const x of[8.8,19.6])if(bl&&PS&&PS.eye!=='zu'){const l=LN;LN='#fff';lid(x,11,2.7);LN=l}else if(bl)S(`M${x-2.4} 11Q${x} 13 ${x+2.4} 11`,'#fff',1.6);else{if(PS)EY.push([x,10.6]);e(x,11,2.7,pa?3.6:3.2,'#fff');e(x+.2,11.2,2.1,2.6,I);e(x-.5,10,.9,.95,'#fff');e(x+.9,12.4,.5,.5,'#fff')}
  O('M12.2 14.8Q14.2 13.8 16.2 14.8Q15.8 16.8 14.2 17Q12.6 16.8 12.2 14.8Z',I);e(13.6,15,.7,.4,'#fff');wm(14.2,17.4);bk(4.4,16.2,24)},
 /* Schmetterling: große gemusterte Flügel, Fühler, Ringelbauch */
 ()=>{const z=PS?.7+PS.tt*.1:on?(mv?.68+Math.sin(t*14)*.12:.76+Math.sin(t*3+i)*.04):.64+Math.sin(t*24)*.16;
  mi(()=>{ctx.save();ctx.translate(6,18);ctx.scale(z,1);
   O('M0 0C-8-1-16.4 3-15 9.6C-13.8 15.6-6 16.4-3 11.6C-1 8.4 0 4 0 0Z',c);F('M-1.6 2C-8 1.4-13.4 4.4-12.6 8.8C-11.6 13-6.4 13.2-4.2 9.8C-2.6 7.2-1.6 4.6-1.6 2Z',ac);e(-8.4,7.6,2.3,2.3,'#fff');
   O('M0 1C-1-10-6-24.6-14-24.4C-20.6-23.4-19.4-6.4-13.8-1.6C-10 1.4-4 2 0 1Z',c);F('M-3-2.6C-4.4-11-8-20.6-13-20.8C-17-19.6-16-7-12-3.8C-9.4-1.8-6-1.6-3-2.6Z',L);e(-11.8,-14.6,2.6,3.6,ac,-.2);e(-7.4,-5,1.6,1.8,'#fff',-.3);for(const[x,y]of[[-16.9,-13],[-16.4,-8],[-14.4,-3.8]])e(x,y,.8,.8,'#fff');ctx.restore()});
  mi(()=>ro(8,2,PS?PS.ea*1.2:Math.sin(t*3.4+i)*.07,()=>{T('M9 3C8.6-3 6-7 1.8-7.6',D,1.5);o(1.4,-7.4,1.9,1.9,ac)}));
  leg(D,3);foot(D,4,2.5);
  O('M8 17H18C20.6 21 20.8 28 17.6 31.4Q13 34 8.4 31.4C5.2 28 5.4 21 8 17Z','#fff0cf');ctx.save();ctx.clip(pt('M8 17H18C20.6 21 20.8 28 17.6 31.4Q13 34 8.4 31.4C5.2 28 5.4 21 8 17Z'));S('M4 23.4Q13 26.4 22 23.4M4 28.6Q13 31.6 22 28.6',D,2.5);ctx.restore();
  arm(D,L,2.8);
  B('M13 0C20.6 0 25 4.4 25 10.6C25 16.8 20 20.6 13 20.6C6 20.6 1 16.8 1 10.6C1 4.4 5.4 0 13 0Z');
  ir='#7a1f8f';ih='#ff9df0';E(8.8,10.8,2.8,3.8);E(19.2,10.8,2.8,3.8);if(!bl)S('M6 8.8L3.8 7.4M5.6 10.8L3.2 10.4M22 8.8L24.2 7.4M22.4 10.8L24.8 10.4',LN,1.2);bk(5,15,23);sm(14,15,4.8)},
 /* Hexe: Spitzhut (weicht einem anderen Hut), rotes Haar, Sternenkleid, Besen */
 ()=>{const hr=ac==='#ffd23f'?'#7450d6':'#ff7a35',d='#2f2450';
  O('M13-1C22.4-1 26.6 4 26.6 11C26.6 15.4 29 17.6 27.8 21.6C24.6 22.6 22.4 21.6 21 20H5C3.6 21.6 1.4 22.6-1.8 21.6C-3 17.6-.6 15.4-.6 11C-.6 4 3.6-1 13-1Z',hr);
  const[a,b]=hand(1),u=PS?PS.fr[1]?.8:.1:Y[1]>13?.07:-.02;ro(a,b,u,()=>{T(`M${a} ${b+9}V${b-8}`,'#a8672f',2.2);O(`M${a-1.8} ${b-7}H${a+1.8}C${a+4} ${b-10} ${a+4.4} ${b-14} ${a+3.6} ${b-18}L${a+1.4} ${b-16.4}L${a} ${b-18.8}L${a-1.4} ${b-16.4}L${a-3.6} ${b-18}C${a-4.4} ${b-14} ${a-4} ${b-10} ${a-1.8} ${b-7}Z`,'#ffcf5a');S(`M${a-1.2} ${b-10}L${a-1.8} ${b-14}M${a+1.2} ${b-10}L${a+1.8} ${b-14}`,'#c98a22',1);S(`M${a-2.2} ${b-8}H${a+2.2}`,ac,1.8)});
  leg('#fff',3.6);PS||ft.forEach((q,k)=>S(`M${q[0]-1.6} ${q[1]-3.4}H${q[0]+1.6}`,d,1.2));foot(d,4.4,2.6,(x,y)=>{e(x,y-1.2,1.3,1,'#ffd23f')});
  arm(c,HA,4.6);
  O('M8 17.6H18C19 22 21 26.4 23.4 31L20.6 30L18 32.4L15.4 30.4L13 32.8L10.6 30.4L8 32.4L5.4 30L2.6 31C5 26.4 7 22 8 17.6Z',c);T('M7 24.4Q13 26.6 19 24.4',d,2);o(13.2,25.4,1.7,1.7,'#ffd23f');st(8.6,28.4,1.9,'#fff3a6');st(17.4,28.6,1.9,'#fff3a6');
  kopf();ir='#3f7d1a';ih='#c4f56a';wimp();
  O('M13-1.2C20.6-1.2 25.4 3 25.4 11.6C23 10 20.6 7.8 19.8 5C16.4 8 9.4 8.8 6 5.4C5.4 8 3.4 10.4 .6 11.6C.4 3 5.4-1.2 13-1.2Z',hr);S('M4.4 5Q5.6 3 7.6 2.2',GL,1.4);
  if(nh){ro(13,2,-.07,()=>{O('M4.6 2C7-5 8.6-10.6 11.6-15.4C14-19 19.6-20 23.4-16.4C24.4-14.8 23-14 21.4-14.6C18.6-15.4 17.6-13.6 18.2-10.4C19-5.6 20.4-2 22 2Z',c);S('M9.6-3Q11-8.6 13.4-12.4',GL,1.5);O('M13-1C22-1 29.4 .6 29.4 3C29.4 5.4 22 6 13 6C4 6-3.4 5.4-3.4 3C-3.4 .6 4-1 13-1Z',c);
   O('M5.8-2.4Q13 .8 20.8-2.4L22 1.6Q13 4.6 4.6 1.6Z',d);O('M10.6-2.4H16V2.8H10.6Z','#ffd23f');F('M12.2-.8H14.4V1.2H12.2Z',d)})}},
 /* Dino (Dreihorn): Nackenschild mit Zacken, drei Hörner, Schnabel */
 ()=>{const m=ac==='#ffd23f'?'#ffc04a':'#ff9a4d';
  ro(3,28,PS?tw():Math.sin(t*3)*.1,()=>{O('M7 24C1 26-4 29.4-10.4 27C-9 33 0 35.4 8 32Z',c);S('M-5.4 28.4L-4.4 31.4M-1 27.6L0 31.6',D,1.4)});
  for(let k=0;k<7;k++){const w=-3.656+k*.695;o(13+Math.cos(w)*15.6,9.4+Math.sin(w)*15.2,3,3,m)}
  O('M13-6C23-6 29 1 28.8 9.6C28.6 15 25 19.4 20 20.6H6C1 19.4-2.6 15-2.8 9.6C-3 1 3-6 13-6Z',D);F('M13-3.6C21.4-3.6 26.4 2 26.2 9.4C26 14 23 17.6 19 18.6H7C3 17.6 0 14-.2 9.4C-.4 2 4.6-3.6 13-3.6Z',m);
  leg(D,5.8);foot(c,5.2,2.9,(x,y)=>{for(const j of[-2.5,0,2.5])e(x+j,y+1,1,1.2,CR)});arm(c,0,5.6);
  B('M13 2C19.8 2 23.6 5.6 23.8 11C24 15 23.6 17.6 23 20C26.2 25 25.4 32.5 19 32.5H7C.6 32.5-.2 25 3 20C2.4 17.6 2 15 2.2 11C2.4 5.6 6.2 2 13 2Z',()=>{F('M7 34C5.8 27.6 8.4 23.4 14 23.4C19.6 23.4 22 27.6 21 34Z',CR);S('M7.6 27Q14 29 20.4 27M7.2 30.4Q14 32.4 20.8 30.4',sh(CR),1.1);e(3.4,25,1.1,1.4,D);e(23.4,27,1,1.4,D)},21.6);
  O('M4.6 6.4C2.4 2.6 1.6-3 3.2-8.4C6-5.4 8.4-1.4 9.8 3.6Z',CR);O('M21.4 6.4C23.6 2.6 24.4-3 22.8-8.4C20-5.4 17.6-1.4 16.2 3.6Z',CR);S('M3.8-1.4L6-2.6M22.2-1.4L20-2.6',"#d8b98a",1.2);
  ir='#8a4a10';ih='#ffc860';E(7.4,11,2.5,3.4);E(20.8,11,2.5,3.4);bk(4.8,16,23.2);
  O('M14.2 13C19 13 21.8 15.2 21.4 18C21 21 17.6 22.4 14.2 22.4C10.8 22.4 7.4 21 7 18C6.6 15.2 9.4 13 14.2 13Z',L);O('M12.2 15.4C12.4 13 13 11.2 14.6 9.6C15.8 11.2 16.4 13 16.2 15.4Q14.2 16.4 12.2 15.4Z',CR);e(10.2,16.8,.8,.7,I);e(18.2,16.8,.8,.7,I);if(mu())MO(14.2,18,4.6,4.8);else if(pa)e(14.2,19.8,2,1.6,I);else S('M10.4 18.8Q14.2 21.4 18 18.8',I,1.4)},
 /* Schildkröte: Panzer mit Randschilden hinter dem Körper, Bauchplatte */
 ()=>{const r='#c98a3f',r2='#8a5426',P='M13 3C26 3 34.4 11.6 34 21C33.6 29.6 25 33.8 13 33.8C1 33.8-7.6 29.6-8 21C-8.4 11.6 0 3 13 3Z';
  ro(4,31,PS?PS.tt*.14:Math.sin(t*4)*.14,()=>O('M5 29L-6.4 34.4L5 33.4Z',c));leg(D,5.6);foot(c,5.2,2.9,(x,y)=>{for(const j of[-2.4,0,2.4])e(x+j,y+1,.9,1.1,CR)});
  O(P,r2);F('M13 5.8C24 5.8 31 12.8 30.8 20.6C30.4 27.4 23.4 31 13 31C2.6 31-4.4 27.4-4.8 20.6C-5 12.8 2 5.8 13 5.8Z',r);S('M-7.6 18.6L-4.4 19M-5.6 11.8L-2.6 13.4M-1.6 6.8L.6 9.2M33.6 18.6L30.4 19M31.6 11.8L28.6 13.4M27.6 6.8L25.4 9.2M-6 26.6L-3 25M32 26.6L29 25',OL,1.2);S('M-4 19.6L3 17L1 10.4M30 19.6L23 17L25 10.4',r2,1.5);
  arm(c,0,5.6);
  O('M13 17C20 17 22.6 20.4 22.6 25C22.6 30 19.4 32.6 13 32.6C6.6 32.6 3.4 30 3.4 25C3.4 20.4 6 17 13 17Z','#ffe9b0');S('M13.4 20V32M4.2 24.4Q13 26.4 21.8 24.4M5.4 29Q13 30.8 20.6 29','#d9a95e',1.3);
  B('M13-1C20.8-1 25 3.6 25 9.8C25 16.6 20.6 20.8 13 20.8C5.4 20.8 1 16.6 1 9.8C1 3.6 5.2-1 13-1Z',()=>{e(4.4,3.6,1.6,1.3,D);e(8,1.4,1,.8,D);e(22.4,4.4,1.5,1.2,D);e(19.4,1.4,.9,.8,D)});
  ir='#1f6a48';ih='#8ff0b0';W(8.6,9.4,4.3,2.3,'#58cf7a');W(19.6,9.4,4.3,2.3,'#58cf7a');if(!PS||!PS.br)S('M5 3.6Q8 2 10.8 3.4M23 3.6Q20 2 17.4 3.4',LN,1.5);
  bk(4.8,15,23.2);e(12.9,13.8,.7,.55,I);e(15.3,13.8,.7,.55,I);if(mu())MO(14.1,15.6,4.4,5);else if(pa)e(14.1,17,2,1.8,I);else S('M9.4 15.6Q14.1 19.6 18.8 15.6',LN,1.5)},
 /* Ritter: Helm mit hochgeklapptem Visier, Federbusch, Schwert und Schild */
 ()=>{const m='#c6cee6',m2='#77829f',gd='#ffd23f';
  if(nh)ro(12,-2,Math.sin(t*3)*.06-(mv?.16:0),()=>{O('M15-1C15.4-9 11-15.6 2.6-16.4C-3.6-17-9-13-10-6.4C-7.4-8.4-5.4-8.6-3.4-8C-6-5.6-6.8-3-6.4 .4C-3-3 1.6-3.4 6 .4Z',ac);S('M11.4-3C9-8 4.6-11.4-1-11.6M7-2C4.6-5 1.4-6.2-2-5.8',sh(ac),1.3)});
  const[a,b]=hand(1),u=PS?PS.fr[1]?.8:.12:Y[1]>13?.16:.04;ro(a,b,u,()=>{O('M'+(a-2.3)+' '+(b-4)+'V'+(b-14.8)+'L'+a+' '+(b-18.4)+'L'+(a+2.3)+' '+(b-14.8)+'V'+(b-4)+'Z','#eef3ff');S('M'+a+' '+(b-5)+'V'+(b-14.8),'#a9b6da',1.1);T('M'+a+' '+(b-2)+'V'+(b+4.6),'#8a4b26',2.2);O('M'+(a-5)+' '+(b-5.4)+'H'+(a+5)+'V'+(b-3)+'H'+(a-5)+'Z',gd);o(a,b+5.6,1.7,1.7,gd)});
  leg(m2,5);foot(m,5,2.9,(x,y)=>S('M'+(x-1.6)+' '+(y-1.8)+'V'+(y+1.8),m2,1));
  arm(m,m2,5,(x,y)=>{if(x!==hand(0)[0])return;ctx.save();ctx.translate(x-.6,y);O('M-6.4-6Q0-9 6.4-6V.8C6.4 5.6 3 8.4 0 9.8C-3 8.4-6.4 5.6-6.4 .8Z',m);F('M-4.4-4.6Q0-6.6 4.4-4.6V.8C4.4 4.2 2 6.2 0 7.4C-2 6.2-4.4 4.2-4.4 .8Z',c);st(0,.4,3.4,gd);ctx.restore()});
  O('M7 19H19C24.4 20 25.6 26 24.4 32.4H1.6C.4 26 1.6 20 7 19Z',m);S('M3.6 24.4H6M20 24.4H22.4M3 28H5.6M20.4 28H23',m2,1.2);
  O('M7.6 19H18.4L19.8 32L16.4 34L13 32L9.6 34L6.2 32Z',c);T('M4.4 27.4Q13 29.6 21.6 27.4','#8a4b26',1.8);o(13.2,28.4,1.9,1.7,gd);
  B('M13-2C22.6-2 27 4 27 11.4C27 16.6 26 20.4 23.8 23Q13 20.6 2.2 23C0 20.4-1 16.6-1 11.4C-1 4 3.4-2 13-2Z');
  O('M13.8 5.6C20.8 5.6 23.8 8.4 23.8 12.8C23.8 18 19.8 20.6 13.8 20.6C7.8 20.6 3.8 18 3.8 12.8C3.8 8.4 6.8 5.6 13.8 5.6Z',HA);
  ir='#2f6fb0';ih='#9fdcff';const q=LN;LN=I;const v=dk;dk=0;E(9.2,12.6,2.5,3.4);E(19.2,12.6,2.5,3.4);bk(6.4,16.4,21.8);sm(14.2,16.8,4.4);LN=q;dk=v;
  O('M-.6 8.8C1.6 .8 7.6-1.4 13.4-1.4C19.4-1.4 25.4 .8 27.2 8.8C22.6 4.8 18.4 4.2 13.6 4.2C8.6 4.2 4 4.8-.6 8.8Z',m);S('M7.6 2.6L8.4 .6M11.6 2L11.8-.2M15.8 2L15.6-.2M19.8 2.6L19-0.6',I,1.3);S('M4 3.4Q7 .6 11 0','#ffffffc0',1.1);
  for(const x of[0,26.4]){o(x,9.4,2.1,2.1,gd)}},
 /* Astronaut: runder Helm mit Glasscheibe, Rucksack, Bedienfeld, Blinklampe */
 ()=>{const w='#eef1ff',g='#8390ba';
  O('M-1 16.6H27Q30.6 16.6 30.6 20V28Q30.6 31.4 27 31.4H-1Q-4.6 31.4-4.6 28V20Q-4.6 16.6-1 16.6Z',g);
  if(nh){const h=Math.sin(t*4)>.1;T('M21.6-1L24.4-8',g,1.6);if(h&&!PS)e(24.8,-9.4,4.6,4.6,'#ff5a6e44');o(24.8,-9.4,2.3,2.3,h?'#ff6b7d':'#a3364a');e(24.1,-10.2,.8,.8,'#fff')}
  leg(D,6);foot(w,5.4,3.1,(x,y)=>S('M'+(x-4)+' '+(y+1.5)+'H'+(x+3.4),g,1.3));arm(c,w,6);
  B('M6 19.6H20C25.6 20.4 26.4 27 25 31.4Q24.2 33 21.4 33H4.6Q1.8 33 1 31.4C-.4 27 .4 20.4 6 19.6Z',()=>S('M1 30.6H25',w,1.8));
  O('M7.4 23.8H19Q20 23.8 20 24.8V28.4Q20 29.4 19 29.4H7.4Q6.4 29.4 6.4 28.4V24.8Q6.4 23.8 7.4 23.8Z',w);e(9.4,26.6,1.5,1.5,'#ff4d64');e(13.2,26.6,1.5,1.5,Math.sin(t*5)>0?'#ffd23f':'#d99a1c');F('M15.6 25.4H18.6V27.8H15.6Z','#2bb673');
  for(const x of[-2.8,28.8])o(x,10.4,2.4,4.2,w);
  B('M13-3.4C23.4-3.4 28.8 2.4 28.8 10C28.8 17.8 23.4 22.6 13 22.6C2.6 22.6-2.8 17.8-2.8 10C-2.8 2.4 2.6-3.4 13-3.4Z');
  const P='M14 1.2C22.2 1.2 26 4.6 26 10.2C26 16.4 21.8 19.6 14 19.6C6.2 19.6 2 16.4 2 10.2C2 4.6 5.8 1.2 14 1.2Z';S(P,OL,4.8);S(P,w,2.6);F(P,'#253a86');ctx.save();ctx.clip(pt(P));
  e(14,12.8,9.4,9.2,HA);F('M4.4 10C5 2.4 9 1 14.6 1C20 1 23.4 3.4 23.8 10C22 7.6 19.4 6.8 17.6 4.8C14.6 7.4 8.6 6.4 4.4 10Z','#7a4322');ctx.restore();
  ir='#3f7d1a';ih='#c4f56a';const q=LN;LN=I;const v=dk;dk=0;E(9.4,11.6,2.4,3.2);E(19,11.6,2.4,3.2);bk(6.8,15.2,21.4);sm(14.2,15.4,4.2);LN=q;dk=v;
  ctx.save();ctx.clip(pt(P));F('M19 0H25L15 20H9Z','#bfe6ff33');F('M26.4 0H28.6L18.6 20H16.8Z','#bfe6ff33');ctx.restore();S('M4.4 8.4Q5.2 4.8 8.4 3.6','#fff',1.7)},
 /* Pirat: Dreispitz (weicht einem anderen Hut), Kopftuch, Augenklappe, Bart, Haken statt linker Hand */
 ()=>{const hr='#5a3020',d='#33264d',gd='#ffd23f';
  leg('#efe3cf',4.8);foot(d,5,2.9,(x,y)=>{O('M'+(x-1.2)+' '+(y-2)+'H'+(x+1.4)+'V'+(y+.2)+'H'+(x-1.2)+'Z',gd)});
  arm(c,HA,5.2,(x,y)=>{if(x!==hand(0)[0])return;ctx.save();ctx.translate(x,y);T('M0-1.6C-.4-5.4-1-6.6-3.4-7.4C-7-8-8.4-4-6-2.4','#d5dcf2',1.8);O('M-3.4-2.6H3.4L2.8 3H-2.8Z',d);S('M-2.8-1H2.8',gd,1.1);ctx.restore()});
  B('M7.6 18.4H18.4C22.4 20.6 24.6 27 25.2 32.6H.8C1.4 27 3.6 20.6 7.6 18.4Z');
  O('M9.4 18.6H17.2L18.6 32.6H8Z','#fff');S('M9.4 22.6H17.4M8.8 25H17.8M8.2 31H18.4',ac,1.5);T('M3.2 28Q13 30 22.8 28',d,2.6);O('M11 26.8H16V30.8H11Z',gd);F('M12.6 28.1H14.4V29.5H12.6Z',d);
  kopf();
  ir='#8a4a10';ih='#ffc860';const q=LN;LN=I;const v=dk;dk=0;E(19.2,11.8,2.6,3.5);S('M2 14.4L24 5',I,1.5);o(8.6,11.6,4,4.1,'#2b2140');EY.unshift([8.6,10.6]);bk(4.6,15.4,23.2);
  O('M1.4 12.6C1.6 20 6.4 24.6 13.8 24.6C20.8 24.6 24.8 20 24.8 12.8C23.4 15.6 20 16.2 14 15.2C8 16.2 3.4 16 1.4 12.6Z',hr);
  O('M14 15.4C11.4 13.2 7.4 14 4.2 17.8C8.4 19.4 12.2 19 14 16.8C15.8 19 19.6 19.4 23.8 17.8C20.6 14 16.6 13.2 14 15.4Z',hr);S('M7 16.8Q9.4 15.4 12 16.2M21 16.8Q18.6 15.4 16 16.2','#8f5636',1);
  if(mu())MO(14,18.6,3.8,4.4);else if(pa)e(14,20.4,1.9,1.6,'#8a1c4a');else S('M11.4 19.8Q14 22 16.6 19.8','#ffd9bd',1.5);LN=q;dk=v;
  ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.arc(1.2,17.4,1.9,0,6.3);ctx.stroke();ctx.strokeStyle=gd;ctx.lineWidth=1.4;ctx.stroke();
  ro(1,6,Math.sin(t*4)*.12,()=>{O('M2 5C-2 5-5 6.6-8 5.4C-7.4 8-7 9-7.6 11C-3.6 10.8-.6 9.4 2 8Z',ac)});
  O('M13-1.4C21-1.4 25.8 2.6 25.6 8.6C18 5 8 5 .4 8.6C.2 2.6 5-1.4 13-1.4Z',ac);for(const[x,y]of[[5,4],[9.6,2.4],[14.4,2.6],[19,3],[23,5]])e(x,y,1,1,'#fff');
  if(nh)ro(13,2,-.05,()=>{O('M-7 4C-7.4-1-4.4-5.4 1.6-6C3.6-13.6 8-15.4 13-15.4C18-15.4 22.4-13.6 24.4-6C30.4-5.4 33.4-1 33 4C27.6 0 20.6-1.6 13-1.6C5.4-1.6-1.6 0-7 4Z',c);S('M-5.4 1.4C0-2.8 6-3.8 13-3.8C20-3.8 26-2.8 31.4 1.4',gd,1.7);S('M5.8-9.6Q7.6-12.6 10.4-13.2',GL,1.5);
   T('M9.2-5.4L16.8-10.2M16.8-5.4L9.2-10.2','#fff',1.6);e(13,-9,4.2,4,OL);F('M10.4-7.4H15.6V-4.2H10.4Z',OL);e(13,-9,3.1,2.9,'#fff');F('M11.4-7.4H14.6V-5.2H11.4Z','#fff');e(11.9,-9,.9,1,I);e(14.2,-9,.9,1,I)})},
 /* Ninja: vermummt, Sehschlitz, Stirnband mit flatternden Enden, Schwert auf dem Rücken */
 ()=>{const d='#2a2140',gd='#ffd23f';
  T('M17 27L28.4 5.4',d,3.6);o(28.6,5,3.2,1.6,gd,.48);T('M29.6 3L32.6-2.8',ac,2.6);S('M29.4 1L32 2.2M30.6-1.4L33.2-.2','#fff',.9);
  const q=Math.sin(t*(mv?14:4))*.14;ro(1,6,q,()=>{O('M3 3.6C-2 1.4-6 4-10.6 .6C-10.4 4-9.4 5.4-10 7.6C-5.4 9-1 7.8 3 7Z',ac)});ro(1,7,-q*.8+.1,()=>{O('M3 5C-1 6.4-4 10-8.6 10.4C-7 12.4-7 14-6.2 16C-2.4 14.6 1 11 3 8.4Z',ac)});
  leg(c,5.4);foot(d,5,2.8,(x,y)=>S('M'+(x+1)+' '+(y+.6)+'V'+(y+2.2),ac,1));arm(c,d,5.4);
  B('M8 18.4H18C23.6 20 25.4 27 24 32.6H2C.6 27 2.4 20 8 18.4Z',()=>{F('M9 18L13 25L17 18Z',d);S('M7.6 18.4L17 29M18.4 18.4L9 29',D,2)});
  T('M2.6 28Q13 30.6 23.4 28',ac,2.8);O('M11 27.4L15.4 27.8L17.4 33.6L14.4 32.4L12.4 34.4Z',ac);
  B('M13-1.8C22.6-1.8 27 3.4 27 10.4C27 17.8 22.2 22 13 22C3.8 22-1 17.8-1 10.4C-1 3.4 3.4-1.8 13-1.8Z',()=>S('M5 18.4Q13.6 21.4 22.4 18M8.6 21Q14 22.4 19 20.6',D,1.4));
  O('M5.6 7.6C10 6.4 18.6 6.4 23.2 7.6C25.4 8.4 25.4 15 23.4 15.8C18 17.4 10.4 17.4 5 15.8C2.8 15 3 8.4 5.6 7.6Z',HA);
  ir='#8a4a10';ih='#ffc860';const l=LN;LN=I;const v=dk;dk=0;E(9.4,12,2.7,3.3);E(19.2,12,2.7,3.3);EY=[];if(PS&&PS.br)S('M5.4 8L12.2 10.4M23.2 8L16.4 10.4',I,2.5);else if(!bl)S('M5.8 8.2L11.6 9.4M22.8 8.2L17 9.4',I,1.9);bk(5.8,14.8,22.6);LN=l;dk=v;
  if(mu())e(14,19.6,2.8,1.7,D);
  T('M-.4 6.4Q13 2.4 26.4 6.4',ac,3.6);O('M7.8 2.2Q13 1 18.4 2.2L18.6 6.8Q13 5.8 7.6 6.8Z','#d5dcf2');st(13.1,4,2.3,'#4a5680')},
 /* Kürbiskopf: geschnitztes, flackerndes Gesicht, Blattkragen, Flickenmantel, Strohhände */
 ()=>{const gr='#4fa63c',gr2='#2f7a34',f=Math.sin(t*9)*.5+Math.sin(t*5.3)*.5,gl=f>.2?'#fff07a':'#ffe14a',st0='#ffd766';
  leg('#6b4a2e',4.6);foot('#4b3040',5,2.9);
  arm(D,st0,5,(x,y,d)=>S('M'+(x-1.8)+' '+(y+d*.4)+'V'+(y+d*2.4)+'M'+x+' '+(y+d*.4)+'V'+(y+d*3)+'M'+(x+1.8)+' '+(y+d*.4)+'V'+(y+d*2.4),'#c98a22',.9));
  O('M7.6 19H18.4C23 21 24.8 26 25.4 31L22 30.2L19.4 33.2L16.2 31L13 33.6L9.8 31L6.6 33.2L4 30.2L.6 31C1.2 26 3 21 7.6 19Z',D);
  O('M4.8 25.2L9 24.6L9.6 28.6L5.4 29.2Z',ac);S('M4.6 26.6L6 26.4M7-.4M8.8 27L10 26.8M6.8 24.4V25.8M7.6 28.2V29.4',CR,.8);for(const y of[25.6,29.2])o(14.2,y,1.3,1.3,gl==='x'?gl:'#ffd23f');
  O('M13 19L26 19.4L22.6 22.4L23.4 26L18.4 23.8L15.6 27.4L13 23.8L10.2 27.4L7.6 23.8L2.6 26L3.4 22.4L0 19.4Z',gr);
  if(nh){O('M10 1C10.8-3.4 9.6-6.6 6.6-9.2L11.8-12C15-8.4 16-4 16.2 1Z',gr);S('M12.6 0C13-4 12-7 10-9.4',gr2,1.2);T('M16-1C20-1.4 22-4 20.6-6.6C19.6-8.4 17.4-7 18.6-5.4',gr2,1.2)}
  B('M13 .2C16-2.6 21.6-2 24 .8C28.6 2.6 30.6 7.6 29.4 12.8C28.8 18 25 21.8 20.2 22.4C17 23.8 9 23.8 5.8 22.4C1 21.8-2.8 18-3.4 12.8C-4.6 7.6-2.6 2.6 2 .8C4.4-2 10-2.6 13 .2Z',()=>S('M10.6-1C5.4 4 4.6 18 9.6 24M15.8-1C21 4 21.8 18 16.8 24M3 .8C-1.4 6-1 17 4 22.4M23.2 .8C27.6 6 27.2 17 22.2 22.4',D,1.7));
  if(nh)O('M12.6-.8C17-4.8 22.4-4.4 25.4-.8C21.6 2 16.4 2.4 12.6-.8Z',gr);
  const k=(s)=>{S(s,I,3.4);F(s,I);ctx.fillStyle=gl;ctx.fill(pt(s));S(s,'#ff9a24',.9)};
  if(bl){lid(8.6,11,3.4);lid(19.6,11,3.4)}else{EY.push([8.6,10],[19.6,10]);k('M3.6 6.2C6.6 6.4 10.2 8 12.4 10.8C11.4 13.2 9.4 14 7.4 13.6C5 13 3.6 10 3.6 6.2Z');k('M24.6 6.2C21.6 6.4 18 8 15.8 10.8C16.8 13.2 18.8 14 20.8 13.6C23.2 13 24.6 10 24.6 6.2Z');for(const x of[8.2,20.6]){e(x,10.8,1.5,pa?1.3:2,I);e(x-.5,10,.55,.6,'#fff')}}
  k('M13 13.8L14.1 12.2L15.2 13.8Z');
  ctx.save();if(mu()||pa){ctx.translate(0,-3.4);ctx.scale(1,1.2)}k('M4.8 15.8L8.4 17.2L9.6 16.4L11 18.4H13L13.4 17.4L15.4 17.4L15.8 18.4H17.4L18.8 16.4L20 17.2L23.6 15.8C22.4 20 18.6 21.6 14.2 21.6C9.8 21.6 6 20 4.8 15.8Z');ctx.restore()},
 /* Monster: zotteliger Zyklop mit Hörnern, Reißzähnen und gestreiftem Bauch */
 (()=>{let P='';for(let k=0;k<=22;k++){const a=k/22*6.2832-1.5708+.1428,q=(r,w)=>(13+Math.cos(w)*17*r).toFixed(1)+' '+Math.min(33,15.8+Math.sin(w)*17*r).toFixed(1);P+=k?'Q'+q(1.02,a-.19)+' '+q(k%2?1.06:1,a)+'L'+q(.92,a+.03):'M'+q(.92,a+.03)}P+='Z';
 return()=>{
  mi(()=>{O('M8 1.6C1.6 1.4-3.6-2-3.4-9.4C-.4-6 4-5.6 9.4-3.4Z',CR);S('M-1.2-4.6L1-6.4M2.4-1.6L4.4-4.6','#d8b98a',1.4)});
  if(nh)ro(13,0,Math.sin(t*3)*.08,()=>O('M7.6 1C7.4-4 6.6-6 4.8-8.4C8.6-8 10.6-6.4 11.6-4.4C11.8-8 13-10.4 15.6-12.4C15.4-8.8 16-6.6 16.6-4.8C18-6.6 19.6-7.4 22-7.4C20-4.6 19-2 19 1Z',c));
  leg(D,6.2);foot(c,6,3.2,(x,y)=>{for(const j of[-3,0,3])F('M'+(x+j-1.1)+' '+(y+.6)+'h2.2l-1.1 2.6Z',CR)});arm(c,0,6.4);
  B(P,()=>{e(13.4,29,8.4,7.4,L);S('M6 26Q13.4 28.4 21 26M5.6 29.6Q13.4 32 21.4 29.6',D,1.6);e(2,15,1.8,1.5,D);e(3.4,19.4,1.2,1,D);e(24.8,17,1.8,1.5,D);e(23,21,1.1,1,D);S('M3 23.4l1.4 1.8l1.2-1.8M20.6 23.4l1.4 1.8l1.2-1.8',D,1.2)});
  ir='#8a4a10';ih='#ffc860';W(13.4,9.2,6.6,3.3,'#58cf7a');EY=[];if(PS&&PS.br)S('M5.6 .8L13.4 4.8L21.2 .8',dk?'#efeaff':I,2.7);
  bk(4.6,17.4,22.6);
  if(mu())MO(13.6,17.6,6.2,5.6);else{const s=pa?'M6.4 17.6Q13.6 19 20.8 17.6Q19.6 24.4 13.6 24.4Q7.6 24.4 6.4 17.6Z':'M6 17.4Q13.6 20.4 21.2 17.4Q19.4 22.6 13.6 22.6Q7.8 22.6 6 17.4Z';S(s,I,1.8);F(s,'#8a1c4a')}
  F('M8 18.2L10.8 18.8L9.8 21.8Z','#fff');F('M19.2 18.2L16.4 18.8L17.4 21.8Z','#fff')}})()];
 /* Effektfarben (nur auf der Figur, sonst überall der Grundton aus PRGB): Muster einmal gemalt, liegt in Figur-Einheiten (-20,-30, 66x74) */
 const SPZ={
  13:(g,R,K,Z)=>{g.fillStyle='#8a0f60';g.fillRect(-20,-30,66,74);for(const[x,y,r,f]of[[6,5,13,'#e0329a'],[23,20,12,'#c2208a'],[3,27,10,'#d42a92'],[20,-4,9,'#5e0a58'],[13,33,9,'#5e0a58'],[-10,10,9,'#c2208a'],[36,6,9,'#e0329a']])K(x,y,r,f,.8);for(let k=0;k<170;k++)Z(R()*66-20,R()*74-30,.3+R()*.5,['#ff9ad8','#ffd1ee','#ff5fb8','#ffe9a8'][R()*4|0]);for(const[x,y]of[[6,6],[21,23],[4,25],[24,4],[-5,20],[31,21]])Z(x,y,2,'#fff0fa',1)},
  15:(g,R,K,Z)=>{g.fillStyle='#1d1826';g.fillRect(-20,-30,66,74);K(6,6,14,'#4a3f5a',.7);K(24,24,12,'#3a3048',.7);const s=['M-20-20L-8-13L2-19L12-9L26-14L46-6','M-20 2L-9-1L-1 6L4 3L12-9','M-1 6L1 16L-7 22L-20 20','M4 3L15 6L22 1L31 8L46 4','M22 1L26-14','M15 6L17 15L10 21L1 16','M17 15L27 19L31 8','M27 19L34 27L46 25','M10 21L13 30L5 35L-3 31L-7 22','M13 30L23 33L27 19M23 33L26 44M5 35L4 44'].map(q=>new Path2D(q)),l=g.createLinearGradient(-6,-8,30,34);[[0,'#ffd23f'],[.15,'#fff3b0'],[.3,'#e8a80f'],[.45,'#ffe27a'],[.6,'#d99208'],[.72,'#fff3b0'],[.85,'#f0b420'],[1,'#c98406']].forEach(q=>l.addColorStop(...q));g.lineJoin=g.lineCap='round';for(const[w,f]of[[3.4,'#ffb70030'],[1.9,l],[.5,'#fffbe0']]){g.lineWidth=w;g.strokeStyle=f;s.forEach(q=>g.stroke(q))}for(let k=0;k<70;k++)Z(R()*66-20,R()*74-30,.25+R()*.45,R()<.5?'#ffd23f':'#fff0b0');for(const[x,y]of[[5,10],[22,10],[4,26],[20,26],[-5,12],[31,15]])Z(x,y,1.9,'#fff6c8',1)},
  16:g=>{const l=g.createLinearGradient(-6,-8,30,34);[[0,'#d98a92'],[.16,'#ffd3cc'],[.27,'#c96d7b'],[.46,'#a65262'],[.58,'#d17a83'],[.67,'#ffd0c8'],[.77,'#c76f7c'],[1,'#a04c5c']].forEach(q=>l.addColorStop(...q));g.fillStyle=l;g.fillRect(-20,-30,66,74)},
  17:(g,R,K,Z)=>{g.fillStyle='#2f1b96';g.fillRect(-20,-30,66,74);for(const[x,y,r,f]of[[4,8,15,'#d13bd0'],[22,24,15,'#1f7dff'],[24,3,10,'#7a2fff'],[2,29,12,'#ff4fa8'],[13,16,8,'#8f5bff'],[-10,18,10,'#3b6bff'],[36,14,10,'#d13bd0'],[13,-12,12,'#5a3bff']])K(x,y,r,f,.75);for(let k=0;k<95;k++)Z(R()*66-20,R()*74-30,.28+R()*.4,'#fff');for(const[x,y]of[[5,24],[21,6],[20,28],[-4,20],[30,20],[9,2],[13,-10]])Z(x,y,1.9,'#fff',1)},
  18:(g,R,K)=>{const l=g.createLinearGradient(-6,-10,32,36);[[0,'#c9f7e4'],[.2,'#9fe8cb'],[.34,'#ffc4e6'],[.44,'#d9b8ff'],[.56,'#a6ecd6'],[.7,'#8fe0c4'],[.8,'#ffcbe6'],[.88,'#c9b4ff'],[1,'#8edcc4']].forEach(q=>l.addColorStop(...q));g.fillStyle=l;g.fillRect(-20,-30,66,74);K(7,5,8,'#ffffff',.65);K(21,27,7,'#d6fff0',.6)},
  19:(g,R,K)=>{g.fillStyle='#7a1418';g.fillRect(-20,-30,66,74);K(13,32,24,'#d8301a',.8);K(4,10,10,'#a81c18',.7);const s=['M-20-14L-6-10L2-18L14-10L26-16L46-12','M-20 6L-8 2L0 8L7 3L16 7L24 1L34 7L46 4','M0 8L3 17L-6 22L-20 19','M16 7L19 16L11 21L3 17','M19 16L29 19L34 7M29 19L46 17','M11 21L13 29L4 33L-4 29L-6 22M13 29L23 31L29 19M23 31L28 44M4 33L2 44','M-8 2L-6-10M14-10L16 7M26-16L24 1'].map(q=>new Path2D(q));g.lineJoin=g.lineCap='round';for(const[w,f]of[[4.2,'#ff3a1870'],[2.1,'#ff7a1f'],[.9,'#ffe45c']]){g.lineWidth=w;g.strokeStyle=f;s.forEach(q=>g.stroke(q))}},
  20:(g,R,K,Z)=>{const l=g.createLinearGradient(0,-10,10,36);l.addColorStop(0,'#a8d8ff');l.addColorStop(1,'#4a86ea');g.fillStyle=l;g.fillRect(-20,-30,66,74);for(const[p,f]of[['M-20-30L6-6L-4 12L-20 4Z','#ffffff55'],['M6-6L22 4L14 18L-4 12Z','#ffffff30'],['M22 4L46-6V22L30 24L14 18Z','#8fc6ff80'],['M-4 12L14 18L6 34L-12 30Z','#7fb4f580'],['M14 18L30 24L24 44H4L6 34Z','#ffffff45'],['M6-6L16-30H46V-6L22 4Z','#ffffff40']]){g.fillStyle=f;g.fill(new Path2D(p))}g.strokeStyle='#ffffffc0';g.lineWidth=.8;for(const p of['M-20-30L6-6L-4 12L-20 4','M6-6L22 4L14 18L-4 12L-12 30L6 34L14 18L30 24L24 44M22 4L46-6'])g.stroke(new Path2D(p));for(const[x,y]of[[5,25],[22,12],[-5,21],[31,22]]){g.strokeStyle='#fff';g.lineWidth=.75;g.beginPath();for(let k=0;k<3;k++){const a=k*1.047;g.moveTo(x-Math.cos(a)*2.4,y-Math.sin(a)*2.4);g.lineTo(x+Math.cos(a)*2.4,y+Math.sin(a)*2.4)}g.stroke()}},
  21:(g,R,K,Z)=>{g.fillStyle='#0f8f4a';g.fillRect(-20,-30,66,74);const X=[-20,-9,1,12,23,34,46],Y=[-30,-18,-7,4,15,26,44],q=(i,j)=>[X[i]+(i%6?((i*7+j*5)%5-2)*1.1:0),Y[j]+(j%6?((i*3+j*7)%5-2)*1.1:0)],F=['#0a7a3c','#17a85a','#0f8f4a','#2fc878','#0b6a36','#1fb466','#0d8444'];for(let i=0;i<6;i++)for(let j=0;j<6;j++)for(let k=0;k<2;k++){const a=k?[q(i,j),q(i+1,j),q(i+1,j+1)]:[q(i,j),q(i,j+1),q(i+1,j+1)];g.beginPath();a.forEach(v=>g.lineTo(...v));g.closePath();g.fillStyle=g.strokeStyle=F[(i*5+j*3+k*4)%7];g.lineWidth=.3;g.fill();g.stroke()}for(const[x,y]of[[21,8],[5,26],[23,27]])Z(x,y,2.1,'#d8ffe8',1)},
  22:(g,R,K,Z)=>{const l=g.createLinearGradient(0,-12,0,36);l.addColorStop(0,'#14306e');l.addColorStop(.6,'#0f6f92');l.addColorStop(1,'#1a4a80');g.fillStyle=l;g.fillRect(-20,-30,66,74);for(const[y,f,h,a]of[[-8,'#b45cff',9,.8],[4,'#2fffc0',9,.95],[14,'#b45cff',8,.8],[24,'#4dffc0',9,.95],[34,'#a06bff',8,.8]])for(let x=-20;x<46;x+=.5){const u=y+Math.sin(x*.21+y)*3.4,m=g.createLinearGradient(0,u-h,0,u+1.5);m.addColorStop(0,f+'00');m.addColorStop(.85,f);m.addColorStop(1,f+'00');g.globalAlpha=a*(.75+.25*Math.sin(x*1.3));g.fillStyle=m;g.fillRect(x,u-h,.55,h+1.5)}g.globalAlpha=1;for(let k=0;k<26;k++)Z(R()*66-20,R()*74-30,.3+R()*.25,'#fff')},
  23:(g,R,K)=>{g.fillStyle='#ff7cc4';g.fillRect(-20,-30,66,74);for(const[x,y,r,f]of[[2,4,9,'#62c8ff'],[24,16,9,'#62c8ff'],[4,27,8,'#62c8ff'],[-12,14,8,'#62c8ff'],[36,2,8,'#62c8ff'],[14,-14,9,'#62c8ff'],[26,34,8,'#62c8ff']])K(x,y,r,f,1);for(const[x,y,r]of[[15,10,7],[14,28,7],[-3,16,6],[28,4,6],[4,-8,6]])K(x,y,r*.8,'#ffc0e4',.8);g.lineCap='round';g.strokeStyle='#ffffff90';g.lineWidth=1.1;for(const p of['M2 4q4-5 8-1q3 4-1 6','M20 18q4-5 8-1q2 4-2 5','M1 28q4-5 8-1q2 4-2 5','M-14 14q4-5 8-1','M12-12q4-5 8-1'])g.stroke(new Path2D(p))},
  24:g=>{const l=g.createLinearGradient(-9,-9,27,37),F=['#ff3b4e','#ff8f1f','#ffe135','#3ddc55','#25c8ff','#4a6bff','#b04bff'];F.forEach((f,k)=>{l.addColorStop(Math.min(1,k/7+(k?.022:0)),f);l.addColorStop((k+1)/7-(k<6?.022:0),f)});g.fillStyle=l;g.fillRect(-20,-30,66,74)},
  25:(g,R,K)=>{g.fillStyle='#ff961f';g.fillRect(-20,-30,66,74);K(13,30,17,'#ffe0a8',.9);K(13,12,12,'#ffb347',.7);g.fillStyle='#2a1626';for(let j=0;j<8;j++)for(const s of[1,-1]){const y=-27+j*9+(s>0?0:3.6),L=j%2?15:12;g.save();g.translate(s>0?-3:29,y);g.scale(s,1);g.beginPath();g.moveTo(-20,-3.4);g.quadraticCurveTo(-4,-3.2,L,2.2);g.quadraticCurveTo(-3,2.4,-20,2.2);g.fill();g.restore()}for(const[x,y]of[[13,-1],[13,-11]]){g.beginPath();g.ellipse(x,y,1.3,4,0,0,6.3);g.fill()}},
  26:g=>{g.fillStyle='#fbfaff';g.fillRect(-20,-30,66,74);g.fillStyle='#2b2438';for(let j=0;j<10;j++){const y=-32+j*8;g.beginPath();for(let x=-20;x<=46;x+=2)g.lineTo(x,y+Math.sin(x*.2+j*1.7)*2.2+Math.abs(x-13)*.28);for(let x=46;x>=-20;x-=2)g.lineTo(x,y+Math.sin(x*.2+j*1.7)*2.2+Math.abs(x-13)*.28+2.6+1.3*Math.sin(x*.34+j*2.3));g.fill()}},
  27:(g,R)=>{g.fillStyle='#8f9a4a';g.fillRect(-20,-30,66,74);for(const[f,n]of[['#5f6f33',15],['#c9bd84',9],['#3f4527',10]]){g.fillStyle=f;for(let k=0;k<n;k++){const x=R()*66-20,y=R()*74-30;for(let q=0;q<5;q++){g.beginPath();g.ellipse(x+(R()-.5)*9,y+(R()-.5)*5,2.2+R()*2.4,1.5+R()*1.6,R()*3,0,6.3);g.fill()}}}},
  28:g=>{g.fillStyle='#ff5f86';g.fillRect(-20,-30,66,74);for(let j=0;j<10;j++)for(let i=0;i<9;i++){g.fillStyle='#fff';g.beginPath();g.arc(-20+i*8.25+(j%2?4.1:0),-30+j*7.4,2.1,0,6.3);g.fill()}},
  29:g=>{g.fillStyle='#2f78dd';g.fillRect(-20,-30,66,74);g.fillStyle='#123a86a8';for(let x=-20;x<46;x+=11)g.fillRect(x,-30,5.5,74);for(let y=-30;y<44;y+=10.6)g.fillRect(-20,y,66,5.3);g.fillStyle='#ffd84a';for(let x=-20;x<46;x+=11)g.fillRect(x+7.8,-30,.9,74);for(let y=-30;y<44;y+=10.6)g.fillRect(-20,y+7.5,66,.9)}},
  muster=(n,ku)=>{const v=document.createElement('canvas');v.width=264;v.height=296;const g=v.getContext('2d');g.setTransform(4,0,0,4,80,120);let s=7+n;const R=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<5;k++)R();
   SPZ[n](g,R,(x,y,r,f,a)=>{const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,f);l.addColorStop(1,f+'00');g.globalAlpha=a;g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1},(x,y,r,f,z)=>{g.fillStyle=f;g.beginPath();if(z)for(let k=0;k<8;k++){const a=k*.7854,q=k%2?r*.3:r;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}else g.arc(x,y,r,0,6.3);g.fill()});
   const l=ku?g.createRadialGradient(17,6,1,14,13,25):g.createLinearGradient(4,-12,0,37);l.addColorStop(0,'#ffffff40');l.addColorStop(.42,'#ffffff00');l.addColorStop(1,ku?'#2008504c':'#20085038');g.fillStyle=l;g.fillRect(-20,-30,66,74);
   const p=ctx.createPattern(v,'repeat');p.setTransform(new DOMMatrix([.25,0,0,.25,-20,-30]));return p};
 /* Verläufe und Umrisston einmal je Spielerfarbe */
 const kl=(f,m,k)=>{const w=[255,255,255],b=k.b=ctx.createRadialGradient(17,6,1,14,13,25),r=k.r=ctx.createLinearGradient(-1,30,11,19);
  b.addColorStop(0,mix(m,w,.34));b.addColorStop(.42,f);b.addColorStop(.74,mix(m,[52,14,96],.08));b.addColorStop(1,mix(m,[52,14,96],.28));
  const q=mix(m,w,.55).slice(4,-1);r.addColorStop(0,'rgba('+q+',.5)');r.addColorStop(1,'rgba('+q+',0)');k.s='rgba('+mix(m,[40,8,80],.6).slice(4,-1)+',.3)';k.o=mix(m,[22,10,52],.84);const n=PRGB.indexOf(m.join());if(SPZ[n]){k.b=muster(n,1);GR[f]=muster(n,0);k.p=1;if(n===15)k.dk=1}return k};
 const Z=(p,ch,A0)=>{const m=p.col.match(/\d+/g).map(Number),k=CC[p.col]||(CC[p.col]=kl(p.col,m,{D:mix(m,[52,14,96],.27),L:mix(m,[255,255,255],.5),dk:m[0]*.3+m[1]*.6+m[2]*.1<95,ac:m[0]>200&&m[1]<150?'#ffd23f':'#ff4d64'}));
  c=p.col;K2=k;OL=k.o;ir='#4a2f7a';ih='#a88cff';D=k.D;L=k.L;dk=k.dk;ac=k.ac;LN=dk?'#e4dcff':I;p0=p;i=ch;t=p.nb?1.2:time;on=p.on;mv=on&&Math.abs(p.vx)>15;bl=PS?!!PS.eye:!p.nb&&(t+ch*1.3)%3.4<.12;pa=p.air<2;nh=!(p.hat>=0);fl=A0&&A0.fl;
  const w=A0?A0.wt+ch:t*18+ch;sw=mv?Math.sin(w):0;const cs=mv?Math.cos(w)*2.4:0;
  Y=[0,1].map(q=>A0?anArm(A0,p,q,sw):on?17+(q?sw:-sw)*3:9);if(p.dir<0)Y.reverse();
  ft=[0,1].map(q=>{const s=q?-1:1;return[8+q*10-s*cs,35.2-(on?Math.max(0,s*sw)*4:2.5+(fl?(Math.sin(t*26+q*3)+1)*1.6:0)),8+q*10]});
  ctx.save();if(p.dir<0){ctx.translate(26,0);ctx.scale(-1,1)}ctx.lineJoin=ctx.lineCap='round';if(PS){EY=[];Y=PS.h.map(q=>q[1]>19?q[1]-7.6:q[1]-1.5)}A[ch]();
  if(PS&&PS.br&&ch-5&&ch-10&&ch-15)for(const[x,y]of EY.slice(0,2)){const g=x<14?1:-1;ctx.strokeStyle=dk&&ch-7&&(ch<24||ch===28)?'#efeaff':I;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x-g*3.8,y-6.6);ctx.lineTo(x+g*3,y-3.9);ctx.stroke()}ctx.restore()};
 Z.set=P=>{PS=P;LT=[]};Z.spaet=()=>{ctx.lineJoin=ctx.lineCap='round';LT.forEach(f=>f())};return Z})();
function hatDraw(h,dir){hatPass(h,dir,1);hatPass(h,dir,0)}
function hatPass(h,dir,ink){const s=-dir;ctx.save();ctx.translate(13+dir*1.1,1);ctx.lineJoin='round';
 const fi=()=>{if(!ink)return ctx.fill();const a=ctx.strokeStyle,b=ctx.lineWidth;ctx.strokeStyle='#1b1240';ctx.lineWidth=2.3;ctx.stroke();ctx.strokeStyle=a;ctx.lineWidth=b},
  sk=()=>{if(!ink)return ctx.stroke();const a=ctx.strokeStyle,b=ctx.lineWidth;ctx.strokeStyle='#1b1240';ctx.lineWidth=b+2.3;ctx.stroke();ctx.strokeStyle=a;ctx.lineWidth=b},
  R=(x,y,w,hh,f,r)=>{ctx.fillStyle=f;ctx.beginPath();ctx.roundRect(x,y,w,hh,r||0);fi()},
  C=(x,y,r,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.arc(x,y,r,0,6.3);fi()},
  E=(x,y,rx,ry2,f,rot)=>{ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(x,y,rx,ry2,rot||0,0,6.3);fi()},
  GR=(y0,y1,sp)=>{const g=ctx.createLinearGradient(0,y0,0,y1);sp.forEach(q=>g.addColorStop(q[0],q[1]));return g},
  ST=(x,y,r,f)=>{if(ink)return;ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.lineTo(x+r*.6,y-r*.6);ctx.lineTo(x+r*2,y);ctx.lineTo(x+r*.6,y+r*.6);ctx.lineTo(x,y+r*2);ctx.lineTo(x-r*.6,y+r*.6);ctx.lineTo(x-r*2,y);ctx.lineTo(x-r*.6,y-r*.6);ctx.closePath();fi()},
  tw=Math.max(0,Math.sin(time*3+h));
 if(h===0){
  R(-14,-3.5,28,5.2,'#0e1022',2.6);R(-13,-3.3,26,1.3,'rgba(255,255,255,.25)',.7);
  R(-9,-20,18,18,GR(-20,-2,[[0,'#2b3262'],[1,'#171a38']]),2.5);R(-9.4,-20.4,18.8,3.2,'#2f376b',2);
  R(-9,-8,18,5,'#ff2d95');R(-9,-8,18,1.3,'rgba(255,255,255,.4)');R(-9,-4.4,18,.9,'rgba(0,0,0,.25)');
  R(-3,-8.6,6,6.2,'#ffd23a',1.2);R(-1.5,-7.2,3,3.4,'#2a1630',.8);
  R(-7.2,-18,2.4,9,'rgba(255,255,255,.22)',1.2);ST(6,-14,.9*tw+.01,'rgba(255,255,255,.9)')}
 else if(h===1){
  ctx.beginPath();ctx.moveTo(-10.5,1);ctx.lineTo(-11.5,-14);ctx.lineTo(-5.5,-7.5);ctx.lineTo(0,-16.5);ctx.lineTo(5.5,-7.5);ctx.lineTo(11.5,-14);ctx.lineTo(10.5,1);ctx.closePath();
  ctx.fillStyle=GR(-17,1,[[0,'#fff3a6'],[.5,'#ffd23a'],[1,'#e0910a']]);fi();ctx.strokeStyle='#a56d00';ctx.lineWidth=1.4;sk();
  R(-10.5,-4,21,5,'#e8a312',1.5);R(-10.5,-4,21,1.2,'rgba(255,255,255,.45)',.6);
  C(-11.5,-14.6,2,'#fff');C(0,-17.2,2.2,'#fff');C(11.5,-14.6,2,'#fff');C(-12.1,-15.3,.7,'#cde');C(-.6,-17.9,.7,'#cde');C(10.9,-15.3,.7,'#cde');
  C(-6.5,-1.4,1.7,'#22e4ff');C(0,-1.4,2.1,'#ff3b5c');C(6.5,-1.4,1.7,'#22e4ff');C(-.6,-2,.6,'#fff');
  ST(-4,-10.5,.6*tw+.01,'#fff')}
 else if(h===2){
  const cl=['#ff4a4a','#ffe14a','#2f7bff','#39d86a'];
  for(let k=0;k<4;k++){ctx.fillStyle=cl[k];ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,11.5,Math.PI+k*Math.PI/4,Math.PI+(k+1)*Math.PI/4);ctx.closePath();fi()}
  ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=.9;ctx.beginPath();for(let k=1;k<4;k++){const a=Math.PI+k*Math.PI/4;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*11.5,Math.sin(a)*11.5)}sk();
  R(-12.5,-1.2,25,3.4,'#1f56c4',1.7);R(-12,-1,24,1,'rgba(255,255,255,.3)',.5);E(-4,-8,2.6,1.4,'rgba(255,255,255,.35)',-.6);
  R(-1.2,-15.5,2.4,5,'#dde',1);const bw=Math.abs(Math.cos(time*22))*11+1.2;E(-bw*.5,-16.2,bw*.5,1.7,'#ff4a4a');E(bw*.5,-16.2,bw*.5,1.7,'#ffe14a');C(0,-16.2,1.7,'#fff')}
 else if(h===3){
  ctx.save();ctx.scale(s,1);ctx.fillStyle='#ff4a4a';ctx.beginPath();ctx.moveTo(10,-8);ctx.quadraticCurveTo(15,-16,21,-12);ctx.quadraticCurveTo(16,-11,10,-5.5);ctx.closePath();fi();
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(10.5,-7);ctx.quadraticCurveTo(15,-12.5,20,-12);sk();ctx.restore();
  ctx.beginPath();ctx.moveTo(-15.5,1);ctx.quadraticCurveTo(-13,-12,0,-12.5);ctx.quadraticCurveTo(13,-12,15.5,1);ctx.quadraticCurveTo(0,-3.5,-15.5,1);ctx.closePath();
  ctx.fillStyle=GR(-13,1,[[0,'#2c2c3e'],[1,'#101018']]);fi();
  ctx.strokeStyle='#e0a91e';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-14.6,.2);ctx.quadraticCurveTo(0,-4,14.6,.2);sk();
  C(-12.5,-.6,.9,'#ffd23a');C(12.5,-.6,.9,'#ffd23a');
  ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4.8,-3.6);ctx.lineTo(4.8,-8.6);ctx.moveTo(4.8,-3.6);ctx.lineTo(-4.8,-8.6);sk();ctx.lineCap='butt';
  C(0,-7.6,3.2,'#fff');R(-1.6,-5.4,3.2,2.2,'#fff',.8);C(-1.2,-7.9,.95,'#14141c');C(1.2,-7.9,.95,'#14141c');
  ctx.fillStyle='#14141c';ctx.beginPath();ctx.moveTo(0,-6.7);ctx.lineTo(-.5,-5.9);ctx.lineTo(.5,-5.9);ctx.closePath();fi()}
 else if(h===4){
  ctx.save();ctx.scale(s,1);
  ctx.beginPath();ctx.moveTo(-11.5,1);ctx.quadraticCurveTo(-11,-14,11,-14);ctx.quadraticCurveTo(1,-7,11.5,1);ctx.closePath();ctx.fillStyle=GR(-14,1,[[0,'#ff4a5a'],[1,'#c81f33']]);fi();
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-8.5,-5);ctx.quadraticCurveTo(-8,-10.5,-2,-12);sk();ctx.lineCap='butt';
  R(-12.5,-3.2,25,5.6,'#fff',2.8);ctx.fillStyle='rgba(150,160,210,.4)';for(let x=-9;x<=9;x+=4.5){ctx.beginPath();ctx.arc(x,-.4+(x%9?0:.6),1.1,0,6.3);fi()}
  const pw=Math.sin(time*5)*.8;C(12+pw,-13.5,3.9,'#e9edff');C(12+pw,-13.5,3.4,'#fff');C(10.6+pw,-14.9,1.8,'#fff');C(13.6+pw,-12.2,1.5,'rgba(190,200,240,.9)');ctx.restore()}
 else if(h===5){
  ctx.beginPath();ctx.moveTo(-19,-4);ctx.quadraticCurveTo(-13,3.5,0,3);ctx.quadraticCurveTo(13,3.5,19,-4);ctx.quadraticCurveTo(13,-1,0,-1.2);ctx.quadraticCurveTo(-13,-1,-19,-4);ctx.closePath();
  ctx.fillStyle=GR(-4,3.5,[[0,'#9c6a35'],[1,'#6e431b']]);fi();
  ctx.strokeStyle='rgba(255,220,160,.5)';ctx.lineWidth=.9;ctx.setLineDash([2,2]);ctx.beginPath();ctx.moveTo(-16.5,-3);ctx.quadraticCurveTo(-12,1.6,0,1.4);ctx.quadraticCurveTo(12,1.6,16.5,-3);sk();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(-8.5,.5);ctx.lineTo(-8,-11);ctx.quadraticCurveTo(-4,-13.5,0,-8);ctx.quadraticCurveTo(4,-13.5,8,-11);ctx.lineTo(8.5,.5);ctx.closePath();
  ctx.fillStyle=GR(-13,0,[[0,'#c28a4a'],[1,'#8f5d2b']]);fi();ctx.strokeStyle='#5a3513';ctx.lineWidth=1;sk();
  R(-8.4,-4.8,16.8,3.2,'#3a2210');C(-5,-3.2,.9,'#ffd23a');C(5,-3.2,.9,'#ffd23a');ST(0,-3.2,.9,'#ffd23a');
  R(-6.4,-10,1.8,4,'rgba(255,255,255,.2)',.9)}
 else if(h===6){
  ctx.save();ctx.scale(s,1);
  ctx.beginPath();ctx.moveTo(-10,0);ctx.quadraticCurveTo(-5,-12,8,-23);ctx.quadraticCurveTo(6.5,-11.5,10,0);ctx.closePath();ctx.fillStyle=GR(-23,0,[[0,'#9a66ff'],[1,'#4a25a6']]);fi();
  R(-15,-2.2,30,4.4,'#4f2aa8',2.2);R(-14,-2,28,1,'rgba(255,255,255,.25)',.5);
  R(-9.5,-5.2,19,3,'#ffd23a');R(-2.2,-5.6,4.4,3.8,'#fff2a8',1);R(-1,-4.6,2,1.8,'#4a25a6',.5);
  C(-2.5,-11,3.2,'#ffe14a');C(-1.2,-11.8,2.9,'#6c40d6');ST(3.4,-13.5,.8,'#ffe14a');ST(-5,-6.8,.5,'#ffe14a');ST(2,-8,.45,'#fff');
  const tq=.6+.4*Math.sin(time*4);ST(8,-23.5,tq*1.3,'#fff6c0');ctx.restore()}
 else if(h===7){
  ctx.save();ctx.rotate(dir*.12);
  ctx.beginPath();ctx.moveTo(-8.5,1);ctx.lineTo(0,-19);ctx.lineTo(8.5,1);ctx.closePath();ctx.fillStyle=GR(-19,1,[[0,'#ff7ae6'],[1,'#e02aa8']]);fi();
  ctx.save();ctx.clip();ctx.strokeStyle='#ffe14a';ctx.lineWidth=2.2;ctx.beginPath();for(const y of[-4,-9,-14]){ctx.moveTo(-10,y+3);ctx.lineTo(10,y-3)}sk();
  C(-2,-1,1,'#22e4ff');C(3,-6.5,1,'#22e4ff');C(-1,-12,.9,'#22e4ff');C(1,-16,.8,'#fff');ctx.restore();
  ctx.strokeStyle='#ffe14a';ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-19);ctx.quadraticCurveTo(7+Math.sin(time*5)*2,-23,10,-17);sk();
  ctx.strokeStyle='#22e4ff';ctx.beginPath();ctx.moveTo(0,-19);ctx.quadraticCurveTo(-7+Math.sin(time*5+1)*2,-24,-10,-18);sk();ctx.lineCap='butt';
  C(0,-19.4,3.4,'#22e4ff');C(-1,-20.4,1.3,'rgba(255,255,255,.65)');ctx.restore()}
 else if(h===8){
  R(-10.3,-6.8,20.6,8.7,'#a9b3e6',2.6);[[-6.5,-12,6],[0,-15.2,7.2],[6.5,-12,6]].forEach(q=>C(q[0],q[1],q[2]+1,'#a9b3e6'));
  R(-9.5,-6,19,7.2,'#fff',2.2);[[-6.5,-12,6],[0,-15.2,7.2],[6.5,-12,6]].forEach(q=>C(q[0],q[1],q[2],'#fff'));
  R(-9.5,-1.2,19,1.5,'rgba(120,130,190,.28)',.7);
  ctx.strokeStyle='rgba(120,130,190,.3)';ctx.lineWidth=1.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-3,-6);ctx.quadraticCurveTo(-4,-10,-2,-13.5);ctx.moveTo(3.5,-6);ctx.quadraticCurveTo(4.5,-10,2,-14);sk();ctx.lineCap='butt';
  E(-3,-17.5,2.5,1.4,'rgba(200,210,255,.6)',-.4)}
 else if(h===9){
  for(const sd of[-1,1]){ctx.save();ctx.scale(sd,1);ctx.beginPath();ctx.moveTo(-9.5,-1);ctx.bezierCurveTo(-18,0,-21,-8,-17,-16);ctx.bezierCurveTo(-16.5,-9,-13,-7,-8.5,-6.5);ctx.closePath();
   ctx.fillStyle=GR(-16,0,[[0,'#fffbe8'],[1,'#e2cf9c']]);fi();ctx.strokeStyle='#9a8658';ctx.lineWidth=1;sk();
   ctx.strokeStyle='rgba(120,100,60,.35)';ctx.beginPath();ctx.moveTo(-17,-4);ctx.lineTo(-13.5,-5.5);ctx.moveTo(-18,-8.5);ctx.lineTo(-14.5,-8.3);sk();ctx.restore()}
  ctx.beginPath();ctx.arc(0,0,11.5,Math.PI,0);ctx.closePath();ctx.fillStyle=GR(-11.5,0,[[0,'#c9d3e6'],[1,'#7c88a3']]);fi();ctx.strokeStyle='#58627c';ctx.lineWidth=1.1;sk();
  R(-12.2,-3.6,24.4,4.2,'#6a7590',1.5);R(-12.2,-3.6,24.4,1,'rgba(255,255,255,.35)',.5);R(-1.2,-11.5,2.4,8,'#6a7590',1);
  for(const x of[-8.5,-4.3,4.3,8.5])C(x,-1.5,.95,'#ffd23a');C(0,-1.5,1.4,'#ffd23a');E(-5,-8,2.4,1.2,'rgba(255,255,255,.5)',-.7)}
 else if(h===10){
  const gy=-15+Math.sin(time*3)*1.4;ctx.shadowColor='#ffe14a';ctx.shadowBlur=ink?0:14*FXQ;
  ctx.strokeStyle='#ffd84a';ctx.lineWidth=3.2;ctx.beginPath();ctx.ellipse(0,gy,9,3.1,0,0,6.3);sk();ctx.shadowBlur=0;
  ctx.strokeStyle='#fff7c2';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,gy-.4,9,3.1,0,Math.PI*1.1,Math.PI*1.9);sk();
  ST(-9.5,gy-4,.7+.35*Math.sin(time*5),'#fff');ST(9.5,gy+3.8,.5+.3*Math.sin(time*5+2),'#fff6c0')}
 else if(h===11){
  R(-12,-1.4,24,2.8,'#4a0f1c',1.4);
  for(const sd of[-1,1]){ctx.save();ctx.scale(sd,1);ctx.beginPath();ctx.moveTo(-11.5,.6);ctx.quadraticCurveTo(-14.5,-6,-9.5,-13.5);ctx.quadraticCurveTo(-5.4,-6.5,-4.2,.6);ctx.closePath();
   ctx.fillStyle=GR(-13.5,.6,[[0,'#ff6a4a'],[1,'#b0121f']]);fi();ctx.strokeStyle='#6e0a14';ctx.lineWidth=1;sk();
   ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-11.3,-3);ctx.quadraticCurveTo(-12.4,-7,-10.2,-10.5);sk();ctx.lineCap='butt';ctx.restore()}
  const u=(time*.8)%1;ink||C(Math.sin(time*6)*2,-5-u*8,1.2*(1-u)+.01,'rgba(255,170,70,'+(1-u)+')')}
 else if(h===12){
  E(0,.6,20.5,4.6,'#b8862e');E(0,-.4,20.5,4,'#ecc361');E(0,-.8,16.5,2.8,'#d9ad4e');
  ctx.save();ctx.beginPath();ctx.ellipse(0,-.4,20.5,4,0,0,6.3);ctx.clip();const pc=['#e8283a','#2fd5a0','#ff4fd8','#22b4ff'];for(let x=-18;x<=18;x+=4.5)C(x,2.4,1.35,pc[Math.round((x+18)/4.5)%4]);ctx.restore();
  ctx.beginPath();ctx.moveTo(-8.5,-1);ctx.lineTo(-6,-13);ctx.quadraticCurveTo(0,-16.5,6,-13);ctx.lineTo(8.5,-1);ctx.closePath();ctx.fillStyle=GR(-16,-1,[[0,'#f4d27a'],[1,'#d6a448']]);fi();
  R(-8.2,-6.5,16.4,3.6,'#e8283a');ctx.strokeStyle='#ffe14a';ctx.lineWidth=1.2;ctx.beginPath();for(let x=-7.5;x<8;x+=3){ctx.moveTo(x,-3.6);ctx.lineTo(x+1.5,-6);ctx.lineTo(x+3,-3.6)}sk();
  E(-3,-11,1.4,3,'rgba(255,255,255,.35)',.3)}
 else if(h===13){
  E(0,-4,11.5,6,'#ff9ccd');for(const q of[[-9,3.6],[-3.5,4.6],[3,3.4],[9,3.9]]){R(q[0]-1.8,-3,3.6,q[1]+3,'#ff9ccd',1.8);C(q[0],q[1],1.9,'#ff9ccd')}
  for(let x=-6;x<=6;x+=3)C(x,-6.6,2.3,'#9ff3dc');C(0,-11,6.6,'#9ff3dc');E(-2.6,-13.6,2.2,1.2,'rgba(255,255,255,.55)',-.5);
  for(const q of[[-4,-11,'#ff3b5c'],[2,-13,'#ffe14a'],[4,-9,'#22e4ff'],[-6,-3,'#fff'],[5,-3,'#ffe14a'],[0,-4,'#9b6bff'],[-1,-8,'#ff3b5c']]){ctx.fillStyle=q[2];ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(q[0]*1.7);ink||ctx.fillRect(-1.3,-.5,2.6,1);ctx.restore()}
  C(0,-18.2,2.7,'#e8283a');C(-.8,-19.1,.8,'#fff');ctx.strokeStyle='#3b7a2a';ctx.lineWidth=1.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-20.6);ctx.quadraticCurveTo(2,-23.6,4.5,-24);sk();ctx.lineCap='butt'}
 else if(h===14){
  ctx.lineCap='round';ctx.strokeStyle='#23284a';ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(0,4,13.6,Math.PI*1.02,Math.PI*1.98);sk();
  ctx.strokeStyle='#18c9e8';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,4,13.6,Math.PI*1.06,Math.PI*1.94);sk();ctx.lineCap='butt';
  for(const sd of[-1,1]){const x=sd<0?-17.8:12.6;R(x,1.2,5.2,10.5,'#ff2d95',2.6);R(x,1.2,5.2,2.4,'rgba(255,255,255,.35)',1.2);R(x+1.4,4.6,2.4,5.2,'rgba(255,255,255,.3)',1.2);R(sd<0?x+4:x,2.4,1.2,8,'#2a1630',.6)}
  ctx.font='700 9px sans-serif';ctx.textAlign='center';for(let k=0;k<2;k++){const u=(time*.7+k*.5)%1;ctx.globalAlpha=Math.sin(u*Math.PI);ctx.fillStyle=k?'#ff2d95':'#18c9e8';ink||ctx.fillText('♪',(k?-1:1)*(8+u*4),-9-u*9)}ctx.globalAlpha=1}
 else if(h===16){ /* Blumenkranz */
  ctx.lineCap='round';ctx.strokeStyle='#3f9a3a';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-12.4,1.4);ctx.quadraticCurveTo(0,-7,12.4,1.4);sk();ctx.lineCap='butt';
  for(const q of[[-9.6,-3.6,-.9],[-3.4,-6.6,-.4],[3.4,-6.6,.4],[9.6,-3.6,.9]])E(q[0],q[1],3.1,1.6,'#6ccf4c',q[2]);
  for(const q of[[-12,1,2.5,'#fff','#ffc83d'],[12,1,2.5,'#fff','#ffc83d'],[-6.8,-2.4,3,'#b884ff','#fff2a8'],[6.8,-2.4,3,'#ffd23a','#ff8a1f'],[0,-4.2,3.7,'#ff6fb0','#fff2a8']]){
   for(let k=0;k<5;k++){const a=k*1.2566-1.57;C(q[0]+Math.cos(a)*q[2]*.62,q[1]+Math.sin(a)*q[2]*.62,q[2]*.56,q[3])}if(!ink){C(q[0],q[1],q[2]*.42,q[4]);C(q[0]-q[2]*.5,q[1]-q[2]*.75,q[2]*.18,'rgba(255,255,255,.7)')}}}
 else if(h===17){ /* Schleife */
  ctx.save();ctx.translate(0,-5.4);ctx.rotate(dir*.08+Math.sin(time*3)*.03);const f=GR(-9,8,[[0,'#ff86c0'],[1,'#e8307f']]);
  for(const sd of[-1,1]){ctx.save();ctx.scale(sd,1);
   ctx.beginPath();ctx.moveTo(1,1);ctx.lineTo(8.6,8.4);ctx.lineTo(5.2,7.8);ctx.lineTo(3.6,10);ctx.closePath();ctx.fillStyle='#d3266f';fi();
   ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(4,-9,13.5,-11,14.4,-6.4);ctx.bezierCurveTo(15.2,-2,15,2.6,13.4,5);ctx.bezierCurveTo(11,7.6,4,4,0,0);ctx.closePath();ctx.fillStyle=f;fi();
   if(!ink){ctx.strokeStyle='#b81c60';ctx.lineWidth=1.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(3.4,-1.4);ctx.lineTo(8.4,-3.4);ctx.moveTo(3.4,1);ctx.lineTo(8,2.2);ctx.stroke();ctx.lineCap='butt';C(11.6,-4.4,1,'#ffe3f0');C(11.8,1.6,1,'#ffe3f0');E(6.4,-6.2,2.6,.9,'rgba(255,255,255,.55)',-.5)}
   ctx.restore()}
  R(-3,-3.6,6,7.2,'#ff5a9f',2.6);if(!ink)E(-.8,-1.6,1.1,1.3,'rgba(255,255,255,.6)');ctx.restore()}
 else if(h===18){ /* Diadem */
  ctx.beginPath();ctx.moveTo(-12.6,1.6);ctx.quadraticCurveTo(0,-6,12.6,1.6);ctx.lineTo(12.4,-4.4);ctx.quadraticCurveTo(10,-3.6,8.6,-9.4);ctx.quadraticCurveTo(6.6,-5.4,4.6,-7.4);ctx.quadraticCurveTo(2.6,-10,0,-17);ctx.quadraticCurveTo(-2.6,-10,-4.6,-7.4);ctx.quadraticCurveTo(-6.6,-5.4,-8.6,-9.4);ctx.quadraticCurveTo(-10,-3.6,-12.4,-4.4);ctx.closePath();
  ctx.fillStyle=GR(-17,1,[[0,'#ffffff'],[.45,'#dfe6fb'],[1,'#93a2d4']]);fi();
  if(!ink){ctx.strokeStyle='#ffffffcc';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-11.4,-1);ctx.quadraticCurveTo(0,-7.6,11.4,-1);ctx.stroke()}
  C(-8.6,-10,1.5,'#7fe6ff');C(8.6,-10,1.5,'#7fe6ff');C(-12.4,-5,1.2,'#fff');C(12.4,-5,1.2,'#fff');C(0,-17.4,1.7,'#fff');
  ctx.beginPath();ctx.moveTo(0,-3.6);ctx.bezierCurveTo(-6.4,-7.6,-3.4,-12,0,-9);ctx.bezierCurveTo(3.4,-12,6.4,-7.6,0,-3.6);ctx.closePath();ctx.fillStyle='#ff4f9a';fi();
  if(!ink){E(-1.7,-8.3,1,.8,'#ffd0e4',-.4);C(-6.4,-3.8,.9,'#ff8fc4');C(6.4,-3.8,.9,'#ff8fc4')}ST(6,-12.6,.9*tw+.01,'#fff');ST(-4.4,-14,.6*(1-tw)+.01,'#fff')}
 else if(h===19){ /* Katzenohren-Haarreif */
  ctx.lineCap='round';ctx.strokeStyle='#2b2450';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-12.6,2.6);ctx.quadraticCurveTo(-9.6,-4.6,0,-4.6);ctx.quadraticCurveTo(9.6,-4.6,12.6,2.6);sk();ctx.lineCap='butt';
  for(const sd of[-1,1]){ctx.save();ctx.scale(sd,1);ctx.rotate(Math.max(0,Math.sin(time*2.2+sd)-.9)*1.2);ctx.beginPath();ctx.moveTo(2.8,-4.6);ctx.quadraticCurveTo(6,-12,11,-15.4);ctx.quadraticCurveTo(12.8,-15.8,13,-13.6);ctx.quadraticCurveTo(13.6,-6,12,-.4);ctx.quadraticCurveTo(8,-4,2.8,-4.6);ctx.closePath();ctx.fillStyle=GR(-15,0,[[0,'#4a3f80'],[1,'#2b2450']]);fi();
   if(!ink){ctx.beginPath();ctx.moveTo(5.8,-5.4);ctx.quadraticCurveTo(7.6,-9.6,10.8,-12.2);ctx.quadraticCurveTo(11.6,-7,10.6,-3.4);ctx.quadraticCurveTo(8.4,-5,5.8,-5.4);ctx.closePath();ctx.fillStyle='#ff8fc0';ctx.fill()}ctx.restore()}
  if(!ink){ctx.strokeStyle='#ffffff66';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-3,-5);ctx.lineTo(2.4,-5);ctx.stroke()}}
 else if(h===20){ /* Sonnenhut */
  ctx.beginPath();ctx.moveTo(-20,1);ctx.bezierCurveTo(-19,-5,-8,-6.6,0,-6.6);ctx.bezierCurveTo(8,-6.6,19,-5,20,1);ctx.bezierCurveTo(17.6,4.4,14,1.4,10,2.6);ctx.bezierCurveTo(6,4,4,2.4,0,2.8);ctx.bezierCurveTo(-4,2.4,-6,4,-10,2.6);ctx.bezierCurveTo(-14,1.4,-17.6,4.4,-20,1);ctx.closePath();ctx.fillStyle=GR(-6,4,[[0,'#fff3cf'],[1,'#eac67a']]);fi();
  if(!ink){ctx.strokeStyle='#d8ab5c';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-17,.2);ctx.quadraticCurveTo(-12,-2.6,-9,-2);ctx.moveTo(17,.2);ctx.quadraticCurveTo(12,-2.6,9,-2);ctx.moveTo(-8,1);ctx.quadraticCurveTo(0,-.4,8,1);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(-9.6,-2);ctx.bezierCurveTo(-10,-17,10,-17,9.6,-2);ctx.quadraticCurveTo(0,.8,-9.6,-2);ctx.closePath();ctx.fillStyle=GR(-14,-1,[[0,'#fff8df'],[1,'#f0d08a']]);fi();
  ctx.beginPath();ctx.moveTo(-9.6,-2);ctx.lineTo(-9.2,-6.4);ctx.quadraticCurveTo(0,-3.8,9.2,-6.4);ctx.lineTo(9.6,-2);ctx.quadraticCurveTo(0,.8,-9.6,-2);ctx.closePath();ctx.fillStyle='#ff6fae';fi();
  if(!ink)E(-4,-10,2.6,1.3,'rgba(255,255,255,.7)',-.5);
  for(let k=0;k<6;k++)C(dir*6+Math.cos(k*1.047)*2.3,-4.4+Math.sin(k*1.047)*2.3,1.6,'#fff');if(!ink)C(dir*6,-4.4,1.7,'#ffc83d')}
 else if(h===21){ /* Silvester-Zylinder mit Uhr kurz vor zwölf (bewusst ohne Jahreszahl) */
  for(const q of[[-8,-1.2,'#ff4f9a'],[8,1.2,'#22e4ff'],[0,.2,'#6ef0a0']]){ctx.strokeStyle=q[2];ctx.lineWidth=1.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(q[0]*.3,-19);ctx.quadraticCurveTo(q[0]*.7+Math.sin(time*5+q[0])*1.4,-24.6,q[0],-23.4);sk();ctx.lineCap='butt'}
  R(-17,-3.2,34,5.2,'#2a2980',2.6);R(-11.6,-20.6,23.2,19.4,GR(-20,-2,[[0,'#5350cc'],[1,'#2a2980']]),2.4);R(-12.4,-21.2,24.8,3.2,'#6a67e0',1.6);
  if(!ink){R(-15.4,-2.6,30.8,1.2,'rgba(255,255,255,.35)',.6);for(const q of[[-6.6,-15.8],[6.8,-16.2]])ST(q[0]*1.35,q[1],.55+.3*Math.sin(time*4+q[0]),'#fff2a8')}
  R(-11.9,-8.6,23.8,4.6,GR(-9,-4,[[0,'#fff0a0'],[1,'#ffb92e']]),.8);C(0,-10.6,7,'#ffc83d');
  if(!ink){C(0,-10.6,5.5,'#fffaf0');ctx.strokeStyle='#2a1450';ctx.lineCap='round';ctx.lineWidth=.9;ctx.beginPath();for(let k=0;k<4;k++){const a=k*1.5708;ctx.moveTo(Math.sin(a)*4.4,-10.6-Math.cos(a)*4.4);ctx.lineTo(Math.sin(a)*4.8,-10.6-Math.cos(a)*4.8)}ctx.stroke();ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-.2,-13);ctx.lineTo(0,-10.6);ctx.lineTo(-2,-14.1);ctx.stroke();ctx.lineCap='butt';C(0,-10.6,.9,'#ff4f9a');ST(6,-15.4,1.1*tw+.01,'#fff')}}
 else if(h===22){ /* Astronautenhelm: Glas durchsichtig, Gesicht bleibt sichtbar */
  R(-19.6,4.6,4.6,9.4,'#ff8a2e',2);R(15,4.6,4.6,9.4,'#ff8a2e',2);ctx.strokeStyle='#c9d2ea';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-s*17.4,5);ctx.lineTo(-s*18.4,-5);sk();C(-s*18.4,-6,1.9,Math.sin(time*5)>0?'#ff4a5a':'#ffb0b0');
  ctx.beginPath();ctx.ellipse(0,9.4,17.2,16.6,0,0,6.3);if(ink){ctx.strokeStyle='#1b1240';ctx.lineWidth=2.3;ctx.stroke();ctx.beginPath();ctx.ellipse(0,9.6,14.2,13.4,0,0,6.3);ctx.stroke()}
  else{ctx.ellipse(0,9.6,14.2,13.4,0,0,6.3);ctx.fillStyle=GR(-7,26,[[0,'#ffffff'],[.55,'#e3e9fb'],[1,'#a9b6dc']]);ctx.fill('evenodd');
   ctx.beginPath();ctx.ellipse(0,9.6,13.6,12.8,0,0,6.3);ctx.fillStyle='rgba(120,215,255,.13)';ctx.fill();ctx.lineCap='round';ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.9;ctx.beginPath();ctx.ellipse(0,9.6,11.4,10.8,0,3.5,4.25);ctx.stroke();ctx.beginPath();ctx.ellipse(0,9.6,11.4,10.8,0,4.42,4.5);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(0,9.6,11.6,11,0,.35,1);ctx.stroke();ctx.lineCap='butt';
   R(-2.8,-6.6,5.6,2.6,'#ff4a5a',1.2)}}
 else if(h===23){ /* Einhorn-Haarreif */
  ctx.lineCap='round';ctx.strokeStyle='#c79bff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-12.6,2.6);ctx.quadraticCurveTo(-9.6,-4.6,0,-4.6);ctx.quadraticCurveTo(9.6,-4.6,12.6,2.6);sk();ctx.lineCap='butt';
  for(const sd of[-1,1]){ctx.save();ctx.scale(sd,1);ctx.beginPath();ctx.moveTo(6,-4);ctx.quadraticCurveTo(7.4,-10,11.8,-12.4);ctx.quadraticCurveTo(14,-7,11.6,-.6);ctx.closePath();ctx.fillStyle='#fff';fi();if(!ink){ctx.beginPath();ctx.moveTo(8,-4);ctx.quadraticCurveTo(9,-7.6,11.2,-9.4);ctx.quadraticCurveTo(12,-6,10.8,-2.6);ctx.closePath();ctx.fillStyle='#ff9cc7';ctx.fill()}ctx.restore()}
  ctx.beginPath();ctx.moveTo(-3.6,-5);ctx.lineTo(dir*1.4,-22.6);ctx.lineTo(3.6,-5);ctx.closePath();ctx.fillStyle=GR(-22,-5,[[0,'#fff6bd'],[.5,'#ffd23f'],[1,'#f0a21c']]);fi();
  if(!ink){ctx.strokeStyle='#d98a12';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-2.6,-8);ctx.lineTo(3,-10);ctx.moveTo(-1.7,-12);ctx.lineTo(2.5,-13.8);ctx.moveTo(-.7,-16);ctx.lineTo(2,-17.2);ctx.stroke()}
  for(const q of[[-5,-4.4,2.7,'#7fd8ff'],[5,-4.4,2.7,'#ffe14a'],[0,-3.8,3.3,'#ff6fb0']]){for(let k=0;k<5;k++){const a=k*1.2566-1.57;C(q[0]+Math.cos(a)*q[2]*.6,q[1]+Math.sin(a)*q[2]*.6,q[2]*.55,q[3])}if(!ink)C(q[0],q[1],q[2]*.42,'#fff')}
  ST(dir*1.4,-22.6,1.1*tw+.01,'#fff')}
 else{
  ctx.save();ctx.rotate(Math.sin(time*4)*.04);
  ctx.fillStyle='#ffd91f';ctx.beginPath();ctx.moveTo(-dir*8,-6);ctx.quadraticCurveTo(-dir*13,-9,-dir*12,-12);ctx.quadraticCurveTo(-dir*10,-8,-dir*6,-3);ctx.closePath();fi();
  E(-dir*.5,-4.5,9.5,5.6,'#ffd91f');E(-dir*1.5,-4,4.6,3,'#ffbf1a',-.3*dir);C(dir*4.6,-11,4.6,'#ffd91f');
  E(dir*9.6,-10.3,3.2,1.6,'#ff8a1f');E(dir*9.6,-9.7,2.8,.9,'#e06a0a');
  C(dir*5.9,-12.3,.95,'#14141c');C(dir*6.2,-12.6,.3,'#fff');C(dir*3.2,-9.6,1.1,'rgba(255,130,120,.5)');E(-dir*3,-7,2.4,1.1,'rgba(255,255,255,.5)',-.4*dir);ctx.restore()}
 ctx.restore()}
function playerDraw(p){if(!p.alive)return;ctx.save();ctx.translate(p.x,p.y);
 if(p.inv>0&&!(p.shield>0)){ctx.save();ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.lineDashOffset=-time*50;ctx.beginPath();ctx.ellipse(p.w/2,p.h/2,p.w*.98,p.h*.74,0,0,6.3);ctx.stroke();ctx.restore()}
 if(p.shield>0){ctx.fillStyle='rgba(150,235,255,.35)';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.w/2,p.h/2,p.w*.98,p.h*.74,0,0,6.3);ctx.fill();ctx.stroke();ctx.fillStyle='#ffffffcc';ctx.beginPath();ctx.ellipse(p.w/2-13,p.h/2-15,5,3.5,-.7,0,7);ctx.fill()}
 ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(p.w/2,p.h+1,p.w*.6,4,0,0,6.3);ctx.fill();if(p.tm){ctx.beginPath();ctx.ellipse(p.w/2,p.h+1,p.w*.78,5.5,0,0,6.3);ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=['#ff2e4d','#3d7bff','#39ff6a','#ffe13c'][p.tm-1];ctx.lineWidth=3;ctx.stroke()}
 const i=p.ch!=null?p.ch:p.i,up=Math.max(i===3?12:i===11?13:i===2?8:i===10?9:i===5?12:i===7?8:i===21&&!(p.hat>=0)?19:i===20||i===22?9:(i===1||i===6||i===8||i===14||i===17)?5:0,p.hat>=0?HH[p.hat]:0);
 {const A=p.an,st=Math.max(-.12,Math.min(.14,-p.vy/2800)),W2=p.w;
  ctx.save();ctx.translate(W2/2,p.h);ctx.scale(1-st*.7,1+st);ctx.translate(-W2/2,-p.h);
  if(A){ctx.translate(0,-A.hop);const pp=A.pop>0?1-.7*(A.pop/.4)*(A.pop/.4):1;ctx.translate(W2/2,p.h);ctx.scale((1+.22*A.sq)*pp,(1-.22*A.sq)*pp);ctx.rotate(A.lean);ctx.translate(-W2/2,-p.h);
   if(A.rot){ctx.translate(W2/2,p.h/2);ctx.rotate(A.rot);ctx.translate(-W2/2,-p.h/2)}}
  if(A&&!p.nb){if(p.dir<0){ctx.translate(26,0);ctx.scale(-1,1)}posP(i,p.hat,p.col,posFl(p,A))}
  else{FIG(p,i,A);if(p.hat>=0)hatDraw(p.hat,p.dir)}
  ctx.restore()}
 if(mode>1&&p.tm&&p.pad==='bot'){ctx.fillStyle=['#ff2e4d','#3d7bff','#39ff6a','#ffe13c'][p.tm-1];ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(p.w/2-7,-18-up,14,13,5);ctx.fill();ctx.stroke()}
 if(p.air<5){const f=Math.max(0,p.air/5);ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.roundRect(p.w/2-19,-28-up,38,8,4);ctx.fill();ctx.fillStyle=f<.35?'#ff5a5f':'#5ee7ff';ctx.beginPath();ctx.roundRect(p.w/2-17,-26-up,34*f,4,2);ctx.fill()}
 if(p.em){const a=p.em.t,al=Math.max(0,Math.min(1,(1.6-a)*2.5));ctx.save();ctx.globalAlpha=al;
  if(p.em.k==='emo'){ctx.font='700 '+Math.round(24+Math.min(12,a*70))+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.em.e,p.w/2,-40-up-a*22)}
  else if(p.em.k==='heart'){ctx.fillStyle='#ff5a9d';for(let k=0;k<3;k++){const ph=a-k*.18;if(ph<0)continue;const hx=p.w/2+(k-1)*9+Math.sin(ph*6+k*2)*5,hy=-30-up-ph*34,s=4.6+k*.7;
    ctx.beginPath();ctx.moveTo(hx,hy+s*.9);ctx.bezierCurveTo(hx-s*1.6,hy-s*.2,hx-s*.9,hy-s*1.4,hx,hy-s*.5);ctx.bezierCurveTo(hx+s*.9,hy-s*1.4,hx+s*1.6,hy-s*.2,hx,hy+s*.9);ctx.fill()}}
  else{ctx.translate(p.w/2,-36-up);ctx.rotate(Math.sin(a*14)*.5);ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.roundRect(-5,-3,10,9,3);ctx.fill();
   for(let k=0;k<4;k++){ctx.beginPath();ctx.roundRect(-5+k*2.7,-10-(k===1||k===2?2:0),2.4,8,1.2);ctx.fill()}
   ctx.beginPath();ctx.roundRect(-9,0,5,2.6,1.3);ctx.fill()}
  ctx.restore()}
 ctx.restore()}
/* Pose eines Flood-Spielers aus dem Spielstand; Zeit in 48 Stufen, damit der Pfad-Zwischenspeicher begrenzt bleibt */
function posFl(p,A){const S=(n,u)=>ANIM[n].f(Math.round(u*48)/48),z=k=>Math.round(Math.sin(k)*4)/4;let P;
 if(A.geist||A.tum)P=S('treffer',.2);
 else if(A.panic||p.held){P=S('sprung',1);P.h=[[-7,5+z(time*30)*3],[33,5+z(time*30+2)*3]];P.eye='aua';P.mo='auf'}
 else if(A.cheer)P=S('jubel',(p.em.t/.86)%1);
 else if(A.lg>0)P=S('schlagen',.42+.4*(1-A.lg/.22));
 else if(!p.on)P=S('sprung',Math.max(0,Math.min(1,(p.vy+430)/900)));
 else if(Math.abs(p.vx)>15)P=S('laufen',(A.wt*.21)%1);
 else P=S('stehen',(time/2.4+p.i*.13)%1);
 if(p.carry&&!A.lg){P.h=[[1,-3],[25,-3]];P.fr=[0,0]}
 if(p.air<2&&!P.mo)P.mo='auf';return P}
/* ---------- Posen fuer die Spiele: ANIM[name].f(0..1), gezeichnet ueber PA.pose ---------- */
const {ANIM,posZ,posP}=(()=>{
/* Posen als reine Funktion von Animation und Zeit (0..1), dadurch vorzeichenbar.
   x,y,r,k,sx,sy = Koerper (Drehpunkt Fuesse), j = Sprunghoehe, f = Fuesse [x,y,Drehung] am Boden, h = Haende, fr = Arm vor dem Koerper, hs = Handgroesse,
   tl/tt = Schweif Wurzel/Spitze, ea = Ohren, hy/hr = Hut hinkt nach, eye/mo/br = Gesicht */
const RUHE={x:0,y:0,r:0,k:0,sx:1,sy:1,j:0,f:[[7.4,35.2,0],[18.2,35.2,0]],h:[[-3.4,24.4],[29.4,24.4]],fr:[0,0],hs:[1,1],tl:.32,tt:.5,ea:0,hy:0,hr:0,eye:'',mo:'',br:0};
const TAU=Math.PI*2,sanft=u=>u*u*(3-2*u),raus=u=>1-(1-u)**3;
const misch=(a,b,u)=>Array.isArray(a)?a.map((v,i)=>misch(v,b[i],u)):typeof a==='number'?a+(b-a)*u:a;
/* Schluesselbilder: [Zeit, Werte, Verlauf]; Text und fr gelten ab dem jeweiligen Schluessel */
const folge=(K,u)=>{let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;const A={...RUHE,...K[i][1]},B={...RUHE,...K[i+1][1]},w=Math.max(0,Math.min(1,(u-K[i][0])/(K[i+1][0]-K[i][0]))),P={};
 for(const n in A)P[n]=n==='fr'||n==='br'?A[n]:misch(A[n],B[n],(K[i+1][2]||sanft)(w));return P};
const ANIM={
 stehen:{s:2.4,n:10,f(u){const a=Math.sin(u*TAU),b=Math.sin(u*TAU-.7);return{...RUHE,sy:1+a*.022,sx:1-a*.014,h:[[-3.4-a*.5,24.4-b*.9],[29.4+a*.5,24.4-b*.9]],tl:.32+Math.sin(u*TAU)*.08,tt:.5+Math.sin(u*TAU-1.1)*.75,ea:u>.4&&u<.47?-.16:0,hy:b*.25,eye:u>.7&&u<.76?'zu':''}}},
 laufen:{s:.5,n:10,f(u){const P={...RUHE,f:[],h:[]},b=Math.cos((2*u-.14)*TAU);
  for(const k of[0,1]){const c=(u+k/2)%1,A=9,m=k?15.6:11;let x,y=35.2,r=0;
   if(c<.5){const v=c*2;x=A-2*A*v;r=v<.12?-.34*(1-v/.12):v>.72?(v-.72)/.28*.55:0;y-=v>.72?(v-.72)/.28*1.2:0}
   else{const v=(c-.5)*2;x=-A+2*A*sanft(v);y-=1.2*(1-v)+7*Math.sin(Math.PI*Math.min(1,v*1.04))**1.1;r=.55+.55*Math.sin(Math.PI*v)-v*.89}
   P.f.push([m+x,y,r]);
   const w=-Math.cos((c-.02)*TAU);P.h.push([(k?28.4:-1.6)+w*(k?4.6:4.2),25-Math.max(0,w)*(k?5:2.6)-Math.max(0,-w)*1.8])}
  return{...P,x:1.2,y:-3+b*1.7,r:.12+Math.sin(u*TAU)*.02,sy:1-b*.045,sx:1+b*.035,fr:[1,0],hs:[1.06,1],tl:.3+Math.sin(2*u*TAU)*.1,tt:-.3+Math.sin(2*u*TAU-1.3)*.8,ea:-.13-Math.sin((2*u-.3)*TAU)*.07,hy:.5-Math.sin((2*u-.14)*TAU)*.5,hr:-.04}}},
 schlagen:{s:.42,n:9,f(u){const aus={x:-4,y:1,r:-.17,k:0,sx:1.06,sy:.93,f:[[5,35.2,0],[18.6,34.4,-.28]],h:[[-1.5,22],[15.5,27]],fr:[1,1],hs:[1.05,1.35],tl:.25,tt:-.4,ea:.1,mo:'biss',br:1},
   hau={x:5.5,y:.6,r:.19,sx:1.1,sy:.95,f:[[-.6,34.4,.42],[24,35.2,0]],h:[[-6,19],[41.5,18]],fr:[0,1],hs:[1,1.62],tl:.5,tt:1.1,ea:-.16,hy:.8,hr:-.09,mo:'froh',br:1};
  return folge([[0,{mo:'biss',br:1,fr:[1,1]}],[.3,aus,raus],[.4,{...hau,h:[[-6,19],[45,17.6]],hs:[1,1.75],x:7},u=>u*u],[.52,hau],[.7,{...hau,x:4.9,h:[[-6,20],[40,18.4]]}],[1,{}]],u)}},
 treffer:{s:.62,n:10,f(u){const a={x:-5.5,y:-.5,r:-.34,sx:.94,sy:1.05,j:3.4,f:[[8.6,34.6,-.3],[23.4,31.6,-.75]],h:[[-7,11.5],[36.4,11]],fr:[0,0],hs:[1.05,1.05],tl:.7,tt:1.4,ea:-.22,hy:2.6,hr:-.12,eye:'aua',mo:'auf'};
  return folge([[0,{...a,x:1.5,r:.1,j:0,sx:.84,sy:1.1,f:RUHE.f,h:[[-2,20],[28.5,20]],ea:0,hy:0,hr:0}],[.17,a,raus],[.42,{...a,x:-7,r:-.24,j:0,sx:1.05,sy:.95,f:[[1,35.2,0],[17.6,34,-.5]],h:[[-5,15],[30,17]],tt:-.2,hy:-.4,ea:.12,fr:[0,0]}],[.64,{x:-4,r:.1,y:.6,sx:1.05,sy:.95,f:[[2.6,35.2,0],[14.8,35.2,0]],h:[[-4,20],[30.4,21]],tt:1,eye:'aua',mo:'auf',fr:[0,0]}],[.82,{x:-1,r:-.05,eye:'zu'}],[1,{}]],u)}},
 sprung:{s:1,n:7,f(u){return folge([[0,{y:-.6,r:.08,sx:.93,sy:1.09,f:[[8,36,.5],[17,35,.35]],h:[[-5.6,15],[31.6,13]],hs:[1,1],tl:.05,tt:-.5,ea:.14,hy:-.3}],[.5,{y:-.4,r:.03,sx:1.02,sy:.99,f:[[8.6,33.4,.3],[19.6,32.4,-.25]],h:[[-7,17.6],[33,17]],tl:.35,tt:.5,ea:-.04,hy:1}],[1,{y:-.6,r:-.05,sx:.96,sy:1.05,f:[[5.8,35.6,.12],[20.6,34.8,-.35]],h:[[-7.4,5.6],[33.4,5.2]],tl:.8,tt:1.4,ea:-.24,hy:2.4,hr:-.05}]],u)}},
 block:{s:1,n:1,f(){return{...RUHE,y:2,sx:1.09,sy:.89,f:[[5.6,35.2,0],[20,35.2,0]],h:[[10,22.6],[17.6,24]],fr:[1,1],hs:[1.3,1.3],ea:.14,tl:.2,tt:-.2,hy:-.3,mo:'biss',br:1}}},
 jubel:{s:.86,n:12,f(u){const tief={y:2.6,sx:1.12,sy:.85,h:[[-5,25.6],[31,25.6]],tl:.25,tt:-.1,ea:.12,eye:'froh',mo:'froh',hs:[1,1]};
  if(u<.16||u>=.72){const v=u<.16?u+.28:u-.72;/* Landen, Nachfedern und Ausholen gehen ineinander ueber */
   return folge([[0,{...tief,y:0,sx:.97,sy:1.03,h:[[-6,5],[32,5]],tl:.5,tt:1.1}],[.07,{...tief,y:3.4,sx:1.18,sy:.79,h:[[-7,18],[33,18]],hy:-.4,tt:.9},raus],[.2,{...tief,y:1,sx:1.05,sy:.93,h:[[-5.4,23.4],[31.4,23.4]],hy:.8}],[.34,tief],[.44,{...tief,y:-.6,sx:.92,sy:1.1,h:[[-7,8],[33,8]],hy:-.3,tt:-.5},w=>w*w]],v)}
  const v=(u-.16)/.56,j=4*v*(1-v),z=Math.sin(v*TAU*2);return{...RUHE,j:15*j,y:-.6*(1-v),r:Math.sin(v*TAU)*.07,sx:.92+.05*v+.05*j,sy:1.1-.07*v-.06*j,f:[[7.4+1.6*j,35.2+1.6*j,.45*j],[18.2+2.6*j,35.2-1*j,-.4*j]],h:[[-7+z*1.7+v,8-7.4*j-3*v*(1-j)],[33+z*1.7-v,8-7.4*j-3*v*(1-j)]],hs:[1.05,1.05],tl:.25+.25*v,tt:-.5+1.6*v,ea:.1-.24*v,hy:-.3+2.2*v*(j*.8+.1),eye:'froh',mo:'froh'}}}};
const posZ=(ch,hat,rgb,n,u)=>posP(ch,hat,'rgb('+rgb+')',ANIM[n].f(u)),posP=(ch,hat,col,P)=>{const M=P.M=new DOMMatrix().translate(13+P.x,31+P.y).rotate(P.r*57.2958).multiply(new DOMMatrix([1,0,P.k,1,0,0])).scale(P.sx,P.sy).translate(-13,-31);P.Mi=M.inverse();FIG.set(P);const fq=FXQ;FXQ=0;
 try{ctx.save();ctx.translate(0,-P.j);ctx.transform(M.a,M.b,M.c,M.d,M.e,M.f);FIG({i:0,ch,hat,vx:0,vy:0,on:true,dir:1,air:5,nb:1,col},ch,null);
  if(hat>=0){ctx.save();ctx.translate(13,4-P.hy);ctx.rotate(P.hr);ctx.translate(-13,-4);hatDraw(hat,1);ctx.restore()}FIG.spaet();ctx.restore()}finally{FIG.set(null);FXQ=fq}const q=M.transformPoint({x:P.h[1][0],y:P.h[1][1]});return{j:P.j,x:q.x-13,y:q.y-37-P.j}};
return{ANIM,posZ,posP}})();
/* g = Zeichenflaeche (60 x 76,7 Einheiten), rgb = Teamfarbe oder leer */
window.FIGUR=(g,ch,hat,co,rgb,t)=>{ctx=g;time=t;playerDraw({i:0,ch,hat,x:18,y:26,w:26,h:38,vx:0,vy:0,on:true,dir:1,alive:true,air:5,col:'rgb('+(rgb||PRGB[co]||PRGB[0])+')',inv:0,shield:0})}})();
