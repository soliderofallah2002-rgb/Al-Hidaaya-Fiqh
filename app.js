'use strict';
const VER=(document.currentScript.src.split('?v=')[1]||'');
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),nav=$('#nav'),reader=$('#reader');
const IM={A:['Abu Hanifah','أَبُو حَنِيفَةَ','d. 150 AH','ت 150هـ'],Y:['Abu Yusuf','أَبُو يُوسُفَ','d. 182 AH','ت 182هـ'],M:['Muhammad','مُحَمَّدٌ','al-Shaybani, d. 189 AH','الشَّيْبَانِيُّ ت 189هـ'],Z:['Zufar','زُفَرُ','d. 158 AH','ت 158هـ']};
const OT={S:["Al-Shafi'i",'الشَّافِعِيُّ'],K:['Malik','مَالِكٌ']};
const FILL={A:'#13805f',Y:'#2c6fcb',M:'#cf4a40',Z:'#ffd95c'};
const SH='https://shamela.ws/book/11820/',SCAN='https://archive.org/details/AlHidayahVol5/Al%20Hidayah%20Vol-';
const T={
 en:{search:'Search',langs:['English','الْعَرَبِيَّةُ','Both'],menu:'Chapters',book:'Read al-Hidayah',about:'About',all:'Every ruling in the matn',dl:'Daleel',note:"Al-Marghinani's note",oth:'Other schools, as al-Hidayah reports them',vol:'Volume',page:'Page',pick:'Turn on at least one imam at the top to see his view.',fail:'This could not be loaded. Check your internet connection and try again.',next:'Next chapter',pp:'Previous page',np:'Next page',close:'Close book',sham:'Shamela',all4:'The Hanafi ruling',inbook:'Search these chapters in Arabic',go:'Search',jump:'Go',found:'Pages found',busy:'Reading the book…',nof:'Nothing found in the book.',more:'Showing the first 80 pages.',big:'Larger text',small:'Smaller text',nosay:'No separate view is noted here for',key:'Bold green is the matn, the rest is commentary. Tap a word for its meaning.',edition:'Bushra'},
 ar:{search:'ابْحَثْ فِي الْمَسَائِلِ',langs:['English','الْعَرَبِيَّةُ','مَعًا'],menu:'الْكُتُبُ',book:'قِرَاءَةُ الْهِدَايَةِ',about:'عَنِ الْمَوْسُوعَةِ',all:'جَمِيعُ مَسَائِلِ الْمَتْنِ',dl:'الدَّلِيلُ',note:'تَنْبِيهُ الْمُصَنِّفِ',oth:'الْمَذَاهِبُ الْأُخْرَى كَمَا نَقَلَهَا صَاحِبُ الْهِدَايَةِ',vol:'الْجُزْءُ',page:'الصَّفْحَةُ',pick:'اختر إمامًا واحدًا على الأقل من الأعلى.',fail:'تَعَذَّرَ التَّحْمِيلُ. تَحَقَّقْ مِنَ الِاتِّصَالِ ثُمَّ حَاوِلْ مَرَّةً أُخْرَى.',next:'الْكِتَابُ التَّالِي',pp:'الصَّفْحَةُ السَّابِقَةُ',np:'الصَّفْحَةُ التَّالِيَةُ',close:'إِغْلَاقُ الْكِتَابِ',sham:'الشَّامِلَةُ',all4:'مَذْهَبُ الْحَنَفِيَّةِ',inbook:'ابْحَثْ فِي نَصِّ هَذِهِ الْكُتُبِ',go:'بَحْثٌ',jump:'انْتِقَالٌ',found:'عَدَدُ الصَّفَحَاتِ',busy:'جَارٍ الْبَحْثُ فِي الْكِتَابِ…',nof:'لَا تُوجَدُ نَتَائِجُ فِي الْكِتَابِ.',more:'تَظْهَرُ أَوَّلُ 80 صَفْحَةً.',big:'تَكْبِيرُ الْخَطِّ',small:'تَصْغِيرُ الْخَطِّ',nosay:'لَمْ يُذْكَرْ هُنَا قَوْلٌ مُسْتَقِلٌّ لِـ',key:'الْمَتْنُ بِالْأَخْضَرِ الْغَلِيظِ وَمَا سِوَاهُ شَرْحٌ. اضْغَطْ مُطَوَّلًا عَلَى الْكَلِمَةِ لِمَعْنَاهَا.',edition:'الْبُشْرَى'}};
