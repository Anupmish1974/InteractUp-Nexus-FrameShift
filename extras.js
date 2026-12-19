(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const WA="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh";
const toast=m=>{let t=q('.toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)};
// scroll progress + spotlight
const pr=q('.progress');
addEventListener('scroll',()=>{pr.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
addEventListener('pointermove',e=>{document.documentElement.style.setProperty('--mx',e.clientX+'px');document.documentElement.style.setProperty('--my',e.clientY+'px')});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
qa('.reveal').forEach(el=>io.observe(el));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const s=e.target.firstChild,end=parseInt(s.textContent.replace(/,/g,''));if(RM||!end)return;const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);s.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
qa('.metric strong').forEach(el=>co.observe(el));
// 3D tilt
if(!RM)qa('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(6px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
// hero network canvas
const cv=q('#heroCanvas');
if(cv&&!RM){const x=cv.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};
rs();addEventListener('resize',rs);
q('.hero').addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
(function d(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-m.x,dy=p.y-m.y,dd=Math.hypot(dx,dy);if(dd<120){p.x+=dx/dd*1.6;p.y+=dy/dd*1.6}
x.fillStyle='rgba(109,229,224,.8)';x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
for(let j=i+1;j<P.length;j++){const a=P[j],l=Math.hypot(p.x-a.x,p.y-a.y);if(l<130){x.strokeStyle=`rgba(169,154,255,${.35*(1-l/130)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(a.x,a.y);x.stroke()}}
if(dd<170){x.strokeStyle=`rgba(109,229,224,${.5*(1-dd/170)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}});requestAnimationFrame(d)})()}
// audience tabs
const AUD={
students:{k:'FOR STUDENTS',t:'Your campus is just the start.',p:'Build confidence, collect real experience and meet ambitious peers across India.',l:['Speaking, debate & JAM practice','Mock interviews & career readiness','National competitions & showcases','Live projects for your portfolio'],c:'Join the student community'},
colleges:{k:'FOR COLLEGES',t:'Bring a national stage to your campus.',p:'Partner with InteractUp to give students exposure, structure and recognition.',l:['Campus chapters & ambassadors','Co-hosted events and workshops','Skill and leadership programs','Visibility across a national network'],c:'Start a campus partnership'},
companies:{k:'FOR COMPANIES & BRANDS',t:'Meet young talent where it grows.',p:'Reach motivated students and young professionals through authentic, high-engagement collaborations.',l:['Sponsor or co-create competitions','Run industry sessions & live projects','Talent discovery & internships','Brand presence at youth summits'],c:'Build a partnership'},
communities:{k:'FOR COMMUNITIES & FOUNDERS',t:'Ideas grow faster together.',p:'Join entrepreneurs, event participants and changemakers shaping what is next.',l:['Startup launchpad & pitching','Blueprint Syndicate collaboration','Leadership & networking circles','International youth summits'],c:'Find your circle'}};
const ap=q('#audPanel');
const setA=k=>{const a=AUD[k];qa('.aud-tab').forEach(b=>{const on=b.dataset.a===k;b.classList.toggle('active',on);b.setAttribute('aria-selected',on)});
ap.innerHTML=`<div><div class="eyebrow">${a.k}</div><h3>${a.t}</h3><p>${a.p}</p><a class="aud-cta" href="${k==='companies'||k==='colleges'?'#partner':WA}" ${k==='companies'||k==='colleges'?'':'target="_blank" rel="noreferrer"'}>${a.c} ↗</a></div><ul class="aud-list">${a.l.map(i=>`<li>${i}</li>`).join('')}</ul>`;
if(k==='colleges'||k==='companies')q('#pType').value=k};
qa('.aud-tab').forEach(b=>b.onclick=()=>setA(b.dataset.a));setA('students');
// partner brief
const f=q('#pForm'),br=q('#brief');
const mk=()=>{const o={colleges:'College / Institution',companies:'Company / Brand',communities:'Community / Startup'};
br.textContent=`Partnership brief for InteractUp\n\nOrganisation: ${q('#pName').value||'—'}\nType: ${o[q('#pType').value]}\nInterested in: ${qa('#pForm input[type=checkbox]:checked').map(c=>c.value).join(', ')||'—'}\nMessage: ${q('#pMsg').value||'—'}\n\n(Generated on the InteractUp concept site)`};
f.addEventListener('input',mk);mk();
q('#copyBrief').onclick=async()=>{try{await navigator.clipboard.writeText(br.textContent);toast('Brief copied ✓')}catch{toast('Select the text and copy it')}};
q('#waBrief').onclick=()=>{window.open(WA,'_blank','noreferrer');toast('Paste your brief in the group ✓')};
// theme
const tb=q('#themeBtn');try{const s=localStorage.getItem('iu-theme');if(s)document.documentElement.dataset.theme=s}catch(e){}
tb.onclick=()=>{const n=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=n;try{localStorage.setItem('iu-theme',n)}catch(e){}};
})();

// ===== real 3D globe (pure canvas, no library) =====
(()=>{const c=document.getElementById('globe');if(!c)return;const x=c.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,dpr=Math.min(devicePixelRatio||1,2);const N=170,pts=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.399963;pts.push({x:Math.cos(t)*r,y,z:Math.sin(t)*r,hi:i%17===0?1:i%29===0?2:0})}
const rs=()=>{W=c.offsetWidth;H=c.offsetHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
let ay=0,ax=.35,vy=.004,drag=false,lx=0,ly=0;
c.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;c.setPointerCapture(e.pointerId)});
c.addEventListener('pointerup',()=>drag=false);
c.addEventListener('pointermove',e=>{if(!drag)return;vy=(e.clientX-lx)*.0006;ay+=(e.clientX-lx)*.01;ax=Math.max(-1,Math.min(1,ax+(e.clientY-ly)*.008));lx=e.clientX;ly=e.clientY});
let tt=0;
function frame(){tt++;if(!drag){ay+=vy;vy+=(.004-vy)*.02}
x.clearRect(0,0,W,H);const R=Math.min(W,H)*.36,cx=W/2,cy=H/2,ca=Math.cos(ay),sa=Math.sin(ay),cb=Math.cos(ax),sb=Math.sin(ax);
const P=pts.map(p=>{let X=p.x*ca+p.z*sa,Z=-p.x*sa+p.z*ca,Y=p.y*cb-Z*sb;Z=p.y*sb+Z*cb;const f=2.6/(2.6-Z);return{X:cx+X*R*f,Y:cy+Y*R*f,Z,f,hi:p.hi}});
x.lineWidth=1;
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,dz=pts[i].z-pts[j].z;if(dx*dx+dy*dy+dz*dz<.17){const a=(P[i].Z+P[j].Z)/2;x.strokeStyle=`rgba(109,229,224,${.06+.26*(a+1)/2})`;x.beginPath();x.moveTo(P[i].X,P[i].Y);x.lineTo(P[j].X,P[j].Y);x.stroke()}}
P.slice().sort((a,b)=>a.Z-b.Z).forEach(p=>{const a=.25+.75*(p.Z+1)/2;const col=p.hi===1?'255,183,124':p.hi===2?'169,154,255':'109,229,224';const r=(p.hi?3.6:1.9)*p.f;
if(p.hi){const g=x.createRadialGradient(p.X,p.Y,0,p.X,p.Y,r*4);g.addColorStop(0,`rgba(${col},${a*.5})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(p.X,p.Y,r*4,0,7);x.fill()}
x.fillStyle=`rgba(${col},${a})`;x.beginPath();x.arc(p.X,p.Y,r,0,7);x.fill()});
if(!RM)requestAnimationFrame(frame)}
frame();})();
