'use strict';
// The "Install to use offline" button: saves every file on the device and adds the app to the home screen
{
const C='hidaayah-offline',ROOT=new URL('./',location.href.split('#')[0]).href,LIST=ROOT+'__saved';
const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let can=false,ask=null,state='',pc=0,mb=0,help=false,busy=false,added=app;
const W={en:{go:'Install to use offline',save:'Save for offline use',on:'Saving on this device…',ok:'Saved on this device. It works without internet.',bad:'The download stopped. Check your internet connection, then tap the button to carry on.',full:'There is not enough free space on this device to save the book.',
  ios:'To add it to your home screen: tap the Share button in your browser, then “Add to Home Screen”. Open it from there once while you are online, so it can finish saving.',
  oth:'To add it as an app: open your browser menu and choose “Install app” or “Add to Home screen”. Without that, this page still works offline in this browser.'},
 ar:{go:'ثَبِّتِ التَّطْبِيقَ لِاسْتِعْمَالِهِ دُونَ إِنْتَرْنِتْ',save:'احْفَظْهُ لِاسْتِعْمَالِهِ دُونَ إِنْتَرْنِتْ',on:'جَارٍ الْحِفْظُ عَلَى الْجِهَازِ…',ok:'حُفِظَ عَلَى هَذَا الْجِهَازِ، وَيَعْمَلُ دُونَ إِنْتَرْنِتْ.',bad:'تَوَقَّفَ التَّنْزِيلُ. تَحَقَّقْ مِنَ اتِّصَالِكَ بِالْإِنْتَرْنِتْ ثُمَّ اضْغَطِ الزِّرَّ لِلْمُتَابَعَةِ.',full:'لَا تُوجَدُ مِسَاحَةٌ كَافِيَةٌ عَلَى هَذَا الْجِهَازِ لِحِفْظِ الْكِتَابِ.',
  ios:'لِإِضَافَتِهِ إِلَى الشَّاشَةِ الرَّئِيسِيَّةِ: اضْغَطْ زِرَّ الْمُشَارَكَةِ فِي الْمُتَصَفِّحِ ثُمَّ «إضافة إلى الشاشة الرئيسية». ثُمَّ افْتَحْهُ مِنْهَا مَرَّةً وَأَنْتَ مُتَّصِلٌ بِالْإِنْتَرْنِتْ لِيَكْتَمِلَ الْحِفْظُ.',
  oth:'لِإِضَافَتِهِ تَطْبِيقًا: افْتَحْ قَائِمَةَ الْمُتَصَفِّحِ وَاخْتَرْ «تثبيت التطبيق» أَوْ «إضافة إلى الشاشة الرئيسية». وَمِنْ دُونِ ذَلِكَ تَعْمَلُ هَذِهِ الصَّفْحَةُ دُونَ إِنْتَرْنِتْ فِي هَذَا الْمُتَصَفِّحِ.'}};
const draw=()=>{
 const el=document.getElementById('inst');if(!el)return;el.hidden=!can;if(!can)return;
 const a=ar(),w=W[a?'ar':'en'],l=a?' lang="ar"':'',done=state==='ok';
 const b=busy||(done&&added)?'':`<button class="cta" id="instb"${l}>${svg('M12 3v12M7 10l5 5 5-5M5 21h14')}<span>${app?w.save:w.go}</span></button>`;
 el.innerHTML=b+(busy?`<div class="ipb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><i style="width:${pc}%"></i></div>`:'')+
  `<p role="status"${l}>${busy?`${w.on} <bdi>${pc}%</bdi>`:w[state]||''}</p>`+(help&&!added?`<p${l}>${ios?w.ios:w.oth}</p>`:'');
 const x=document.getElementById('instb');if(x)x.onclick=click;
};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
const TYPE={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',webmanifest:'application/manifest+json',woff2:'font/woff2',png:'image/png'};
// save every file not saved yet; the new list is written last, so a half-finished download never replaces a good copy
async function pull(quiet){
 if(busy)return;busy=!quiet;pc=0;draw();
 try{
  const l=await (await fetch(ROOT+'files.json?t='+Date.now(),{cache:'no-store'})).json(),c=await caches.open(C);
  const have=new Set((await c.keys()).map(r=>r.url)),key=p=>ROOT+p+'?h='+l.files[p][0],all=Object.keys(l.files),left=all.filter(p=>!have.has(key(p)));
  const tot=all.reduce((s,p)=>s+l.files[p][1],0);let got=tot-left.reduce((s,p)=>s+l.files[p][1],0);
  const one=async()=>{for(let p;p=left.shift();){
   for(let n=0;;n++)try{
    const r=await fetch(key(p),{cache:'no-store'});if(!r.ok)throw Error(p);const b=await r.arrayBuffer();
    if(hex(await crypto.subtle.digest('SHA-256',b))!==l.files[p][0])throw Error('changed '+p);
    await c.put(key(p),new Response(b,{headers:{'content-type':TYPE[p.split('.').pop()]||'application/octet-stream'}}));break;
   }catch(e){if(n>1||e.name==='QuotaExceededError'){left.length=0;throw e}await new Promise(f=>setTimeout(f,800*(n+1)))}
   got+=l.files[p][1];const q=Math.floor(got/tot*100);if(q!==pc){pc=q;if(busy)draw()}}};
  await Promise.all([1,2,3,4,5].map(one));
  await c.put(LIST,new Response(JSON.stringify(l),{headers:{'content-type':'application/json'}}));
  const good=new Set(all.map(key));for(const r of await c.keys())if(r.url!==LIST&&!good.has(r.url))await c.delete(r);
  state='ok';
 }catch(e){if(!quiet)state=e&&e.name==='QuotaExceededError'?'full':'bad'}
 busy=false;draw();
}
async function click(){
 const p=ask;ask=null;help=!p;
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 if(state!=='ok')pull();else draw();
 if(p){try{p.prompt();const r=await p.userChoice;if(r.outcome==='accepted')added=true;else help=true}catch(e){help=true}draw()}
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;draw()});
addEventListener('appinstalled',()=>{added=true;help=false;draw()});
window.drawInst=draw;
(async()=>{
 try{if(!('serviceWorker' in navigator)||!window.caches||!window.isSecureContext)return;await navigator.serviceWorker.register('sw.js');can=true}catch(e){return}
 let s=null;try{const m=await caches.match(LIST);s=m&&await m.json()}catch(e){}
 if(s){state='ok';draw();
  // already saved: quietly fetch only what has changed since
  if(navigator.onLine)try{const l=await (await fetch(ROOT+'files.json?t='+Date.now(),{cache:'no-store'})).json();if(l.id!==s.id)pull(true)}catch(e){}
 }else{draw();if(app)pull()}
})();
}
