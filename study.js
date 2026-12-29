'use strict';
// The home page, the text line by line, and the matn, explanation, example and pictures for each question
{
const la=()=>ar()?' lang="ar"':'';
// pictures: plain objects only, no faces and no animals
const G='#ffc93c',N='#0b7a62',B='#3b8fe0',R='#e2574c',W='#fff',INK='#17443a',S='#f3e3c0',O='#f2994a',V='#8a63d2';
const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`,p=(d,f)=>`<path d="${d}" fill="${f}"/>`,l=(d,s,w=3)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rays=(x,y,a,b,s)=>[...Array(8).keys()].map(i=>{const t=i*Math.PI/4;return l(`M${(x+a*Math.cos(t)).toFixed(1)} ${(y+a*Math.sin(t)).toFixed(1)}L${(x+b*Math.cos(t)).toFixed(1)} ${(y+b*Math.sin(t)).toFixed(1)}`,s)}).join('');
const coin=(x,y,q=11)=>c(x,y,q,'#d99a10')+c(x,y,q-2.5,G);
const wheel=(x,y)=>c(x,y,6,INK)+c(x,y,2.5,W);
const PIC={
 sun:()=>c(32,32,13,G)+rays(32,32,18,25,O),moon:()=>r(4,4,56,56,'#27437a',14)+p('M42 40A16 16 0 1 1 30 14a13 13 0 0 0 12 26z',G)+c(46,18,2,W)+c(50,30,1.6,W)+c(14,46,1.6,W),
 dawn:()=>r(4,8,56,48,'#ffd9a8',12)+p('M14 44a18 18 0 0 1 36 0z',G)+r(4,44,56,12,N,6)+l('M32 20v-6M18 26l-4-4M46 26l4-4',O),eclipse:()=>c(32,32,20,G)+rays(32,32,23,28,O)+c(35,32,17,INK),
 stick:()=>r(6,48,52,6,S,3)+r(18,16,5,34,'#9b6a3c',2)+p('M22 50l30-3v3z',INK)+c(50,14,7,G),mosque:()=>r(10,34,38,20,S)+p('M14 34c0-10 9-13 15-19 6 6 15 9 15 19z',N)+r(50,18,7,36,N,2)+p('M49 18l4.500-8 4.500 8z',G)+p('M24 54V45a5 5 0 0 1 10 0v9z',INK)+l('M29 15v-5',G,2),
 mat:()=>r(16,6,32,52,R,3)+r(20,10,24,44,'#f6b8a8',2)+p('M24 50V26c0-6 5-7 8-11 3 4 8 5 8 11v24z',N)+c(32,31,3.500,G),book:()=>p('M32 16C24 10 14 10 6 13v36c8-3 18-3 26 3z',N)+p('M32 16c8-6 18-6 26-3v36c-8-3-18-3-26 3z','#14997b')+p('M32 19c-7-5-14-5-21-3v28c7-2 14-2 21 3z',W)+p('M32 19c7-5 14-5 21-3v28c-7-2-14-2-21 3z','#fdf6e3')+l('M16 23h10M16 29h10M38 23h10M38 29h10','#b9c9c2',2),
 speech:()=>p('M10 10h44a5 5 0 0 1 5 5v23a5 5 0 0 1-5 5H30L18 55V43h-8a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z',B)+l('M16 21h32M16 30h22',W),quiet:()=>p('M8 25h10l13-11v36L18 39H8z',N)+l('M42 25l13 14M55 25L42 39',R,4),
 coin:()=>coin(32,32,20)+l('M32 23v18',INK,3),coins:()=>coin(22,42,13)+coin(42,44,13)+coin(33,22,13),ring:()=>c(32,40,17,'#d99a10')+c(32,40,12,W)+p('M24 14h16l5 7-13 12L19 21z',B),
 sack:()=>p('M20 20c-14 10-14 36-4 38h32c10-2 10-28-4-38z','#d9a860')+p('M18 10h28l-4 11H22z','#b9843c')+l('M21 21h22',R)+l('M32 32v16M32 36l-6-4M32 36l6-4M32 43l-6-4M32 43l6-4',W,2.500),date:()=>p('M8 44h48c-3 10-12 14-24 14S11 54 8 44z',N)+['20 36','32 38','44 36','26 26','38 26'].map(a=>{const [x,y]=a.split(' ');return `<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="#8a4a22"/>`}).join('')+l('M32 18q2-8 10-10',N),
 bottle:()=>p('M27 6h10v14c7 4 9 9 9 16v18a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V36c0-7 2-12 9-16z','#7a2e4d')+r(18,38,28,11,S)+l('M12 12l40 40',R,5),house:()=>p('M32 8L6 32h8v24h36V32h8z',S)+p('M32 6L4 32l4 4 24-22 24 22 4-4z',R)+r(27,38,11,18,INK,2)+r(41,36,7,7,B,1),
 key:()=>c(20,24,12,G)+c(20,24,5,W)+l('M29 33l22 22M44 48l6-6M51 55l5-5',G,6),scroll:()=>r(12,10,40,44,'#fdf3d7',3)+r(8,7,48,7,'#c99a4b',3)+r(8,50,48,7,'#c99a4b',3)+l('M19 23h26M19 31h26M19 39h16','#8a7a5a',2.500),
 pearl:()=>p('M6 34a26 20 0 0 0 52 0z','#f2a7a0')+p('M6 32a26 22 0 0 1 52 0l-26 4z','#ffd0ca')+c(32,33,9,W)+c(29,30,2.500,'#e6eef5'),hive:()=>p('M32 6c-10 0-12 8-12 8-7 2-7 10-7 10-6 2-6 11-6 11-3 3-3 11 0 14h50c3-3 3-11 0-14 0 0 0-9-6-11 0 0 0-8-7-10 0 0-2-8-12-8z',G)+l('M20 15h24M13 26h38M8 37h48','#d08a10')+c(32,43,5,INK)+r(14,49,36,7,'#9b6a3c',2),
 scale:()=>r(30,10,4,42,INK,2)+r(18,52,28,5,INK,2)+l('M12 16h40',INK)+p('M4 34h20a10 9 0 0 1-20 0zM40 34h20a10 9 0 0 1-20 0z',G)+l('M14 16L5 34M14 16l9 18M50 16l-9 18M50 16l9 18','#8aa',1.500),clock:()=>c(32,32,25,N)+c(32,32,20,W)+l('M32 18v14l9 6',R,3.500),
 person:()=>c(32,17,10,'#e0b48a')+p('M10 58c0-20 8-29 22-29s22 9 22 29z',B),hands:()=>p('M29 56C12 50 12 34 14 14c0-4 6-4 6 0l2 16 6 8c3 4 3 10 1 18z','#e0b48a')+p('M35 56c17-6 17-22 15-42 0-4-6-4-6 0l-2 16-6 8c-3 4-3 10-1 18z','#eac39d')+r(18,53,12,6,B,2)+r(34,53,12,6,B,2),
 seller:()=>c(26,17,10,'#e0b48a')+p('M4 58c0-20 8-28 22-28s22 8 22 28z',N)+p('M42 24h10l9 9-13 13-9-9v-10z',O)+c(46,29,2.200,W),
 buyer:()=>c(26,17,10,'#e0b48a')+p('M4 58c0-20 8-28 22-28s22 8 22 28z',B)+coin(49,38,12),
 robe:()=>p('M22 8h20l14 12-7 10-6-4v32H21V26l-6 4-7-10z',V)+p('M26 8a6 6 0 0 0 12 0z',W)+l('M32 20v34','#b79af0',2),ear:()=>c(32,32,26,'#ffe9cf')+p('M22 30c0-20 24-20 24-1 0 9-8 10-8 18 0 8-12 8-12 0','#e0b48a')+l('M28 30c0-9 12-9 12 0 0 5-6 4-6 9',INK,2.500),
 eye:()=>c(32,32,26,'#dff1ff')+c(28,28,12,W)+l('M37 37l12 12',INK,6)+`<circle cx="28" cy="28" r="12" fill="none" stroke="${INK}" stroke-width="4"/>`,road:()=>r(4,8,56,50,'#9ed9a0',10)+p('M26 8h12l14 50H12z','#5b6b73')+l('M32 14v6M32 28v8M32 44v9',W),
 rain:()=>p('M16 36a11 11 0 0 1 2-22 15 15 0 0 1 28 3 10 10 0 0 1 2 19z','#7f9fb8')+l('M18 44l-3 10M30 44l-3 10M42 44l-3 10',B,4),calendar:()=>r(8,12,48,44,W,6)+p('M8 24v-6a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v6z',R)+l('M20 7v9M44 7v9',INK,4)+[0,1,2,3,4,5].map(i=>r(15+i%3*13,30+(i>2?12:0),8,8,i===4?G:'#d7e6e0',2)).join('')+`<rect x="8" y="12" width="48" height="44" rx="6" fill="none" stroke="${INK}" stroke-width="2"/>`,
 box:()=>p('M32 8l24 11v27L32 58 8 46V19z','#c98f4e')+p('M32 31l24-12v27L32 58z','#a9713a')+p('M32 8l24 11-24 12L8 19z','#e3b57d')+l('M20 13l24 12v8',S),tag:()=>p('M8 8h24l26 26a4 4 0 0 1 0 5L39 58a4 4 0 0 1-5 0L8 32z',O)+c(19,19,5,W)+l('M28 34l10 10M35 27l10 10',W),
 tree:()=>r(28,34,8,24,'#9b6a3c',2)+c(32,21,15,N)+c(19,30,10,'#14997b')+c(45,30,10,'#14997b')+c(32,33,9,'#1f9d68')+r(12,56,40,4,'#8fce8f',2),
 cup:()=>l('M45 26h5a7 7 0 0 1 0 15h-6',B,5)+p('M12 16h34v28a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10z',B)+p('M16 22h26v5H16z',W)+r(10,12,38,7,'#2f78c4',3),
 bread:()=>p('M6 32c0-12 11-18 26-18s26 6 26 18c0 4-3 6-5 6v12a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V38c-2 0-5-2-5-6z','#c98f4e')+p('M10 32c0-9 9-14 22-14s22 5 22 14z','#e3b57d')+l('M20 24l5 7M30 22l5 8M40 23l5 7','#c98f4e',3),
 handshake:()=>r(3,24,17,18,B,3)+r(44,24,17,18,N,3)+p('M18 26l14-3 14 4v13L34 48c-3 2-6 0-8-2l-8-6z','#e0b48a')+l('M30 30l8 8M26 34l8 8','#b9845a',2.500),land:()=>r(4,8,56,48,'#bfe8ff',10)+p('M4 40c14-12 30 2 56-8v18a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z','#6cbf6c')+l('M18 50v-9M28 52v-10M38 50v-9M48 50v-9','#2f8a4a')+c(47,19,6,G),
 water:()=>r(4,8,56,48,'#d3efff',10)+p('M4 32q7-7 14 0t14 0 14 0 14 0v18a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z',B)+l('M10 44q6-5 12 0t12 0 12 0','#a8d5ff'),question:()=>c(32,32,26,V)+l('M23 25c0-13 19-12 19-1 0 7-10 7-10 14',W,5)+c(32,47,3.500,W),
 tick:()=>c(32,32,26,'#1f9d68')+l('M20 33l9 9 16-19',W,6),cross:()=>c(32,32,26,R)+l('M22 22l20 20M42 22L22 42',W,6),town:()=>r(4,52,56,5,N,2)+r(8,24,14,28,B)+r(24,12,16,40,V)+r(42,30,14,22,O)+[[11,29],[16,29],[11,37],[16,37],[28,18],[34,18],[28,27],[34,27],[28,36],[34,36],[46,35],[51,35]].map(a=>r(a[0],a[1],3,4,'#fff3c4')).join(''),
 village:()=>r(4,48,56,9,'#8fce8f',4)+p('M8 48V36l10-9 10 9v12z',S)+p('M5 37l13-12 13 12z',R)+r(15,40,6,8,INK)+l('M46 48V34','#9b6a3c',4)+c(46,27,10,N),meat:()=>p('M14 40C6 22 26 8 42 14s16 24 2 32-26 6-30-6z',R)+p('M21 37c-4-10 7-20 18-16s9 14 0 19-16 4-18-3z','#ff9d93')+c(30,30,5,W)+l('M14 42l-7 8',S,6),
 phone:()=>r(18,5,28,54,INK,6)+r(21,12,22,36,'#a9e2ff',2)+c(32,53.500,2.500,W),laptop:()=>r(12,14,40,28,INK,4)+r(16,18,32,20,'#a9e2ff',1)+p('M4 44h56l-4 8H8z','#8fa3a0'),car:()=>p('M6 42V32l8-2 7-12h22l8 12 7 3v9z',R)+p('M20 30l5-8h6v8zM34 22h7l5 8H34z','#cfeeff')+wheel(18,43)+wheel(46,43),
 van:()=>p('M4 44V18a4 4 0 0 1 4-4h30v30zM40 20h10l10 13v11H40z',B)+p('M44 24h5l6 9H44z','#d9f2ff')+wheel(17,45)+wheel(48,45),bike:()=>`<circle cx="16" cy="42" r="11" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="48" cy="42" r="11" fill="none" stroke="${INK}" stroke-width="3"/>`+l('M16 42l10-18h16l6 18M26 24l8 18h-18M34 42l8-18M42 24l-2-6h7M22 22h8',R,3.500),
 kaabah:()=>p('M10 20l22-10 22 10v28L32 58 10 48z',INK)+p('M10 20l22-10 22 10-22 10z','#2f6a5b')+p('M10 26l22 10 22-10v6L32 42 10 32z',G)+p('M41 42l7-3v12l-7 3z',G),
 tent:()=>r(4,8,56,48,'#ffe9b8',10)+p('M32 14L8 50h48z',W)+p('M32 14l-8 36h16z',N)+l('M32 14V8',R),hill:()=>r(4,8,56,48,'#d3efff',10)+p('M4 48c10-4 14-26 28-26s18 22 28 26v2a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z','#b98a5a')+r(29,13,6,12,W,1),
 pebbles:()=>r(29,6,15,38,'#93a39d',3)+p('M14 44h46l-6 13H20z','#cbbfa6')+c(8,16,3.500,'#8a6f4e')+c(17,24,3.500,'#8a6f4e')+c(7,31,3.500,'#8a6f4e'),
 scissors:()=>`<circle cx="19" cy="47" r="8" fill="none" stroke="${R}" stroke-width="5"/><circle cx="45" cy="47" r="8" fill="none" stroke="${R}" stroke-width="5"/>`+l('M24 40L44 9M40 40L20 9','#7f8f98',5)+c(32,27,2.500,INK),
 perfume:()=>r(14,26,28,31,V,5)+r(22,14,12,12,G,2)+r(18,35,20,13,'#dcd0f7',2)+l('M41 14l8-5M42 19h10M41 24l8 5',B,2.500),sandal:()=>`<ellipse cx="32" cy="34" rx="15" ry="25" fill="#9b6a3c"/><ellipse cx="32" cy="34" rx="11" ry="21" fill="#c98f4e"/>`+l('M19 34q13-16 26 0M32 26v-9',INK,4),
 plane:()=>p('M30 5h4l3 19 21 13v6l-21-6-2 13 7 5v4l-10-3-10 3v-4l7-5-2-13-21 6v-6l21-13z',B),bus:()=>r(4,14,56,30,O,5)+[9,21,33,45].map(x=>r(x,19,9,10,'#d9f2ff',1)).join('')+r(4,34,56,3,W)+wheel(17,45)+wheel(47,45),
 grass:()=>r(4,8,56,48,'#e9f7df',10)+l('M15 50q0-16-6-24M24 50q2-20-1-32M33 50V22M41 50q0-18 5-30M50 50q1-10 6-18','#2f8a4a',4),bed:()=>r(6,32,52,11,B,3)+r(5,20,5,34,INK,2)+r(54,28,5,26,INK,2)+r(12,25,15,8,S,3)+r(42,10,5,15,R,1)+r(37,15,15,5,R,1),
 egg:()=>`<ellipse cx="32" cy="34" rx="18" ry="24" fill="${S}"/>`+l('M15 34l7-5 6 7 7-8 7 7 7-5','#b9a57a',3),people:()=>c(15,24,7,'#e0b48a')+c(49,24,7,'#e0b48a')+p('M3 56c0-16 4-23 12-23s12 7 12 23z',N)+p('M37 56c0-16 4-23 12-23s12 7 12 23z',O)+c(32,17,8,'#eac39d')+p('M17 58c0-20 6-31 15-31s15 11 15 31z',B)
};
const pic=k=>`<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${(PIC[k]||PIC.question)()}</svg>`;
// the stick and its shadow, for the end of Zuhr
const shadow=()=>{const bar=(y,n,f,t)=>`<g>${r(60,y-60,7,60,'#9b6a3c',2)}${p(`M64 ${y}h${12+60*n}v7H64z`,INK)}${p(`M64 ${y}h12v7H64z`,'#7a9a90')}<rect x="20" y="${y+7}" width="330" height="3" fill="#d9c79a"/><text x="${84+60*n}" y="${y+6}" fill="${f}">${t}</text></g>`;
 return `<svg class="sh" viewBox="0 0 360 250" role="img" aria-label="A stick with a shadow equal to its length, and one with a shadow twice its length">${c(28,24,13,G)}${bar(100,1,'#0b7a62','1 × its length')}${bar(210,2,'#b03a30','2 × its length')}<text x="60" y="126">Zuhr ends: Abu Yusuf, Muhammad</text><text x="60" y="236">Zuhr ends: Abu Hanifah</text></svg><p class="cp">The grey part is the shadow that was already there at midday. It is not counted.</p>`};
const graph=g=>g.k?shadow():`<div class="gr">${g.rows.map(([n,b])=>`<div class="gl"><b>${esc(n)}</b><div>${b.map(([t,k,w])=>`<span class="b${k}" style="flex:${w||1} 1 0">${esc(t)}</span>`).join('')}</div></div>`).join('')}</div>`;
const words=s=>esc(s).replace(/[\u0621-\u0655\u0670\u0671]+/g,w=>`<span class="w">${w}</span>`);
const step=(n,t,h,k='')=>`<section class="tc ${k}"><h3><span class="nb">${n}</span>${t}</h3>${h}</section>`;
const whoTag=w=>w==='*'?`<span class="who all">All</span>`:[...w].map(k=>`<span class="who ${k}">${IM[k][0]}</span>`).join(' ');
const mt=m=>`<p class="mt" lang="ar">${words(m)}</p>`;
// who differs, and why: each side's view, its reason, and the words of the book that say so
const COL={...FILL,S:'#0e7c86',K:'#8a5a12'};
const whoN=(w,l)=>{if(w==='*')return l?'الْحَنَفِيَّةُ':'The Hanafis';if(w[1]===':')return w.slice(2).split('|')[l];const n=[...w].map((x,i)=>{const s=(IM[x]||OT[x])[l];return i&&!l?s.replace(/^Al-/,'al-'):s});return l?n.join(' و'):n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n.at(-1)};
const whoC=w=>{if(w==='*')return '--g:#00795f,#00795f';if(w[1]===':')return '--g:#4a5b66,#4a5b66';const k=[...w].filter(x=>x!=='Z'||w.length<2).map(x=>COL[x]);return `--g:${k.length<2?[k[0],k[0]]:k}${w==='Z'?';color:#332b0c':''}`};
const quote=q=>`<p lang="ar" class="yq">${words(q[3])} <a href="#p-${q[0]}-${q[1]}-${q[2]}">${ar()?'':'Page '}<bdi>${D.pg[q[0]].join('/')}</bdi></a></p>`;
const quotes=L=>st.lang==='en'?'':L.map(quote).join('');
// the Arabic wording of a view, kept with the question itself
const AT={sal17:1},arView=(m,i,w)=>{if(st.lang==='en'||w[1]===':')return '';const h=[...w].filter(x=>IM[x]).join('');
 if(w==='*')return i?'':m.ops[0][0]==='*'?m.ops[0][2]:'';if(h){const o=!i&&m.ops.find(o=>o[0]===h);return o?o[2]:''}
 const o=i===(AT[m.id]||0)&&(m.oth||[]).find(o=>w===o[0]);return o?o[2]:''};
window.whyBox=m=>{const e=X[m.id];if(!e||!e.d)return '';const many=e.d.length>1;
 return `<div class="yb">${e.d.map((p,i)=>{const V=p.v.filter(v=>{const h=v[0][1]===':'?[]:[...v[0]].filter(x=>IM[x]);return !h.length||h.some(x=>st.on.includes(x))});
  return `<div class="yp"><h4>${many?`<span class="yn">${i+1}</span>`:''}${esc(p.q)}</h4><div class="yc">${V.map(v=>{const a=arView(m,i,v[0]);return `<section><h5 style="${whoC(v[0])}">${tw(whoN(v[0],0),whoN(v[0],1))}</h5><div><p class="yv">${esc(v[1])}</p>${a?`<p class="ya" lang="ar">${esc(a)}</p>`:''}<p class="yw"><b>Why:</b> ${esc(v[2])}</p>${v[4]?'<p class="yx">This reason comes from the later commentaries, not from al-Hidayah.</p>':''}${quotes(v[3])}</div></section>`}).join('')||`<p class="note">${t('pick')}</p>`}</div>${p.r?`<div class="yr"><p>${p.r[1].length&&!/^Al-/.test(p.r[0])?'<b>Al-Marghinani adds:</b> ':''}${esc(p.r[0])}</p>${quotes(p.r[1])}</div>`:''}</div>`}).join('')}</div>`};
window.whyDet=(m,t2)=>X[m.id]&&X[m.id].d?`<details class="yd"><summary>${one('The imams who differ, and why','الْأَئِمَّةُ الْمُخْتَلِفُونَ وَسَبَبُ الْخِلَافِ')}</summary>${t2?`<p class="yt">${one(m.en,m.ar)}</p>`:''}${whyBox(m)}</details>`:'';
window.lesson=(m,mid)=>{const e=X[m.id];if(!e)return mid;
 return `<div class="ls"><h2 class="lh">${tw(m.en,m.ar)}</h2>`+
 step(1,e.c?one('The text, from the commentary','النَّصُّ مِنَ الشَّرْحِ'):one('The matn','الْمَتْنُ'),`<div class="mts">${e.m.map(mt).join('')}</div><p class="hint">${one('Tap any word for its meaning in the dictionary.','اضْغَطْ عَلَى أَيِّ كَلِمَةٍ لِتَرَى مَعْنَاهَا فِي الْمُعْجَمِ.')}</p><h4>Translation</h4><p class="tr">${esc(e.t)}</p><h4>Key words</h4><ul class="kw">${e.w.map(x=>`<li><b lang="ar">${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul><a class="btn" href="#x-${e.at}">${svg(BK)}&nbsp; ${one('Read it in the text with its commentary','اقْرَأْهُ فِي النَّصِّ مَعَ الشَّرْحِ')}</a>`,'k1')+
 step(2,one('Explanation','الشَّرْحُ'),`<p class="tr">${hl(e.x)}</p>${e.g?graph(e.g):''}`,'k2')+
 step(3,one('Example','مِثَالٌ'),e.z?cases(e.z):`<p class="tr">${esc(e.ex)}</p><ol class="sy">${e.s.map(x=>`<li>${pic(x[0])}<span>${esc(x[1])}</span></li>`).join('')}</ol><div class="oc">${e.o.map(x=>`<div class="b${x[1]}"><span class="ws">${whoTag(x[0])}</span><p>${esc(x[2])}</p></div>`).join('')}</div>`,'k4')+
 step(4,one('The imams who differ, and why','الْأَئِمَّةُ الْمُخْتَلِفُونَ وَسَبَبُ الْخِلَافِ'),whyBox(m)+refs(m.k,m.a,m.z,m.b),'k3')+
 `<p class="note">The translation, the explanation, the example and the reasons were written by an AI (Claude) from al-Hidayah. No scholar has checked them, so check them with your teacher before an exam.</p></div>`};

let hide=false,allC=false;
// the commentary: each piece of Arabic beside its own English, with the imams' names picked out
const NK={'Abu Hanifah':'A','Abu Yusuf':'Y','Muhammad':'M','Zufar':'Z',"al-Shafi'i":'S',"Al-Shafi'i":'S','Malik':'K'};
const hl=s=>s.split(/(Abu Hanifah|Abu Yusuf|Muhammad|Zufar|[Aa]l-Shafi'i|Malik)/).map((x,i,L)=>i%2&&!/\b(ibn|bint|Banu|son of|daughter of) $/.test(L[i-1])&&!/^ (ibn|bint) /.test(L[i+1])?`<b class="ims ${NK[x]}">${esc(x)}</b>`:esc(x)).join('').replace(/\s*\[Note: (.*?)\]/g,'<small class="nt">Note: $1</small>').replace(/[\u0600-\u06ff]+(?: [\u0600-\u06ff]+)*/g,m=>`<span lang="ar" class="la">${m}</span>`);
const isP=c=>Array.isArray(c),plain=c=>isP(c)?c.map(x=>x.join(' ')).join(' '):c||'';
const sharh=c=>!isP(c)?`<p lang="ar" class="shr">${words(c).replace(/\n/g,'<br>')}</p>`:ar()?`<p lang="ar" class="shr">${words(c.map(x=>x[0]).join(' '))}</p>`:
 `<div class="sg">${c.map(x=>`<div><p lang="ar" class="shr">${words(x[0])}</p><div><p class="se"${hide?' hidden':''}>${hl(x[1])}</p>${hide?'<button class="btn rv2" data-x="one">Show the English</button>':''}</div></div>`).join('')}</div>`;

// home: where to go, then the chapters
window.chNames=()=>{const L=chs().map(c=>c.en);return L.slice(0,-1).join(', ')+' and '+L[L.length-1]};
const chs=()=>PART[0][2].split(' ').map(chOf),lines=c=>D.sec[c.id].reduce((a,s)=>a+s[2],0);
const known=(c,i)=>Object.keys(RD.k||{}).filter(k=>k.startsWith(i===undefined?c+'-':`${c}-${i}-`)).length;
const pb=(n,t,w)=>`<span class="pg"><span class="strip" aria-hidden="true"><i class="g" style="width:${n/t*100}%"></i></span><small>${ar()?`${n} من ${t}`:`${n} of ${t} ${w}`}</small></span>`;
const secName=(c,i)=>one(D.sec[c][i][0],D.sec[c][i][1]);
const form=v=>`<form class="hs" id="hs" role="search"><input type="search" name="q" value="${esc(v||'')}" placeholder="${ar()?'ابْحَثْ فِي الْمَتْنِ وَالشَّرْحِ وَالْمَسَائِلِ':'Search in Arabic or English'}" aria-label="${ar()?'بَحْثٌ':'Search'}"><button class="cta">${one('Search','بَحْثٌ')}</button></form>`;
const onSearch=()=>{$('#hs').onsubmit=e=>{e.preventDefault();const q=new FormData(e.target).get('q').trim();if(q.length>1){const h='#s-'+encodeURIComponent(q);location.hash===h?route():location.hash=h}}};
const TXT='M5 4h14v16H5zM9 9h6M9 13h6',PICI='M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01',TK='M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10';
window.homePage=()=>{
 drawNav('');const x=last();
 const T=(h,k,i,a,b,z)=>`<a class="tile ${k}" href="${h}"><span class="ti">${svg(i)}</span><b>${one(a,b)}</b><span>${z}</span></a>`;
 main.innerHTML=`<div class="hero h3"><h1><span lang="ar">مَوْسُوعَةُ الْفِقْهِ الْحَنَفِيِّ</span>${ar()?'':`<span>Study and revise al-Hidayah: ${chNames()}</span>`}</h1>${form()}</div>
 <h2>${tw('What do you want to do?','مَاذَا تُرِيدُ أَنْ تَفْعَلَ؟')}</h2><div class="tiles">${
  T('#text','t1',TXT,'Study the text','ادْرُسِ النَّصَّ',one('Every line with its translation and commentary. Press Explain for an example in pictures','كُلُّ سَطْرٍ مَعَ شَرْحِهِ، وَاضْغَطْ «الشَّرْحُ وَالْمِثَالُ» لِتَرَى مِثَالًا مُصَوَّرًا'))+
  T('#marks','t2',BMI,'My bookmarks','الْمَحْفُوظَاتُ',one(marksN()?`${marksN()} saved`:'The lines you save, all in one place',marksN()?`عَدَدُهَا ${marksN()}`:'مَا تَحْفَظُهُ مِنَ الْأَسْطُرِ فِي مَكَانٍ وَاحِدٍ'))+
  T('#revise','t3',TK,'Test yourself','اخْتَبِرْ نَفْسَكَ',one('Questions on each chapter, and what to revise','أَسْئِلَةٌ عَلَى كُلِّ كِتَابٍ وَمَا يَحْتَاجُ إِلَى مُرَاجَعَةٍ'))+
  T('#book','t4',BK,'Read the book','اقْرَأِ الْكِتَابَ',one('The Arabic pages, one after another','صَفَحَاتُ الْكِتَابِ مُتَتَابِعَةً'))}</div>
 ${x?`<h2>${tw('Carry on','تَابِعْ')}</h2><div class="cons">${carry(x)}</div>`:''}
 <div id="hm"></div>
 <h2>${tw('Go to a chapter','اخْتَرْ كِتَابًا')}</h2><div class="cc">${chs().map(c=>`<section><h3>${icon(c.id)}<span class="nm">${tw(c.en,c.ar)}</span></h3><a href="#text-${c.id}">${svg(TXT)}<span class="nm">${one('Text','النَّصُّ')}</span>${pb(known(c.id),lines(c),'lines known')}</a><a href="#t-${c.id}">${svg(TK)}<span class="nm">${one('Test','اخْتِبَارٌ')}</span>${svg(CHV,'ic fl')}</a></section>`).join('')}</div>
 <div class="hero im"><div id="inst" hidden></div></div><p id="visits" hidden></p>`;
 onSearch();if(window.drawInst)drawInst();if(window.drawVisits)drawVisits();
 const K=marked();if(K.length)markItems(K.slice(0,4)).then(L=>{const b=$('#hm');if(b)b.innerHTML=`<h2>${tw('My bookmarks','الْمَحْفُوظَاتُ')}</h2><ul class="fr">${L}</ul><p class="all4"><a class="btn" href="#marks">${svg(BMI)}&nbsp; ${one(K.length>4?`See all ${K.length} bookmarks`:'Open my bookmarks',K.length>4?`جَمِيعُ الْمَحْفُوظَاتِ (${K.length})`:'الْمَحْفُوظَاتُ')}</a></p>`},()=>{});
};
const cr=(...a)=>`<nav class="cr" aria-label="${ar()?'مَوْضِعُكَ':'Where you are'}">${a.map(x=>x[1]?`<a href="${x[1]}">${x[0]}</a>`:`<span>${x[0]}</span>`).join('')}</nav>`;
const HO=()=>[one('Home','الرَّئِيسِيَّةُ'),'#home'],TX=()=>[one('Text','النَّصُّ'),'#text'];
// the text: chapters and their sections
// first the books (kutub), one big button each; a book opens with its own sections (fusul) and a row of buttons to change to another book
const kitabs=id=>`<nav class="kt" aria-label="${ar()?'الْكُتُبُ':'Chapters'}">${chs().map(c=>`<a href="#text-${c.id}"${c.id===id?' aria-current="page"':''}>${icon(c.id)}<span lang="ar">${esc(c.ar)}</span>${ar()?'':`<small>${esc(c.en)}</small>`}</a>`).join('')}</nav>`;
window.textPage=id=>{
 drawNav('text');const c=id&&chOf(id),pl=x=>spot((RD.tc||{})[x.id]),bk=`<p style="margin-top:24px"><a class="btn" href="#book">${svg(BK)}&nbsp; ${one('Read it page by page instead','اقْرَأْهُ صَفْحَةً صَفْحَةً')}</a></p>`;
 if(c){const P=pl(c);
  main.innerHTML=cr(HO(),TX(),[one(c.en,c.ar)])+kitabs(c.id)+`<h1 class="kh">${tw(c.en,c.ar)}</h1>${P?`<p class="here"><a href="#${P.h}">${one('Carry on in this chapter','تَابِعْ فِي هَذَا الْكِتَابِ')}: ${one(P.s[0],P.s[1])}, ${one(`line ${P.j+1}`,`السَّطْرُ ${P.j+1}`)}</a></p>`:''}<div class="sx">${D.sec[c.id].map((s,i)=>{const k=known(c.id,i);return `<a href="#x-${c.id}-${i}"${P&&P.i===i?' class="was"':''}><span class="nb">${k===s[2]?'✓':i+1}</span><span class="nm">${tw(s[0],s[1])}</span>${pb(k,s[2],'lines known')}</a>`}).join('')}</div>`+bk;
  const s=document.querySelector('.kt [aria-current]');if(s&&s.scrollIntoView)s.parentNode.scrollLeft=s.offsetLeft-s.parentNode.clientWidth/2+s.clientWidth/2;return}
 const L0=last();
 main.innerHTML=cr(HO(),[one('Text','النَّصُّ')])+`<h1 class="kh">${tw('Choose a chapter','اخْتَرِ الْكِتَابَ')}</h1><div class="kb">${chs().map(c=>{const P=pl(c);return `<a href="#text-${c.id}"><span class="ki">${icon(c.id)}</span><span class="kn"><b lang="ar">${esc(c.ar)}</b>${ar()?'':`<span>${esc(c.en)}</span>`}<small>${one(`${D.sec[c.id].length} sections, ${lines(c)} lines${P?`. You were at section ${P.i+1}`:''}`,`${D.sec[c.id].length} فَصْلًا، ${lines(c)} سَطْرًا`)}</small></span>${svg(CHV,'ic fl')}</a>`}).join('')}</div>`+(L0||marksN()?`<div class="cons top">${carry(L0)}${marksCard()}</div>`:'')+form()+bk;
 onSearch();
};
window.sectionPage=async(cid,i,at,keep)=>{
 const c=chOf(cid),sc=c&&D.sec[cid][i];if(!sc)return textPage();drawNav('text');document.body.dataset.view='x';const h=location.hash;
 let S,E;try{[S,E]=await Promise.all([get(`text/${cid}.json`),linesOf(cid)])}catch(e){main.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 if(location.hash!==h)return;const s=S[i],Z=D.sec[cid];RD.k=RD.k||{};const was=spot((RD.tc||{})[cid]),stop=!keep&&!(at>=0)&&was&&was.i===i&&was.j>0?was:null;if(!keep){if(at>=0)place(`x-${cid}-${i}-${at}`);else if(stop)place(stop.h);else place(`x-${cid}-${i}-0`)}track(cid,i);
 const O=chs(),ci=O.indexOf(c),lnk=(x,n)=>`#x-${x.id}-${n}`,pv=i?lnk(c,i-1):ci?lnk(O[ci-1],D.sec[O[ci-1].id].length-1):'#text',nx=i+1<Z.length?lnk(c,i+1):ci+1<O.length?lnk(O[ci+1],0):'#text';
 main.innerHTML=cr(HO(),TX(),[one(c.en,c.ar),'#text-'+cid],[one(sc[0],sc[1])])+`<div class="ban"><span class="med">${icon(cid)}</span><div><h1>${tw(sc[0],sc[1])}</h1><p id="kn"></p></div></div>
 <div class="bar">${ar()?'':`<button class="btn" data-x="hide" aria-pressed="${hide}">${hide?'Show the translations':'Hide the translations and test myself'}</button>`}<button class="btn" data-x="all" aria-pressed="${allC}">${one(allC?'Close the commentary':'Open all the commentary',allC?'إِغْلَاقُ الشَّرْحِ':'فَتْحُ جَمِيعِ الشَّرْحِ')}</button></div>${stop?`<div class="cons">${carry(stop)}</div>`:''}<p class="hint">${one('Tap any Arabic word for its meaning in the dictionary.','اضْغَطْ عَلَى أَيِّ كَلِمَةٍ لِتَرَى مَعْنَاهَا فِي الْمُعْجَمِ.')}</p>`+
 (plain(s.p).replace(/[^\u0621-\u064a]/g,'').length>24?`<div class="un pre"><div>${sharh(s.p)}</div></div>`:'')+
 s.u.map((u,j)=>{const k=`${cid}-${i}-${j}`,ok=RD.k[k];return `<article class="un${ok?' ok':''}" id="u${j}"><span class="nb">${j+1}</span><div>${mt(u.m)}${ar()?'':`<p class="tr"${hide?' hidden':''}>${hl(u.t)}</p>${hide?'<button class="btn rv2" data-x="one">Show the translation</button>':''}`}${u.c?`<details class="sd"${allC||at===j?' open':''}><summary>${one(isP(u.c)?'Commentary (sharh) in Arabic and English':'Commentary (sharh)','الشَّرْحُ')}</summary>${sharh(u.c)}</details>`:''}${(u.q||[]).map(q=>whyDet(M[q],1)).join('')}${E[`${i}-${j}`]&&E[`${i}-${j}`].d?`<details class="yd"><summary>${one('The imams who differ, and why','الْأَئِمَّةُ الْمُخْتَلِفُونَ وَسَبَبُ الْخِلَافِ')}</summary>${views(E[`${i}-${j}`].d)}</details>`:''}<div class="ua">${xpl(cid,i,j,u,E)}<button class="btn kn" data-k="${k}" aria-pressed="${!!ok}">${one(ok?'✓ I know this':'I know this',ok?'✓ حَفِظْتُهُ':'حَفِظْتُهُ')}</button>${bmBtn('x-'+k)}<a class="pgl" href="#p-${u.r.join('-')}">${ar()?'الْهِدَايَةُ':'Page'} <bdi>${D.pg[u.r[0]].join('/')}</bdi></a></div></div></article>`}).join('')+
 (ar()?'':'<p class="note">The translations were written by an AI (Claude) and no scholar has checked them. A program split the text into lines, so a few start or end in the middle of a sentence.</p>')+
 `<div class="foot"><div><a class="btn bk2" href="${pv}">${svg(CHV,'ic fl rv')}${one('Back','السَّابِقُ')}</a><span class="mid"><b>${i+1}/${Z.length}</b> <small>${one(c.en,c.ar)}</small></span><a class="cta" href="${nx}">${one('Next section','الْبَابُ التَّالِي')}${svg(CHV,'ic fl')}</a></div></div>`;
 const cnt=()=>{$('#kn').innerHTML=one(`${known(cid,i)} of ${s.u.length} lines known`,`حُفِظَتْ ${known(cid,i)} من ${s.u.length}`)};cnt();
 main.onx=(b)=>{const y=scrollY;if(b.dataset.x==='hide'){hide=!hide;sectionPage(cid,i,at,1).then(()=>scrollTo(0,y))}
  else if(b.dataset.x==='all'){allC=!allC;main.querySelectorAll('.un details.sd').forEach(d=>d.open=allC);b.setAttribute('aria-pressed',allC);b.innerHTML=one(allC?'Close the commentary':'Open all the commentary',allC?'إِغْلَاقُ الشَّرْحِ':'فَتْحُ جَمِيعِ الشَّرْحِ')}
  else if(b.dataset.x==='one'){b.previousElementSibling.hidden=false;b.remove()}
  else if(b.dataset.k){const k=b.dataset.k,on=!RD.k[k];if(on)RD.k[k]=1;else delete RD.k[k];keepRead();b.setAttribute('aria-pressed',on);b.innerHTML=one(on?'✓ I know this':'I know this',on?'✓ حَفِظْتُهُ':'حَفِظْتُهُ');b.closest('.un').classList.toggle('ok',on);cnt()}};
 const u=at>=0&&!keep&&$('#u'+at);if(u){u.classList.add('hit');u.scrollIntoView({block:'start'})}
};
// bookmarks, and the exact line the reader stopped at. Both are kept in this browser only
let BM={};try{const x=JSON.parse(localStorage.getItem('hfiqh-marks'));if(x&&typeof x==='object')BM=x}catch(e){}
const BMI='M7 4h10v16l-5-4-5 4z',bmIn=on=>`${svg(BMI)}&nbsp; ${one(on?'Bookmarked':'Bookmark',on?'فِي الْمَحْفُوظَاتِ':'احْفَظِ الْمَوْضِعَ')}`;
window.marksN=()=>{for(const k in BM)if(k[0]==='m'){const e=X[k.slice(2)];if(e)BM['x-'+e.at]=BM[k];delete BM[k]}return Object.keys(BM).length};
window.linesKnown=c=>[known(c.id),lines(c)];
window.bmBtn=k=>`<button class="btn bm" data-bm="${k}" aria-pressed="${!!BM[k]}">${bmIn(BM[k])}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-bm]');if(!b)return;const k=b.dataset.bm;if(BM[k])delete BM[k];else BM[k]=Date.now();try{localStorage.setItem('hfiqh-marks',JSON.stringify(BM))}catch(z){}
 if(location.hash==='#marks')return marksPage(1);document.querySelectorAll('[data-bm]').forEach(x=>{if(x.dataset.bm===k){x.setAttribute('aria-pressed',!!BM[k]);x.innerHTML=bmIn(BM[k])}});document.querySelectorAll('.mkn').forEach(x=>x.textContent=marksN()||'')});
const place=h=>{const a=h.split('-');RD.tp=h;RD.tx=a[1]+'-'+a[2];RD.tc=RD.tc||{};RD.tc[a[1]]=h;keepRead()};
const spot=h=>{if(!h)return null;const a=h.split('-'),c=chOf(a[1]),s=c&&D.sec[c.id][+a[2]];return s?{h,c,s,i:+a[2],j:+a[3]||0,e:a[0]==='e'}:null};
const last=()=>spot(RD.tp)||spot(RD.tx&&'x-'+RD.tx);
const spotName=p=>`${one(p.c.en,p.c.ar)}: ${one(p.s[0],p.s[1])}, ${one(`line ${p.j+1}`,`السَّطْرُ ${p.j+1}`)}`;
const carry=p=>p?`<a class="con cgo" href="#${p.h}"><small>${one(p.e?'Carry on from the explanation you were reading':'Carry on reading where you left off','تَابِعْ مِنْ حَيْثُ تَوَقَّفْتَ')}</small><b>${spotName(p)}</b><span class="cta">${one('Carry on','مُتَابَعَةٌ')}${svg(CHV,'ic fl')}</span></a>`:'';
const marksCard=()=>marksN()?`<a class="con" href="#marks"><small>${one('Saved by you','مَا حَفِظْتُهُ')}</small><b>${svg(BMI)} ${one('My bookmarks','الْمَحْفُوظَاتُ')} (${marksN()})</b>${svg(CHV,'ic fl')}</a>`:'';
// as the page moves, remember the line that is being read
let trk=null;
const track=(cid,i)=>{if(trk)removeEventListener('scroll',trk);let w=0;trk=()=>{if(w)return;w=setTimeout(()=>{w=0;const h=location.hash;if(h!==`#x-${cid}-${i}`&&!h.startsWith(`#x-${cid}-${i}-`))return;const L=[...document.querySelectorAll('.un[id]')];let j=0;L.forEach((a,n)=>{if(a.getBoundingClientRect().top<innerHeight*.45)j=n});if(innerHeight+scrollY>=document.documentElement.scrollHeight-6)j=L.length-1;place(`x-${cid}-${i}-${j}`)},250)};addEventListener('scroll',trk,{passive:true})};
const marked=()=>(marksN(),Object.keys(BM)).sort((a,b)=>BM[b]-BM[a]);
const markItems=async(K,rm)=>{const A={};await Promise.all([...new Set(K.map(k=>k.split('-')[1]))].filter(chOf).map(async c=>{A[c]=await get(`text/${c}.json`)}));
 return K.map(k=>{const p=spot('x-'+k.slice(2)),u=p&&A[p.c.id][p.i].u[p.j];return u?`<li><a href="#x-${k.slice(2)}"><small>${spotName(p)}</small><span lang="ar">${esc(u.m)}</span>${ar()?'':`<span>${hl(u.t)}</span>`}</a>${rm?`<button class="btn" data-bm="${k}">${one('Remove','حَذْفٌ')}</button>`:''}</li>`:''}).join('')};
window.marksPage=async keep=>{
 drawNav('marks');const y=scrollY,K=marked(),top=cr(HO(),[one('My bookmarks','الْمَحْفُوظَاتُ')])+banner(svg(BMI),'My bookmarks','الْمَحْفُوظَاتُ',one('The lines you saved. They are kept in this browser only.','مَا حَفِظْتَهُ مِنَ الْأَسْطُرِ. تَبْقَى فِي هَذَا الْمُتَصَفِّحِ فَقَطْ.'));
 if(!K.length){main.innerHTML=top+`<p class="note">${one('Nothing saved yet. Press “Bookmark” on any line of the text and it will be listed here.','لَا شَيْءَ بَعْدُ. اضْغَطْ «احْفَظِ الْمَوْضِعَ» عِنْدَ أَيِّ سَطْرٍ.')}</p><p><a class="btn" href="#text">${svg(TXT)}&nbsp; ${one('Go to the text','إِلَى النَّصِّ')}</a></p>`;return}
 let L;try{L=await markItems(K,1)}catch(e){main.innerHTML=top+`<p class="note">${t('fail')}</p>`;return}
 if(location.hash!=='#marks')return;main.innerHTML=top+`<ul class="fr mk">${L}</ul>`;
 if(keep)scrollTo(0,y);
};
// one line of the text explained: the matn, an explanation, an example in pictures, and who differs
const XL=['sal','zak','saw','haj','buy'];
const xpl=(c,i,j,u,E)=>E[`${i}-${j}`]||u.q?`<a class="btn ex" href="#e-${c}-${i}-${j}">${svg(PICI)}&nbsp; ${one('Explain','الشَّرْحُ وَالْمِثَالُ')}</a>`:'';
// the explanations written for single lines, where there are any
const linesOf=c=>XL.includes(c)?get(`lines/${c}.json`):Promise.resolve({});
const pics=L=>`<ol class="sy" style="--n:${L.length}">${L.map(x=>`<li>${pic(x[0])}<span>${esc(x[1])}</span></li>`).join('')}</ol>`;
// a full example: who is who, the story, and then what happens in each case
const MK={y:'✓',n:'✗',i:'→'};
const cases=e=>(e.w?`<ul class="wi">${e.w.map(x=>`<li>${pic(x[0])}<span><b>${esc(x[1])}</b><small>${hl(x[2])}</small></span></li>`).join('')}</ul>`:'')+`<div class="story">${pic(e.e[0])}<p>${hl(e.e[1])}</p></div><div class="cs">${e.c.map(c=>`<div class="c${c[1]}">${pic(c[0])}<div><b class="cq">${hl(c[2])}</b>${c[3]?`<p class="ca"><i>${MK[c[1]]}</i><span>${hl(c[3])}</span></p>`:''}${c[4]?`<p class="cw"><b>Why?</b> ${hl(c[4])}</p>`:''}</div></div>`).join('')}</div>`;
const views=L=>`<div class="yb"><div class="yp"><div class="yc">${L.filter(v=>{const h=[...v[0]].filter(x=>IM[x]);return !h.length||h.some(x=>st.on.includes(x))}).map(v=>`<section><h5 style="${whoC(v[0])}">${tw(whoN(v[0],0),whoN(v[0],1))}</h5><div><p class="yv">${hl(v[1])}</p><p class="yw"><b>Why:</b> ${hl(v[2])}</p></div></section>`).join('')||`<p class="note">${t('pick')}</p>`}</div></div></div>`;
// the key words of a line, from the short meanings in terms.json
const NOKW=new Set('إذا إذ في على من عن إلى أو أم ما لم لا هو هي ثم كان كانت يكون تكون قد كل ذلك هذا هذه غير قال وقال قالا إلا بعد قبل عند أن إن فإن وإن ولو لو الله رحمه رحمهما تعالى أبي أبو حنيفة يوسف محمد ومحمد'.split(' '));
const keyw=async(m,cid)=>{let T;try{T=await get('terms.json')}catch(e){return ''}const O=[];
 for(const w of m.match(/[\u0621-\u0655\u0670\u0671]+/g)||[]){const p=w.replace(/[\u064b-\u0655\u0670]/g,'');if(NOKW.has(p)||NOKW.has(p.replace(/^[وف]/,'')))continue;
  for(const x of [p,p.replace(/^[وف]/,''),p.replace(/^[وف]?(ال|بال|كال)/,''),p.replace(/^[وف]?لل/,''),p.replace(/^[وف]?[بلك]/,'')]){const v=T[cid+':'+x]||T[x];if(x.length>1&&v&&(x.length>2||T[cid+':'+x])&&!NOKW.has(x)){if(!O.some(o=>o[1]===v))O.push([w,v,x]);break}}}
 return O.length?`<h4>Key words</h4><ul class="kw">${[...O.filter(x=>T[cid+':'+x[2]]),...O.filter(x=>!T[cid+':'+x[2]])].slice(0,9).map(x=>`<li><b lang="ar">${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul>`:''};
window.linePage=async(cid,i,j)=>{
 const c=chOf(cid),sc=c&&D.sec[cid][i];if(!sc)return textPage();drawNav('text');document.body.dataset.view='x';const h=location.hash;
 let S,E,K;try{[S,E]=await Promise.all([get(`text/${cid}.json`),linesOf(cid)]);K=S[i].u[j]&&!ar()?await keyw(S[i].u[j].m,cid):''}catch(e){main.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 if(location.hash!==h)return;const u=S[i].u[j],e=E[`${i}-${j}`];if(!u||!e&&!u.q)return sectionPage(cid,i,-1);
 const all=S.flatMap((s,a)=>s.u.map((x,b)=>x.q||E[`${a}-${b}`]?[a,b]:0)).filter(Boolean),n=all.findIndex(x=>x[0]===i&&x[1]===j),to=x=>x?`#e-${cid}-${x[0]}-${x[1]}`:'#text-'+cid,back=`#x-${cid}-${i}-${j}`,k=`${cid}-${i}-${j}`;RD.k=RD.k||{};place(`e-${k}`);
 const kn=()=>`<button class="btn kn" data-k="${k}" aria-pressed="${!!RD.k[k]}">${one(RD.k[k]?'✓ I know this':'I know this',RD.k[k]?'✓ حَفِظْتُهُ':'حَفِظْتُهُ')}</button>`;
 main.innerHTML=cr(HO(),TX(),[one(c.en,c.ar),'#text-'+cid],[one(sc[0],sc[1]),back],[one(`Line ${j+1} explained`,`شَرْحُ السَّطْرِ ${j+1}`)])+`<div class="bar ua"><a class="btn" href="${back}">${svg(TXT)}&nbsp; ${one('Back to the text','الْعَوْدَةُ إِلَى النَّصِّ')}</a>${kn()}${bmBtn('x-'+k)}</div>`+
 (e?`<div class="ls">`+step(1,one('The matn','الْمَتْنُ'),`<div class="mts">${mt(u.m)}</div><p class="hint">${one('Tap any word for its meaning in the dictionary.','اضْغَطْ عَلَى أَيِّ كَلِمَةٍ لِتَرَى مَعْنَاهَا فِي الْمُعْجَمِ.')}</p><h4>Translation</h4><p class="tr">${hl(u.t)}</p>${K}`,'k1')+
  step(2,one('Explanation','الشَّرْحُ'),`<p class="tr">${hl(e.x)}</p>${u.c?`<div class="un in"><div><details class="sd"><summary>${one('Commentary (sharh) in Arabic and English','الشَّرْحُ')}</summary>${sharh(u.c)}</details></div></div>`:''}`,'k2')+
  step(3,one('Example','مِثَالٌ'),e.e?cases(e):pics(e.s),'k4')+(e.d?step(4,one('The imams who differ, and why','الْأَئِمَّةُ الْمُخْتَلِفُونَ وَسَبَبُ الْخِلَافِ'),views(e.d),'k3'):'')+
  `<p class="note">The translation, the explanation, the example and the reasons were written by an AI (Claude) from al-Hidayah. No scholar has checked them, so check them with your teacher before an exam.</p></div>`
 :u.q.map(q=>{const m=M[q],top=m.p||q,L=[m.p,...(m.s||[])].filter(Boolean);RD.at=top;(RD.r=RD.r||{})[top]=1;keepRead();return lesson(m,'')+(L.length?`<h2>${tw('Linked questions','مَسَائِلُ مُرْتَبِطَةٌ')}</h2><ul class="wk">${L.map(z=>`<li><a href="#e-${X[z].at}">${tw(M[z].en,M[z].ar)}</a></li>`).join('')}</ul>`:'')}).join(''))+
 `<div class="foot"><div><a class="btn bk2" href="${to(all[n-1])}">${svg(CHV,'ic fl rv')}${one('Back','السَّابِقُ')}</a><span class="mid"><b>${j+1}/${S[i].u.length}</b> <small>${one(sc[0],sc[1])}</small></span><a class="cta" href="${to(all[n+1])}">${one('Next line','السَّطْرُ التَّالِي')}${svg(CHV,'ic fl')}</a></div></div>`;
 main.onx=b=>{if(b.dataset.x==='one'){b.previousElementSibling.hidden=false;b.remove()}else if(b.dataset.k){if(RD.k[k])delete RD.k[k];else RD.k[k]=1;keepRead();b.outerHTML=kn()}};
};
main.addEventListener('click',e=>{const b=e.target.closest('[data-x],[data-k].kn');if(b&&main.onx)main.onx(b)});
// search: the matn, its translation, the commentary and the questions
window.searchPage=async q=>{
 drawNav('');document.body.dataset.page='find';const h=location.hash,w=norm(q).split(/\s+/).filter(Boolean),has=s=>{s=norm(s);return w.every(x=>s.includes(x))};
 main.innerHTML=cr(HO(),[one('Search','الْبَحْثُ')])+form(q)+`<div id="sr"><p class="note">${t('busy')}</p></div>`;onSearch();
 let A;try{A=await Promise.all(chs().map(c=>get(`text/${c.id}.json`)))}catch(e){if(location.hash===h)$('#sr').innerHTML=`<p class="note">${t('fail')}</p>`;return}
 if(location.hash!==h)return;const L=[],K=[];
 chs().forEach((c,n)=>A[n].forEach((s,i)=>s.u.forEach((u,j)=>{const x=[`#x-${c.id}-${i}-${j}`,u,c,i];if(has([u.m,u.t,D.sec[c.id][i].join(' '),c.en].join(' ')))L.push(x);else{const z=isP(u.c)?u.c:[[u.c||'','']],f=z.find(p=>has(p.join(' ')))||(has(plain(u.c))&&z[0]);if(f)K.push([...x,f])}})));
 const Q=Object.values(M).filter(m=>{const e=X[m.id]||{m:[]};return has([m.en,m.ar,e.t,e.x,e.ex,...e.m,...m.ops.flatMap(o=>[o[1],o[2]])].join(' '))});
 const li=x=>`<li><a href="${x[0]}"><small>${one(x[2].en,x[2].ar)}: ${secName(x[2].id,x[3])}</small><span lang="ar">${esc(x[4]?x[4][0].slice(0,260):x[1].m)}</span>${ar()?'':`<span>${hl(x[4]?x[4][1]:x[1].t)}</span>`}</a></li>`,cut=(a,n)=>a.slice(0,n).map(li).join('')+(a.length>n?`<li><p class="note" style="padding:0 16px">Showing the first ${n} of ${a.length}. Add another word to narrow it.</p></li>`:'');
 $('#sr').innerHTML=(Q.length?`<h2>${tw('Explained questions','مَسَائِلُ مَشْرُوحَةٌ')} </h2><ul class="wk">${Q.slice(0,12).map(m=>`<li><a href="#e-${X[m.id].at}">${tw(m.en,m.ar)}</a></li>`).join('')}</ul>`:'')+(L.length?`<h2>${tw('In the matn','فِي الْمَتْنِ')}</h2><ul class="fr">${cut(L,40)}</ul>`:'')+(K.length?`<h2>${tw('In the commentary','فِي الشَّرْحِ')}</h2><ul class="fr">${cut(K,30)}</ul>`:'')||`<p class="note">${one('Nothing matches those words. Try one word, or a different spelling.','لَا تُوجَدُ نَتَائِجُ. جَرِّبْ كَلِمَةً وَاحِدَةً.')}</p>`;
};
}
