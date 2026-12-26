// ---- time map: everything below is written in ORIGINAL-video seconds, T() converts to the new edit
const SEG=[[2.15,5.75],[6.95,13.72],[14.05,19.86],[20.36,27.44],[28.9,33.92],[34.55,40.9],[42.38,45.5],[60,62.845],[48.52,53.55]],LEAD=.45,GAP=.32,HOLD=1.75;
const AN=[[[2.15, 0], [2.26, 0.04], [2.34, 0.14], [2.52, 0.3], [2.68, 0.48], [2.84, 0.7], [3.0, 0.9], [3.18, 1.06], [3.5, 1.4], [3.76, 1.92], [4.08, 2.26], [4.26, 2.46], [4.94, 3.02], [5.16, 3.38], [5.75, 3.968]], [[6.95, 0], [7.12, 0.04], [7.54, 0.78], [7.94, 1.18], [8.28, 1.5], [9.38, 2.98], [9.74, 3.32], [10.34, 4.24], [10.38, 4.26], [10.56, 4.44], [10.78, 4.64], [11.2, 5.12], [11.44, 5.3], [11.72, 5.62], [11.96, 6.0], [12.1, 6.26], [12.16, 6.62], [12.4, 6.68], [12.78, 7.04], [13.12, 7.44], [13.72, 8.0]], [[14.05, 0], [14.16, 0.04], [14.26, 0.22], [14.56, 0.68], [14.9, 1.18], [15.38, 1.68], [15.94, 2.32], [16.58, 2.96], [17.28, 3.02], [17.36, 3.9], [17.56, 4.08], [17.74, 4.28], [17.9, 4.46], [18.06, 4.68], [18.26, 4.86], [18.62, 5.26], [18.92, 5.6], [19.2, 5.9], [19.6, 6.24], [19.86, 6.443]], [[20.36, 0], [20.44, 0.04], [20.64, 0.22], [20.86, 0.42], [21.16, 0.72], [21.5, 1.0], [21.98, 1.46], [22.48, 2.0], [22.56, 2.1], [23.0, 2.5], [23.7, 3.1], [24.16, 3.56], [24.44, 3.76], [25.1, 4.54], [25.48, 4.96], [25.88, 5.52], [26.28, 5.82], [26.8, 6.3], [27.18, 6.6], [27.44, 6.848]], [[28.9, 0], [28.96, 0.04], [29.1, 0.26], [29.32, 0.46], [29.58, 0.7], [29.86, 1.18], [30.1, 1.52], [30.32, 1.9], [30.64, 2.7], [30.82, 2.96], [31.16, 3.38], [31.46, 3.7], [32.1, 4.36], [32.32, 5.14], [32.46, 5.26], [32.72, 5.66], [33.1, 6.2], [33.38, 6.48], [33.92, 7.061]], [[34.55, 0], [34.88, 0.04], [35.08, 0.28], [35.26, 0.42], [35.68, 0.84], [36.12, 1.28], [36.32, 1.5], [36.58, 1.76], [36.84, 1.96], [37.14, 2.26], [37.56, 2.8], [37.98, 3.22], [38.26, 3.42], [38.58, 3.48], [38.84, 3.8], [39.08, 3.96], [39.32, 4.16], [39.92, 4.66], [40.28, 5.08], [40.9, 5.696]], [[42.38, 0], [42.46, 0.04], [42.56, 0.14], [42.74, 0.34], [43.22, 0.82], [43.54, 1.32], [43.84, 1.56], [44.06, 1.72], [44.46, 2.04], [44.8, 2.28], [45.0, 2.46], [45.5, 2.965]], [[60, 0], [60.18, 0.14], [60.62, 0.64], [60.94, 1.18], [61.38, 1.5], [61.6, 1.68], [61.94, 1.98], [62.3, 2.2], [62.42, 2.3], [62.7, 2.52], [62.845, 2.9]], [[48.52, 0], [48.68, 0.12], [48.82, 0.26], [49.18, 0.58], [49.46, 0.9], [49.7, 1.1], [50.1, 1.48], [50.6, 1.94], [50.82, 2.14], [51.12, 2.36], [51.44, 2.68], [51.88, 3.14], [52.16, 3.42], [52.34, 3.56], [52.8, 4.04], [53.04, 4.28], [53.28, 4.52], [53.55, 4.736]]];const VD=AN.map(a=>a[a.length-1][1]);let acc=LEAD;const MAP=SEG.map(([a,b],i)=>{const m=[a,b,acc];acc+=VD[i]+(a==34.55?HOLD:a==42.38?.25:GAP);return m});
const EM={'🫀':'anatomical_heart','🧠':'brain','🩸':'drop_of_blood','👟':'running_shoe','🥗':'green_salad','😴':'sleeping_face','🍷':'wine_glass','❤️':'red_heart','⚖️':'balance_scale','🔖':'open_book','🩺':'stethoscope'};
const EI=(e,s)=>`<img src="em/${EM[e]}.png" style="width:${s}px;height:${s}px;display:inline-block;vertical-align:middle">`;
const T=o=>{let m=MAP[0];for(const s of MAP)if(o>=s[0]-.2&&s[0]>=m[0])m=s;const P=AN[MAP.indexOf(m)];if(o<=m[0])return m[2]+o-m[0];for(let k=1;k<P.length;k++)if(o<=P[k][0]){const[a,b]=P[k-1],[c,d]=P[k];return m[2]+b+(o-a)/(c-a)*(d-b)}const e=P[P.length-1];return m[2]+e[1]+o-e[0]};
const DUR=acc-GAP+3.0;window.DUR=DUR;window.SEGMAP=MAP;window.SFX=[];
const sfx=(n,t,g=1)=>SFX.push([n,+t.toFixed(3),g]);
const st=document.getElementById('stage'),tl=gsap.timeline({paused:true});
const el=(p,c='',css='',h='')=>{const d=document.createElement('div');d.className=c;d.style.cssText=css;d.innerHTML=h;p.appendChild(d);return d};
// ---- backgrounds
const bgs=el(st,'bg');
function blobs(p,a,b){[[a,-300,-500,260,160],[b,950,250,-240,-200],[a,700,-900,-200,300]].forEach(([c,x,y,dx,dy],i)=>{const d=el(p,'blob',`left:${x}px;top:${y}px;background:radial-gradient(closest-side,${c},transparent)`);tl.fromTo(d,{x:0,y:0},{x:dx,y:dy,duration:DUR,ease:'none'},0)})}
const base=el(bgs,'bg','background:#f1f7fb');blobs(base,'#cbe0ff','#cdeee3');
function wipe(o,col,a,b,cx=960,cy=540,raw){const t=raw?o:T(o),d=el(bgs,'bg',`background:${col}`);blobs(d,a,b);
 if(/^#(14263d|1f6fe5|f1f7fb)$/.test(col)){d.style.boxShadow='0 -40px 120px #0a2a6633';tl.fromTo(d,{y:1240},{y:0,duration:.9,ease:'power3.inOut'},t-.45)}else tl.fromTo(d,{opacity:0},{opacity:1,duration:.85,ease:'sine.inOut'},t-.3);sfx('whoosh',t+.05,.45);return d}
// ---- captions
function cap(p,x,y,size,lines,o={}){const c=el(p,'cap '+(o.ctr===false?'':'ctr'),`left:${x}px;top:${y}px;font-size:${size}px;${o.ctr===false?'':'transform:translateX(-50%);'}${o.css||''}`);
 lines.forEach(L=>{const l=el(c,'ln',L.css||'');(L.w||L).forEach(([txt,t,k='',s])=>{const w=el(l,'w '+k,s?`font-size:${s}px;line-height:1.05;`:'');w.textContent=txt;if(/hl|ul/.test(k))w.appendChild(document.createElement('i'));
  const tt=(o.raw?t:T(t))-.1,key=k&&!/^(sm|wh)$/.test(k);
  if(key){tl.fromTo(w,{opacity:0,scale:.72,y:30,rotation:(o.rot??-3)},{scale:1,y:0,rotation:0,duration:.7,ease:'back.out(1.35)'},tt);tl.fromTo(w,{filter:'blur(12px)'},{filter:'blur(0px)',duration:.26,ease:'power2.out'},tt);tl.to(w,{opacity:1,duration:.16},tt);sfx('pop',tt+.04,.4)}
  else{tl.fromTo(w,{opacity:0,y:22,filter:'blur(7px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.55,ease:'power3.out'},tt)}
  const i=w.querySelector('i');if(i)tl.fromTo(i,{scaleX:0},{scaleX:1,duration:.5,ease:'power3.inOut'},tt+.22)})});return c}
const out=(e,t,v={})=>tl.to(e,{y:'-=70',opacity:0,scale:.985,filter:'blur(9px)',duration:.5,ease:'power1.inOut',...v},t);
const push=(e,t)=>tl.to(e,{y:'-=1000',duration:.9,ease:'power3.inOut'},t-.45).to(e,{opacity:0,duration:.3,ease:'none'},t+.02);
const scene=(a,b)=>{const s=el(st,'sc'),i=el(s,'in');s.style.visibility=a>0?'hidden':'visible';if(a>0)tl.set(s,{visibility:'visible'},a);tl.fromTo(i,{scale:1},{scale:1.035,duration:b-a,ease:'none'},a);tl.set(s,{visibility:'hidden'},b);return i};
const pop=(e,t,f={},v={})=>tl.fromTo(e,{opacity:0,scale:.7,y:60,...f},{opacity:1,scale:1,y:0,duration:.85,ease:'back.out(1.3)',...v},t);
const float=(e,t,d,a=12)=>{const i=e.firstElementChild||e};
// ---- pieces
const gauge=(id,val,size,lab,fs)=>`<svg width="${size}" height="${size*.86}" viewBox="0 0 200 172"><defs><linearGradient id="${id}"><stop offset="0" stop-color="#ee5a72"/><stop offset=".5" stop-color="#ffca5c"/><stop offset="1" stop-color="#3fc193"/></linearGradient></defs><path d="M35 150A86 86 0 1 1 165 150" fill="none" stroke="#dfe8f0" stroke-width="15" stroke-linecap="round"/><path class="arc" d="M35 150A86 86 0 1 1 165 150" fill="none" stroke="url(#${id})" stroke-width="15" stroke-linecap="round" pathLength="100" stroke-dasharray="0 200"/><text class="num" x="100" y="112" text-anchor="middle" font-family="DM" font-size="62" fill="#14263d">0</text><text x="100" y="143" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="#119c8c">${lab}</text></svg>`;
function runGauge(r,v,t){const a=r.querySelector('.arc'),n=r.querySelector('.num'),o={v:0};tl.fromTo(o,{v:0},{v,duration:1.3,ease:'power3.out',onUpdate(){a.setAttribute('stroke-dasharray',o.v+' 200');n.textContent=Math.round(o.v)}},t)}
let gid=0;function report(p,css){const c=el(p,'card rep',css,`<h3>Health Report</h3><div class="m">NCMA · Personalized for you</div><div style="text-align:center;margin-top:26px" class="g">${gauge('g'+gid++,73,330,'Good')}</div><div class="tiles">${[['🫀','Heart'],['🧠','Brain'],['🩸','Blood sugar'],['👟','Activity'],['🥗','Diet'],['😴','Sleep']].map(([a,b])=>`<div class="tile"><b>${EI(a,50)}</b>${b}</div>`).join('')}</div>`);return c}
const WA=(s,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path d="M16.6 14c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.600-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.300-.9.900-.9 2.100s.9 2.400 1 2.600c.1.200 1.800 2.700 4.300 3.800 1.600.7 2.200.700 3 .600.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.4-.300z"/></svg>`;
const ENV=(s,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="2.500" y="5" width="19" height="14" rx="3"/><path d="M3.500 7.200 12 13l8.500-5.800"/></svg>`;
const DL=(s,c)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20.500h14"/></svg>`;
const CK=(s,c)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path class="ck" d="M5 12.500l5 5L19.500 7" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1"/></svg>`;

// ================= backgrounds order
wipe(6.95,'#14263d','#1f4c63','#2b3560');
const bgOut=T(10.2);wipe(10.1,'#f1f7fb','#cbe0ff','#cdeee3',1500,900);
wipe(T(13.72)+.02,'#dff1ea','#d4e7ff','#bfe6da',300,1000,1);
wipe(T(19.86)-.02,'#1f6fe5','#41a3f5','#0fa08f',960,1100,1);
wipe(T(27.44)-.02,'#f1f7fb','#d0e4ff','#d5eee6',1500,600,1);
wipe((T(40.9)+HOLD-.35)+.02,'#bfe8dc','#e8fbf3','#a6d2f6',600,540,1);
wipe(T(62.845)+.02,'#14263d','#1f4c63','#3a3464',960,540,1);
wipe(51.8,'#f1f7fb','#cbe0ff','#cdeee3',960,560);

// ================= 1 hook
{const E=T(6.95),s=scene(0,E+.6);
 const a=cap(s,960,300,74,[[['Let',2.26],['me',2.34],['show',2.52],['you',2.68],['how',2.84],['to',3.0]],{css:'margin-top:26px',w:[['receive',3.18,'insi co',250],['&',3.5,'sm',110],['open',3.74,'unb',170]]}]);
 out(a,T(4.26)-.3,{duration:.3});
 const r=report(s,'left:1180px;top:160px');tl.fromTo(r,{y:1100,rotation:22,rotationY:-50,transformPerspective:1600,scale:.8},{y:0,rotation:5,rotationY:-10,scale:1,duration:1.15,ease:'back.out(1.1)'},T(4.0));tl.to(r,{y:-14,rotation:3.5,duration:1.6,ease:'sine.inOut'},T(4.0)+1.15);runGauge(r,73,T(4.7));sfx('whoosh',T(4.0),.7);
 const b=cap(s,150,165,84,[[['your',4.24]],{w:[['Personalized',4.26,'hand co ul',225]]},{css:'margin-top:34px',w:[['Health',4.94,'dm',205]]},{w:[['Report',5.16,'dm te',205]]}],{ctr:false});
 push(b,T(6.95));push(r,T(6.95))}

// ================= 2 NCMA
{const A=T(6.95),s=scene(A,T(10.2)+.5),rows=[['N','euro',8.28,'insi','#8ff0df'],['C','ardio',8.62,'anton','#78b6ff'],['M','etabolic',8.92,'pac','#ffe066'],['A','ssessment',9.38,'space','#ffb0c6']];
 const g=el(s,'abs','inset:0');const c=cap(g,960,790,66,[[['stands',7.54,'wh'],['for',7.94,'wh']]]);out(c,T(8.2)-.1,{duration:.3});
 rows.forEach(([L,rest,t,f,col],i)=>{const ch=el(g,'abs',`left:0;top:0;width:300px;height:300px;border-radius:78px;background:${col};color:#14263d;display:grid;place-items:center;font:190px Syne;will-change:transform`,L);
  const x0=960-690+i*360,y0=370,x1=520,y1=110+i*215;tl.fromTo(ch,{x:x0,y:y0+500,rotation:-30,scale:.5,opacity:0},{x:x0,y:y0,rotation:0,scale:1,opacity:1,duration:.75,ease:'back.out(1.7)'},A+.12+i*.11);sfx('pop',A+.2+i*.11,.8);
  tl.to(ch,{x:x1-70,y:y1-70,scale:.56,duration:.75,ease:'expo.inOut'},T(8.28)-.38+i*.06);
  const w=el(g,'abs '+f,`left:${x1+205}px;top:${y1-8}px;height:190px;display:flex;align-items:center;font-size:${f=='pac'?112:f=='anton'?138:f=='insi'?176:138}px;color:#fff;white-space:nowrap;text-transform:none;line-height:1.3`,`<span style="color:${col}">${L}</span>${rest}`);
  tl.fromTo(w,{opacity:0,x:-110,filter:'blur(16px)',scale:.8,transformOrigin:'0 50%'},{opacity:1,x:0,filter:'blur(0px)',scale:1,duration:.6,ease:'back.out(1.6)'},T(t)-.05);sfx('pop',T(t),.9)});
 push(g,T(10.1))}

// ================= 3 heart brain metabolic
{const A=T(10.2),E=T(13.72)+.02,s=scene(A-.1,E+.6),g=el(s,'abs','inset:0');
 cap(g,960,84,72,[[['It',10.3],['helps',10.42],['you',10.56],['understand',10.78,'frau te hl',92],['your',11.2]]]);
 const ecg=el(g,'abs','left:0;top:430px',`<svg width="1920" height="300" viewBox="0 0 1920 300" fill="none" stroke="#1f6fe5" stroke-opacity=".35" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path class="e" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" d="M0 150H250l30-50 34 120 44-210 46 260 34-160 24 40H880l30-50 34 120 44-210 46 260 34-160 24 40H1500l30-50 34 120 44-210 46 260 34-160 24 40H1920"/></svg>`);
 tl.to(ecg.querySelector('.e'),{strokeDashoffset:0,duration:3,ease:'none'},T(10.4));
 [['heart','Heart',11.44,'play','#ffe0e7','#c92f55',300],['brain','Brain',11.9,'brico','#cdeee6','#0f7d70',285],['drop','Metabolic',12.36,'mono','#dbe2f4','#14263d',290]].forEach(([im,n,t,f,bg,col,h],i)=>{
  const c=el(g,'card',`left:${225+i*510}px;top:262px;width:450px;height:560px;background:${bg};text-align:center`,`<img src="${im}.png" style="position:absolute;left:50%;top:60px;height:${h}px;transform:translateX(-50%)"><div class="${f}" style="position:absolute;left:0;right:0;bottom:46px;font-size:${f=='mono'?70:94}px;color:${col};line-height:1.2">${n}</div>`);
  tl.fromTo(c,{y:900,rotation:(i-1)*10+8,scale:.7},{y:0,rotation:(i-1)*2.5,scale:1,duration:.8,ease:'back.out(1.35)'},T(t)-.22);sfx('whoosh',T(t)-.2,.45);sfx('pop',T(t)+.06,1);
  const m=c.querySelector('img');gsap.set(m,{xPercent:-50,x:0,transform:'none'});tl.fromTo(m,{scale:0,rotation:-30},{scale:1,rotation:0,duration:.7,ease:'back.out(2.4)'},T(t)-.02);
  if(i==0)for(let k=0;k<3;k++){const b=T(t)+.75+k*.62;tl.to(m,{scale:1.1,duration:.1,ease:'power2.out'},b).to(m,{scale:1,duration:.14},b+.1).to(m,{scale:1.07,duration:.1},b+.24).to(m,{scale:1,duration:.22},b+.34)}
  else tl.to(m,{y:-14,duration:.9,ease:'sine.inOut',yoyo:true,repeat:1},T(t)+.75)});
 cap(g,960,878,72,[[['health',12.78],['risks.',13.12,'syne co',118]]]);out(g,E)}

// ================= 4 recommendations + steps
{const A=T(14.05),M=T(17.3)-.1,E=T(19.86)-.02,s=scene(A-.2,E+.6),g=el(s,'abs','inset:0');
 cap(g,140,250,74,[[['Your',14.16],['report',14.26],['also',14.56],['includes',14.9]],{css:'margin-top:26px',w:[['personalized',15.38,'hand co',210]]},{w:[['recommendations',15.94,'frau hl',124]]}],{ctr:false,css:'z-index:3;'});
 [['🥗','Eat more veg & fruit','#fff',15.6],['👟','Move a little more','#fff',15.9],['🍷','Cut down on alcohol','#fff',16.2],['😴','Sleep well','#fff',16.5]].forEach(([e,n,b,t],i)=>{const c=el(g,'card',`left:${1180+(i%2)*60}px;top:${150+i*200}px;width:600px;height:160px;display:flex;align-items:center;gap:26px;padding:0 34px;font:700 36px Inter;letter-spacing:-.03em;white-space:nowrap`,`${EI(e,92)}${n}`);
  tl.fromTo(c,{x:900,rotation:14},{x:0,rotation:(i%2?1.6:-1.6),duration:.85,ease:'back.out(1.2)'},T(t)-.25);sfx('click',T(t),.8)});
 out(g,M-.1,{x:-260,y:0,duration:.42});
 const h=el(s,'abs','inset:0');
 cap(h,130,130,74,[[['to',17.3],['help',17.36],['you',17.56],['take',17.74],['the',17.9]],{css:'margin-top:14px',w:[['next',18.02,'anton co',230],['steps',18.26,'anton',230]]}],{ctr:false,css:'z-index:3;'});
 cap(h,130,545,74,[[['towards',18.62]],{w:[['better',18.92,'pac te',128],['health',19.2,'pac te',128]]}],{ctr:false,css:'z-index:3;'});
 const bx=i=>1010+i*168,bh=[190,330,470,610,760];bh.forEach((H,i)=>{const b=el(h,'abs',`left:${bx(i)}px;bottom:-60px;width:150px;height:${H}px;border-radius:40px 40px 0 0;background:linear-gradient(${['#bfe6da','#8fd8c8','#54c2ae','#119c8c','#1f6fe5'][i]},#ffffff55);transform-origin:50% 100%`);tl.fromTo(b,{scaleY:0},{scaleY:1,duration:.7,ease:'back.out(1.5)'},M+.12+i*.09)});
 const b=el(h,'abs','left:0;top:0;width:104px;height:104px;border-radius:50%;background:#14263d;display:grid;place-items:center;box-shadow:0 20px 30px -10px #14263d66',`${EI('❤️',66)}`);
 const px=i=>bx(i)+23,py=i=>1080+60-bh[i]-112,h0=M+.6,dt=.36;tl.fromTo(b,{x:px(0)-260,y:1200},{x:px(0),duration:.5,ease:'none'},h0-.5).to(b,{keyframes:{y:[1200,py(0)-190,py(0)]},duration:.5},h0-.5);
 for(let i=1;i<5;i++){const t0=h0+(i-1)*dt;tl.to(b,{x:px(i),duration:dt-.04,ease:'none'},t0);tl.to(b,{y:py(i)-60,duration:(dt-.04)*.6,ease:'power2.out'},t0).to(b,{y:py(i),duration:(dt-.04)*.4,ease:'power2.in'},t0+(dt-.04)*.6);sfx('pop',t0+dt-.05,.6)}
 tl.to(b,{scale:1.35,duration:.3,ease:'back.out(3)'},h0+4*dt);push(h,T(19.86)-.02)}

// ================= 5 completed -> sent
{const A=T(20.36),M=T(22.3),E=T(27.44)-.02,s=scene(A-.2,E+.6),g=el(s,'abs','inset:0');
 const ring=el(g,'abs','left:1180px;top:270px;width:540px;height:540px',`<svg width="540" height="540" viewBox="0 0 540 540"><circle cx="270" cy="270" r="225" fill="#ffffff22" stroke="#ffffff44" stroke-width="34"/><circle class="r" cx="270" cy="270" r="225" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" transform="rotate(-90 270 270)"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center">${CK(300,'#fff')}</div>`);
 pop(ring,A-.05,{},{duration:.7});tl.to(ring.querySelector('.r'),{strokeDashoffset:0,duration:1.15,ease:'power2.inOut'},A+.1);tl.to(ring.querySelector('.ck'),{strokeDashoffset:0,duration:.4,ease:'power2.out'},T(21.55));tl.to(ring,{scale:1.1,duration:.14},T(21.6)).to(ring,{scale:1,duration:.35,ease:'back.out(3)'},T(21.6)+.14);sfx('ding',T(21.6),.8);
 cap(g,150,330,80,[[['Once',20.44],['your',20.64]],{w:[['assessment',20.86,'syne wh',100]]},{css:'margin-top:14px',w:[['is',21.16],['completed',21.5,'insi ye ul',200]]}],{ctr:false,css:'color:#fff;'});
 out(g,M-.22,{duration:.38});
 const h=el(s,'abs','inset:0');
 cap(h,960,112,70,[[['the',22.48],['software',22.56],['automatically',23.0,'mono ye',92],['sends',23.7]],{w:[['your',24.16],['NCMA',24.44,'unb wh',84],['report',25.1],['through',25.48]]}],{css:'color:#fff;'});
 const lines=el(h,'abs','inset:0',`<svg width="1920" height="1080" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 22" opacity=".75"><path d="M830 690C700 560 640 620 520 690"/><path d="M1090 690C1220 560 1280 620 1400 690"/></svg>`);tl.fromTo(lines,{opacity:0},{opacity:1,duration:.4},T(25.5));
 const r=report(h,'left:680px;top:385px;transform-origin:50% 40%');tl.fromTo(r,{y:900,scale:.6,rotation:-14},{y:0,scale:.78,rotation:0,duration:1.1,ease:'power3.out'},T(22.3));runGauge(r,73,T(22.8));tl.to(r,{scale:.62,duration:.5,ease:'power3.inOut'},T(25.45));
 [[250,'#25d366',WA(170),'WhatsApp',25.88,'brico','l'],[1400,'#14263d',ENV(170),'email',26.72,'play','r']].forEach(([x,c,ic,n,t,f,d])=>{const q=el(h,'abs',`left:${x}px;top:560px;width:270px;text-align:center`,`<div style="width:270px;height:270px;border-radius:78px;background:${c};display:grid;place-items:center;box-shadow:0 40px 70px -20px #0a2a6699">${ic}</div><div class="${f}" style="font-size:86px;color:#fff;margin:14px -120px 0;line-height:1.15">${n}</div>`);
  pop(q,T(t)-.12,{rotation:d=='l'?-18:18},{rotation:0,duration:.7,ease:'back.out(2)'});sfx('pop',T(t)-.05,1);
  const m=el(h,'abs','left:880px;top:640px;width:120px;height:150px;border-radius:18px;background:#fff;box-shadow:0 20px 40px -10px #0a2a6688;padding:18px',`<div style="height:12px;background:#1f6fe5;border-radius:9px;margin-bottom:12px"></div><div style="height:9px;background:#dbe5ee;border-radius:9px;margin-bottom:9px"></div><div style="height:9px;background:#dbe5ee;border-radius:9px;width:70%"></div>`);
  const dx=d=='l'?-560:590;tl.set(m,{opacity:0},0).set(m,{opacity:1},T(t)-.02).fromTo(m,{x:0,scale:1,rotation:0},{x:dx,scale:.35,rotation:d=='l'?-25:25,duration:.62,ease:'power2.inOut'},T(t)-.02).to(m,{y:-130,duration:.31,ease:'power2.out'},T(t)-.02).to(m,{y:0,duration:.31,ease:'power2.in'},T(t)+.29).set(m,{opacity:0},T(t)+.6);
  tl.to(q,{scale:1.1,duration:.12},T(t)+.6).to(q,{scale:1,duration:.3,ease:'back.out(3)'},T(t)+.72);sfx('whoosh',T(t),.5)});
 push(h,T(27.44)-.02)}

// ================= 6-7 phone
{const A=T(28.9),E=(T(40.9)+HOLD-.35)+.02,s=scene(A-.3,E+.6),P=el(s,'abs','inset:0;perspective:1900px');
 const ph=el(P,'phone','left:1130px;top:75px','<div class="isl"></div><div class="scr"></div>'),sc=ph.querySelector('.scr');
 const bar=(c)=>`<div style="position:absolute;top:20px;left:38px;right:34px;display:flex;justify-content:space-between;font:700 18px Inter;color:${c};z-index:5"><span>10:25</span><span>5G ▮</span></div>`;
 // a: registration
 const a=el(sc,'','background:#ffffff',bar('#14263d')+`<div style="position:absolute;left:30px;top:110px;font:400 46px DM">Registration</div><div style="position:absolute;left:30px;top:170px;font:600 17px Inter;opacity:.55">Your contact details</div><div class="f" style="top:230px">Name<b>• • • • • •</b></div><div class="f f1" style="top:338px">WhatsApp number<b>••• ••• ••••</b></div><div class="f f2" style="top:446px">Email address<b>you@email.com</b></div><div style="position:absolute;left:30px;right:30px;top:580px;height:78px;border-radius:24px;background:#1f6fe5;color:#fff;display:grid;place-items:center;font:700 25px Inter">Submit</div>`);
 [['.f1',29.32],['.f2',30.1]].forEach(([q,t])=>{const f=a.querySelector(q);tl.to(f,{backgroundColor:'#dbe9ff',boxShadow:'0 0 0 4px #1f6fe5',scale:1.06,duration:.35,ease:'back.out(2.5)'},T(t));sfx('click',T(t),.8)});
 // b: lock screen
 const b=el(sc,'','background:linear-gradient(160deg,#7cc4ff,#1f6fe5 48%,#123a7a)',bar('#fff')+`<div style="position:absolute;top:120px;left:0;right:0;text-align:center;color:#fff;font:600 24px Inter">Today</div><div style="position:absolute;top:145px;left:0;right:0;text-align:center;color:#fff;font:400 132px DM;line-height:1.2">10:25</div><div class="nt" style="position:absolute;left:18px;right:18px;top:350px;background:#ffffffee;border-radius:30px;padding:20px;display:flex;gap:16px;align-items:center;box-shadow:0 20px 40px -10px #0005"><div style="flex:none;width:62px;height:62px;border-radius:18px;background:#25d366;display:grid;place-items:center">${WA(42)}</div><div style="font:500 18px/1.3 Inter"><b style="font-weight:800">Health1st | LADR</b><br>Hello, your personal assessment report is ready.</div></div>`);
 tl.fromTo(b,{yPercent:100},{yPercent:0,duration:.6,ease:'expo.inOut'},T(31.85));const nt=b.querySelector('.nt');tl.fromTo(nt,{y:-420,scale:.7,opacity:0},{y:0,scale:1,opacity:1,duration:.7,ease:'back.out(1.6)'},T(32.42));sfx('ding',T(32.5),1);
 tl.to(ph,{x:'+=9',duration:.05,yoyo:true,repeat:5},T(32.55));
 // c: chat
 const c=el(sc,'','background:#efe7dc',`<div style="position:absolute;inset:0 0 auto;height:142px;background:#0c6b5d"></div>`+bar('#fff')+`<div style="position:absolute;left:24px;top:68px;display:flex;gap:14px;align-items:center;color:#fff;font:700 22px Inter"><span style="font-size:30px">‹</span><div style="width:50px;height:50px;border-radius:50%;background:#14263d;display:grid;place-items:center"><img src="sym.png" style="width:34px"></div><div>Health1st | LADR<div style="font:500 14px Inter;opacity:.8">Business account</div></div></div><div class="bub b1" style="top:190px">Hello, your personal assessment report is ready.<br><br>Please tap the button below to securely download your PDF report.<div style="text-align:right;font-size:14px;opacity:.5;margin-top:6px">10:24</div><div class="btn" style="margin:12px -22px -20px;background:#fff;padding:20px;border-top:2px solid #eee6d8;color:#0c8f6f;font:700 23px Inter;display:flex;gap:12px;justify-content:center;align-items:center;border-radius:0 0 24px 24px">${DL(26,'#0c8f6f')}Download PDF</div></div>`);
 const op=T(35.3);tl.fromTo(c,{clipPath:'inset(335px 18px 455px 18px round 30px)',opacity:0},{clipPath:'inset(0px 0px 0px 0px round 0px)',duration:.65,ease:'expo.inOut'},op);tl.to(c,{opacity:1,duration:.12},op+.08);tl.fromTo(c.querySelector('.b1'),{y:60,opacity:0,scale:.9},{y:0,opacity:1,scale:1,duration:.5,ease:'back.out(1.5)'},op+.42);
 // tap finger
 const tap=(x,y,t)=>{const f=el(ph,'abs',`left:${x-34}px;top:${y-34}px;width:68px;height:68px;border-radius:50%;background:#14263d55;border:4px solid #fff;z-index:20;box-shadow:0 8px 20px #0004`);tl.fromTo(f,{opacity:0,scale:1.8,x:90,y:160},{opacity:1,scale:1,x:0,y:0,duration:.42,ease:'power3.out'},t-.45).to(f,{scale:.72,duration:.1},t).to(f,{scale:1.7,opacity:0,duration:.35},t+.1);sfx('tap',t,1)};
 tap(225,420,op-.02);tap(210,560,T(37.0));const btn=c.querySelector('.btn');tl.to(btn,{backgroundColor:'#c9f2e2',scale:1.06,duration:.15},T(37.0)).to(btn,{scale:1,duration:.3,ease:'back.out(3)'},T(37.0)+.15);
 // d: report
 const d=el(sc,'','background:#ffffff',`<div style="position:absolute;inset:0 0 auto;height:72px;background:#ffffff;z-index:4"></div>`+bar('#14263d')+`<img class="rl" src="report.png" style="position:absolute;left:0;top:72px;width:420px">`);
 tl.fromTo(d,{yPercent:100},{yPercent:0,duration:.7,ease:'expo.out'},T(38.1));sfx('whoosh',T(38.1),.8);const rl=d.querySelector('.rl');const R0=T(39);tl.to(rl,{y:-1290,duration:2.5,ease:'sine.inOut'},R0+.55).to(ph,{scale:1.05,duration:3,ease:'sine.inOut'},R0+.1);
 // phone moves
 tl.fromTo(ph,{y:1150,rotationY:-55,rotationX:20,rotation:14,scale:.85},{y:0,rotationY:-18,rotationX:4,rotation:3,scale:1,duration:1.15,ease:'back.out(1.05)'},A-.2);tl.to(ph,{rotationY:-9,rotationX:1,rotation:1.5,duration:3,ease:'sine.inOut'},A+.95);
 tl.to(ph,{rotationY:14,rotation:-2,x:-850,duration:1.0,ease:'power3.inOut'},T(34.55)-.85);sfx('whoosh',T(34.55)-.2,.7);tl.to(ph,{rotationY:8,rotation:-1,scale:1.04,duration:2.7,ease:'sine.inOut'},T(34.55)+.6);
 tl.to(ph,{x:-395,rotationY:0,rotation:0,scale:1,duration:.85,ease:'expo.inOut'},T(37.95));
 // captions
 const c1=cap(s,130,210,74,[{w:[['1',28.94,'stepn'],['Check',28.98,'space co',190]]},[['the',29.1],['WhatsApp',29.32,'brico te',98],['number',29.58]],{css:'margin-top:14px',w:[['or',29.86],['email',30.1,'play co',130],['address',30.32]]},{css:'margin-top:34px;font-size:56px',w:[['you',30.64,'sm'],['provided',30.82,'sm'],['during',31.16,'sm'],['registration',31.46,'hand hl',88]]}],{ctr:false});out(c1,T(31.9),{duration:.26,x:-60});
 const c2=cap(s,130,330,74,[[['for',32.1],['the',32.32]],{w:[['message',32.46,'pac te',160]]},{css:'margin-top:30px',w:[['containing',32.72],['your',33.1],['report',33.38,'dm co ul',122]]}],{ctr:false});out(c2,T(34.55)-.75,{duration:.4});
 const c3=cap(s,880,150,74,[{w:[['2',34.82,'stepn'],['Open',34.88,'unb co',150]]},[['the',35.08],['message,',35.26,'insi',150]],{css:'margin-top:34px',w:[['3',36.05,'stepn'],['then',36.12],['tap',36.32,'anton te',170],['the',36.58],['report',36.84]]},{css:'margin-top:10px',w:[['attachment',37.14,'mono hl',98],['or',37.56],['link',37.98,'play co ul',130]]}],{ctr:false});out(c3,T(38.08),{duration:.36,x:200,y:0});
 cap(s,360,330,70,[[['4',38.5,'stepn'],['to',38.6]],{w:[['view',38.84,'syne co',122]]},[['your',39.08]]]);
 cap(s,1540,310,70,[{w:[['personalized',39.32,'hand co',138]]},{w:[['health',39.92,'dm',165]]},{w:[['report',40.28,'dm te ul',165]]}]);
 out(s,E)}

// ================= 8 download save share
{const A=T(42.38),M=T(44.46),E=T(62.845)+.02,s=scene(A-.2,E+.6),g=el(s,'abs','inset:0');
 cap(g,960,130,78,[[['5',42.4,'stepn'],['You',42.46],['can',42.56],['download',42.74,'space',160]],{css:'margin-top:6px',w:[['and',43.22],['save',43.54,'pac co',160],['your',43.84],['report',44.06]]}]);
 const bt=el(g,'abs','left:610px;top:640px;width:700px;height:190px;border-radius:95px;background:#14263d;overflow:hidden;box-shadow:0 50px 80px -25px #1c5a6699;color:#fff',`<div class="fl" style="position:absolute;inset:0;background:#119c8c;transform-origin:0 50%"></div><div class="l1" style="position:absolute;inset:0;display:flex;gap:28px;align-items:center;justify-content:center;font:700 62px Space;letter-spacing:-.04em">${DL(76,'#fff')}Download</div><div class="l2" style="position:absolute;inset:0;display:flex;gap:24px;align-items:center;justify-content:center;font:700 62px Space;letter-spacing:-.04em">${CK(84,'#fff')}Saved</div>`),q=x=>bt.querySelector(x);
 pop(bt,A-.05);tl.to(bt,{scale:.93,duration:.1},T(42.95)).to(bt,{scale:1,duration:.35,ease:'back.out(3)'},T(42.95)+.1);sfx('tap',T(42.95),1);tl.fromTo(q('.fl'),{scaleX:0},{scaleX:1,duration:.7,ease:'power2.inOut'},T(43.0));tl.to(q('.l1'),{y:-120,opacity:0,duration:.3,ease:'power2.in'},T(43.45));tl.fromTo(q('.l2'),{y:120,opacity:0},{y:0,opacity:1,duration:.45,ease:'back.out(1.8)'},T(43.65));tl.to(q('.ck'),{strokeDashoffset:0,duration:.3},T(43.8));sfx('ding',T(43.8),.7);
 out(g,M-.16,{duration:.34});
 const h=el(s,'abs','inset:0');
 cap(h,960,90,76,[[['to',44.46],['read',44.8,'insi co',160],['later',45.0,'insi co',160]]]);
 cap(h,960,735,78,[[['the',60.0],['software',60.18],['also',60.62,'unb',112],['sends',60.94]],{css:'margin-top:10px',w:[['your',61.38],['report',61.6],['to',61.94],['your',62.3],['doctor',62.42,'frau te hl',150]]}]);
 const av=(x,e,c,t,n)=>{const v=el(h,'abs',`left:${x}px;top:370px;width:300px;height:300px;border-radius:50%;background:${c};display:grid;place-items:center;box-shadow:0 40px 70px -25px #1c5a66aa`,`${EI(e,190)}`);pop(v,t,{},{duration:.65,ease:'back.out(2)'});sfx('pop',t+.05,.9);return v};
 av(330,'🔖','#fff',T(44.8)-.1);const dv=av(1290,'🩺','#119c8c',T(60.1));const tk=el(h,'abs','left:1510px;top:350px;width:104px;height:104px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 14px 30px -8px #0a2a6688',CK(70,'#119c8c'));
 const ln=el(h,'abs','left:640px;top:505px;width:640px;height:0;border-top:10px dotted #14263d55;transform-origin:0 50%');tl.fromTo(ln,{clipPath:'inset(-20px 100% -20px 0)'},{clipPath:'inset(-20px 0% -20px 0)',duration:.5},T(60.5));
 const r=report(h,'left:200px;top:140px;transform-origin:50% 50%');tl.fromTo(r,{opacity:0,scale:.1,y:0},{opacity:1,scale:.36,duration:.5,ease:'back.out(1.8)'},T(45.0)+.1);runGauge(r,73,T(45.0));
 const r2=report(h,'left:200px;top:140px;transform-origin:50% 50%');r2.querySelector('.arc').setAttribute('stroke-dasharray','73 200');r2.querySelector('.num').textContent='73';const S0=T(61.0);tl.set(r2,{opacity:0,scale:.36},0).set(r2,{opacity:1},S0).to(r2,{x:960,duration:.85,ease:'power3.inOut'},S0).to(r2,{y:-120,rotation:8,duration:.425,ease:'power2.out'},S0).to(r2,{y:0,rotation:0,duration:.425,ease:'power2.in'},S0+.425);sfx('whoosh',S0+.1,.8);tl.to(dv,{scale:1.16,duration:.14},S0+.82).to(dv,{scale:1,duration:.35,ease:'back.out(3)'},S0+.96);
 pop(tk,S0+.95,{y:0},{duration:.45,ease:'back.out(2.6)'});tl.to(tk.querySelector('.ck'),{strokeDashoffset:0,duration:.25},S0+1.1);sfx('ding',S0+1.0,.9);
 push(h,T(62.845)+.02)}

// ================= 9 help
{const A=T(48.52),E=T(51.98)+.12,s=scene(A-.2,E+.5),g=el(s,'abs','inset:0');
 const B=(x,y,w,h,c,tail,t)=>{const b=el(g,'abs',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c};border-radius:70px;border-bottom-${tail}-radius:14px;box-shadow:0 50px 90px -30px #0009;transform-origin:${tail=='left'?0:100}% 100%`);tl.fromTo(b,{scale:0,rotation:tail=='left'?-12:12},{scale:1,rotation:0,duration:.7,ease:'back.out(1.5)'},t);sfx('pop',t+.05,1);return b};
 B(150,130,1240,400,'#fff','left',A-.12);cap(g,215,185,78,[[['If',48.56],['you',48.68],["haven't",48.82,'hand co',140]],{css:'margin-top:4px',w:[['received',49.18,'syne',92],['your',49.46],['report',49.7]]}],{ctr:false});
 B(770,580,1000,360,'#1f6fe5','right',T(50.5)-.1);cap(g,835,625,78,[[['or',50.5],['need',50.6],['help',50.82,'unb ye',130]],{css:'margin-top:4px',w:[['opening',51.12,'insi',150],['it,',51.44,'insi',150]]}],{ctr:false,css:'color:#fff;'});
 push(g,T(51.8))}
{const A=T(52.0),X=T(53.55)+.55,s=scene(A,DUR+1),g=el(s,'abs','inset:0');
 cap(g,960,250,92,[[['please',52.16]],{w:[['contact',52.34,'play co',270]]},{css:'margin-top:20px',w:[['our',52.8],['team',53.04,'anton te',230]]}]);
 out(g,X,{duration:.4});
 const h=el(s,'abs','inset:0');const L=el(h,'abs','left:0;right:0;top:330px;text-align:center','');
 'NCMA'.split('').forEach((c,i)=>{const w=el(L,'w unb',`font-size:230px;line-height:1.1;margin:0 .02em;color:${['#14263d','#1f6fe5','#119c8c','#14263d'][i]}`,c);tl.fromTo(w,{opacity:0,y:140,scale:.4,rotation:-12,filter:'blur(14px)'},{opacity:1,y:0,scale:1,rotation:0,filter:'blur(0px)',duration:.7,ease:'back.out(1.9)'},X+.28+i*.08);sfx('pop',X+.34+i*.08,.7)});
 cap(h,960,610,62,[[['Neuro',X+.75,'insi',84],['Cardio',X+.87,'insi',84],['Metabolic',X+.99,'insi',84],['Assessment',X+1.11,'insi',84]]],{raw:1});
 const lg=el(h,'abs','left:0;right:0;top:800px;text-align:center','<div style="display:inline-flex;align-items:center;gap:14px;zoom:1.45"><img src="sym.png" style="width:66px"><span style="font:700 33px Inter;letter-spacing:-.03em;color:#0d1b2a">Health1st <span style="font-weight:500;opacity:.55;margin:0 3px">|</span> LADR</span></div>');tl.fromTo(lg,{opacity:0,y:40},{opacity:1,y:0,duration:.7,ease:'power3.out'},X+1.25)}
// ---- corner logo
const lg=el(st,'abs','right:56px;top:44px;z-index:50','<div style="display:inline-flex;align-items:center;gap:14px;zoom:1"><img src="sym.png" style="width:66px"><span style="font:700 33px Inter;letter-spacing:-.03em;color:#0d1b2a">Health1st <span style="font-weight:500;opacity:.55;margin:0 3px">|</span> LADR</span></div>');
tl.fromTo(lg,{opacity:0},{opacity:.95,duration:.6},.2);
const white=(a,b)=>{tl.to(lg,{filter:'brightness(0) invert(1)',duration:.3},a);tl.to(lg,{filter:'brightness(1) invert(0)',duration:.3},b)};
white(T(6.95)-.05,T(10.1)-.05);white(T(19.86)-.05,T(27.44)-.05);white(T(62.845)-.05,T(51.8)+.1);
tl.to(lg,{opacity:0,duration:.25},T(28.9)-.3);tl.to(lg,{opacity:.95,duration:.4},T(34.55)-.1);tl.to(lg,{opacity:0,duration:.4},T(53.55)+.5);
// ---- soft fade in/out
const bk=el(st,'bg','background:#f1f7fb;z-index:99');tl.to(bk,{opacity:0,duration:.35},0);tl.set(bk,{zIndex:99},0);
tl.to({},{duration:.01},DUR);
window.seek=t=>{tl.time(t,false)};
window.ready=Promise.all([document.fonts.ready,...['Inter','InsI','Caveat','Space','Play','Syne','DM','Brico','Mono','Pac','Anton','Frau','Unb'].map(f=>document.fonts.load('40px '+f)),...['500','600','700','800'].map(w=>document.fonts.load(w+' 40px Inter')),...[...document.images].map(i=>i.decode())]).then(()=>{tl.time(DUR);tl.time(0);return DUR});
