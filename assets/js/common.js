/* Create the Future: helpers for the student pages */
(function(){
const C=window.CTF;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ic={next:sv('<path d="M9 5l7 7-7 7"/>'),back:sv('<path d="M15 5l-7 7 7 7"/>'),out:sv('<path d="M8 16L17 7M9 7h8v8"/>'),full:sv('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),play:sv('<path d="M7 5l12 7-12 7z"/>'),lock:sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),cal:sv('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')};
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt=s=>{const d=D(s);return `${MO[d.getMonth()]} ${d.getDate()}`};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
/* the lesson of this week, or the next one; 0 = before the start, 18 = after the end */
const nowLesson=()=>{const t=today();let k=0;C.CAL.forEach((s,i)=>{if(D(s)<=t)k=i+1});if(!k)return 0;const last=D(C.CAL[k-1]);last.setDate(last.getDate()+7);return t<last?k:(k<C.CAL.length?k+1:18)};
const phaseOf=n=>C.PH.findIndex(p=>n>=p[1]&&n<=p[2]);
const L=n=>C.LESSONS.find(l=>l.n===n);
const CO=id=>C.CASES.find(c=>c.id===id);
const asset=p=>p;
/* every link that leaves the page opens in a new tab, and the current tab stays open */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(h.startsWith('#'))return;a.target='_blank';a.rel='noopener'},true);
/* reveal on scroll */
const reveal=r=>{const els=[...(r||document).querySelectorAll('.reveal:not(.in)')];if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))};
const words=(t,d0=0,step=.07)=>t.split(' ').map((w,i)=>`<span style="animation-delay:${(d0+i*step).toFixed(2)}s">${esc(w)}</span>`).join(' ');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* lesson 2: the real logos of the 13 companies turning on a ring (hero and lesson card) */
const ring=()=>`<div class="ring" aria-hidden="true"><div class="rp"><div class="rg"><div class="rgi" style="--n:${C.CASES.length}">${C.CASES.map((x,i)=>`<span style="--i:${i}"><b><img src="${x.logo}" alt=""></b><i></i></span>`).join('')}</div></div></div></div>`;
/* lesson 5: a comic of 6 panels that appear one by one (the other ending) */
const CP=[['The year is 2000…','<circle class="a" cx="50" cy="36" r="22"/><path d="M50 36V22M50 36l11 7"/><path d="M50 8v4M50 60v4M22 36h4M74 36h4"/>'],
 ['What if…?','<path class="a" d="M40 46c-9-7-11-26 10-28 21 2 19 21 10 28v8H40z"/><path d="M42 59h16M44 64h12M50 4v6M26 14l5 4M74 14l-5 4"/>'],
 ['A new idea!','<path class="a" d="M28 28h44v30H28z"/><path d="M28 28l8-11h28l8 11M50 17v11"/><path d="M82 8l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z"/>'],
 ['People love it!','<circle cx="34" cy="40" r="11"/><circle cx="66" cy="40" r="11"/><path d="M29 43q5 5 10 0M61 43q5 5 10 0"/><path class="r" d="M50 25c-4-8-15-3-8 4l8 7 8-7c7-7-4-12-8-4z"/>'],
 ['Money is back','<path d="M14 60h72"/><path class="a" d="M22 60V46h10v14zM40 60V38h10v22zM58 60V28h10v32z"/><path d="M20 30L44 18l12 8 26-16M82 10h-9M82 10v9"/>'],
 ['SAVED!','<path d="M20 12h60v48H20z" fill="#fff"/><path d="M26 18h48v12H26z" fill="#17171C"/><text x="50" y="27.5" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">SAVED!</text><path d="M26 38h48M26 45h48M26 52h30"/>']];
const comic=()=>`<div class="comic" aria-hidden="true">${CP.map((p,i)=>`<div style="--i:${i}"><b>${i+1}</b><svg viewBox="0 0 100 70">${p[1]}</svg><i>${p[0]}</i></div>`).join('')}</div>`;
window.U={C,esc,ic,D,fmt,today,nowLesson,phaseOf,L,CO,reveal,words,calm,asset,ring,comic};
})();
/* boot: the logo goes from outline to full, then the curtain lifts */
(function(){const h=document.documentElement,b=document.getElementById('boot');
 if(!b||U.calm()){if(b)b.classList.add('gone');h.classList.add('ready');return}
 let done=0;const end=()=>{if(done)return;done=1;b.classList.add('out');h.classList.add('ready');setTimeout(()=>b.classList.add('gone'),750);removeEventListener('keydown',end)};
 setTimeout(end,2000);b.addEventListener('click',end);addEventListener('keydown',end);})();
