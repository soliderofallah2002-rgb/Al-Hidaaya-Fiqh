'use strict';
// Self tests for each chapter, and the record of what to revise. The record stays in this browser.
{
const KEY='hfiqh-test',QUICK=10;let R={i:{},c:{}},Z=null,S=null,wipe=0;
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.i&&x.c)R=x}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch(e){}};
const TK='M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10';
const O=(en,a)=>one(en,a),al=()=>ar()?' lang="ar"':'';
const babIds=b=>b.m.flatMap(i=>[i,...(M[i].s||[])]),ids=c=>c.babs.flatMap(babIds);
const last=i=>R.i[i]?R.i[i][2]:-1,weak=L=>L.filter(i=>last(i)===0),good=L=>L.filter(i=>last(i)===1);
const mix=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
const allCh=()=>PART.flatMap(p=>p[2].split(' ')).map(i=>CH.find(c=>c.id===i)),allWeak=()=>allCh().flatMap(c=>weak(ids(c)));
const n2=(n,s,p)=>`${n} ${n===1?s:p}`,qs=n=>ar()?`${n} ${n===1?'سُؤَالٌ':n===2?'سُؤَالَانِ':n<11?'أَسْئِلَةٍ':'سُؤَالًا'}`:n2(n,'question','questions');
const b=(k,l,main)=>`<button class="${main?'cta':'btn'} tq" data-q="${k}"${al()}>${l}</button>`;
const ttl=ch=>ch==='weak'?['Your weak issues','مَسَائِلُ تَحْتَاجُ إِلَى مُرَاجَعَةٍ']:(c=>[c.en,c.ar])(CH.find(c=>c.id===ch));

const strip=L=>{const g=good(L).length,w=weak(L).length,n=L.length;return `<span class="strip" aria-hidden="true"><i class="g" style="width:${g/n*100}%"></i><i class="w" style="width:${w/n*100}%"></i></span>`};
const tally=L=>{const g=good(L).length,w=weak(L).length,u=L.length-g-w;return ar()?[g&&`الْمُتْقَنُ ${g}`,w&&`لِلْمُرَاجَعَةِ ${w}`,u&&`لَمْ يُخْتَبَرْ ${u}`].filter(Boolean).join('، '):[g&&`${g} known`,w&&`${w} to revise`,u&&`${u} not tested`].filter(Boolean).join(', ')};
const sections=c=>`<div class="recs">${c.babs.map(x=>{const L=babIds(x);return `<div><b>${tw(x.en,x.ar)}</b>${strip(L)}<small${al()}>${tally(L)}</small></div>`}).join('')}</div>`;
const list=L=>`<ul class="wk">${L.map(i=>`<li><a href="#e-${X[i].at}">${tw(M[i].en,M[i].ar)}</a></li>`).join('')}</ul>`;

