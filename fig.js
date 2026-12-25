// Boneco articulado: cada pose diz onde estao quadril, maos e pes; joelhos e cotovelos sao calculados.
// Angulos em graus: 0 = para cima, 90 = para a direita (o boneco olha para a direita).
const Fig=(()=>{
const TOR=60,UA=33,FA=31,TH=46,SH=45,R=Math.PI/180;
const v=(a,l)=>[Math.sin(a*R)*l,-Math.cos(a*R)*l],add=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k],n1=x=>x.toFixed(1);
const lerp=(a,b,k)=>a===undefined?b:b===undefined?a:Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*k):typeof a==='number'?a+(b-a)*k:a;
function mix(a,b,k){const o={};for(const x of new Set([...Object.keys(a),...Object.keys(b)]))o[x]=/^[ek]b/.test(x)?(k<.5?a[x]??b[x]:b[x]??a[x]):lerp(a[x],b[x],k);return o}
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,m=l1+l2-.3;if(d>m){dx*=m/d;dy*=m/d;d=m}const mn=Math.abs(l1-l2)+1;if(d<mn){dx*=mn/d;dy*=mn/d;d=mn}
 const ux=dx/d,uy=dy/d,x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x))*dir;return{m:[a[0]+ux*x+uy*h,a[1]+uy*x-ux*h],e:[a[0]+dx,a[1]+dy]}}
function tap(p,r,q,s,c){const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||.01,a=Math.atan2(dy,dx),b=Math.acos(Math.max(-1,Math.min(1,(r-s)/d)));
 const P=(o,g,k)=>n1(o[0]+Math.cos(g)*k)+' '+n1(o[1]+Math.sin(g)*k);
 return `<path fill="${c}" d="M${P(p,a+b,r)}A${r} ${r} 0 ${b<Math.PI/2?1:1} 1 ${P(p,a-b,r)}L${P(q,a-b,s)}A${s} ${s} 0 0 1 ${P(q,a+b,s)}Z"/>`}
const ell=(p,rx,ry,g)=>`<ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="${rx}" ry="${ry}" transform="rotate(${n1(g)} ${n1(p[0])} ${n1(p[1])})" fill="var(--hot)"/>`;
const mus=(a,b,k,off,side,rx,ry)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;return ell([a[0]+dx*k+dy/d*off*side,a[1]+dy*k-dx/d*off*side],rx,ry,Math.atan2(dy,dx)/R-90)};
function joints(p){const t=p.t||0,u=v(t,TOR),hip=p.s?add(p.s,u,-1):p.h,sh=add(hip,u),hd=add(sh,v(t+(p.hd||0),24)),w=p.w||0,wh=w*.55;
 const j={hip,sh,hd,t};
 j.s1=[sh[0]+w,sh[1]];j.s2=[sh[0]-w,sh[1]];j.h1=[hip[0]+wh,hip[1]];j.h2=[hip[0]-wh,hip[1]];
 j.A=ik(j.s1,p.a,UA,FA,p.eb??-1);j.B=ik(j.s2,p.a2||p.a,UA,FA,p.eb2??p.eb??-1);
 j.L=ik(j.h1,p.f,TH,SH,p.kb??1);j.M=ik(j.h2,p.f2||p.f,TH,SH,p.kb2??p.kb??1);
 j.fa=p.fa??90;j.fb=p.fb??p.fa??90;return j}
function body(p,hl){const j=joints(p),H=x=>hl.includes(x),nf=[Math.cos(j.t*R),Math.sin(j.t*R)],up=v(j.t,1),at=(k,o)=>add(add(j.hip,up,k),nf,o);
 const leg=(h,L,fa,kb,c)=>tap(L.e,5,add(L.e,v(fa,15)),3.4,c)+tap(h,12,L.m,7.6,c)+tap(L.m,7.8,L.e,4.6,c)+
  (H('quad')?mus(h,L.m,.5,3.6,kb,4.2,15):'')+(H('post')?mus(h,L.m,.52,-3.6,kb,4,14):'')+(H('pant')?mus(L.m,L.e,.32,-2.4,kb,3.6,11):'');
 const arm=(s,A,eb,c)=>tap(s,9,A.m,6,c)+tap(A.m,6.2,A.e,4,c)+`<circle cx="${n1(A.e[0])}" cy="${n1(A.e[1])}" r="5" fill="${c}"/>`+
  (H('ombro')?ell(add(s,[0,0]),6.4,6.4,0):'')+(H('biceps')?mus(s,A.m,.55,-2.2,eb,3.5,10):'')+(H('triceps')?mus(s,A.m,.55,2.2,eb,3.5,10):'')+(H('ante')?mus(A.m,A.e,.38,0,1,3.4,9):'');
 const w=at(22,-(p.b||0)),F='var(--fig)',G='var(--fig2)',fr=!!p.w;
 let tor;if(fr){tor=tap(j.s2,9,j.s1,9,F)+tap(at(44,0),20,at(16,0),13,F)+tap(at(16,0),13,at(0,0),14,F);
   if(H('peito'))tor+=ell(at(46,-9),8,7,0)+ell(at(46,9),8,7,0);if(H('abd'))tor+=ell(at(20,0),6,14,0);if(H('adut'))tor+=mus(j.h1,j.L.m,.4,-4,1,4,14)+mus(j.h2,j.M.m,.4,4,1,4,14)}
 else{tor=tap(at(48,1),15,w,10.5,F)+tap(w,10.5,j.hip,13,F);const g=j.t;
   if(H('peito'))tor+=ell(at(46,8.5),5.6,11,g+8);if(H('costas'))tor+=ell(at(41,-8),5,14,g);if(H('trap'))tor+=ell(at(57,-6),5,8,g-20);if(H('abd'))tor+=ell(at(22,5-(p.b||0)),4.6,14,g);if(H('lombar'))tor+=ell(at(16,-6),4,11,g);if(H('gluteo'))tor+=ell(at(-1,-6.5),7,9,g)}
 const head=tap(j.sh,8,add(j.sh,add(j.hd,j.sh,-1),.6),7,F)+`<circle cx="${n1(j.hd[0])}" cy="${n1(j.hd[1])}" r="12.5" fill="${F}"/>`+(H('pesc')?ell(add(j.sh,add(j.hd,j.sh,-1),.42),5,6,j.t):'');
 const adut=!fr&&H('adut')?mus(j.h1,j.L.m,.4,0,1,4,14):'';
 return{j,back:leg(j.h2,j.M,j.fb,p.kb2??p.kb??1,fr?F:G)+arm(j.s2,j.B,p.eb2??p.eb??-1,fr?F:G),front:(p.legTop?'':leg(j.h1,j.L,j.fa,p.kb??1,F))+tor+adut+head+arm(j.s1,j.A,p.eb??-1,F)}}
