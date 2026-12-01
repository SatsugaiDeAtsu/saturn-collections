/* Saturn Collections: the site. Edit the files in src/ (one per section), then run: python3 tools/build.py */
(async function(){
"use strict";
let D,SET={};try{const j=u=>fetch(u,{cache:'no-cache'}).then(r=>r.json());const [a,g,b,s,q,wr,mx,se,ov,th,fl,mq,msy,fr,hf]=await Promise.all([j('data/site.json'),j('data/games.json'),j('data/books.json'),j('data/settings.json').catch(()=>({})),j('data/quotes.json').catch(()=>({quotes:[]})),j('data/writing.json').catch(()=>({works:[]})),j('data/manga_extra.json').catch(()=>({items:[]})),j('data/series.json').catch(()=>({series:[]})),j('data/ovfavs.json').catch(()=>null),j('data/themes.json').catch(()=>({})),j('data/films_local.json').catch(()=>({films:[]})),j('data/mal_queue.json').catch(()=>({q:[]})),j('data/mal_sync.json').catch(()=>null),j('data/film_ratings.json').catch(()=>({})),j('data/hof.json').catch(()=>null)]);D=Object.assign(a,g,b,q,wr);D.mangaExtra=mx.items||[];D.ovFavs=ov;D.themes=th||{};D.series=se.series||[];D.filmsLocal=(fl&&fl.films)||[];D.malQ=(mq&&mq.q)||[];D.malSync=!!(msy&&msy.ct);D.filmR=fr||{};if(hf&&hf.blog)D.hof=hf;SET=s}catch(e){document.getElementById('app').innerHTML='<div class="empty">Could not load data/site.json.</div>';return}
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const fmt=n=>Number(n).toLocaleString('en-US');
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fdate=s=>{if(!s)return'';const d=new Date(s.length<=10?s+'T00:00:00Z':s);if(isNaN(d))return'';return d.getUTCDate()+' '+MON[d.getUTCMonth()]+' '+d.getUTCFullYear()};
const ago=s=>{const d=new Date(s.length<=10?s+'T00:00:00Z':s);const days=Math.floor((Date.now()-d)/864e5);if(days<1)return'today';if(days<2)return'yesterday';if(days<31)return days+'d ago';if(days<365)return Math.floor(days/30)+'mo ago';return Math.floor(days/365)+'y ago'};
const store={get(k,d){try{const v=localStorage.getItem('sc_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('sc_'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- theme ---------- */
const root=document.documentElement;
let theme=store.get('theme',null);
if(!theme){try{theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){theme='light'}}
root.dataset.theme=theme;
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#editbtn'))editSetup()});
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.card,.couple');if(!c)return;const g=!!c.querySelector('.cover.gold');c.classList.remove('tap','tapgold');void c.offsetWidth;c.classList.add(g?'tapgold':'tap');setTimeout(()=>c.classList.remove('tap','tapgold'),700)});
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';root.dataset.theme=theme;store.set('theme',theme)};


/* ---------- icons & art ---------- */
const IC={
 wrapped:'<rect x="3" y="8" width="18" height="13"/><path d="M3 12h18M12 8v13M12 8c-2-5-7-5-7-2s5 2 7 2c2 0 7 1 7-2s-5-3-7 2"/>',
 overview:'<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>',
 hof:'<path d="M3 7l4.5 4L12 4l4.5 7L21 7v11H3z"/><path d="M3 21h18"/>',
 anime:'<rect x="2.5" y="6" width="19" height="13"/><path d="M8 2.5l4 3.5 4-3.5"/><path d="M6 21.5h12"/>',
 manga:'<rect x="2.5" y="3" width="19" height="18"/><path d="M12 3v18M2.5 11h9.5M12 14h9.5"/>',
 films:'<rect x="2.5" y="4" width="19" height="16"/><path d="M6.5 4v16M17.5 4v16M2.5 9h4M2.5 15h4M17.5 9h4M17.5 15h4"/>',
 games:'<rect x="2.5" y="7" width="19" height="11"/><path d="M8 10v5M5.5 12.5h5"/><rect x="14.5" y="10" width="2" height="2"/><rect x="17" y="13" width="2" height="2"/>',
 books:'<rect x="3" y="15" width="18" height="5"/><rect x="5" y="9.5" width="15" height="5.5"/><rect x="4" y="4" width="13" height="5.5"/>',
 stories:'<path d="M12 2.5l6 7-6 12-6-12z"/><path d="M12 9.5v6"/>',
 music:'<path d="M9 18V4.5l11-2V16"/><rect x="3.5" y="15.5" width="5.5" height="5"/><rect x="14.5" y="13.5" width="5.5" height="5"/>',
 search:'<rect x="3" y="3" width="12" height="12"/><path d="M15 15l6 6"/>',
 star:'<path d="M12 2.5l2.8 6.3 6.7.5-5.1 4.4 1.6 6.6L12 16.8l-6 3.5 1.6-6.6-5.1-4.4 6.7-.5z"/>',
 mask:'<path d="M3 5h18v6c0 5-4 9-9 9s-9-4-9-9z"/><rect x="6.5" y="9" width="4" height="3"/><rect x="13.5" y="9" width="4" height="3"/>',
 heart:'<path d="M12 21L3 12V6l3-3h3l3 3 3-3h3l3 3v6z"/>',
 couple:'<rect x="2.5" y="7" width="11" height="11"/><rect x="10.5" y="4" width="11" height="11"/>',
 bolt:'<path d="M13.5 2.5L4.5 13.5h6l-1 8 9-11h-6z"/>',
 ten:'<rect x="2.5" y="4" width="19" height="16"/><path d="M7 8.5v7M10.5 8.5h6v7h-6z"/>',
 user:'<rect x="8" y="3" width="8" height="8"/><path d="M3.5 21v-6h17v6"/>'
};
const ico=(k,cls)=>`<svg class="ico ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter" stroke-linecap="square" aria-hidden="true">${IC[k]||IC.star}</svg>`;
const RING='<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><path d="M6 37c-4 6 10 6 26-1s28-17 26-22" fill="none" stroke="#fff" stroke-width="3"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>';
/* ---------- artwork ---------- */
const LOGO=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lgP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5c86"/><stop offset=".55" stop-color="#b8264a"/><stop offset="1" stop-color="#6a2fc4"/></linearGradient><linearGradient id="lgR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6d27a" stop-opacity="0"/><stop offset=".3" stop-color="#f6d27a"/><stop offset=".7" stop-color="#fff2c9"/><stop offset="1" stop-color="#f6d27a" stop-opacity="0"/></linearGradient></defs><path d="M6 37c-4 6 10 6 26-1s28-17 26-22" fill="none" stroke="url(#lgR)" stroke-width="2.4" opacity=".55"/><circle cx="32" cy="32" r="15" fill="url(#lgP)"/><path d="M19 27c5-2 18-2 26 2" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/><path d="M6 37c-4 6 10 6 26-1s28-17 26-22" fill="none" stroke="url(#lgR)" stroke-width="2.4" stroke-dasharray="0 23 60" /><circle cx="51" cy="14" r="1.6" fill="#fff"/><circle cx="12" cy="18" r="1" fill="#fff" opacity=".7"/></svg>`;
const STARS=(n,x0,x1,seed)=>{let h=seed||3,s='';const r=()=>{h=(h*9301+49297)%233280;return h/233280};for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=r()*200,o=.25+r()*.6,z=r()<.15?1.8:.9;s+=`<circle class="${z>1?'star':''}" style="animation-delay:-${(r()*4).toFixed(1)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${z}" fill="#fff" opacity="${o.toFixed(2)}"/>`}return s};
const ART={
 anime:c=>`<circle class="glow" cx="700" cy="70" r="70" fill="#ffd0de" opacity=".14"/><circle cx="700" cy="70" r="46" fill="#ffe7ef" opacity=".92"/>
  <g class="cloud" opacity=".18"><rect x="420" y="58" width="120" height="10" rx="5" fill="#fff"/><rect x="450" y="70" width="80" height="8" rx="4" fill="#fff"/></g><g class="cloud c2" opacity=".12"><rect x="600" y="132" width="140" height="9" rx="4" fill="#fff"/></g>
  <g fill="#14081a" opacity=".95"><rect x="560" y="96" width="210" height="9"/><rect x="548" y="88" width="234" height="9"/><rect x="580" y="112" width="170" height="7"/><rect x="590" y="105" width="10" height="95"/><rect x="730" y="105" width="10" height="95"/></g>
  <g fill="${c}"><rect x="548" y="88" width="234" height="3" opacity=".9"/></g>
  <path d="M820 20 C760 30 720 60 690 40 M780 24 c-8 10-6 22 4 30" stroke="#3a1a2e" stroke-width="5" fill="none"/>
  ${[[760,40],[742,52],[790,58],[722,30],[800,30],[770,70]].map(([x,y],i)=>`<g class="bloom" style="animation-delay:${i*.4}s" transform="translate(${x} ${y}) rotate(${i*31})"><ellipse rx="9" ry="5" fill="#ffb3c8"/><ellipse rx="5" ry="9" fill="#ff9fbb" opacity=".85"/><circle r="2" fill="#fff4f7"/></g>`).join('')}
  ${Array.from({length:26},(_,i)=>{const x=380+((i*37)%460),d=(i*0.71)%9,dur=6+(i%6);return `<g class="petal" style="animation-delay:-${d}s;animation-duration:${dur}s"><g class="sway2" style="animation-delay:-${(i*.3)%2}s"><ellipse cx="${x}" cy="-10" rx="${4+i%3}" ry="${2.5+(i%2)}" fill="${i%3?'#ffb3c8':'#ff8fb0'}" opacity=".85"/></g></g>`}).join('')}
  <g stroke="#fff" stroke-opacity=".12" stroke-width="2">${[0,1,2,3,4,5].map(i=>`<line x1="${430+i*8}" y1="${200-i*30}" x2="${380+i*8}" y2="${210-i*30}"/>`).join('')}</g>`,
 manga:c=>`<g transform="translate(470 18) rotate(-4)"><g class="jolt"><rect width="150" height="100" fill="#fff"/><rect x="158" width="170" height="60" fill="#fff"/><rect x="158" y="68" width="170" height="110" fill="#fff"/><rect y="108" width="150" height="70" fill="#fff"/>
  <g fill="#1c0e22" opacity=".85">${Array.from({length:60},(_,i)=>`<circle cx="${8+(i%10)*14+(Math.floor(i/10)%2)*7}" cy="${8+Math.floor(i/10)*15}" r="${(1.2+(i%10)*.32).toFixed(1)}"/>`).join('')}</g>
  <svg x="158" y="68" width="170" height="110" viewBox="158 68 170 110"><g class="spin" stroke="#1c0e22" stroke-width="2">${Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return `<line x1="243" y1="123" x2="${(243+Math.cos(a)*160).toFixed(0)}" y2="${(123+Math.sin(a)*160).toFixed(0)}"/>`}).join('')}</g></svg><circle cx="243" cy="123" r="22" fill="#fff"/>
  <g class="bob"><path d="M175 10 h90 v34 h-50 l-14 12 v-12 h-26 z" fill="#fff" stroke="#1c0e22" stroke-width="2.5"/><text x="220" y="34" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="18" fill="#1c0e22">!?</text></g>
  <g transform="rotate(-8 20 160)"><text class="pop" x="20" y="160" font-family="sans-serif" font-weight="900" font-size="40" fill="${c}">ドン!</text></g></g></g>`,
 films:c=>`<g transform="translate(520 0)"><path class="beam" d="M150 0 L300 200 L40 200 Z" fill="#fff" opacity=".07"/><circle cx="150" cy="-6" r="16" fill="#fff" opacity=".4"/>
  <g transform="translate(150 105) rotate(-12)"><rect x="-90" y="-10" width="180" height="70" fill="#f2e9f5"/><g class="clap"><rect x="-90" y="-36" width="180" height="22" fill="#1c0e22"/>
  ${[0,1,2,3,4].map(i=>`<rect x="${-80+i*36}" y="-34" width="16" height="22" fill="#f2e9f5" transform="skewX(-25)"/>`).join('')}</g>
  <rect x="-90" y="-10" width="180" height="10" fill="${c}"/><text x="-78" y="30" font-family="JetBrains Mono,monospace" font-size="12" fill="#1c0e22">SCENE 01  TAKE 3</text><text x="-78" y="50" font-family="JetBrains Mono,monospace" font-size="12" fill="#1c0e22">ROLL A</text></g></g>
  <g transform="translate(470 150)"><rect x="0" y="0" width="360" height="34" fill="#0c060f"/><g class="strip">${Array.from({length:34},(_,i)=>`<rect x="${6+i*21}" y="4" width="11" height="6" fill="#f2e9f5" opacity=".75"/><rect x="${6+i*21}" y="24" width="11" height="6" fill="#f2e9f5" opacity=".75"/>`).join('')}${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${10+i*70}" y="12" width="60" height="10" fill="${c}" opacity="${.35+(i%5)*.12}"/>`).join('')}</g></g>`,
 games:c=>`<g transform="translate(560 40)"><g class="float"><path d="M20 20 h140 a28 28 0 0 1 28 28 l12 58 a20 20 0 0 1 -36 14 l-24 -30 h-80 l-24 30 a20 20 0 0 1 -36 -14 l12 -58 a28 28 0 0 1 28 -28z" fill="#f2e9f5"/>
  <rect x="38" y="46" width="12" height="36" fill="#1c0e22"/><rect x="26" y="58" width="36" height="12" fill="#1c0e22"/>
  <circle class="press" style="animation-delay:0s" cx="140" cy="52" r="8" fill="${c}"/><circle class="press" style="animation-delay:.5s" cx="158" cy="68" r="8" fill="#ff5c86"/><circle class="press" style="animation-delay:1s" cx="122" cy="68" r="8" fill="#6a2fc4"/><circle class="press" style="animation-delay:1.5s" cx="140" cy="84" r="8" fill="#f0c43c"/>
  <rect x="80" y="40" width="16" height="6" fill="#93879a"/><rect x="100" y="40" width="16" height="6" fill="#93879a"/></g></g>
  <g transform="translate(470 20)">${[0,1,2,3,4].map(i=>`<path class="${i<4?'beat':''}" style="animation-delay:${i*.15}s" transform="translate(${i*20} 0)" d="M2 4h4v-2h4v2h4v6h-2v2h-2v2h-2v2h-2v-2h-2v-2h-2v-2h-2z" fill="${i<4?'#ff5c86':'#45334f'}"/>`).join('')}</g>
  <text class="blink" x="472" y="186" font-family="JetBrains Mono,monospace" font-size="13" letter-spacing="3" fill="#fff" opacity=".7">PRESS START ▶</text>`,
 books:c=>`<g transform="translate(560 30)"><path d="M120 40 C90 22 40 20 0 30 v120 c40-10 90-8 120 10z" fill="#f7eedf"/><path d="M120 40 C150 22 200 20 240 30 v120 c-40-10-90-8-120 10z" fill="#fff8ec"/><path d="M120 40v120" stroke="#c9b48e" stroke-width="2"/>
  ${[0,1,2,3,4,5,6].map(i=>`<line x1="18" y1="${52+i*13}" x2="${100-(i%3)*8}" y2="${50+i*13}" stroke="#c9b48e" stroke-width="2"/><line x1="140" y1="${50+i*13}" x2="${222-(i%2)*14}" y2="${52+i*13}" stroke="#c9b48e" stroke-width="2"/>`).join('')}
  <path class="sway" d="M170 30 v48 l10-8 10 8 v-48" fill="${c}"/><path class="flip" d="M120 40 C150 22 200 20 240 30 v120 c-40-10-90-8-120 10z" fill="#fff3df" stroke="#e6d6b8"/></g>
  <g transform="translate(460 120)">${[['#c8324f',70],['#6a2fc4',60],['#d9a514',80],['#24a896',66]].map(([col,w],i)=>`<rect x="${i*6}" y="${60-i*18}" width="${w}" height="16" fill="${col}"/><rect x="${i*6+6}" y="${64-i*18}" width="${w-20}" height="2" fill="#fff" opacity=".5"/>`).join('')}</g>
  <text x="520" y="40" font-family="Noto Nastaliq Urdu,serif" font-size="22" fill="#fff" opacity=".35">کتاب</text>`,
 stories:c=>`<g transform="translate(560 24)"><rect x="0" y="10" width="160" height="150" fill="#fff8ec" transform="rotate(-6)"/>${[0,1,2,3,4,5,6,7].map(i=>`<line class="ink" style="animation-delay:${i*.6}s" pathLength="1" x1="16" y1="${40+i*14}" x2="${140-(i%3)*18}" y2="${40+i*14}" stroke="#5a3d2a" stroke-width="2" transform="rotate(-6)"/>`).join('')}
  <g class="quill"><path d="M150 150 C190 90 230 40 250 0 C235 50 210 100 165 160 Z" fill="#f2e9f5"/><path d="M150 150 L240 10" stroke="${c}" stroke-width="2"/><path d="M150 150 l-8 16 l14-8z" fill="#1c0e22"/></g>
  <rect x="200" y="120" width="44" height="40" fill="#1c0e22"/><rect x="208" y="110" width="28" height="12" fill="#1c0e22"/><rect x="200" y="130" width="44" height="6" fill="${c}"/>
  <circle cx="120" cy="170" r="6" fill="#1c0e22"/><circle cx="132" cy="178" r="3" fill="#1c0e22"/></g>`,
 music:c=>`<g transform="translate(560 18)"><g class="float"><path d="M40 120 V90 a90 90 0 0 1 180 0 V120" fill="none" stroke="#efe6f5" stroke-width="12" stroke-linecap="round"/><path d="M40 120 V90 a90 90 0 0 1 180 0 V120" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <rect x="18" y="104" width="44" height="66" rx="18" fill="#1c0e22" stroke="#efe6f5" stroke-width="4"/><rect x="198" y="104" width="44" height="66" rx="18" fill="#1c0e22" stroke="#efe6f5" stroke-width="4"/><rect x="28" y="114" width="16" height="46" rx="8" fill="${c}"/><rect x="216" y="114" width="16" height="46" rx="8" fill="${c}"/></g>
  ${[0,1,2,3,4].map(i=>`<rect class="eq" style="animation-delay:-${(i*.37).toFixed(2)}s" x="${92+i*16}" y="110" width="9" height="60" fill="${i%2?'#efe6f5':c}"/>`).join('')}
  <g class="note1"><path d="M-20 60 v-38 l24 -6 v34" fill="none" stroke="#efe6f5" stroke-width="4"/><circle cx="-26" cy="62" r="7" fill="#efe6f5"/><circle cx="-2" cy="56" r="7" fill="#efe6f5"/></g>
  <g class="note2"><path d="M262 40 v-30" stroke="${c}" stroke-width="4"/><path d="M262 10 q14 6 10 20" fill="none" stroke="${c}" stroke-width="4"/><circle cx="256" cy="42" r="7" fill="${c}"/></g></g>`,
 hof:c=>`<g transform="translate(600 30)"><g class="float"><clipPath id="crownClip"><path d="M10 120 L0 30 L45 70 L80 0 L115 70 L160 30 L150 120 Z"/></clipPath><path d="M10 120 L0 30 L45 70 L80 0 L115 70 L160 30 L150 120 Z" fill="${c}"/><path d="M10 120 L0 30 L45 70 L80 0 L80 120Z" fill="#fff" opacity=".18"/><rect x="10" y="120" width="140" height="18" fill="#f0c43c"/><g clip-path="url(#crownClip)"><rect class="shine" x="-60" y="0" width="40" height="140" fill="#fff" opacity=".35" transform="skewX(-20)"/></g>
  <circle class="twinkle" cx="80" cy="84" r="10" fill="#c8324f"/><circle cx="35" cy="98" r="6" fill="#6a2fc4"/><circle cx="125" cy="98" r="6" fill="#6a2fc4"/><circle cx="0" cy="30" r="6" fill="#fff2c9"/><circle cx="80" cy="0" r="7" fill="#fff2c9"/><circle cx="160" cy="30" r="6" fill="#fff2c9"/></g></g>
  ${[0,1,2,3,4,5].map(i=>`<ellipse cx="${560-i*2}" cy="${160-i*22}" rx="12" ry="5" fill="#f0c43c" opacity=".55" transform="rotate(${-40+i*8} ${560-i*2} ${160-i*22})"/><ellipse cx="${800+i*2}" cy="${160-i*22}" rx="12" ry="5" fill="#f0c43c" opacity=".55" transform="rotate(${40-i*8} ${800+i*2} ${160-i*22})"/>`).join('')}`,
 overview:c=>`<g transform="translate(560 -20) scale(3.6)">${LOGO(64).replace(/<svg[^>]*>|<\/svg>/g,'').replace(/lg([PR])/g,'lgO$1')}</g>`,
 search:c=>`<g transform="translate(620 30)"><circle cx="60" cy="60" r="48" fill="none" stroke="#f2e9f5" stroke-width="12"/><circle cx="60" cy="60" r="40" fill="#fff" opacity=".06"/><rect x="96" y="104" width="22" height="70" fill="${c}" transform="rotate(-45 107 139)"/><path d="M36 44 a30 30 0 0 1 22 -14" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/></g>`
};
function artBg(c,seed,k){
  const glow=`<radialGradient id="gw${seed}" cx="85%" cy="40%" r="60%"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  return `<svg class="bg" viewBox="0 0 820 200" preserveAspectRatio="xMaxYMid ${k?'meet':'slice'}" aria-hidden="true"><defs>${glow}</defs><rect width="820" height="200" fill="url(#gw${seed})"/>${STARS(40,340,820,seed)}${k&&ART[k]?ART[k](c):''}</svg>`;
}

const HEX={wrapped:'#d0508c',anime:'#8a50e0',manga:'#d23d5c',films:'#e8733a',games:'#24a896',books:'#b07a38',stories:'#d0508c',music:'#1f9d63',hof:'#e3b11c',search:'#c8325a',overview:'#c8325a'};
function banner(k,title,sub,stats,kicker){
  return `<section class="banner${k==='overview'?' ovb':''}" style="--c:${HEX[k]}">${artBg(HEX[k],title.length*13,k)}<div class="in">${k==='overview'?`<div class="emb ava"><img src="assets/avatar.webp" alt=""></div>`:`<div class="bico">${ico(k)}</div>`}<div><div class="kick">${esc(kicker||'Saturn Collections')}</div><h1>${esc(title)}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div>${stats&&stats.length?`<div class="bst">${stats.map(([n,l])=>`<span><b>${n}</b>${esc(l)}</span>`).join('')}</div>`:''}</div></section>`;
}

/* ---------- covers ---------- */
let imgOK=true; // flips to false if remote images are blocked
const PAL=['#7a3fd1','#c8324f','#e2672b','#1f8a7c','#a12f31','#8e2f6e','#8a5a14','#5b3c88','#3f2a63','#b03a6e','#6b2440','#6b4d2e'];
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
const initials=t=>{const w=String(t).replace(/[^\p{L}\p{N} ]/gu,' ').trim().split(/\s+/).filter(x=>!/^(the|a|an|of|and|no|to|wa|ga)$/i.test(x));return ((w[0]||'?')[0]+((w[1]||'')[0]||'')).toUpperCase()};
const MIRU=new Set();const LOC=u=>{if(!u)return u;let m=/myanimelist\.net\/images\/(.+?\.(?:jpe?g|png|webp|gif))(\?.*)?$/i.exec(u),k=m&&m[1];if(!k){m=/image\.myanimelist\.net\/ui\/([\w-]+)/.exec(u);k=m&&'ui/'+m[1]+'.jpg'}return k&&MIRU.has(k)?'covers/u/'+k.replace(/\//g,'_'):u};
function cover(title,img,extra,cls){
  img=LOC(img);
  const c=PAL[hash(title)%PAL.length];
  const im=(img&&imgOK)?(cls==='eager'?`<img src="${esc(img)}" alt="" referrerpolicy="no-referrer" onerror="window.__imgFail&&window.__imgFail(this)">`:`<img data-src="${esc(img)}" alt="" referrerpolicy="no-referrer" onerror="window.__imgFail&&window.__imgFail(this)">`):'';
  // scores out of 10 are plain numbers; out of 5 they end in ★ or /5. Gold for a perfect score, purple for 8–9 (or 4–4.75 out of 5)
  const bm=/class="badge">([\d.]+)(★|\/5)?</.exec(extra||'');let gold=false,pur=false;
  if(bm){const v=+bm[1],five=!!bm[2];gold=five?v>=5:v>=10;pur=!gold&&(five?v>=4:v>=8)}
  return `<div class="cover ${cls||''}${gold?' gold':''}${pur?' pur':''}" style="--tc:${c}">${RING}<div class="ini">${esc(initials(title))}</div><div class="ct">${esc(title)}</div>${im}${extra||''}</div>`;
}
window.__imgFail=el=>{const n=+(el.dataset.try||0);if(n<4){el.dataset.try=n+1;const [u,q]=el.src.split('?');const v=(q||'').split('&').find(x=>x.startsWith('v='));setTimeout(()=>{el.src=u+'?'+(v?v+'&':'')+'r='+(n+1)},1500*(n+1));return}el.remove()};
/* our own lazy loader: native loading="lazy" was stalling on some devices */
const lazyIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=e.target;lazyIO.unobserve(i);if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}}}),{rootMargin:'800px 400px'}):null;
// moving strips: load each cover while it is still about 5 covers away from showing (on both sides), so none appears blank
const stripIO=mq=>mq.__io||(mq.__io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=e.target;mq.__io.unobserve(i);if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}}}),{root:mq,rootMargin:'0px 520px'}));
// pictures already shown in this visit go straight in when a page is opened again (no blank, no waiting to scroll)
const SEEN=new Set();document.addEventListener('load',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.naturalWidth)SEEN.add(t.getAttribute('src'))},true);
const lazyScan=()=>document.querySelectorAll('img[data-src]').forEach(i=>{if(i.__lz)return;i.__lz=1;if(SEEN.has(i.dataset.src)){i.src=i.dataset.src;i.removeAttribute('data-src');return}const mq='IntersectionObserver' in window&&i.closest('.mq');if(mq)stripIO(mq).observe(i);else if(lazyIO)lazyIO.observe(i);else{i.src=i.dataset.src;i.removeAttribute('data-src')}});
new MutationObserver(lazyScan).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- data model ---------- */
const AST={1:['Watching','var(--s1)'],2:['Completed','var(--s2)'],3:['On-Hold','var(--s3)'],4:['Dropped','var(--s4)'],6:['Plan to Watch','var(--s6)']};
const TAGS=D.animeTags||{};
((D.mir||{}).u||[]).forEach(x=>MIRU.add(x));
const MIRA=new Set((D.mir||{}).a||[]),MIRM=new Set((D.mir||{}).m||[]);
const anime=D.anime.map(a=>({tags:TAGS[a[0]]||'',id:a[0],t:a[1],alt:a[2],st:a[3],sc:a[4],ep:a[5],eps:a[6],type:a[7],img:MIRA.has(a[0])?`covers/a/${a[0]}.jpg`:/^http/.test(a[8]||'')?a[8]:a[8]?`https://cdn.myanimelist.net/images/anime/${a[8]}.jpg`:'',y:a[9],g:a[10].map(i=>D.animeGenres[i]),mal:a[11],up:a[12],rw:a[13]||0,rwing:a[14]||0,rwt:a[15]||0,n:norm(a[1]+' '+a[2])}));
const filmByKey={};
const films=D.films.map((f,i)=>{const o=Object.assign({},f,{i,logs:f.n,rw:f.rw||0,n:norm(f.t)});filmByKey[norm(f.t)+'|'+f.y]=o;return o});
/* films added by hand on this site (data/films_local.json); one Letterboxd already has is skipped */
function mergeLocalFilms(){for(let i=films.length-1;i>=0;i--)if(films[i].lf)films.splice(i,1);
  (D.filmsLocal||[]).forEach((x,k)=>{const key=norm(x.t)+'|'+(+x.y||0);if(filmByKey[key]&&!filmByKey[key].lf)return;
    const o={t:x.t,y:+x.y||0,u:x.tmdb?`https://letterboxd.com/tmdb/${x.tmdb}/`:`https://letterboxd.com/search/${encodeURIComponent(x.t)}/`,d:x.d||'',r:+x.r||0,s:x.s==='l'?'l':'w',n:norm(x.t),logs:x.s==='l'?0:1,rv:x.rv||'',lk:x.lk||0,wd:x.wd||'',img:x.img||'',tmdb:x.tmdb||0,rw:+x.rw||0,i:-1,lf:1,lix:k};
    films.push(o);filmByKey[key]=o})}
mergeLocalFilms();
// ratings changed here for films Letterboxd won't send again (data/film_ratings.json)
const fKey=f=>norm(f.t)+'|'+(f.y||'');
films.forEach(f=>{const o=(D.filmR||{})[fKey(f)];if(o&&o.r){f.lbr=f.r;f.r=o.r;f.rov=1}});
const filmUri={};films.forEach(f=>filmUri[f.u]=f);
/* TV series: kept on this site (data/series.json) plus anything Letterboxd logged that is really a series */
const SST={w:['Watched','var(--s2)'],c:['Watching','var(--s1)'],l:['Watchlist','var(--s6)'],h:['On hold','var(--s3)'],d:['Dropped','var(--s4)']};
const seriesOwn=[];
function rebuildSeries(){seriesOwn.length=0;const lb={};films.forEach(f=>{if(f.tv)lb[f.tv]=f});
  films.forEach(f=>{if(f.tv&&!f.sst)f.sst=f.s==='w'?'w':'l'});
  (D.series||[]).forEach((x,k)=>{const f=lb[x.id];if(f){Object.assign(f,{sst:x.st||f.sst,s:x.st==='l'?'l':'w',r:x.r||f.r,rv:x.note||f.rv,lk:x.lk||f.lk,rw:x.rw||f.rw,ep:x.ep||0,own:1,ix:k});return}
    seriesOwn.push({ep:x.ep||0,tv:x.id,t:x.t,y:+x.y||0,img:x.img||'',s:x.st==='l'?'l':'w',sst:x.st||'w',r:x.r||0,rw:x.rw||0,lk:x.lk||0,rv:x.note||'',d:x.d||'',wd:x.wd||'',n:norm(x.t),u:'',own:1,ix:k,logs:0})})}
rebuildSeries();
const listsFor=f=>D.filmLists.filter(l=>l.items.some(([t,y])=>norm(t)===f.n&&y===f.y)).map(l=>l.name);
const GSH={'Playing':'var(--s1)','Replaying':'#b48cff','Played':'var(--s2)','Backlog':'var(--s3)','Retired':'var(--s4)','Wish List':'var(--s6)'};
const GPLAYED={Played:1,Playing:1,Replaying:1,Retired:1};
const GDEF=g=>{const m=(D.gameMeta||{})[g.id]||{};const mine=g.dlcs||[];const pl=new Set(mine.filter(d=>d.p).map(d=>d.n.toLowerCase()));
  const names=[...(m.dlc||[]),...mine.map(d=>d.n)].filter((n,i,a)=>a.findIndex(x=>x.toLowerCase()===n.toLowerCase())===i);
  const rp=g.rp||0,avg=m.avg||0;let hrs=g.hrs||0,est=!!g.hrsEst;
  if(!hrs&&avg&&GPLAYED[g.shelf]){hrs=Math.round(avg*(1+rp)*10)/10;est=true}
  const base=g.img||(D.gameCovers||{})[g.id]||'';
  return {rp,avg,hrs,hrsEst:est,dlcs:names.map(n=>({n,p:pl.has(n.toLowerCase())?1:0,img:(m.dimg||{})[n]||'',base,mine:!(m.dlc||[]).some(x=>x.toLowerCase()===n.toLowerCase())}))}};
const gPlayedDlc=g=>(g.dlcs||[]).filter(d=>d.p);
const gDlcStack=g=>{const P=gPlayedDlc(g);return P.length?`<div class="dlcstack">${P.slice(0,3).map(d=>`<img src="${esc(LOC(d.img||d.base))}" alt="" title="${esc(d.n)}">`).join('')}</div>`:''};
const gDlcLine=g=>{const P=gPlayedDlc(g);return P.length?`<div class="dlcline"><span class="dlcb">DLC</span><span class="dlcn">${P.map(d=>esc(d.n)).join('<i>·</i>')}</span></div>`:''};
const gBadge=g=>g.r?`<span class="badge">${g.r}/5</span>`:'';
const dlcTile=(d,i,edit)=>`<${edit?'button type="button"':'div'} class="dlct${d.p?' on':''}" ${edit?`data-dp="${i}" aria-pressed="${d.p?'true':'false'}"`:''} title="${esc(d.n)}${d.p?' · played':''}">${cover(d.n,d.img||d.base,`${d.img?'':'<span class="dlctag">DLC</span>'}${d.p?'<span class="dlcok">✓</span>':''}`)}<span class="dn">${esc(d.n)}</span>${edit&&d.mine?`<span class="x" data-dx="${i}" role="button" aria-label="Remove">✕</span>`:''}</${edit?'button':'div'}>`;
const games=D.games.map((g,i)=>Object.assign({i,n:norm(g.t+' '+(g.fr||[]).join(' '))},g,{img:g.img||(D.gameCovers||{})[g.id]||''},GDEF(g)));
const stories=D.stories;
const MED={overview:{c:'var(--accent)',name:'Edit mode'},hof:{c:'var(--gold)',name:'Hall of Fame'},manga:{c:'var(--manga)',name:'Manga'},books:{c:'var(--book)',name:'Books'},anime:{c:'var(--anime)',name:'Anime'},films:{c:'var(--film)',name:'Films'},games:{c:'var(--game)',name:'Games'},stories:{c:'var(--story)',name:'Stories'},music:{c:'var(--music)',name:'Music'},singers:{c:'var(--music)',name:'Singers'},artists:{c:'var(--music)',name:'Artists'},characters:{c:'#24a896',name:'Characters'},people:{c:'#d9a514',name:'People'},hofp:{c:'var(--gold)',name:'Hall of Fame'}};
const stars=r=>{if(!r)return'';const f=Math.floor(r);return '★'.repeat(f)+(r%1?'½':'')};
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;

/* ---------- nav / routing ---------- */
const ROUTES=[['overview','Overview','#e9ecf5'],['hof','Hall of Fame','#f0c43c'],['anime','Anime','#a77ef0'],['manga','Manga','#f06f88'],['films','Films','#f08a50'],['games','Games','#3cc5b2'],['books','Books','#d4a062'],['stories','Stories','#ec7ab0'],['music','Music','#3ccf8a'],['search','Search','#e9ecf5'],['wrapped','Wrapped','#ff6d93']];
$('#nav').innerHTML=ROUTES.map(([k,l,c])=>`<a href="#${k}" data-r="${k}" style="--c:${c}">${k==='overview'?'<img src="assets/logo-80.png" alt="" width="18" height="18" style="display:block;filter:drop-shadow(0 0 4px rgba(255,31,75,.5))">':ico(k)}${l}</a>`).join('');
let route='overview';
const state={anime:{tab:'all',q:'',sort:'updated',view:store.get('view_anime','table'),type:'',lim:60},films:{tab:'watched',q:'',sort:'watched',view:store.get('view_films','grid'),lim:60},games:{tab:'all',q:'',sort:'added',view:store.get('view_games','grid'),lim:60},manga:{tab:'all',q:'',sort:'score',view:store.get('view_manga','grid'),type:'',lim:60},books:{tab:'all',q:'',sort:'rating',view:store.get('view_books','grid'),shelf:'',lim:60},search:{q:'',ext:'anime',res:{},busy:false}};
function go(){
  let h=(location.hash||'').replace('#','');
  if(h==='edit'){store.set('owner',true);syncEditBtn();history.replaceState(null,'','#overview');h='overview';setTimeout(editSetup,300)}
  if(h==='hof'&&route!=='hof')hofSeg='home';
  if(!h.startsWith('item/'))$('#ov').classList.remove('show');
  if(h.startsWith('item/')){const p=h.split('/'),k=p[1],id=decodeURIComponent(p.slice(2).join('/'));
    if(SHK[k]){route=SHK[k][0];document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===route));render();setTimeout(()=>openFromLink(k,id),50);return}}
  if(h.startsWith('read/')){const p=h.split('/');RD={id:decodeURIComponent(p[1]||''),n:Math.max(0,(parseInt(p[2])||1)-1)};route='read';document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r==='stories'));render();window.scrollTo(0,0);return}
  if(!ROUTES.some(r=>r[0]===h))h='overview';
  route=h;
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===h));
  render();window.scrollTo(0,0);
}
window.addEventListener('hashchange',go);
/* sharing: works the same in the browser and in the home-screen app (which has no address bar) */
const BASEURL=location.origin+location.pathname;
async function shareLink(url,title){
  try{if(navigator.share){await navigator.share({title:title||'Saturn Collections',url});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);toast('Link copied')}catch(e){prompt('Copy this link:',url)}
}
const PAGEN={overview:'Overview',hof:'Hall of Fame',anime:'Anime',manga:'Manga',films:'Films',games:'Games',books:'Books',stories:'Stories',music:'Music',search:'Search',wrapped:'Wrapped'};
$('#sharebtn').onclick=()=>{
  if(route==='read'&&RD){const w=[...works,...(DR?DR.works:[])].find(x=>x.id===RD.id);return shareLink(BASEURL+'#read/'+encodeURIComponent(RD.id),w?w.t+' · Rajeel Javed':'Saturn Collections')}
  shareLink(BASEURL+'#'+route,(PAGEN[route]||'')+' · Saturn Collections')};
let __sh=null;
const SHK={a:['anime',x=>x.id],m:['manga',x=>x.id],f:['films',x=>norm(x.t)+'|'+(+x.y||0)],s:['films',x=>x.id],g:['games',x=>x.id||('i'+x.i)],b:['books',x=>x.id],w:['stories',x=>x.id]};
function shareWrap(k,fn){return function(x){try{if(x&&!x.__new)__sh={u:BASEURL+'#item/'+k+'/'+encodeURIComponent(SHK[k][1](x)),t:(x.t||x.title||'')+' · Saturn Collections'}}catch(e){__sh=null}return fn.apply(this,arguments)}}
function openFromLink(k,id){
  const f={a:()=>anime.find(x=>String(x.id)===id),m:()=>manga.find(x=>String(x.id)===id),f:()=>films.find(x=>norm(x.t)+'|'+(+x.y||0)===id),
    s:()=>(seriesOwn||[]).find(x=>String(x.id)===id),g:()=>games.find(x=>String(x.id||('i'+x.i))===id),b:()=>books.find(x=>String(x.id)===id),w:()=>wById(id)}[k];
  const it=f&&f();if(!it){toast('That item is no longer on the list.');return}
  ({a:openAnime,m:openManga,f:openFilm,s:openSeries,g:openGame,b:openBook,w:openWork})[k](it)}
openAnime=shareWrap('a',openAnime);openManga=shareWrap('m',openManga);openFilm=shareWrap('f',openFilm);openSeries=shareWrap('s',openSeries);openGame=shareWrap('g',openGame);openBook=shareWrap('b',openBook);openStory=shareWrap('w',openStory);
function render(){({wrapped:rWrapped,manga:rManga,books:rBooks,hof:rHof,overview:rOverview,anime:rAnime,films:rFilms,games:rGames,stories:rStories,music:rMusic,read:rRead,search:rSearch})[route]()}

/* ---------- overview ---------- */
function statusBar(parts,extra){const tot=parts.reduce((s,p)=>s+p[1],0)||1;return `<div class="sbar">${parts.map(p=>`<i style="width:${p[1]/tot*100}%;background:${p[2]}" title="${esc(p[0])}: ${p[1]}"></i>`).join('')}</div><div class="legend">${parts.map(p=>`<span><b style="background:${p[2]}"></b>${esc(p[0])} ${fmt(p[1])}</span>`).join('')}${(extra||[]).map(p=>`<span class="lx"><b style="border-color:${p[2]}"></b>${esc(p[0])} ${fmt(p[1])}${p[3]?' '+esc(p[3]):''}</span>`).join('')}</div>`}
function dist(vals,labels,c){const mx=Math.max(...vals,1);return `<div style="--n:${vals.length};--c:${c}"><div class="dist">${vals.map((v,i)=>`<div style="height:${v/mx*100}%" title="${labels[i]}: ${v}"></div>`).join('')}</div><div class="distl">${labels.map(l=>`<span>${l}</span>`).join('')}</div></div>`}
function rOverview(){
  const ac=s=>anime.filter(a=>a.st===s).length;
  const scored=anime.filter(a=>a.sc>0);
  const epsW=anime.reduce((s,a)=>s+(a.st===2?(a.eps||a.ep):a.ep),0);
  const fw=films.filter(f=>f.s==='w'),fr=fw.filter(f=>f.r>0);
  const gs=k=>games.filter(g=>g.shelf===k).length;
  const gr=games.filter(g=>g.r>0);
  const wPub=[...works,...mediumOnly()],words=wPub.reduce((s,x)=>s+(x.words||0),0);
  // activity
  const act=[];
  // "Rewatched" / "Reread" when the last change was a rewatch (count went up), "Rewatching" / "Rereading" while one is going
  const rwLbl=(x,v)=>x.rwing&&x.st!==2?(v==='a'?'Rewatching':'Rereading'):(x.rwt&&x.rwt>=x.up-300)?`${v==='a'?'Rewatched':'Reread'}${x.rw>1?' ×'+x.rw:''}`:'';
  anime.filter(a=>a.up).sort((a,b)=>b.up-a.up).slice(0,12).forEach(a=>act.push({img:a.img,d:new Date(a.up*1000).toISOString(),k:'anime',t:a.t,w:`${rwLbl(a,'a')||AST[a.st][0]}${a.sc?` · scored ${a.sc}`:''}${a.st===1&&a.eps?` · ep ${a.ep}/${a.eps}`:''}`,o:()=>openAnime(a)}));
  manga.filter(m=>m.up).sort((a,b)=>b.up-a.up).slice(0,12).forEach(m=>act.push({img:m.img,d:new Date(m.up*1000).toISOString(),k:'manga',t:m.t,w:`${rwLbl(m,'m')||MST[m.st][0]}${m.sc?` · scored ${m.sc}`:''}${m.st===1&&m.ch?` · ch ${m.ch}${m.chs?'/'+m.chs:''}`:''}`,o:()=>openManga(m)}));
  // newest of: finished, status changed, added. A reread shows as "Reread" when finished, "Rereading" while reading
  const bDay=b=>[b.dr||'',b.sd||'',b.d||''].sort().pop();
  books.filter(b=>b.dr||b.sd||(b.d&&b.d>'2026-11-08')).sort((a,b)=>bDay(b).localeCompare(bDay(a))).slice(0,8).forEach(b=>{const day=bDay(b),fin=b.dr&&b.dr===day&&b.st==='read';
    act.push({img:b.img||'',d:day,k:'books',t:b.t,w:b.st==='reading'&&b.rr>0?'Rereading':fin?`${b.rrd&&b.rrd>=b.dr?`Reread${b.rr>1?' ×'+b.rr:''}`:'Finished'}${b.r?` · ${b.r}★`:''}`:b.sd&&b.sd===day?(BST[b.st]?BST[b.st][0]:'Moved'):`Added to ${BST[b.st]?BST[b.st][0]:'shelf'}`,o:()=>openBook(b)})});
  films.filter(f=>f.wd).sort((a,b)=>(b.lt||b.wd).localeCompare(a.lt||a.wd)).slice(0,12).forEach(f=>act.push({img:f.img||'',d:(f.lt&&f.lt.slice(0,10)>=f.wd)?f.lt:f.wd+'T23:59:59Z',k:'films',t:`${f.t} (${f.y})`,w:`${(f.rwd||[]).includes(f.wd)?'Rewatched':'Watched'}${f.r?` · ${stars(f.r)}`:''}`,o:()=>openFilm(f)}));
  games.filter(g=>g.added).sort((a,b)=>b.added.localeCompare(a.added)).slice(0,10).forEach(g=>act.push({img:g.img||'',d:g.added,k:'games',t:g.t,w:`${g.shelf==='Replaying'?'Replaying':g.rpd&&g.rpd===g.added?`Replayed${g.rp>1?' ×'+g.rp:''}`:'Added to '+g.shelf}${g.r?` · ${g.r}/5`:''}`,o:()=>openGame(g)}));
  wPub.forEach(w=>act.push({img:w.cover||'',d:w.up||w.date,k:'stories',t:w.t,w:w.mo?'Published on Medium':`${w.up&&w.up>w.date?'Updated':'Wrote'} · ${wKind(w)}`,o:()=>openWork(w)}));
  act.sort((a,b)=>b.d.localeCompare(a.d));
  const acts=act.slice(0,15);
  window.__acts=acts;
  // favorites
  const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
  const pools={music:shuf(((D.musicSum||{}).covers||[]).map(([t,img])=>({t,img}))),anime:shuf(anime.filter(a=>a.st!==6&&a.img)),manga:shuf(manga.filter(m=>m.st!==6&&m.img)),films:shuf(films.filter(f=>f.s==='w'&&f.img)),books:shuf(books.filter(b=>b.st!=='toread'&&b.img)),games:shuf(games.filter(g=>g.shelf!=='Backlog'&&g.shelf!=='Wish List'&&g.img))};
  // build a row where no two neighbours (including the loop seam) are the same kind of media
  const mix=n=>{const out=[];let last=null,first=null;
    for(let i=0;i<n;i++){let ks=Object.keys(pools).filter(k=>pools[k].length&&k!==last);
      if(i===n-1&&ks.length>1)ks=ks.filter(k=>k!==first)||ks;
      if(!ks.length)break;const k=ks[Math.floor(Math.random()*ks.length)];
      out.push(pools[k].shift());last=k;if(i===0)first=k}
    return out};
  const rowA=mix(60),rowB=mix(60);const W=[...rowA,...rowB];
  // films, songs and books in the strip use the small copies kept on the site (covers/s/) when there is one
  const SK=u=>{const p=u.split('?')[0].replace(/\/+$/,'').split('/');return p[2][0]+'_'+p[p.length-1].replace(/[^A-Za-z0-9_.-]/g,'_').slice(-80)};
  const MIRS=new Set((D.mir||{}).s||[]);const SIMG=u=>u&&/^https?:\/\//.test(u)&&MIRS.has(SK(u))?'covers/s/'+SK(u)+'.jpg':u;
  const row=(arr,dir)=>`<div class="mq ${dir}"><div class="mqt">${[...arr,...arr].map(x=>`<div class="mqi">${cover(x.t,SIMG(x.img),'','')}</div>`).join('')}</div></div>`;
  const wallTop=W.length>8?`<section class="marquee" aria-label="Favourites">${row(rowA,'l')}</section>`:'';
  const wallBot=W.length>8?`<section class="marquee" aria-label="Favourites">${row(rowB,'r')}</section>`:'';
  const nowItems=[
    ...anime.filter(a=>a.st===1).map(a=>({k:'anime',t:a.t,img:a.img,sub:'Watching',p:a.eps?a.ep/a.eps:0,pl:a.eps?`ep ${a.ep}/${a.eps}`:`ep ${a.ep}`,o:()=>openAnime(a)})),
    ...manga.filter(m=>m.st===1).map(m=>({k:'manga',t:m.t,img:m.img,sub:'Reading',p:m.chs?m.ch/m.chs:0,pl:`ch ${m.ch}${m.chs?'/'+m.chs:''}`,o:()=>openManga(m)})),
    ...games.filter(g=>g.shelf==='Playing'||g.shelf==='Replaying').map(g=>({k:'games',t:g.t,img:g.img||'',sub:g.shelf,p:0,pl:(g.pf||[])[0]||'',o:()=>openGame(g)})),
    ...books.filter(b=>b.st==='reading').map(b=>({k:'books',t:b.t,img:b.img||'',sub:'Reading',p:0,pl:b.a,o:()=>openBook(b)})),
    ...films.filter(f=>f.wd).sort((a,b)=>b.wd.localeCompare(a.wd)).slice(0,1).map(f=>({k:'films',t:f.t,img:f.img||'',sub:'Last watched',p:0,pl:f.r?stars(f.r):fdate(f.wd),o:()=>openFilm(f)}))];
  window.__now=nowItems;
  const art=k=>`<div class="art">${artBg(HEX[k],k.length*17,k)}</div>`;
  $('#app').innerHTML=`<div>
  ${banner('overview','SatsugaiDeAtsu','<span id="quote" class="quote"></span>',[],'House of DeAtsu')}
  <section class="box prof" style="grid-template-columns:1fr;padding:12px 16px">
    <div>${ED.on?'<button class="btn" id="qedit" style="float:right">Edit quotes</button>':''}
      <div class="links">
        <a class="chip" href="https://myanimelist.net/profile/SatsugaiDeAtsu" target="_blank" rel="noopener"><b style="width:8px;height:8px;background:var(--anime)"></b>MyAnimeList</a>
        <a class="chip" href="https://letterboxd.com/SatsugaiDeAtsu/" target="_blank" rel="noopener"><b style="width:8px;height:8px;background:var(--film)"></b>Letterboxd</a>
        <a class="chip" href="https://www.grouvee.com/user/186222-SatsugaiDeAtsu/" target="_blank" rel="noopener"><b style="width:8px;height:8px;background:var(--game)"></b>Grouvee</a>
        <a class="chip" href="https://www.goodreads.com/user/show/206271423" target="_blank" rel="noopener"><b style="width:8px;height:8px;background:var(--book)"></b>Goodreads</a>
        <a class="chip" href="https://medium.com/@rajeeljaved" target="_blank" rel="noopener"><b style="width:8px;height:8px;background:var(--story)"></b>Medium</a>
      </div>
    </div>
  </section>
  <div style="margin-top:16px">${wallTop}</div>
  <section class="grid stats" style="margin-top:2px">
    <a class="box stat" href="#anime" style="--c:var(--anime)">${art('anime')}<span class="ic">${ico('anime')}</span><div class="lab"><span>Anime</span><span>${scored.length?avg(scored.map(a=>a.sc)).toFixed(2)+' avg':''}</span></div><div class="num">${fmt(anime.filter(a=>a.st!==6).length+anime.reduce((s,a)=>s+a.rw,0))}</div><div class="sub">${fmt(anime.filter(a=>a.st!==6).length)} titles + ${fmt(anime.reduce((s,a)=>s+a.rw,0))} rewatches · ${fmt(epsW)} episodes</div>
      ${statusBar([1,2,3,4,6].map(s=>[AST[s][0],ac(s),AST[s][1]]),[['Rewatched',anime.filter(a=>a.rw>0).length,'#b48cff',`(${fmt(anime.reduce((s,a)=>s+a.rw,0))} rewatches)`]])}</a>
    <a class="box stat" href="#manga" style="--c:var(--manga)">${art('manga')}<span class="ic">${ico('manga')}</span><div class="lab"><span>Manga</span><span>${(()=>{const s=manga.filter(m=>m.sc);return s.length?avg(s.map(m=>m.sc)).toFixed(2)+' avg':''})()}</span></div><div class="num">${fmt(manga.filter(m=>m.st!==6).length+manga.reduce((s,m)=>s+m.rw,0))}</div><div class="sub">${fmt(manga.filter(m=>m.st!==6).length)} titles + ${fmt(manga.reduce((s,m)=>s+m.rw,0))} rereads · ${fmt(manga.reduce((s,m)=>s+m.ch,0))} chapters</div>
      ${statusBar([1,2,3,4,6].map(s=>[MST[s][0],manga.filter(m=>m.st===s).length,MST[s][1]]),[['Reread',manga.filter(m=>m.rw>0).length,'#b48cff',`(${fmt(manga.reduce((s,m)=>s+m.rw,0))} rereads)`]])}</a>
    <a class="box stat" href="#films" style="--c:var(--film)">${art('films')}<span class="ic">${ico('films')}</span><div class="lab"><span>Films</span><span>${fr.length?avg(fr.map(f=>f.r)).toFixed(2)+'★ avg':''}</span></div><div class="num">${fmt(fw.length)}</div><div class="sub">${fmt(fr.length)} rated · ${fmt(films.reduce((s,f)=>s+f.rw,0))} rewatches</div>
      ${statusBar([['Watched',fw.length,'var(--film)'],['Watchlist',films.length-fw.length,'var(--s6)']],[...(fr.length!==fw.length?[['Rated',fr.length,'var(--film)']]:[]),['Rewatched',films.filter(f=>f.rw>0).length,'#b48cff']])}</a>
    <a class="box stat" href="#games" style="--c:var(--game)">${art('games')}<span class="ic">${ico('games')}</span><div class="lab"><span>Games</span><span>${gr.length?avg(gr.map(g=>g.r)).toFixed(2)+'/5 avg':''}</span></div><div class="num">${fmt(games.filter(g=>g.shelf!=='Backlog'&&g.shelf!=='Wish List').length)}</div><div class="sub">${gs('Played')} played · ${gs('Playing')} playing · ${games.reduce((s,g)=>s+g.rp,0)} replays</div>
      ${statusBar(Object.keys(GSH).map(k=>[k,gs(k),GSH[k]]),[['Replayed',games.filter(g=>g.rp>0||g.shelf==='Replaying').length,'#b48cff']])}</a>
    <a class="box stat" href="#books" style="--c:var(--book)">${art('books')}<span class="ic">${ico('books')}</span><div class="lab"><span>Books</span><span>${(()=>{const s=books.filter(b=>b.r);return s.length?avg(s.map(b=>b.r)).toFixed(2)+'★ avg':''})()}</span></div><div class="num">${fmt(books.filter(b=>b.st!=='toread').length)}</div><div class="sub">${books.filter(b=>b.st==='read').length} read · ${books.filter(b=>b.ur).length} in Urdu</div>
      ${statusBar(Object.keys(BST).map(k=>[BST[k][0],books.filter(b=>b.st===k).length,BST[k][1]]).filter(p=>p[1]))}</a>
    <a class="box stat" href="#stories" style="--c:var(--story)">${art('stories')}<span class="ic">${ico('stories')}</span><div class="lab"><span>Writing</span><span>${works.reduce((s,w)=>s+(w.chn||['']).length,0)} chapters</span></div><div class="num">${wPub.length}</div><div class="sub">${fmt(words)} words written · ${wTime(Math.round(words/230))} to read · ${wPinned().length} pinned</div>
      ${statusBar(WSEC.map(([k,l],i)=>[l,wPub.filter(w=>w.sec===k).length,['var(--story)','var(--s3)','var(--s2)','var(--s6)'][i]]))}</a>
    ${(()=>{const M=D.musicSum;if(!M)return'';const PC=['#3ccf8a','#2fa7d6','#b48cff','#f0c43c','#f06f88','#f08a50','#7be0c0','#d4a062','#9aa6ff','#e07ad0','#66d17a'];
      return `<a class="box stat mstat" href="#music" style="--c:var(--music)">${art('music')}<span class="ic">${ico('music')}</span><div class="lab"><span>Music</span><span>${M.top?'Top now: '+esc(M.top):''}</span></div><div class="num">${fmt(M.songs)}</div><div class="sub">songs · ${fmt(M.artists)} artists${M.lms?`<br><b>${fmt(Math.round(M.lms/3600000))} h</b> listened · ${fmt(M.lplays)} plays since ${M.since}`:''}</div>
      <div class="sbar">${M.lists.map((p,i)=>`<i style="width:${p[1]/M.lists.reduce((s,x)=>s+x[1],0)*100}%;background:${PC[i%PC.length]}" title="${esc(p[0])}: ${p[1]}"></i>`).join('')}</div><div class="small muted" style="margin-top:6px">${M.lists.length} playlists</div></a>`})()}
  </section>
  <div style="margin-top:14px">${wallBot}</div>
  <section class="grid two ovtop" style="margin-top:16px">
    <div class="box"><div class="box-h"><h2>Recent activity</h2><span class="small muted">last 15, across everything</span></div>
      <div class="actscroll">${acts.map((a,i)=>`<div class="act" data-a="${i}" style="--c:${MED[a.k].c}"><span class="k"></span><div class="athumb">${cover(a.t,a.img||'','','mini')}</div><div class="t"><div>${esc(a.t)}</div><div class="small muted">${esc(MED[a.k].name)} · ${esc(a.w)}</div></div><div class="w">${ago(a.d)}</div></div>`).join('')}</div></div>
    <div class="box" id="ov_time"><div class="box-h"><h2>Time spent</h2><button class="btn" id="pickme">🎲 Pick something for me</button></div><div class="box-b tspent"><div class="muted small">Adding it up…</div></div></div>
  </section>
  <div id="ov_more"></div>
  ${favRow('Favorite films','films',ovFavItems('films'))}
  ${favRow('Favorite games','games',ovFavItems('games'))}
  ${favRow('Favorite anime','anime',ovFavItems('anime'))}
  ${favRow('Favorite manga','manga',ovFavItems('manga'))}
  ${favRow('Favorite singers','singers',ovFavItems('singers'))}
  ${showcase()}
  <div id="ov_music"></div>
  <div class="more"><a class="btn" href="#hof">Open the Hall of Fame →</a> <a class="btn" href="#wrapped">See your Wrapped →</a></div></div>
  `;

  document.querySelectorAll('.act').forEach(el=>el.onclick=()=>acts[+el.dataset.a].o());
  bindShowcase();
  {const r=$('.actscroll .act');if(r&&r.offsetHeight)$('.actscroll').style.maxHeight=(r.offsetHeight*3)+'px'}
  startQuotes();
  const qe=$('#qedit');if(qe)qe.onclick=editQuotes;
  overviewExtra();
  ovMusic();
}
const FAVS={};
/* ---------- overview extras: up next, airing, continue the series, time spent, pick for me ---------- */
async function overviewExtra(){
  const box=$('#ov_more');if(!box)return;
  // the overview only needs a small part of the big detail files, kept in data/ov_*.json
  const [oM,oF]=await Promise.all([_MD||loadJ('data/ov_mal.json').then(x=>x||loadJ('data/mal_details.json')),_FD||loadJ('data/ov_film.json').then(x=>x||loadJ('data/film_details.json'))]);
  const OM=oM||{a:{},m:{}},OF=oF||{f:{},col:{}};
  if($('#ov_more')!==box)return;
  const MD=OM;const A=id=>MD.a[id]||{};
  // ---- time spent (manga: 5 min a chapter; books: 50 pages an hour) ----
  const aH=anime.reduce((s,a)=>{const d=A(a.id);const eps=a.st===2?(a.eps||d.n||a.ep):a.ep;return s+(d.dur?eps*d.dur/3600*(1+(a.rw||0)):0)},0);
  const fH=films.filter(f=>f.s==='w').reduce((s,f)=>{const d=OF.f[f.tmdb];return s+(d&&d.rt?d.rt/60*(1+(f.rw||0)):0)},0);
  const gH=games.reduce((s,g)=>s+(g.hrs||0),0);
  const mH=manga.reduce((s,m)=>s+(m.st===2?(m.chs||m.ch):m.ch)*(1+(m.rw||0)),0)*5/60;
  const bH=books.filter(b=>b.st==='read').reduce((s,b)=>s+(+b.p||0),0)/50;
  const uH=((D.musicSum||{}).lms||0)/3600000;
  const wH=[...works,...mediumOnly()].filter(w=>!w.priv).reduce((s,w)=>s+(w.words||0),0)/230/60; // my writing, by time to read
  const dh=(h,note)=>`${fmt(Math.round(h))} h<small>${(h/24).toFixed(1)} days${note?' · '+note:''}</small>`;
  const tb=$('#ov_time .tspent');
  if(tb)tb.innerHTML=`<div style="--c:var(--anime)"><b>${dh(aH)}</b><span>Anime</span></div><div style="--c:var(--manga)"><b>${dh(mH)}</b><span>Manga</span></div><div style="--c:var(--film)"><b>${dh(fH)}</b><span>Films</span></div>
    <div style="--c:var(--game)"><b>${dh(gH)}</b><span>Games</span></div><div style="--c:var(--book)"><b>${dh(bH)}</b><span>Books</span></div><div style="--c:var(--story)"><b>${dh(wH,'time to read')}</b><span>Writing</span></div>${uH?`<div style="--c:var(--music)"><b>${dh(uH,fmt((D.musicSum||{}).lplays||0)+' plays')}</b><span>Music</span></div>`:''}<div style="--c:var(--accent)" class="${uH?'':'tall'}"><b>${dh(aH+mH+fH+gH+bH+uH+wH)}</b><span>Altogether</span></div>
`;
  const pm=$('#pickme');if(pm)pm.onclick=pickForMe;
  // ---- continue the series ----
  const cont=[];const seen=new Set();
  for(const [k,L,key] of [['a',anime,'ra'],['m',manga,'rm']])for(const x of L.filter(x=>x.st===2)){
    for(const [id,rel] of ((MD[k][x.id]||{})[key]||[])){if(rel!=='sequel'||seen.has(k+id))continue;const d=MD[k][id];if(!d||d.x||d.gone)continue;
      const own=L.find(o=>o.id===id);if(own&&own.st!==6)continue;seen.add(k+id);cont.push({k,id,d,from:x,own})}}
  cont.sort((p,q)=>(q.d.sd||'').localeCompare(p.d.sd||''));
  // ---- airing ----
  const air=anime.filter(a=>(a.st===1||a.st===6)&&A(a.id).st==='currently_airing').map(a=>({a,n:nextAir(A(a.id))})).filter(x=>x.n).sort((p,q)=>p.n.t-q.n.t);
  // ---- genres for every medium ----
  // each title counts once, under its main theme: the first genre where the source ranks them (films, books),
  // otherwise its specific theme (Psychological, Mystery, Isekai...) over broad genres like Romance or Action
  // ---- what each title is about: tags grouped into story themes; a title counts once, under its most telling theme ----
  const theme=(L,kind,key,tags)=>{const c={};L.forEach(x=>{const g=mainGenre(kind,key(x),tags(x));c[g]=(c[g]||0)+1});
    const E=Object.entries(c).sort((a,b)=>(a[0]==='Not tagged yet')-(b[0]==='Not tagged yet')||b[1]-a[1]);
    return E};
  const bars=(T,c,sub)=>{const mx=Math.max(1,...T.map(x=>x[1]));return T.length?`<div class="hbars">${T.map(([g,n])=>`<div class="hbar" style="--c:${c}"><span>${esc(g)}</span><div class="tr"><i style="width:${n/mx*100}%"></i></div><span class="mono muted">${n}</span></div>`).join('')}</div>`:'<div class="muted small">Nothing yet.</div>'};
  const cnt=(L,k,names)=>Object.entries(names).map(([v,n])=>[n,L.filter(x=>String(x[k])===v).length]).filter(x=>x[1]).map(([n,v])=>`${v} ${n}`).join(' · ');
  const aL=anime.filter(a=>a.st!==6),mL=manga.filter(m=>m.st!==6),fL=films.filter(f=>f.s==='w'&&!f.tv),gL=games.filter(g=>g.shelf!=='Backlog'&&g.shelf!=='Wish List'),bL=books.filter(b=>b.st!=='toread');
  const G={anime:theme(aL,'anime',a=>a.id,a=>A(a.id).g||a.g),manga:theme(mL,'manga',m=>m.id,m=>(MD.m[m.id]||{}).g||m.g),
    films:theme(fL,'films',f=>f.tmdb||f.u,f=>(OF.f[f.tmdb]||{}).g||[]),games:theme(gL,'games',g=>g.id,g=>g.g||[]),
    books:theme(bL,'books',b=>b.id,b=>((D.bookMeta||{})[b.id]||{}).gg||[])};
  const GS={anime:cnt(aL,'st',{1:'watching',2:'completed',3:'on hold',4:'dropped'}),manga:cnt(mL,'st',{1:'reading',2:'completed',3:'on hold',4:'dropped'}),films:`${fmt(fL.length)} films watched`,
    games:cnt(gL,'shelf',{Played:'played',Playing:'playing',Replaying:'replaying',Retired:'retired'}),books:cnt(bL,'st',{read:'read',reading:'reading',dnf:'not finished',hold:'on hold'})};
  // ---- scores for every medium ----
  const sa=anime.filter(a=>a.sc),sm=manga.filter(m=>m.sc),sf=films.filter(f=>f.s==='w'&&f.r),sg=games.filter(g=>g.r),sb=books.filter(b=>b.r);
  const ten=L=>Array.from({length:10},(_,i)=>L.filter(x=>x.sc===i+1).length);
  const five=(L,steps)=>steps.map(v=>L.filter(x=>x.r===v).length);
  const tabsBox=(id,title,items,note)=>`<div class="box"><div class="box-h"><h3>${title}</h3><div class="mtabs" data-g="${id}">${items.map((it,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}" style="--c:${it.c}">${it.n}</button>`).join('')}</div></div><div class="box-b" id="${id}">${items[0].h}</div>${note?`<div class="small muted" style="padding:0 14px 12px">${note}</div>`:''}</div>`;
  const GI=[['Anime','var(--anime)',bars(G.anime,'var(--anime)',GS.anime)],['Manga','var(--manga)',bars(G.manga,'var(--manga)',GS.manga)],['Films','var(--film)',bars(G.films,'var(--film)',GS.films)],['Games','var(--game)',bars(G.games,'var(--game)',GS.games)],['Books','var(--book)',bars(G.books,'var(--book)',GS.books)],...((D.musicSum||{}).genres&&D.musicSum.genres.length?[['Music','var(--music)',bars(D.musicSum.genres.slice(0,15),'var(--music)')+`<div class="small muted" style="margin-top:6px">Counted by number of songs in my playlists, using each artist's main genre (from Last.fm).</div>`]]:[])].map(([n,c,h])=>({n,c,h}));
  const SI=[['Anime','var(--anime)',`<div class="small muted" style="margin-bottom:6px">${sa.length} scored</div>`+dist(ten(sa),[1,2,3,4,5,6,7,8,9,10],'var(--anime)')],
    ['Manga','var(--manga)',`<div class="small muted" style="margin-bottom:6px">${sm.length} scored</div>`+dist(ten(sm),[1,2,3,4,5,6,7,8,9,10],'var(--manga)')],
    ['Films','var(--film)',`<div class="small muted" style="margin-bottom:6px">${sf.length} rated</div>`+dist(five(sf,[.5,1,1.5,2,2.5,3,3.5,4,4.5,5]),['½','1','','2','','3','','4','','5'],'var(--film)')],
    ['Games','var(--game)',`<div class="small muted" style="margin-bottom:6px">${sg.length} rated</div>`+dist(five(sg,[1,2,3,4,5]),[1,2,3,4,5],'var(--game)')],
    ['Books','var(--book)',`<div class="small muted" style="margin-bottom:6px">${sb.length} rated</div>`+dist(five(sb,[1,2,3,4,5]),[1,2,3,4,5],'var(--book)')]].map(([n,c,h])=>({n,c,h}));
  const ctile=(c,i)=>`<button type="button" class="reltile" data-ci="${i}" style="--c:${c.k==='a'?'var(--anime)':'var(--manga)'}">${cover(c.d.t,c.d.img?`https://cdn.myanimelist.net/images/${c.k==='a'?'anime':'manga'}/${c.d.img}.jpg`:'','')}<span class="rl">${esc(TYN[c.d.ty]||'')}${c.d.sd?' · '+c.d.sd.slice(0,4):''}</span><span class="rn">${esc(c.d.t)}</span><span class="rs">after ${esc(c.from.t)}</span></button>`;
  box.innerHTML=`
  ${cont.length?`<section class="box" style="margin-top:16px"><div class="box-h" style="border-top:3px solid var(--anime)"><h2>Continue the series</h2><span class="small muted">${cont.length} sequels you haven't started · scroll →</span></div><div class="box-b"><div class="hslide">${cont.map(ctile).join('')}</div></div></section>`:''}
  <section class="ovgrid" style="margin-top:16px">
    ${tabsBox('ov_sc','Scores',SI)}${tabsBox('ov_gen','Top genres',GI,'Each title counts once, under what its story is mainly about. Seasons, films and specials count separately.')}
    <div class="box ovair"><div class="box-h"><h3>Airing</h3><span class="small muted">in your time</span></div><div class="box-b unl">${air.length?air.map(({a,n},i)=>`<div class="unx" data-ai="${i}"><div class="ut">${cover(a.t,a.img||'','')}</div><div class="ui"><div class="un">${esc(a.t)}</div><div class="us">${esc(n.when)} · <b>${esc(n.in)}</b>${a.st===6?' · plan to watch':''}</div></div></div>`).join(''):'<div class="muted small">None of the shows you\'re watching are airing right now.</div>'}</div></div>
  </section>`;
  box.querySelectorAll('.mtabs').forEach(t=>t.querySelectorAll('button').forEach(b=>b.onclick=()=>{t.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const L=t.dataset.g==='ov_gen'?GI:SI;$('#'+t.dataset.g).innerHTML=L[+b.dataset.i].h}));
  box.querySelectorAll('[data-ai]').forEach(el=>el.onclick=()=>openAnime(air[+el.dataset.ai].a));
  const openC=c=>{if(c.own)return (c.k==='a'?openAnime:openManga)(c.own);const kind=c.k==='a'?'anime':'manga';loadSyn().then(MS=>openExt(kind,{malId:c.id,t:c.d.t,y:(c.d.sd||'').slice(0,4),img:c.d.img?`https://cdn.myanimelist.net/images/${kind}/${c.d.img}.jpg`:'',meta:[TYN[c.d.ty]||'',c.d.n?c.d.n+(c.k==='a'?' eps':' ch'):'',c.d.mal?'MAL '+c.d.mal:'',`sequel to ${c.from.t}`].filter(Boolean).join(' · '),sum:MS[c.k][c.id]||'',url:`https://myanimelist.net/${kind}/${c.id}`}))};
  box.querySelectorAll('[data-ci]').forEach(el=>el.onclick=()=>openC(cont[+el.dataset.ci]));
}
function pickForMe(){
  modal('overview','Pick something for me',`<div style="grid-column:1/-1"><div class="eform">
    ${fld('pk_k','From','anime','select:anime=Anime (plan to watch)|manga=Manga (plan to read)|films=Films (watchlist)|games=Games (backlog and wish list)|books=Books (want to read)')}
    ${fld('pk_len','Length','any','select:any=Any length|short=Short (a film, or 13 episodes or fewer, or under 15 hours)|long=Long')}
    ${fld('pk_g','Genre (optional)','','text','placeholder="e.g. Romance, Horror"')}
  </div><div style="margin-top:12px"><button class="btn pri" id="pk_go">🎲 Pick</button></div><div id="pk_out" style="margin-top:16px"></div></div>`);
  const go=()=>{const k=gv('pk_k'),len=gv('pk_len'),g=gv('pk_g').trim().toLowerCase();
    const MD=_MD||{a:{},m:{}},FD=_FD||{f:{}};
    let L=k==='anime'?anime.filter(a=>a.st===6):k==='manga'?manga.filter(m=>m.st===6):k==='films'?films.filter(f=>f.s==='l'):k==='games'?games.filter(x=>x.shelf==='Backlog'||x.shelf==='Wish List'):books.filter(b=>b.st==='toread');
    const short=x=>k==='anime'?((x.eps||(MD.a[x.id]||{}).n||99)<=13):k==='manga'?((x.chs||999)<=60):k==='films'?true:k==='games'?((x.avg||99)<15):(+x.p||999)<300;
    if(len==='short')L=L.filter(short);if(len==='long')L=L.filter(x=>!short(x));
    if(g)L=L.filter(x=>((x.g||[]).join(' ')+' '+((FD.f[x.tmdb]||{}).g||[]).join(' ')+' '+(x.sh||[]).join(' ')).toLowerCase().includes(g));
    if(!L.length){$('#pk_out').innerHTML='<div class="muted">Nothing matches. Try a different length or genre.</div>';return}
    const x=L[Math.floor(Math.random()*L.length)];
    $('#pk_out').innerHTML=`<div class="pick" id="pk_x"><div class="pc">${cover(x.t,x.img||'','')}</div><div><div class="un" style="font-size:17px;font-weight:700">${esc(x.t)}</div><div class="us muted small" style="margin-top:4px">${L.length} to choose from · tap to open</div></div></div><button class="btn" id="pk_again" style="margin-top:10px">Pick again</button>`;
    $('#pk_x').onclick=()=>({anime:openAnime,manga:openManga,films:openFilm,games:openGame,books:openBook})[k](x);$('#pk_again').onclick=go};
  $('#pk_go').onclick=go;
}
function favRow(title,k,items){
  FAVS[k]=items;
  setTimeout(()=>document.querySelectorAll(`[data-fk="${k}"]`).forEach(el=>el.onclick=()=>{if(Date.now()-(window.__favDragEnd||0)<500)return;items[+el.dataset.i].o()}));
  setTimeout(()=>{document.querySelectorAll(`[data-fadd="${k}"]`).forEach(el=>el.onclick=()=>addOvFav(k));bindFavDrag(k);document.querySelectorAll(`[data-fk="${k}"] [data-fdel]`).forEach(el=>el.onclick=e=>{e.stopPropagation();delOvFav(k,+el.dataset.fdel,el)})});
  if(!items.length&&!ED.on)return'';
  return `<section class="box" style="margin-top:16px"><div class="box-h" style="border-top:3px solid ${MED[k].c}"><h2>${esc(title)}</h2><a class="link small" href="#${k==='singers'?'music':k}">View all</a></div><div class="box-b"><div class="grid favs">${items.map((it,i)=>`<div class="card" data-fk="${k}" data-i="${i}">${cover(it.t,it.img,(it.b?`<span class="badge">${esc(it.b)}</span>`:'')+(it.x||'')+(ED.on&&it.fi!=null?`<button type="button" class="favx" data-fdel="${it.fi}" title="Take off favourites" aria-label="Remove">✕</button><span class="favh" data-fdrag="${k}" title="Drag to reorder" aria-label="Drag to reorder">⠿</span>`:''))}<div class="meta"><div class="tt">${esc(it.t)}</div>${it.line||''}<div class="ss"><span>${esc(it.sub)}</span></div></div></div>`).join('')}${ED.on?`<button type="button" class="favadd" data-fadd="${k}" style="--c:${MED[k].c}" aria-label="Add a favourite"><span>+</span><small>Add</small></button>`:''}</div></div></section>`;
}


/* main genre: what a title is mainly about. Your own pick (data/themes.json) wins; otherwise its tags decide.
   Anime and manga: the most telling tag wins (Isekai over Action over Romance...); setting and fan-service tags never decide. */
const GW={Isekai:['Isekai',10],Reincarnation:['Isekai',9],Villainess:['Isekai',9],Sports:['Sports',10],'Team Sports':['Sports',10],'Combat Sports':['Sports',10],Racing:['Sports',10],
  Music:['Music',9],'Idols (Female)':['Music',9],'Idols (Male)':['Music',9],'Performing Arts':['Music',8],Mecha:['Sci-Fi',8],Psychological:['Psychological',8],'High Stakes Game':['Psychological',7.5],
  Horror:['Horror',7.6],Mystery:['Mystery',7],Detective:['Mystery',7],Military:['Military',6.5],'Video Game':['Gaming',6.5],'Strategy Game':['Gaming',6],Samurai:['Action',5],
  'Sci-Fi':['Sci-Fi',6],Space:['Sci-Fi',6],'Time Travel':['Sci-Fi',3.7],Suspense:['Mystery',5.5],'Organized Crime':['Action',5.5],Survival:['Action',5.2],Action:['Action',5],'Martial Arts':['Action',5],'Super Power':['Action',5],
  Romance:['Romance',4.5],'Love Polygon':['Romance',4.5],'Love Status Quo':['Romance',4.5],Harem:['Romance',4.5],'Reverse Harem':['Romance',4.5],'Boys Love':['Romance',4.5],'Girls Love':['Romance',4.5],
  Fantasy:['Fantasy',4],Mythology:['Fantasy',4],'Urban Fantasy':['Fantasy',4],'Mahou Shoujo':['Fantasy',4],Supernatural:['Fantasy',3.6],Vampire:['Fantasy',3.6],Adventure:['Fantasy',3.5],
  Drama:['Drama',4.6],Medical:['Drama',4.6],'Slice of Life':['Slice of Life',2.8],Iyashikei:['Slice of Life',2.8],CGDCT:['Slice of Life',2.8],Gourmet:['Slice of Life',2.8],Childcare:['Slice of Life',2.8],Workplace:['Slice of Life',2.5],
  Comedy:['Comedy',2],Parody:['Comedy',6.2],'Gag Humor':['Comedy',6.2]};
const GORDER={films:[['Horror',['Horror']],['Documentary',['Documentary']],['War',['War']],['Western',['Western']],['Crime',['Crime']],['Thriller',['Thriller','Mystery']],['Sci-Fi',['Science Fiction']],['Romance',['Romance']],['Fantasy',['Fantasy']],['Music',['Music']],['Action',['Action']],['Adventure',['Adventure']],['Comedy',['Comedy']],['Drama',['Drama']]],
  games:[['Shooter',['Shooter']],['RPG',['Role-playing (RPG)']],['Fighting',['Fighting']],['Brawler',["Hack and slash/Beat 'em up"]],['Racing',['Racing']],['Sports',['Sport']],['Strategy',['Strategy','Tactical','Turn-based strategy (TBS)','Real Time Strategy (RTS)']],['Puzzle',['Puzzle','Quiz/Trivia']],['Platformer',['Platform']],['Simulation',['Simulator']],['Music',['Music']],['Adventure',['Adventure','Point-and-click']]],
  books:[['Horror',['Horror']],['Thriller',['Mystery','Thriller','Crime','Suspense']],['Romance',['Romance']],['Fantasy',['Fantasy','Magic','High Fantasy','Supernatural','Paranormal']],['Sci-Fi',['Science Fiction','Dystopia']],['Psychology',['Psychology']],['Philosophy',['Philosophy']],['Spirituality',['Spirituality','Islam','Religion','Faith','Christian']],['Self-help',['Self Help','Personal Development','Productivity']],['Biography',['Biography','Memoir','Autobiography','Biography Memoir']],['Poetry',['Poetry']],['Children',['Childrens','Middle Grade','Picture Books']],['Adventure',['Adventure']],['Contemporary',['Contemporary','Realistic Fiction','Literary Fiction','Short Stories']]]};
const BOOKMETA=new Set(['Fiction','Nonfiction','Classics','Young Adult','Novels','Literature','Audiobook','Book Club','Manga','Light Novel','Japanese Literature','Russian Literature','Turkish Literature','Pakistan','India','Japan','Scotland','Russia','Turkish','Love','Family','School','Science','Inspirational','Adult','Adult Fiction','Middle Grade','Literary Fiction','Football','Humor','Contemporary']);
const BOOKNAME={Childrens:"Children's",'Self Help':'Self-help','Science Fiction Fantasy':'Science Fiction'};
const GLIST={anime:[...new Set(Object.values(GW).map(x=>x[0]))],films:GORDER.films.map(x=>x[0]),games:GORDER.games.map(x=>x[0]),books:[...GORDER.books.map(x=>x[0]),'Nonfiction','Fiction']};GLIST.manga=GLIST.anime;GLIST.books=[...new Set(Object.values(D.bookMeta||{}).flatMap(v=>(v.gg||[]).filter(t=>!BOOKMETA.has(t)).map(t=>BOOKNAME[t]||t)))].sort();
function mainGenre(kind,key,tags){
  const own=(D.themes||{})[kind[0]+':'+key];if(own)return own;
  tags=tags||[];if(!tags.length)return 'Not tagged yet';
  if(kind==='anime'||kind==='manga'){let best=null;tags.forEach(t=>{const w=GW[t];if(w&&(!best||w[1]>best[1]))best=w});return best?best[0]:'Comedy'}
  if(kind==='books'){const g=tags.find(t=>!BOOKMETA.has(t));return g?(BOOKNAME[g]||g):(tags.includes('Nonfiction')?'Nonfiction':'Fiction')}
  for(const [cat,ts] of GORDER[kind])if(tags.some(t=>ts.includes(t)))return cat;
  return kind==='books'?(tags.includes('Nonfiction')?'Nonfiction':'Fiction'):'Other';
}
/* a "Main genre" row in a title's info; while editing, tap ✎ to pick it yourself */
function genreRow(kind,key,tags){
  const kv=$('#modal .kv');if(!kv||$('#modal [data-gen]'))return;
  const g=mainGenre(kind,key,tags),mine=!!(D.themes||{})[kind[0]+':'+key];
  kv.insertAdjacentHTML('beforeend',`<div>Main genre</div><div data-gen="1">${esc(g)}${mine?' <span class="muted small">(your pick)</span>':''}${ED.on?` <button type="button" class="btn genbtn" title="Choose the main genre">✎</button>`:''}</div>`);
  const b=$('#modal .genbtn');if(!b)return;
  b.onclick=()=>{const cell=$('#modal [data-gen]');cell.innerHTML=`<select id="gen_s">${['',...GLIST[kind]].map(x=>`<option value="${esc(x)}" ${x===(mine?g:'')?'selected':''}>${x?esc(x):'Decide from its tags'}</option>`).join('')}</select> <button type="button" class="btn pri" id="gen_ok">Save</button>`;
    $('#gen_ok').onclick=async()=>{const v=$('#gen_s').value;toast('Saving…');
      try{let cur;try{cur=await ghLoad('data/themes.json')}catch(e){cur={}}const k=kind[0]+':'+key;if(v)cur[k]=v;else delete cur[k];
        await ghSave('data/themes.json',cur,'Main genre for '+key);D.themes=cur;cell.innerHTML=`${esc(mainGenre(kind,key,tags))}${v?' <span class="muted small">(your pick)</span>':''}`;toast('Saved.')}
      catch(e){toast('Not saved: '+e.message,true)}}};
}

/* overview favourites: their own list (data/ovfavs.json), separate from the profile favourites shown in the Hall of Fame */
function ovFavList(k){
  const O=D.ovFavs&&D.ovFavs[k];if(O)return O;
  if(k==='singers')return [];
  if(k==='films')return D.lbFavUris.map(u=>filmUri[u]).filter(Boolean).map(f=>({t:f.t,y:f.y,img:f.img||''}));
  if(k==='games')return D.gvFav.map(n=>({t:n}));
  return (D.hof.malFavs[k]||[]).map(([id,t,sub])=>({id,t,sub}));
}
function ovFavItems(k){
  return ovFavList(k).map((x,fi)=>{
    if(k==='singers')return {fi,t:x.t,img:x.img||'',sub:x.sub||'Singer',o:()=>openArtistAny(x)};
    if(k==='films'){const f=x.tv?films.concat(seriesOwn).find(o=>String(o.tv)===String(x.tv)):filmByKey[norm(x.t)+'|'+x.y]||films.find(o=>x.tmdb&&o.tmdb===x.tmdb);
      return f?{fi,t:f.t,img:f.img||f.tvimg||x.img||'',sub:f.tv?'Series':f.y,b:f.r?f.r+'★':'',o:()=>openFilm(f)}:{fi,t:x.t,img:x.img||'',sub:x.tv?'Series':x.y||'',o:()=>window.open(x.url||OUT.films(x.t),'_blank','noopener')}}
    if(k==='games'){const g=games.find(o=>o.id===x.id)||games.find(o=>o.t===x.t);
      return g?{fi,t:g.t,img:g.img||'',sub:g.pf[0]||'',b:g.r?g.r+'/5':'',x:gDlcStack(g),line:gDlcLine(g),o:()=>openGame(g)}:{fi,t:x.t,img:x.img||'',sub:x.y||'',o:()=>window.open(x.url||OUT.games(x.t),'_blank','noopener')}}
    const L=k==='anime'?anime:manga,o=L.find(y=>y.id===x.id);
    return o?{fi,t:o.t,img:o.img,sub:x.sub||[o.type,o.y].filter(Boolean).join(' · '),b:o.sc?String(o.sc):'',o:()=>(k==='anime'?openAnime:openManga)(o)}:{fi,t:x.t,img:x.img||'',sub:x.sub||'',o:()=>window.open(`https://myanimelist.net/${k}/${x.id}`,'_blank','noopener')}});
}
async function saveOvFavs(k,list,msg){
  toast('Saving…');
  try{let cur;try{cur=await ghLoad('data/ovfavs.json')}catch(e){cur={}}
    ['films','games','anime','manga','singers'].forEach(x=>{if(!cur[x])cur[x]=ovFavList(x)});cur[k]=list;
    await ghSave('data/ovfavs.json',cur,msg);D.ovFavs=cur;toast('Saved.');refreshFavRow(k);return true}
  catch(e){toast('Not saved: '+e.message,true);return false}
}
/* reorder favourites: drag a card with the mouse, or press and hold it on a phone (the ⠿ grip starts at once) */
function bindFavDrag(k){
  document.querySelectorAll(`[data-fk="${k}"]`).forEach(card=>{
    if(card.__drag)return;card.__drag=1;
    card.querySelectorAll('img').forEach(im=>im.draggable=false);
    card.addEventListener('dragstart',e=>e.preventDefault());
    card.addEventListener('pointerdown',e=>{
      if(!ED.on||e.button>0||e.target.closest('.favx'))return;
      const grip=!!e.target.closest('.favh'),touch=e.pointerType!=='mouse';
      const sx=e.clientX,sy=e.clientY;let started=false,timer=null,lx=sx,ly=sy,ghost,dx,dy,grid=card.parentElement;
      const begin=()=>{started=true;const r=card.getBoundingClientRect();dx=lx-r.left;dy=ly-r.top;
        ghost=card.cloneNode(true);ghost.removeAttribute('data-fk');ghost.className+=' favghost';Object.assign(ghost.style,{width:r.width+'px',left:r.left+'px',top:r.top+'px'});document.body.appendChild(ghost);
        card.classList.add('favdragging');document.body.classList.add('dragging');if(navigator.vibrate&&touch)navigator.vibrate(15)};
      const block=ev=>{if(started||grip)ev.preventDefault()};
      const move=ev=>{lx=ev.clientX;ly=ev.clientY;
        if(!started){const d=Math.hypot(lx-sx,ly-sy);
          if(grip||!touch){if(d>6)begin();else return}
          else{if(d>10){cleanup();}return}}
        ev.preventDefault();
        ghost.style.left=(lx-dx)+'px';ghost.style.top=(ly-dy)+'px';
        const over=[...grid.querySelectorAll('.card[data-fk]')].find(c=>{if(c===card)return false;const b=c.getBoundingClientRect();return lx>b.left&&lx<b.right&&ly>b.top&&ly<b.bottom});
        if(over){const b=over.getBoundingClientRect();grid.insertBefore(card,lx<b.left+b.width/2?over:over.nextSibling);const add=grid.querySelector('.favadd');if(add)grid.appendChild(add)}};
      const cleanup=()=>{clearTimeout(timer);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);window.removeEventListener('touchmove',block)};
      const up=()=>{cleanup();if(!started)return;
        ghost.remove();card.classList.remove('favdragging');document.body.classList.remove('dragging');window.__favDragEnd=Date.now();
        const order=[...grid.querySelectorAll('.card[data-fk]')].map(c=>+c.dataset.i);
        if(order.some((v,i)=>v!==i)){const L=ovFavList(k);saveOvFavs(k,order.map(i=>L[i]),'Reorder overview favourites')}};
      if(touch&&!grip)timer=setTimeout(begin,350);
      if(grip)e.preventDefault();
      window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);window.addEventListener('touchmove',block,{passive:false});
    });
    card.addEventListener('click',e=>{if(Date.now()-(window.__favDragEnd||0)<600){e.stopImmediatePropagation();e.preventDefault()}},true);
    card.addEventListener('contextmenu',e=>{if(card.classList.contains('favdragging'))e.preventDefault()});
  });
}
const FAVT={films:'Favorite films',games:'Favorite games',anime:'Favorite anime',manga:'Favorite manga',singers:'Favorite singers'};
function refreshFavRow(k){
  const el=document.querySelector(`[data-fk="${k}"],[data-fadd="${k}"]`),sec=el&&el.closest('section');
  if(!sec||route!=='overview')return;
  const y=window.scrollY,tmp=document.createElement('div');tmp.innerHTML=favRow(FAVT[k],k,ovFavItems(k));
  if(tmp.firstElementChild)sec.replaceWith(tmp.firstElementChild);else sec.remove();window.scrollTo(0,y);
}
function delOvFav(k,i,el){
  if(el.dataset.sure!=='1'){el.dataset.sure='1';el.textContent='Remove?';el.classList.add('sure');setTimeout(()=>{if(el.isConnected){el.dataset.sure='';el.textContent='✕';el.classList.remove('sure')}},3000);return}
  const L=ovFavList(k).slice(),x=L.splice(i,1)[0];saveOvFavs(k,L,'Take '+(x&&x.t||'a favourite')+' off the overview');
}
function addOvFav(k){
  if(k==='singers'){const have=ovFavList(k);return mSearchModal('artist','Add a favourite singer',x=>{if(have.some(h=>h.id===x.id))return toast('Already in your favourites.');saveOvFavs(k,[...have,{id:x.id,t:x.t,img:x.img||''}],'Add '+x.t+' to favourite singers').then(ok=>{if(ok)closeM()})})}
  const name={films:'film or series',games:'game',anime:'anime',manga:'manga'}[k];
  modal(k,'Add a favourite',`<div style="grid-column:1/-1"><h2>Add a favourite ${esc(name)}</h2>
  <form id="fv_f" style="display:flex;margin-top:12px"><input id="fv_q" placeholder="Search for a ${esc(name)}" style="flex:1;border:1px solid var(--line2);padding:10px 12px;background:var(--panel);outline:none"><button class="btn pri" style="border-radius:0">Search</button></form>
  <div id="fv_res" style="margin-top:12px"><div class="small muted">Your own ${k==='films'?'films and series':k} show first, then everything else.</div></div></div>`);
  const have=ovFavList(k);
  const pick=async x=>{if(have.some(h=>(x.id!=null&&h.id===x.id)||(x.tv&&String(h.tv)===String(x.tv))||(!x.id&&!x.tv&&norm(h.t)===norm(x.t)&&String(h.y||'')===String(x.y||''))))return toast('Already in your favourites.');
    if(await saveOvFavs(k,[...have,x],'Add '+x.t+' to overview favourites'))closeM()};
  const go=async()=>{const q=gv('fv_q');if(!q)return;const box=$('#fv_res');
    const n=norm(q),W=n.split(' '),m=s=>W.every(w=>s.includes(w));
    const mine=(k==='films'?films.concat(seriesOwn):k==='games'?games:k==='anime'?anime:manga).filter(x=>m(x.n)).slice(0,12)
      .map(x=>k==='films'?(x.tv?{t:x.t,y:x.y,tv:x.tv,img:x.img||x.tvimg||''}:{t:x.t,y:x.y,img:x.img||''}):k==='games'?{t:x.t,id:x.id,img:x.img||''}:{id:x.id,t:x.t,img:x.img||''});
    const tile=(x,i,src)=>`<button type="button" class="ptile" data-fv="${src}:${i}">${cover(x.t,x.img||'','')}<span class="pn">${esc(x.t)}</span><span class="ps">${esc([x.tv?'Series':'',x.y||'',src==='m'?'in your list':''].filter(Boolean).join(' · '))}</span></button>`;
    box.innerHTML=`${mine.length?`<div class="small muted" style="margin-bottom:6px">In your list</div><div class="pgrid">${mine.map((x,i)=>tile(x,i,'m')).join('')}</div>`:''}<div id="fv_ext" style="margin-top:14px"><div class="muted small"><span class="spin"></span>Searching everywhere…</div></div>`;
    const bind=(L,src)=>box.querySelectorAll(`[data-fv^="${src}:"]`).forEach(b=>b.onclick=()=>pick(L[+b.dataset.fv.split(':')[1]]));
    bind(mine,'m');
    let ext=[];try{const r=await viaApi(k,q);ext=(r||[]).map(x=>k==='films'?(x.tv?{t:x.t,y:x.y,tv:x.tv,img:x.img||'',url:x.url}:{t:x.t,y:x.y,img:x.img||'',url:x.url}):k==='games'?{t:x.t,y:x.y,img:x.img||'',url:x.url}:{id:x.malId,t:x.t,img:x.img||'',sub:[x.meta.split(' · ')[0],x.y].filter(Boolean).join(' · ')}).filter(x=>k==='games'||k==='films'||x.id)}catch(e){}
    const ex=$('#fv_ext');if(!ex)return;
    ex.innerHTML=ext.length?`<div class="small muted" style="margin-bottom:6px">Everywhere</div><div class="pgrid">${ext.slice(0,16).map((x,i)=>tile(x,i,'e')).join('')}</div>`:(mine.length?'':'<div class="muted small">Nothing found. Try another spelling.</div>');
    bind(ext,'e')};
  $('#fv_f').onsubmit=e=>{e.preventDefault();go()};$('#fv_q').focus();
}

/* ---------- manga ---------- */
const MST={1:['Reading','var(--s1)'],2:['Completed','var(--s2)'],3:['On-Hold','var(--s3)'],4:['Dropped','var(--s4)'],6:['Plan to Read','var(--s6)']};
const MTAGS=D.mangaTags||{};
const XMANGA=x=>({tags:x.note||'',id:x.id,t:x.t,alt:x.alt||'',st:x.st||6,sc:x.sc||0,ch:x.ch||0,chs:x.chs||0,vol:x.vol||0,vols:x.vols||0,type:x.ty||'Novel',img:x.img||'',y:x.y||0,g:x.g||[],mal:0,rw:x.rw||0,rwing:0,up:x.up||0,n:norm(x.t+' '+(x.alt||'')+' '+(x.en||'')),local:1,au:x.au||'',jt:x.jt||'',d:x.d||''});
const manga=D.manga.map(m=>({tags:MTAGS[m[0]]||'',id:m[0],t:m[1],alt:m[2],st:m[3],sc:m[4],ch:m[5],chs:m[6],vol:m[7],vols:m[8],type:m[9],img:MIRM.has(m[0])?`covers/m/${m[0]}.jpg`:/^http/.test(m[10]||'')?m[10]:m[10]?`https://cdn.myanimelist.net/images/manga/${m[10]}.jpg`:'',y:m[11],g:m[12].map(i=>D.mangaGenres[i]),mal:m[13],rw:m[14]||0,rwt:m[17]||0,rwing:m[15]||0,up:m[16]||0,n:norm(m[1]+' '+m[2])}));
(D.mangaExtra||[]).forEach(x=>manga.push(XMANGA(x)));
malApplyQ();
function rManga(){
  const sc=manga.filter(m=>m.sc>0);
  const types=[...new Set(manga.map(m=>m.type))].sort();
  listPage({key:'manga',title:'Manga list',sub:`From MyAnimeList · updated ${fdate(D.generated)}`,
    bst:()=>[[fmt(manga.length),'entries'],[fmt(manga.reduce((s,m)=>s+m.ch,0)),'chapters read'],[fmt(manga.reduce((s,m)=>s+m.rw,0)),'rereads'],[avg(sc.map(m=>m.sc)).toFixed(2),'mean score']],
    items:()=>manga,
    tabs:[['1','Reading',m=>m.st===1],['2','Completed',m=>m.st===2],['3','On-Hold',m=>m.st===3],['4','Dropped',m=>m.st===4],['6','Plan to Read',m=>m.st===6],['rw','Reread',m=>m.rw>0||m.rwing]],
    sorts:[['score','Your score'],['mal','MAL score'],['title','Title'],['year','Year (newest)'],['ch','Chapters read']],
    extra:S=>`<select id="ltype" aria-label="Type"><option value="">All types</option>${types.map(t=>`<option ${S.type===t?'selected':''}>${esc(t)}</option>`).join('')}</select>`,
    bindExtra:(S,body)=>{$('#ltype').onchange=e=>{S.type=e.target.value;body()}},
    xfilter:(m,S)=>!S.type||m.type===S.type,
    sorter:k=>({score:(a,b)=>b.sc-a.sc||b.mal-a.mal,mal:(a,b)=>b.mal-a.mal,title:cmpT,year:(a,b)=>b.y-a.y,ch:(a,b)=>b.ch-a.ch})[k],
    card:(m,i)=>`<div class="card" data-i="${i}">${cover(m.t,m.img,(m.sc?`<span class="badge">${m.sc}</span>`:'')+`<span class="sline" style="--sc:${MST[m.st][1]}"></span>`)}<div class="meta"><div class="tt">${esc(m.t)}</div><div class="ss"><span>${esc(m.type)}${m.y?' · '+m.y:''}</span><span>${m.ch?m.ch+' ch':''}</span></div></div></div>`,
    thead:'<th style="width:5px;padding:0"></th><th class="hm">#</th><th></th><th>Title</th><th style="text-align:center">Score</th><th class="hm" style="text-align:center">Type</th><th style="text-align:center">Chapters</th><th class="hm" style="text-align:center">MAL</th>',
    row:(m,i)=>`<tr data-i="${i}"><td class="st" style="--sc:${MST[m.st][1]}"></td><td class="num hm">${i+1}</td><td style="width:54px">${cover(m.t,m.img,'','mini')}</td><td><div class="ti">${esc(m.t)}</div>${m.alt?`<div class="alt">${esc(m.alt)}</div>`:''}</td><td class="sc">${m.sc||'<span class="muted">–</span>'}</td><td class="c hm">${esc(m.type)}</td><td class="c mono small">${m.ch}<span class="muted">/${m.chs||'?'}</span></td><td class="c mono small hm">${m.mal?m.mal.toFixed(2):'–'}</td></tr>`,
    open:openManga});
}
/* ---------- connections: sequels, prequels, films, OVAs, series ---------- */
let _MD=null,_FD=null;
// a title's page only needs its own franchise: load that small file (data/mal/g/*.json), not the whole 3 MB file
let _MI=null;const _MP={a:{},m:{}},_MG={};
async function mdFor(k,id){if(_MD)return _MD;
  if(!_MI)_MI=loadJ('data/mal/idx.json').catch(()=>null);const I=await _MI;
  const g=I&&I[k]&&I[k][id];
  if(!g){_MD=await loadJ('data/mal_details.json')||{a:{},m:{}};return _MD}
  if(!_MG[g])_MG[g]=loadJ(`data/mal/g/${g}.json`).catch(()=>null).then(o=>{if(o){Object.assign(_MP.a,o.a||{});Object.assign(_MP.m,o.m||{})}return o});
  if(!(await _MG[g])){_MD=await loadJ('data/mal_details.json')||{a:{},m:{}};return _MD}
  return _MP}
const loadJ=(p)=>fetch(p,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null);
const RELN={sequel:'Sequel',prequel:'Prequel',side_story:'Side story',parent_story:'Main story',alternative_version:'Alternative version',alternative_setting:'Alternative setting',spin_off:'Spin-off',summary:'Recap',full_story:'Full story',other:'Other',character:'Same characters',adaptation:'Adaptation'};
const RELO=['prequel','sequel','parent_story','side_story','full_story','summary','alternative_version','alternative_setting','spin_off','adaptation','other','character'];
const TYN={tv:'TV',movie:'Film',ova:'OVA',ona:'ONA',special:'Special',music:'Music',tv_special:'TV special',cm:'CM',pv:'PV',manga:'Manga',light_novel:'Light novel',novel:'Novel',one_shot:'One-shot',manhwa:'Manhwa',manhua:'Manhua',doujinshi:'Doujin'};
const hm=min=>{min=Math.round(min);if(!min)return'';const h=Math.floor(min/60),m=min%60;return h?`${h} h${m?' '+m+' min':''}`:`${m} min`};
function relTile(k,id,rel,d){
  const own=(k==='a'?anime:manga).find(x=>x.id===+id);
  const img=own?own.img:(d.img?(d.mi?`covers/r/${k}_${d.img.replace(/\//g,'_')}.jpg`:`https://cdn.myanimelist.net/images/${k==='a'?'anime':'manga'}/${d.img}.jpg`):'');
  const st=own?(k==='a'?AST:MST)[own.st]:null;
  return `<button type="button" class="reltile" data-rk="${k}" data-rid="${id}" title="${esc(own?own.t:d.t)}">${cover(own?own.t:d.t,img,own&&own.sc?`<span class="badge">${own.sc}</span>`:'')}<span class="rl">${esc(RELN[rel]||rel)}${d.ty?` · ${esc(TYN[d.ty]||d.ty.toUpperCase())}`:''}</span><span class="rn">${esc(own?own.t:d.t)}</span><span class="rs" style="color:${st?st[1]:'var(--ink3)'}">${st?esc(st[0]):'Not in your list'}</span></button>`;
}
function bindRel(det){
  document.querySelectorAll('#m_x [data-rk]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.rk,id=+b.dataset.rid,own=(k==='a'?anime:manga).find(x=>x.id===id);
    if(own)return (k==='a'?openAnime:openManga)(own);
    const d=det[k][id]||{t:b.getAttribute('title')||''};const kind=k==='a'?'anime':'manga';
    openExt(kind,{malId:id,t:d.t,alt:d.jt||'',y:(d.sd||'').slice(0,4),sum:(_MS&&_MS[k][id])||'',img:d.img?`https://cdn.myanimelist.net/images/${kind}/${d.img}.jpg`:'',meta:[TYN[d.ty]||'',d.n?d.n+(k==='a'?' eps':' ch'):'',k==='a'&&d.dur?hm(d.dur/60)+' each':'',d.mal?'MAL '+d.mal:'',(d.stu||d.au||[]).join(', ')].filter(Boolean).join(' · '),url:`https://myanimelist.net/${kind}/${id}`});
  });
}
async function malExtra(k,x){
  const box=$('#m_x');if(!box)return;
  const det=await mdFor(k,x.id);
  if(!$('#m_x')||$('#m_x')!==box)return;
  const me=det[k][x.id];
  if(!me){box.innerHTML=`<div class="small muted" style="margin-top:10px">Episode length and related entries for this one arrive with the next update.</div>`;return}
  const ok=(kk,id)=>{const d=det[kk][id];return d&&!d.x&&!d.gone};
  const ok2k=k==='a'?'m':'a',stub={};(me.ad||[]).forEach(r=>{if(!det[ok2k][r[0]])stub[ok2k+r[0]]={t:r[2]||'',ty:''}});
  const okr=(kk,id)=>ok(kk,id)||(!det[kk][id]&&!!stub[kk+id]);
  let h='',lenH='';
  // length
  if(k==='a'&&me.dur){const per=me.dur/60,eps=me.n||x.eps||0,film=me.ty==='movie'||eps===1;
    const mine=(x.st===2?(x.eps||eps):x.ep)*per*(1+(x.rw||0));
    lenH=`<div class="kv" style="margin-top:0"><div>Length</div><div>${film?hm(per):`${hm(per)} per episode${eps?` · ${hm(per*eps)} in total`:''}`}</div>${mine>0?`<div>Your time</div><div>about ${hm(mine)}${x.rw?' including rewatches':''}</div>`:''}</div>`}
  // direct relations
  const ok2=k==='a'?'m':'a';const cross=(me.ad||[]).map(r=>[ok2,r[0],r[1]==='adaptation'?'adaptation':(r[1]||'other')]);
  const rels=[...(me.ra||[]).map(r=>['a',r[0],r[1]]),...(me.rm||[]).map(r=>['m',r[0],r[1]]),...cross].filter((r,i,A)=>okr(r[0],r[1])&&A.findIndex(z=>z[0]===r[0]&&z[1]===r[1])===i)
    .sort((p,q)=>(p[0]===k?0:1)-(q[0]===k?0:1)||RELO.indexOf(p[2])-RELO.indexOf(q[2]));
  if(rels.length)h+=`<div class="sect" style="--c:${k==='a'?'var(--anime)':'var(--manga)'};margin-top:14px"><h2><i></i>Related</h2><div class="relgrid">${rels.map(r=>relTile(r[0],r[1],r[2],det[r[0]][r[1]]||stub[r[0]+r[1]])).join('')}</div></div>`;
  // the whole franchise in release order (same medium)
  const key=k==='a'?'ra':'rm',seen=new Set([x.id]),q=[x.id];
  while(q.length&&seen.size<80){const id=q.shift(),d=det[k][id];if(!d)continue;(d[key]||[]).forEach(([n,rel])=>{if(rel!=='character'&&!seen.has(n)&&ok(k,n)){seen.add(n);q.push(n)}})}
  if(seen.size>2){
    const list=[...seen].map(id=>[id,det[k][id]||{t:x.t,sd:''}]).sort((p,q)=>(p[1].sd||'9999').localeCompare(q[1].sd||'9999'));
    h+=`<details class="sect fran" style="--c:${k==='a'?'var(--anime)':'var(--manga)'};margin-top:14px" open><summary><h2><i></i>Full series in release order <span class="muted mono">${list.length}</span></h2></summary><ol class="franl">${list.map(([id,d])=>{const own=(k==='a'?anime:manga).find(o=>o.id===id),st=own?(k==='a'?AST:MST)[own.st]:null,cur=id===x.id;
      return `<li class="${cur?'cur':''}"><button type="button" ${cur?'disabled':''} data-rk="${k}" data-rid="${id}"><span class="fd mono">${esc((d.sd||'').slice(0,7)||'—')}</span><span class="ft">${esc(TYN[d.ty]||(d.ty||'').toUpperCase())}</span><span class="fn">${esc(own?own.t:d.t)}${k==='a'&&d.dur&&(d.ty==='movie'||d.n===1)?` <span class="muted">· ${hm(d.dur/60)}</span>`:k==='a'&&d.n?` <span class="muted">· ${d.n} ep</span>`:''}</span><span class="fs" style="color:${st?st[1]:'var(--ink3)'}">${cur?'You are here':st?esc(st[0])+(own.sc?' · '+own.sc:''):'Not in your list'}</span></button></li>`}).join('')}</ol></details>`;
  }
  // studio / author, airing, synopsis
  loadSyn();
  let top='';
  if(k==='a'&&me.stu&&me.stu.length)top+=`<div>Studio</div><div>${me.stu.map(esc).join(', ')}</div>`;
  if(k==='m'&&me.au&&me.au.length)top+=`<div>Author</div><div>${me.au.map(esc).join(', ')}</div>`;
  if(k==='a'&&me.st==='currently_airing'){const nx=nextAir(me);top+=`<div>Airing</div><div>Every ${esc(cap(me.bc?me.bc[0]:''))}${nx?` · next episode ${esc(nx.when)} (${esc(nx.in)})`:''}</div>`}
  else if(me.st==='not_yet_aired'||me.st==='not_yet_published')top+=`<div>Status</div><div>Not out yet${me.sd?' · starts '+esc(me.sd):''}</div>`;
  const info=$('#m_info'),head=(top?`<div class="kv" style="margin-top:0">${top}</div>`:'')+lenH;
  if(info){info.innerHTML=head;box.innerHTML=h;const rb=document.querySelector('#m_tabs [data-at="rel"]');if(rb&&!h)rb.hidden=true;mTabsCheck()}
  else box.innerHTML=head+h;
  bindRel(det);
  genreRow(k==='a'?'anime':'manga',x.id,me.g||x.g);
  if(k==='a'&&me.src){const kv=$('#modal .kv');const t=kv&&[...kv.children].find(d=>d.textContent==='Type');if(t&&t.nextElementSibling){t.nextElementSibling.insertAdjacentHTML('afterend',`<div>Source</div><div>${esc(SRCN[me.src]||cap(me.src.replace(/_/g,' ')))}</div>`)}}
}
const SRCN={original:'Original',manga:'Manga','4_koma_manga':'4-koma manga',web_manga:'Web manga',digital_manga:'Digital manga',novel:'Novel',light_novel:'Light novel',visual_novel:'Visual novel',game:'Game',card_game:'Card game',book:'Book',picture_book:'Picture book',radio:'Radio',music:'Music',web_novel:'Web novel',mixed_media:'Mixed media',other:'Other'};
let _MS=null;async function loadSyn(){if(!_MS)_MS=await loadJ('data/mal_syn.json')||{a:{},m:{}};return _MS}
const cap=s=>s?s[0].toUpperCase()+s.slice(1):'';
const DOW=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
function nextAir(d){if(!d.bc)return null;const day=DOW.indexOf(d.bc[0]);if(day<0)return null;const [hh,mm]=(d.bc[1]||'00:00').split(':').map(Number);
  // MAL gives Japan time (UTC+9): find the next such moment, then show it in your own time
  const now=Date.now(),J=new Date(now+9*3600e3),diff=(day-J.getUTCDay()+7)%7;
  let t=Date.UTC(J.getUTCFullYear(),J.getUTCMonth(),J.getUTCDate()+diff,hh,mm||0)-9*3600e3;if(t<=now)t+=7*86400e3;t=new Date(t);
  const ms=t-now,dd=Math.floor(ms/86400e3),hr=Math.floor(ms%86400e3/3600e3);
  return {t,when:t.toLocaleString(undefined,{weekday:'short',hour:'2-digit',minute:'2-digit'}),in:dd?`in ${dd} day${dd>1?'s':''}${hr?` ${hr} h`:''}`:hr?`in ${hr} h`:'within the hour'}}
async function filmExtra(f){
  const box=$('#m_x');if(!box||!f.tmdb)return;
  if(!_FD)_FD=await loadJ('data/film_details.json')||{f:{},col:{}};
  if($('#m_x')!==box)return;
  const me=_FD.f[f.tmdb];if(!me)return;
  let h=`<div class="kv" style="margin-top:0">${me.dir&&me.dir.length?`<div>Director</div><div>${me.dir.map(esc).join(', ')}</div>`:''}${me.cast&&me.cast.length?`<div>Starring</div><div>${me.cast.map(esc).join(', ')}</div>`:''}${me.g&&me.g.length?`<div>Genres</div><div>${me.g.map(g=>`<span class="tag">${esc(g)}</span>`).join('')}</div>`:''}${me.rt?`<div>Length</div><div>${hm(me.rt)}${f.s==='w'&&f.rw?` · about ${hm(me.rt*(1+f.rw))} with rewatches`:''}</div>`:''}</div>${me.ov&&f.s!=='w'?`<div class="syn">${esc(me.ov)}</div>`:''}`;
  const col=me.col&&_FD.col[me.col];
  if(col&&col.p.length>1){
    h+=`<div class="sect" style="--c:var(--film);margin-top:14px"><h2><i></i>${esc(col.n)} <span class="muted mono">${col.p.length} films</span></h2><div class="relgrid">${col.p.map(([id,t,d,pp],i)=>{const own=films.find(x=>x.tmdb===id),cur=id===f.tmdb;
      return `<button type="button" class="reltile${cur?' cur':''}" data-fid="${id}" ${cur?'disabled':''}>${cover(t,own&&own.img||(pp?'https://image.tmdb.org/t/p/w185'+pp:''),own&&own.r?`<span class="badge">${own.r}★</span>`:'')}<span class="rl">Part ${i+1}${d?' · '+d.slice(0,4):''}</span><span class="rn">${esc(t)}</span><span class="rs" style="color:${cur?'var(--film)':own?(own.s==='w'?'var(--s2)':'var(--s6)'):'var(--ink3)'}">${cur?'You are here':own?(own.s==='w'?'Watched':'On watchlist'):'Not logged'}</span></button>`}).join('')}</div></div>`;
  }
  box.innerHTML=h;genreRow('films',f.tmdb||f.u,me.g||[]);
  box.querySelectorAll('[data-fid]').forEach(b=>b.onclick=()=>{const id=+b.dataset.fid,own=films.find(x=>x.tmdb===id);if(own)return openFilm(own);window.open('https://letterboxd.com/tmdb/'+id,'_blank','noopener')});
}
function gameSeries(g){
  const fr=(g.fr||[])[0];if(!fr)return '';
  const L=games.filter(x=>(x.fr||[]).includes(fr)).sort((a,b)=>(a.rel||'9999').localeCompare(b.rel||'9999'));
  if(L.length<2)return '';
  return `<div class="sect" style="--c:var(--game);margin-top:14px"><h2><i></i>${esc(fr)} series <span class="muted mono">${L.length} in your list</span></h2><div class="relgrid">${L.map(x=>`<button type="button" class="reltile${x===g?' cur':''}" data-gi="${x.i}" ${x===g?'disabled':''}>${cover(x.t,x.img||'',gBadge(x))}<span class="rl">${x.rel?x.rel.slice(0,4):''}</span><span class="rn">${esc(x.t)}</span><span class="rs" style="color:${x===g?'var(--game)':GSH[x.shelf]||'var(--ink3)'}">${x===g?'You are here':esc(x.shelf)}</span></button>`).join('')}</div></div>`;
}
const BSER=t=>{const m=/\(([^()#]+?),?\s*#\s*([\d.]+)\)\s*$/.exec(t||'');return m?{n:m[1].trim(),i:+m[2]}:null};
function bookSeries(b){
  const me=BSER(b.t);if(!me)return '';
  const sk=n=>norm(n).replace(/^the /,'');
  const L=books.filter(x=>{const s=BSER(x.t);return s&&sk(s.n)===sk(me.n)}).sort((a,c)=>BSER(a.t).i-BSER(c.t).i);
  me.n=L.map(x=>BSER(x.t).n).sort((a,c)=>c.length-a.length)[0]||me.n;
  return `<div class="sect" style="--c:var(--book);margin-top:14px"><h2><i></i>${esc(me.n)} <span class="muted mono">book ${me.i}</span></h2>${L.length>1?`<div class="relgrid">${L.map(x=>`<button type="button" class="reltile${x===b?' cur':''}" data-bi="${x.i}" ${x===b?'disabled':''}>${cover(x.t,x.img||'',x.r?`<span class="badge">${x.r}★</span>`:'')}<span class="rl">Book ${BSER(x.t).i}</span><span class="rn">${esc(x.t.replace(/\s*\([^()]*#[^()]*\)\s*$/,''))}</span><span class="rs" style="color:${x===b?'var(--book)':BST[x.st][1]}">${x===b?'You are here':esc(BST[x.st][0])}</span></button>`).join('')}</div>`:`<div class="small muted">The only book from this series in your list.</div>`}</div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gi],[data-bi]');if(!b||!b.closest('#modal'))return;if(b.dataset.gi!=null){const g=games.find(x=>x.i===+b.dataset.gi);if(g)openGame(g)}else{const x=books.find(x=>x.i===+b.dataset.bi);if(x)openBook(x)}});
function openManga(m){
  modal('manga','Manga',`${cover(m.t,m.img)}<div><h2>${esc(m.t)}</h2>${m.alt?`<div class="muted">${esc(m.alt)}</div>`:''}
  <div class="bigscore"><div><b>${m.sc||'–'}</b><small>Your score</small></div><div><b>${m.mal?m.mal.toFixed(2):'–'}</b><small>MAL score</small></div><div><b style="color:${MST[m.st][1]}">■</b><small>${MST[m.st][0]}</small></div></div>
  <div class="kv"><div>Type</div><div>${esc(m.type)}</div>${m.local&&!m.chs?'':`<div>Chapters</div><div>${m.ch} read of ${m.chs||'?'}</div>`}${m.vols||m.vol?`<div>Volumes</div><div>${m.vol} read of ${m.vols||'?'}</div>`:''}<div>Reread</div><div>${m.rw} time${m.rw===1?'':'s'}${m.rwing?' · rereading now':''}</div><div>Published</div><div>${m.y||'–'}</div><div>Genres</div><div>${m.g.map(g=>`<span class="tag">${esc(g)}</span>`).join('')||'–'}</div></div>
  ${m.pend?'<div class="note" style="margin-top:10px">⏳ Your latest change is saved here and waiting for MyAnimeList to come back.</div>':''}
  <div id="m_x"></div>
  ${m.tags?`<div class="review" style="--c:var(--manga)">${esc(m.tags)}</div>`:''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${ED.on?'<button class="btn pri" id="m_edit">Edit</button>':''}${m.local?`<span class="small muted" style="align-self:center">Not on MyAnimeList, so it's kept on this site.</span>`:`<a class="btn${ED.on?'':' pri'}" href="https://myanimelist.net/manga/${m.id}" target="_blank" rel="noopener">Open on MyAnimeList ↗</a>`}</div></div>`);
  const me=$('#m_edit');if(me)me.onclick=()=>editMal('manga',m);if(!m.local)addToHook({k:'m',id:m.id,name:m.t,img:m.img||''});
  if(m.local){const kv=$('#modal .kv');if(kv&&(m.au||m.jt))kv.insertAdjacentHTML('beforeend',`${m.au?`<div>Author</div><div>${esc(m.au)}</div>`:''}${m.jt?`<div>Japanese</div><div>${esc(m.jt)}</div>`:''}`);if(m.d){$('#m_x').innerHTML=`<div class="syn">${esc(m.d)}</div>`}}
  else malExtra('m',m);
}

/* ---------- books ---------- */
const BST={read:['Read','var(--s2)'],reading:['Reading','var(--s1)'],toread:['Want to read','var(--s6)'],dnf:['Did not finish','var(--s4)'],hold:['On hold','var(--s3)']};
const BCOV=D.bookCovers||{};
const books=D.books.map((b,i)=>Object.assign({},b,{img:b.img||BCOV[b.id]||'',i,title:b.t,n:norm(b.t+' '+b.a+' '+b.sh.join(' '))}));
const bstars=r=>{if(!r)return'';const full=Math.floor(r),part=r-full;return '★'.repeat(full)+(part>=.5?'½':'')};
function rBooks(){
  const shelves=[...new Set(books.flatMap(b=>b.sh))].sort();
  const rd=books.filter(b=>b.st==='read');
  listPage({key:'books',title:'Books',sub:`${books.length} books`,
    bst:()=>[[rd.length,'read'],[fmt(rd.reduce((s,b)=>s+b.p,0)),'pages'],[books.filter(b=>b.ur).length,'Urdu']],
    items:()=>books,
    tabs:[['read','Read',b=>b.st==='read'],['reading','Reading',b=>b.st==='reading'],['toread','Want to read',b=>b.st==='toread'],['dnf','Did not finish',b=>b.st==='dnf'],['hold','On hold',b=>b.st==='hold']],
    sorts:[['rating','Your rating'],['title','Title'],['author','Author'],['year','Year (newest)'],['pages','Pages']],
    extra:S=>`<select id="lshelf" aria-label="Shelf"><option value="">All shelves</option>${shelves.map(t=>`<option ${S.shelf===t?'selected':''}>${esc(t)}</option>`).join('')}</select>`,
    bindExtra:(S,body)=>{$('#lshelf').onchange=e=>{S.shelf=e.target.value;body()}},
    xfilter:(b,S)=>!S.shelf||b.sh.includes(S.shelf),
    sorter:k=>({rating:(a,b)=>b.r-a.r,title:cmpT,author:(a,b)=>a.a.localeCompare(b.a),year:(a,b)=>b.y-a.y,pages:(a,b)=>b.p-a.p})[k],
    card:(b,i)=>`<div class="card book" data-i="${i}">${cover(b.t,b.img||'',(b.r?`<span class="badge">${b.r}★</span>`:'')+`<span class="sline" style="--sc:${BST[b.st][1]}"></span>`)}<div class="meta"><div class="tt">${esc(b.t)}</div><div class="ss"><span>${esc(b.a)}</span></div></div></div>`,
    thead:'<th style="width:5px;padding:0"></th><th class="hm">#</th><th></th><th>Book</th><th>Rating</th><th>Status</th><th class="hm" style="text-align:center">Pages</th>',
    row:(b,i)=>`<tr data-i="${i}"><td class="st" style="--sc:${BST[b.st][1]}"></td><td class="num hm">${i+1}</td><td style="width:54px">${cover(b.t,b.img||'','','mini')}</td><td><div class="ti">${esc(b.t)}</div><div class="alt">${esc(b.a)}${b.ur?` · <span class="urdu">${esc(b.ur)}</span>`:''}</div></td><td><span class="stars" style="color:var(--book)">${bstars(b.r)}</span></td><td class="small">${BST[b.st][0]}</td><td class="c mono small hm">${b.p||''}</td></tr>`,
    open:openBook});
}
function openBook(b){
  modal('books','Book',`${cover(b.t,b.img||'')}<div><h2>${esc(b.t)}</h2>${b.ur?`<div class="urdu" style="font-size:18px">${esc(b.ur)}</div>`:''}<div class="muted">${esc(b.a)}</div>
  ${(()=>{const bm=(D.bookMeta||{})[b.id]||{};b.__bm=bm;return ''})()}
  <div class="bigscore"><div><b class="stars" style="color:var(--book)">${b.r?bstars(b.r):'–'}</b><small>${b.r?b.r+' / 5':'Not rated'}</small></div><div><b style="color:${BST[b.st][1]}">■</b><small>${BST[b.st][0]}</small></div>${b.__bm.ga?`<div><b>${b.__bm.ga.toFixed(2)}</b><small>Goodreads avg</small></div>`:''}</div>
  <div class="kv">${b.p||b.__bm.gp?`<div>Pages</div><div>${b.p||b.__bm.gp}</div>`:''}${b.y?`<div>First published</div><div>${b.y}</div>`:''}${b.__bm.gg&&b.__bm.gg.length?`<div>Genres</div><div>${b.__bm.gg.filter(g=>!(b.a==='Yoru Sumino'&&/^(Light Novel|Manga)$/.test(g))).map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>`:''}${b.__bm.ga?`<div>Goodreads</div><div>${b.__bm.ga.toFixed(2)} average from ${fmt(b.__bm.gn||0)} ratings</div>`:''}${b.sh.length?`<div>Shelves</div><div>${b.sh.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>`:''}</div>
  ${b.__bm.gd||b.__bm.syn?`<div class="syn">${esc(b.__bm.gd||b.__bm.syn)}</div>`:''}
  ${bookSeries(b)}
  ${b.rv?`<div class="review" style="--c:var(--book)">${esc(b.rv)}</div>`:''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${ED.on?`<button class="btn pri" id="m_edit">Edit</button>`:''}${(()=>{const gid=/^\d+$/.test(String(b.id))?b.id:b.__bm.gid;return `<a class="btn${ED.on?'':' pri'}" href="${gid?'https://www.goodreads.com/book/show/'+esc(gid):'https://www.goodreads.com/search?q='+encodeURIComponent(b.t+' '+b.a)}" target="_blank" rel="noopener">Open on Goodreads ↗</a>`})()}</div></div>`);
  const me=$('#m_edit');if(me)me.onclick=()=>editBook(b);
  genreRow('books',b.id,((D.bookMeta||{})[b.id]||{}).gg||[]);
}

/* ---------- hall of fame ---------- */
const MALK={a:'anime',m:'manga',c:'character',p:'people'};
const KLAB={a:'Anime',m:'Manga',c:'Character',p:'Person'};
let hofSeg='home';
const HOFITEMS=[];
function hItem(code,extra,ref,pos){
  const [kid,name,pic]=code.split('~');const k=kid[0],id=+kid.slice(1);
  const own=k==='a'?anime.find(x=>x.id===id):k==='m'?manga.find(x=>x.id===id):null;
  const idx=HOFITEMS.push({k,id,name,own,pic})-1;
  const sub=(k==='c'||k==='p')&&(D.hofSub||{})[k+id]||extra||KLAB[k];
  return `<div class="card" data-h="${idx}">${cover(own?own.t:name,pic||(own&&own.img?own.img:HIMG(k,id)),(own&&own.sc?`<span class="badge">${own.sc}</span>`:'')+(ref&&ED.on?hDelBtn(ref,pos):''))}<div class="meta"><div class="tt">${esc(name)}</div><div class="ss"><span>${esc(sub)}</span></div></div></div>`;
}
const HIMG=(k,id)=>(D.hofImages||{})[k+id]||'';
function coupleCards(list,ref){
  return `<div class="couples">${list.map(([n,show,cs],ci)=>`<div class="couple" style="position:relative">${ref&&ED.on?hDelBtn(ref,ci):''}<div class="pair">${cs.map(c=>{const [kid,nm,pic]=c.split('~');const idx=HOFITEMS.push({k:kid[0],id:+kid.slice(1),name:nm,pic})-1;return `<div data-h="${idx}" style="cursor:pointer">${cover(nm,pic||HIMG(kid[0],+kid.slice(1)))}</div>`}).join('')}</div><div class="meta"><b>${esc(n)}</b><span>${esc(show)}</span></div></div>`).join('')}</div>`;
}
function rHof(){
  HOFITEMS.length=0;
  if(hofSeg==='home')return rHofHome();
  if(hofSeg==='music'&&(!MU||!MF||!MH)){$('#app').innerHTML='<div class="muted" style="padding:40px;text-align:center">Loading music…</div>';Promise.all([muLoad(),mfLoad(),mhLoad()]).then(()=>{if(route==='hof'&&hofSeg==='music')rHof()});return}
  const H=D.hof,F=H.malFavs;
  const grid=items=>`<div class="hgrid">${items}</div>`;
  const groups=[];
  const G=(id,title,desc,icon,c,src,secs,nsec)=>groups.push({id,title,desc,icon,c,src,secs,nsec});
  const sec=(id,title,desc,inner,cls,ref)=>({id,title,desc,inner,cls,ref});
  const blogUrl=e=>`https://myanimelist.net/blog.php?eid=${e}`;
  // blog sections keep their place in data/hof.json (b:<blog>:<section>) so they can be edited on the site
  const hSecs=(gi,seg,pfx,cls)=>H.blog[gi].secs.map((s,si)=>[s,si]).filter(([s])=>!seg||hSeg(s,gi)===seg).map(([[t,d,it],si],i)=>sec(pfx+i,t.replace(/^Honorary mentions: /,'Honorary mentions · '),d,grid(it.map((c,j)=>hItem(c,undefined,`b:${gi}:${si}`,j)).join('')),cls?cls(t):'',`b:${gi}:${si}`));
  if(hofSeg==='anime'){
    G('g-mal','MAL favourites','My official top anime and studios on MyAnimeList.','star','#8a50e0','https://myanimelist.net/profile/SatsugaiDeAtsu',[
      sec('s-mal-a','Top anime','',grid(F.anime.map(([id,t,sub])=>hItem('a'+id+'~'+t,sub)).join(''))),
      sec('s-mal-s','Top studios','',grid(F.company.map(studioTile).join('')))]);
    G('g-hon','Honorary favourites','Shows special to me beyond the top 10, plus my nurturing legacy.','star','#d9a514',blogUrl(804802),
      hSecs(0,'a','s-hon-'),'0:a');
    const p10=anime.filter(a=>a.sc===10).sort((a,b)=>b.mal-a.mal);
    G('g-a10','Perfect 10s','Every anime I scored 10 out of 10 on MAL.','ten','#8a50e0','',[sec('s-a10','Scored 10','',grid(p10.map(a=>hItem('a'+a.id+'~'+a.t,a.type+(a.y?' · '+a.y:''))).join('')))]);
  }else if(hofSeg==='chars'){
    G('g-malc','MAL favourites','My official top characters and people on MyAnimeList.','star','#8a50e0','https://myanimelist.net/profile/SatsugaiDeAtsu',[
      sec('s-mal-c','Top characters','',grid(F.character.map(([id,t,sub])=>hItem('c'+id+'~'+t,sub)).join(''))),
      sec('s-mal-p','Top people','',grid(F.people.map(([id,t])=>hItem('p'+id+'~'+t)).join('')))]);
    G('g-honc','Honorary favourites','Characters special to me beyond the top 10.','star','#d9a514',blogUrl(804802),
      hSecs(0,'c','s-honc-'),'0:c');
    G('g-chr','Character corner','Parents, battalions, villains, the ones I hate, and the people behind it all.','mask','#24a896',blogUrl(804802),
      hSecs(1,'','s-chr-',t=>/hate/i.test(t)?'hated':'').concat((H.people||[]).map(([t,d,it],i)=>sec('s-ppl-'+i,t,d,grid(it.map(c=>hItem(c)).join(''))))),'1:');
  }else if(hofSeg==='waifus'){
    G('g-wai','Waifus','A blog of its own: the goddess, the waifus, the battalion and more.','heart','#d24a7a',blogUrl(804810),
      hSecs(2,'','s-wai-'),'2:');
  }else if(hofSeg==='music'){
    const segb=(k)=>`<div class="mseg">${[['short_term','Last 4 weeks'],['medium_term','Last 6 months'],['long_term',"Spotify's ranking"],...(MH&&MH.tot?[['hist','All Time']]:[])].map(([r,l])=>`<button data-hms="${k}:${r}" class="${hmS[k]===r?'on':''}">${l}</button>`).join('')}</div>`;
    const note=k=>(MF.notes||{})[k]||'';
    const fs=MFS.filter(([k])=>ED.on||(MF[k]||[]).length);
    if(fs.length)G('g-mfav','Music favourites','The songs and singers I keep coming back to, picked by hand.','heart','#1f9d63','',fs.map(([k,l,kind])=>sec('s-mf-'+k,l,note(k),mfCards(k,kind),'','mf:'+k)));
    if(MU&&MU.top){G('g-mtop','Top artists',"Spotify's ranking mixes how much and how recently I listen. All Time is the real total of hours since 2021.",'star','#1f9d63','',[sec('s-mta','Top artists','',segb('a')+(hmS.a==='hist'?`<div class="martists">${Object.entries(MH.artists).sort((a,b)=>b[1][0]-a[1][0]).slice(0,50).map(([n,v],i)=>{const id=Object.keys(MU.artists).find(k=>MU.artists[k].n===n);return id?mArtTile(id,i).replace('</button>',`<div class="rk">${mhH(v[0])}</div></button>`):`<div class="mart"><div class="pic"><b>${esc(initials(n))}</b></div><div class="nm">${esc(n)}</div><div class="rk">#${i+1} · ${mhH(v[0])}</div></div>`}).join('')}</div>`:`<div class="martists">${(MU.top.artists[hmS.a]||[]).map(mArtTile).join('')}</div>`))]);
      G('g-mts','Top songs',"Spotify's ranking mixes how much and how recently I play. All Time counts real plays since 2021.",'music','#1f9d63','',[sec('s-mts','Top songs','',segb('s')+`<div class="box mcompact">${(hmS.s==='hist'?MH.songs.slice(0,50).map(x=>{mhKnow(x.id);return x.id}):(MU.top.tracks[hmS.s]||[])).map((id,i)=>mRow(id,i)).join('')}</div>`)])}
  }else if(hofSeg==='couples'){
    G('g-cou','Couples','Favourite anime couples, and two special cases.','couple','#e8733a',blogUrl(804809),[
      sec('s-cou','Favourite anime couples','The name says it all.',coupleCards(H.couples,'c'),'','c'),
      sec('s-cou-sp','A special mention',H.specialCouples.desc,coupleCards(H.specialCouples.pairs,'sp'),'','sp')]);
  }else if(hofSeg==='manga'){
    G('g-mmal','MAL favourites','My official top manga on MyAnimeList.','star','#d24a5f','https://myanimelist.net/profile/SatsugaiDeAtsu',[sec('s-mm','Top manga','',grid(F.manga.map(([id,t,sub])=>hItem('m'+id+'~'+t,sub)).join('')))]);
    G('g-mhon','Honorary favourites','Manga special to me like my favs, even outside the top 10.','star','#d9a514',blogUrl(804802),
      hSecs(0,'m','s-mhon-'),'0:m');
    const p10=manga.filter(m=>m.sc===10).sort((a,b)=>b.mal-a.mal);
    G('g-m10','Perfect 10s','Every manga I scored 10 out of 10.','ten','#d24a5f','',[sec('s-m10','Scored 10','',grid(p10.map(m=>hItem('m'+m.id+'~'+m.t,m.type+(m.y?' · '+m.y:''))).join('')))]);
  }else if(hofSeg==='films'){
    const fc=(t,y)=>{const f=filmByKey[norm(t)+'|'+y];const idx=HOFITEMS.push({film:f||null,t,y})-1;return `<div class="card" data-h="${idx}">${cover(t,f&&f.img||'',f&&f.r?`<span class="badge">${f.r}★</span>`:'')}<div class="meta"><div class="tt">${esc(t)}</div><div class="ss"><span>${y||''}</span><span>${f&&f.lk?'♥':''}</span></div></div></div>`};
    const favF=D.lbFavUris.map(u=>filmUri[u]).filter(Boolean);
    G('g-ftop','Letterboxd top 4','The four films on my Letterboxd profile.','star','#e8733a','https://letterboxd.com/SatsugaiDeAtsu/',[sec('s-ftop','Top 4','',grid(favF.map(f=>fc(f.t,f.y)).join('')))]);
    G('g-flist','My lists','Lists I made on Letterboxd.','films','#e8733a','https://letterboxd.com/SatsugaiDeAtsu/lists/',D.filmLists.map((l,i)=>sec('s-fl'+i,l.name,l.desc,grid(l.items.map(([t,y])=>fc(t,y)).join('')))));
    const five=films.filter(f=>f.r===5);
    G('g-f5','Five stars','Every film I rated ★★★★★.','ten','#e8733a','',[sec('s-f5','Rated five stars','',grid(five.map(f=>fc(f.t,f.y)).join('')))]);
  }else if(hofSeg==='games'){
    const gc=(g,pos)=>{const idx=HOFITEMS.push({game:g})-1;return `<div class="card" data-h="${idx}">${cover(g.t,g.img||'',gBadge(g)+gDlcStack(g)+(pos!=null&&ED.on?hDelBtn('gv',pos):''))}<div class="meta"><div class="tt">${esc(g.t)}</div>${gDlcLine(g)}<div class="ss"><span>${esc(g.shelf)}</span></div></div></div>`};
    const favG=D.gvFav.map(n=>games.find(g=>g.t===n)).filter(Boolean);
    G('g-gtop','Favourite games','My favourite games, in order.','star','#8a55e6','',[sec('s-gtop','Favourites','',grid(favG.map(g=>gc(g,D.gvFav.indexOf(g.t))).join('')),'','gv')]);
    G('g-g5','Also rated 5/5','','ten','#8a55e6','',[sec('s-g5','Five out of five','',grid(games.filter(g=>g.r===5&&!D.gvFav.includes(g.t)).map(g=>gc(g)).join('')))]);
    G('g-grv','Games I wrote about','My reviews.','stories','#8a55e6','',[sec('s-grv','Reviewed','',grid(games.filter(g=>g.rv).sort((a,b)=>b.r-a.r).map(g=>gc(g)).join('')))]);
  }else{
    const bc=b=>{const idx=HOFITEMS.push({book:b})-1;return `<div class="card book" data-h="${idx}">${cover(b.t,b.img||'',b.r?`<span class="badge">${b.r}★</span>`:'')}<div class="meta"><div class="tt">${esc(b.t)}</div><div class="ss"><span>${esc(b.a)}</span></div></div></div>`};
    G('g-b5','Five stars','Books I rated 5 out of 5.','ten','#b07a38','',[sec('s-b5','Five stars','',grid(books.filter(b=>b.r>=5).map(bc).join('')))]);
    const shelfNames={childhood:'Childhood',memoire:'Memoire',urdu:'Urdu',spiritual:'Spiritual',philosophy:'Philosophy',psychology:'Psychology'};
    G('g-bsh','My shelves','Shelves I keep.','books','#b07a38','',Object.keys(shelfNames).filter(k=>books.some(b=>b.sh.includes(k))).map(k=>sec('s-bsh-'+k,shelfNames[k],'',grid(books.filter(b=>b.sh.includes(k)).map(bc).join('')))));
  }
  const A=D.hof.about;
  const segs=[['anime','Anime','var(--anime)'],['manga','Manga','var(--manga)'],['films','Films','var(--film)'],['games','Games','var(--game)'],['books','Books','var(--book)'],['music','Music','var(--music)'],['chars','Characters','#24a896'],['waifus','Waifus','#d24a7a'],['couples','Couples','#e8733a']];
  $('#app').innerHTML=`
  ${banner('hof',"Saturn's throne room",'',[[groups.length,'collections'],[groups.reduce((s,g)=>s+g.secs.length,0),'sections']],'Hall of Fame')}
  <section class="box hof-hero" style="grid-template-columns:1fr;padding:16px 20px"><div><p style="margin:0">${esc(A.paras[1])}</p>
    <details style="margin-top:8px"><summary class="link" style="cursor:pointer">Read the full introduction</summary><div style="margin-top:10px">${A.paras.map(p=>`<p>${esc(p)}</p>`).join('')}<a class="link" href="https://myanimelist.net/blog.php?eid=${A.post}" target="_blank" rel="noopener">Continue on MAL ↗</a></div></details></div></section>
  <div class="segtabs"><button data-seg="home" style="--c:var(--gold)">← Hall</button>${segs.map(([k,l,c])=>`<button data-seg="${k}" class="${hofSeg===k?'on':''}" style="--c:${c}">${ico({chars:'mask',waifus:'heart',couples:'couple'}[k]||k)} ${l}</button>`).join('')}</div>
  <div class="jgroups">${groups.map(g=>`<div class="jg" style="--c:${g.c}"><span class="jl" data-j="${g.id}">${ico(g.icon)}${esc(g.title)}</span>${g.secs.length>1?g.secs.map(s=>`<a href="#hof" data-j="${s.id}">${esc(s.title)}</a>`).join(''):''}</div>`).join('')}</div>
  ${groups.map(g=>`<div class="grp" id="${g.id}" style="--c:${g.c}">${artBg(g.c,g.title.length*7,'')}<div class="gi">${ico(g.icon)}</div><div><h2>${esc(g.title)}</h2>${g.desc?`<p>${esc(g.desc)}</p>`:''}</div>${g.src?`<a href="${g.src}" target="_blank" rel="noopener">Source ↗</a>`:''}${ED.on&&g.nsec?`<button class="btn" data-hnew="${g.nsec}">＋ New section</button>`:''}</div>
    ${g.secs.map(s=>`<section class="box hsec ${s.cls||''}" id="${s.id}" style="--c:${/hate/i.test(s.title)?'var(--s4)':g.c}"><div class="box-h"><h2>${esc(s.title)}</h2>${ED.on&&s.ref?hTools(s.ref):''}</div>${s.desc?`<div class="desc">${esc(s.desc)}</div>`:''}<div class="box-b">${s.inner}</div></section>`).join('')}`).join('')}`;
  document.querySelectorAll('[data-seg]').forEach(b=>b.onclick=()=>{hofSeg=b.dataset.seg;rHof();window.scrollTo(0,0)});
  hofEditBind();
  if(hofSeg==='music'){mfBind();document.querySelectorAll('[data-hms]').forEach(b=>b.onclick=()=>{const [k,r]=b.dataset.hms.split(':');hmS[k]=r;const y=scrollY;rHof();scrollTo(0,y)})}
  document.querySelectorAll('[data-j]').forEach(a=>a.onclick=e=>{e.preventDefault();const el=document.getElementById(a.dataset.j);if(el)el.scrollIntoView({behavior:'smooth'})});
  document.querySelectorAll('[data-st]').forEach(el=>el.onclick=()=>openStudio(F.company[+el.dataset.st]));
  document.querySelectorAll('[data-h]').forEach(el=>el.onclick=()=>{const it=HOFITEMS[+el.dataset.h];
    if('film' in it){if(it.film)return openFilm(it.film);return window.open('https://letterboxd.com/search/films/'+encodeURIComponent(it.t)+'/','_blank')}
    if(it.game)return openGame(it.game);
    if(it.book)return openBook(it.book);
    if(it.own)return it.k==='a'?openAnime(it.own):openManga(it.own);
    openMal(it)});
}
let tileT=null;
const BIG=u=>u&&/cdn\.myanimelist\.net\/images\/(anime|manga)\/\d+\/\d+\.jpg$/.test(u)?u.replace(/\.jpg$/,'l.jpg'):u;
function hofTiles(){
  const H=D.hof,F=H.malFavs;const ci=c=>{const [kid,,pic]=c.split('~');return pic||HIMG(kid[0],+kid.slice(1))};
  const imgsA=[...F.anime.map(([id])=>{const a=anime.find(x=>x.id===id);return a?a.img:HIMG('a',id)}),...anime.filter(a=>a.sc===10).map(a=>a.img)];
  const imgsM=[...F.manga.map(([id])=>{const m=manga.find(x=>x.id===id);return m?m.img:HIMG('m',id)}),...manga.filter(m=>m.sc===10).map(m=>m.img)];
  const favF=D.lbFavUris.map(u=>filmUri[u]).filter(Boolean);
  const imgsF=[...favF,...films.filter(f=>f.r===5)].map(f=>f.img);
  const imgsG=games.filter(g=>g.r===5||D.gvFav.includes(g.t)).map(g=>g.img);
  const imgsB=books.filter(b=>b.r>=5).map(b=>b.img);
  const imgsC=[...F.character.map(([id])=>HIMG('c',id)),...H.blog[0].secs.filter(s=>hSeg(s,0)==='c').flatMap(s=>s[2].map(ci)),...H.blog[1].secs.flatMap(s=>s[2].map(ci))];
  const imgsW=H.blog[2].secs.flatMap(s=>s[2].map(ci));
  const imgsCo=H.couples.flatMap(c=>c[2].map(ci));
  return [
    ['anime','Anime','var(--anime)','anime',imgsA,`${F.anime.length} favourites · ${anime.filter(a=>a.sc===10).length} perfect 10s`],
    ['manga','Manga','var(--manga)','manga',imgsM,`${F.manga.length} favourites · ${manga.filter(m=>m.sc===10).length} perfect 10s`],
    ['chars','Characters and People','#24a896','mask',imgsC,`Top 10, honorary and character corner`],
    ['waifus','Waifus','#d24a7a','heart',imgsW,`${H.blog[2].secs.length} sections`],
    ['couples','Couples','#e8733a','couple',imgsCo,`${H.couples.length} couples`],
    ['films','Films','var(--film)','films',imgsF,`Top 4 · ${D.filmLists.length} lists · ${films.filter(f=>f.r===5).length} five stars`],
    ['games','Games','var(--game)','games',imgsG,`${D.gvFav.length} favourites`],
    ['books','Books','var(--book)','books',imgsB,`${books.filter(b=>b.r>=5).length} five stars`],
    ['music','Music','var(--music)','music',(D.musicSum&&D.musicSum.pics)||[],'Favourite songs and singers, top artists and songs']
  ].map(([k,l,c,ic,imgs,sub])=>({k,l,c,ic,imgs:[...new Set(imgs.filter(Boolean).map(BIG))].map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]).slice(0,12),sub}));
}
function rHofHome(){
  const A=D.hof.about;const T=hofTiles();
  $('#app').innerHTML=`${banner('hof',"Saturn's throne room",'Pick a wing.',[],'Hall of Fame')}
  <section class="box hof-hero" style="grid-template-columns:1fr;padding:16px 20px"><div><p style="margin:0">${esc(A.paras[1])}</p>
    <details style="margin-top:8px"><summary class="link" style="cursor:pointer">Read the full introduction</summary><div style="margin-top:10px">${A.paras.map(p=>`<p>${esc(p)}</p>`).join('')}<a class="link" href="https://myanimelist.net/blog.php?eid=${A.post}" target="_blank" rel="noopener">Continue on MAL ↗</a></div></details></div></section>
  ${spotlight()}
  <div class="htiles">${T.map((x,i)=>`<button class="htile" data-wing="${x.k}" style="--c:${x.c}"><div class="hbg">${x.imgs.slice(0,2).map((im,j)=>`<img class="${j?'':'on'}" src="${esc(LOC(im))}" alt="" referrerpolicy="no-referrer">`).join('')||artBg(HEX.hof,i*9,'')}</div><div class="hshade"></div><div class="hlab"><span class="hic">${ico(x.ic)}</span><b>${esc(x.l)}</b><small>${esc(x.sub)}</small></div></button>`).join('')}</div>`;
  document.querySelectorAll('[data-wing]').forEach(b=>b.onclick=()=>{hofSeg=b.dataset.wing;rHof();window.scrollTo(0,0)});
  startSpot();
  clearInterval(tileT);let step=1;
  tileT=setInterval(()=>{if(route!=='hof'||hofSeg!=='home')return clearInterval(tileT);
    document.querySelectorAll('.htile').forEach((el,i)=>{const L=T[i].imgs;if(L.length<2)return;if((step+i)%3)return;const imgs=el.querySelectorAll('.hbg img');const cur=[...imgs].find(im=>im.classList.contains('on'));const other=[...imgs].find(im=>im!==cur);
      const idx=(+(el.dataset.idx||1)+1)%L.length;el.dataset.idx=idx;other.src=LOC(L[idx]);other.onload=()=>{cur.classList.remove('on');other.classList.add('on')}});step++},1400);
}
let spotI=0,spotT=null;
let SPOT=null;
function spotList(){
  if(SPOT)return SPOT;const H=D.hof,P=[];const add=(code,label)=>{const [kid,nm,pic]=code.split('~');const k=kid[0],id=+kid.slice(1);P.push({k,id,t:nm,img:pic||HIMG(k,id),label})};
  (H.malFavs.character||[]).forEach(([id,t,sub])=>P.push({k:'c',id,t,img:HIMG('c',id),label:'Top 10 characters on MAL',sub}));
  (H.malFavs.people||[]).forEach(([id,t])=>P.push({k:'p',id,t,img:HIMG('p',id),label:'Top 10 people on MAL'}));
  (H.blog[0].secs||[]).forEach(([s,d,it])=>it.forEach(c=>add(c,'Honorary favourites · '+s)));
  (H.blog[1].secs||[]).forEach(([s,d,it])=>it.forEach(c=>add(c,'Character corner · '+s)));
  anime.filter(a=>a.sc===10&&a.img).forEach(a=>P.push({own:a,k:'a',id:a.id,t:a.t,img:a.img,label:'Anime · scored 10',note:a.tags}));
  manga.filter(m=>m.sc===10&&m.img).forEach(m=>P.push({own:m,k:'m',id:m.id,t:m.t,img:m.img,label:'Manga · scored 10',note:m.tags}));
  films.filter(f=>f.r===5&&f.img).forEach(f=>P.push({film:f,t:f.t,img:f.img,label:'Film · five stars',note:f.rv}));
  books.filter(b=>b.r>=5&&b.img).forEach(b=>P.push({book:b,t:b.t,img:b.img,label:'Book · five stars',note:b.rv}));
  games.filter(g=>g.r===5).forEach(g=>P.push({game:g,t:g.t,img:g.img||'',label:'Game · 5/5',note:g.rv}));
  const seen=new Set();SPOT=P.filter(x=>{const key=(x.k||'')+(x.id||x.t);if(seen.has(key)||!x.img)return false;seen.add(key);return true}).map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]).slice(0,30);
  return SPOT;
}
function spotlight(){const L=spotList();if(!L.length)return'';const c=L[spotI%L.length];
  const href=c.k&&!c.own?`https://myanimelist.net/${MALK[c.k]}/${c.id}`:'';
  return `<section class="box spot" id="spot">${c.img?`<div class="blur" style="background-image:url('${esc(LOC(c.img))}')"></div>`:''}<div class="pic">${c.img?`<img src="${esc(BIG(LOC(c.img)))}" alt="" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${esc(c.img)}'">`:cover(c.t,'')}</div><div><div class="kick small" style="text-transform:uppercase;letter-spacing:.12em;font-weight:800;color:var(--gold)">Spotlight · ${esc(c.label)}</div><h2>${esc(c.t)}</h2>${c.sub?`<div class="muted">${esc(c.sub)}</div>`:''}${c.note?`<p class="spotnote">${esc(c.note.length>220?c.note.slice(0,220)+'…':c.note)}</p>`:''}<div class="dots">${L.map((_,i)=>`<button aria-label="Show ${esc(L[i].t)}" data-spot="${i}" class="${i===spotI%L.length?'on':''}"></button>`).join('')}</div><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn" id="spotopen">Open</button><button class="btn" id="spotnext">Next →</button>${href?`<a class="btn" href="${href}" target="_blank" rel="noopener">MAL ↗</a>`:''}</div></div></section>`}
function startSpot(){clearInterval(spotT);const bind=()=>{document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{spotI=+b.dataset.spot;swap();startSpot()});
    const L=spotList(),c=L[spotI%L.length];const o=$('#spotopen');if(o)o.onclick=()=>{if(c.own)return c.k==='a'?openAnime(c.own):openManga(c.own);if(c.film)return openFilm(c.film);if(c.book)return openBook(c.book);if(c.game)return openGame(c.game);openMal({k:c.k,id:c.id,name:c.t})};
    const n=$('#spotnext');if(n)n.onclick=()=>{spotI++;swap();startSpot()}};
  const swap=()=>{const el=$('#spot');if(!el)return clearInterval(spotT);const tmp=document.createElement('div');tmp.innerHTML=spotlight();el.replaceWith(tmp.firstElementChild);bind()};
  bind();spotT=setInterval(()=>{if(route!=='hof')return clearInterval(spotT);spotI++;swap()},6000)}
function studioTile(c,i){
  if(!Array.isArray(c))c=[0,c,''];const s=(D.studios||{})[c[0]]||{},pic=s.loc||s.img||c[2];
  return `<div class="card stile" data-st="${i}"><div class="slogo">${pic?`<img data-src="${esc(pic)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:`<b>${esc(initials(c[1]))}</b>`}</div><div class="meta"><div class="tt">${esc(c[1])}</div><div class="ss"><span>${s.est?'Est. '+esc(s.est.slice(-4)):'Studio'}</span></div></div></div>`;
}
function openStudio(c){
  if(!Array.isArray(c))c=[0,c,''];const s=(D.studios||{})[c[0]]||{},pic=s.loc||s.img||c[2];
  modal('anime','Studio',`<div class="slogo big">${pic?`<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer">`:''}</div><div><h2>${esc(c[1])}</h2>${s.jp?`<div class="muted">${esc(s.jp)}</div>`:''}
  <div class="bigscore">${s.fav?`<div><b>${fmt(s.fav)}</b><small>MAL favourites</small></div>`:''}${s.est?`<div><b>${esc(s.est.slice(-4))}</b><small>Established</small></div>`:''}${(()=>{const n=anime.filter(a=>((_MD||{a:{}}).a[a.id]||{}).stu&&_MD.a[a.id].stu.includes(c[1])).length;return n?`<div><b>${n}</b><small>In your list</small></div>`:''})()}</div>
  ${s.est?`<div class="kv"><div>Established</div><div>${esc(s.est)}</div></div>`:''}
  ${s.about?`<div class="review" style="--c:var(--anime)">${esc(s.about)}</div>`:''}
  <div style="margin-top:14px">${c[0]?`<a class="btn pri" href="https://myanimelist.net/anime/producer/${c[0]}" target="_blank" rel="noopener">Studio page on MyAnimeList ↗</a>`:''}</div></div>`);
}
const bdAge=bd=>{if(!bd||!/\d{4}/.test(bd))return 0;const d=new Date(bd);if(isNaN(d))return 0;const n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a>0&&a<120?a:0};
async function openPerson(it){
  if(!D.peopleInfo){try{D.peopleInfo=await fetch('data/people_info.json',{cache:'no-cache'}).then(r=>r.json())}catch(e){D.peopleInfo={p:{},s:{}}}}
  const p=(D.peopleInfo.p||{})[it.id];
  if(!p){modal('anime','Person',`${cover(it.name,it.pic||HIMG('p',it.id))}<div><h2>${esc(it.name)}</h2><div class="muted">Their details arrive with the next update.</div><div style="margin-top:14px"><a class="btn pri" href="https://myanimelist.net/people/${it.id}" target="_blank" rel="noopener">Open on MyAnimeList ↗</a></div></div>`);addToHook({k:'p',id:it.id,name:it.name,img:it.pic||HIMG('p',it.id)});return}
  const age=bdAge(p.bd),L=p.labels||[];
  const an=(id,t)=>{const o=anime.find(a=>a.id===id);return o?o.t:t};
  modal('anime','Person',`${cover(p.name||it.name,it.pic||HIMG('p',it.id)||p.img)}<div><h2>${esc(p.name||it.name)}</h2>${p.jp?`<div class="muted">${esc(p.jp)}</div>`:''}
  <div class="plabels">${L.map(l=>`<span class="plab">${esc(l)}</span>`).join('')}</div>
  <div class="bigscore">${p.fav?`<div><b>${fmt(p.fav)}</b><small>MAL favourites</small></div>`:''}${age?`<div><b>${age}</b><small>Years old</small></div>`:''}${p.nva?`<div><b>${fmt(p.nva)}</b><small>Characters voiced</small></div>`:''}${p.nworks?`<div><b>${fmt(p.nworks)}</b><small>Published works</small></div>`:''}</div>
  <div class="kv"><div>Known as</div><div>${esc(L.join(', ')||'–')}</div>${p.bd?`<div>Birthday</div><div>${esc(p.bd)}${age?` (${age})`:''}</div>`:''}${p.alt?`<div>Other names</div><div>${esc(p.alt)}</div>`:''}${(p.facts||[]).map(([k,v])=>`<div>${esc(k)}</div><div>${esc(v)}</div>`).join('')}${p.nmain?`<div>Main roles</div><div>${fmt(p.nmain)}</div>`:''}</div>
  ${p.va&&p.va.length?`<div class="sect" style="--c:var(--anime);margin-top:14px"><h2><i></i>Most loved characters</h2><div class="pgrid">${p.va.map((c,i)=>`<button type="button" class="ptile" data-pc="${i}">${cover(c[1],c[2],'','')}<span class="pn">${esc(c[1])}</span><span class="ps">${esc(an(c[3],c[4]))}</span></button>`).join('')}</div></div>`:''}
  ${p.works&&p.works.length?`<div class="sect" style="--c:var(--manga);margin-top:14px"><h2><i></i>Best known works</h2><div class="pgrid">${p.works.map((w,i)=>{const o=manga.find(m=>m.id===w[0]);return `<button type="button" class="ptile" data-pw="${i}">${cover(o?o.t:w[1],o?o.img:w[2],o&&o.sc?`<span class="badge">${o.sc}</span>`:'','')}<span class="pn">${esc(o?o.t:w[1])}</span><span class="ps">${esc((w[3]||'').split(',')[0])}${w[5]?' · '+esc(w[5]):''}</span></button>`}).join('')}</div></div>`:''}
  ${!p.works&&!p.va&&p.staff&&p.staff.length?`<div class="sect" style="--c:var(--anime);margin-top:14px"><h2><i></i>Anime work</h2><div class="kv" style="margin-top:0">${p.staff.map(x=>`<div>${esc(x[2])}</div><div>${esc(an(x[0],x[1]))}</div>`).join('')}</div></div>`:''}
  ${p.about?`<div class="review" style="--c:var(--anime)">${esc(p.about)}</div>`:''}
  <div style="margin-top:14px"><a class="btn pri" href="https://myanimelist.net/people/${it.id}" target="_blank" rel="noopener">Full profile on MyAnimeList ↗</a></div></div>`);
  addToHook({k:'p',id:it.id,name:p.name||it.name,img:it.pic||HIMG('p',it.id)||p.img});
  document.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{const c=p.va[+b.dataset.pc];openMal({k:'c',id:c[0],name:c[1],pic:c[2]})});
  document.querySelectorAll('[data-pw]').forEach(b=>b.onclick=()=>{const w=p.works[+b.dataset.pw];const o=manga.find(m=>m.id===w[0]);if(o)return openManga(o);openExt('manga',{malId:w[0],t:w[1],img:w[2],meta:[(w[3]||''),w[4]?fmt(w[4])+' members':''].filter(Boolean).join(' · '),url:'https://myanimelist.net/manga/'+w[0]})});
}
async function openMal(it){
  if(it.k==='p')return openPerson(it);
  if(it.k==='c'&&!D.charInfo){try{D.charInfo=await fetch('data/char_info.json',{cache:'no-cache'}).then(r=>r.json())}catch(e){D.charInfo={}}}
  const ci=it.k==='c'?(D.charInfo||{})[it.id]:null;
  if(ci){
    const link=(k,x)=>{const own=(k==='anime'?anime:manga).find(o=>o.id===x[0]);return `<a class="tag link" href="${own?'#':'https://myanimelist.net/'+k+'/'+x[0]}" ${own?`data-own="${k}:${x[0]}"`:'target="_blank" rel="noopener"'}>${esc(own?own.t:x[1])}${x[2]&&x[2]!=='Main'?` <span class="muted">· ${esc(x[2])}</span>`:''}</a>`};
    modal('anime','Character',`${cover(it.name,it.pic||HIMG(it.k,it.id))}<div><h2>${esc(ci.name||it.name)}</h2>${ci.jp?`<div class="muted">${esc(ci.jp)}</div>`:''}
    ${ci.fav?`<div class="bigscore"><div><b>${fmt(ci.fav)}</b><small>MAL favourites</small></div></div>`:''}
    <div class="kv">${(ci.facts||[]).map(([k,v])=>`<div>${esc(k)}</div><div>${esc(v)}</div>`).join('')}
    ${ci.anime&&ci.anime.length?`<div>Anime</div><div>${ci.anime.slice(0,6).map(x=>link('anime',x)).join('')}</div>`:''}
    ${ci.manga&&ci.manga.length?`<div>Manga</div><div>${ci.manga.slice(0,4).map(x=>link('manga',x)).join('')}</div>`:''}
    ${ci.va&&ci.va.length?`<div>Voiced by</div><div>${ci.va.map(v=>`<a class="tag link" href="https://myanimelist.net/people/${v[0]}" target="_blank" rel="noopener">${esc(v[1])} <span class="muted">· ${esc(v[2])}</span></a>`).join('')}</div>`:''}</div>
    ${ci.about?`<div class="review" style="--c:var(--anime)">${esc(ci.about)}</div>`:''}
    <div style="margin-top:14px"><a class="btn pri" href="https://myanimelist.net/character/${it.id}" target="_blank" rel="noopener">Full profile on MyAnimeList ↗</a></div></div>`);
    document.querySelectorAll('[data-own]').forEach(a=>a.onclick=e=>{e.preventDefault();const [k,id]=a.dataset.own.split(':');const o=(k==='anime'?anime:manga).find(x=>x.id===+id);if(o)(k==='anime'?openAnime:openManga)(o)});
    addToHook({k:'c',id:it.id,name:ci.name||it.name,img:it.pic||HIMG(it.k,it.id)});
    return;
  }
  modal(it.k==='m'?'manga':'anime',KLAB[it.k],`${cover(it.name,it.pic||HIMG(it.k,it.id))}<div><h2>${esc(it.name)}</h2><div class="muted">${esc(KLAB[it.k])} on MyAnimeList</div>
  <div style="margin-top:14px"><a class="btn pri" href="https://myanimelist.net/${MALK[it.k]}/${it.id}" target="_blank" rel="noopener">Open on MyAnimeList ↗</a></div></div>`);
  addToHook({k:it.k,id:it.id,name:it.name,img:it.pic||HIMG(it.k,it.id)});
}

/* ---------- Hall of Fame editing on the site ----------
   Lists are named by a ref:  b:<blog>:<section> (honorary, character corner, waifus; data/hof.json),
   c / sp (couples, special couples; data/hof.json), mf:<key> (music favourites; data/music_favs.json),
   gv (favourite games; data/games.json), ov:<kind> (Overview favourites; data/ovfavs.json).
   Once anything in data/hof.json is edited here it is marked siteEdited, and the nightly update
   stops reading the MAL blogs, so the site is the source from then on. */
// which page a blog section belongs on: its own mark, otherwise its title
const hSeg=(s,gi)=>s[3]||(gi!==0?'':/manga/i.test(s[0])?'m':/character/i.test(s[0])?'c':/anime/i.test(s[0])?'a':'');
const hCode=x=>`${x.k}${x.id}~${String(x.name||'').replace(/~/g,' ')}${x.img?'~'+x.img:''}`;
const hDelBtn=(ref,pos)=>`<button type="button" class="favx" data-hdel="${ref}|${pos}" aria-label="Remove">✕</button>`;
const hTools=ref=>`<span class="htools"><button class="btn" data-hadd="${ref}">＋ Add</button><button class="btn" data-hord="${ref}">⇅ Reorder</button>${ref.startsWith('b:')?`<button class="btn" data-hsec="${ref}">✎ Section</button>`:''}</span>`;
function hofList(H,ref){const p=ref.split(':');
  if(p[0]==='b'){const s=((H.blog[+p[1]]||{}).secs||[])[+p[2]];return s?s[2]:null}
  if(p[0]==='c')return H.couples;if(p[0]==='sp')return H.specialCouples.pairs;return null}
function hofRedraw(){if(route!=='hof')return;const y=scrollY;rHof();scrollTo(0,y)}
// save a change to data/hof.json, starting from the newest copy on GitHub
async function hofSave(fn,msg){toast('Saving…');
  try{let base;try{base=await ghLoad('data/hof.json')}catch(e){base=JSON.parse(JSON.stringify(D.hof))}
    if(fn(base)===false)return false;base.siteEdited=1;await ghSave('data/hof.json',base,msg);D.hof=base;toast('Saved.');hofRedraw();return true}
  catch(e){toast('Not saved: '+e.message,true);return false}}
// the items of a list, as name + picture, for the reorder window
function hofRows(ref){
  if(ref.startsWith('mf:'))return (MF[ref.slice(3)]||[]).map(x=>({label:x.t||x.n,img:x.img||''}));
  if(ref==='gv')return D.gvFav.map(n=>{const g=games.find(x=>x.t===n);return {label:n,img:g&&g.img||''}});
  const L=hofList(D.hof,ref)||[];
  if(ref==='c'||ref==='sp')return L.map(([n,show,cs])=>{const [kid,,pic]=(cs[0]||'').split('~');return {label:n+(show?' · '+show:''),img:pic||HIMG(kid&&kid[0],+String(kid).slice(1))}});
  return L.map(c=>{const [kid,n,pic]=c.split('~');return {label:n,img:pic||HIMG(kid[0],+kid.slice(1))}})}
function reorderModal(title,rows,onSave){let L=rows.map((x,i)=>Object.assign({i},x));
  modal('anime',title,`<div style="grid-column:1/-1"><h2>${esc(title)}</h2><div class="small muted">Move with ▲ ▼ (or Top), then save.</div><div id="ro_l" class="rolist"></div>
  <div style="display:flex;gap:8px;margin-top:12px"><button class="btn pri" id="ro_s">Save order</button><button class="btn" id="ro_c">Cancel</button></div></div>`);
  const draw=()=>{$('#ro_l').innerHTML=L.map((x,j)=>`<div class="rorow"><span class="mono muted">${j+1}</span>${x.img?`<img src="${esc(LOC(x.img))}" alt="" referrerpolicy="no-referrer">`:'<i></i>'}<span class="ron">${esc(x.label)}</span><button class="btn" data-ro="${j}:top" ${j?'':'disabled'}>Top</button><button class="btn" data-ro="${j}:-1" ${j?'':'disabled'}>▲</button><button class="btn" data-ro="${j}:1" ${j<L.length-1?'':'disabled'}>▼</button></div>`).join('');
    document.querySelectorAll('[data-ro]').forEach(b=>b.onclick=()=>{const [j,d]=b.dataset.ro.split(':');const a=+j,x=L.splice(a,1)[0];L.splice(d==='top'?0:a+(+d),0,x);const y=$('#ro_l').scrollTop;draw();$('#ro_l').scrollTop=y})};
  draw();$('#ro_c').onclick=closeM;
  $('#ro_s').onclick=async()=>{if(L.every((x,j)=>x.i===j))return closeM();if(await onSave(L.map(x=>x.i)))closeM()}}
// put items in a new order; anything added elsewhere in the meantime stays, at the end
const reordered=(cur,old,order)=>{const key=x=>JSON.stringify(x);const want=order.map(i=>old[i]).filter(x=>x!=null);const ks=new Set(want.map(key));return [...want.filter(x=>cur.some(y=>key(y)===key(x))),...cur.filter(x=>!ks.has(key(x)))]};
async function hofReorder(ref){
  const title='Reorder · '+(ref.startsWith('mf:')?MFS.find(s=>s[0]===ref.slice(3))[1]:ref==='gv'?'Favourite games':ref==='c'?'Favourite anime couples':ref==='sp'?'A special mention':hofList(D.hof,ref)?D.hof.blog[+ref.split(':')[1]].secs[+ref.split(':')[2]][0]:'');
  reorderModal(title,hofRows(ref),async order=>{
    if(ref.startsWith('mf:')){const k=ref.slice(3),L=MF[k]||[];return saveMF({[k]:order.map(i=>L[i])},'Music favourites: reorder')}
    if(ref==='gv'){D.gvFav=order.map(i=>D.gvFav[i]);persist('games','Reorder favourite games','');return true}
    const old=hofList(D.hof,ref).slice();
    return hofSave(H=>{const L=hofList(H,ref);if(!L)return false;const n=reordered(L,old,order);L.length=0;L.push(...n)},'Hall of Fame: reorder')})}
async function hofDel(ref,pos,btn){
  if(btn.dataset.sure!=='1'){btn.dataset.sure='1';btn.textContent='Remove?';btn.classList.add('sure');setTimeout(()=>{if(btn.isConnected){btn.dataset.sure='';btn.textContent='✕';btn.classList.remove('sure')}},3000);return}
  if(ref==='gv'){const n=D.gvFav[pos];D.gvFav=D.gvFav.filter(x=>x!==n);persist('games','Remove '+n+' from favourite games','');return}
  const x=(hofList(D.hof,ref)||[])[pos];if(x==null)return;const key=JSON.stringify(x);
  hofSave(H=>{const L=hofList(H,ref);const i=L?L.findIndex(y=>JSON.stringify(y)===key):-1;if(i<0)return false;L.splice(i,1)},'Hall of Fame: remove '+(Array.isArray(x)?x[0]:x.split('~')[1]))}
// search for something to add: characters and people come from Jikan (MAL's public mirror), anime and manga from the usual search
const HKIND={c:'Characters',p:'People',a:'Anime',m:'Manga'};
function pickHof(kinds,title,onPick){let k=kinds[0];
  modal('anime',title,`<div style="grid-column:1/-1"><h2>${esc(title)}</h2>${kinds.length>1?`<div class="mseg" id="hp_k">${kinds.map(x=>`<button data-hk="${x}" class="${x===k?'on':''}">${HKIND[x]}</button>`).join('')}</div>`:''}
  <form id="hp_f" style="display:flex;margin-top:12px"><input id="hp_q" placeholder="Search by name (English or Japanese)" style="flex:1;border:1px solid var(--line2);padding:10px 12px;background:var(--panel);outline:none"><button class="btn pri" style="border-radius:0">Search</button></form>
  <div id="hp_res" style="margin-top:12px"><div class="small muted">Ones already on your site show first, then all of MyAnimeList.</div></div></div>`);
  document.querySelectorAll('[data-hk]').forEach(b=>b.onclick=()=>{k=b.dataset.hk;document.querySelectorAll('[data-hk]').forEach(x=>x.classList.toggle('on',x===b));if(gv('hp_q'))go()});
  const nm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const tile=(x,i,src)=>`<button type="button" class="ptile" data-hp="${src}:${i}">${cover(x.name,x.img||'','',x.k==='c'||x.k==='p'?'':'')}<span class="pn">${esc(x.name)}</span><span class="ps">${esc(x.sub||'')}</span></button>`;
  const go=async()=>{const q=gv('hp_q');if(!q)return;const box=$('#hp_res'),W=nm(q).split(' '),m=s=>W.every(w=>nm(s).includes(w)),kk=k;
    const seen=new Set(),mine=[];const add=(id,name,img,sub)=>{if(seen.has(id)||!m(name))return;seen.add(id);mine.push({k:kk,id,name,img,sub})};
    if(kk==='a'||kk==='m')(kk==='a'?anime:manga).forEach(x=>add(x.id,x.t,x.img,'in your list'));
    const H=D.hof;[...H.blog.flatMap(b=>b.secs.flatMap(s=>s[2])),...H.couples.flatMap(c=>c[2]),...H.specialCouples.pairs.flatMap(c=>c[2])].forEach(c=>{const [kid,n,pic]=c.split('~');if(kid[0]===kk)add(+kid.slice(1),n,pic||HIMG(kk,+kid.slice(1)),'on your site')});
    ((H.malFavs||{})[{a:'anime',m:'manga',c:'character',p:'people'}[kk]]||[]).forEach(([id,n])=>add(id,n,HIMG(kk,id),'MAL favourite'));
    const list=mine.slice(0,12);
    box.innerHTML=`${list.length?`<div class="small muted" style="margin-bottom:6px">On your site</div><div class="pgrid">${list.map((x,i)=>tile(x,i,'m')).join('')}</div>`:''}<div id="hp_ext" style="margin-top:14px"><div class="muted small"><span class="spin"></span>Searching MyAnimeList…</div></div>`;
    box.querySelectorAll('[data-hp^="m:"]').forEach(b=>b.onclick=()=>onPick(list[+b.dataset.hp.slice(2)]));
    let ext=[];
    try{if(kk==='c'||kk==='p'){const j=await fetch(`https://api.jikan.moe/v4/${kk==='c'?'characters':'people'}?q=${encodeURIComponent(q)}&limit=12&order_by=favorites&sort=desc`).then(r=>r.json());
        ext=(j.data||[]).map(x=>({k:kk,id:x.mal_id,name:x.name,img:((x.images||{}).jpg||{}).image_url||'',sub:[x.name_kanji||x.family_name&&x.given_name&&`${x.family_name} ${x.given_name}`,x.favorites?fmt(x.favorites)+' favourites':''].filter(Boolean).join(' · ')}))}
      else{const r=await viaApi(kk==='a'?'anime':'manga',q);ext=(r||[]).filter(x=>x.malId).map(x=>({k:kk,id:x.malId,name:x.t,img:x.img||'',sub:[x.meta&&x.meta.split(' · ')[0],x.y].filter(Boolean).join(' · ')}))}}catch(e){}
    ext=ext.filter(x=>!seen.has(x.id)).map(x=>(x.img=x.img&&!/questionmark/.test(x.img)?x.img.replace(/\?.*$/,''):'',x));
    const ex=$('#hp_ext');if(!ex||kk!==k)return;ex.innerHTML=ext.length?`<div class="small muted" style="margin-bottom:6px">On MyAnimeList</div><div class="pgrid">${ext.map((x,i)=>tile(x,i,'e')).join('')}</div>`:'<div class="muted small">Nothing more found. MyAnimeList may be busy, try again in a moment.</div>';
    ex.querySelectorAll('[data-hp^="e:"]').forEach(b=>b.onclick=()=>onPick(ext[+b.dataset.hp.slice(2)]))};
  $('#hp_f').onsubmit=e=>{e.preventDefault();go()};$('#hp_q').focus()}
function hofAdd(ref){
  if(ref.startsWith('mf:')){const t=document.querySelector(`[data-mfadd="${ref.slice(3)}"]`);if(t)t.click();return}
  if(ref==='gv')return pickGame();
  if(ref==='c'||ref==='sp')return addCouple(ref);
  const p=ref.split(':'),s=D.hof.blog[+p[1]].secs[+p[2]],seg=hSeg(s,+p[1]);
  const first=(s[2][0]||'')[0];const kinds=seg==='a'?['a']:seg==='m'?['m']:first==='p'||/\b(va|people|seiyuu)/i.test(s[0])?['p','c']:['c','p'];
  pickHof(kinds,'Add to '+s[0],x=>{const L=hofList(D.hof,ref);if(L.some(c=>c.startsWith(x.k+x.id+'~')))return toast('Already there.');
    hofSave(H=>{const T=hofList(H,ref);if(!T||T.some(c=>c.startsWith(x.k+x.id+'~')))return false;T.push(hCode(x))},'Hall of Fame: add '+x.name+' to '+s[0]).then(ok=>{if(ok)closeM()})})}
// a couple: pick both characters, then name it
function addCouple(ref){const st=[];
  const step=()=>pickHof(['c'],st.length?`Second character (with ${st[0].name})`:'First character of the couple',x=>{st.push(x);if(st.length<2)return step();
    const [a,b]=st,f=n=>String(n).split(' ')[0];
    modal('anime','Add a couple',`<div style="grid-column:1/-1"><h2>Add a couple</h2><div class="eform">${fld('cp_n','Couple name',f(a.name)+' and '+f(b.name))}${fld('cp_s','Anime',(D.charInfo&&D.charInfo[a.id]&&((D.charInfo[a.id].anime||[])[0]||[])[1])||'')}</div>
    <div style="display:flex;gap:8px;margin-top:12px"><button class="btn pri" id="cp_ok">Add couple</button></div></div>`);
    $('#cp_ok').onclick=()=>hofSave(H=>{(ref==='sp'?H.specialCouples.pairs:H.couples).push([gv('cp_n')||'Couple',gv('cp_s'),[hCode(a),hCode(b)]])},'Hall of Fame: add couple '+gv('cp_n')).then(ok=>{if(ok)closeM()})});
  step()}
function pickGame(){
  modal('games','Add a favourite game',`<div style="grid-column:1/-1"><h2>Add a favourite game</h2><input id="pg_q" placeholder="Filter your games" style="width:100%;margin-top:12px;border:1px solid var(--line2);padding:10px 12px;background:var(--panel);outline:none"><div id="pg_l" class="pgrid" style="margin-top:12px"></div></div>`);
  const draw=()=>{const n=norm(gv('pg_q'));const L=games.filter(g=>!D.gvFav.includes(g.t)&&(!n||norm(g.t).includes(n))).slice(0,40);
    $('#pg_l').innerHTML=L.map((g,i)=>`<button type="button" class="ptile" data-pg="${i}">${cover(g.t,g.img||'','')}<span class="pn">${esc(g.t)}</span><span class="ps">${esc(g.shelf||'')}</span></button>`).join('')||'<div class="muted small">No games match.</div>';
    document.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{const g=L[+b.dataset.pg];D.gvFav=[...D.gvFav,g.t];closeM();persist('games','Add '+g.t+' to favourite games','')})};
  $('#pg_q').oninput=draw;draw()}
// rename, describe or delete a blog section; or start a new one
function hofSection(ref){const p=ref.split(':'),s=D.hof.blog[+p[1]].secs[+p[2]];
  modal('anime','Section',`<div style="grid-column:1/-1"><h2>Section</h2><div class="eform">${fld('hs_t','Title',s[0])}${fld('hs_d','Description',s[1],'textarea')}</div>
  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn pri" id="hs_ok">Save</button><button class="btn" id="hs_del" style="margin-left:auto;color:var(--s4)">Delete section</button></div></div>`);
  const same=x=>x&&x[0]===s[0]&&JSON.stringify(x[2])===JSON.stringify(s[2]);
  $('#hs_ok').onclick=()=>hofSave(H=>{const t=H.blog[+p[1]].secs.find(same);if(!t)return false;const seg=hSeg(t,+p[1]);t[0]=gv('hs_t')||t[0];t[1]=gv('hs_d');if(seg&&!t[3])t[3]=seg},'Hall of Fame: edit section '+s[0]).then(ok=>{if(ok)closeM()});
  const d=$('#hs_del');d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent=`Tap again to delete (${s[2].length} inside)`;return}
    hofSave(H=>{const L=H.blog[+p[1]].secs,i=L.findIndex(same);if(i<0)return false;L.splice(i,1)},'Hall of Fame: delete section '+s[0]).then(ok=>{if(ok)closeM()})}}
function hofNewSection(where){const [gi,seg]=where.split(':');
  modal('anime','New section',`<div style="grid-column:1/-1"><h2>New section</h2><div class="eform">${fld('hs_t','Title','')}${fld('hs_d','Description','','textarea')}</div>
  <div style="margin-top:12px"><button class="btn pri" id="hs_ok">Create</button></div></div>`);
  $('#hs_ok').onclick=()=>{const t=gv('hs_t');if(!t)return toast('Give it a title.',true);
    hofSave(H=>{H.blog[+gi].secs.push(seg?[t,gv('hs_d'),[],seg]:[t,gv('hs_d'),[]])},'Hall of Fame: new section '+t).then(ok=>{if(ok)closeM()})}}
function hofEditBind(){if(!ED.on)return;
  document.querySelectorAll('[data-hadd]').forEach(b=>b.onclick=()=>hofAdd(b.dataset.hadd));
  document.querySelectorAll('[data-hord]').forEach(b=>b.onclick=()=>hofReorder(b.dataset.hord));
  document.querySelectorAll('[data-hsec]').forEach(b=>b.onclick=()=>hofSection(b.dataset.hsec));
  document.querySelectorAll('[data-hnew]').forEach(b=>b.onclick=()=>hofNewSection(b.dataset.hnew));
  document.querySelectorAll('[data-hdel]').forEach(b=>b.onclick=e=>{e.stopPropagation();e.preventDefault();const [ref,pos]=b.dataset.hdel.split('|');hofDel(ref,+pos,b)})}

/* ---------- "Add to": every Overview and Hall of Fame list that fits a character, person, anime, manga, singer or song ---------- */
function addToLists(it){const H=D.hof,L=[];
  const blog=(gi,seg,grp)=>H.blog[gi].secs.forEach((s,si)=>{if(!seg||hSeg(s,gi)===seg)L.push({grp,label:s[0],ref:`b:${gi}:${si}`})});
  if(it.k==='c'||it.k==='p'){blog(0,'c','Hall · Honorary favourites');blog(1,'','Hall · Character corner');blog(2,'','Hall · Waifus')}
  if(it.k==='a'||it.k==='m'){L.push({grp:'Overview',label:it.k==='a'?'Favorite anime':'Favorite manga',ref:'ov:'+(it.k==='a'?'anime':'manga')});blog(0,it.k,'Hall · Honorary favourites')}
  if(it.k==='artist'){L.push({grp:'Overview',label:'Favorite singers',ref:'ov:singers'});MFS.filter(s=>s[2]==='artist').forEach(s=>L.push({grp:'Hall · Music',label:s[1],ref:'mf:'+s[0]}))}
  if(it.k==='song')MFS.filter(s=>s[2]==='song').forEach(s=>L.push({grp:'Hall · Music',label:s[1],ref:'mf:'+s[0]}));
  return L}
function addToHas(ref,it){
  if(ref.startsWith('ov:'))return ovFavList(ref.slice(3)).some(x=>String(x.id)===String(it.id));
  if(ref.startsWith('mf:'))return (MF[ref.slice(3)]||[]).some(x=>x.id===it.id);
  return (hofList(D.hof,ref)||[]).some(c=>c.startsWith(it.k+it.id+'~'))}
async function addToToggle(ref,it){const has=addToHas(ref,it);
  if(ref.startsWith('ov:')){const k=ref.slice(3),L=ovFavList(k);return saveOvFavs(k,has?L.filter(x=>String(x.id)!==String(it.id)):[...L,{id:it.id,t:it.name,img:it.img||''}],(has?'Take ':'Add ')+it.name+(has?' off':' to')+' overview favourites')}
  if(ref.startsWith('mf:')){const k=ref.slice(3),L=MF[k]||[];const x=it.k==='artist'?{id:it.id,t:it.name,img:it.img||''}:{id:it.id,n:it.name,ar:it.ar||[],al:it.al||'',img:it.img||'',ms:it.ms||0,y:it.y||''};
    return saveMF({[k]:has?L.filter(y=>y.id!==it.id):[...L,x]},'Music favourites: '+(has?'remove ':'add ')+it.name)}
  return hofSave(H=>{const T=hofList(H,ref);if(!T)return false;const i=T.findIndex(c=>c.startsWith(it.k+it.id+'~'));if(has){if(i<0)return false;T.splice(i,1)}else{if(i>=0)return false;T.push(hCode({k:it.k,id:it.id,name:it.name,img:it.img}))}},'Hall of Fame: '+(has?'remove ':'add ')+it.name)}
async function addToModal(it){await mfLoad();const L=addToLists(it);
  modal(it.k==='artist'||it.k==='song'?'music':'anime','Add to',`<div style="grid-column:1/-1"><h2>Add ${esc(it.name)} to…</h2><div class="small muted">Tap a list to add or take it off. ✓ means it's already there.</div><div id="at_l" style="margin-top:12px"></div></div>`);
  const draw=()=>{let g='';$('#at_l').innerHTML=L.map((x,i)=>{const h=g!==x.grp?`<div class="small muted" style="margin:12px 0 6px">${esc(x.grp)}</div>`:'';g=x.grp;const on=addToHas(x.ref,it);
      return `${h}<button type="button" class="atrow${on?' on':''}" data-at2="${i}"><b>${on?'✓':'＋'}</b><span>${esc(x.label)}</span></button>`}).join('')||'<div class="muted">No lists fit this one.</div>';
    document.querySelectorAll('[data-at2]').forEach(b=>b.onclick=async()=>{if(b.disabled)return;b.disabled=true;b.querySelector('b').innerHTML='<span class="spin"></span>';await addToToggle(L[+b.dataset.at2].ref,it);if($('#at_l'))draw()})};
  draw()}
// adds the "Add to" button to the window that is open (edit mode only)
function addToHook(it){if(!ED.on||!OWNER())return;const m=$('#modal');if(!m)return;const a=m.querySelector('a.btn[target="_blank"]');const row=a&&a.parentElement;if(!row||row.querySelector('[data-addto]'))return;
  const b=document.createElement('button');b.className='btn';b.dataset.addto=1;b.textContent='＋ Add to…';b.onclick=()=>addToModal(it);row.appendChild(b)}
/* ---------- editor (games & books, saved to GitHub) ---------- */
const REPO='SatsugaiDeAtsu/saturn-collections';
const ED={get token(){return store.get('gh_token','')},set token(v){store.set('gh_token',v)},get on(){return !!store.get('edit_on',false)&&!!this.token},set on(v){store.set('edit_on',!!v)}};
const b64=s=>btoa(unescape(encodeURIComponent(s)));
async function ghSave(path,obj,msg){
  const api=`https://api.github.com/repos/${REPO}/contents/${path}`;
  const h={Authorization:'Bearer '+ED.token,Accept:'application/vnd.github+json'};
  const cur=await fetch(api+'?ref=main&_='+Date.now(),{headers:h,cache:'no-store'});
  if(cur.status===401||cur.status===403)throw new Error('GitHub refused the token. Check that it has Contents: read and write for saturn-collections.');
  let sha=cur.ok?(await cur.json()).sha:undefined;
  for(let i=0;i<3;i++){
    const r=await fetch(api,{method:'PUT',headers:h,body:JSON.stringify({message:msg,content:b64(JSON.stringify(obj,null,0)),sha,branch:'main'})});
    if(r.ok)return;
    const e=await r.json().catch(()=>({}));
    const m=/is at ([0-9a-f]{40})/.exec(e.message||'');
    if(r.status===409&&m){sha=m[1];continue}
    throw new Error(e.message||('GitHub error '+r.status));
  }
  throw new Error('GitHub kept reporting a newer version. Try again in a minute.');
}
function toast(msg,bad){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el)}el.textContent=msg;el.className='show'+(bad?' bad':'');clearTimeout(toast.t);toast.t=setTimeout(()=>el.className='',bad?7000:3500)}
function editSetup(){
  modal('overview','Edit mode',`<div style="grid-column:1/-1"><h2>Turn on editing</h2>
  <p class="muted" style="margin:6px 0 12px">Paste your GitHub access token. It's saved only in this browser on this device and is sent only to GitHub.</p>
  <input id="tok" type="password" placeholder="github_pat_..." style="width:100%;padding:10px;border:1px solid var(--line2);background:var(--panel)" value="">
  <div id="tokerr" class="small" style="color:var(--s4);margin-top:6px"></div>
  <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>MyAnimeList</b><p class="muted small" style="margin:4px 0 8px">${MALA.on?'Connected. Anime and manga edits go straight to MAL.':'Connect once so anime and manga edits save to MAL.'}</p><button class="btn" id="malc">${MALA.on?'Reconnect MAL':'Connect MAL'}</button>${MALA.on?' <button class="btn" id="malx">Disconnect</button>':''}</div>
  ${ED.token?`<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>MAL sync</b><p class="muted small" style="margin:4px 0 8px">${(D.malQ||[]).length?`⏳ ${(D.malQ||[]).length} change${(D.malQ||[]).length>1?'s':''} waiting for MyAnimeList.`:'Nothing waiting. Everything is on MyAnimeList.'} ${D.malSync?'Hourly sync is on.':'Hourly sync is not set up yet.'}</p><button class="btn" id="mq_now">Sync now</button> <button class="btn" id="mq_hour">${D.malSync?'Reconnect':'Set up'} hourly sync</button></div>`:''}
  ${ED.token?`<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>Refresh now</b><p class="muted small" style="margin:4px 0 8px">Pull the latest from MAL, Letterboxd, your blogs and Medium without waiting for the nightly update. Takes about 3 to 5 minutes, then reload the page.</p><button class="btn" id="refnow">Refresh my data</button> <span id="refmsg" class="small muted"></span></div>`:''}
  ${ED.token?`<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>Approved manga</b><p class="muted small" style="margin:4px 0 8px">Manga that MAL tags as Erotica only show up once you approve them here. Paste a MAL manga link or ID.</p>
  <div style="display:flex"><input id="ma_in" placeholder="https://myanimelist.net/manga/12345" style="flex:1;padding:8px;border:1px solid var(--line2);background:var(--panel);color:var(--ink)"><button class="btn" id="ma_add" style="border-radius:0">Approve</button></div>
  <div id="ma_list" class="small" style="margin-top:8px">${(SET.manga_allow||[]).map(id=>`<span class="chip" style="margin:0 6px 6px 0">${id} <a href="#" data-ma="${id}" aria-label="Remove ${id}" style="color:var(--s4)">✕</a></span>`).join('')||'<span class="muted">None yet.</span>'}</div><div id="ma_msg" class="small muted"></div></div>`:''}
  <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)"><b>Clear saved copy</b><p class="muted small" style="margin:4px 0 8px">Removes the pictures and lists this browser has saved, then reloads fresh from the site. Your token and settings stay.</p><button class="btn" onclick="scClear()">Clear and reload</button></div>
  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn pri" id="toksave">Save and turn on</button>${ED.token?'<button class="btn" id="tokoff">Turn off editing</button><button class="btn" id="tokdel">Forget token and hide editing on this device</button>':''}</div></div>`);
  const rn=$('#refnow');if(rn)rn.onclick=async()=>{rn.disabled=true;$('#refmsg').textContent='Starting…';try{await ghSave('data/mal_touch.json',{t:Date.now()},'Manual refresh');$('#refmsg').textContent='Started. Reload the site in about 5 minutes.'}catch(e){$('#refmsg').textContent='Could not start: '+e.message;rn.disabled=false}};
  $('#toksave').onclick=async()=>{const v=$('#tok').value.trim()||ED.token;if(!v){$('#tokerr').textContent='Paste a token first.';return}
    $('#tokerr').textContent='Checking…';
    const r=await fetch(`https://api.github.com/repos/${REPO}`,{headers:{Authorization:'Bearer '+v}}).catch(()=>null);
    if(!r||!r.ok){$('#tokerr').textContent='That token did not work for saturn-collections.';return}
    const j=await r.json();if(!j.permissions||!j.permissions.push){$('#tokerr').textContent='The token works but cannot save. Give it Contents: read and write.';return}
    ED.token=v;ED.on=true;closeM();syncEditBtn();render();toast('Editing is on')};
  const saveAllow=async(list,msg)=>{$('#ma_msg').textContent='Saving…';
    try{const cur=await ghLoad('data/settings.json');cur.manga_allow=list;Object.assign(SET,cur);await ghSave('data/settings.json',cur,msg);await ghSave('data/mal_touch.json',{t:Date.now()},'Refresh after approving manga');$('#ma_msg').textContent='Saved. The manga list refreshes in a couple of minutes.';editSetup()}catch(e){$('#ma_msg').textContent='Not saved: '+e.message}};
  const maa=$('#ma_add');if(maa)maa.onclick=()=>{const m=(gv('ma_in').match(/(?:manga\/)?(\d+)/)||[])[1];if(!m){$('#ma_msg').textContent='Paste a MAL manga link or its number.';return}
    const id=+m;const L=SET.manga_allow||[];if(L.includes(id)){$('#ma_msg').textContent='Already approved.';return}saveAllow([...L,id],'Approve manga '+id)};
  document.querySelectorAll('[data-ma]').forEach(a=>a.onclick=e=>{e.preventDefault();const id=+a.dataset.ma;saveAllow((SET.manga_allow||[]).filter(x=>x!==id),'Unapprove manga '+id)});
  {const a=$('#mq_now');if(a)a.onclick=()=>malFlush(true);const b=$('#mq_hour');if(b)b.onclick=()=>{store.set('mal_sync_setup',1);malConnect()}}
  $('#malc').onclick=malConnect;const mx=$('#malx');if(mx)mx.onclick=()=>{MALA.t=null;closeM();toast('MAL disconnected on this device')};
  const off=$('#tokoff');if(off)off.onclick=()=>{ED.on=false;closeM();syncEditBtn();render()};
  const del=$('#tokdel');if(del)del.onclick=()=>{ED.token='';ED.on=false;store.set('owner',false);store.set('drpw','');DR=null;try{sessionStorage.removeItem('sc_drpw')}catch(x){}closeM();syncEditBtn();render();toast('Token removed from this browser')};
}
const OWNER=()=>!!store.get('owner',false)||!!ED.token;
function syncEditBtn(){const b=$('#editbtn');if(b){b.style.display=OWNER()?'':'none';b.classList.toggle('on',ED.on);b.title=ED.on?'Editing is on':'Edit mode'}}
const fld=(id,label,val,type,extra)=>`<label class="ef"><span>${label}</span>${type==='textarea'?`<textarea id="${id}" rows="4">${esc(val||'')}</textarea>`:type&&type.startsWith('select:')?`<select id="${id}">${type.slice(7).split('|').map(o=>{const [v,l]=o.split('=');return `<option value="${esc(v)}" ${String(val)===v?'selected':''}>${esc(l||v)}</option>`}).join('')}</select>`:`<input id="${id}" type="${type||'text'}" value="${esc(val==null?'':val)}" ${extra||''}>`}</label>`;
const gv=id=>{const el=$('#'+id);return el?el.value.trim():''};
const list=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
const today=()=>new Date().toISOString().slice(0,10);
function rebuildGames(){games.length=0;D.games.forEach((g,i)=>games.push(Object.assign({i,n:norm(g.t+' '+(g.fr||[]).join(' '))},g,{img:g.img||(D.gameCovers||{})[g.id]||''},GDEF(g))))}
function rebuildBooks(){books.length=0;D.books.forEach((b,i)=>books.push(Object.assign({},b,{img:b.img||BCOV[b.id]||'',i,title:b.t,n:norm(b.t+' '+b.a+' '+(b.sh||[]).join(' '))})))}
async function ghLoad(path){
  const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${path}?ref=main&_=${Date.now()}`,{headers:{Authorization:'Bearer '+ED.token,Accept:'application/vnd.github.raw+json'},cache:'no-store'});
  if(!r.ok)throw new Error('Could not read the latest copy ('+r.status+')');return r.json();
}
async function persist(kind,msg,id,del){
  toast('Saving…');
  try{
    // start from the newest saved file so changes made elsewhere (or by updates) are never lost
    const path=kind==='games'?'data/games.json':'data/books.json',key=kind==='games'?'games':'books';
    const cur=await ghLoad(path);const L=cur[key]||[];const mine=D[key].find(x=>x.id===id);
    const at=L.findIndex(x=>x.id===id);
    if(del){if(at>=0)L.splice(at,1)}else if(mine){if(at>=0)L[at]=mine;else L.unshift(mine)}
    if(kind==='games'){cur.gvFav=D.gvFav;cur.gvProfile=cur.gvProfile||D.gvProfile}
    cur[key]=L;await ghSave(path,cur,msg);
    D[key].length=0;L.forEach(x=>D[key].push(x));if(kind==='games')rebuildGames();else rebuildBooks();render();
    toast('Saved. The live site updates in about a minute.');
  }catch(e){toast('Not saved: '+e.message,true)}
}
function editGame(g){
  const isNew=!g||!!g.__new;g=g||{};
  modal('games',isNew?'Add game':'Edit game',`<div style="grid-column:1/-1"><h2>${isNew?'Add a game':esc(g.t)}</h2>
  ${isNew?`<div class="ef" style="margin-bottom:10px"><span>Find it (fills in the details)</span><div style="display:flex"><input id="g_q" placeholder="Game title" value="${esc(g.t||'')}" style="flex:1"><button class="btn" id="g_find" style="border-radius:0">Find</button></div><div id="g_res" class="small"></div></div>`:''}<div class="eform">
  ${fld('e_t','Title',g.t)}
  ${fld('e_shelf','Shelf',g.shelf||'Backlog','select:Playing|Replaying|Played|Backlog|Wish List|Retired')}
  ${fld('e_r','Your rating (0 to 5)',g.r||0,'number','min="0" max="5" step="0.5"')}
  ${fld('e_rp','Times replayed',g.rp||0,'number','min="0" step="1"')}
  ${fld('e_hrs','Hours played',g.hrsEst?'':(g.hrs||''),'number','min="0" step="0.5"'+(g.hrsEst&&g.hrs?' placeholder="≈ '+g.hrs+' (estimate, type your own)"':''))}
  <div class="ef" style="grid-column:1/-1"><span>DLC</span><div class="small muted" id="e_dds" style="margin-bottom:6px"></div><div id="e_dlcs" class="dlcgrid"></div><div style="display:flex;margin-top:6px"><input id="e_dlcn" placeholder="Missing one? Type its name" style="flex:1"><button class="btn" id="e_dlca" type="button" style="border-radius:0">Add</button></div></div>
  ${fld('e_pf','Platforms (comma separated)',(g.pf||[]).join(', '))}
  ${fld('e_g','Genres (comma separated)',(g.g||[]).join(', '))}
  ${fld('e_dev','Developer',(g.dev||[]).join(', '))}
  ${fld('e_rel','Release date',g.rel||'','date')}
  ${fld('e_rvt','Review title',g.rvt)}
  ${fld('e_rv','Review',g.rv,'textarea')}
  ${fld('e_img','Cover image link (optional, leave empty for the automatic cover)',!isNew&&D.games[g.i]?D.games[g.i].img||'':g.img||'','url','placeholder="https://..."')}
  <label class="ef"><span>Favourite</span><select id="e_fav"><option value="0">No</option><option value="1" ${D.gvFav.includes(g.t)?'selected':''}>Yes</option></select></label>
  </div><div class="small" id="e_err" style="color:var(--s4)"></div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" id="e_save">${isNew?'Add game':'Save changes'}</button>${isNew?'':'<button class="btn" id="e_del" style="margin-left:auto;color:var(--s4)">Delete</button>'}</div></div>`);
  let DL=(g.dlcs||[]).map(d=>({...d}));
  const drawD=()=>{$('#e_dds').textContent=DL.length?`Tap the ones you've played · ${DL.filter(d=>d.p).length} of ${DL.length} played`:'No story DLC known for this game. New ones are picked up each week, or add one below.';
    $('#e_dlcs').innerHTML=DL.map((d,i)=>dlcTile(d,i,true)).join('');
    document.querySelectorAll('[data-dp]').forEach(c=>c.onclick=e=>{if(e.target.closest('[data-dx]'))return;e.preventDefault();DL[+c.dataset.dp].p=DL[+c.dataset.dp].p?0:1;drawD()});
    document.querySelectorAll('[data-dx]').forEach(b=>b.onclick=e=>{e.preventDefault();DL.splice(+b.dataset.dx,1);drawD()})};
  drawD();$('#e_dlca').onclick=()=>{const n=gv('e_dlcn').trim();if(!n)return;DL.push({n,p:0,mine:1,img:'',base:g.img||''});$('#e_dlcn').value='';drawD()};
  const gf=$('#g_find');if(gf)gf.onclick=async()=>{const q=gv('g_q');if(!q)return;$('#g_res').textContent='Searching…';
    try{const L=await viaApi('games',q);$('#g_res').innerHTML=L&&L.length?L.slice(0,6).map((x,i)=>`<a class="link" href="#games" data-gp="${i}" style="display:block;padding:4px 0">${esc(x.t)} ${x.y?'('+x.y+')':''} · ${esc(x.meta)}</a>`).join(''):'Nothing found. Fill it in by hand.';
      document.querySelectorAll('[data-gp]').forEach(a=>a.onclick=e=>{e.preventDefault();const x=L[+a.dataset.gp];$('#e_t').value=x.t;$('#e_pf').value=(x.pf||[]).join(', ');$('#e_g').value=(x.g||[]).join(', ');$('#e_dev').value=(x.dev||[]).join(', ');if(x.rel)$('#e_rel').value=x.rel;$('#e_img').value=x.img||'';$('#g_res').textContent='Filled in. Check it and save.'})}
    catch(e){$('#g_res').textContent='Search failed. Fill it in by hand.'}};
  const SHX=new Set(['read','currently-reading','to-read']);
  let SH=[...new Set(books.flatMap(x=>x.sh||[]).filter(x=>!SHX.has(x)))].sort();let MY=new Set(($('#e_shl')?(typeof b!=='undefined'?(b.sh||[]):[]):[]).filter(x=>!SHX.has(x)));
  const drawSh=()=>{$('#e_shs').textContent=MY.size?[...MY].join(', ')+' ▾':'Choose shelves ▾';
    $('#e_shl').innerHTML=SH.map(x=>`<label class="shrow"><input type="checkbox" value="${esc(x)}" ${MY.has(x)?'checked':''}> ${esc(x)}</label>`).join('')||'<span class="muted small">No shelves yet.</span>';
    $('#e_shl').querySelectorAll('input').forEach(c=>c.onchange=()=>{c.checked?MY.add(c.value):MY.delete(c.value);$('#e_sh').value=[...MY].join(', ');$('#e_shs').textContent=MY.size?[...MY].join(', ')+' ▾':'Choose shelves ▾'})};
  if($('#e_shl')){drawSh();$('#e_sha').onclick=()=>{const n=gv('e_shn').toLowerCase().replace(/\s+/g,'-');if(!n)return;if(!SH.includes(n))SH.push(n);MY.add(n);$('#e_shn').value='';$('#e_sh').value=[...MY].join(', ');drawSh()}}
  {const sh=$('#e_shelf');if(sh)sh.addEventListener('change',()=>{const h=$('#e_hrs');if(sh.value==='Played'&&h&&!h.value&&g&&g.avg)h.value=g.avg})}
  $('#e_save').onclick=()=>{
    const t=gv('e_t');if(!t){$('#e_err').textContent='Give it a title.';return}
    const raw=isNew?{id:Date.now(),u:'',fr:[],pub:[],log:[],shelves:[],rvd:''}:D.games[g.i];
    const oldT=raw.t;const shelf=gv('e_shelf');
    if(isNew||raw.shelf!==shelf)raw.added=today();
    if(!isNew&&((raw.shelf==='Replaying'&&shelf!=='Replaying'&&shelf!=='Wish List'&&shelf!=='Backlog')||(+gv('e_rp')||0)>(raw.rp||0))){raw.rpd=today();raw.added=today()}
    Object.assign(raw,{img:gv('e_img'),t,shelf,shelves:[shelf],r:+gv('e_r')||0,pf:list(gv('e_pf')),g:list(gv('e_g')),dev:list(gv('e_dev')),rel:gv('e_rel'),rvt:gv('e_rvt'),rv:gv('e_rv'),rp:+gv('e_rp')||0,dlcs:DL.filter(d=>d.p||d.mine).map(d=>({n:d.n,p:d.p?1:0}))});
    const nh=+gv('e_hrs')||0;if(nh){raw.hrs=nh;delete raw.hrsEst}else if(gv('e_hrs')===''&&!raw.hrsEst){delete raw.hrs}
    if(raw.rv&&!raw.rvd)raw.rvd=today();
    if(isNew)D.games.unshift(raw);
    D.gvFav=D.gvFav.filter(n=>n!==oldT&&n!==t);if(gv('e_fav')==='1')D.gvFav.push(t);
    rebuildGames();closeM();render();persist('games',(isNew?'Add game: ':'Edit game: ')+t,raw.id);
  };
  const d=$('#e_del');if(d)d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to delete';return}
    D.games.splice(g.i,1);D.gvFav=D.gvFav.filter(n=>n!==g.t);rebuildGames();closeM();render();persist('games','Delete game: '+g.t,g.id,true)};
}
function editBook(b){
  const isNew=!b||!!b.__new;b=b||{};
  modal('books',isNew?'Add book':'Edit book',`<div style="grid-column:1/-1"><h2>${isNew?'Add a book':esc(b.t)}</h2>
  ${isNew?`<div class="ef" style="margin-bottom:10px"><span>Find it (fills in the details)</span><div style="display:flex"><input id="e_q" placeholder="Title or author" style="flex:1"><button class="btn" id="e_find" style="border-radius:0">Find</button></div><div id="e_res" class="small"></div></div>`:''}
  <div class="eform">
  ${fld('e_t','Title',b.t)}
  ${fld('e_ur','Urdu title (optional)',b.ur)}
  ${fld('e_a','Author',b.a)}
  ${fld('e_st','Status',b.st||'toread','select:read=Read|reading=Reading|toread=Want to read|dnf=Did not finish|hold=On hold')}
  ${fld('e_r','Your rating (0 to 5)',b.r||0,'number','min="0" max="5" step="0.25"')}
  ${fld('e_p','Pages',b.p||'','number','min="0"')}
  ${fld('e_y','First published (year)',b.y||'','number')}
  ${fld('e_dr','Date finished',b.dr||'','date')}
  ${fld('e_rr','Times reread',b.rr||0,'number','min="0" step="1"')}
  <div class="ef" style="grid-column:1/-1"><span>Shelves</span><input type="hidden" id="e_sh" value="${esc((b.sh||[]).join(', '))}"><details class="shdd"><summary id="e_shs"></summary><div id="e_shl" class="shl"></div><div style="display:flex;margin-top:8px"><input id="e_shn" placeholder="New shelf name" style="flex:1"><button class="btn" type="button" id="e_sha" style="border-radius:0">Create</button></div></details></div>
  ${fld('e_rv','Review',b.rv,'textarea')}
  ${fld('e_img','Cover image link (optional)',!isNew&&D.books[b.i]?D.books[b.i].img||'':b.img||'','url','placeholder="https://..."')}<div class="ef"><span>Or your own picture</span><div style="display:flex;gap:8px;align-items:center"><button type="button" class="btn" id="e_up">Upload a cover</button><span class="small muted" id="e_upm"></span></div><input type="file" id="e_upf" accept="image/*" hidden></div></div>
  <div class="small" id="e_err" style="color:var(--s4)"></div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" id="e_save">${isNew?'Add book':'Save changes'}</button>${isNew?'':'<button class="btn" id="e_del" style="margin-left:auto;color:var(--s4)">Delete</button>'}</div></div>`);
  const f=$('#e_find');if(f)f.onclick=async()=>{const q=gv('e_q');if(!q)return;$('#e_res').textContent='Searching…';
    try{const r=await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=6&fields=title,author_name,first_publish_year,cover_i,number_of_pages_median`).then(r=>r.json());
      const docs=r.docs||[];$('#e_res').innerHTML=docs.length?docs.map((d,i)=>`<a class="link" href="#books" data-pick="${i}" style="display:block;padding:4px 0">${esc(d.title)} · ${esc((d.author_name||[])[0]||'')} ${d.first_publish_year||''}</a>`).join(''):'Nothing found. Fill it in by hand.';
      document.querySelectorAll('[data-pick]').forEach(a=>a.onclick=e=>{e.preventDefault();const d=docs[+a.dataset.pick];$('#e_t').value=d.title;$('#e_a').value=(d.author_name||[])[0]||'';$('#e_y').value=d.first_publish_year||'';$('#e_p').value=d.number_of_pages_median||'';$('#e_img').value=d.cover_i?`https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`:'';$('#e_res').textContent='Filled in. Check it and save.'});
    }catch(e){$('#e_res').textContent='Search failed. Fill it in by hand.'}};
  const SHX=new Set(['read','currently-reading','to-read']);
  let SH=[...new Set(books.flatMap(x=>x.sh||[]).filter(x=>!SHX.has(x)))].sort();let MY=new Set(($('#e_shl')?(typeof b!=='undefined'?(b.sh||[]):[]):[]).filter(x=>!SHX.has(x)));
  const drawSh=()=>{$('#e_shs').textContent=MY.size?[...MY].join(', ')+' ▾':'Choose shelves ▾';
    $('#e_shl').innerHTML=SH.map(x=>`<label class="shrow"><input type="checkbox" value="${esc(x)}" ${MY.has(x)?'checked':''}> ${esc(x)}</label>`).join('')||'<span class="muted small">No shelves yet.</span>';
    $('#e_shl').querySelectorAll('input').forEach(c=>c.onchange=()=>{c.checked?MY.add(c.value):MY.delete(c.value);$('#e_sh').value=[...MY].join(', ');$('#e_shs').textContent=MY.size?[...MY].join(', ')+' ▾':'Choose shelves ▾'})};
  if($('#e_shl')){drawSh();$('#e_sha').onclick=()=>{const n=gv('e_shn').toLowerCase().replace(/\s+/g,'-');if(!n)return;if(!SH.includes(n))SH.push(n);MY.add(n);$('#e_shn').value='';$('#e_sh').value=[...MY].join(', ');drawSh()}}
  {const st=$('#e_st');if(st)st.addEventListener('change',()=>{if(st.value==='read'&&$('#e_dr')&&!$('#e_dr').value)$('#e_dr').value=new Date().toISOString().slice(0,10)})}
  {const u=$('#e_up');if(u){u.onclick=()=>$('#e_upf').click();$('#e_upf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#e_upm').textContent='Uploading…';
    try{const {path}=await uploadPic(f,'book-'+(b.id||'new'),'b');$('#e_img').value=path;$('#e_upm').textContent='Uploaded. Save to keep it.'}catch(err){$('#e_upm').textContent='Not uploaded: '+err.message}}}}
  $('#e_save').onclick=()=>{
    const t=gv('e_t');if(!t){$('#e_err').textContent='Give it a title.';return}
    const raw=isNew?{id:'s'+Date.now(),d:today()}:D.books[b.i];
    const st=gv('e_st'),rr=+gv('e_rr')||0;
    if(!isNew&&raw.st!==st)raw.sd=today();
    if(rr>(raw.rr||0)){raw.rrd=today();if(st==='read'&&gv('e_dr')===(raw.dr||''))$('#e_dr').value=today()}
    raw.rr=rr;
    Object.assign(raw,{t,ur:gv('e_ur'),a:gv('e_a'),st,r:+gv('e_r')||0,p:+gv('e_p')||0,y:+gv('e_y')||0,dr:gv('e_dr')||(st==='read'&&raw.st!=='read'?today():raw.dr||''),sh:list(gv('e_sh')),rv:gv('e_rv'),img:gv('e_img')});
    if(isNew)D.books.unshift(raw);
    rebuildBooks();closeM();render();persist('books',(isNew?'Add book: ':'Edit book: ')+t,raw.id);
  };
  const d=$('#e_del');if(d)d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to delete';return}
    D.books.splice(b.i,1);rebuildBooks();closeM();render();persist('books','Delete book: '+b.t,b.id,true)};
}

/* ---------- rotating quotes ---------- */
let quoteT=null,quoteI=Math.floor(Math.random()*1000);
function startQuotes(){
  clearInterval(quoteT);if(!window.__QS)window.__QS=(D.quotes||[]).filter(q=>q&&q.t).map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);const Q=window.__QS;if(!Q.length)return;
  const show=()=>{const el=$('#quote');if(!el)return clearInterval(quoteT);const q=Q[quoteI%Q.length];quoteI++;
    el.classList.remove('in','out','q-m','q-l');void el.offsetWidth;const L=q.t.length;if(L>260)el.classList.add('q-l');else if(L>120)el.classList.add('q-m');
    const w=q.t.split(' ');const first=w.shift()||'',last=w.length?w.pop():'';
    el.innerHTML=`<span class="qt"><span class="nw"><span class="qm">“</span>${esc(first)}</span>${w.length?' '+esc(w.join(' ')):''}${last?` <span class="nw">${esc(last)}<span class="qm">”</span></span>`:'<span class="qm">”</span>'}</span><span class="qby">(${esc(q.by||'Unknown')})</span>`;
    // shrink long quotes until they fit the box, so nothing is ever cut off
    el.style.fontSize='';el.style.justifyContent='flex-start';let fs=parseFloat(getComputedStyle(el).fontSize);
    while(el.scrollHeight>el.clientHeight+1&&fs>10){fs-=.5;el.style.fontSize=fs+'px'}
    el.style.justifyContent='';el.classList.add('in')};
  const next=()=>{const el=$('#quote');if(!el||route!=='overview')return;const q=Q[(quoteI)%Q.length];const ms=Math.min(18000,5000+q.t.length*35)+3000;quoteT=setTimeout(()=>{const e2=$('#quote');if(!e2||route!=='overview')return;e2.classList.add('out');setTimeout(()=>{show();next()},600)},ms)};
  clearTimeout(quoteT);show();quoteI--;next();quoteI++;
}
function editQuotes(){
  modal('overview','Quotes',`<div style="grid-column:1/-1"><h2>Your quotes</h2><p class="muted small" style="margin:6px 0 10px">One quote per line. To add who said it, end the line with — Name. They rotate on the Overview every few seconds.</p>
  <textarea id="q_all" rows="14" style="width:100%;font:inherit;padding:10px;border:1px solid var(--line2);background:var(--panel);color:var(--ink)">${esc((D.quotes||[]).map(q=>q.t+(q.by?' — '+q.by:'')).join('\n'))}</textarea>
  <div style="margin-top:12px"><button class="btn pri" id="q_save">Save quotes</button></div></div>`);
  $('#q_save').onclick=async()=>{const lines=$('#q_all').value.split('\n').map(s=>s.trim()).filter(Boolean);
    D.quotes=lines.map(l=>{const m=l.match(/^(.*?)\s+[—-]{1,2}\s+([^—-]+)$/);return m?{t:m[1].replace(/^["“]|["”]$/g,''),by:m[2].trim()}:{t:l.replace(/^["“]|["”]$/g,''),by:''}});
    closeM();render();toast('Saving…');try{await ghSave('data/quotes.json',{quotes:D.quotes},'Update quotes');toast('Saved. Live in about a minute.')}catch(e){toast('Not saved: '+e.message,true)}};
}

/* ---------- wrapped ---------- */
let wrYear=null;
function rWrapped(){
  const yOf=d=>d?+String(d).slice(0,4):0;
  const aY=a=>a.up?new Date(a.up*1000).getUTCFullYear():0;
  const years=[...new Set([...((D.musicSum||{}).hyears||[]),...films.map(f=>yOf(f.wd)),...books.map(b=>yOf(b.dr)),...games.map(g=>yOf(g.added)),...anime.filter(a=>a.st===2).map(aY)])].filter(y=>y>2000).sort((a,b)=>b-a);
  if(!wrYear||!years.includes(wrYear))wrYear=years[0];
  const Y=wrYear;
  const fa=anime.filter(a=>a.st===2&&aY(a)===Y), ff=films.filter(f=>yOf(f.wd)===Y), fb=books.filter(b=>b.st==='read'&&yOf(b.dr)===Y), fg=games.filter(g=>yOf(g.added)===Y&&g.shelf==='Played');
  const eps=fa.reduce((s,a)=>s+(a.eps||a.ep),0);
  const gc={};fa.forEach(a=>a.g.forEach(g=>gc[g]=(gc[g]||0)+1));const topG=Object.entries(gc).sort((a,b)=>b[1]-a[1]).slice(0,5);const gm=topG[0]?topG[0][1]:1;
  const months=Array(12).fill(0);ff.forEach(f=>months[+f.wd.slice(5,7)-1]++);fa.forEach(a=>months[new Date(a.up*1000).getUTCMonth()]++);
  const bm=months.indexOf(Math.max(...months));
  const best=[...fa.map(a=>({t:a.t,img:a.img,s:a.sc/2,b:String(a.sc),o:()=>openAnime(a)})),...ff.map(f=>({t:f.t,img:f.img||'',s:f.r,b:f.r+'★',o:()=>openFilm(f)})),...fb.map(b=>({t:b.t,img:b.img||'',s:b.r,b:b.r+'★',o:()=>openBook(b)}))].filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,10);
  window.__wr=best;
  $('#app').innerHTML=`${banner('wrapped','Your '+Y+' Wrapped','Everything you finished this year, in one place.',[],'Saturn Collections')}
  <div class="wr-years">${years.map(y=>`<button data-y="${y}" class="${y===Y?'on':''}">${y}</button>`).join('')}</div>
  <div class="wr-hero">
    <div class="box wr-num" style="--c:var(--anime)"><b>${fa.length}</b><span>anime completed</span><div class="small muted">${fmt(eps)} episodes</div></div>
    <div class="box wr-num" style="--c:var(--film)"><b>${ff.length}</b><span>films watched</span><div class="small muted">${ff.filter(f=>f.r).length} rated</div></div>
    <div class="box wr-num" style="--c:var(--book)"><b>${fb.length}</b><span>books finished</span><div class="small muted">${fmt(fb.reduce((s,b)=>s+b.p,0))} pages</div></div>
    <div class="box wr-num" style="--c:var(--game)"><b>${fg.length}</b><span>games played</span><div class="small muted">added to Played</div></div>
    <div class="box wr-num" style="--c:var(--accent)"><b>${MON[bm]}</b><span>busiest month</span><div class="small muted">${months[bm]} things finished</div></div>
  </div>
  ${best.length?`<section class="box" style="margin-top:16px"><div class="box-h" style="border-top:3px solid var(--gold)"><h2>Top of ${Y}</h2><span class="small muted">your highest scores this year</span></div><div class="box-b"><div class="grid favs">${best.map((x,i)=>`<div class="card" data-wr="${i}">${cover(x.t,x.img,`<span class="badge">${esc(x.b)}</span>`)}<div class="meta"><div class="tt">${esc(x.t)}</div></div></div>`).join('')}</div></div></section>`:''}
  <section class="grid two" style="margin-top:16px">
    <div class="box"><div class="box-h"><h3>Month by month</h3><span class="small muted">anime and films finished</span></div><div class="box-b">${dist(months,MON.map(m=>m[0]),'var(--accent)')}</div></div>
    <div class="box"><div class="box-h"><h3>Top genres</h3><span class="small muted">anime completed in ${Y}</span></div><div class="box-b">${topG.length?topG.map(([g,n])=>`<div class="hbar" style="--c:var(--anime)"><span>${esc(g)}</span><div class="tr"><i style="width:${n/gm*100}%"></i></div><span class="mono muted">${n}</span></div>`).join(''):'<div class="muted">No anime completed this year.</div>'}</div></div>
  </section>
  <div id="wr_music"></div>
  <div class="note">Anime are counted by the date you last updated them on MAL, so a show finished earlier but updated this year shows up here.</div>`;
  document.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{wrYear=+b.dataset.y;rWrapped()});
  document.querySelectorAll('[data-wr]').forEach(el=>el.onclick=()=>best[+el.dataset.wr].o());
  Promise.all([muLoad(),mhLoad()]).then(()=>{const el=$('#wr_music');if(!el||!MH||!MH.years||!MH.years[Y])return;const R=MH.years[Y];R.tt.forEach(([id])=>mhKnow(id));
    const art=n=>{const id=Object.keys(MU.artists).find(k=>MU.artists[k].n===n);return id?`<a href="#" data-mar="${id}">${esc(n)}</a>`:esc(n)};
    el.innerHTML=`<section class="box" style="margin-top:16px"><div class="box-h" style="border-top:3px solid var(--music)"><h2>Music in ${Y}</h2><span class="small muted">${mhH(R.ms)} · ${fmt(R.plays)} plays · ${fmt(R.songs)} songs · ${fmt(R.artists)} artists</span></div>
    <div class="box-b"><section class="grid two"><div><h3 style="margin-bottom:8px">Top artists</h3>${hbarsM(R.ta.slice(0,5).map(([n,ms],i)=>[`${i+1}. ${art(n)}`,ms,mhH(ms)]),'var(--music)')}</div><div><h3 style="margin-bottom:8px">Top songs</h3><div class="mcompact">${R.tt.slice(0,5).map(([id],i)=>mRow(id,i)).join('')}</div></div></section></div></section>`;mBind(el)});
}

/* ---------- MAL connection (through the Cloudflare helper) ---------- */
const SITE_URL='https://satsugaideatsu.github.io/saturn-collections/';
const MALA={get t(){return store.get('mal_auth',null)},set t(v){store.set('mal_auth',v)},get on(){return !!(this.t&&this.t.refresh_token)}};
function malConnect(){
  const v=Array.from(crypto.getRandomValues(new Uint8Array(48)),b=>('0'+b.toString(16)).slice(-2)).join('').slice(0,96);
  const st=Math.random().toString(36).slice(2);store.set('mal_pkce',{v,st});
  location.href=`https://myanimelist.net/v1/oauth2/authorize?response_type=code&client_id=${SET.malClientId}&code_challenge=${v}&code_challenge_method=plain&state=${st}&redirect_uri=${encodeURIComponent(SITE_URL)}`;
}
/* the hourly sync's own MAL sign-in, locked with the passphrase you saved in GitHub as MAL_SYNC_KEY */
async function malSyncSave(rt,file){
  let pass=prompt('Type the same passphrase you saved in GitHub as MAL_SYNC_KEY:');pass=pass&&pass.trim();if(!pass){toast('Hourly sync not set up (no passphrase).',true);return}
  const enc=new TextEncoder(),salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt']);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(rt)));
  const b64=u=>btoa(String.fromCharCode(...u));
  try{await ghSave(file||'data/mal_sync.json',{salt:b64(salt),iv:b64(iv),ct:b64(ct),t:Date.now()},'Hourly MAL sync: sign-in (locked)');D.malSync=1;toast(file?'Almost done: GitHub is finishing the MAL sign-in. Check the pencil menu in about 2 minutes.':'Hourly MAL sync is set up.')}catch(e){toast('Could not save: '+e.message,true)}}
async function malFinish(){
  const p=new URLSearchParams(location.search);const code=p.get('code'),st=p.get('state');if(!code)return;
  history.replaceState(null,'',location.pathname+location.hash);
  const pk=store.get('mal_pkce',null);if(!pk||pk.st!==st){toast('MAL sign-in expired. Try again.',true);return}
  if(store.get('mal_sync_setup',0)){store.set('mal_sync_setup',0);await malSyncSave(JSON.stringify({code,v:pk.v,r:SITE_URL}),'data/mal_sync_code.json');return}
  try{const r=await fetch(SET.workerUrl+'/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,code_verifier:pk.v,redirect_uri:SITE_URL})});const j=await r.json();
    if(!r.ok||!j.access_token)throw new Error(j.message||j.error||'MAL said no');
    if(store.get('mal_sync_setup',0)){store.set('mal_sync_setup',0);await malSyncSave(j.refresh_token);return}
    MALA.t={...j,exp:Date.now()+(j.expires_in-60)*1000};toast('MyAnimeList connected')}
  catch(e){toast('MAL sign-in failed: '+(/JSON|token/i.test(e.message)?'MAL had a hiccup. Please tap the button and Allow again.':e.message),true)}
}
async function malToken(){const a=MALA.t;if(!a)throw new Error('Connect MAL first (pencil button).');if(Date.now()<a.exp)return a.access_token;
  const r=await fetch(SET.workerUrl+'/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refresh_token:a.refresh_token})});const j=await r.json();
  if(!r.ok||!j.access_token){MALA.t=null;throw new Error('MAL sign-in expired. Connect again.')}MALA.t={...j,exp:Date.now()+(j.expires_in-60)*1000};return j.access_token}
/* ---------- site first, MAL second: edits save here, and wait for MAL if it is down ---------- */
const MQF='data/mal_queue.json';
function malApplyQ(){(D.malQ||[]).forEach(it=>{const L=it.k==='anime'?anime:manga;let x=L.find(e=>e.id===it.id);
  if(it.del){if(x)L.splice(L.indexOf(x),1);return}
  if(!x&&it.info){x=Object.assign({id:it.id,t:it.info.t,alt:'',img:it.info.img||'',type:it.info.type||'',y:it.info.y||'',g:it.info.g||[],mal:0,rw:0,rwing:0,tags:'',n:norm(it.info.t)},it.k==='anime'?{ep:0,eps:it.info.n||0}:{ch:0,chs:it.info.n||0,vol:0,vols:it.info.v||0});L.push(x)}
  if(x){if(it.s&&it.s.rw>(x.rw||0)){x.rwt=Math.floor((it.t||Date.now())/1000);x.up=Math.max(x.up||0,x.rwt)}Object.assign(x,it.s||{});x.pend=1}})}
async function malQueue(it){let cur;try{cur=await ghLoad(MQF)}catch(e){cur={q:[]}}cur.q=(cur.q||[]).filter(x=>!(x.k===it.k&&x.id===it.id));cur.q.push(it);
  await ghSave(MQF,cur,'MAL waiting list: '+(it.info&&it.info.t||it.k+' '+it.id));D.malQ=cur.q}
async function malUnqueue(done){if(!done.length)return;let cur;try{cur=await ghLoad(MQF)}catch(e){return}
  cur.q=(cur.q||[]).filter(x=>!done.some(d=>d.k===x.k&&d.id===x.id&&d.t===x.t));await ghSave(MQF,cur,'MAL waiting list: synced '+done.length);D.malQ=cur.q}
// try to send everything waiting (when the site is opened in edit mode)
async function malFlush(manual){const Q=(D.malQ||[]).slice();if(!Q.length||!MALA.on||!ED.token){if(manual)toast(!Q.length?'Nothing waiting.':!MALA.on?'This device is not connected to MAL: pencil → Connect MyAnimeList, then Sync now.':'Turn editing on first.',true);return}
  const done=[];let err='';for(const it of Q){try{await malSave(it.k,it.id,it.b,it.del);done.push(it)}catch(e){err=e.message||String(e);break}}
  if(done.length){await malUnqueue(done).catch(()=>{});malApplyQ();render();toast(`Synced ${done.length} change${done.length>1?'s':''} to MyAnimeList.`)}
  else if(manual){
    // MAL is often unreachable from some regions while working fine elsewhere: hand it to the sync job on GitHub
    if(D.malSync&&!/expired|Connect/i.test(err)){try{let cur=await ghLoad(MQF);cur.nudge=Date.now();await ghSave(MQF,cur,'MAL sync: try from GitHub');toast('MAL is not reachable from here right now, so GitHub will send it. Check again in about 2 minutes.')}catch(e){toast('Not synced yet: '+e.message,true)}}
    else toast('Not synced yet. MAL said: '+err+(/expired|Connect/i.test(err)?' (pencil → Connect MyAnimeList)':D.malSync?'':' · Set up hourly sync so GitHub can send it instead.'),true)}}
async function malSave(kind,id,body,del){
  const tok=await malToken();
  const r=await fetch(`${SET.workerUrl}/list/${kind}/${id}`,{method:del?'DELETE':'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},body:del?undefined:JSON.stringify(body)});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||j.error||('MAL error '+r.status))}
  if(ED.token){ghSave('data/mal_touch.json',{t:Date.now()},'Refresh after MAL edit').catch(()=>{})}
}
const AS={1:'watching',2:'completed',3:'on_hold',4:'dropped',6:'plan_to_watch'},MS={1:'reading',2:'completed',3:'on_hold',4:'dropped',6:'plan_to_read'};
function editMal(kind,x,fromSearch){
  if(x&&x.local)return editLocalManga(x);
  const isA=kind==='anime';const S=isA?AST:MST;const isNew=!x||!x.st;x=x||{};
  const md=((_MD||_MP)[isA?'a':'m']||{})[x.id||x.malId]||{};
  const tot=isA?(x.eps||md.n||0):(x.chs||md.n||0),totV=isA?0:(x.vols||md.v||0);
  modal(kind,(isNew?'Add to MAL · ':'Edit on MAL · ')+(isA?'Anime':'Manga'),`<div style="grid-column:1/-1"><h2>${esc(x.t||'')}</h2><div class="eform">
  ${fld('m_st','Status',String(x.st||6),'select:'+[1,2,3,4,6].map(k=>k+'='+S[k][0]).join('|'))}
  ${fld('m_sc','Your score (0 = none)',x.sc||0,'number','min="0" max="10" step="1"')}
  ${isA?fld('m_ep','Episodes watched'+(tot?' (of '+tot+')':''),x.ep||0,'number','min="0"'):fld('m_ch','Chapters read'+(tot?' (of '+tot+')':''),x.ch||0,'number','min="0"')}
  ${isA?'':fld('m_vol','Volumes read',x.vol||0,'number','min="0"')}
  ${fld('m_rw',isA?'Times rewatched':'Times reread',x.rw||0,'number','min="0"')}
  ${fld('m_tags','Your note (MAL tags)',x.tags||'','textarea')}
  </div><div class="small" id="m_err" style="color:var(--s4)"></div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" id="m_save">${isNew?'Add to my list':'Save to MAL'}</button>${isNew?'':'<button class="btn" id="m_del" style="margin-left:auto;color:var(--s4)">Remove from list</button>'}</div></div>`);
  const sel=$('#m_st');sel.onchange=()=>{if(sel.value==='2'){if(tot){const f=$(isA?'#m_ep':'#m_ch');if(f)f.value=tot}if(totV&&$('#m_vol'))$('#m_vol').value=totV}};
  $('#m_save').onclick=async()=>{
    const st=+gv('m_st'),sc=+gv('m_sc')||0;const body={status:(isA?AS:MS)[st],score:sc,tags:gv('m_tags')};
    if(isA){body.num_watched_episodes=+gv('m_ep')||0;body.num_times_rewatched=+gv('m_rw')||0}else{body.num_chapters_read=+gv('m_ch')||0;body.num_volumes_read=+gv('m_vol')||0;body.num_times_reread=+gv('m_rw')||0}
    if(st===2){if(isA){if(tot&&body.num_watched_episodes<tot)body.num_watched_episodes=tot}else{if(tot&&body.num_chapters_read<tot)body.num_chapters_read=tot;if(totV&&body.num_volumes_read<totV)body.num_volumes_read=totV}}
    $('#m_save').textContent='Saving…';
    const id=x.id||x.malId,sv=Object.assign({st,sc,tags:body.tags},isA?{ep:body.num_watched_episodes,rw:body.num_times_rewatched}:{ch:body.num_chapters_read,vol:body.num_volumes_read,rw:body.num_times_reread},{up:Math.floor(Date.now()/1000)});
    try{await malSave(kind,id,body);
      if(!isNew)Object.assign(x,sv);delete x.pend;
      closeM();render();toast('Saved to MyAnimeList. The site catches up in a couple of minutes.')}
    catch(e){
      if(!ED.token){$('#m_err').textContent=e.message;$('#m_save').textContent=isNew?'Add to my list':'Save to MAL';return}
      // MAL did not take it: keep it on the site and let MAL catch up later
      const info=isNew?{t:x.t,img:x.img||'',type:x.type||x.meta||'',y:x.y||'',n:tot||0,v:totV||0,g:x.g||[]}:null;
      try{await malQueue({k:kind,id,b:body,s:sv,t:Date.now(),info});malApplyQ();closeM();render();toast(/Connect|expired|sign/i.test(e.message)?'Saved on your site. Your MAL sign-in on this device has expired: open the pencil and tap Connect MyAnimeList, then it will sync.':'Saved on your site. MyAnimeList isn\'t answering, so it will catch up automatically.',/Connect|expired|sign/i.test(e.message))}
      catch(e2){$('#m_err').textContent='Could not save: '+e2.message;$('#m_save').textContent=isNew?'Add to my list':'Save to MAL'}}
  };
  const d=$('#m_del');if(d)d.onclick=async()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to remove';return}
    try{await malSave(kind,x.id,null,true);const L=isA?anime:manga;const i=L.indexOf(x);if(i>=0)L.splice(i,1);closeM();render();toast('Removed from MyAnimeList')}
    catch(e){if(!ED.token){$('#m_err').textContent=e.message;return}try{await malQueue({k:kind,id:x.id,del:true,t:Date.now()});malApplyQ();closeM();render();toast('Removed on your site. MyAnimeList will catch up automatically.')}catch(e2){$('#m_err').textContent=e2.message}}};
}

function editLocalManga(x){
  modal('manga','Edit · kept on this site',`<div style="grid-column:1/-1"><h2>${esc(x.t)}</h2><div class="eform">
  ${fld('x_st','Status',String(x.st||6),'select:'+[1,2,3,4,6].map(k=>k+'='+MST[k][0]).join('|'))}
  ${fld('x_sc','Your score (0 = none)',x.sc||0,'number','min="0" max="10" step="1"')}
  ${fld('x_rw','Times reread',x.rw||0,'number','min="0"')}
  ${fld('x_note','Your note',x.tags||'','textarea')}
  </div><div style="display:flex;gap:8px;margin-top:14px"><button class="btn pri" id="x_save">Save</button><button class="btn" id="x_del" style="margin-left:auto;color:var(--s4)">Remove</button></div></div>`);
  const save=async del=>{toast('Saving…');
    try{const cur=await ghLoad('data/manga_extra.json');cur.items=cur.items||[];const i=cur.items.findIndex(y=>y.id===x.id);
      if(del){if(i>=0)cur.items.splice(i,1)}else if(i>=0){Object.assign(cur.items[i],{st:+gv('x_st'),sc:+gv('x_sc')||0,rw:+gv('x_rw')||0,note:gv('x_note'),up:Math.floor(Date.now()/1000)});if(+gv('x_st')===2){const it=cur.items[i];if(it.vols)it.vol=it.vols;if(it.chs)it.ch=it.chs}}
      await ghSave('data/manga_extra.json',cur,(del?'Remove ':'Update ')+x.t);
      if(del){const k=manga.indexOf(x);if(k>=0)manga.splice(k,1)}else {Object.assign(x,{st:+gv('x_st'),sc:+gv('x_sc')||0,rw:+gv('x_rw')||0,tags:gv('x_note'),up:Math.floor(Date.now()/1000)});if(x.st===2){if(x.vols)x.vol=x.vols;if(x.chs)x.ch=x.chs}}
      closeM();render();toast('Saved.')}catch(e){toast('Not saved: '+e.message,true)}};
  $('#x_save').onclick=()=>save(false);
  const d=$('#x_del');d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to remove';return}save(true)};
}

/* ---------- generic list page ---------- */
const ICON_GRID='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="0" width="6" height="6"/><rect x="8" y="0" width="6" height="6"/><rect x="0" y="8" width="6" height="6"/><rect x="8" y="8" width="6" height="6"/></svg>';
const ICON_LIST='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="0" width="14" height="3"/><rect x="0" y="5.5" width="14" height="3"/><rect x="0" y="11" width="14" height="3"/></svg>';
function listPage(cfg){
  const S=state[cfg.key];
  if(!cfg.tabs.some(t=>t[0]===S.tab))S.tab=({anime:'2',manga:'2',games:'Played',books:'read'})[cfg.key]||cfg.tabs[0][0];
  const all=cfg.items();
  const counts={};cfg.tabs.forEach(([k,,f])=>counts[k]=all.filter(f).length);
  const app=$('#app');
  app.innerHTML=`${banner(cfg.key,cfg.title,cfg.sub,cfg.bst?cfg.bst():[],cfg.kicker)}
  <div class="tabs" style="--c:${MED[cfg.key].c}">${cfg.tabs.map(([k,l])=>`<button data-t="${k}" class="${S.tab===k?'on':''}">${l}<span class="n">${counts[k]}</span></button>`).join('')}</div>
  <div class="toolbar">
    <input id="lq" type="search" placeholder="Filter this list…" value="${esc(S.q)}">
    ${cfg.extra?cfg.extra(S):''}
    <select id="ls" aria-label="Sort">${cfg.sorts.map(([k,l])=>`<option value="${k}" ${S.sort===k?'selected':''}>${l}</option>`).join('')}</select>
    <div class="seg"><button data-v="grid" class="${S.view==='grid'?'on':''}" aria-label="Grid view">${ICON_GRID}</button><button data-v="table" class="${S.view==='table'?'on':''}" aria-label="Table view">${ICON_LIST}</button></div>
  </div>
  <div id="lbody"></div>`;
  const body=()=>{
    const tf=cfg.tabs.find(t=>t[0]===S.tab)[2];
    const q=norm(S.q);
    let rows=all.filter(tf).filter(x=>!q||x.n.includes(q)).filter(x=>!cfg.xfilter||cfg.xfilter(x,S));
    rows.sort(cfg.sorter(S.sort));
    const shown=rows.slice(0,S.lim);
    let h='';
    const pre=cfg.xhead&&cfg.xhead(S)?`<div style="margin:12px 0 0">${cfg.xhead(S)}</div>`:'';
    if(cfg.special&&cfg.special(S)){h=cfg.special(S)}
    else if(!rows.length)h='<div class="empty">Nothing here yet.</div>';
    else if(S.view==='grid')h=`<div class="cgrid">${shown.map((x,i)=>cfg.card(x,i)).join('')}</div>`;
    else h=`<table class="lt"><thead><tr>${cfg.thead}</tr></thead><tbody>${shown.map((x,i)=>cfg.row(x,i)).join('')}</tbody></table>`;
    if(!(cfg.special&&cfg.special(S))&&rows.length>S.lim)h+=`<div class="more"><button class="btn" id="lmore">Show more (${fmt(rows.length-S.lim)} left)</button></div>`;
    $('#lbody').innerHTML=pre+h;
    $('#lbody').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>cfg.open(shown[+el.dataset.i]));
    if(cfg.bind)cfg.bind();
    const sa=$('#sr_add');if(sa)sa.onclick=findSeries;
    const m=$('#lmore');if(m)m.onclick=()=>{S.lim+=120;body()};
  };
  app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.t;S.lim=60;app.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));body()});
  $('#lq').oninput=e=>{S.q=e.target.value;S.lim=60;body()};
  $('#ls').onchange=e=>{S.sort=e.target.value;body()};
  app.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{S.view=b.dataset.v;store.set('view_'+cfg.key,S.view);app.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));body()});
  if(cfg.bindExtra)cfg.bindExtra(S,body);
  if(ED.on&&(cfg.key==='games'||cfg.key==='books')){const b=document.createElement('button');b.className='btn pri';b.textContent=cfg.key==='games'?'+ Add game':'+ Add book';b.onclick=()=>cfg.key==='games'?editGame():editBook();app.querySelector('.toolbar').prepend(b)}
  body();
}
const cmpT=(a,b)=>a.t.localeCompare(b.t);

/* ---------- anime ---------- */
function rAnime(){
  const types=[...new Set(anime.map(a=>a.type))].sort();
  listPage({key:'anime',title:'Anime list',bst:()=>[[fmt(anime.length),'entries'],[fmt(anime.reduce((s,a)=>s+(a.st===2?(a.eps||a.ep):a.ep),0)),'episodes'],[fmt(anime.reduce((s,a)=>s+a.rw,0)),'rewatches'],[avg(anime.filter(a=>a.sc).map(a=>a.sc)).toFixed(2),'mean score']],sub:`${fmt(anime.length)} entries · from MyAnimeList · updated ${fdate(D.generated)}`,
    items:()=>anime,
    tabs:[['1','Watching',a=>a.st===1],['2','Completed',a=>a.st===2],['3','On-Hold',a=>a.st===3],['4','Dropped',a=>a.st===4],['6','Plan to Watch',a=>a.st===6],['rw','Rewatched',a=>a.rw>0||a.rwing]],
    sorts:[['updated','Last updated'],['score','Your score'],['mal','MAL score'],['title','Title'],['year','Year (newest)'],['eps','Episodes']],
    extra:S=>`<select id="ltype" aria-label="Type"><option value="">All types</option>${types.map(t=>`<option ${S.type===t?'selected':''}>${esc(t)}</option>`).join('')}</select>`,
    bindExtra:(S,body)=>{$('#ltype').onchange=e=>{S.type=e.target.value;body()}},
    xfilter:(a,S)=>!S.type||a.type===S.type,
    sorter:k=>({updated:(a,b)=>b.up-a.up,score:(a,b)=>b.sc-a.sc||b.mal-a.mal,mal:(a,b)=>b.mal-a.mal,title:cmpT,year:(a,b)=>b.y-a.y,eps:(a,b)=>b.eps-a.eps})[k],
    card:(a,i)=>`<div class="card" data-i="${i}">${cover(a.t,a.img,(a.sc?`<span class="badge">${a.sc}</span>`:'')+`<span class="sline" style="--sc:${AST[a.st][1]}"></span>`)}<div class="meta"><div class="tt">${esc(a.t)}</div><div class="ss"><span>${esc(a.type)}${a.y?' · '+a.y:''}</span><span>${a.eps?a.ep+'/'+a.eps:a.ep||''}</span></div></div></div>`,
    thead:'<th style="width:5px;padding:0"></th><th class="hm">#</th><th></th><th>Title</th><th style="text-align:center">Score</th><th class="hm" style="text-align:center">Type</th><th style="text-align:center">Progress</th><th class="hm" style="text-align:center">MAL</th>',
    row:(a,i)=>`<tr data-i="${i}"><td class="st" style="--sc:${AST[a.st][1]}"></td><td class="num hm">${i+1}</td><td style="width:54px">${cover(a.t,a.img,'','mini')}</td><td><div class="ti">${esc(a.t)}</div>${a.alt?`<div class="alt">${esc(a.alt)}</div>`:''}</td><td class="sc">${a.sc||'<span class="muted">–</span>'}</td><td class="c hm">${esc(a.type)}</td><td class="c mono small">${a.st===2&&a.eps?a.eps:a.ep}<span class="muted">/${a.eps||'?'}</span></td><td class="c mono small hm">${a.mal?a.mal.toFixed(2):'–'}</td></tr>`,
    open:openAnime});
}
function openAnime(a){
  modal('anime','Anime',`${cover(a.t,a.img)}<div><h2>${esc(a.t)}</h2>${a.alt?`<div class="muted">${esc(a.alt)}</div>`:''}
  <div class="bigscore"><div><b>${a.sc||'–'}</b><small>Your score</small></div><div><b>${a.mal?a.mal.toFixed(2):'–'}</b><small>MAL score</small></div><div><b style="color:${AST[a.st][1]}">■</b><small>${AST[a.st][0]}</small></div></div>
  <div class="kv"><div>Type</div><div>${esc(a.type)}</div><div>Episodes</div><div>${a.st===2&&a.eps?a.eps:a.ep} watched of ${a.eps||'?'}</div><div>Rewatched</div><div>${a.rw} time${a.rw===1?'':'s'}${a.rwing?' · rewatching now':''}</div><div>Aired</div><div>${a.y||'–'}</div><div>Genres</div><div>${a.g.map(g=>`<span class="tag">${esc(g)}</span>`).join('')||'–'}</div>${a.up?`<div>Updated</div><div>${fdate(new Date(a.up*1000).toISOString())}</div>`:''}</div>
  ${a.pend?'<div class="note" style="margin-top:10px">⏳ Your latest change is saved here and waiting for MyAnimeList to come back.</div>':''}
  <div id="m_info"></div>
  <div class="mtab2" id="m_tabs" hidden><button data-at="rel">Related</button><button data-at="mus" hidden>Music</button></div>
  <div id="m_x" hidden></div><div id="m_mus" hidden></div>
  ${a.tags?`<div class="review" style="--c:var(--anime)">${esc(a.tags)}</div>`:''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${ED.on?'<button class="btn pri" id="m_edit">Edit</button>':''}<a class="btn${ED.on?'':' pri'}" href="https://myanimelist.net/anime/${a.id}" target="_blank" rel="noopener">Open on MyAnimeList ↗</a></div></div>`);
  const me=$('#m_edit');if(me)me.onclick=()=>editMal('anime',a);
  addToHook({k:'a',id:a.id,name:a.t,img:a.img||''});
  malExtra('a',a);animeSongs(a);
  document.querySelectorAll('#m_tabs [data-at]').forEach(b=>b.onclick=()=>{const w=b.classList.contains('on')?'':b.dataset.at;document.querySelectorAll('#m_tabs [data-at]').forEach(x=>x.classList.toggle('on',x.dataset.at===w));$('#m_x').hidden=w!=='rel';$('#m_mus').hidden=w!=='mus'});
}
/* openings and endings (from MAL), matched to my Spotify music */
function themeParse(s){s=String(s).replace(/[“”]/g,'"');const m=String(s).match(/^(?:#?\d+:\s*)?"(.+?)"\s*(?:by\s+(.+?))?\s*(\((?:eps?|episodes?)[^)]*\))?\s*$/i);
  if(!m)return {t:s,ar:'',eps:''};let t=m[1],ar=(m[2]||'').replace(/\s*\((?:eps?|episodes?)[^)]*\)\s*$/i,'').trim();
  const jp=t.match(/^(.*?)\s*\(([^)]+)\)$/);return {t:jp?jp[1]:t,alt:jp?jp[2]:'',ar,eps:(m[3]||'').replace(/[()]/g,'')}}
async function animeSongs(a){
  await new Promise(ok=>setTimeout(ok,50));
  const d=((await mdFor('a',a.id)).a||{})[a.id]||{};
  const op=d.op||[],ed=d.ed||[];if(!op.length&&!ed.length)return;
  await Promise.all([muLoad(),mhLoad()]);
  const box=$('#m_mus');if(!box)return;
  // match by song title AND artist (a title alone can belong to many songs)
  const idx={},add=(k,id,ar)=>{(idx[k]=idx[k]||[]).push({id,ar:norm(ar)})};
  if(MU&&MU.tracks)for(const [id,t] of Object.entries(MU.tracks)){const k=mBase(t.n);if(k)(t.ar||[]).forEach(a=>add(k,id,a[1]))}
  if(MH&&MH.tracks)for(const [id,t] of Object.entries(MH.tracks)){const k=mBase(t[4]);if(k)add(k,id,t[5])}
  const find=(titles,artist)=>{const A=norm(artist);if(!A)return null;for(const t of titles){for(const c of (idx[mBase(t)]||[])){if(c.ar&&(A.includes(c.ar)||c.ar.includes(A.split(' (')[0])))return c.id}}return null};
  const row=(s,i,kind)=>{const p=themeParse(s);const id=find([p.t,p.alt].filter(Boolean),p.ar);if(id)mhKnow(id);const q=encodeURIComponent(p.t+' '+p.ar.replace(/\s*\(.*?\)/g,''));
    const h=id?mhT(id):null;
    return `<div class="mrow"><span class="no">${kind}${i+1}</span><span></span><div style="min-width:0"><div class="tt">${esc(p.t)}${p.alt?` <span class="muted">(${esc(p.alt)})</span>`:''}</div><div class="ar">${esc(p.ar)}${p.eps?` · <span class="muted">${esc(p.eps)}</span>`:''}${id&&h&&h[1]?`<span class="mplays">${fmt(h[1])} plays · ${mhH(h[0])}</span>`:''}</div></div><div class="al"></div><div class="du"></div>
      <div class="act2">${id?`<button class="mbtn" data-mplay="track:${id}" aria-label="Play">▶</button><a class="mbtn sp" href="${SPU('track',id)}" target="_blank" rel="noopener"><span class="spt">Spotify </span>↗</a>`:`<a class="mbtn" href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Find on Spotify ↗</a>`}</div></div>`};
  box.innerHTML=`<div class="sect" style="--c:var(--music);margin-top:6px"><h2><i></i>Openings &amp; endings</h2><div class="mscroll mcompact" style="max-height:420px">${op.map((s,i)=>row(s,i,'OP')).join('')}${ed.map((s,i)=>row(s,i,'ED')).join('')}</div></div>`;
  const tb=document.querySelector('#m_tabs [data-at="mus"]');if(tb){tb.hidden=false;tb.textContent=`Music · ${op.length+ed.length}`}mTabsCheck();mBind(box)}
// show the tab bar only when a tab has something in it
function mTabsCheck(){const t=$('#m_tabs');if(!t)return;const rel=$('#m_x'),relOk=rel&&rel.innerHTML.trim()!=='',rb=t.querySelector('[data-at="rel"]');if(rb)rb.hidden=!relOk;t.hidden=![...t.querySelectorAll('[data-at]')].some(b=>!b.hidden)}

/* ---------- films ---------- */
function rFilms(){
  const FM=f=>!f.tv;
  listPage({key:'films',title:'Films',bst:()=>[[films.filter(f=>f.s==='w'&&FM(f)).length,'watched'],[films.filter(f=>FM(f)).reduce((s,f)=>s+f.rw,0),'rewatches'],[films.filter(f=>f.tv).length+seriesOwn.length,'series'],[avg(films.filter(f=>f.r&&FM(f)).map(f=>f.r)).toFixed(2)+'★','average']],sub:`${fmt(films.filter(f=>f.s==='w'&&FM(f)).length)} watched · from Letterboxd, series kept here`,
    items:()=>films.concat(seriesOwn),
    tabs:[['watched','Watched',f=>f.tv?f.sst==='w':f.s==='w'],['watching','Watching',f=>!!f.tv&&f.sst==='c'],['liked','Liked',f=>!!f.lk],['rewatched','Rewatched',f=>f.rw>0],['watchlist','Watchlist',f=>f.tv?f.sst==='l':f.s==='l'],['series','Series',f=>!!f.tv&&f.sst!=='l'],['lists','Lists',()=>false]],
    sorts:[['watched','Recently watched'],['added','Date added'],['rating','Your rating'],['year','Release year'],['title','Title']],
    sorter:k=>({watched:(a,b)=>(b.wd||b.d).localeCompare(a.wd||a.d),added:(a,b)=>b.d.localeCompare(a.d),rating:(a,b)=>b.r-a.r||(b.wd||'').localeCompare(a.wd||''),year:(a,b)=>b.y-a.y,title:cmpT})[k],
    card:(f,i)=>`<div class="card" data-i="${i}">${cover(f.t,f.img||f.tvimg||'',(f.r?`<span class="badge">${f.r}★</span>`:'')+(f.tv?`<span class="sline" style="--sc:${SST[f.sst||'w'][1]}"></span><span class="tvtag">Series</span>`:f.s==='l'?`<span class="sline" style="--sc:var(--s6)"></span>`:''))}<div class="meta"><div class="tt">${esc(f.t)}</div><div class="ss"><span>${f.tv?esc(SST[f.sst||'w'][0]):f.y||''}</span><span class="ficons">${f.lk?'<i title="Liked">♥</i>':''}${f.rw?`<i class="rwi" title="Rewatched ${f.rw} time${f.rw>1?'s':''}">↻</i>`:''}${f.rv?'<i title="Reviewed">✎</i>':''}</span></div></div></div>`,
    thead:'<th class="hm">#</th><th></th><th>Film</th><th style="text-align:center">Year</th><th>Rating</th><th class="hm" style="text-align:center">Watched</th>',
    row:(f,i)=>`<tr data-i="${i}"><td class="num hm">${i+1}</td><td style="width:54px">${cover(f.t,f.img||f.tvimg||'','','mini')}</td><td><div class="ti">${esc(f.t)} ${f.lk?'<span style="color:var(--film)">♥</span>':''}${f.rw?' <span class="rwi" title="Rewatched">↻</span>':''}</div>${f.tv?`<div class="alt">Series · ${esc(SST[f.sst||'w'][0])}</div>`:f.rv?'<div class="alt">Reviewed</div>':''}</td><td class="c mono small">${f.y||''}</td><td><span class="stars">${stars(f.r)}</span></td><td class="c small hm">${f.wd?fdate(f.wd):f.s==='l'?'<span class="muted">Watchlist</span>':''}</td></tr>`,
    special:S=>S.tab==='lists'?filmLists():null,
    xhead:S=>S.tab==='series'&&ED.on?'<button class="btn pri" id="sr_add">+ Add series</button>':'',
    bind:()=>{document.querySelectorAll('[data-lf]').forEach(el=>el.onclick=()=>{const f=filmByKey[el.dataset.lf];if(f)openFilm(f);else window.open('https://letterboxd.com/search/films/'+encodeURIComponent(el.dataset.t)+'/','_blank')})},
    open:openFilm});
}
function filmLists(){
  return D.filmLists.map(l=>`<section class="box" style="margin-top:14px"><div class="box-h" style="border-top:3px solid var(--film)"><h2>${esc(l.name)}</h2><span class="small muted">${l.items.length} films${l.desc?' · '+esc(l.desc):''}</span></div><div class="box-b"><div class="grid favs">${l.items.map(([t,y],i)=>{const f=filmByKey[norm(t)+'|'+y];return `<div class="card" data-lf="${esc(norm(t)+'|'+y)}" data-t="${esc(t)}">${cover(t,'',f&&f.r?`<span class="badge">${f.r}★</span>`:`<span class="badge">${i+1}</span>`)}<div class="meta"><div class="tt">${esc(t)}</div><div class="ss"><span>${y}</span></div></div></div>`}).join('')}</div></div></section>`).join('');
}
function rateFilm(f){
  const opts=[0.5,1,1.5,2,2.5,3,3.5,4,4.5,5];
  modal('films','Change my rating',`<div style="grid-column:1/-1"><h2>${esc(f.t)} <span class="muted">${f.y||''}</span></h2>
  <p class="muted small" style="margin:6px 0 12px">For films Letterboxd won't send again. This stays even if Letterboxd keeps the old rating.${f.rov&&f.lbr?' Letterboxd has '+stars(f.lbr)+'.':''}</p>
  <div class="rpick">${opts.map(r=>`<button class="btn${f.r===r?' pri':''}" data-fr="${r}">${stars(r)}</button>`).join('')}</div>
  ${f.rov?`<div style="margin-top:12px"><button class="btn" data-fr="0">Use Letterboxd's rating again</button></div>`:''}<div id="fr_err" class="muted small" style="margin-top:8px"></div></div>`);
  document.querySelectorAll('[data-fr]').forEach(b=>b.onclick=async()=>{const r=+b.dataset.fr;$('#fr_err').textContent='Saving…';
    try{let cur;try{cur=await ghLoad('data/film_ratings.json')}catch(e){cur={}}const k=fKey(f);
      if(r)cur[k]={r,t:f.t,at:new Date().toISOString().slice(0,10)};else delete cur[k];
      await ghSave('data/film_ratings.json',cur,(r?'Rating: ':'Rating back to Letterboxd: ')+f.t);D.filmR=cur;
      if(r){if(!f.rov)f.lbr=f.r;f.r=r;f.rov=1}else{f.r=f.lbr||f.r;f.rov=0}
      closeM();render();toast('Rating saved.')}catch(e){$('#fr_err').textContent='Not saved: '+e.message}})}
function openFilm(f){
  if(f.tv)return openSeries(f);
  const ls=listsFor(f);
  modal('films','Film',`${cover(f.t,f.img||'')}<div><h2>${esc(f.t)} <span class="muted" style="font-weight:500">${f.y||''}</span></h2>
  <div class="bigscore"><div><b class="stars">${f.r?stars(f.r):'–'}</b><small>Your rating${f.rov?` · changed here${f.lbr?' (Letterboxd: '+stars(f.lbr)+')':''}`:''}</small></div><div><b>${f.logs||(f.s==='w'?1:0)}</b><small>Times logged</small></div>${f.lf&&ED.on?'<button class="btn pri" id="m_fedit">Edit</button>':''}${!f.lf&&ED.on&&OWNER()?'<button class="btn" id="m_frate">Change my rating</button>':''}<div><b>${f.lk?'♥':'–'}</b><small>Liked</small></div></div>
  <div class="kv"><div>Status</div><div>${f.s==='w'?'Watched':'On watchlist'}</div>${f.wd?`<div>Last watched</div><div>${fdate(f.wd)}</div>`:''}${f.s==='w'?`<div>Rewatched</div><div>${f.rw} time${f.rw===1?'':'s'}</div>`:''}<div>Added</div><div>${fdate(f.d)}</div>${ls.length?`<div>In lists</div><div>${ls.map(l=>`<span class="tag">${esc(l)}</span>`).join('')}</div>`:''}</div>
  <div id="m_x"></div>
  ${f.rv?`<div class="review" style="--c:var(--film)">${esc(f.rv)}</div>`:''}
  <div style="margin-top:14px"><a class="btn pri" href="${esc(f.u)}" target="_blank" rel="noopener">Open on Letterboxd ↗</a></div></div>`);
  filmExtra(f);
  const fe=$('#m_fedit');if(fe)fe.onclick=()=>editFilmLocal(D.filmsLocal[f.lix]);
  const fr=$('#m_frate');if(fr)fr.onclick=()=>rateFilm(f);
}
async function editFilmLocal(x){
  const isNew=!!x.__new;
  if(isNew){const have=filmByKey[norm(x.t)+'|'+(+x.y||0)];if(have&&!have.lf){toast('Already in your films (from Letterboxd).');return openFilm(have)}if(have&&have.lf)x=D.filmsLocal[have.lix]}
  const isAdd=!!x.__new;
  modal('films',isAdd?'Add film':'Edit film',`<div style="grid-column:1/-1"><h2>${esc(x.t)} <span class="muted" style="font-weight:500">${esc(x.y||'')}</span></h2><div class="eform">
  ${fld('fl_s','Status',x.s==='l'?'l':'w','select:w=Watched|l=Watchlist')}
  ${fld('fl_r','Your rating (0 to 5)',x.r||0,'number','min="0" max="5" step="0.5"')}
  ${fld('fl_wd','Watched on',x.wd||(isAdd?new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10):''),'date')}
  ${fld('fl_rw','Times rewatched',x.rw||0,'number','min="0" step="1"')}
  <label class="ef"><span>Liked</span><span class="chkline"><input type="checkbox" id="fl_lk" ${x.lk?'checked':''}> ♥ Liked it</span></label>
  ${fld('fl_rv','Your review (optional)',x.rv||'','textarea')}
  </div><div class="small muted" style="margin-top:8px">Kept on this site. If you log it on Letterboxd later, the Letterboxd entry takes over.</div>
  <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" id="fl_save">${isAdd?'Add to my films':'Save'}</button>${isAdd?'':'<button class="btn" id="fl_del" style="margin-left:auto;color:var(--s4)">Remove</button>'}</div></div>`);
  const sync=()=>{const w=gv('fl_s')==='w';['fl_wd','fl_rw','fl_r'].forEach(id=>{const e=$('#'+id);if(e)e.closest('.ef').style.display=w?'':'none'})};
  $('#fl_s').addEventListener('change',sync);sync();
  const save=async del=>{toast('Saving…');
    try{let cur;try{cur=await ghLoad('data/films_local.json')}catch(e){cur={films:[]}}cur.films=cur.films||[];
      const k=f=>norm(f.t)+'|'+(+f.y||0),i=cur.films.findIndex(f=>k(f)===k(x)),w=gv('fl_s')==='w';
      const o={t:x.t,y:+x.y||0,tmdb:x.tmdb||0,img:x.img||'',s:w?'w':'l',r:w?+gv('fl_r')||0:0,wd:w?gv('fl_wd'):'',rw:w?+gv('fl_rw')||0:0,lk:$('#fl_lk').checked?1:0,rv:gv('fl_rv'),d:(i>=0&&cur.films[i].d)||new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)};
      if(del){if(i>=0)cur.films.splice(i,1)}else if(i>=0)cur.films[i]=o;else cur.films.unshift(o);
      await ghSave('data/films_local.json',cur,(del?'Remove film ':isAdd?'Add film ':'Update film ')+x.t);
      D.filmsLocal=cur.films;Object.keys(filmByKey).forEach(q=>{if(filmByKey[q].lf)delete filmByKey[q]});mergeLocalFilms();films.forEach(f=>{if(f.lf)filmUri[f.u]=f});
      closeM();render();toast(del?'Removed.':'Saved.')}catch(e){toast('Not saved: '+e.message,true)}};
  $('#fl_save').onclick=()=>save(false);
  const d=$('#fl_del');if(d)d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to remove';return}save(true)};
}

let _SD=null;
async function openSeries(f){
  if(!_SD)_SD=await loadJ('data/series_details.json')||{};
  if(!_SD[f.tv]&&SET.tmdbKey){try{const x=await fetch(`https://api.themoviedb.org/3/tv/${f.tv}?api_key=${SET.tmdbKey}&append_to_response=aggregate_credits`).then(r=>r.json());
    if(x&&x.id)_SD[f.tv]={c:1,t:x.name,y:(x.first_air_date||'').slice(0,4),ly:(x.last_air_date||'').slice(0,4),img:x.poster_path?'https://image.tmdb.org/t/p/w342'+x.poster_path:'',ns:x.number_of_seasons||0,ne:x.number_of_episodes||0,rt:(x.episode_run_time||[])[0]||(x.last_episode_to_air||{}).runtime||0,st:x.status||'',g:(x.genres||[]).map(g=>g.name).slice(0,4),by:(x.created_by||[]).map(c=>c.name).slice(0,2),net:(x.networks||[]).map(n=>n.name).slice(0,2),cast:((x.aggregate_credits||{}).cast||[]).map(c=>c.name).slice(0,5),ov:(x.overview||'').slice(0,500)}}catch(e){}}
  const d=_SD[f.tv]||{},st=SST[f.sst||'w'],own=f.own&&(D.series||[])[f.ix];
  modal('films','Series',`${cover(f.t,f.img||f.tvimg||d.img||'')}<div><h2>${esc(f.t)} <span class="muted" style="font-weight:500">${esc(d.y||f.y||'')}${d.ly&&d.ly!==d.y?'–'+esc(d.ly):''}</span></h2>
  <div class="bigscore"><div><b class="stars">${f.r?stars(f.r):'–'}</b><small>Your rating</small></div><div><b style="color:${st[1]}">■</b><small>${st[0]}</small></div>${ED.on?'<button class="btn pri" id="m_edit">Edit</button>':''}<div><b>${f.lk?'♥':'–'}</b><small>Liked</small></div></div>
  <div class="kv">${d.ns?`<div>Seasons</div><div>${d.ns}</div>`:''}<div>Episodes</div><div>${(()=>{const w=f.sst==='w'?(f.ep||d.ne||0):(f.ep||0);return d.ne?(w?`${fmt(w)} watched of ${fmt(d.ne)}`:fmt(d.ne)):'–'})()}</div><div>Episode length</div><div>${d.rt?hm(d.rt):'–'}</div>${d.rt&&d.ne?`<div>Whole series</div><div>about ${hm(d.rt*d.ne)}${f.rw?` · ${hm(d.rt*d.ne*(1+f.rw))} with rewatches`:''}</div>`:''}${d.st?`<div>Status</div><div>${esc(d.st)}</div>`:''}${d.by&&d.by.length?`<div>Created by</div><div>${d.by.map(esc).join(', ')}</div>`:''}${d.net&&d.net.length?`<div>Network</div><div>${d.net.map(esc).join(', ')}</div>`:''}${d.cast&&d.cast.length?`<div>Starring</div><div>${d.cast.map(esc).join(', ')}</div>`:''}${d.g&&d.g.length?`<div>Genres</div><div>${d.g.map(g=>`<span class="tag">${esc(g)}</span>`).join('')}</div>`:''}${f.rw?`<div>Rewatched</div><div>${f.rw} time${f.rw>1?'s':''}</div>`:''}${f.wd?`<div>Watched</div><div>${fdate(f.wd)}</div>`:''}</div>
  ${d.ov&&f.sst!=='w'?`<div class="syn">${esc(d.ov)}</div>`:''}
  ${f.rv?`<div class="review" style="--c:var(--film)">${esc(f.rv)}</div>`:''}
  ${!d.c?'<div class="small muted" style="margin-top:10px">Couldn\'t reach TMDB just now, so seasons and episodes are missing. Try again in a moment.</div>':''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${f.u?`<a class="btn" href="${esc(f.u)}" target="_blank" rel="noopener">Open on Letterboxd ↗</a>`:''}<a class="btn${f.u?'':' pri'}" href="https://www.themoviedb.org/tv/${f.tv}" target="_blank" rel="noopener">Open on TMDB ↗</a></div></div>`);
  const me=$('#m_edit');if(me)me.onclick=()=>editSeries(own||{id:f.tv,t:f.t,y:f.y,img:f.img||f.tvimg||'',st:f.sst||'w',r:f.r||0,rw:f.rw||0,lk:f.lk||0,note:f.rv||'',wd:f.wd||'',ep:f.sst==='w'?((_SD||{})[f.tv]||{}).ne||0:0});
}
async function editSeries(x){
  if(!_SD)_SD=await loadJ('data/series_details.json')||{};
  if(!(_SD[x.id]||{}).ne&&SET.tmdbKey){try{const t=await fetch(`https://api.themoviedb.org/3/tv/${x.id}?api_key=${SET.tmdbKey}`).then(r=>r.json());if(t&&t.id)_SD[x.id]=Object.assign(_SD[x.id]||{},{ne:t.number_of_episodes||0,ns:t.number_of_seasons||0})}catch(e){}}
  const isNew=!(D.series||[]).some(s=>String(s.id)===String(x.id));
  modal('films',isNew?'Add series':'Edit series',`<div style="grid-column:1/-1"><h2>${esc(x.t)}</h2><div class="eform">
  ${fld('sv_st','Status',['w','c','l'].includes(x.st)?x.st:x.st==='h'||x.st==='d'?'c':'l','select:w=Watched|c=Watching|l=Watchlist')}
  ${fld('sv_r','Your rating (0 to 5)',x.r||0,'number','min="0" max="5" step="0.5"')}
  ${fld('sv_ep','Episodes watched'+((_SD||{})[x.id]&&_SD[x.id].ne?' (of '+_SD[x.id].ne+')':''),x.ep||0,'number','min="0" step="1"')}
  ${fld('sv_rw','Times rewatched',x.rw||0,'number','min="0" step="1"')}
  ${fld('sv_wd','Finished on',x.wd||'','date')}
  <label class="ef"><span>Liked</span><span class="chkline"><input type="checkbox" id="sv_lk" ${x.lk?'checked':''}> ♥ Liked it</span></label>
  ${fld('sv_note','Your note',x.note||'','textarea')}
  </div><div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" id="sv_save">${isNew?'Add to my series':'Save'}</button>${isNew?'':'<button class="btn" id="sv_del" style="margin-left:auto;color:var(--s4)">Remove</button>'}</div></div>`);
  const tot=((_SD||{})[x.id]||{}).ne||0;
  $('#sv_st').addEventListener('change',()=>{if($('#sv_st').value==='w'){if(tot)$('#sv_ep').value=tot;if(!$('#sv_wd').value)$('#sv_wd').value=new Date().toISOString().slice(0,10)}});
  const save=async del=>{toast('Saving…');
    try{let cur;try{cur=await ghLoad('data/series.json')}catch(e){cur={series:[]}}cur.series=cur.series||[];
      const i=cur.series.findIndex(s=>String(s.id)===String(x.id));
      const o={id:x.id,t:x.t,y:String(x.y||''),img:x.img||'',st:gv('sv_st'),r:+gv('sv_r')||0,rw:+gv('sv_rw')||0,ep:gv('sv_st')==='w'&&tot?Math.max(tot,+gv('sv_ep')||0):+gv('sv_ep')||0,wd:gv('sv_wd'),lk:$('#sv_lk').checked?1:0,note:gv('sv_note'),d:(i>=0&&cur.series[i].d)||new Date().toISOString().slice(0,10)};
      if(del){if(i>=0)cur.series.splice(i,1)}else if(i>=0)cur.series[i]=o;else cur.series.unshift(o);
      await ghSave('data/series.json',cur,(del?'Remove series ':isNew?'Add series ':'Update series ')+x.t);
      D.series=cur.series;films.forEach(f=>{if(f.tv){delete f.own;delete f.ix}});rebuildSeries();closeM();render();toast(del?'Removed.':'Saved. Details arrive with the next update.')}catch(e){toast('Not saved: '+e.message,true)}};
  $('#sv_save').onclick=()=>save(false);
  const d=$('#sv_del');if(d)d.onclick=()=>{if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Tap again to remove';return}save(true)};
}
async function findSeries(){
  modal('films','Add series',`<div style="grid-column:1/-1"><h2>Add a TV series</h2><div class="ef" style="margin-top:10px"><span>Find it</span><div style="display:flex"><input id="sr_q" placeholder="Series title" style="flex:1"><button class="btn" id="sr_go" style="border-radius:0">Find</button></div></div><div id="sr_res" style="margin-top:12px"></div></div>`);
  const go=async()=>{const q=gv('sr_q');if(!q)return;$('#sr_res').innerHTML='<div class="muted"><span class="spin"></span>Searching…</div>';
    try{const r=await fetch(`https://api.themoviedb.org/3/search/tv?api_key=${SET.tmdbKey}&query=${encodeURIComponent(q)}`).then(r=>r.json());const L=(r.results||[]).slice(0,10);
      $('#sr_res').innerHTML=L.length?`<div class="sres" style="margin-top:0">${L.map((t,i)=>`<div class="xr" data-sr="${i}">${cover(t.name,t.poster_path?'https://image.tmdb.org/t/p/w342'+t.poster_path:'')}<div><div class="tt">${esc(t.name)}</div><div class="small muted">${esc((t.first_air_date||'').slice(0,4))}${t.original_name&&t.original_name!==t.name?' · '+esc(t.original_name):''}</div><p>${esc(t.overview||'')}</p></div></div>`).join('')}</div>`:'<div class="muted">No series found.</div>';
      document.querySelectorAll('[data-sr]').forEach(el=>el.onclick=()=>{const t=L[+el.dataset.sr];editSeries({id:t.id,t:t.name,y:(t.first_air_date||'').slice(0,4),img:t.poster_path?'https://image.tmdb.org/t/p/w342'+t.poster_path:'',st:'l'})})}
    catch(e){$('#sr_res').innerHTML='<div class="muted">Search failed. Try again.</div>'}};
  $('#sr_go').onclick=go;$('#sr_q').onkeydown=e=>{if(e.key==='Enter')go()};$('#sr_q').focus();
}

/* ---------- games ---------- */
function rGames(){
  listPage({key:'games',title:'Games',bst:()=>[[games.length,'games'],[games.filter(g=>g.shelf==='Played').length,'played'],[fmt(Math.round(games.reduce((s,g)=>s+g.hrs,0)))+'h','hours played'],[games.reduce((s,g)=>s+g.rp,0),'replays']],sub:`${games.length} games`,
    items:()=>games,
    tabs:[...Object.keys(GSH).map(k=>[k,k,k==='Playing'?g=>g.shelf==='Playing'||g.shelf==='Replaying':g=>g.shelf===k]),['replayed','Replayed',g=>g.rp>0||g.shelf==='Replaying'],['reviewed','Reviewed',g=>!!g.rv]],
    sorts:[['added','Date added'],['rating','Your rating'],['release','Release date'],['title','Title']],
    sorter:k=>({added:(a,b)=>b.added.localeCompare(a.added),rating:(a,b)=>b.r-a.r||b.added.localeCompare(a.added),release:(a,b)=>(b.rel||'').localeCompare(a.rel||''),title:cmpT})[k],
    card:(g,i)=>`<div class="card" data-i="${i}">${cover(g.t,g.img||'',gBadge(g)+gDlcStack(g)+`<span class="sline" style="--sc:${GSH[g.shelf]||'var(--s6)'}"></span>`)}<div class="meta"><div class="tt">${esc(g.t)}</div>${gDlcLine(g)}<div class="ss"><span>${esc(g.shelf)}</span><span>${g.rel?g.rel.slice(0,4):''}</span></div></div></div>`,
    thead:'<th style="width:5px;padding:0"></th><th class="hm">#</th><th></th><th>Game</th><th style="text-align:center">Rating</th><th>Shelf</th><th class="hm">Platform</th><th class="hm" style="text-align:center">Released</th>',
    row:(g,i)=>`<tr data-i="${i}"><td class="st" style="--sc:${GSH[g.shelf]||'var(--s6)'}"></td><td class="num hm">${i+1}</td><td style="width:54px">${cover(g.t,g.img||'','','mini')}</td><td><div class="ti">${esc(g.t)}</div><div class="alt">${esc(g.dev[0]||'')}${gPlayedDlc(g).length?` · <span style="color:var(--game)">DLC: ${esc(gPlayedDlc(g).map(d=>d.n).join(', '))}</span>`:''}${g.hrs?` · ${g.hrs}h`:''}${g.rp?` · replayed ${g.rp}×`:''}</div></td><td class="sc">${g.r?g.r+'/5':'<span class="muted">–</span>'}</td><td class="small">${esc(g.shelf)}</td><td class="small hm">${esc(g.pf.join(', '))}</td><td class="c mono small hm">${g.rel?g.rel.slice(0,4):''}</td></tr>`,
    open:openGame});
}
function openGame(g){
  const hrs=g.hrs||g.log.reduce((s,p)=>s+(p.seconds_played||0),0)/3600;
  modal('games','Game',`${cover(g.t,g.img||'')}<div><h2>${esc(g.t)}</h2>${g.dev.length?`<div class="muted">${esc(g.dev.join(', '))}</div>`:''}
  ${gDlcLine(g)}
  <div class="bigscore"><div><b>${g.r?g.r+'/5':'–'}</b><small>Your rating</small></div><div><b style="color:${GSH[g.shelf]||'var(--s6)'}">■</b><small>${esc(g.shelf)}</small></div>${hrs?`<div><b>${g.hrsEst?'≈':''}${Math.round(hrs*10)/10}h</b><small>${g.hrsEst?'Hours (estimate)':'Hours played'}</small></div>`:''}<div><b>${g.rp}</b><small>Times replayed</small></div></div>
  <div class="kv">${(()=>{const rw=((D.gameMeta||{})[g.id]||{}).rw||{};const pf=g.pf.length?g.pf:(rw.pf||[]);return (pf.length?`<div>Platforms</div><div>${pf.map(p=>`<span class="tag">${esc(p)}</span>`).join('')}</div>`:'')+(rw.mc?`<div>Metacritic</div><div><b style="color:${rw.mc>=75?'var(--s2)':rw.mc>=50?'var(--s3)':'var(--s4)'}">${rw.mc}</b></div>`:'')+(rw.age?`<div>Age rating</div><div>${esc(rw.age)}</div>`:'')+(rw.tags&&rw.tags.length?`<div>Tags</div><div>${rw.tags.map(p=>`<span class="tag">${esc(p)}</span>`).join('')}</div>`:'')})()}${g.g.length?`<div>Genres</div><div>${g.g.map(p=>`<span class="tag">${esc(p)}</span>`).join('')}</div>`:''}${g.fr.length?`<div>Franchise</div><div>${esc(g.fr.join(', '))}</div>`:''}${g.pub.length?`<div>Publisher</div><div>${esc(g.pub.join(', '))}</div>`:''}${g.avg?`<div>Average length</div><div>${g.avg}h main story (HowLongToBeat)</div>`:''}<div>Released</div><div>${g.rel?fdate(g.rel):'–'}</div><div>Added</div><div>${g.added?fdate(g.added):'–'}</div>
  ${g.log.map(p=>`<div>Play log</div><div>${[p.date_started&&p.date_started!=='None'?'Started '+fdate(p.date_started):'',p.date_finished&&p.date_finished!=='None'?'Finished '+fdate(p.date_finished):'',p.level_of_completion||'',p.notes?esc(p.notes):''].filter(Boolean).join(' · ')||'–'}</div>`).join('')}</div>
  ${(()=>{const sh=(((D.gameMeta||{})[g.id]||{}).rw||{}).shots||[];return sh.length?`<div class="gshots">${sh.map(u=>`<a href="${esc(u.replace('/resize/640/-/','/'))}" target="_blank" rel="noopener"><img data-src="${esc(u)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></a>`).join('')}</div>`:''})()}
  ${gameSeries(g)}${g.dlcs.length?`<div class="sect" style="--c:var(--game);margin-top:14px"><h2><i></i>DLC <span class="muted mono">${g.dlcs.filter(d=>d.p).length}/${g.dlcs.length} played</span></h2><div class="dlcgrid">${g.dlcs.map((d,i)=>dlcTile(d,i,false)).join('')}</div></div>`:''}
  ${g.rv?`<div class="review" style="--c:var(--game)">${g.rvt?`<b>${esc(g.rvt)}</b>\n`:''}${esc(g.rv)}</div>`:''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${ED.on?`<button class="btn pri" id="m_edit">Edit</button>`:''}<a class="btn pri" href="${esc(g.u||'https://www.grouvee.com/search/?q='+encodeURIComponent(g.t))}" target="_blank" rel="noopener">Open on Grouvee ↗</a></div></div>`);
  const me=$('#m_edit');if(me)me.onclick=()=>editGame(g);
  genreRow('games',g.id,g.g||[]);
}

/* ---------- listening history (Spotify download, data/music_history.json: totals only) ---------- */
let MH=null;const mhLoad=async()=>MH||(MH=mhIndex(await loadJ('data/music_history.json')));
// the same song can have several Spotify IDs (album, single, re-release): add them up by title + artist
const mhKey=(n,a)=>mBase(n)+'|'+norm(a||'');
function mhIndex(m){if(!m||!m.tracks)return m;const K={};
  for(const [id,t] of Object.entries(m.tracks)){const k=mhKey(t[4],t[5]);const x=K[k]||(K[k]={ms:0,p:0,f:t[2],l:t[3],id,best:-1});x.ms+=t[0];x.p+=t[1];if(t[2]<x.f)x.f=t[2];if(t[3]>x.l)x.l=t[3];if(t[1]>x.best){x.best=t[1];x.id=id}}
  m.byKey=K;m.songs=Object.values(K).sort((a,b)=>b.p-a.p||b.ms-a.ms);return m}
const mhH=ms=>{const h=ms/3600000;return h>=10?fmt(Math.round(h))+' h':h>=1?(Math.round(h*10)/10)+' h':Math.max(1,Math.round(ms/60000))+' min'};
// plays logged each night since the download ended, added on top
const mhLogK=()=>{if(MH.logK)return MH.logK;if(!MU||!MU.log||!MH.end)return {};const K={};
  MU.log.filter(r=>r.t>MH.end).forEach(r=>{const t=MU.tracks[r.id];if(!t)return;const k=mhKey(t.n,((t.ar||[])[0]||[])[1]);const x=K[k]||(K[k]=[0,0,r.t.slice(0,10)]);x[0]+=t.ms||0;x[1]++;if(r.t.slice(0,10)>x[2])x[2]=r.t.slice(0,10)});return MH.logK=K};
const mhT=id=>{if(!MH||!MH.tracks)return null;const t=(MU&&MU.tracks[id])||MKN.t[id];
  if(MH.byKey){const keys=t?(t.ar||[[0,'']]).map(a=>mhKey(t.n,a[1])):[];if(MH.tracks[id])keys.push(mhKey(MH.tracks[id][4],MH.tracks[id][5]));
    const L=mhLogK();for(const k of keys){const x=MH.byKey[k],y=L[k];if(x||y)return [(x?x.ms:0)+(y?y[0]:0),(x?x.p:0)+(y?y[1]:0),x?x.f:y[2],y?y[2]:x.l]}}
  return MH.tracks[id]||null};
const mhA=n=>{if(!MH||!n)return null;if(MH.artists[n])return MH.artists[n];const k=norm(n);const e=Object.entries(MH.artists).find(([x])=>norm(x)===k);return e?e[1]:null};
const mhStat=(id,quiet)=>{if(!MH||!MH.tracks)return'';const h=mhT(id);if(!(h&&h[1])&&(quiet||!MH.byKey))return'';return h&&h[1]?`<span class="mplays">${fmt(h[1])} play${h[1]===1?'':'s'} · ${mhH(h[0])}</span>`:`<span class="mplays" style="opacity:.55">not played yet</span>`};
// a song from the history that is not in my playlists: make it showable
const mhKnow=id=>{if(MU&&MU.tracks[id]||MKN.t[id])return;const h=MH&&MH.tracks&&MH.tracks[id];if(!h)return;const aid=MU&&Object.keys(MU.artists).find(k=>MU.artists[k].n===h[5]);MKN.t[id]={n:h[4],ar:[[aid||'',h[5]]],al:h[6],img:h[7]?(/^http/.test(h[7])?h[7]:'https://i.scdn.co/image/'+h[7]):'',ms:h[8]||0}};
const hbarsM=(L,c)=>{const mx=Math.max(1,...L.map(x=>x[1]));return `<div class="hbars">${L.map(([g,n,lab])=>`<div class="hbar" style="--c:${c}"><span>${g}</span><div class="tr"><i style="width:${n/mx*100}%"></i></div><span class="mono muted">${lab||n}</span></div>`).join('')}</div>`};
const msS={y:''};
function mStatsBody(){
  if(!MH||!MH.tot)return '<div class="muted" style="padding:20px">Listening history not loaded.</div>';
  const T=MH.tot,ys=Object.keys(MH.years).sort();if(!msS.y)msS.y=ys[ys.length-1];const Y=MH.years[msS.y];
  const art=n=>{const id=MU&&Object.keys(MU.artists).find(k=>MU.artists[k].n===n);return id?`<a href="#" data-mar="${id}">${esc(n)}</a>`:esc(n)};
  const allA=Object.entries(MH.artists).sort((a,b)=>b[1][0]-a[1][0]).slice(0,20).map(([n,v],i)=>[`${i+1}. ${art(n)}`,v[0],mhH(v[0])]);
  const allT=MH.songs.slice(0,30).map(x=>x.id);allT.forEach(mhKnow);Y.tt.forEach(([id])=>mhKnow(id));
  const last24=Object.entries(MH.months).slice(-24);
  return `<div class="wr-hero" style="margin-top:14px">
    <div class="box wr-num" style="--c:var(--music)"><b>${fmt(Math.round(T.ms/3600000))}</b><span>hours listened</span><div class="small muted">${(T.ms/864e5).toFixed(1)} days of music</div></div>
    <div class="box wr-num" style="--c:var(--music)"><b>${fmt(T.plays)}</b><span>plays</span><div class="small muted">30 seconds or more</div></div>
    <div class="box wr-num" style="--c:var(--music)"><b>${fmt(T.songs)}</b><span>songs heard</span><div class="small muted">${fmt(T.artists)} artists</div></div>
    <div class="box wr-num" style="--c:var(--music)"><b>${fmt(T.days)}</b><span>days with music</span><div class="small muted">since ${fdate(MH.from)}</div></div>
  </div>
  <section class="grid two" style="margin-top:16px">
    <div class="box"><div class="box-h"><h3>Hours by year</h3></div><div class="box-b">${hbarsM(ys.map(y=>[y,MH.years[y].ms,mhH(MH.years[y].ms)]),'var(--music)')}</div></div>
    <div class="box"><div class="box-h"><h3>Last 24 months</h3><span class="small muted">hours</span></div><div class="box-b">${dist(last24.map(([,ms])=>Math.round(ms/3600000)),last24.map(([m])=>MON[+m.slice(5)-1][0]),'var(--music)')}</div></div>
    <div class="box"><div class="box-h"><h3>Time of day</h3><span class="small muted">Pakistan time</span></div><div class="box-b">${dist(MH.hours.map(ms=>Math.round(ms/3600000)),MH.hours.map((_,i)=>i%6?'':i),'var(--music)')}</div></div>
    <div class="box"><div class="box-h"><h3>Day of the week</h3></div><div class="box-b">${hbarsM(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>[d,MH.wd[i],mhH(MH.wd[i])]),'var(--music)')}</div></div>
  </section>
  <section class="box" style="margin-top:16px"><div class="box-h"><h2>Year by year</h2></div><div class="box-b">
    <div class="wr-years" style="margin:0 0 12px">${ys.map(y=>`<button data-msy="${y}" class="${y===msS.y?'on':''}">${y}</button>`).join('')}</div>
    <div class="small muted" style="margin-bottom:10px">${mhH(Y.ms)} · ${fmt(Y.plays)} plays · ${fmt(Y.songs)} songs · ${fmt(Y.artists)} artists</div>
    <section class="grid two"><div><h3 style="margin-bottom:8px">Top artists</h3>${hbarsM(Y.ta.slice(0,10).map(([n,ms],i)=>[`${i+1}. ${art(n)}`,ms,mhH(ms)]),'var(--music)')}</div>
    <div><h3 style="margin-bottom:8px">Top songs</h3><div class="mcompact">${Y.tt.slice(0,10).map(([id],i)=>mRow(id,i)).join('')}</div></div></section></div></section>
  <section class="grid two" style="margin-top:16px">
    <div class="box"><div class="box-h"><h2>Most listened artists</h2><span class="small muted">since ${MH.from.slice(0,4)}</span></div><div class="box-b">${hbarsM(allA,'var(--music)')}</div></div>
    <div class="box"><div class="box-h"><h2>Most played songs</h2><span class="small muted">since ${MH.from.slice(0,4)}</span></div><div class="mscroll" style="max-height:640px;border:0">${allT.map((id,i)=>mRow(id,i)).join('')}</div></div>
  </section>
  <div class="note">From Spotify's full listening history (up to ${fdate(MH.end.slice(0,10))}). A play counts when a song ran 30 seconds or more, the same rule Spotify uses.</div>`}
/* ---------- music: Spotify (+ Last.fm counts) ---------- */
let MU=null;const muLoad=async()=>MU||(MU=await loadJ('data/music.json'));
const muS={tab:'',rng:'short_term',q:'',lim:100,sort:store.get('msort','pl')};
const MSORT=[['pl','Playlist order'],['new','Recently added'],['old','Oldest added'],['t','Title'],['ar','Artist'],['al','Album'],['len','Length']];
const SPU=(k,id)=>`https://open.spotify.com/${k}/${id}`;
const MLIST=()=>{const rx=new RegExp(SET.music_lists||'^[A-Z0-9]+\\s*:');const pl=MU.playlists||[];return [...pl.filter(p=>p.liked),...pl.filter(p=>p.own&&!p.liked&&rx.test(p.n)).sort((a,b)=>a.n.localeCompare(b.n))]};
const mLabel=n=>n.replace(/^[A-Z0-9]+\s*:\s*/,'').trim();
const mDur=ms=>{const s=Math.round((ms||0)/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const mHrs=ms=>{const h=ms/3600000;return h>=1?Math.round(h*10)/10+' h':Math.round(ms/60000)+' min'};
/* plain Spotify embed: plays full songs (with a seek bar) when signed in to Spotify in this browser */
function mPlay(kind,id){let p=$('#mplayer');if(!p){p=document.createElement('div');p.id='mplayer';document.body.appendChild(p)}
  p.innerHTML=`<iframe src="https://open.spotify.com/embed/${kind}/${id}?theme=0" height="${kind==='track'?80:352}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe><button class="x" aria-label="Close player">✕</button>`;
  p.querySelector('.x').onclick=()=>{p.remove();document.body.style.paddingBottom=''};document.body.style.paddingBottom=(kind==='track'?100:372)+'px'}
const MKN={t:{},a:{}};
const mArtLinks=t=>(t.ar||[]).map(([id,n])=>id?`<a href="#" data-mar="${id}">${esc(n)}</a>`:esc(n)).join(', ');
const mRow=(id,i,extra)=>{const t=MU.tracks[id]||MKN.t[id];if(!t)return'';MKN.t[id]=t;return `<div class="mrow"><span class="no">${i+1}</span>${t.img?`<img data-src="${esc(t.img)}" alt="" referrerpolicy="no-referrer">`:'<span></span>'}<div style="min-width:0"><div class="tt">${esc(t.n)}</div><div class="ar">${mArtLinks(t)}${extra?` · <span class="muted">${extra}</span>`:''}${mhStat(id,!!extra)}</div></div><div class="al">${esc(t.al||'')}</div><div class="du">${t.ms?mDur(t.ms):''}</div><div class="act2">${id.startsWith('q:')?'':`<button class="mbtn" data-mplay="track:${id}" aria-label="Play ${esc(t.n)}">▶</button>`}<a class="mbtn sp" href="${id.startsWith('q:')?'https://open.spotify.com/search/'+encodeURIComponent(t.n+' '+((t.ar||[])[0]||[])[1]):SPU('track',id)}" target="_blank" rel="noopener" aria-label="Open on Spotify"><span class="spt">Spotify </span>↗</a></div></div>`};
const mArtTile=(id,i)=>{const a=MU.artists[id]||MKN.a[id]||{n:'?'};MKN.a[id]=a;return `<button class="mart" data-mar="${id}"><div class="pic">${a.img?`<img data-src="${esc(a.img)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc(initials(a.n))}</b>`}</div><div class="nm">${esc(a.n)}</div>${i!=null?`<div class="rk">#${i+1}${(()=>{const x=mhA(a.n);return x?' · '+mhH(x[0]):''})()}</div>`:''}</button>`};
function mBind(root){root=root||document;
  root.querySelectorAll('[data-mplay]').forEach(b=>b.onclick=e=>{e.preventDefault();const [k,id]=b.dataset.mplay.split(':');mPlay(k,id)});
  root.querySelectorAll('[data-mar]').forEach(b=>b.onclick=e=>{e.preventDefault();openArtist(b.dataset.mar)});
  root.querySelectorAll('[data-msong]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-mplay],a,.favx'))return;e.preventDefault();openSong(b.dataset.msong)})}
/* one song = one title: remixes, acoustic, live, versions and the like count as the same song */
const mBase=n=>String(n||'').toLowerCase().replace(/\s*[\(\[【（][^\)\]】）]*[\)\]】）]/g,'').replace(/\s+[-–—~]\s+.*$/,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const mUniq=ids=>{const seen=new Set(),out=[];ids.forEach(id=>{const t=MU.tracks[id]||MKN.t[id];if(!t)return;const k=mBase(t.n)+'|'+((t.ar||[])[0]||[])[0];if(seen.has(k))return;seen.add(k);out.push(id)});return out};
/* every song an artist has released (albums and singles), counted live so new releases show up; kept a day on this device */
async function artistDisc(id,onProg){
  const key='disc_'+id,c=store.get(key,null);if(c&&Date.now()-c.t<864e5)return c.L;
  const W=SET.workerUrl;const J=async u=>{for(let k=0;k<4;k++){const r=await fetch(W+'/spotify/api'+u);if(r.ok)return r.json();if(r.status!==429&&r.status<500)throw r.status;await new Promise(ok=>setTimeout(ok,1500*(k+1)))}throw 'busy'};
  let albums=[],off=0;
  while(off<600){const j=await J(`/artists/${id}/albums?include_groups=album,single&limit=10&offset=${off}`);albums.push(...(j.items||[]));if(!j.next)break;off+=10}
  const L=[],seen=new Set();let done=0,failed=0;
  const one=async a=>{try{const al=await J('/albums/'+a.id);const img=((al.images||[])[0]||{}).url||'';
    ((al.tracks||{}).items||[]).forEach(t=>{if(!(t.artists||[]).some(x=>x.id===id))return;const b=mBase(t.name);if(!b||seen.has(b))return;seen.add(b);
      L.push({id:t.id,n:t.name,b,ar:(t.artists||[]).map(x=>[x.id,x.name]),al:al.name,img,ms:t.duration_ms||0,y:(al.release_date||'').slice(0,4)})})}catch(e){failed++}
    onProg&&onProg(++done,albums.length)};
  albums.sort((a,b)=>(a.album_type==='album'?0:1)-(b.album_type==='album'?0:1)||(a.release_date||'').localeCompare(b.release_date||''));
  for(let i=0;i<albums.length;i+=3)await Promise.all(albums.slice(i,i+3).map(one));
  if(failed)throw 'partial';store.set(key,{t:Date.now(),L});return L}
async function openArtist(id,ext){await Promise.all([muLoad(),mhLoad()]);const a=MU.artists[id]||MKN.a[id]||(ext&&{n:ext.t,img:ext.img})||{n:'Artist'};
  const mine=mUniq(Object.entries(MU.tracks).filter(([,t])=>(t.ar||[]).some(x=>x[0]===id)).map(([k])=>k));
  const mineB=new Set(mine.map(s=>mBase((MU.tracks[s]||{}).n)));
  const inL=MLIST().filter(p=>p.items.some(x=>mine.includes(x))).map(p=>p.n);
  const rk=['short_term','medium_term','long_term'].map((r,i)=>{const n=(MU.top.artists[r]||[]).indexOf(id);return n>=0?`#${n+1} ${['last 4 weeks','last 6 months','all time'][i]}`:''}).filter(Boolean);
  modal('music','Artist',`<div class="mart" style="cursor:default;max-width:220px"><div class="pic">${a.img?`<img src="${esc(a.img)}" alt="" referrerpolicy="no-referrer">`:`<b>${esc(initials(a.n))}</b>`}</div></div><div><h2>${esc(a.n)}</h2>
  ${rk.length?`<div class="muted" style="margin:4px 0 10px">Your top artist: ${rk.join(' · ')}</div>`:''}
  <div class="kv"><div>Songs in your playlists</div><div><b>${mine.length}</b> <span class="muted" id="m_tot">/ counting…</span></div>${(()=>{const x=mhA(a.n);return x?`<div>Listened</div><div><b>${mhH(x[0])}</b> · ${fmt(x[1])} plays · since ${fdate(x[2])}</div>`:''})()}${inL.length?`<div>In playlists</div><div>${inL.map(n=>`<span class="tag">${esc(n)}</span>`).join('')}</div>`:''}</div>
  <div style="margin:14px 0;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-mplay="artist:${id}">▶ Play</button><a class="btn pri" href="${SPU('artist',id)}" target="_blank" rel="noopener">Open on Spotify ↗</a></div>
  <div class="mseg"><button class="on" data-al="in">In your playlists <span class="mono">${mine.length}</span></button><button data-al="out">Not in your playlists <span class="mono" id="m_outn">…</span></button></div>
  <div class="mscroll" id="m_list"></div></div>`);
  addToHook({k:'artist',id,name:a.n,img:a.img||''});
  let out=null,cur='in';
  const show=w=>{cur=w;document.querySelectorAll('[data-al]').forEach(b=>b.classList.toggle('on',b.dataset.al===w));const box=$('#m_list');if(!box)return;
    if(w==='in')box.innerHTML=mine.map((s,i)=>mRow(s,i)).join('')||'<div class="muted small" style="padding:10px">None of their songs are in your playlists yet.</div>';
    else box.innerHTML=out?(out.map((t,i)=>{MKN.t[t.id]=t;return mRow(t.id,i,t.y)}).join('')||'<div class="muted small" style="padding:10px">You have every song they released. 🎉</div>'):'<div class="muted small" style="padding:10px"><span class="spin"></span>Counting their songs…</div>';
    box.scrollTop=0;mBind($('#modal'))};
  show('in');
  document.querySelectorAll('[data-al]').forEach(b=>b.onclick=()=>show(b.dataset.al));
  if(!SET.workerUrl)return;
  try{const L=await artistDisc(id,(d,n)=>{const el=$('#m_tot');if(el)el.textContent=`/ counting… ${d} of ${n} releases`});
    const tot=new Set([...L.map(t=>t.b),...mineB]).size;out=L.filter(t=>!mineB.has(t.b));
    const el=$('#m_tot');if(el)el.textContent='/ '+tot+' songs released';const on=$('#m_outn');if(on)on.textContent=out.length;
    if(cur==='out')show('out')}
  catch(e){const el=$('#m_tot');if(el)el.textContent='/ Spotify is busy, open again in a minute';const on=$('#m_outn');if(on)on.textContent='–'}
}

async function rMusic(){
  $('#app').innerHTML='<div class="muted" style="padding:40px;text-align:center">Loading music…</div>';
  await Promise.all([muLoad(),mhLoad()]);if(route!=='music')return;
  if(!MU||!MU.tracks){$('#app').innerHTML=banner('music','Music','Not connected to Spotify yet.',[],'Music');return}
  const L=MLIST(),S=muS;if(!S.tab)S.tab=L[0]?L[0].id:'top';
  const uniq=new Set(mUniq([...new Set(L.flatMap(p=>p.items))])),totMs=[...uniq].reduce((s,id)=>s+((MU.tracks[id]||{}).ms||0),0);
  const lf=MU.lastfm||{};
  if(S.tab!=='stats'&&!L.some(p=>p.id===S.tab))S.tab=L[0]?L[0].id:'';
  const tabs=(MH&&MH.tot?`<button data-mt="stats" class="${S.tab==='stats'?'on':''}"><span class="mlk" style="background:linear-gradient(135deg,#1f9d63,#f0c43c)">📊</span><b>Listening stats</b></button>`:'')+L.map(p=>`<button data-mt="${p.id}" class="${S.tab===p.id?'on':''}">${p.liked?'<span class="mlk">♥</span>':p.img?`<img src="${esc(p.img)}" alt="" referrerpolicy="no-referrer">`:''}<span class="ml">${p.liked?'♥':esc(p.n.split(':')[0])}</span><b>${esc(p.liked?p.n:mLabel(p.n))}</b><span class="n">${fmt(p.items.length)}</span></button>`).join('');
  let body=S.tab==='stats'?mStatsBody():'';const pl=L.find(p=>p.id===S.tab);
  if(pl){const q=norm(S.q),ad=pl.added||[],T=id=>MU.tracks[id]||{};
    let idx=pl.items.map((id,i)=>i).filter(i=>{if(!q)return true;const t=T(pl.items[i]);return norm(t.n+' '+(t.ar||[]).map(x=>x[1]).join(' ')+' '+t.al).includes(q)});
    const by={new:(a,b)=>(ad[b]||'').localeCompare(ad[a]||''),old:(a,b)=>(ad[a]||'').localeCompare(ad[b]||''),t:(a,b)=>(T(pl.items[a]).n||'').localeCompare(T(pl.items[b]).n||''),ar:(a,b)=>((T(pl.items[a]).ar||[[0,'']])[0][1]||'').localeCompare((T(pl.items[b]).ar||[[0,'']])[0][1]||''),al:(a,b)=>(T(pl.items[a]).al||'').localeCompare(T(pl.items[b]).al||''),len:(a,b)=>(T(pl.items[b]).ms||0)-(T(pl.items[a]).ms||0)}[S.sort];
    if(by)idx.sort(by);const items=idx.map(i=>pl.items[i]),adds=idx.map(i=>ad[i]);
    const ms=pl.items.reduce((s,id)=>s+((MU.tracks[id]||{}).ms||0),0);
    body=`<div class="mhead">${pl.img?`<img src="${esc(pl.img)}" alt="" referrerpolicy="no-referrer">`:''}<div><div class="kick muted small">${pl.liked?'♥':esc(pl.n.split(':')[0])}</div><h2>${esc(pl.liked?pl.n:mLabel(pl.n))}</h2><div class="muted small">${pl.items.length} songs · ${mHrs(ms)}</div>
      <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${pl.liked?'':`<button class="btn" data-mplay="playlist:${pl.id}">▶ Play playlist</button>`}<a class="btn pri" href="${pl.liked?'https://open.spotify.com/collection/tracks':SPU('playlist',pl.id)}" target="_blank" rel="noopener">Open on Spotify ↗</a></div></div></div>
      <div class="mtools"><input class="mfilter" id="mq" placeholder="Find a song or artist in this playlist" value="${esc(S.q)}"><select id="msort" aria-label="Sort songs">${MSORT.map(([k,l])=>`<option value="${k}"${S.sort===k?' selected':''}>${l}</option>`).join('')}</select></div>
      <div class="box">${items.slice(0,S.lim).map((id,i)=>mRow(id,i,(S.sort==='new'||S.sort==='old')&&adds[i]?'added '+fdate(adds[i]):'')).join('')||'<div class="box-b muted">No match.</div>'}</div>
      ${items.length>S.lim?`<div class="more"><button class="btn" id="mmore">Show more (${items.length-S.lim} left)</button></div>`:''}`}

  $('#app').innerHTML=`${banner('music','Music','What I listen to, sorted the way I sort it.',[[fmt(uniq.size),'songs'],[fmt(new Set([...uniq].flatMap(id=>((MU.tracks[id]||{}).ar||[]).map(x=>x[0]))).size),'artists'],[mHrs(totMs),'of music'],...(MH&&MH.tot?[[fmt(Math.round(MH.tot.ms/3600000))+' h','listened since '+MH.from.slice(0,4)]]:lf.plays?[[fmt(lf.plays),'plays counted']]:[])],'Music')}
  <div class="mslide"><button class="marr" data-marr="-1" aria-label="Scroll left">‹</button><div class="mlists" id="mlists">${tabs}</div><button class="marr" data-marr="1" aria-label="Scroll right">›</button></div>${body}`;
  {const ml=$('#mlists'),on=ml&&ml.querySelector('.on');if(on)ml.scrollLeft=on.offsetLeft-ml.clientWidth/2+on.offsetWidth/2;
   document.querySelectorAll('[data-marr]').forEach(b=>b.onclick=()=>ml.scrollBy({left:+b.dataset.marr*ml.clientWidth*.8,behavior:'smooth'}))}
  document.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>{S.tab=b.dataset.mt;S.q='';S.lim=100;rMusic()});
  const mq=$('#mq');if(mq){mq.oninput=()=>{S.q=mq.value;S.lim=100;clearTimeout(mq.__t);mq.__t=setTimeout(()=>{rMusic().then(()=>{const n=$('#mq');n.focus();n.setSelectionRange(n.value.length,n.value.length)})},250)}}
  const mm=$('#mmore');if(mm)mm.onclick=()=>{S.lim+=200;rMusic()};
  const ms2=$('#msort');if(ms2)ms2.onchange=()=>{S.sort=ms2.value;store.set('msort',S.sort);S.lim=100;rMusic()};
  document.querySelectorAll('[data-msy]').forEach(b=>b.onclick=()=>{msS.y=b.dataset.msy;const y=scrollY;rMusic().then(()=>scrollTo(0,y))});
  mBind();
}
const mAgo=t=>{const d=(Date.now()-new Date(t))/1000;return d<3600?Math.max(1,Math.round(d/60))+' min ago':d<86400?Math.round(d/3600)+' h ago':Math.round(d/86400)+' d ago'};
const ovMS={a:'short_term',s:'short_term'};let ovRecent=null,ovRecentAt=0;
let OVM=null;
async function ovMusic(){const box=$('#ov_music');if(!box)return;OVM=OVM||await loadJ('data/ov_music.json');
  // the full music file has no All Time lists, so those always come from the overview file
  const MO=MU?Object.assign({},MU,OVM?{hist:OVM.hist,h:OVM.h,tracks:Object.assign({},OVM.tracks,MU.tracks),artists:Object.assign({},OVM.artists,MU.artists)}:{}):OVM;if(!MO||!MO.top||!$('#ov_music'))return;
  const MU0=MU,MH0=MH;MU=MO;if(!MH&&MO.h)MH={tracks:MO.h.t,artists:MO.h.a};
  // recently played comes live from Spotify (last 50), falling back to the nightly copy
  if((!ovRecent||Date.now()-ovRecentAt>60000)&&SET.workerUrl){try{let j=null;const mn=Math.floor(Date.now()/60000)*60000;for(let k=0;k<2&&!j;k++){j=await fetch(SET.workerUrl+'/spotify/api/me/player/recently-played?limit=50&before='+mn).then(r=>r.ok?r.json():null);if(!j)await new Promise(ok=>setTimeout(ok,1500))}const EXC=new Set(SET.music_exclude||[]);
    const spR=j&&j.items?j.items.filter(it=>it.track&&!(it.track.artists||[]).some(a=>EXC.has(a.name))).map(it=>{const t=it.track;MKN.t[t.id]=MKN.t[t.id]||{n:t.name,ar:(t.artists||[]).map(a=>[a.id,a.name]),al:(t.album||{}).name||'',img:((t.album||{}).images||[])[0]?.url||'',ms:t.duration_ms||0};return {t:it.played_at,id:t.id}}):null;
    // Last.fm has every play, offline ones too once the Spotify app syncs; Spotify's own list often skips those
    let lf=null;if(SET.lastfm){try{lf=await fetch(`${SET.workerUrl}/lastfm?method=user.getrecenttracks&user=${encodeURIComponent(SET.lastfm)}&limit=50`).then(r=>r.ok?r.json():null)}catch(e){}}
    const kk=(n,a)=>mBase(n)+'|'+mBase(a),known=new Map();
    [MO.tracks||{},MKN.t,(MU&&MU.tracks)||{}].forEach(T=>Object.entries(T).forEach(([id,t])=>(t.ar||[]).forEach(a=>{const k=kk(t.n,a[1]);if(!known.has(k)&&!id.startsWith('q:'))known.set(k,id)})));
    const lfR=((lf&&lf.recenttracks&&lf.recenttracks.track)||[]).filter(x=>x.date&&!EXC.has((x.artist||{})['#text'])).map(x=>{const n=x.name,a=(x.artist||{})['#text']||'',k=kk(n,a);let id=known.get(k);
      if(!id){id='q:'+k;const im=((x.image||[]).slice(-1)[0]||{})['#text']||'';MKN.t[id]={n,ar:[['',a]],al:(x.album||{})['#text']||'',img:/2a96cbd8b46e442fc41c2b86b821562f/.test(im)?'':im,ms:0}}
      return {t:new Date(x.date.uts*1000).toISOString(),id}});
    if(spR||lfR.length){const all=[...(spR||[])];
      // Spotify's time is when a song ended, Last.fm's when it started: the same song within 20 minutes is one play
      lfR.forEach(r=>{const t=+new Date(r.t);if(!all.some(x=>x.id===r.id&&Math.abs(+new Date(x.t)-t)<1200000))all.push(r)});
      all.sort((a,b)=>b.t.localeCompare(a.t));ovRecentAt=Date.now();ovRecent=all.slice(0,50)}}catch(e){}}
  const rec=ovRecent||MO.log||MO.recent||[];
  const R=[['short_term','4 weeks'],['medium_term','6 months'],['long_term',"Spotify's"],...(MO.hist?[['hist','All Time']]:[])];
  const seg=(k)=>`<div class="mseg sm">${R.map(([r,l])=>`<button data-ovm="${k}:${r}" class="${ovMS[k]===r?'on':''}">${l}</button>`).join('')}</div>`;
  const AL=ovMS.a==='hist'?MO.hist.a:(MO.top.artists[ovMS.a]||[]),SL=ovMS.s==='hist'?MO.hist.s:((MO.top.tracks||{})[ovMS.s]||[]);
  box.innerHTML=`<section class="ovmus"><div class="box"><div class="box-h"><h2>Top artists</h2>${seg('a')}</div><div class="martists">${AL.slice(0,10).map(mArtTile).join('')}</div></div>
  <div class="box"><div class="box-h"><h2>Top songs</h2>${seg('s')}</div><div class="mcompact">${SL.slice(0,10).map((id,i)=>mRow(id,i)).join('')}</div></div></section>
  <section class="box" style="margin-top:16px"><div class="box-h"><h2>Recently played</h2><span class="small muted">${ovRecent?'live from Spotify and Last.fm':'updated nightly'} · last ${rec.length}</span></div><div class="mcompact mscroll" style="border:0;max-height:330px">${rec.slice(0,50).map((r,i)=>mRow(r.id,i,r.t?mAgo(r.t):'')).join('')}</div></section>`;
  mBind(box);MU=MU0;MH=MH0;
  box.querySelectorAll('[data-ovm]').forEach(b=>b.onclick=()=>{const [k,r]=b.dataset.ovm.split(':');ovMS[k]=r;ovMusic()})}
const openArtistAny=x=>openArtist(x.id,x);
async function openSong(id){await Promise.all([muLoad(),mhLoad()]);const t=MU.tracks[id]||MKN.t[id]||(MF&&mfAll().find(x=>x.id===id));if(!t)return window.open(SPU('track',id),'_blank','noopener');
  const inL=MLIST().filter(p=>p.items.includes(id)).map(p=>p.liked?p.n:p.n);
  modal('music','Song',`<div class="msqr">${t.img?`<img src="${esc(t.img)}" alt="" referrerpolicy="no-referrer">`:''}</div><div><h2>${esc(t.n)}</h2><div class="ar" style="margin:4px 0 10px">${mArtLinks(t)}</div>
  <div class="kv">${t.al?`<div>Album</div><div>${esc(t.al)}${t.y?' · '+t.y:''}</div>`:''}${t.ms?`<div>Length</div><div>${mDur(t.ms)}</div>`:''}${(()=>{const x=mhT(id);return x?`<div>Listened</div><div><b>${fmt(x[1])} plays</b> · ${mhH(x[0])}</div><div>First played</div><div>${fdate(x[2])}</div><div>Last played</div><div>${fdate(x[3])}</div>`:''})()}${inL.length?`<div>In playlists</div><div>${inL.map(n=>`<span class="tag">${esc(n)}</span>`).join('')}</div>`:''}</div>
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-mplay="track:${id}">▶ Play</button><a class="btn pri" href="${SPU('track',id)}" target="_blank" rel="noopener">Open on Spotify ↗</a></div></div>`);
  mBind($('#modal'));addToHook({k:'song',id,name:t.n,ar:t.ar||[],al:t.al||'',img:t.img||'',ms:t.ms||0,y:t.y||''})}
/* Spotify search through the helper: songs or artists */
async function spSearch(type,q){if(!SET.workerUrl)return [];
  let j=null;for(let k=0;k<3&&!j;k++){const r=await fetch(`${SET.workerUrl}/spotify/api/search?q=${encodeURIComponent(q)}&type=${type}&limit=10`);if(r.ok)j=await r.json();else await new Promise(ok=>setTimeout(ok,1500*(k+1)))}if(!j)throw new Error('busy');
  const img=o=>((o&&o.images)||[])[0]?.url||'';
  if(type==='artist')return ((j.artists||{}).items||[]).map(a=>({id:a.id,t:a.name,img:img(a)}));
  return ((j.tracks||{}).items||[]).map(t=>({id:t.id,n:t.name,t:t.name,ar:(t.artists||[]).map(a=>[a.id,a.name]),al:(t.album||{}).name||'',img:img(t.album),ms:t.duration_ms||0,y:((t.album||{}).release_date||'').slice(0,4)}))}
function mSearchModal(type,title,onPick){
  modal('music',title,`<div style="grid-column:1/-1"><h2>${esc(title)}</h2>
  <form id="ms_f" style="display:flex;margin-top:12px"><input id="ms_q" placeholder="Search ${type==='artist'?'an artist':'a song'}" style="flex:1;border:1px solid var(--line2);padding:10px 12px;background:var(--panel);outline:none"><button class="btn pri" style="border-radius:0">Search</button></form>
  <div id="ms_res" style="margin-top:12px"><div class="small muted">Your own library shows first, then all of Spotify.</div></div></div>`);
  // matching keeps Japanese and other scripts (norm() keeps only a-z and 0-9)
  const nm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const go=async()=>{const q=gv('ms_q');if(!q)return;const box=$('#ms_res');await muLoad();const n=nm(q),W=n.split(' ');const m=s=>W.every(w=>nm(s).includes(w));
    const mine=type==='artist'?Object.entries(MU.artists).filter(([,a])=>m(a.n)).slice(0,12).map(([id,a])=>({id,t:a.n,img:a.img})):Object.entries(MU.tracks).filter(([,t])=>m(t.n+' '+(t.ar||[]).map(x=>x[1]).join(' '))).slice(0,12).map(([id,t])=>Object.assign({id,t:t.n},t));
    const tile=(x,i,src)=>`<button type="button" class="ptile" data-ms="${src}:${i}">${cover(x.t,x.img||'','',type==='artist'?'round':'sq')}<span class="pn">${esc(x.t)}</span><span class="ps">${esc(type==='artist'?(src==='m'?'in your library':''):(x.ar||[]).map(a=>a[1]).join(', '))}</span></button>`;
    box.innerHTML=`${mine.length?`<div class="small muted" style="margin-bottom:6px">In your library</div><div class="pgrid">${mine.map((x,i)=>tile(x,i,'m')).join('')}</div>`:''}<div id="ms_ext" style="margin-top:14px"><div class="muted small"><span class="spin"></span>Searching Spotify…</div></div>`;
    const bind=(L,src)=>box.querySelectorAll(`[data-ms^="${src}:"]`).forEach(b=>b.onclick=()=>onPick(L[+b.dataset.ms.split(':')[1]]));bind(mine,'m');
    let ext=[];try{ext=await spSearch(type,q)}catch(e){}
    const ex=$('#ms_ext');if(!ex)return;ex.innerHTML=ext.length?`<div class="small muted" style="margin-bottom:6px">On Spotify</div><div class="pgrid">${ext.map((x,i)=>tile(x,i,'e')).join('')}</div>`:'<div class="muted small">Nothing more found on Spotify.</div>';bind(ext,'e')};
  $('#ms_f').onsubmit=e=>{e.preventDefault();go()};$('#ms_q').focus()}
/* Hall of Fame music favourites (data/music_favs.json) */
let MF=null;const mfLoad=async()=>MF||(MF=await loadJ('data/music_favs.json')||{});
const MFS=[['songs','Favourite songs','song'],['en','Favourite singers · English','artist'],['jp','Favourite singers · Japanese','artist'],['anime','Favourite anime songs','song'],['hof','Hall of Fame','song']];
const mfAll=()=>MFS.filter(s=>s[2]==='song').flatMap(s=>MF[s[0]]||[]);
async function saveMF(cur,msg){toast('Saving…');try{let base;try{base=await ghLoad('data/music_favs.json')}catch(e){base={}}Object.assign(base,cur);await ghSave('data/music_favs.json',base,msg);MF=base;toast('Saved.');if(route==='hof')hofRedraw();return true}catch(e){toast('Not saved: '+e.message,true);return false}}
function mfCards(key,kind){const L=MF[key]||[];
  const card=(x,i)=>kind==='artist'?`<div class="card martc" data-mar="${esc(x.id)}" style="position:relative">${ED.on?`<button type="button" class="favx" data-mfdel="${key}:${i}" aria-label="Remove">✕</button>`:''}${cover(x.t,x.img||'','','round')}<div class="meta"><div class="tt">${esc(x.t)}</div></div></div>`
    :`<div class="card msongc" data-msong="${esc(x.id)}">${cover(x.n||x.t,x.img||'',`<button type="button" class="mplayb" data-mplay="track:${esc(x.id)}" aria-label="Play">▶</button>`+(ED.on?`<button type="button" class="favx" data-mfdel="${key}:${i}" aria-label="Remove">✕</button>`:''),'sq')}<div class="meta"><div class="tt">${esc(x.n||x.t)}</div><div class="ss"><span>${esc((x.ar||[]).map(a=>a[1]).join(', '))}</span></div></div></div>`;
  return `<div class="hgrid">${L.map(card).join('')}${ED.on?`<button type="button" class="card favadd" data-mfadd="${key}"><div class="cover sq"><b>+</b></div><div class="meta"><div class="tt">Add</div></div></button>`:''}</div>`+(ED.on?`<div style="margin-top:8px"><button class="btn" data-mfnote="${key}">✎ ${MF.notes&&MF.notes[key]?'Edit':'Add'} a note</button></div>`:'')}
function mfBind(){
  document.querySelectorAll('[data-mfadd]').forEach(b=>b.onclick=()=>{const key=b.dataset.mfadd,kind=MFS.find(s=>s[0]===key)[2];
    mSearchModal(kind,'Add to '+MFS.find(s=>s[0]===key)[1],x=>{const L=MF[key]||[];if(L.some(y=>y.id===x.id))return toast('Already there.');
      const it=kind==='artist'?{id:x.id,t:x.t,img:x.img||''}:{id:x.id,n:x.n||x.t,ar:x.ar||[],al:x.al||'',img:x.img||'',ms:x.ms||0,y:x.y||''};
      saveMF({[key]:[...L,it]},'Music favourites: add '+(it.t||it.n)).then(ok=>{if(ok)closeM()})})});
  document.querySelectorAll('[data-mfdel]').forEach(b=>b.onclick=e=>{e.stopPropagation();const [key,i]=b.dataset.mfdel.split(':');const L=(MF[key]||[]).slice(),x=L[+i];
    if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Remove?';b.classList.add('sure');setTimeout(()=>{if(b.isConnected){b.dataset.sure='';b.textContent='✕';b.classList.remove('sure')}},3000);return}
    L.splice(+i,1);saveMF({[key]:L},'Music favourites: remove '+(x&&(x.t||x.n)||''))});
  document.querySelectorAll('[data-mfnote]').forEach(b=>b.onclick=()=>{const key=b.dataset.mfnote,cur=(MF.notes||{})[key]||'';const v=prompt('A short note for this section (leave empty to remove):',cur);if(v===null)return;
    saveMF({notes:Object.assign({},MF.notes||{},{[key]:v.trim()})},'Music favourites: note')});
  mBind()}
const hmS={a:'short_term',s:'short_term'};
/* now playing badge in the header */
async function nowPlaying(){if(!SET.workerUrl)return;const b=$('#npb');if(!b)return;
  try{const j=await fetch(SET.workerUrl+'/spotify/now').then(r=>r.json());
    if(j&&j.playing){b.href=j.url||'#';b.title='Listening now on Spotify';b.innerHTML=`${j.img?`<img src="${esc(j.img)}" alt="">`:''}<i></i><span><b>${esc(j.n)}</b>${esc(j.ar)}</span>`;b.hidden=false}else b.hidden=true}catch(e){b.hidden=true}}
nowPlaying();setInterval(()=>{if(!document.hidden)nowPlaying()},60000);

/* ---------- writing: stories, articles, other, private drafts ---------- */
const WSEC=[['stories','Stories'],['articles','Articles'],['wip','Works in progress'],['other','Other']];
const WST={complete:'Complete',ongoing:'Ongoing',hiatus:'On hiatus'};
const PEN=()=>SET.penName||'Rajeel Javed';
let works=[];
function rebuildWorks(){works=(D.works||[]).slice();
  // a story posted on Medium is linked to its page here by title, so it isn't listed twice
  works.forEach(w=>{if(!w.medium){const s=(D.stories||[]).find(s=>norm(s.title)===norm(w.t));if(s)w.medium=s.link}})}
rebuildWorks();
const titleCase=t=>/[a-z]/.test(t)?t:t.toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase());
const mediumOnly=()=>stories.filter(s=>!works.some(w=>w.medium&&w.medium.split('?')[0]===s.link.split('?')[0])).map(s=>({id:'m:'+s.link,t:titleCase(s.title),sec:(s.tags||[]).includes('articles')?'articles':'stories',st:'complete',date:s.date,tags:s.tags||[],blurb:s.blurb,words:s.words,medium:s.link,mo:1,chn:['']}));
let DR=null,DRPW='';
const wsS={sec:'stories'};
const wAll=()=>[...works,...(DR?DR.works:[])];
const wById=id=>wAll().find(w=>w.id===id);
const wMin=w=>Math.max(1,Math.round((w.words||0)/230));
const wKind=w=>w.sec==='articles'?'Article':w.sec==='other'?((w.tags||[]).includes('poem')?'Poem':'Short'):w.sec==='wip'?'Work in progress':'Story';
const wPinned=()=>works.filter(w=>w.pin).sort((a,b)=>a.pin-b.pin);
const wcount=h=>(String(h||'').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)||[]).length;
const chName=(w,i)=>{const L=w.chn||[];if(L[i])return L[i];let k=0;for(let j=0;j<=i;j++)if(!L[j])k++;return 'Chapter '+k};
const wSlug=t=>{const b=norm(t).replace(/ /g,'-').slice(0,60)||'piece';let s=b,i=2;while(wAll().some(w=>w.id===s))s=b+'-'+(i++);return s};
const autoBlurb=h=>{const d=document.createElement('div');d.innerHTML=h||'';const t=(d.textContent||'').replace(/\s+/g,' ').trim();if(t.length<=220)return t;return t.slice(0,220).replace(/\s+\S*$/,'')+'…'};
function wcover(w,extra){
  const c=PAL[hash(w.t||'?')%PAL.length];
  return `<div class="wcov" style="--tc:${c}">${w.cover?`<img data-src="${esc(w.cover)}" alt="" ${w.cp?`style="object-position:${esc(w.cp)}"`:''} onerror="this.remove()">`:''}<div class="wct"><span class="wk">${esc(wKind(w))}</span><b>${esc(w.t||'Untitled')}</b><i class="orn">❦</i><span class="wk">${esc(PEN())}</span></div>${w.priv?'<span class="wlock" title="Private draft">🔒</span>':''}${extra||''}</div>`;
}
function wcard(w){
  const n=(w.chn||['']).length,last=store.get('rd_'+w.id,0),own=ED.on&&!w.mo;
  const tags=(w.tags||[]).filter(t=>!/^(stories|articles|poem|short)$/i.test(t)).slice(0,4);
  return `<article class="wcard" data-w="${esc(w.id)}">${wcover(w)}<div class="wb">
    <div class="wkick">${fdate(w.date)} · ${esc(wKind(w))}${w.st!=='complete'?` · <span class="wip">${WST[w.st]||'Ongoing'}</span>`:''}</div>
    <h3>${esc(w.t)}</h3>
    <p>${esc(w.blurb||'')}${w.blurb&&!/[.!?…"”’)]$/.test(w.blurb.trim())?'…':''}</p>
    <div class="wmeta"><span>${n>1?n+' chapters · ':''}${fmt(w.words||0)} words · ${wMin(w)} min read</span>${tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="wact">${w.mo?`<a class="btn pri" href="${esc(w.medium)}" target="_blank" rel="noopener">Read on Medium ↗</a>`:`<a class="btn pri" href="#read/${encodeURIComponent(w.id)}${n>1&&last>0?'/'+(last+1):''}">${n>1&&last>0?'Continue · '+esc(chName(w,last)):'Read'}</a>${w.medium?`<a class="btn" href="${esc(w.medium)}" target="_blank" rel="noopener">Medium ↗</a>`:''}`}
    ${own&&!w.priv?`<button class="btn wpin${w.pin?' on':''}" data-pin="${esc(w.id)}" title="${w.pin?'Take it off':'Put it on'} the Literary showcase">${w.pin?'★ Pinned':'☆ Pin'}</button>`:''}${own?`<button class="btn" data-wed="${esc(w.id)}">✎ Edit</button>`:''}</div>
  </div></article>`;
}
/* story page: completed stories open a details page first, like a book */
const wHasPage=w=>w&&!w.mo&&!w.priv&&w.sec==='stories'&&w.st==='complete';
function openWork(w){if(!w)return;if(w.mo)return void window.open(w.medium,'_blank','noopener');if(wHasPage(w))return openStory(w);location.hash='read/'+encodeURIComponent(w.id)}
const wTime=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'');
function openStory(w){
  const n=(w.chn||['']).length,last=store.get('rd_'+w.id,0),id=encodeURIComponent(w.id);
  const gen=(w.gen&&w.gen.length?w.gen:(w.tags||[]).filter(t=>!/^(stories|articles|poem|short|fiction)$/i.test(t)));
  const chw=w.chw||[];
  /* chapter minutes share out the story's total, so they always add up to it */
  const chm=(()=>{const T=wMin(w),W=chw.reduce((a,b)=>a+b,0)||1,ex=chw.map(c=>c*T/W),m=ex.map(Math.floor);let left=T-m.reduce((a,b)=>a+b,0);
    ex.map((e,i)=>[e-m[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0){m[i]++;left--}});return m.map(x=>Math.max(1,x))})();
  modal('stories','Story',`<div class="mwcov">${wcover(w).replace('data-src=','src=')}</div><div><h2>${esc(w.t)}</h2><div class="muted">by ${esc(PEN())}</div>
  <div class="bigscore"><div><b>${fmt(w.words||0)}</b><small>Words</small></div><div><b>${wTime(wMin(w))}</b><small>To read</small></div><div><b>${n}</b><small>${n>1?'Chapters':'Chapter'}</small></div></div>
  <div class="kv">${gen.length?`<div>Genres</div><div>${gen.map(g=>`<span class="tag">${esc(g)}</span>`).join('')}</div>`:''}<div>Status</div><div>Complete</div><div>Published</div><div>${fdate(w.date)}</div>${w.medium?`<div>Also on</div><div><a href="${esc(w.medium)}" target="_blank" rel="noopener">Medium ↗</a></div>`:''}</div>
  <div class="wsum">${esc(w.sum||w.blurb||'').split(/\n+/).map(x=>`<p>${x}</p>`).join('')}</div>
  ${n>1?`<div class="sect" style="--c:var(--story);margin-top:16px"><h2><i></i>Chapters <span class="muted mono">${n}</span></h2><ol class="wtoc">${(w.chn||[]).map((c,i)=>`<li><a href="#read/${id}/${i+1}"><span>${esc(chName(w,i))}</span><span class="muted mono small">${chw[i]?fmt(chw[i])+' words · '+wTime(chm[i]):''}</span></a></li>`).join('')}</ol></div>`:''}
  <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn pri" href="#read/${id}${n>1&&last>0?'/'+(last+1):''}">${n>1&&last>0?'Continue · '+esc(chName(w,last)):'Start reading'}</a>${n>1&&last>0?`<a class="btn" href="#read/${id}/1">From the start</a>`:''}${ED.on?`<button class="btn" id="m_wed">✎ Edit</button>`:''}</div></div>`);
  const e=$('#m_wed');if(e)e.onclick=()=>editWork(w);
}
/* private drafts: AES-GCM, key from the passphrase with PBKDF2-SHA256 (250k rounds) */
const u8=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
const b64u=a=>{const u=new Uint8Array(a);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
async function dkey(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const savedPw=()=>{try{return sessionStorage.getItem('sc_drpw')||store.get('drpw','')}catch(e){return store.get('drpw','')}};
async function drFetch(){if(ED.token){try{return await ghLoad('data/drafts.json')}catch(e){}}const r=await fetch('data/drafts.json?_='+Date.now(),{cache:'no-store'});if(!r.ok)return null;return r.json()}
async function unlockDrafts(pw){
  const f=await drFetch();
  if(!f||!f.data){DR={works:[]};DRPW=pw;return}
  const key=await dkey(pw,u8(f.salt));let pt;
  try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:u8(f.iv)},key,u8(f.data))}catch(e){throw new Error('That passphrase did not open them.')}
  DR=JSON.parse(new TextDecoder().decode(pt));DR.works=(DR.works||[]).map(w=>Object.assign(w,{priv:1}));DRPW=pw;
}
async function saveDrafts(pw){
  pw=pw||DRPW;if(!DR||!pw)throw new Error('Unlock your private drafts first.');
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await dkey(pw,salt);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(DR)));
  await ghSave('data/drafts.json',{v:1,salt:b64u(salt),iv:b64u(iv),data:b64u(ct)},'Update private drafts');
}
async function tryAutoUnlock(){if(DR||!OWNER())return false;const pw=savedPw();if(!pw)return false;try{await unlockDrafts(pw);return true}catch(e){return false}}
/* GitHub helpers for removing files and saving pictures */
async function ghDelete(path,msg){
  const api=`https://api.github.com/repos/${REPO}/contents/${path}`,h={Authorization:'Bearer '+ED.token,Accept:'application/vnd.github+json'};
  const cur=await fetch(api+'?ref=main&_='+Date.now(),{headers:h,cache:'no-store'});if(cur.status===404)return;if(!cur.ok)throw new Error('GitHub error '+cur.status);
  const r=await fetch(api,{method:'DELETE',headers:h,body:JSON.stringify({message:msg,sha:(await cur.json()).sha,branch:'main'})});
  if(!r.ok&&r.status!==404){const e=await r.json().catch(()=>({}));throw new Error(e.message||('GitHub error '+r.status))}
}
async function ghPutB64(path,data,msg){
  const api=`https://api.github.com/repos/${REPO}/contents/${path}`,h={Authorization:'Bearer '+ED.token,Accept:'application/vnd.github+json'};
  const cur=await fetch(api+'?ref=main&_='+Date.now(),{headers:h,cache:'no-store'});const sha=cur.ok?(await cur.json()).sha:undefined;
  const r=await fetch(api,{method:'PUT',headers:h,body:JSON.stringify({message:msg,content:data,sha,branch:'main'})});
  if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.message||('GitHub error '+r.status))}
}
function shrinkImg(src,max){return new Promise((res,rej)=>{const go=u=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.86))};im.onerror=()=>rej(new Error('That file is not a picture I can read.'));im.src=u};
  if(typeof src==='string')go(src);else{const r=new FileReader();r.onload=()=>go(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(src)}})}
async function uploadPic(src,base,dir){const url=await shrinkImg(src,1000);const path=`covers/${dir||'w'}/${base||'pic'}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}.jpg`;await ghPutB64(path,url.split(',')[1],'Add a picture for writing');return{path,url}}
/* keep only the formatting a story needs; works for text pasted from Word, Google Docs or the web */
function cleanHTML(html,keepData){
  const src=new DOMParser().parseFromString('<body>'+html+'</body>','text/html').body;
  const out=document.createElement('div');let cur=null;
  const SKIP=/^(SCRIPT|STYLE|META|LINK|TITLE|HEAD|NOSCRIPT|IFRAME|OBJECT|EMBED|SVG|BUTTON|INPUT|SELECT|TEXTAREA|O:P|XML)$/;
  const BLOCK=/^(P|DIV|H[1-6]|BLOCKQUOTE|UL|OL|LI|HR|TABLE|TBODY|THEAD|TR|TD|TH|SECTION|ARTICLE|HEADER|FOOTER|MAIN|CENTER|FIGURE|PRE)$/;
  const INL={B:'strong',STRONG:'strong',I:'em',EM:'em',U:'u',S:'s',STRIKE:'s',DEL:'s',SUP:'sup',SUB:'sub'};
  const sty=n=>(n.getAttribute('style')||'').toLowerCase();
  const al=n=>{const a=(/text-align:\s*(center|right)/.exec(sty(n))||[])[1]||(n.getAttribute('align')||'').toLowerCase();if(n.tagName==='CENTER'||a==='center'||n.classList.contains('c'))return'c';if(a==='right'||n.classList.contains('r'))return'r';return''};
  const img=n=>{const p=n.getAttribute('data-path')||n.getAttribute('src')||'';if(!/^(covers\/|https:\/\/)/.test(p)&&!(keepData&&/^data:image\//.test(p)))return null;const e=document.createElement('img');e.setAttribute('src',p);e.setAttribute('alt',n.getAttribute('alt')||'');return e};
  function inl(n,dst){for(const c of Array.from(n.childNodes)){
    if(c.nodeType===3){const t=c.nodeValue.replace(/ /g,' ');if(t)dst.appendChild(document.createTextNode(t));continue}
    if(c.nodeType!==1||SKIP.test(c.tagName))continue;
    const T=c.tagName,s=sty(c);
    if(T==='BR'){dst.appendChild(document.createElement('br'));continue}
    if(T==='IMG'){const e=img(c);if(e)dst.appendChild(e);continue}
    if(T==='HR')continue;
    let d=dst,t=INL[T];
    if(T==='B'&&/font-weight:\s*(normal|[1-4]00)/.test(s))t=null; // Google Docs wraps everything in <b style="font-weight:normal">
    if(t){const e=document.createElement(t);dst.appendChild(e);d=e}
    else{if(/font-weight:\s*(bold|[6-9]00)/.test(s)){const e=document.createElement('strong');d.appendChild(e);d=e}if(/font-style:\s*italic/.test(s)){const e=document.createElement('em');d.appendChild(e);d=e}if(/text-decoration[^;]*underline/.test(s)){const e=document.createElement('u');d.appendChild(e);d=e}}
    inl(c,d)}}
  const para=cls=>{const p=document.createElement('p');if(cls)p.className=cls;out.appendChild(p);return p};
  function blk(n){for(const c of Array.from(n.childNodes)){
    if(c.nodeType===3){if(!c.nodeValue.trim()&&!cur)continue;if(!cur)cur=para('');cur.appendChild(document.createTextNode(c.nodeValue.replace(/ /g,' ')));continue}
    if(c.nodeType!==1||SKIP.test(c.tagName))continue;
    const T=c.tagName;
    if(T==='HR'){const h=document.createElement('hr');h.className='scene';out.appendChild(h);cur=null;continue}
    if(T==='IMG'){const e=img(c);if(e){const p=para('c');p.appendChild(e)}cur=null;continue}
    if(T==='UL'||T==='OL'){const l=document.createElement(T.toLowerCase());Array.from(c.children).forEach(li=>{const e=document.createElement('li');inl(li,e);l.appendChild(e)});out.appendChild(l);cur=null;continue}
    if(T==='BLOCKQUOTE'&&Array.from(c.children).some(k=>BLOCK.test(k.tagName))){const q=document.createElement('blockquote');out.appendChild(q);Array.from(c.childNodes).forEach(k=>{if(k.nodeType===1&&BLOCK.test(k.tagName)){const p=document.createElement('p');inl(k,p);q.appendChild(p)}else if(k.nodeType===3&&k.nodeValue.trim()){const p=document.createElement('p');p.textContent=k.nodeValue;q.appendChild(p)}});cur=null;continue}
    if(T==='BLOCKQUOTE'||/^H[1-6]$/.test(T)){const e=document.createElement(T==='BLOCKQUOTE'?'blockquote':'h3');const a=al(c);if(a)e.className=a;inl(c,e);out.appendChild(e);cur=null;continue}
    if(BLOCK.test(T)){if(Array.from(c.children).some(k=>BLOCK.test(k.tagName))){cur=null;blk(c);cur=null;continue}cur=null;inl(c,para(al(c)));continue}
    if(!cur)cur=para('');const tmp=document.createElement('div');tmp.appendChild(c.cloneNode(true));inl(tmp,cur)}}
  blk(src);out.normalize();
  out.querySelectorAll('p,h3,li,blockquote').forEach(b=>{while(b.lastChild&&b.lastChild.nodeName==='BR'&&b.childNodes.length>1)b.lastChild.remove();if(b.lastChild&&b.lastChild.nodeType===3)b.lastChild.nodeValue=b.lastChild.nodeValue.replace(/\s+$/,'');if(b.firstChild&&b.firstChild.nodeType===3)b.firstChild.nodeValue=b.firstChild.nodeValue.replace(/^\s+/,'')});
  // keep a single deliberate blank line, drop the rest of the empty paragraphs
  let prevEmpty=true;Array.from(out.children).forEach(b=>{const empty=!b.textContent.trim()&&!b.querySelector('img')&&b.tagName!=='HR';if(empty){if(prevEmpty||!b.querySelector('br'))b.remove();else b.innerHTML='<br>';}prevEmpty=empty});
  while(out.lastElementChild&&!out.lastElementChild.textContent.trim()&&!out.lastElementChild.querySelector('img')&&out.lastElementChild.tagName!=='HR')out.lastElementChild.remove();
  return out.innerHTML;
}
const WCACHE={};
async function wChapters(w){
  if(w.priv)return w.ch||[];
  if(WCACHE[w.id])return WCACHE[w.id];
  const r=await fetch('data/writing/'+encodeURIComponent(w.id)+'.json',{cache:'no-cache'});
  if(!r.ok)throw new Error('Could not open this piece ('+r.status+').');
  return WCACHE[w.id]=(await r.json()).ch||[];
}
async function wMetaSave(fn,msg){const cur=await ghLoad('data/writing.json');cur.works=cur.works||[];fn(cur.works);await ghSave('data/writing.json',cur,msg);D.works=cur.works;rebuildWorks()}
const WMETA=['id','t','sec','st','date','tags','blurb','sum','gen','words','cover','cp','medium','pin','chn','chw','up'];
async function saveWork(E,verb){
  const wasPriv=!!(DR&&DR.works.some(x=>x.id===E.id)),wasPub=works.some(x=>x.id===E.id);
  E.ch=E.ch.map(c=>({t:(c.t||'').trim(),h:c.h||''}));
  E.chw=E.ch.map(c=>wcount(c.h));E.words=E.chw.reduce((a,b)=>a+b,0);E.chn=E.ch.map(c=>c.t);
  if(!E.blurb)E.blurb=autoBlurb((E.ch[0]||{}).h);
  E.up=new Date().toISOString().slice(0,10);
  const meta={};WMETA.forEach(k=>{const v=E[k];if(v!=null&&v!==''&&!(Array.isArray(v)&&!v.length&&k==='tags'))meta[k]=v});meta.tags=E.tags||[];meta.pin=E.priv?0:(E.pin||0);
  toast('Saving…');
  try{
    if(E.priv){
      if(!DR)throw new Error('Unlock your private drafts first.');
      const d=Object.assign({},meta,{priv:1,ch:E.ch}),at=DR.works.findIndex(x=>x.id===E.id);
      if(at>=0)DR.works[at]=d;else DR.works.unshift(d);
      await saveDrafts();
      if(wasPub){await wMetaSave(L=>{const i=L.findIndex(x=>x.id===E.id);if(i>=0)L.splice(i,1)},'Move a piece to private drafts');await ghDelete('data/writing/'+E.id+'.json','Move a piece to private drafts');delete WCACHE[E.id]}
    }else{
      await ghSave('data/writing/'+E.id+'.json',{ch:E.ch},`${verb||'Update'} ${E.t}`);
      WCACHE[E.id]=E.ch;
      await wMetaSave(L=>{const i=L.findIndex(x=>x.id===E.id);if(i>=0)L[i]=meta;else L.unshift(meta)},`${verb||'Update'} ${E.t}`);
      if(wasPriv){DR.works=DR.works.filter(x=>x.id!==E.id);await saveDrafts()}
    }
    toast('Saved. The live site catches up in about a minute.');return true;
  }catch(e){toast('Not saved: '+e.message,true);return false}
}
async function deleteWork(w){
  toast('Deleting…');
  try{
    if(w.priv){DR.works=DR.works.filter(x=>x.id!==w.id);await saveDrafts()}
    else{await wMetaSave(L=>{const i=L.findIndex(x=>x.id===w.id);if(i>=0)L.splice(i,1)},'Delete '+w.t);await ghDelete('data/writing/'+w.id+'.json','Delete '+w.t);delete WCACHE[w.id]}
    toast('Deleted.');return true;
  }catch(e){toast('Not deleted: '+e.message,true);return false}
}
async function togglePin(id){
  const w=works.find(x=>x.id===id);if(!w)return;
  const next=w.pin?0:Math.max(0,...works.map(x=>x.pin||0))+1;
  toast('Saving…');
  try{await wMetaSave(L=>{const x=L.find(y=>y.id===id);if(x)x.pin=next;let k=1;L.filter(y=>y.pin).sort((a,b)=>a.pin-b.pin).forEach(y=>y.pin=k++)},(next?'Pin ':'Unpin ')+w.t);toast(next?'Pinned to the Literary showcase.':'Taken off the showcase.');render()}catch(e){toast('Not saved: '+e.message,true)}
}
async function movePin(i,d){
  const P=wPinned(),j=i+d;if(j<0||j>=P.length)return;
  const order=P.map(w=>w.id);[order[i],order[j]]=[order[j],order[i]];
  toast('Saving…');
  try{await wMetaSave(L=>{L.forEach(x=>{const k=order.indexOf(x.id);if(k>=0)x.pin=k+1})},'Reorder the Literary showcase');toast('Saved.');render()}catch(e){toast('Not saved: '+e.message,true)}
}
function showcase(){
  const P=wPinned(),RC=works.filter(w=>w.sec==='stories'&&!w.priv&&!w.pin).sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,3);
  if(!P.length&&!RC.length&&!ED.on)return'';
  const tile=(w,i,pinned)=>`<div class="lst" data-rd="${esc(w.id)}" tabindex="0" role="link">${wcover(w,`<div class="wbl"><span>${esc(w.blurb||'')}</span></div>`)}<div class="tt">${esc(w.t)}</div><div class="ss">${esc(wKind(w))} · ${(w.chn||['']).length>1?w.chn.length+' chapters':wMin(w)+' min read'}</div>${pinned&&ED.on?`<div class="lsmv"><button data-lsm="${i}:-1" ${i?'':'disabled'} title="Move left">‹</button><button data-lsu="${esc(w.id)}" title="Take off the showcase">✕</button><button data-lsm="${i}:1" ${i<P.length-1?'':'disabled'} title="Move right">›</button></div>`:''}</div>`;
  return `<section class="box lshow" style="margin-top:16px"><div class="box-h"><h2>Literary showcase</h2><a class="small link" href="#stories">All writing →</a></div><div class="box-b">${P.length||RC.length?`<div class="lsrow">${P.map((w,i)=>tile(w,i,1)).join('')}${RC.map((w,i)=>tile(w,i,0)).join('')}</div>`:'<div class="muted small">Pin pieces on the Stories page to show them here.</div>'}</div></section>`;
}
function bindShowcase(){
  document.querySelectorAll('.lst').forEach(el=>{const open=()=>{openWork(wById(el.dataset.rd))};el.onclick=e=>{if(e.target.closest('button'))return;open()};el.onkeydown=e=>{if(e.key==='Enter')open()}});
  document.querySelectorAll('[data-lsm]').forEach(b=>b.onclick=e=>{e.stopPropagation();const [i,d]=b.dataset.lsm.split(':').map(Number);movePin(i,d)});
  document.querySelectorAll('[data-lsu]').forEach(b=>b.onclick=e=>{e.stopPropagation();togglePin(b.dataset.lsu)});
}
async function rStories(){
  const S=wsS,own=OWNER();
  if(S.sec==='drafts'&&!own)S.sec='stories';
  if(S.sec==='drafts'&&!DR&&savedPw()){$('#app').innerHTML='<div class="muted" style="padding:40px;text-align:center">Unlocking…</div>';await tryAutoUnlock();if(route!=='stories')return}
  const all=[...works,...mediumOnly()];
  const words=all.reduce((s,w)=>s+(w.words||0),0),chs=works.reduce((s,w)=>s+(w.chn||['']).length,0);
  const cnt=k=>all.filter(w=>w.sec===k).length;
  const tabs=WSEC.map(([k,l])=>`<button data-ws="${k}" class="${S.sec===k?'on':''}" style="--c:var(--story)">${l}<span class="n">${cnt(k)}</span></button>`).join('')+(own?`<button data-ws="drafts" class="${S.sec==='drafts'?'on':''}" style="--c:var(--story)">🔒 Private drafts${DR?`<span class="n">${DR.works.length}</span>`:''}</button>`:'');
  let body;
  if(S.sec==='drafts'){
    body=DR?`${DR.works.length?`<div class="wlist">${DR.works.slice().sort((a,b)=>(b.up||b.date||'').localeCompare(a.up||a.date||'')).map(wcard).join('')}</div>`:'<div class="box box-b muted" style="margin-top:14px">No private drafts yet.</div>'}
      <div class="box box-b drtools" style="margin-top:14px"><div><b>Private drafts</b><div class="small muted">Saved encrypted with your passphrase. Visitors never see this tab, and the saved file can't be read without the passphrase.</div></div><div class="drbtns"><button class="btn" id="dr_cp">Change passphrase</button><button class="btn" id="dr_lock">Lock</button></div><form id="dr_cpf" class="drform" hidden><input id="dr_n1" type="password" placeholder="New passphrase (8+ characters)" autocomplete="new-password"><input id="dr_n2" type="password" placeholder="Type it again" autocomplete="new-password"><button class="btn pri">Save new passphrase</button><div id="dr_cpm" class="small muted"></div></form></div>`
    :`<div class="box box-b drlock"><div class="drico">🔒</div><h3>Private drafts are locked</h3><p class="small muted">They're stored encrypted. Only your passphrase opens them. Visitors never see this tab.</p><form id="dr_f" class="drform"><input id="dr_pw" type="password" placeholder="Passphrase" autocomplete="current-password"><label class="small chkline"><input type="checkbox" id="dr_rem"> Remember on this device</label><button class="btn pri">Unlock</button><div id="dr_err" class="small" style="color:var(--accent)"></div></form></div>`;
  }else{
    const L=all.filter(w=>w.sec===S.sec).sort((a,b)=>(a.pin?0:1)-(b.pin?0:1)||(a.pin||0)-(b.pin||0)||(b.date||'').localeCompare(a.date||''));
    body=L.length?`<div class="wlist">${L.map(wcard).join('')}</div>`:'<div class="box box-b muted" style="margin-top:14px">Nothing here yet.</div>';
  }
  $('#app').innerHTML=`${banner('stories','Stories & writing',`Stories, articles and the odd poem, by ${esc(PEN())}.`,[[all.length,'pieces'],[fmt(words),'words'],[chs,'chapters']],'Writing')}
  <div class="wtop"><div class="tabs">${tabs}</div>${ED.on?'<button class="btn pri" id="wnew">+ New piece</button>':''}</div>
  ${body}
  ${S.sec!=='drafts'?'<div class="note">Pieces also published on Medium link back there, and new Medium posts show up here on their own.</div>':''}`;
  document.querySelectorAll('[data-ws]').forEach(b=>b.onclick=()=>{S.sec=b.dataset.ws;rStories()});
  document.querySelectorAll('.wcard').forEach(el=>el.onclick=e=>{if(e.target.closest('a,button'))return;openWork([...all,...(DR?DR.works:[])].find(x=>x.id===el.dataset.w))});
  document.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>togglePin(b.dataset.pin));
  document.querySelectorAll('[data-wed]').forEach(b=>b.onclick=()=>editWork(wById(b.dataset.wed)));
  const wn=$('#wnew');if(wn)wn.onclick=()=>editWork(null);
  const f=$('#dr_f');if(f)f.onsubmit=async e=>{e.preventDefault();const pw=$('#dr_pw').value;if(!pw)return;$('#dr_err').textContent='Opening…';
    try{await unlockDrafts(pw);try{if($('#dr_rem').checked)store.set('drpw',pw);else sessionStorage.setItem('sc_drpw',pw)}catch(x){}rStories()}catch(err){$('#dr_err').textContent=err.message}};
  const lk=$('#dr_lock');if(lk)lk.onclick=()=>{DR=null;DRPW='';store.set('drpw','');try{sessionStorage.removeItem('sc_drpw')}catch(x){}rStories()};
  const cp=$('#dr_cp');if(cp)cp.onclick=()=>{$('#dr_cpf').hidden=!$('#dr_cpf').hidden};
  const cpf=$('#dr_cpf');if(cpf)cpf.onsubmit=async e=>{e.preventDefault();const a=$('#dr_n1').value,b=$('#dr_n2').value;
    if(a.length<8){$('#dr_cpm').textContent='Use at least 8 characters.';return}if(a!==b){$('#dr_cpm').textContent='The two don\'t match.';return}
    if(!ED.token){$('#dr_cpm').textContent='Turn on edit mode first.';return}
    $('#dr_cpm').textContent='Saving…';try{await saveDrafts(a);DRPW=a;if(store.get('drpw',''))store.set('drpw',a);try{if(sessionStorage.getItem('sc_drpw'))sessionStorage.setItem('sc_drpw',a)}catch(x){}$('#dr_cpm').textContent='Done. Use the new passphrase from now on.';$('#dr_n1').value=$('#dr_n2').value=''}catch(err){$('#dr_cpm').textContent='Not saved: '+err.message}};
}
/* reader */
let RD={id:'',n:0};
async function rRead(){
  const tok={};rRead.tok=tok;
  let w=wById(RD.id);
  if(!w&&!works.some(x=>x.id===RD.id)&&await tryAutoUnlock())w=wById(RD.id);
  if(!w){$('#app').innerHTML=`<div class="box box-b" style="margin-top:20px"><h2>Not found</h2><p class="muted" style="margin:6px 0 12px">${OWNER()&&!DR?'If this is a private draft, unlock your drafts on the Stories page first.':'This piece isn\'t here any more.'}</p><a class="btn" href="#stories">← Back to writing</a></div>`;return}
  $('#app').innerHTML='<div class="reader"><div class="muted" style="padding:60px;text-align:center">Opening…</div></div>';
  let ch;try{ch=await wChapters(w)}catch(e){$('#app').innerHTML=`<div class="box box-b" style="margin-top:20px"><p>${esc(e.message)}</p><a class="btn" href="#stories">← Back to writing</a></div>`;return}
  if(route!=='read'||rRead.tok!==tok)return;
  if(!ch.length)ch=[{t:'',h:''}];
  const n=Math.min(RD.n,ch.length-1),multi=ch.length>1,c=ch[n],id=encodeURIComponent(w.id);
  if(multi)store.set('rd_'+w.id,n);
  const fs=store.get('rd_fs',19),poem=(w.tags||[]).includes('poem');
  $('#app').innerHTML=`<div class="rdbar"><i id="rdprog"></i></div><div class="reader">
  <div class="rdtop"><a href="#stories" class="rdback">← Writing</a><div class="rdctl">${multi?`<select id="rd_ch" aria-label="Chapter">${ch.map((x,i)=>`<option value="${i}" ${i===n?'selected':''}>${esc(chName(w,i))}</option>`).join('')}</select>`:''}<button class="btn" id="rd_sm" title="Smaller text" aria-label="Smaller text">A−</button><button class="btn" id="rd_lg" title="Larger text" aria-label="Larger text">A+</button><button class="btn" id="rd_sh" title="Share this story">Share</button>${ED.on?`<button class="btn" id="rd_ed">✎ Edit${multi?' chapter':''}</button>`:''}</div></div>
  <article class="rdpaper" id="rdp" style="--fs:${fs}px">
    <header class="rdh">${n===0||!multi?`<div class="rdk">${esc(wKind(w))}${w.st!=='complete'?' · '+(WST[w.st]||''):''}${w.priv?' · 🔒 Private':''}</div><h1>${esc(w.t)}</h1><div class="rdm">${esc(PEN())} · ${fdate(w.date)} · ${multi?ch.length+' chapters · ':''}${fmt(w.words||0)} words · ${wMin(w)} min read</div>`:`<div class="rdk"><a href="#read/${id}">${esc(w.t)}</a></div>`}${multi?`<h2 class="rdch">${esc(chName(w,n))}</h2>`:''}</header>
    <div class="rdtext${poem?' poem':''}">${c.h||'<p class="muted">Nothing written here yet.</p>'}</div>
    ${multi?`<nav class="rdnav">${n>0?`<a href="#read/${id}/${n}" class="prev"><small>Previous</small>${esc(chName(w,n-1))}</a>`:'<span></span>'}${n<ch.length-1?`<a href="#read/${id}/${n+2}" class="next"><small>Next</small>${esc(chName(w,n+1))}</a>`:`<span class="rdend">${w.st==='complete'?(/the end\W*$/i.test((c.h||'').replace(/<[^>]+>/g,' ').trim())?'':'The end'):'To be continued…'}</span>`}</nav>`:`<div class="rdend1">${w.st==='complete'?'❦':'<span class="rdend">To be continued…</span>'}</div>`}
    ${w.medium?`<div class="rdfoot small muted">Also on <a class="link" href="${esc(w.medium)}" target="_blank" rel="noopener">Medium ↗</a></div>`:''}
  </article>
  <div class="rdbottom"><a href="#stories" class="rdback">← Writing</a><a href="#" class="rdback" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">Back to top ↑</a></div>
  ${multi?`<div class="box rdtoc"><div class="box-h"><h2>Chapters</h2><span class="small muted">${fmt(w.words||0)} words</span></div><ol>${ch.map((x,i)=>`<li class="${i===n?'on':''}"><a href="#read/${id}/${i+1}"><span>${esc(chName(w,i))}</span><span class="mono small muted">${fmt((w.chw||[])[i]||wcount(x.h))} words</span></a></li>`).join('')}</ol></div>`:''}
  </div>`;
  const setFs=d=>{const v=Math.max(15,Math.min(26,store.get('rd_fs',19)+d));store.set('rd_fs',v);$('#rdp').style.setProperty('--fs',v+'px')};
  $('#rd_sm').onclick=()=>setFs(-1);$('#rd_lg').onclick=()=>setFs(1);$('#rd_sh').onclick=()=>shareLink(BASEURL+'#read/'+encodeURIComponent(w.id),w.t+' · Rajeel Javed');
  const sel=$('#rd_ch');if(sel)sel.onchange=()=>{location.hash=`read/${id}/${+sel.value+1}`};
  const ed=$('#rd_ed');if(ed)ed.onclick=()=>chapEditor({label:w.t+(multi?' · '+chName(w,n):''),t:c.t||'',h:c.h||'',key:w.id+'_'+n,named:multi,onSave:async(h,t)=>{const E=Object.assign({},w,{tags:(w.tags||[]).slice(),ch:ch.map(x=>({...x}))});E.ch[n]={t,h};const ok=await saveWork(E);if(ok){if(!w.priv)WCACHE[w.id]=E.ch}return ok},onClose:()=>render()});
  rdProg();
}
function rdProg(){const p=$('#rdprog');if(!p)return;const h=document.documentElement,max=h.scrollHeight-h.clientHeight;p.style.width=(max>0?Math.min(100,h.scrollTop/max*100):0)+'%'}
window.addEventListener('scroll',()=>{if(route==='read')rdProg()},{passive:true});
document.addEventListener('keydown',e=>{if(route!=='read'||$('#ov').classList.contains('show')||$('#wed')||e.altKey||e.ctrlKey||e.metaKey)return;const a=document.activeElement;if(a&&(/INPUT|TEXTAREA|SELECT/.test(a.tagName)||a.isContentEditable))return;
  const l=e.key==='ArrowRight'?$('.rdnav .next'):e.key==='ArrowLeft'?$('.rdnav .prev'):null;if(l)location.hash=l.getAttribute('href').slice(1)});
/* chapter editor */
let mammothP=null;
const loadMammoth=()=>mammothP||(mammothP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js';s.onload=()=>res(window.mammoth);s.onerror=()=>{mammothP=null;rej(new Error('Could not load the Word file reader.'))};document.head.appendChild(s)}));
function chapEditor(o){
  const old=$('#wed');if(old)old.remove();
  const box=document.createElement('div');box.id='wed';box.className='wed';
  box.innerHTML=`<div class="wedbar">
    <div class="wedt"><span class="lbl">${esc(o.label||'')}</span>${o.named!==false?`<input id="wed_t" placeholder="Chapter name (optional, leave empty for “Chapter N”)" value="${esc(o.t||'')}">`:''}</div>
    <div class="wedtools" role="toolbar">
      <button data-c="bold" title="Bold (Ctrl+B)"><b>B</b></button><button data-c="italic" title="Italic (Ctrl+I)"><i>I</i></button><button data-c="underline" title="Underline (Ctrl+U)"><u>U</u></button>
      <button data-c="h3" title="Heading">H</button><button data-c="quote" title="Quote">❝</button><button data-c="center" title="Centre the line">≡</button><button data-c="scene" title="Scene break">⁂</button>
      <button data-c="img" title="Insert a picture">🖼</button><button data-c="docx" title="Bring in a Word file (.docx)">W</button><button data-c="clear" title="Clear formatting">Tx</button>
      <button data-c="undo" title="Undo">↶</button><button data-c="redo" title="Redo">↷</button>
    </div>
    <div class="wedsave"><span id="wed_wc" class="small muted mono"></span><button class="btn" id="wed_x">Close</button><button class="btn pri" id="wed_s">Save</button></div>
  </div>
  <div class="wedpage"><div id="wed_rb" class="wedrb" hidden></div><div id="wed_c" class="rdtext wedc" contenteditable="true" spellcheck="true"></div></div>
  <input type="file" id="wed_f" accept="image/*" hidden><input type="file" id="wed_d" accept=".docx" hidden>`;
  document.body.appendChild(box);document.body.classList.add('noscroll');
  const ed=$('#wed_c'),bk='wbk_'+(o.key||'x');
  ed.innerHTML=o.h||'<p><br></p>';
  try{document.execCommand('defaultParagraphSeparator',false,'p')}catch(e){}
  let dirty=false,closing=0;
  const wc=()=>{$('#wed_wc').textContent=fmt(wcount(ed.innerHTML))+' words'};wc();
  const mark=()=>{dirty=true;wc();clearTimeout(mark.t);mark.t=setTimeout(()=>store.set(bk,{h:ed.innerHTML,t:($('#wed_t')||{}).value||'',at:Date.now()}),1500)};
  const b=store.get(bk,null);
  if(b&&b.h&&b.h!==o.h){const rb=$('#wed_rb');rb.hidden=false;rb.innerHTML=`Unsaved text from ${new Date(b.at).toLocaleString()} is still on this device. <button class="btn" id="wed_rs">Bring it back</button> <button class="btn" id="wed_rd">Discard it</button>`;
    $('#wed_rs').onclick=()=>{ed.innerHTML=b.h;if($('#wed_t')&&b.t)$('#wed_t').value=b.t;rb.hidden=true;mark()};$('#wed_rd').onclick=()=>{store.set(bk,null);rb.hidden=true}}
  ed.addEventListener('input',mark);const ti=$('#wed_t');if(ti)ti.addEventListener('input',mark);
  ed.addEventListener('paste',e=>{e.preventDefault();const cd=e.clipboardData,html=cd.getData('text/html'),txt=cd.getData('text/plain');
    if(html){document.execCommand('insertHTML',false,cleanHTML(html,true))}
    else if(!/\n/.test(txt))document.execCommand('insertText',false,txt);
    else document.execCommand('insertHTML',false,txt.split(/\r?\n/).map(l=>l.trim()?'<p>'+esc(l)+'</p>':'').join(''));
    mark()});
  const blockOf=()=>{const s=getSelection();if(!s.rangeCount)return null;let n=s.anchorNode;while(n&&n!==ed){if(n.nodeType===1&&n.parentNode===ed)return n;n=n.parentNode}return null};
  const fmtBlock=t=>{const cur=(document.queryCommandValue('formatBlock')||'').toLowerCase();document.execCommand('formatBlock',false,cur===t?'<p>':'<'+t+'>')};
  box.querySelectorAll('[data-c]').forEach(btn=>btn.onmousedown=e=>e.preventDefault());
  box.querySelectorAll('[data-c]').forEach(btn=>btn.onclick=async()=>{const c=btn.dataset.c;ed.focus();
    if(c==='bold'||c==='italic'||c==='underline'||c==='undo'||c==='redo')document.execCommand(c);
    else if(c==='h3')fmtBlock('h3');else if(c==='quote')fmtBlock('blockquote');
    else if(c==='center'){const bl=blockOf();if(bl&&bl.tagName!=='HR')bl.classList.toggle('c')}
    else if(c==='scene')document.execCommand('insertHTML',false,'<hr class="scene"><p><br></p>');
    else if(c==='clear')document.execCommand('removeFormat');
    else if(c==='img')$('#wed_f').click();
    else if(c==='docx')$('#wed_d').click();
    mark()});
  $('#wed_f').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const url=await shrinkImg(f,1000);ed.focus();document.execCommand('insertHTML',false,`<p class="c"><img src="${url}" alt=""></p><p><br></p>`);mark()}catch(err){toast(err.message,true)}};
  $('#wed_d').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;toast('Reading the Word file…');
    try{const m=await loadMammoth();const r=await m.convertToHtml({arrayBuffer:await f.arrayBuffer()});
      const tmp=document.createElement('div');tmp.innerHTML=cleanHTML(r.value,true);
      for(const im of tmp.querySelectorAll('img[src^="data:"]')){try{im.setAttribute('src',await shrinkImg(im.getAttribute('src'),1000))}catch(x){im.remove()}}
      if(!ed.textContent.trim())ed.innerHTML=tmp.innerHTML;else{ed.focus();document.execCommand('insertHTML',false,tmp.innerHTML)}mark();toast('Brought in. Check it over, then Save.')}catch(err){toast(err.message,true)}};
  const close=()=>{box.remove();document.body.classList.remove('noscroll');if(o.onClose)o.onClose()};
  $('#wed_x').onclick=()=>{if(dirty&&!closing){closing=1;$('#wed_x').textContent='Close without saving?';setTimeout(()=>{closing=0;const x=$('#wed_x');if(x)x.textContent='Close'},3500);return}store.set(bk,null);close()};
  const save=async()=>{const sb=$('#wed_s');if(sb.disabled)return;sb.disabled=true;sb.textContent='Saving…';
    try{const base=(o.key||'pic').replace(/_\d+$/,'').slice(0,40);
      for(const im of ed.querySelectorAll('img[src^="data:"]')){if(im.dataset.path)continue;const {path}=await uploadPic(im.getAttribute('src'),base);im.dataset.path=path}
      const h=cleanHTML(ed.innerHTML),t=(($('#wed_t')||{}).value||'').trim();
      const ok=await o.onSave(h,t);
      if(ok){dirty=false;store.set(bk,null)}
    }catch(err){toast('Not saved: '+err.message,true)}
    sb.disabled=false;sb.textContent='Save'};
  $('#wed_s').onclick=save;
  box.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();save()}});
  setTimeout(()=>ed.focus(),50);
}
/* piece editor */
async function editWork(w){
  let isNew=!w,E;
  if(isNew)E={id:'',t:'',sec:['stories','wip','articles','other'].includes(wsS.sec)?wsS.sec:'stories',st:'complete',date:new Date().toISOString().slice(0,10),tags:[],blurb:'',cover:'',medium:'',pin:0,priv:wsS.sec==='drafts'?1:0,ch:[{t:'',h:''}]};
  else{try{E=Object.assign({},w,{tags:(w.tags||[]).slice(),ch:(await wChapters(w)).map(c=>({t:c.t||'',h:c.h||''}))});E.priv=w.priv?1:0}catch(e){toast(e.message,true);return}}
  if(E.sec==='wip'&&E.st==='complete'&&isNew)E.st='ongoing';
  modal('stories',isNew?'New piece':'Edit piece',`<div style="grid-column:1/-1"><h2>${isNew?'A new piece':esc(E.t)}</h2>
  <div class="eform">
    ${fld('w_t','Title',E.t)}
    ${fld('w_sec','Section',E.sec,'select:stories=Stories|wip=Works in progress|articles=Articles|other=Other (poems, shorts)')}
    ${fld('w_st','Status',E.st,'select:complete=Complete|ongoing=Ongoing|hiatus=On hiatus')}
    ${fld('w_date','Date written',E.date,'date')}
    ${fld('w_tags','Tags (comma separated)',(E.tags||[]).join(', '))}
    ${fld('w_med','Medium link (optional)',E.medium,'url')}
    ${fld('w_bl','Short description (leave empty to use the opening lines)',E.blurb,'textarea')}
    ${fld('w_sum','Back-cover summary (shown on the story page; no spoilers)',E.sum||'','textarea')}
    ${fld('w_gen','Genres (comma separated, shown on the story page)',(E.gen||[]).join(', '))}
    <div class="ef" style="grid-column:1/-1"><span>Cover picture</span><div class="wcovrow"><div id="w_cprev" class="wcovp">${wcover(E)}</div><div class="wcovc"><input id="w_cov" placeholder="Picture link, or upload one" value="${esc(E.cover||'')}"><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" type="button" id="w_up">Upload picture</button><button class="btn" type="button" id="w_cx">No picture</button></div><span class="small muted">Without a picture, a title cover is drawn for it.</span></div></div><input type="file" id="w_upf" accept="image/*" hidden></div>
    <label class="ef"><span>Visibility</span><span class="chkline"><input type="checkbox" id="w_priv" ${E.priv?'checked':''}> Private draft (passphrase-locked, hidden from visitors)</span></label>
    <label class="ef"><span>Literary showcase</span><span class="chkline"><input type="checkbox" id="w_pin" ${E.pin?'checked':''} ${E.priv?'disabled':''}> Pinned on the overview</span></label>
  </div>
  <div class="ef" style="margin-top:16px"><span>Chapters</span><div id="w_chs" class="wchs"></div><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"><button class="btn" type="button" id="w_cha">+ Add chapter</button><span class="small muted">One chapter reads as a one-shot. Unnamed chapters show as “Chapter 1, 2, 3…”.</span></div></div>
  <div style="margin-top:18px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" id="w_save">${isNew?'Create':'Save'}</button>${isNew?'':'<button class="btn" id="w_del" style="margin-left:auto">Delete…</button>'}</div></div>`);
  const draw=()=>{$('#w_chs').innerHTML=E.ch.map((c,i)=>`<div class="wch"><span class="mono small muted">${i+1}</span><input data-ct="${i}" value="${esc(c.t)}" placeholder="${esc(chName({chn:E.ch.map((x,j)=>j===i?'':x.t)},i))}" aria-label="Chapter ${i+1} name"><span class="small muted mono wcw">${fmt(wcount(c.h))} w</span><button class="btn" type="button" data-ce="${i}">✎ Write</button><button class="btn" type="button" data-cu="${i}" ${i?'':'disabled'} aria-label="Move up">↑</button><button class="btn" type="button" data-cd="${i}" ${i<E.ch.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="btn" type="button" data-cx="${i}" ${E.ch.length>1?'':'disabled'} aria-label="Remove chapter">✕</button></div>`).join('');
    document.querySelectorAll('[data-ct]').forEach(el=>el.oninput=()=>{E.ch[+el.dataset.ct].t=el.value});
    document.querySelectorAll('[data-cu],[data-cd]').forEach(b=>b.onclick=()=>{const i=+(b.dataset.cu??b.dataset.cd),j=b.dataset.cu!=null?i-1:i+1;[E.ch[i],E.ch[j]]=[E.ch[j],E.ch[i]];draw()});
    document.querySelectorAll('[data-cx]').forEach(b=>b.onclick=()=>{if(b.dataset.sure){E.ch.splice(+b.dataset.cx,1);draw();return}b.dataset.sure=1;b.textContent='Remove?';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='✕'}},3000)});
    document.querySelectorAll('[data-ce]').forEach(b=>b.onclick=()=>{collect();const i=+b.dataset.ce;chapEditor({label:(E.t||'New piece')+(E.ch.length>1?' · '+chName({chn:E.ch.map(x=>x.t)},i):''),t:E.ch[i].t,h:E.ch[i].h,key:(E.id||'new')+'_'+i,named:true,onSave:async(h,t)=>{E.ch[i]={t,h};const ok=await doSave(true);return ok},onClose:()=>{if($('#w_chs'))draw()}})});
  };
  const collect=()=>{if(!$('#w_t'))return;E.t=gv('w_t');E.sec=gv('w_sec');E.st=gv('w_st');E.date=gv('w_date')||E.date;E.tags=gv('w_tags').split(',').map(s=>s.trim()).filter(Boolean);E.medium=gv('w_med');E.blurb=gv('w_bl');E.sum=gv('w_sum');E.gen=gv('w_gen').split(',').map(x=>x.trim()).filter(Boolean);E.cover=gv('w_cov');E.priv=$('#w_priv').checked?1:0;
    const pin=$('#w_pin').checked&&!E.priv,had=(works.find(x=>x.id===E.id)||{}).pin;E.pin=pin?(had||Math.max(0,...works.map(x=>x.pin||0))+1):0};
  const doSave=async quiet=>{collect();
    if(!E.t){toast('Give it a title first.',true);return false}
    if(E.priv&&!DR){if(!(await tryAutoUnlock())){toast('Unlock your private drafts first (Stories → Private drafts).',true);return false}}
    if(!E.id)E.id=wSlug(E.t);
    if(E.cover&&E.cover.startsWith('data:')){const {path}=await uploadPic(E.cover,E.id);E.cover=path}
    const ok=await saveWork(E,isNew?'Add':'Update');if(ok){isNew=false;const sb=$('#w_save');if(sb)sb.textContent='Save'}return ok};
  draw();
  $('#w_cha').onclick=()=>{E.ch.push({t:'',h:''});draw()};
  $('#w_priv').onchange=()=>{$('#w_pin').disabled=$('#w_priv').checked;if($('#w_priv').checked)$('#w_pin').checked=false};
  const prev=()=>{collect();$('#w_cprev').innerHTML=wcover(Object.assign({},E,{cover:E.cover}))};
  $('#w_cov').onchange=prev;$('#w_t').onchange=prev;$('#w_sec').onchange=prev;
  $('#w_cx').onclick=()=>{$('#w_cov').value='';prev()};
  $('#w_up').onclick=()=>$('#w_upf').click();
  $('#w_upf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const url=await shrinkImg(f,800);$('#w_cov').value=url;prev()}catch(err){toast(err.message,true)}};
  $('#w_save').onclick=async()=>{const sb=$('#w_save');sb.disabled=true;const ok=await doSave();sb.disabled=false;if(ok){closeM();render()}};
  const del=$('#w_del');if(del)del.onclick=async()=>{if(!del.dataset.sure){del.dataset.sure=1;del.textContent='Delete for good?';setTimeout(()=>{if(del.isConnected){delete del.dataset.sure;del.textContent='Delete…'}},3500);return}
    if(await deleteWork(w)){closeM();if(route==='read')location.hash='stories';else render()}};
}

/* ---------- modal ---------- */
function modal(k,label,inner){
  $('#modal').innerHTML=`<div class="mh" style="border-bottom:3px solid ${MED[k].c}"><span><i style="width:8px;height:8px;background:${MED[k].c};display:inline-block"></i>${esc(label)}</span><button id="mx" aria-label="Close">✕</button></div><div class="mb">${inner}</div>`;
  $('#ov').classList.add('show');$('#mx').onclick=closeM;
  if(__sh){const sh=__sh;__sh=null;const b=document.createElement('button');b.id='m_share';b.type='button';b.className='mhshare';b.title='Share';b.setAttribute('aria-label','Share');b.innerHTML=$('#sharebtn').innerHTML;b.onclick=()=>shareLink(sh.u,sh.t);$('#modal .mh').insertBefore(b,$('#mx'))}
  const me=$('#m_edit'),bs=$('#modal .bigscore');
  if(me&&bs){const btn=document.createElement('button');btn.type='button';btn.id='m_edit';btn.className='bsedit';btn.innerHTML='<b>✎</b><small>Edit</small>';btn.title='Edit';me.replaceWith(document.createComment(''));
    const st=[...bs.children].find(d=>{const b=d.querySelector('b');return b&&b.textContent==='■'});if(st)st.after(btn);else bs.appendChild(btn)}
  else if(me){me.classList.add('mhedit');$('#modal .mh').insertBefore(me,$('#mx'))}
}
function closeM(){$('#ov').classList.remove('show');__sh=null;if((location.hash||'').startsWith('#item/'))history.replaceState(null,'','#'+route)}
$('#ov').onclick=e=>{if(e.target.id==='ov')closeM()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});

/* ---------- search ---------- */
$('#gform').onsubmit=e=>{e.preventDefault();const q=$('#gq').value.trim();if(!q)return;state.search.q=q;state.search.res={};if(location.hash!=='#search')location.hash='search';else render()};
function localHits(q){
  const n=norm(q);if(!n)return{anime:[],manga:[],films:[],games:[],books:[],stories:[]};
  const words=n.split(' ');
  const m=s=>words.every(w=>s.includes(w));
  return{hofp:hofPeople().filter(p=>m(p.n)),anime:anime.filter(a=>m(a.n)),manga:manga.filter(x=>m(x.n)),films:films.concat(seriesOwn).filter(f=>m(f.n)),games:games.filter(g=>m(g.n)),books:books.filter(b=>m(b.n)),stories:[...works,...mediumOnly(),...(DR?DR.works:[])].filter(w=>m(norm(w.t+' '+(w.tags||[]).join(' ')+' '+(w.blurb||'')+' '+wKind(w))))};
}
let HOFP=null;
function hofPeople(){if(HOFP)return HOFP;const out=[],seen=new Set(),H=D.hof||{},F=H.malFavs||{};
  const add=(k,id,name,pic)=>{if(seen.has(k+id))return;seen.add(k+id);out.push({k,id:+id,name,pic:pic||HIMG(k,+id),sub:(D.hofSub||{})[k+id]||KLAB[k],n:norm(name+' '+((D.hofSub||{})[k+id]||''))})};
  (F.character||[]).forEach(([id,t])=>add('c',id,t));(F.people||[]).forEach(([id,t])=>add('p',id,t));
  JSON.stringify(H).replace(/"([cp])(\d+)~([^~"]+)(?:~([^"]*))?"/g,(_,k,id,nm,pic)=>{add(k,id,nm,pic);return ''});
  return HOFP=out}
function ownMatch(kind,title,year){
  const n=norm(title);
  if(kind==='anime')return anime.find(a=>norm(a.t)===n||(a.alt&&norm(a.alt)===n));
  if(kind==='films')return films.find(f=>f.n===n&&(!year||!f.y||Math.abs(f.y-year)<=1));
  if(kind==='games')return games.find(g=>norm(g.t)===n);
  if(kind==='manga')return manga.find(x=>norm(x.t)===n||(x.alt&&norm(x.alt)===n));
  if(kind==='books')return books.find(b=>norm(b.t)===n||norm(b.t).startsWith(n+' '));
}
function rSearch(){
  const S=state.search;
  $('#gq').value=S.q;
  if(!S.q){$('#app').innerHTML=`${banner('search','Search everything','Your collection, plus the whole catalog of anime, manga, films, series, games, books, characters and people.',[],'Search')}<div class="box box-b"><p style="margin-bottom:10px">Search your own collection, and the whole catalog of anime, manga, films, series, games, books, characters and people.</p><form id="sform" style="display:flex;gap:0"><input id="sq" type="search" placeholder="Try “Vinland Saga”, “Inception” or “Elden Ring”" style="flex:1;border:1px solid var(--line2);padding:10px 12px;background:var(--panel);outline:none"><button class="btn pri" style="border-radius:0">Search</button></form></div>`;
    $('#sform').onsubmit=e=>{e.preventDefault();const q=$('#sq').value.trim();if(q){S.q=q;S.res={};render()}};$('#sq').focus();return}
  const L=localHits(S.q);
  const tot=L.hofp.length+L.anime.length+L.manga.length+L.films.length+L.games.length+L.books.length+L.stories.length;
  const sec=(k,items,mk)=>items.length?`<div class="sect" style="--c:${MED[k].c}"><h2><i></i>${MED[k].name} <span class="muted mono">${items.length}</span></h2><div class="cgrid" style="margin-top:0">${items.slice(0,12).map(mk).join('')}</div></div>`:'';
  window.__L=L;
  $('#app').innerHTML=`${banner('search','“'+S.q+'”','',[[tot,'in your collection']],'Search')}
  <div class="box"><div class="box-h"><h2>In your collection</h2></div><div class="box-b" style="padding-top:0">
  ${tot?'':'<div class="muted" style="padding-top:14px">Nothing in your lists matches that.</div>'}
  ${sec('hofp',L.hofp,(p,i)=>`<div class="card" data-hp="${i}">${cover(p.name,p.pic)}<div class="meta"><div class="tt">${esc(p.name)}</div><div class="ss"><span>${esc(p.sub)}</span></div></div></div>`)}
  ${sec('anime',L.anime,(a,i)=>`<div class="card" data-l="anime:${i}">${cover(a.t,a.img,(a.sc?`<span class="badge">${a.sc}</span>`:'')+`<span class="sline" style="--sc:${AST[a.st][1]}"></span>`)}<div class="meta"><div class="tt">${esc(a.t)}</div><div class="ss"><span>${AST[a.st][0]}</span></div></div></div>`)}
  ${sec('manga',L.manga,(x,i)=>`<div class="card" data-l="manga:${i}">${cover(x.t,x.img,(x.sc?`<span class="badge">${x.sc}</span>`:'')+`<span class="sline" style="--sc:${MST[x.st][1]}"></span>`)}<div class="meta"><div class="tt">${esc(x.t)}</div><div class="ss"><span>${MST[x.st][0]}</span></div></div></div>`)}
  ${sec('books',L.books,(b,i)=>`<div class="card" data-l="books:${i}">${cover(b.t,b.img||'',b.r?`<span class="badge">${b.r}★</span>`:'')}<div class="meta"><div class="tt">${esc(b.t)}</div><div class="ss"><span>${esc(b.a)}</span></div></div></div>`)}
  ${sec('films',L.films,(f,i)=>`<div class="card" data-l="films:${i}">${cover(f.t,f.img||f.tvimg||'',f.r?`<span class="badge">${f.r}★</span>`:'')}<div class="meta"><div class="tt">${esc(f.t)}</div><div class="ss"><span>${f.tv?'Series':f.y}</span><span>${f.tv?SST[f.sst||'w'][0]:f.s==='l'?'Watchlist':'Watched'}</span></div></div></div>`)}
  ${sec('games',L.games,(g,i)=>`<div class="card" data-l="games:${i}">${cover(g.t,g.img||'',gBadge(g)+gDlcStack(g))}<div class="meta"><div class="tt">${esc(g.t)}</div>${gDlcLine(g)}<div class="ss"><span>${esc(g.shelf)}</span></div></div></div>`)}
  ${L.stories.length?`<div class="sect" style="--c:var(--story)"><h2><i></i>Writing <span class="muted mono">${L.stories.length}</span></h2><div class="cgrid" style="margin-top:0">${L.stories.slice(0,12).map(w=>`<div class="card" data-wr="${esc(w.id)}">${wcover(w)}<div class="meta"><div class="tt">${esc(w.t)}</div><div class="ss"><span>${esc(wKind(w))}</span><span>${wMin(w)} min</span></div></div></div>`).join('')}</div></div>`:''}
  </div></div>
  <div id="s_mus"></div>
  <div class="box" style="margin-top:16px"><div class="box-h"><h2>Search everywhere</h2><span class="small muted" id="xmode"></span></div>
  <div class="tabs" style="border:0;border-bottom:1px solid var(--line)">${['anime','manga','films','games','books','characters','people','artists'].map(k=>`<button data-x="${k}" class="${S.ext===k?'on':''}" style="--c:${MED[k].c}">${k==='films'?'Films & series':MED[k].name}</button>`).join('')}</div>
  <div class="box-b" id="xbody"></div>
  <div class="small muted srccred">Where results come from: anime and manga from MyAnimeList; characters and people from MyAnimeList through Jikan; films and series from TMDB (The Movie Database); games from IGDB; books from Goodreads, Google Books or Open Library. Your own collection comes from MyAnimeList, Letterboxd, Medium and this site.</div></div>`;
  document.querySelectorAll('[data-wr]').forEach(el=>el.onclick=()=>openWork(L.stories.find(x=>x.id===el.dataset.wr)));
  document.querySelectorAll('[data-hp]').forEach(el=>el.onclick=()=>{const p=L.hofp[+el.dataset.hp];openMal({k:p.k,id:p.id,name:p.name,pic:p.pic})});
  document.querySelectorAll('[data-l]').forEach(el=>el.onclick=()=>{const [k,i]=el.dataset.l.split(':');const x=L[k][+i];({anime:openAnime,manga:openManga,books:openBook,films:openFilm,games:openGame})[k](x)});
  document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.ext=b.dataset.x;document.querySelectorAll('[data-x]').forEach(x=>x.classList.toggle('on',x===b));extSearch()});
  extSearch();
  muLoad().then(()=>{const el=$('#s_mus');if(!el||!MU||!MU.artists)return;const W=norm(S.q).split(' ').filter(Boolean);const m=s=>W.every(w=>norm(s).includes(w));
    const A=Object.entries(MU.artists).filter(([,a])=>m(a.n)).slice(0,12),T=Object.entries(MU.tracks).filter(([,t])=>m(t.n)).slice(0,8);
    if(!A.length&&!T.length)return;
    el.innerHTML=`<div class="box" style="margin-top:16px"><div class="box-h" style="border-top:3px solid var(--music)"><h2>In your music</h2></div><div class="box-b">${A.length?`<div class="martists" style="margin-top:0">${A.map(([id])=>mArtTile(id)).join('')}</div>`:''}${T.length?`<div class="mcompact" style="margin-top:12px">${T.map(([id],i)=>mRow(id,i)).join('')}</div>`:''}</div></div>`;mBind(el)});
}

/* external search: direct APIs when the page can reach them, Claude otherwise */
let mode=null; // 'api' | 'claude' | 'none'
let sampleFn=null;
async function detectMode(){
  if(mode)return mode;
  if(!/claude\.(ai|site)|claudeusercontent/.test(location.hostname)){mode='api';return mode}
  try{if(window.claude&&window.claude.use){sampleFn=await window.claude.use('sample');}}catch(e){}
  mode=sampleFn?'claude':'none';return mode;
}
const OUT={manga:q=>`https://myanimelist.net/manga.php?q=${encodeURIComponent(q)}`,books:q=>`https://www.goodreads.com/search?q=${encodeURIComponent(q)}`,anime:q=>`https://myanimelist.net/anime.php?q=${encodeURIComponent(q)}`,films:q=>`https://letterboxd.com/search/films/${encodeURIComponent(q)}/`,games:q=>`https://howlongtobeat.com/?q=${encodeURIComponent(q)}`};
const OUTN={manga:'MyAnimeList',books:'Goodreads',anime:'MyAnimeList',films:'Letterboxd',games:'HowLongToBeat',characters:'MyAnimeList',people:'MyAnimeList'};
OUT.artists=q=>`https://open.spotify.com/search/${encodeURIComponent(q)}/artists`;OUTN.artists='Spotify';OUT.characters=q=>`https://myanimelist.net/character.php?q=${encodeURIComponent(q)}`;OUT.people=q=>`https://myanimelist.net/people.php?q=${encodeURIComponent(q)}`;
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
/* keep results that actually contain what was typed (a small typo is fine), so loose matches don't drown the real ones */
const closeTo=(q,r)=>{const W=norm(q).split(' ').filter(w=>w.length>1);if(!W.length)return true;const T=norm([r.t,r.alt,r.a].filter(Boolean).join(' ')).split(' ');
  return W.every(w=>T.some(x=>x===w||x.startsWith(w)||(w.length>=4&&x.length>=4&&lev(w,x)<=(w.length>=7?2:1))))};
const SRC={anime:'MyAnimeList',manga:'MyAnimeList',films:'TMDB',games:'IGDB',books:'Goodreads',characters:'MyAnimeList (through Jikan)',people:'MyAnimeList (through Jikan)',artists:'Spotify'};
/* AniList: only a backup for search when MAL is down. Titles, covers, episodes and genres; never AniList's scores or favourites */
async function anilistSearch(kind,q){
  const Q=`query($s:String){Page(perPage:16){media(search:$s,type:${kind==='anime'?'ANIME':'MANGA'},isAdult:false){idMal title{romaji english} format episodes chapters volumes startDate{year} coverImage{large} genres description(asHtml:false)}}}`;
  const j=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query:Q,variables:{s:q}})}).then(r=>r.json());
  return (((j.data||{}).Page||{}).media||[]).filter(m=>m.idMal).map(m=>({malId:m.idMal,t:m.title.english||m.title.romaji,alt:m.title.english&&m.title.english!==m.title.romaji?m.title.romaji:'',y:(m.startDate||{}).year||'',
    meta:[(m.format||'').replace('_',' '),m.episodes?m.episodes+' eps':'',m.chapters?m.chapters+' ch':'','details via AniList'].filter(Boolean).join(' · '),sum:(m.description||'').replace(/<[^>]+>/g,'').slice(0,600),img:(m.coverImage||{}).large||'',url:`https://myanimelist.net/${kind}/${m.idMal}`,g:m.genres||[],n:m.episodes||m.chapters||0,v:m.volumes||0,al:1}))}
async function viaApi(kind,q){
  if(kind==='artists')return (await spSearch('artist',q)).map(a=>({spId:a.id,t:a.t,img:a.img,y:'',meta:'Artist',sum:''}));
  if((kind==='anime'||kind==='manga')&&SET.workerUrl){
    // MAL's search sometimes fails for a moment: try up to 4 times before giving up
    let r=null,err=null;
    for(let i=0;i<4;i++){
      try{const res=await fetch(`${SET.workerUrl}/search?type=${kind}&q=${encodeURIComponent(q)}${i?'&_='+i:''}`,{cache:'no-store'});const j=await res.json();if(res.ok&&j&&Array.isArray(j.data)){r=j;break}err=new Error((j&&(j.message||j.error))||('MAL said '+res.status))}catch(e){err=e}
      await new Promise(ok=>setTimeout(ok,[600,1200,2500][i]||0));
    }
    if(!r){const al=await anilistSearch(kind,q).catch(()=>null);if(al&&al.length)return al;throw err||new Error('MAL search failed')}
    return (r.data||[]).map(({node:n})=>({malId:n.id,t:(n.alternative_titles&&n.alternative_titles.en)||n.title,alt:(n.alternative_titles&&n.alternative_titles.en&&n.alternative_titles.en!==n.title)?n.title:'',y:(n.start_season&&n.start_season.year)||(n.start_date||'').slice(0,4),meta:[(n.media_type||'').toUpperCase().replace('_',' '),n.num_episodes?n.num_episodes+' eps':'',n.num_chapters?n.num_chapters+' ch':'',n.mean?'MAL '+n.mean:''].filter(Boolean).join(' · '),sum:n.synopsis||'',img:n.main_picture&&(n.main_picture.large||n.main_picture.medium),url:`https://myanimelist.net/${kind}/${n.id}`,g:(n.genres||[]).map(g=>g.name)}));
  }
  if(kind==='manga'){
    const r=await fetch(`https://api.jikan.moe/v4/manga?q=${encodeURIComponent(q)}&limit=16&sfw=true`).then(r=>r.json());
    return (r.data||[]).map(a=>({t:a.title_english||a.title,alt:a.title_english&&a.title_english!==a.title?a.title:'',y:(a.published&&a.published.prop&&a.published.prop.from&&a.published.prop.from.year)||'',meta:[a.type,a.chapters?a.chapters+' ch':'',a.score?'MAL '+a.score:''].filter(Boolean).join(' · '),sum:a.synopsis||'',img:a.images&&a.images.jpg&&a.images.jpg.image_url,url:a.url,g:(a.genres||[]).map(g=>g.name)}));
  }
  if(kind==='books'){
    if(SET.workerUrl){try{const g=await fetch(`${SET.workerUrl}/books?q=${encodeURIComponent(q)}`).then(r=>r.json());
      if(Array.isArray(g)&&g.length){SRC.books='Goodreads';return g.slice(0,16).map(b=>({gid:b.bookId,t:b.bookTitleBare||b.title,alt:'',y:'',a:(b.author&&b.author.name)||'',meta:[(b.author&&b.author.name)||'',b.avgRating?'Goodreads '+(+b.avgRating).toFixed(2):'',b.numPages?b.numPages+' pages':''].filter(Boolean).join(' · '),sum:((b.description&&b.description.html)||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,400),img:(b.imageUrl||'').replace(/\._[A-Z]{2}\d+_\./,'.'),url:'https://www.goodreads.com'+(b.bookUrl||''),p:b.numPages||''}))}}catch(e){}}
    try{const g=await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=20&printType=books`).then(r=>{if(!r.ok)throw 0;return r.json()});
      if(g.items&&g.items.length){SRC.books='Google Books';return g.items.map(({volumeInfo:v,id})=>({t:v.title+(v.subtitle&&v.subtitle.length<40?': '+v.subtitle:''),alt:'',y:(v.publishedDate||'').slice(0,4),a:(v.authors||[]).slice(0,2).join(', '),meta:[(v.authors||[]).slice(0,2).join(', '),v.pageCount?v.pageCount+' pages':''].filter(Boolean).join(' · '),sum:(v.description||'').slice(0,400),img:v.imageLinks&&(v.imageLinks.thumbnail||v.imageLinks.smallThumbnail)?(v.imageLinks.thumbnail||v.imageLinks.smallThumbnail).replace(/^http:/,'https:').replace('&edge=curl',''):'',url:v.infoLink||('https://books.google.com/books?id='+id),g:(v.categories||[]).slice(0,4),p:v.pageCount||''}))}}catch(e){}
    SRC.books='Open Library';
    const r=await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=16&fields=title,author_name,first_publish_year,cover_i,key,number_of_pages_median,subject`).then(r=>r.json());
    return (r.docs||[]).map(b=>({t:b.title,alt:'',y:b.first_publish_year||'',meta:[(b.author_name||[]).slice(0,2).join(', '),b.number_of_pages_median?b.number_of_pages_median+' pages':''].filter(Boolean).join(' · '),sum:'',img:b.cover_i?`https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`:'',url:'https://openlibrary.org'+b.key,g:(b.subject||[]).slice(0,4),a:(b.author_name||[]).slice(0,2).join(', '),p:b.number_of_pages_median||''}));
  }
  if(kind==='anime'){
    const r=await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&limit=16&sfw=true`).then(r=>r.json());
    return (r.data||[]).map(a=>({t:a.title_english||a.title,alt:a.title_english&&a.title_english!==a.title?a.title:'',y:a.year||(a.aired&&a.aired.prop&&a.aired.prop.from&&a.aired.prop.from.year)||'',meta:[a.type,a.episodes?a.episodes+' eps':'',a.score?'MAL '+a.score:''].filter(Boolean).join(' · '),sum:a.synopsis||'',img:a.images&&a.images.jpg&&a.images.jpg.image_url,url:a.url,g:(a.genres||[]).map(g=>g.name)}));
  }
  if(kind==='films'&&SET.tmdbKey){
    const [mv,tv]=await Promise.all(['movie','tv'].map(k=>fetch(`https://api.themoviedb.org/3/search/${k}?api_key=${SET.tmdbKey}&query=${encodeURIComponent(q)}&include_adult=false`).then(r=>r.json()).catch(()=>({}))));
    const A=(mv.results||[]).map(m=>({mv:m.id,t:m.title,alt:m.original_title!==m.title?m.original_title:'',y:(m.release_date||'').slice(0,4),meta:'Film'+(m.vote_average?' · TMDB '+m.vote_average.toFixed(1):''),sum:m.overview||'',img:m.poster_path?'https://image.tmdb.org/t/p/w342'+m.poster_path:'',url:'https://www.themoviedb.org/movie/'+m.id,pop:m.popularity||0}));
    const B=(tv.results||[]).map(m=>({tv:m.id,t:m.name,alt:m.original_name!==m.name?m.original_name:'',y:(m.first_air_date||'').slice(0,4),meta:'TV series'+(m.vote_average?' · TMDB '+m.vote_average.toFixed(1):''),sum:m.overview||'',img:m.poster_path?'https://image.tmdb.org/t/p/w342'+m.poster_path:'',url:'https://www.themoviedb.org/tv/'+m.id,pop:m.popularity||0}));
    return [...A,...B].sort((p,q)=>q.pop-p.pop).slice(0,20);
  }
  if(kind==='characters'||kind==='people'){
    const tfetch=(u,ms)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal}).finally(()=>clearTimeout(t))};
    // MyAnimeList's own quick search through your helper first (fast); Jikan as the fallback
    if(SET.workerUrl){try{const j=await tfetch(`${SET.workerUrl}/people?type=${kind==='people'?'person':'character'}&q=${encodeURIComponent(q)}`,9000).then(r=>r.json());
      const items=((j.categories||[])[0]||{}).items;
      if(Array.isArray(items)){SRC[kind]='MyAnimeList';const flip=n=>n&&n.split(', ').length===2?n.split(', ').reverse().join(' '):n;
        return items.map(c=>{const P=c.payload||{};return {malId:c.id,t:flip(c.name),alt:P.alternative_name||'',y:'',meta:[(P.related_works||[]).slice(0,2).join(', '),P.favorites?fmt(String(P.favorites).replace(/,/g,''))+' favourites':'',P.birthday&&P.birthday!=='Unknown'?'born '+P.birthday:''].filter(Boolean).join(' · '),sum:'',img:(c.image_url||c.thumbnail_url||'').replace(/\/r\/\d+x\d+\//,'/').split('?')[0],url:c.url}})}}catch(e){}}
    let r;try{r=await tfetch(`https://api.jikan.moe/v4/${kind}?q=${encodeURIComponent(q)}&limit=16&order_by=favorites&sort=desc`,12000).then(r=>r.json())}catch(e){throw new Error('timeout')}
    SRC[kind]='MyAnimeList (through Jikan)';
    return (r.data||[]).map(c=>({malId:c.mal_id,t:c.name,alt:c.name_kanji||[c.family_name,c.given_name].filter(Boolean).join(' ')||'',y:'',meta:[c.favorites?fmt(c.favorites)+' favourites':'',c.birthday?'born '+fdate(c.birthday.slice(0,10)):''].filter(Boolean).join(' · '),sum:(c.about||'').replace(/\s+/g,' ').slice(0,400),img:c.images&&c.images.jpg&&c.images.jpg.image_url,url:c.url}));
  }
  if(kind==='games'&&SET.workerUrl&&SET.igdb){
    const r=await fetch(`${SET.workerUrl}/games?q=${encodeURIComponent(q)}`).then(r=>r.json());
    return (Array.isArray(r)?r:[]).map(g=>({igdb:g.id,t:g.name,alt:'',y:g.first_release_date?new Date(g.first_release_date*1000).getUTCFullYear():'',meta:[(g.involved_companies||[]).filter(c=>c.developer).map(c=>c.company&&c.company.name).filter(Boolean)[0],(g.platforms||[]).map(p=>p.abbreviation||p.name).slice(0,3).join(', ')].filter(Boolean).join(' · '),sum:g.summary||'',img:g.cover?`https://images.igdb.com/igdb/image/upload/t_cover_big/${g.cover.image_id}.jpg`:'',url:g.url||'',g:(g.genres||[]).map(x=>x.name),pf:(g.platforms||[]).map(p=>p.abbreviation||p.name),dev:(g.involved_companies||[]).filter(c=>c.developer).map(c=>c.company&&c.company.name).filter(Boolean),rel:g.first_release_date?new Date(g.first_release_date*1000).toISOString().slice(0,10):''}));
  }
  if(kind==='games'&&SET.rawgKey){
    const r=await fetch(`https://api.rawg.io/api/games?key=${SET.rawgKey}&search=${encodeURIComponent(q)}&page_size=16`).then(r=>r.json());
    return (r.results||[]).map(g=>({t:g.name,alt:'',y:(g.released||'').slice(0,4),meta:(g.platforms||[]).map(p=>p.platform.name).slice(0,3).join(', '),sum:'',img:g.background_image||'',url:'https://rawg.io/games/'+g.slug,g:(g.genres||[]).map(x=>x.name)}));
  }
  const hint=kind==='films'?'film':'video game';
  const u=`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(q+' '+hint)}&gsrlimit=20&prop=pageimages|pageprops|description|extracts&ppprop=page_image&exintro=1&explaintext=1&exsentences=2&piprop=thumbnail&pithumbsize=300`;
  const r=await fetch(u).then(r=>r.json());
  const pages=Object.values((r.query&&r.query.pages)||{}).sort((a,b)=>a.index-b.index);
  const re=kind==='films'?/film|movie/i:/video game|game/i;
  // box art and posters are 'non-free' files, which the thumbnail field leaves out: look them up directly
  const want=pages.filter(p=>re.test(p.description||'')&&p.pageprops&&p.pageprops.page_image);
  if(want.length){try{const ii=await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=300&titles=${encodeURIComponent(want.map(p=>'File:'+p.pageprops.page_image).join('|'))}`).then(r=>r.json());
    const byName={};Object.values((ii.query&&ii.query.pages)||{}).forEach(f=>{const i=(f.imageinfo||[])[0];if(i)byName[f.title.replace(/^File:/,'').replace(/ /g,'_')]=i.thumburl||i.url});
    const nz=(ii.query&&ii.query.normalized)||[];nz.forEach(n=>{const k=n.to.replace(/^File:/,'').replace(/ /g,'_');if(byName[k])byName[n.from.replace(/^File:/,'').replace(/ /g,'_')]=byName[k]});
    want.forEach(p=>{const u=byName[p.pageprops.page_image];if(u)p.thumbnail={source:u}})}catch(e){}}
  return pages.filter(p=>re.test(p.description||'')).map(p=>{const ym=(p.description||'').match(/\b(19|20)\d\d\b/);return{t:p.title.replace(/ \((\d{4} )?(film|video game|American film|.*film)\)$/i,''),y:ym?ym[0]:'',meta:p.description||'',sum:p.extract||'',img:p.thumbnail&&p.thumbnail.source,url:'https://en.wikipedia.org/wiki/'+encodeURIComponent(p.title.replace(/ /g,'_'))}});
}
async function viaClaude(kind,q){
  const what={anime:'anime titles (series, films or OVAs)',manga:'manga, manhwa or light novels',books:'books (any language, including Urdu)',films:'films (movies)',games:'video games'}[kind];
  const prompt=`You are a catalog search engine. Find up to 10 real ${what} that best match the search query: "${q}". Include the exact title if it exists, then related entries (sequels, same franchise, close matches). Reply with ONLY a JSON array, no prose. Each item: {"title":string,"alt":string (original or romaji title, or ""),"year":number,"meta":string (for anime: type and episode count; for manga: author and chapter count; for books: author; for films: director; for games: developer and main platforms),"summary":string (max 30 words),"genres":[string]}. If nothing matches, reply [].`;
  let val;
  try{val=await sampleFn.json(prompt,{modelTier:'quick'})}
  catch(e){
    if(e&&e.code)throw e;
    const r=await sampleFn(prompt,{modelTier:'quick'});const m=(r.text||'').match(/\[[\s\S]*\]/);val=m?JSON.parse(m[0]):[];
  }
  if(!Array.isArray(val))val=(val&&(val.results||val.items))||[];
  return val.map(x=>({t:x.title,alt:x.alt||'',y:x.year||'',meta:x.meta||'',sum:x.summary||'',img:'',url:'',g:x.genres||[]}));
}
async function extSearch(){
  const S=state.search,kind=S.ext,q=S.q,box=$('#xbody');
  const key=kind+'|'+q;
  if(S.res[key]){showExt(S.res[key],kind,q);return}
  box.innerHTML=`<div class="muted"><span class="spin"></span>Searching ${MED[kind].name.toLowerCase()}…</div>`;
  const m=await detectMode();
  $('#xmode').textContent=m==='api'?'Live results':m==='claude'?'Answered by Claude':'';
  if(m==='none'){box.innerHTML=`<div class="muted">Live search isn't available here.</div>${outLinks(kind,q)}`;return}
  try{
    const res=m==='api'?await viaApi(kind,q):await viaClaude(kind,q);
    if(res===null){box.innerHTML=`<div class="muted">Game search needs a game database key. Until then:</div>${outLinks(kind,q)}`;return}
    S.res[key]=res;if(state.search.ext===kind&&state.search.q===q)showExt(res,kind,q);
  }catch(e){
    const msg=e&&e.code==='not_granted'?'Search with Claude was not allowed on this page.':e&&e.code==='rate_limited'?'Too many searches for now. Try again in a minute.':'Search failed. Try again.';
    box.innerHTML=`<div class="muted">${esc(msg)}</div><div style="margin-top:10px"><button class="btn" id="xretry">Retry</button></div>${outLinks(kind,q)}`;
    const b=$('#xretry');if(b)b.onclick=extSearch;
  }
}
function outLinks(kind,q){return `<div class="note">Also search on <a class="link" href="${OUT[kind](q)}" target="_blank" rel="noopener">${OUTN[kind]} ↗</a></div>`}
function showExt(res,kind,q){
  const box=$('#xbody');
  let note='';
  if(kind==='books'&&res.length){const near=res.filter(r=>closeTo(q,r));if(near.length)res=near;else{note=`<div class="note" style="margin:0 0 10px">Nothing matches “${esc(q)}” closely. These are the nearest results.</div>`;res=res.slice(0,5)}}
  const own=r=>r.tv?films.concat(seriesOwn).find(f=>String(f.tv)===String(r.tv)):(kind==='characters'||kind==='people'||kind==='artists')?null:ownMatch(kind,r.t,+r.y);
  if(!res.length){box.innerHTML=`<div class="muted">No ${MED[kind].name.toLowerCase()} found for “${esc(q)}”.</div>${outLinks(kind,q)}`;return}
  box.innerHTML=`${note}<div class="sres" style="margin-top:0">${res.map((r,i)=>{const o=own(r);return `<div class="xr" data-r="${i}">${cover(r.t,r.img)}<div><div class="tt">${esc(r.t)}${o?'<span class="own">In your list</span>':''}${r.tv?'<span class="own" style="background:var(--panel2);color:var(--ink2)">Series</span>':''}</div>${r.alt?`<div class="small muted">${esc(r.alt)}</div>`:''}<div class="small muted">${esc([r.y,r.meta].filter(Boolean).join(' · '))}</div><p>${esc(r.sum)}</p></div></div>`}).join('')}</div>
  ${mode==='claude'?'<div class="note">These results come from Claude\'s knowledge, so very new releases may be missing. Open one to jump to it on '+OUTN[kind]+'.</div>':`<div class="small muted" style="margin-top:8px">Results from ${esc(SRC[kind]||'')}.</div>`}${outLinks(kind,q)}`;
  box.querySelectorAll('[data-r]').forEach(el=>el.onclick=()=>{const r=res[+el.dataset.r];if(kind==='artists')return openArtist(r.spId,{t:r.t,img:r.img});const o=own(r);if(o){({anime:openAnime,manga:openManga,books:openBook,films:openFilm,games:openGame})[kind](o);return}
    if((kind==='characters'||kind==='people')&&hofPeople().some(p=>p.k===(kind==='people'?'p':'c')&&p.id===r.malId))return openMal({k:kind==='people'?'p':'c',id:r.malId,name:r.t,pic:r.img});
    openExt(kind,r)});
}
function openExt(kind,r){
  const canAdd=OWNER()&&((kind==='anime'||kind==='manga')?!!r.malId:kind==='films'?!!(r.tv||r.mv):(kind==='books'||kind==='games'));
  setTimeout(()=>{const b=$('#x_add');if(!b)return;b.onclick=()=>{
    if(!ED.on){toast(ED.token?'Turn editing on first (pencil button at the top).':'Set up editing first (pencil button at the top).',true);editSetup();return}
    if(kind==='anime'||kind==='manga')return editMal(kind,{malId:r.malId,t:r.t,img:r.img||'',type:(r.meta||'').split(' · ')[0],y:r.y||'',g:r.g||[],eps:kind==='anime'?(r.n||0):0,chs:kind==='manga'?(r.n||0):0,vols:r.v||0});
    if(kind==='films'&&r.tv)return editSeries({id:r.tv,t:r.t,y:r.y,img:r.img||'',st:'l'});
    if(kind==='films')return editFilmLocal({__new:1,t:r.t,y:+r.y||0,tmdb:r.mv,img:r.img||'',s:'w'});
    const y=String(r.y||'');
    if(kind==='books')return editBook({__new:1,t:r.t,a:r.a||'',p:r.p||'',y:y,img:r.img||'',st:'toread',sh:[]});
    editGame({__new:1,t:r.t,img:r.img||'',pf:r.pf||[],g:r.g||[],dev:r.dev||[],rel:r.rel||(y?y+'-01-01':''),shelf:'Wish List'});
  }},0);
  const label=kind==='films'&&r.tv?'Series':{anime:'Anime',manga:'Manga',books:'Book',films:'Film',games:'Game',characters:'Character',people:'Person'}[kind];
  modal(kind,label+' · not in your list',`${cover(r.t,r.img)}<div><h2>${esc(r.t)} <span class="muted" style="font-weight:500">${esc(r.y)}</span></h2>${r.alt?`<div class="muted">${esc(r.alt)}</div>`:''}
  <div class="kv">${r.meta?`<div>Details</div><div>${esc(r.meta)}</div>`:''}${r.g&&r.g.length?`<div>Genres</div><div>${r.g.map(g=>`<span class="tag">${esc(g)}</span>`).join('')}</div>`:''}</div>
  ${r.sum?`<div class="review" style="--c:${MED[kind].c}">${esc(r.sum)}</div>`:''}
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${canAdd?'<button class="btn pri" id="x_add">+ Add to my list</button>':''}<a class="btn${canAdd?'':' pri'}" href="${r.url&&(r.malId||r.gid)?r.url:OUT[kind](r.t)}" target="_blank" rel="noopener">${r.malId?'Open on MyAnimeList':r.gid?'Open on Goodreads':'Find on '+OUTN[kind]} ↗</a>${r.url?`<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener">Source ↗</a>`:''}</div></div>`);
}

{const US=D.updateStatus||{};const bad=Object.entries(US).filter(([k,v])=>v!=='ok');
$('#foot').innerHTML=`<p style="margin:0 0 6px"><b>Saturn Collections</b> is Rajeel Javed's (SatsugaiDeAtsu) personal collection of anime, manga, films, series, games, books and original stories.</p>Saturn Collections · data from MyAnimeList, Letterboxd, Goodreads, Grouvee, Medium, TMDB, HowLongToBeat and Wikipedia · last refreshed ${fdate(D.generated)}${OWNER()&&bad.length?`<div style="margin-top:6px;color:var(--s4)">Last update had trouble with: ${bad.map(([k,v])=>`<b>${esc(k)}</b> <span class="muted">(${esc(String(v).slice(0,90))})</span>`).join(' · ')}. The previous data is still shown.</div>`:''}${OWNER()&&(D.repoMB||0)>500?`<div style="margin-top:6px;color:var(--s3)">Storage is at ${D.repoMB} MB. Time for the picture clean-up we talked about.</div>`:''}`;}
syncEditBtn();
malFinish();
if(ED.on&&(D.malQ||[]).length)setTimeout(()=>malFlush(false),3000);
go();
})();