const IC={tah:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3',sal:'M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7',zak:'M4 8c0-4 11-4 11 0s-11 4-11 0zM4 8v5c0 4 11 4 11 0V8M9 16v2c0 4 11 4 11 0v-5c0-2-2-3-5-3',saw:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z',haj:'M4 7l8-4 8 4v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3',udh:'M7 9a3 3 0 0 1 5-2 3 3 0 0 1 5 2 3 3 0 0 1 0 6H8a3 3 0 0 1-1-6zM9 15v5M16 15v5M17 10l4-1-1 4-2 1',dhb:'M4 20L20 4c0 7-4 11-9 11zM7 17l3 3',syd:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',aym:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z',buy:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0',srf:'M4 8h14l-3-3M20 16H6l3 3',rhn:'M8 11a4 4 0 1 1 0 .1zM15 12h7M19 12v4M22 12v3',shr:'M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6',ija:'M12 3a9 9 0 1 0 .1 0zM12 7v5l4 2',gha:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',waq:'M12 21c0-5 0-8-1-11M11 10C8 6 5 6 3 8c3-1 5 0 8 2M11 10C9 5 11 3 14 3c-2 2-3 4-3 7M11 10c4-3 8-2 9 1-3-2-6-2-9-1M6 21h12',was:'M12 3v6M5 15v-3h14v3M12 9v6M9 3h6M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z',nik:'M9 9a6 6 0 1 0 .1 0zM15 9a6 6 0 1 1-1 11M12 4l3-2 3 2-3 4z',tal:'M12 21v-7M12 14C12 9 6 10 5 4M12 14c0-5 6-4 7-10M3 6l2-3 3 2M16 5l3-2 2 3',rad:'M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z',jin:'M8 20L4 16a3 3 0 0 1 0-4l8-8a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-8 8a3 3 0 0 1-4 0zM9 12h.01M12 9h.01M12 15h.01M15 12h.01M12 12h.01',hud:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12h6',siy:'M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1',qad:'M13 4l6 6M10 7l6 6M11 6l6 6M13 10L4 19M12 21h9',itq:'M9 12a4 4 0 0 1-4 4 4 4 0 0 1 0-8M15 12a4 4 0 0 0 4 4 4 4 0 0 0 0-8M12 4V2M8 5L7 3M16 5l1-2',sar:'M6 11V8a6 6 0 0 1 12 0v3M4 11h16v10H4zM12 15v3',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',hib:'M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6C8 6 7 2 9 2s3 2 3 4c0-2 1-4 3-4s1 4-3 4',muz:'M12 21V9M12 13C8 13 6 10 6 7c4 0 6 2 6 6M12 11c0-4 2-6 6-6 0 4-2 6-6 6M5 21h14',ash:'M7 3h10l-1 9a4 4 0 0 1-8 0zM12 16v5M8 21h8',krh:'M12 3a9 9 0 1 0 .1 0zM5.6 5.6l12.8 12.8',mwt:'M3 20h18M5 20l5-9 4 5 2-3 4 7M17 7h.01M17 4a3 3 0 1 0 .1 0',khu:'M12 3a5 5 0 1 0 .1 0zM12 13v8M9 18h6',laq:'M10 4a6 6 0 1 0 .1 0zM15 15l6 6',hjr:'M12 3a9 9 0 1 0 .1 0zM7 12h10'};
const AL={muk:'itq',wal:'shr',mzn:'buy',kaf:'doc',wak:'shr',slh:'doc',iqr:'doc',mdr:'srf',wad:'sar',shf:'gha',qis:'was',ikr:'hjr',shd:'aym',daw:'qad',diy:'buy'};
// the chapters on this site, in the order of the book
const PART=[['Chapters','الْكُتُبُ','sal zak saw haj buy']];
const svg=(d,k='ic')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,icon=i=>svg(IC[AL[i]||i]||IC.doc);
const BK='M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',OUT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',INF='M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01';
let D,X={},CH=[],M={},st={lang:'both',on:'AYMZ',o:true,d:false,q:false,fs:0};
try{Object.assign(st,JSON.parse(localStorage.getItem('hfiqh')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hfiqh',JSON.stringify(st))}catch(e){}};
const ar=()=>st.lang==='ar',t=k=>T[ar()?'ar':'en'][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tw=(en,a)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(a)}</span>`:'');
const one=(en,a)=>ar()?`<span lang="ar">${esc(a)}</span>`:`<span>${esc(en)}</span>`;
const both=k=>tw(T.en[k],T.ar[k]),lab=k=>one(T.en[k],T.ar[k]);
const base=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const norm=s=>base(s.toLowerCase()).replace(/['’‘`-]/g,'');
const cache={},get=u=>cache[u]||(cache[u]=fetch(u+'?v='+VER).then(r=>r.ok?r:fetch(u),()=>fetch(u)).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete cache[u];throw e}));
const count=c=>c.babs.reduce((a,b)=>a+b.m.length,0);
// what has been read, and where the reader stopped. Kept in this browser only
let RD={r:{},at:''};try{const x=JSON.parse(localStorage.getItem('hfiqh-read'));if(x&&x.r)RD=x}catch(e){}
const keepRead=()=>{try{localStorage.setItem('hfiqh-read',JSON.stringify(RD))}catch(e){}};
window.clearRead=()=>{RD={r:{},at:''};keepRead()};window.anyRead=()=>Object.keys(RD.r).length>0;
// only these chapters' pages of the book are kept here
const IN=k=>CH.some(c=>k>=c.rg[0]&&k<c.rg[1]);
const chOf=i=>CH.find(c=>c.id===i);
const mains=c=>c.babs.flatMap(b=>b.m),done=L=>L.filter(i=>RD.r[i]).length;
const bar=L=>{const n=done(L);return `<span class="pg"><span class="strip" aria-hidden="true"><i class="g" style="width:${n/L.length*100}%"></i></span><small${ar()?' lang="ar"':''}>${ar()?`قُرِئَ ${n} من ${L.length}`:`${n} of ${L.length} read`}</small></span>`};
const CHV='M9 5l7 7-7 7',HM='M3 11l9-8 9 8M6 9v11h12V9';
const on=()=>Object.keys(IM).filter(s=>st.on.includes(s));
// references: the page in this site's text, and the scanned page of the Bushra edition
const refs=(k,s,e,b)=>{const [v,p]=D.pg[k],L=ar()?' lang="ar"':'';return `<div class="refs"><a class="ref"${L} href="#p-${k}-${s}-${e}">${svg(BK,'bk')}${ar()?'الْهِدَايَةُ':'Al-Hidayah'} <bdi>${v}/${p}</bdi></a>${b?`<a class="ref"${L} target="_blank" rel="noopener" href="${scan(b)}">${svg(OUT,'bk')}${t('edition')} <bdi>${b[0]}/${b[2]}</bdi></a>`:''}</div>`};
const scan=b=>`${SCAN}${b[0]}/page/n${b[1]-1}/mode/1up`;