// aparelhos e pesos
const X={
 ln:(a,b,w=5,c='var(--prop)')=>`<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`,
 rc:(x,y,w,h,r=5,c='var(--prop)',g=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"${g?` transform="rotate(${g} ${x+w/2} ${y+h/2})"`:''}/>`,
 plate:(p,r=19)=>`<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="var(--iron)"/><circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r*.62}" fill="none" stroke="var(--iron2)" stroke-width="2"/><circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="3.6" fill="var(--iron2)"/>`,
 db:(p,g=0)=>`<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${g})"><rect x="-15" y="-2.5" width="30" height="5" fill="var(--iron2)"/><rect x="-17" y="-8" width="9" height="16" rx="2.5" fill="var(--iron)"/><rect x="8" y="-8" width="9" height="16" rx="2.5" fill="var(--iron)"/></g>`,
 kb:(p,g=180)=>{const c=add(p,v(g,19));return`<path d="M${n1(p[0]-7)} ${n1(p[1]+1)}" /><g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${g-180})"><path d="M-7 12V3Q-7-3 0-3T7 3V12" fill="none" stroke="var(--iron)" stroke-width="4.5"/><circle cy="19" r="12.5" fill="var(--iron)"/><circle cx="-3" cy="16" r="4" fill="var(--iron2)" opacity=".6"/></g>`},
 ball:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--prop)"/><path d="M${x-r*.7} ${y-r*.2}Q${x} ${y-r*.9} ${x+r*.7} ${y-r*.2}" stroke="var(--prop2)" stroke-width="2.5" fill="none"/>`,
 bench:(x,y,w,g=0)=>X.rc(x,y,w,9,4,'var(--prop)',g)+(g?'':X.ln([x+14,y+9],[x+14,211],5,'var(--prop2)')+X.ln([x+w-14,y+9],[x+w-14,211],5,'var(--prop2)')),
};
function svg(ex,p,o={}){const b=body(p,o.hl===false?[]:ex.m),pr=ex.P?ex.P(b.j,X,p):{};
 return `${o.ground===false?'':'<path d="M14 213H306" stroke="var(--prop2)" stroke-width="3" stroke-linecap="round"/>'}${pr.u||''}${b.back}${pr.m||''}${b.front}${pr.o||''}`}
const still=(ex,i,o={})=>`<svg viewBox="${ex.vb||'20 0 280 222'}" role="img" aria-label="${ex.n}">${svg(ex,ex.F[i<0?ex.F.length+i:i],o)}</svg>`;
// anima no ritmo: T = [ida, pausa, volta, pausa] em segundos; loop = percorre todos os quadros em sequencia
function at(ex,s){const F=ex.F,T=ex.T||[2,.3,2,.3],e=k=>k<.5?2*k*k:1-2*(1-k)*(1-k);
 if(ex.loop){const d=ex.loop,n=F.length,q=(s/d)%n,i=Math.floor(q),k=q-i;return mix(F[i],F[(i+1)%n],ex.lin?k:e(Math.min(1,k*1.35)))}
 const tot=T[0]+T[1]+T[2]+T[3],q=s%tot,n=F.length-1,go=k=>{const z=k*n,i=Math.min(n-1,Math.floor(z));return mix(F[i],F[i+1],z-i)};
 if(q<T[0])return go(T[0]>3?q/T[0]:e(q/T[0]));if(q<T[0]+T[1])return F[n];if(q<T[0]+T[1]+T[2]){const k=1-(q-T[0]-T[1])/T[2];return go(T[2]>3?k:e(k))}return F[0]}
return{svg,still,at,X}})();