function begin(ch,L){
 // weak issues first, then those never tested, then the rest; asked in a mixed order
 S={ch,L:mix(L),n:0,a:{},done:false};next();
}
function setup(ch){
 const c=CH.find(x=>x.id===ch),L=ch==='weak'?allWeak():ids(c),w=weak(L),T=ttl(ch);
 main.innerHTML=banner(svg(TK),ch==='weak'?T[0]:'Test: '+T[0],ch==='weak'?T[1]:'اخْتِبَارٌ: '+T[1])+(c?`<div class="bar"><a class="btn" href="#text-${ch}"${al()}>${ar()?'الْعَوْدَةُ إِلَى الْكِتَابِ':'Back to the chapter'}</a></div>`:`<div class="bar"><a class="btn" href="#revise"${al()}>${ar()?'مُرَاجَعَتِي':'My revision'}</a></div>`)+
 (L.length?`<div class="tcard"><p${al()}>${ar()?'إِذَا اخْتَلَفَ الْأَئِمَّةُ فَاخْتَرْ لِكُلِّ إِمَامٍ قَوْلَهُ، وَإِلَّا فَاخْتَرِ الْجَوَابَ الصَّحِيحَ. وَبَعْدَ كُلِّ سُؤَالٍ تَرَى الْجَوَابَ مَعَ دَلِيلِهِ.':'Where the imams differ, match each imam to his view. Otherwise, pick the right answer. After each question you see the answer with its daleel.'}</p><div class="bar">${
  L.length>QUICK?b('quick',O(`Quick test: ${qs(QUICK)}`,`اخْتِبَارٌ سَرِيعٌ: ${qs(QUICK)}`),1)+b('all',O(`${ch==='weak'?'All of them':'Whole chapter'}: ${qs(L.length)}`,`${ch==='weak'?'جَمِيعُهَا':'الْكِتَابُ كُلُّهُ'}: ${qs(L.length)}`)):b('all',O(`Start: ${qs(L.length)}`,`ابْدَأْ: ${qs(L.length)}`),1)}${c&&w.length&&w.length<L.length?b('weak',O(`Only my weak issues: ${w.length}`,`مَا أَخْطَأْتَ فِيهِ فَقَطْ: ${w.length}`)):''}</div></div>`:`<p class="note"${al()}>${ar()?'لَا تُوجَدُ مَسَائِلُ لِلْمُرَاجَعَةِ الْآنَ.':'You have nothing to revise at the moment.'}</p>`)+
 (c?`<h2>${tw('Your record in this chapter','سِجِلُّكَ فِي هَذَا الْكِتَابِ')}</h2>${sections(c)}`+(w.length?`<h2>${tw('Issues to revise','مَسَائِلُ لِلْمُرَاجَعَةِ')}</h2>${list(w)}`:''):'');
 main.onclickq=k=>{const rank=i=>[1,0,2][last(i)+1];if(k==='quick')begin(ch,mix(L).sort((x,y)=>rank(x)-rank(y)).slice(0,QUICK));else if(k==='all')begin(ch,L);else if(k==='weak')begin(ch,w)};
}
// one question, worked out once so that a redraw keeps its order
function make(id){
 const m=M[id];if(m.ops.length<2)return {id,o:mix([[m.ops[0][1],m.ops[0][2],1],...Z.x[id]]),pick:null};
 const v=(Z.v&&Z.v[id])||{},o=mix(m.ops.map(x=>[...(v[x[0]]||x.slice(1,3)),x[0]]));
 return {id,o,row:Object.keys(IM).filter(k=>m.ops.some(x=>x[0].includes(k))),to:{}};
}
function next(){S.q=make(S.L[S.n]);draw();scrollTo(0,0);const h=$('#tqh');h&&h.focus({preventScroll:true})}
const LT=['1','2','3','4'];
function draw(){
 if(S.done)return results();
 const q=S.q,m=M[q.id],done=q.ok!==undefined,T=ttl(S.ch),who=m.ops.length===1&&m.ops[0][0]!=='*'?m.ops[0][0]:'';
 let h=`<div class="thead"><p${al()}>${ar()?`${T[1]}: السُّؤَالُ ${S.n+1} من ${S.L.length}`:`${T[0]}: question ${S.n+1} of ${S.L.length}`}</p>${b('stop',O('End test','إِنْهَاءُ الِاخْتِبَارِ'))}</div><div class="tp"><i style="width:${(S.n+(done?1:0))/S.L.length*100}%"></i></div>
 <article class="mas tqz"><h3 id="tqh" tabindex="-1">${tw(m.en,m.ar)}</h3><div class="tb">`;
 if(q.row){
  h+=`<p class="how"${al()}>${ar()?'اخْتَرْ لِكُلِّ إِمَامٍ رَقْمَ قَوْلِهِ. وَقَدْ يَتَّفِقُ أَكْثَرُ مِنْ إِمَامٍ عَلَى قَوْلٍ وَاحِدٍ.':'Choose the number of each imam’s view. More than one imam may share a view.'}</p><ol class="vw">${q.o.map((o,i)=>`<li><b>${LT[i]}</b><div>${tw(o[0],o[1])}</div></li>`).join('')}</ol><div class="rows">`+
  q.row.map(k=>{const right=q.o.findIndex(o=>o[2].includes(k));return `<div class="rw" role="group" aria-label="${ar()?IM[k][1]:IM[k][0]}"><span class="who ${k}">${O(IM[k][0],IM[k][1])}</span><span class="nums">${q.o.map((o,i)=>`<button class="${done?(i===right?'yes':q.to[k]===i?'no':''):''}" data-q="r${k}${i}" aria-pressed="${q.to[k]===i}"${done?' disabled':''}${done&&i===right?` aria-label="${LT[i]} ✓"`:''}>${LT[i]}</button>`).join('')}</span>${done?`<em class="${q.to[k]===right?'yes':'no'}">${q.to[k]===right?'✓':'✗'}</em>`:''}</div>`}).join('')+`</div>`;
 }else h+=`<p class="how"${al()}>${who?(ar()?`اخْتَرْ قَوْلَ ${join(who,1)}.`:`Pick the view of ${join(who,0)}.`):ar()?'اخْتَرِ الْحُكْمَ الْمَذْكُورَ فِي الْهِدَايَةِ.':'Pick the ruling given in al-Hidayah.'}</p><div class="opts">${q.o.map((o,i)=>`<button data-q="o${i}" class="${done?(o[2]?'yes':q.pick===i?'no':''):''}" aria-pressed="${q.pick===i}"${done?' disabled':''}>${tw(o[0],o[1])}${done&&(o[2]||q.pick===i)?`<em>${o[2]?'✓':'✗'}</em>`:''}</button>`).join('')}</div>`;
 const ready=q.row?q.row.every(k=>q.to[k]!==undefined):q.pick!==null;
 h+=done?`<div class="vd ${q.ok?'yes':'no'}" role="status"><strong${al()}>${q.ok?(ar()?'إِجَابَةٌ صَحِيحَةٌ':'Correct'):q.skip?(ar()?'هَذَا هُوَ الْجَوَابُ':'Here is the answer'):ar()?'لَيْسَتْ صَحِيحَةً':'Not quite'}</strong><span${al()}>${q.ok?'':ar()?'أُضِيفَتْ إِلَى مَسَائِلِ الْمُرَاجَعَةِ.':'Added to your issues to revise.'}</span>${b('next',S.n+1<S.L.length?O('Next question','السُّؤَالُ التَّالِي'):O('See my result','عَرْضُ النَّتِيجَةِ'),1)}</div>`
  :`<div class="bar"><button class="cta tq" data-q="check"${al()}${ready?'':' disabled'}>${ar()?'تَحَقَّقْ مِنَ الْإِجَابَةِ':'Check my answer'}</button>${b('skip',O('I don’t know','لَا أَعْلَمُ'))}</div>`;
 h+='</div>';
 if(done){const on=st.on,d=st.d;st.on='AYMZ';st.d=false;h+=cells(m);st.on=on;st.d=d}
 main.innerHTML=h+'</article>';main.onclickq=act;
}
function mark(skip){
 const q=S.q,m=M[q.id];q.skip=skip;
 if(q.row){q.res={};for(const k of q.row)q.res[k]=!skip&&q.o[q.to[k]][2].includes(k);q.ok=q.row.every(k=>q.res[k])}else q.ok=!skip&&!!q.o[q.pick][2];
 S.a[q.id]={ok:q.ok,res:q.res};const r=R.i[q.id]||[0,0,0];r[q.ok?0:1]++;r[2]=q.ok?1:0;R.i[q.id]=r;keep();
}
function act(k){
 const q=S.q,done=q.ok!==undefined;let fc=`[data-q="${k}"]`;
 if(k==='stop'){if(Object.keys(S.a).length)finish();else{const c=S.ch;S=null;setup(c)}scrollTo(0,0);return}
 if(k==='next'){if(!done)return;if(++S.n<S.L.length)return next();finish();scrollTo(0,0);return}
 if(done)return;
 if(k[0]==='o')q.pick=+k[1];else if(k[0]==='r')q.to[k[1]]=+k[2];else if(k==='check'||k==='skip'){mark(k==='skip');fc='[data-q=next]'}
 const y=scrollY;draw();scrollTo(0,y);const f=main.querySelector(fc);if(f){f.focus({preventScroll:true});if(fc==='[data-q=next]')f.closest('.vd').scrollIntoView({block:'nearest'})}
}
function finish(){
 S.done=true;const L=Object.keys(S.a),r=L.filter(i=>S.a[i].ok).length;if(S.ch!=='weak'){R.c[S.ch]=[r,L.length,Date.now()];keep()}results();
}
function results(){
 const L=S.L.filter(i=>S.a[i]),r=L.filter(i=>S.a[i].ok).length,miss=L.filter(i=>!S.a[i].ok),T=ttl(S.ch),c=CH.find(x=>x.id===S.ch),p=r/L.length,im={};
 for(const i of L)for(const k in S.a[i].res||{}){im[k]=im[k]||[0,0];im[k][1]++;if(S.a[i].res[k])im[k][0]++}
 const say=p===1?['Every answer was right.','جَمِيعُ إِجَابَاتِكَ صَحِيحَةٌ.']:p>=.7?['A good result. Go over the ones you missed.','نَتِيجَةٌ جَيِّدَةٌ. رَاجِعْ مَا أَخْطَأْتَ فِيهِ.']:['Read the issues below, then test yourself on them again.','اقْرَأِ الْمَسَائِلَ أَدْنَاهُ ثُمَّ أَعِدِ الِاخْتِبَارَ فِيهَا.'];
 main.innerHTML=banner(svg(TK),'Your result: '+T[0],'نَتِيجَتُكَ: '+T[1])+`<div class="tcard res"><p class="big"${al()}>${ar()?`${r} من ${L.length}`:`${r} of ${L.length}`}</p><p>${O(...say)}</p><div class="bar">${miss.length?b('miss',O(`Test the ${miss.length===1?'one':miss.length} I missed`,`أَعِدْ مَا أَخْطَأْتَ فِيهِ: ${miss.length}`),1):''}${b('again',O('New test','اخْتِبَارٌ جَدِيدٌ'),!miss.length)}<a class="btn" href="${c?'#text-'+c.id:'#revise'}"${al()}>${c?O('Back to the chapter','الْعَوْدَةُ إِلَى الْكِتَابِ'):O('My revision','مُرَاجَعَتِي')}</a></div></div>`+
 (miss.length?`<h2>${tw('Issues to revise','مَسَائِلُ لِلْمُرَاجَعَةِ')}</h2>${list(miss)}`:'')+
 (Object.keys(im).length?`<h2>${tw('How well you know each imam’s views','مَعْرِفَتُكَ بِأَقْوَالِ كُلِّ إِمَامٍ')}</h2><div class="recs">${Object.keys(IM).filter(k=>im[k]).map(k=>`<div><b><span class="who ${k}">${O(IM[k][0],IM[k][1])}</span></b><span class="strip" aria-hidden="true"><i class="g" style="width:${im[k][0]/im[k][1]*100}%"></i><i class="w" style="width:${100-im[k][0]/im[k][1]*100}%"></i></span><small${al()}>${ar()?`${im[k][0]} من ${im[k][1]}`:`${im[k][0]} of ${im[k][1]} right`}</small></div>`).join('')}</div>`:'')+
 (c?`<h2>${tw('Your record in this chapter','سِجِلُّكَ فِي هَذَا الْكِتَابِ')}</h2>${sections(c)}`:'');
 main.onclickq=k=>{if(k==='miss')begin(S.ch,miss);else if(k==='again'){const c=S.ch;S=null;setup(c);scrollTo(0,0)}};
}
window.testPage=async(id,keepS)=>{
 const c=CH.find(x=>x.id===id);if(!c&&id!=='weak'){location.replace('#revise');return}drawNav(c?id:'revise');
 if(!Z){const h=location.hash;main.innerHTML=`<p class="note">${t('busy')}</p>`;try{Z=await get('quiz.json')}catch(e){main.innerHTML=`<p class="note">${t('fail')}</p>`;return}if(location.hash!==h)return}
 if(S&&S.ch===id&&(!S.done||keepS))draw();else{S=null;setup(id)}
};
window.revisePage=()=>{
 drawNav('revise');const w=allWeak(),every=allCh().flatMap(ids),seen=every.filter(i=>last(i)>=0).length;
 main.innerHTML=banner(svg(TK),'Test yourself','اخْتَبِرْ نَفْسَكَ')+`<div class="tcard"><p${al()}>${seen?ar()?`من ${every.length} مَسْأَلَةً: ${tally(every)}.`:`Out of ${every.length} issues: ${tally(every)}.`:ar()?'اخْتَرْ كِتَابًا أَدْنَاهُ وَابْدَأِ الِاخْتِبَارَ. وَسَتَظْهَرُ هُنَا الْمَسَائِلُ الَّتِي تَحْتَاجُ إِلَى مُرَاجَعَةٍ.':'Choose a chapter below and take its test. The issues you need to revise will be listed here.'}</p>${w.length?`<div class="bar"><a class="cta" href="#t-weak"${al()}>${O(`Test my weak issues: ${w.length}`,`اخْتَبِرْنِي فِيمَا أَخْطَأْتُ: ${w.length}`)}</a></div>`:''}</div>`+
 allCh().map(c=>[c,weak(ids(c))]).filter(x=>x[1].length).sort((a,z)=>z[1].length-a[1].length).map(([c,L],i)=>(i?'':`<h2>${tw('Issues to revise','مَسَائِلُ لِلْمُرَاجَعَةِ')}</h2>`)+`<details class="ch"${i<3?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}<small>${L.length}</small></summary>${list(L)}<a class="go" href="#t-${c.id}">${O('Test this chapter','اخْتَبِرْ نَفْسَكَ فِي هَذَا الْكِتَابِ')}</a></details>`).join('')+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="recs">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<a href="#t-${c.id}"><b>${tw(c.en,c.ar)}</b>${strip(ids(c))}<small${al()}>${tally(ids(c))}</small></a>`).join('')}</div>`).join('')+
 (seen||anyRead()?`<div class="bar" style="margin-top:28px">${b('wipe',O(wipe?'Tap again to erase the record':'Erase my record',wipe?'اضْغَطْ مَرَّةً أُخْرَى لِلْمَسْحِ':'مَسْحُ السِّجِلِّ'))}</div>`:'')+`<p class="note"${al()}>${ar()?'هَذَا السِّجِلُّ مَحْفُوظٌ فِي هَذَا الْمُتَصَفِّحِ عَلَى هَذَا الْجِهَازِ فَقَطْ.':'This record is kept only in this browser, on this device.'}</p>`;
 wipe=0;main.onclickq=k=>{if(k!=='wipe')return;const y=scrollY,x=main.querySelector('[data-q=wipe]');if(x.dataset.sure){R={i:{},c:{}};S=null;keep();clearRead();revisePage();scrollTo(0,0)}else{x.dataset.sure=1;x.innerHTML=O('Tap again to erase the record','اضْغَطْ مَرَّةً أُخْرَى لِلْمَسْحِ')}};
};
main.addEventListener('click',e=>{const x=e.target.closest('[data-q]');if(x&&!x.disabled&&main.onclickq)main.onclickq(x.dataset.q)});
}