function chrome(){
 const h=document.documentElement;h.lang=ar()?'ar':'en';h.dir=ar()?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand').innerHTML=ar()?'<span lang="ar">مَوْسُوعَةُ الْفِقْهِ الْحَنَفِيِّ</span><small lang="ar">مِنْ كِتَابِ الْهِدَايَةِ</small>':'<span>Hanafi Fiqh Compendium</span><small>from al-Hidayah</small>';
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(IM).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar()?v[1]:v[0]}</button>`).join('');
}
const TABS=[['home','#home',HM,'Home','الرَّئِيسِيَّةُ'],['text','#text','M5 4h14v16H5zM9 9h6M9 13h6','Text','النَّصُّ'],['marks','#marks','M7 4h10v16l-5-4-5 4z','Bookmarks','الْمَحْفُوظَاتُ'],['test','#revise','M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10','Test','الِاخْتِبَارُ']];
function drawNav(cur){
 const h=location.hash.slice(1),in_=(h.match(/^(?:text|x|e)-([a-z]+)/)||[])[1],w=in_||cur==='text'||cur==='book'?'text':cur==='revise'||h.startsWith('t-')?'test':cur==='marks'?'marks':cur===''&&!h.startsWith('s-')?'home':'',at=x=>x===cur?' aria-current="page"':'';
 document.body.dataset.page=cur||'home';document.body.dataset.view=h[1]==='-'?h[0]:'';
 const tabs=TABS.map(x=>`<a class="ct" href="${x[1]}"${x[0]===w?' aria-current="page"':''}>${svg(x[2])}${one(x[3],x[4])}${x[0]==='marks'?`<small class="mkn">${marksN()||''}</small>`:''}</a>`).join('');$('#tabs').innerHTML=tabs;
 nav.innerHTML=`<div class="nh"><b>${ar()?'الْقَائِمَةُ':'Menu'}</b><button data-shut aria-label="${ar()?'إِغْلَاقُ الْقَائِمَةِ':'Close the menu'}">${svg('M6 6l12 12M18 6L6 18')}</button></div><div class="main4">${tabs}</div><h2>${one('Chapters','الْكُتُبُ')}</h2>`+PART[0][2].split(' ').map(chOf).map(c=>{const [k,n]=linesKnown(c);return `<a href="#text-${c.id}"${in_===c.id?' aria-current="page"':''}>${icon(c.id)}${one(c.en,c.ar)}<small>${k===n?'✓':k?`${k}/${n}`:''}</small></a>`}).join('')+
 `<a class="ab" href="#book"${at('book')}>${svg(BK)}${one('Read page by page','صَفَحَاتُ الْكِتَابِ')}</a><a href="#about"${at('about')}>${svg(INF)}${lab('about')}</a>`;
 const o=$('a:not(.ct)[aria-current]',nav);if(o&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,o.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,a,sub)=>`<div class="ban"><span class="med">${i}</span><div><h1>${tw(en,a)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const duo=(en,a)=>st.lang==='both'?`<div class="duo"><p>${esc(en)}</p><p lang="ar">${esc(a)}</p></div>`:ar()?`<p lang="ar">${esc(a)}</p>`:`<p>${esc(en)}</p>`;
const KIND={H:['Hadith','حَدِيثٌ'],A:['The Companions and early Muslims','أَثَرٌ'],R:['Reasoning','تَعْلِيلٌ'],I:['Consensus','إِجْمَاعٌ']};
function kind(k){if(k[0]!=='Q')return `<span class="kd">${one(...KIND[k])}</span>`;const [a,b]=k.slice(1).split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${+a}/${+b}">${one("Qur'an",'الْقُرْآنُ')} <bdi>${+a}:${+b}</bdi></a>`}
const evs=(m,w)=>m.ev.filter(e=>w==='*'?e[0]==='*':e[0]!=='*'&&[...e[0]].some(x=>w.includes(x)));
const daleel=L=>L.map(e=>`<div class="ev">${kind(e[1])}${ar()?'':`<p>${esc(e[2])}</p>`}${st.lang==='en'?'':`<blockquote lang="ar">${esc(e[6])}</blockquote>`}<div class="src"><a class="ref"${ar()?' lang="ar"':''} href="#p-${e[3]}-${e[4]}-${e[5]}">${svg(BK,'bk')}${ar()?'الْهِدَايَةُ':'Al-Hidayah'} <bdi>${D.pg[e[3]].join('/')}</bdi></a></div></div>`).join('');
const opened=new Set();
const names=(w,i)=>[...w].map(x=>IM[x][i]);
const join=(w,l)=>{const n=names(w,l?1:0);return l?n.join(' و'):n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n.at(-1)};
function cells(m){
 const O=m.ops.filter(o=>o[0]==='*'||[...o[0]].some(x=>st.on.includes(x))),n=O.length;
 let h=n?`<div class="cells" style="--n:${n};--n2:${Math.min(2,n)}">`+O.map(o=>{const w=o[0],k=m.id+'-'+w,L=evs(m,w),all=w==='*',mx=!all&&w.length>1;
  return `<section class="cell ${all?'X':w[0]}${mx?' m2':''}"${mx?` style="--g:${[...w].filter(x=>x!=='Z'||w.length<2).map(x=>FILL[x]).join(',')+(w.replace('Z','').length<2?','+FILL[w.replace('Z','')]:'')}"`:''}><h4>${all?both('all4'):tw(join(w,0),join(w,1))}</h4>${duo(o[1],o[2])}${L.length?`<details class="dl" data-k="${k}"${st.d||opened.has(k)?' open':''}><summary>${lab('dl')}</summary><div>${daleel(L)}</div></details>`:''}</section>`}).join('')+`</div>`:`<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 const said=m.ops.map(o=>o[0]).join(''),miss=said==='*'?[]:['A','Y','M'].filter(x=>!said.includes(x)&&st.on.includes(x));
 if(miss.length)h+=`<p class="nosay"${ar()?' lang="ar"':''}>${ar()?t('nosay')+join(miss.join(''),1):t('nosay')+' '+join(miss.join(''),0)}.</p>`;
 if(st.o&&m.oth)h+=`<div class="oth"><h4>${lab('oth')}</h4>${m.oth.map(o=>`<div><b>${one(...OT[o[0]])}</b><div class="two">${ar()?'':`<p>${esc(o[1])}</p>`}${st.lang==='en'?'':`<p lang="ar">${esc(o[2])}</p>`}</div></div>`).join('')}</div>`;
 if(m.note)h+=`<div class="pref"><h4>${both('note')}</h4>${ar()?'':`<p>${esc(m.note[0])}</p>`}${st.lang==='en'?'':`<p lang="ar">${esc(m.note[1])}</p>`}</div>`;
 if(window.whyDet)h+=whyDet(m);
 return h+`<div class="iss">${st.q?`<blockquote lang="ar">${esc(m.q)}</blockquote>`:''}${refs(m.k,m.a,m.z,m.b)}</div>`;
}
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&!(st.d&&e.target.classList.contains('dl')))e.target.open?opened.add(k):opened.delete(k)},true);
const home=()=>homePage();
function book(){
 drawNav('book');
 main.innerHTML=banner(svg(BK),'Al-Hidayah','الْهِدَايَةُ شَرْحُ بِدَايَةِ الْمُبْتَدِي')+`<div class="note" style="margin-top:18px">${ar()?'':"<p>By Burhan al-Din al-Marghinani (d. 593 AH), his commentary on his own matn, Bidayat al-Mubtadi. The full Arabic text of these chapters is here: "+chNames()+".</p>"}${st.lang==='en'?'':'<p lang="ar">تَأْلِيفُ بُرْهَانِ الدِّينِ عَلِيِّ بْنِ أَبِي بَكْرٍ الْمَرْغِينَانِيِّ (ت 593هـ)، شَرَحَ فِيهِ مَتْنَهُ «بِدَايَةُ الْمُبْتَدِي». وَهُنَا النَّصُّ الْكَامِلُ لِهَذِهِ الْكُتُبِ: '+CH.map(c=>c.ar).join('، ')+'.</p>'}</div>
 ${RD.bp!==undefined&&IN(RD.bp)?`<div class="cons" style="margin-top:14px"><a class="con cgo" href="#p-${RD.bp}"><small>${one('Carry on reading where you left off','تَابِعْ مِنْ حَيْثُ تَوَقَّفْتَ')}</small><b>${ar()?'الْهِدَايَةُ':'Al-Hidayah'} <bdi>${D.pg[RD.bp].join('/')}</bdi></b><span class="cta">${one('Carry on','مُتَابَعَةٌ')}${svg(CHV,'ic fl')}</span></a></div>`:''}
 <form class="bar" id="bs"><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" aria-label="${t('inbook')}" placeholder="${t('inbook')}"><button class="btn">${t('go')}</button></form><div id="res"></div>
 <div class="toc X">${PART.map(p=>`<section><h3>${tw(p[0],p[1])}</h3><ol style="max-height:none">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<li><a href="#p-${c.rg[0]}">${tw(c.en,c.ar)}<small>${D.pg[c.rg[0]].join('/')}</small></a></li>`).join('')}</ol></section>`).join('')}</div>`;
 $('#bs').onsubmit=e=>{e.preventDefault();inside(new FormData(e.target).get('w'),$('#res'))};
}
const flat=p=>p[2].map(x=>x[0]==='\u0001'?x.slice(1):x).join('\n');
// the harakaat of a page: bookv/ holds the words of each page in order
const vgs=async k=>{try{return ((await get(`bookv/${Math.floor(k/D.chunk)}.json`))[k%D.chunk]||'').split(' ')}catch(e){return []}};
const bl=w=>w.replace(/[\u064b-\u0652\u0670]/g,'').length;
const vput=(s,V,p)=>s.replace(/<[^>]*>|&[#\w]+;|[\u0621-\u0655\u0670\u0671]+/g,m=>{if(m[0]==='<'||m[0]==='&')return m;const e=V[p.i];if(!e)return m;p.n=(p.n||0)+bl(m);const full=p.n===bl(m);if(p.n>=bl(e)){p.i++;p.n=0;return full?e:m}return m});
let run=0;
const CK=()=>[...new Set(D.pg.map((x,k)=>k).filter(IN).map(k=>Math.floor(k/D.chunk)))];
async function inside(w,box){
 w=base(w.trim()).replace(/\s+/g,' ');if(w.length<2)return;const me=++run;box.innerHTML=`<p class="note" role="status">${t('busy')}</p>`;
 try{const h=[];let n=0;const Q=CK(),N=Q.length;
  for(let i=0;i<N;i+=8){const pk=await Promise.all([...Array(Math.min(8,N-i)).keys()].map(x=>get(`book/${Q[i+x]}.json`)));if(me!==run)return;
   pk.forEach((ps,j)=>ps.forEach((p,y)=>{if(!IN(Q[i+j]*D.chunk+y))return;const f=flat(p),m=[];if(!base(f).includes(w))return;let b='';for(let q=0;q<f.length;q++){const c=base(f[q]);if(c){b+=c;m.push(q)}}const at=b.indexOf(w);if(at>=0){n++;if(h.length<80)h.push([Q[i+j]*D.chunk+y,f,m[at],m[at+w.length-1]+1,at])}}))}
  for(const x of h){const g=vput(x[1],await vgs(x[0]),{i:0}),m=[];for(let q=0;q<g.length;q++){if(base(g[q]))m.push(q)}x.v=[g,m[x[4]],(m[x[4]+w.length]??g.length)];while(x.v[2]>x.v[1]&&/\s/.test(g[x.v[2]-1]))x.v[2]--}
  if(me!==run)return;
  box.innerHTML=n?`<div class="toc X" style="margin-bottom:26px;grid-template-columns:1fr"><section><h3>${t('found')}: ${n}</h3>${n>80?`<p class="note" style="padding:0 14px">${t('more')}</p>`:''}<ol>${h.map(H=>{const [k,,a0,z0]=H,[f,a,z]=H.v,s=Math.max(0,f.lastIndexOf(' ',Math.max(0,a-80)));return `<li><a lang="ar" href="#p-${k}-${a0}-${z0}"><span>${esc(f.slice(s,a))}<mark>${esc(f.slice(a,z))}</mark>${esc(f.slice(z,z+130))}</span><small>${D.pg[k].join('/')}</small></a></li>`}).join('')}</ol></section></div>`:`<p class="note" role="status">${t('nof')}</p>`;
 }catch(e){box.innerHTML=`<p class="note" role="status">${t('fail')}</p>`}
}
function about(){
 drawNav('about');const V=Object.values(M),n=V.length,e=V.reduce((a,m)=>a+m.ev.length,0);
 main.innerHTML=banner(svg(INF),'About this compendium','عَنْ هَذِهِ الْمَوْسُوعَةِ')+(ar()?'':`<div class="note"><p>It explains ${n} issues and sub-issues of Hanafi law in ${CH.length} chapters (${chNames()}), all from one book: al-Hidayah by Burhan al-Din al-Marghinani (d. 593 AH). It sets the views of Abu Hanifah, Abu Yusuf, Muhammad al-Shaybani and Zufar side by side, with ${e} pieces of daleel. Where the book gives one ruling without a dispute among them, it is shown once as the Hanafi ruling. The matn was split into lines by a program, so a few lines may start or end in the middle of a sentence.</p><p>The short summaries in Arabic and English, the translations, the explanations and the examples are not al-Marghinani's words. They were written by an AI, Claude, from the linked passages, and no scholar has checked them. They are study notes, not fatwas. Some cases in the examples are not in al-Hidayah itself. The AI added them to make a line clearer, and where it says "later books" it did not check them against a book. The harakaat were not in the source text. They were added by a program and the AI, partly from printed texts that have them, so a few may be wrong. Clear misprints in the Arabic were put right. The view later Hanafis rely on for fatwa may differ from what is shown first: al-Marghinani's own notes on this appear where they were found in the passage, and later books such as Radd al-Muhtar should be checked. Ask a qualified scholar before acting on a ruling or teaching it.</p><p>The daleel is what al-Marghinani quotes for each side. He often quotes hadith by meaning, and being quoted there does not make a hadith sound: al-Zayla'i's Nasb al-Rayah examines them. The views of al-Shafi'i and Malik are as he reports them, and their own books may say otherwise.</p><p>Each chapter has a test. Where the imams differ, the student matches each imam to his view as al-Hidayah gives it. For the other issues he picks the ruling, and the wrong choices there were written by Claude, not taken from the book. The record of what you have read and what to revise stays in the browser on that device.</p><p>Tap any word of the matn, or press and hold any other Arabic word, to read it in Edward Lane's Arabic–English Lexicon (1863–93). The root of each word was worked out by a program, without looking at the sentence, so it is sometimes wrong: when another root is possible it is offered beside the first. Lane finished his work as far as the letter qaf, so entries for the later letters are much shorter. He records classical usage, and a word's meaning in fiqh may be narrower. For common words a short meaning written by Claude for this book is shown first. Names and small grammar words have a short note, also written by Claude, in place of an entry.</p><p>The Arabic text is the al-Maktabah al-Shamilah edition (ed. Talal Yusuf, Dar Ihya' al-Turath al-'Arabi), taken through the <a href="https://github.com/OpenITI">OpenITI corpus</a>, CC BY-NC-SA 4.0, for non-commercial use. “Al-Hidayah 1/21” gives its volume and page. “Bushra 1/60” gives the volume and page of the eight-volume Maktabat al-Bushra edition and opens the scanned page on the Internet Archive. Those page numbers were matched by a program and may be a page out.</p></div>`)+
 (st.lang==='en'?'':`<div class="note" lang="ar"><p>تَشْرَحُ هَذِهِ الْمَوْسُوعَةُ ${n} مَسْأَلَةً أَصْلِيَّةً وَفَرْعِيَّةً مِنَ الْفِقْهِ الْحَنَفِيِّ فِي ${CH.map(c=>c.ar).join(' و')}، كُلُّهَا مِنْ كِتَابِ الْهِدَايَةِ لِبُرْهَانِ الدِّينِ الْمَرْغِينَانِيِّ (ت 593هـ)، وَتَعْرِضُ أَقْوَالَ أَبِي حَنِيفَةَ وَأَبِي يُوسُفَ وَمُحَمَّدٍ وَزُفَرَ مُتَجَاوِرَةً، مَعَ ${e} دَلِيلًا. وَمَا ذَكَرَهُ الْكِتَابُ دُونَ خِلَافٍ بَيْنَهُمْ عُرِضَ مَرَّةً وَاحِدَةً عَلَى أَنَّهُ مَذْهَبُ الْحَنَفِيَّةِ. وَقَدْ قُسِّمَ الْمَتْنُ إِلَى أَسْطُرٍ آلِيًّا، فَقَدْ يَبْدَأُ بَعْضُهَا أَوْ يَنْتَهِي فِي وَسَطِ الْجُمْلَةِ.</p><p>الْخُلَاصَاتُ لَيْسَتْ مِنْ كَلَامِ الْمَرْغِينَانِيِّ، بَلْ كَتَبَهَا الذَّكَاءُ الِاصْطِنَاعِيُّ (Claude) مِنَ الْمَوَاضِعِ الْمُحَالِ إِلَيْهَا، وَلَمْ يُرَاجِعْهَا أَحَدٌ مِنْ أَهْلِ الْعِلْمِ. وَبَعْضُ الصُّوَرِ فِي الْأَمْثِلَةِ لَيْسَتْ فِي الْهِدَايَةِ نَفْسِهَا. وَأُضِيفَ التَّشْكِيلُ آلِيًّا، فَقَدْ يَقَعُ فِيهِ خَطَأٌ، وَصُحِّحَتْ أَخْطَاءٌ مَطْبَعِيَّةٌ ظَاهِرَةٌ فِي النَّصِّ. وَهِيَ لِلدِّرَاسَةِ لَا لِلْفَتْوَى، وَقَدْ يَكُونُ الْمُفْتَى بِهِ عِنْدَ الْمُتَأَخِّرِينَ غَيْرَ الْمَذْكُورِ أَوَّلًا، فَلْيُرَاجَعْ رَدُّ الْمُحْتَارِ وَنَحْوُهُ، وَلْيُسْأَلْ أَهْلُ الْعِلْمِ قَبْلَ الْعَمَلِ أَوِ التَّدْرِيسِ.</p><p>وَالدَّلِيلُ هُوَ مَا اسْتَدَلَّ بِهِ الْمُصَنِّفُ لِكُلِّ قَوْلٍ، وَكَثِيرًا مَا يَرْوِي الْحَدِيثَ بِالْمَعْنَى، وَذِكْرُهُ لَا يَعْنِي صِحَّتَهُ، وَقَدْ خَرَّجَ الزَّيْلَعِيُّ أَحَادِيثَهُ فِي «نَصْبِ الرَّايَةِ». وَأَقْوَالُ الشَّافِعِيِّ وَمَالِكٍ مَنْقُولَةٌ كَمَا ذَكَرَهَا الْمُصَنِّفُ، وَقَدْ يَكُونُ الْمُعْتَمَدُ فِي كُتُبِهِمْ خِلَافَهَا.</p><p>لِكُلِّ كِتَابٍ اخْتِبَارٌ. فَإِذَا اخْتَلَفَ الْأَئِمَّةُ طَابَقَ الطَّالِبُ بَيْنَ كُلِّ إِمَامٍ وَقَوْلِهِ كَمَا فِي الْهِدَايَةِ، وَإِلَّا اخْتَارَ الْحُكْمَ، وَالْخِيَارَاتُ الْخَاطِئَةُ كَتَبَهَا الذَّكَاءُ الِاصْطِنَاعِيُّ وَلَيْسَتْ مِنَ الْكِتَابِ. وَسِجِلُّ الْمُرَاجَعَةِ مَحْفُوظٌ فِي الْمُتَصَفِّحِ عَلَى الْجِهَازِ نَفْسِهِ.</p><p>اضْغَطْ مُطَوَّلًا عَلَى أَيِّ كَلِمَةٍ عَرَبِيَّةٍ لِتَقْرَأَ مَعْنَاهَا بِالْإِنْجْلِيزِيَّةِ فِي مُعْجَمِ إِدْوَارْد لِين. وَقَدِ اسْتُخْرِجَ جَذْرُ كُلِّ كَلِمَةٍ آلِيًّا دُونَ نَظَرٍ فِي السِّيَاقِ، فَقَدْ يُخْطِئُ أَحْيَانًا، وَإِذَا احْتَمَلَتِ الْكَلِمَةُ جَذْرًا آخَرَ عُرِضَ بِجَانِبِهِ. وَمَوَادُّ الْحُرُوفِ بَعْدَ الْقَافِ فِي الْمُعْجَمِ مُخْتَصَرَةٌ. وَلِلْأَعْلَامِ وَالْحُرُوفِ تَنْبِيهٌ قَصِيرٌ كَتَبَهُ الذَّكَاءُ الِاصْطِنَاعِيُّ بَدَلَ الْمَادَّةِ.</p><p>النَّصُّ الْعَرَبِيُّ مِنَ الْمَكْتَبَةِ الشَّامِلَةِ (تَحْقِيقُ طَلَال يُوسُف، دَارُ إِحْيَاءِ التُّرَاثِ الْعَرَبِيِّ) عَنْ طَرِيقِ مَشْرُوعِ OpenITI بِرُخْصَةِ CC BY-NC-SA 4.0 لِلِاسْتِعْمَالِ غَيْرِ التِّجَارِيِّ. وَرَقْمُ «الْهِدَايَةِ» لِجُزْءِ هَذِهِ الطَّبْعَةِ وَصَفْحَتِهَا، وَرَقْمُ «الْبُشْرَى» لِطَبْعَةِ مَكْتَبَةِ الْبُشْرَى فِي ثَمَانِيَةِ أَجْزَاءٍ وَيَفْتَحُ الصَّفْحَةَ الْمُصَوَّرَةَ فِي أَرْشِيفِ الْإِنْتَرْنِتْ، وَقَدْ طُوبِقَتِ الْأَرْقَامُ آلِيًّا فَقَدْ تَخْتَلِفُ بِصَفْحَةٍ.</p></div>`);
}
// the book, page by page
let back='#home',lastFocus;
async function openPage(k,s,e){
 const near=(k,d)=>{const L=D.pg.map((x,i)=>i).filter(i=>IN(i)&&(d>0?i>k:i<k));return d>0?L[0]:L.at(-1)},pk=near(k,-1),nk=near(k,1);if(!IN(k))return location.replace('#book');
 if(reader.hidden)lastFocus=document.activeElement;const want=location.hash;let pg,V=[];
 try{pg=(await get(`book/${Math.floor(k/D.chunk)}.json`))[k%D.chunk];V=await vgs(k)}catch(x){pg=null}
 if(location.hash!==want)return;
 RD.bp=k;keepRead();reader.hidden=false;reader.style.setProperty('--fs',st.fs||0);document.body.style.overflow='hidden';
 const [v,p]=D.pg[k],b=D.bu[k];let body='',o=0;
 if(pg)body=pg[2].map((x,j)=>{const hd=x[0]==='\u0001',y=hd?x.slice(1):x,a=o;o+=y.length+1;
   const cut=new Set([0,y.length]),R=pg[3].filter(r=>r[0]===j),q=[Math.max(0,s-a),Math.min(y.length,e-a)],hl=s>=0&&q[1]>q[0]&&s<a+y.length;
   R.forEach(r=>{cut.add(r[1]);cut.add(r[2])});if(hl)q.forEach(z=>cut.add(z));
   const C=[...cut].sort((x,y)=>x-y);let h='';for(let i=0;i<C.length-1;i++){let z=esc(y.slice(C[i],C[i+1]));if(R.some(r=>C[i]>=r[1]&&C[i]<r[2]))z=`<b>${z}</b>`;if(hl&&C[i]>=q[0]&&C[i]<q[1])z=`<mark>${z}</mark>`;h+=z}
   return hd?`<h3>${h}</h3>`:`<p>${h}</p>`}).join('');if(pg&&V.length)body=vput(body,V,{i:0});
 else body=`<p>${t('fail')}</p>`;
 const vs=[...new Set(D.pg.filter((x,i)=>IN(i)).map(x=>x[0]))];
 reader.setAttribute('aria-label',ar()?'الْهِدَايَةُ':'Al-Hidayah');
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one('Al-Hidayah','الْهِدَايَةُ')}<small>${t('vol')} ${v}, ${t('page')} ${p}</small></div><div class="seg"><button data-fs="-1" aria-label="${t('small')}">A−</button><button data-fs="1" aria-label="${t('big')}">A+</button></div>${b?`<a class="btn" target="_blank" rel="noopener" href="${scan(b)}">${t('edition')} ${b[0]}/${b[2]}</a>`:''}<a class="btn" target="_blank" rel="noopener" href="${SH}${k+D.sh}">${t('sham')}</a></header>
 <div class="leaf" tabindex="0"><article lang="ar"><p class="key"${ar()?' lang="ar"':''}>${t('key')}</p>${body}<div class="fol">${v}/${p}</div></article></div>
 <footer><button class="btn" data-go="${pk}" ${pk>=0?'':'disabled'}>${t('pp')}</button><form class="bar" style="margin:0"><label>${t('vol')} <select name="v">${vs.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('')}</select></label><label>${t('page')} <input name="p" inputmode="numeric" value="${p}"></label><button class="btn">${t('jump')}</button></form><button class="btn" data-go="${nk}" ${nk>=0?'':'disabled'}>${t('np')}</button></footer>`;
 const leaf=$('.leaf',reader),mk=$('mark',reader);leaf.focus({preventScroll:true});if(mk)leaf.scrollTop=mk.getBoundingClientRect().top-leaf.getBoundingClientRect().top-90;
 reader.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.replace('#p-'+b.dataset.go));
 const goto=(v,p)=>{let z=D.pg.findIndex((x,i)=>x[0]===v&&IN(i));D.pg.forEach((x,i)=>{if(IN(i)&&x[0]===v&&x[1]<=p&&D.pg[z][1]!==x[1])z=i});location.replace('#p-'+z)};
 $('form',reader).onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);goto(+f.get('v'),parseInt(f.get('p').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||0)};
 $('select',reader).onchange=e=>goto(+e.target.value,0);
}
let shown=null;
function route(keep){
 const h=location.hash.slice(1),y=scrollY;nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false');
 if(h.startsWith('p-')&&!keep){if(shown===null){shown=back='#book';book()}const a=h.split('-').slice(1).map(Number);return openPage(a[0],a.length>2?a[1]:-1,a[2]||0)}
 const was=!reader.hidden;reader.hidden=true;reader.innerHTML='';document.body.style.overflow='';
 if(was&&!keep&&location.hash===shown){lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});return}
 if(!keep){shown=back=location.hash||'#home'}
 if(h.startsWith('m-')&&M[h.slice(2)])return location.replace('#e-'+X[h.slice(2)].at);
 if(h==='learn'||h==='contents')return location.replace('#text');
 if(/^c-/.test(h))return location.replace('#text-'+h.slice(2));
 if(h==='text'||h.startsWith('text-'))textPage(h.slice(5));
 else if(h.startsWith('x-')){const a=h.split('-');sectionPage(a[1],+a[2],a[3]===undefined?-1:+a[3],keep)}
 else if(h.startsWith('e-')){const a=h.split('-');linePage(a[1],+a[2],+a[3])}
 else if(h.startsWith('s-'))searchPage(decodeURIComponent(h.slice(2)));
 else if(h.startsWith('t-'))testPage(h.slice(2),keep);
 else if(h==='revise')revisePage();
 else if(h==='marks')marksPage();
 else ({book,about}[h]||home)();
 scrollTo(0,keep?y:0);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){st.lang=d.l;save();chrome();route(true)}
 else if(d.s){st.on=Object.keys(IM).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');save();chrome();route(true)}
 else if(d.a==='close')location.hash=back;
 else if(d.a){st[d.a]=!st[d.a];if(d.a==='d'&&!st.d)for(const k of [...opened])if(k.includes('-'))opened.delete(k);save();route(true)}
 else if(d.fs){st.fs=Math.max(-2,Math.min(5,(st.fs||0)+ +d.fs));save();reader.style.setProperty('--fs',st.fs)}
 else if('shut' in d){shut();$('#menu').focus()}
 else if(b.id==='menu'){const o=nav.classList.toggle('open');$('#shade').hidden=!o;b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o){nav.scrollTop=0;$('.nh button').focus({preventScroll:true})}}
});
const shut=()=>{if(nav.classList.contains('open'))document.body.style.overflow='';nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false')};
$('#shade').onclick=shut;
document.addEventListener('keydown',e=>{
 if(/^[mx]$/.test(document.body.dataset.view)&&reader.hidden&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&/^Arrow(Left|Right)$/.test(e.key)&&!e.target.closest('input,select,textarea,#lex')&&!($('#lex')&&!$('#lex').hidden)){const f=$((e.key==='ArrowRight')!==ar()?'.foot .cta':'.foot .bk2');if(f)f.click()}
 if(e.key==='Escape'&&!e.defaultPrevented){if(!reader.hidden)location.hash=back;else shut()}
 if(!reader.hidden&&e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,select,[tabindex]')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
$('#q').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim().length>1){location.hash='#s-'+encodeURIComponent(e.target.value.trim());e.target.value='';e.target.blur()}};
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){$('#q').value='';if(a.getAttribute('href')===location.hash)route()}});
main.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.getAttribute('href').startsWith('#p-'))$('#q').value=''});
// a newer copy of the site is loaded by itself the next time the reader opens another page, or at once with the button
let fresh=false;
const look=async()=>{if(fresh||document.hidden||!navigator.onLine||!VER)return;try{const r=await fetch('files.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.json()).ver;if(!v||v===VER)return;
 if(!(await (await fetch('./',{cache:'reload'})).text()).includes('?v='+v))return;fresh=true;const b=document.createElement('button');b.className='upd cta';b.innerHTML=one('A new version is ready. Load it now','نُسْخَةٌ جَدِيدَةٌ جَاهِزَةٌ. حَدِّثِ الْآنَ');b.onclick=()=>location.reload();document.body.append(b)}catch(e){}};
setInterval(look,45000);setTimeout(look,2500);document.addEventListener('visibilitychange',look);
addEventListener('hashchange',()=>fresh?location.reload():route());
chrome();
Promise.all([get('data.json'),get('explain.json')]).then(([d,x])=>{D=d;X=x;CH=d.chapters;M=Object.fromEntries(d.issues.map(x=>[x.id,x]));route()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});
