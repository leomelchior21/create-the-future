/* Create the Future: sketchbook models (shared by the student site and the teacher area) */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,wb=(a=2.4)=>(rnd()-.5)*2*a;
const INK='#17171C',GR='#A2A2AE',MU='#6B6B78',RD='#CE2A20';
const ln=(x1,y1,x2,y2,o={})=>{const n=Math.max(1,Math.round(Math.hypot(x2-x1,y2-y1)/140));let d=`M${x1} ${y1}`;for(let i=1;i<=n;i++){const t=i/n,m=(i-.5)/n;d+=`Q${(x1+(x2-x1)*m+wb()).toFixed(1)} ${(y1+(y2-y1)*m+wb()).toFixed(1)} ${(x1+(x2-x1)*t+(i<n?wb(1.3):0)).toFixed(1)} ${(y1+(y2-y1)*t+(i<n?wb(1.3):0)).toFixed(1)}`}return{s:d,...o}};
const bx=(x,y,w,h,o)=>[ln(x,y,x+w,y,o),ln(x+w,y,x+w,y+h,o),ln(x+w,y+h,x,y+h,o),ln(x,y+h,x,y,o)];
const tx=(t,x,y,z=38,o={})=>({t,x,y,z,...o});
const circ=(x,y,r,o={})=>({s:`M${x} ${y-r}C${x+r*1.2} ${y-r+wb()} ${x+r*1.15} ${y+r} ${x+wb()} ${y+r}C${x-r*1.2} ${y+r} ${x-r*1.1} ${y-r} ${x+3} ${y-r-1}`,...o});
const arr=(x1,y1,x2,y2,o={})=>{const a=Math.atan2(y2-y1,x2-x1),p=k=>ln(x2,y2,x2-20*Math.cos(a+k),y2-20*Math.sin(a+k),o);return[ln(x1,y1,x2,y2,o),p(.5),p(-.5)]};
const W5={w:5.2},W3={w:3.6},G={w:2.8,c:GR},R5={w:5.2,c:RD};
const rule=(x,y,w,n=1,g=54)=>Array.from({length:n},(_,i)=>ln(x,y+i*g,x+w,y+i*g,G));
const head=(t,w)=>[tx(t,64,96,64),ln(62,118,62+w,115,W5)];
const pips=(x,y,w,h,n)=>({1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]}[n]).map(p=>({s:`M${x+w*p[0]} ${y+h*p[1]}h.1`,w:8.5,c:INK}));
/* Lessons 1-5: every spread has zones in the order of the lesson. DAY TASK (left, top, 10 min) · ON MY OWN · WITH MY GROUP (right) */
const zl=(t,x,y)=>tx(t,x,y,24,{c:MU});
const PAGES={
1(){seed=7;return[
 zl('DAY TASK',64,72),tx('The tallest thing I know',64,124,40),...bx(64,146,482,196,W3),tx('draw it',250,256,34,{c:MU}),
 zl('ON MY OWN',64,404),tx('My tower plan',64,456,40),...bx(64,478,482,310,W5),
 ...bx(240,690,100,70,W3),...bx(255,620,70,70,W3),...bx(268,550,44,70,W3),
 ...arr(440,560,326,570,R5),tx('top',450,574,34,{c:RD}),...arr(150,724,234,724,R5),tx('base',84,736,34,{c:RD}),
 zl('WITH MY GROUP',650,72),tx('Our tower',650,124,40),...bx(650,146,250,450,W5),
 ...bx(715,500,120,80,W3),...bx(730,420,90,80,W3),...bx(745,340,60,80,W3),...bx(756,260,38,80,W3),
 ...arr(676,560,676,276,G),...arr(676,276,676,560,G),
 tx('Height:',930,250,42),ln(932,330,1060,330,G),tx('cm',1072,324,36,{c:MU}),
 tx('6 sheets',930,430,32,{c:MU}),tx('1 m of tape',930,474,32,{c:MU}),
 tx('Our tower stood / fell',650,664,40,{c:RD}),tx('because',650,722,40,{c:RD}),...rule(796,724,340),...rule(652,782,484)]},
2(name){seed=11;const nm=name||'_________';return[
 zl('DAY TASK',64,72),tx('A brand my family remembers:',64,122,36),...rule(66,176,480),
 zl('ON MY OWN',64,236),tx('Company: '+nm,64,286,38),
 tx('My question:',64,350,40),...rule(290,352,256),
 tx('In ______, the company',64,422,40),...rule(66,480,480),...rule(66,532,480),
 tx('Website 1:',64,606,36),...rule(236,608,310),
 tx('Website 2:',64,670,36),...rule(236,672,310),
 ...bx(66,714,40,40,W3),tx('Same year in 2 websites',124,746,34),
 zl('ON MY OWN',650,72),tx('3 more questions',650,122,40),
 ...[0,1,2].flatMap(i=>[tx((i+1)+'.',650,184+i*100,40),...rule(694,186+i*100,442),...rule(694,232+i*100,442)]),
 zl('WITH MY GROUP',650,490),tx('Our timeline',650,536,40),tx('bad moment in red',900,536,28,{c:RD}),
 tx('year',694,572,24,{c:MU}),tx('what happened',800,572,24,{c:MU}),ln(668,588,668,802,W3),
 ...[0,1,2,3,4,5].flatMap(i=>{const y=602+i*40;return[circ(668,y-8,7,{w:5}),ln(690,y,772,y,G),ln(796,y,1136,y,G)]}),...bx(650,730,490,44,R5)]},
3(){seed=5;const D=(x,y,i)=>[...bx(x,y,130,170,i?W3:R5),tx(String(i+1),x+12,y+40,34,{c:i?INK:RD}),...rule(x+14,y+96,102,2,40)];
 return[
 zl('DAY TASK',64,72),tx('The bad moment:',64,122,38),...rule(326,124,220),tx('My guess:',64,190,38),...rule(220,192,326),...rule(66,246,480),
 zl('ON MY OWN',64,306),tx('My domino: number ___',64,356,40),
 tx('Question:',64,416,34,{c:MU}),...rule(210,418,336),
 tx('My sentence:',64,480,36),...rule(66,534,480),tx('so',64,594,40),...rule(110,596,436),
 tx('Proof from the case file:',64,662,36,{c:RD}),tx('“',64,724,48),...rule(96,726,416),tx('”',520,724,48),
 zl('WITH MY GROUP',650,72),tx('Our chain',650,122,40),
 ...[0,1,2].flatMap(i=>D(660+i*173,150,i)),...[0,1,2].flatMap(i=>D(660+i*173,400,i+3)),
 ...[0,1].flatMap(i=>[...arr(794+i*173,235,830+i*173,235,W3),tx('so',794+i*173,222,26)]),
 ...[0,1].flatMap(i=>[...arr(794+i*173,485,830+i*173,485,W3),tx('so',794+i*173,472,26)]),
 {s:'M1070 326C1070 372 726 352 725 392',w:3.6},ln(725,392,712,372,W3),ln(725,392,740,374,W3),
 tx('They could stop domino ___',650,664,40),tx('because',650,722,40),...rule(796,724,340),...rule(652,782,484)]},
4(){seed=9;return[
 zl('DAY TASK',64,72),tx('A or B? I choose ___',64,122,38),tx('because',64,180,38),...rule(196,182,350),
 tx('My headline (6 words or less):',64,250,34,{c:MU}),...rule(66,304,480),
 zl('ON MY OWN',64,372),tx('My part: ___________',64,422,40),...bx(64,446,482,290,W5),tx('pencil first',230,600,36,{c:MU}),
 ...bx(66,760,30,30,W3),tx('readable from 2 meters',110,786,30),
 zl('WITH MY GROUP',650,72),tx('Our Panel 01',650,122,40),...bx(650,140,486,330,W5),...bx(668,156,450,56,W3),tx('HEADLINE',822,196,32,{c:MU}),
 ...[0,1,2,3,4,5].flatMap(i=>{const x=668+(i%3)*154,y=226+Math.floor(i/3)*120;return[...bx(x,y,142,108,W3),tx(String(i+1),x+10,y+34,30)]}),
 zl('AT HOME',650,512),tx('Interview',650,556,38),tx('Name:',860,556,30,{c:MU}),ln(940,560,1136,560,G),
 tx('1. Do you remember this brand? Where?',650,600,28),...rule(652,636,484),
 tx('2. What did you love about it?',650,680,28),...rule(652,716,484),
 tx('3. What do you miss today?',650,760,28),...rule(652,796,484)]},
5(){seed=3;return[
 zl('DAY TASK',64,72),tx('The best memory of my interview:',64,122,34),...rule(66,176,480),...rule(66,224,480),
 tx('Our guest: 3 words',64,290,36,{c:MU}),...[64,235,406].flatMap(x=>bx(x,308,140,110,W3)),
 zl('ON MY OWN',64,472),tx('Role ___ :  KEEP  /  AVOID',64,522,38),
 tx('People loved',64,604,38),...rule(270,606,276),
 tx('We will keep / avoid',64,676,38),...rule(66,734,480),...rule(66,786,480),
 zl('WITH MY GROUP',650,72),tx('KEEP',650,150,62),ln(650,168,768,166,W5),...rule(652,240,484),...rule(652,300,484),
 tx('AVOID',650,392,62,{c:RD}),ln(650,410,794,408,R5),...rule(652,482,484),...rule(652,542,484),
 tx('Our rules until August',650,590,28,{c:MU}),
 zl('BEFORE YOU LEAVE',650,652),tx('My stamps, lessons 1 to 5:',650,700,34),...[0,1,2,3,4].map(i=>circ(690+i*96,760,30,G))]}
};
/* the zones of lessons 1-5, to light them up on the TV: [x, y, w, h] in the coordinates of the page */
const SKZ={
 1:{start:[[50,40,510,320]],own:[[50,372,510,430]],group:[[636,40,514,610]],close:[[636,40,514,760]]},
 2:{start:[[50,40,510,160]],own:[[50,206,510,566],[636,40,514,410]],group:[[636,458,514,348]],show:[[636,458,514,348]]},
 3:{start:[[50,40,510,226]],own:[[50,276,510,470]],group:[[636,40,514,760]]},
 4:{start:[[50,40,510,284]],own:[[50,334,510,470]],group:[[636,40,514,440]],show:[[636,40,514,440]],close:[[636,480,514,330]]},
 5:{start:[[50,40,510,390]],teach:[[50,262,510,170]],own:[[50,440,510,370]],group:[[636,40,514,570]],close:[[636,618,514,190]]}
};
/* Aulas 6 a 19 e coringa (W): mesma lógica, sempre duas folhas */
const fld=(t,x,y,w=482,n=2)=>[tx(t,x,y,42),...rule(x+2,y+62,w,n)];
const hour=(x,y,k,o=W5)=>[ln(x-60*k,y,x+60*k,y,o),ln(x-60*k,y+190*k,x+60*k,y+190*k,o),{s:`M${x-44*k} ${y+4}L${x-7*k} ${y+92*k}M${x+44*k} ${y+4}L${x+7*k} ${y+92*k}M${x-7*k} ${y+98*k}L${x-44*k} ${y+186*k}M${x+7*k} ${y+98*k}L${x+44*k} ${y+186*k}`,...o},ln(x-56*k,y,x-56*k,y+190*k,W3),ln(x+56*k,y,x+56*k,y+190*k,W3)];
const man=(x,y,k)=>[circ(x,y,30*k,W5),{s:`M${x-52*k} ${y+140*k}C${x-48*k} ${y+52*k} ${x+48*k} ${y+52*k} ${x+52*k} ${y+140*k}`,w:5.2}];
const glue=t=>[...bx(64,160,482,624,{w:3.4,c:GR}),tx('Glue your',210,440,42,{c:MU}),tx(t,305-t.length*8.6,494,42,{c:MU})];
const chk=(t,y)=>[...bx(66,y-34,40,40,W3),tx(t,130,y,42),...rule(132,y+52,414,1)];
Object.assign(PAGES,{
6(){seed=21;return[...head('PROBLEM MAP',372),...[[64,170],[318,170],[64,484],[318,484]].flatMap(([x,y],i)=>[...bx(x,y,228,288,W3),tx('problem '+(i+1),x+16,y+40,32,{c:MU}),...rule(x+18,y+210,190,2,40)]),circ(432,316,152,{w:5.2,c:RD}),...fld('Our field:',650,200,482,1),...fld('Our problem:',650,340),...fld('It is real because',650,526),tx('It is difficult to',650,712,42),...rule(652,772,480)]},
7(){seed=22;return[...head('OUR USER',300),...bx(64,160,482,624,W5),...man(210,420,2),{s:'M300 230C380 190 520 200 524 268C526 330 400 340 350 318L306 350L324 300C296 284 290 250 300 230',w:3.6},tx('their words',346,282,32,{c:MU}),...fld('Name and age:',650,170,482,1),...fld('Problem:',650,300),tx('____________ needs a way to',650,510,40),...rule(652,570,480),tx('because',650,650,40),...rule(770,652,362),...rule(652,712,480)]},
8(){seed=23;return[...head('SIX IDEAS, ONE BUSINESS',640),...glue('Crazy 6 here'),...bx(650,160,486,420,W5),tx('the final idea, big',756,362,40,{c:MU}),...[[700,230],[1090,230],[700,510],[1090,510]].flatMap(([x,y])=>arr(x,y,893+(x<900?-90:90),370+(y<370?-60:40),R5)),tx('4 labels',834,560,32,{c:RD}),tx('Our business helps ________',650,660,40),tx('to',650,728,40),...rule(692,730,440)]},
9(){seed=24;return[...head('PROTOTYPE V1',402),...bx(64,160,482,624,W5),tx('draw your V1',196,478,42,{c:MU}),...[[160,262],[452,320],[180,690]].flatMap(([x,y])=>arr(x,y,300+(x<300?-60:70),470+(y<470?-60:50),R5)),tx('3 labels',240,758,34,{c:RD}),...fld('Part 1:',650,180,482,1),...fld('Part 2:',650,310,482,1),...fld('Part 3:',650,440,482,1),tx('One problem we found:',650,590,42,{c:RD}),...rule(652,652,480,3)]},
10(){seed=25;return[...head('REALITY CHECK',420),...fld('It worked:',64,220),...fld('It failed:',64,420),tx('____ of 4 people finished',64,660,42),...bx(650,64,486,480,W5),tx('draw V2',824,316,42,{c:MU}),...arr(720,130,806,236,R5),...arr(1070,470,972,382,R5),tx('2 changes',822,520,34,{c:RD}),tx('V2 will be ____________er',650,632,42),tx('because',650,712,42),...rule(774,714,360),...rule(652,772,480)]},
11(){seed=26;return[...head('OUR NEW LOOK',402),...[[64,170],[318,170],[64,484],[318,484]].flatMap(([x,y],i)=>[...bx(x,y,228,288,W3),tx(String(i+1),x+18,y+48,40)]),circ(893,250,176,W5),tx('final logo',824,262,40,{c:MU}),...fld('Name:',650,520,482,1),...fld('Slogan:',650,636,482,1),tx('Website:',650,770,42),...rule(790,772,342)]},
12(){seed=27;return[...head('V2 CHECKLIST',382),...chk('Fix 1:',240),...chk('Fix 2:',390),...bx(66,506,40,40,W3),tx('It fits in the box',130,540,42),...bx(66,616,40,40,W3),tx('V1 is complete and safe',130,650,42),...bx(650,64,486,540,W5),tx('draw V2 with labels',748,340,42,{c:MU}),tx('V2 is __________er than V1.',650,700,42)]},
13(){seed=28;return[...head('V1 AND V2',322),...bx(64,160,482,400,W5),tx('V1',276,372,64,{c:MU}),...bx(650,160,486,400,W5),tx('V2',862,372,64,{c:MU}),...arr(556,360,640,360,R5),tx('V2 is ____________er',64,650,42),tx('than V1.',64,716,42),tx('We changed',650,650,42),...rule(830,652,302),tx('because',650,716,42),...rule(774,718,360),...rule(652,776,480)]},
14(){seed=29;return[...head('THE PRICE',302),...glue('calculator here'),{s:'M690 130L1090 130L1136 240L1090 350L690 350Z',w:5.2},circ(1078,240,13,W5),tx('R$',724,276,88),...rule(850,280,170,1),...fld('Our profit is ____% of the price.',650,470,482,0),...fld('It is good for people because',650,574,482,1),...fld('It is good for the planet because',650,696,482,1)]},
15(){seed=30;return[...head('MY SEMESTER',382),...fld('I learned',64,230),...fld('It was hard to',64,430),...fld('I am proud of',64,630),...bx(650,64,486,720,W5),...[760,893,1026].flatMap(x=>man(x,420,1.05)),tx('my group and our idea',730,716,42,{c:MU})]},
W(){seed=31;return[...head('HOW AM I DOING?',470),...fld('I am good at',64,230),...fld('I need help with',64,430),tx('Lessons: ____ of ____',64,660,42),...bx(650,64,486,720,W5),tx('my favorite moment',742,420,42,{c:MU})]},
16(){seed=32;return[...head('OUR STAND',330),...bx(64,170,330,400,W5),...bx(394,170,412,400,W5),...bx(806,170,330,400,W5),tx('01',196,300,64,{c:MU}),tx('02',196,470,64,{c:MU}),tx('name and logo',430,240,34,{c:MU}),tx('poster',660,400,38,{c:MU}),tx('03',938,270,64,{c:MU}),tx('04',938,400,64,{c:MU}),tx('05',938,530,64,{c:MU}),...bx(430,600,130,70,W3),tx('V1',466,650,40),...bx(650,600,130,70,W3),tx('V2',688,650,40),tx('I stand on the ________.',64,752,42),tx('I show ______________.',820-170,752,42)]},
17(){seed=33;return[...head('OUR PITCH',310),...glue('script here'),...bx(650,64,486,420,W5),...man(790,260,1.5),{s:'M880 150C940 110 1090 116 1096 176C1098 230 980 242 930 222L886 250L902 206C878 190 868 166 880 150',w:3.6},tx('my line',938,192,36,{c:MU}),...fld('My line:',650,570,482,1),...fld('My partner:',650,690,482,1)]},
18(){seed=34;return[...head('WHAT VISITORS SAID',560),...fld('Good:',64,230),...fld('Problem:',64,430),tx('We will fix:',64,630,42,{c:RD}),...rule(66,692,480,2),...bx(650,160,486,624,W5),tx('the best moment',762,470,42,{c:MU})]},
19(){seed=35;return[...head('DEAR FUTURE ME',442),...fld('In 10 years, I will',64,230),...fld('I will not forget',64,430),tx('My shift:',64,630,42),...rule(206,632,340),tx('My partner:',64,716,42),...rule(244,718,302),...bx(650,64,486,720,W5),...man(893,330,2.4),tx('me in 10 years',776,740,42,{c:MU})]}});

/* Renumbered for the 17-lesson plan */
(function(){const c={...PAGES};for(const k in PAGES)delete PAGES[k];const M={"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,"11":11,"13":12,"14":13,"16":14,"17":15,"18":16,"19":17,"W":"W"};for(const [o,n] of Object.entries(M))if(c[o])PAGES[n]=c[o]})();

/* Header that every student completes: Name, Class, Date, Lesson topic, and My role from lesson 2 on */
const skEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skHead=(n,role)=>{const s=seed;seed=97;const H={w:2.4,c:GR},R=n!=1,o=[tx('Name',52,46,30,{c:MU}),ln(122,50,R?300:404,50,H),tx('Class',R?316:424,46,30,{c:MU}),ln(R?384:492,50,R?430:570,50,H),...(R?[tx('My role',446,46,30,{c:MU}),ln(546,50,584,50,H),...(role?[tx(String(role),556,44,34,{c:'#C8281F'})]:[])]:[]),tx('Date',634,46,30,{c:MU}),ln(698,50,824,50,H),tx('Lesson topic',846,46,30,{c:MU}),ln(1000,50,1162,50,H)];seed=s;return o};
const skDraw=a=>a.map(i=>i.s?`<path d="${i.s}" fill="none" stroke="${i.c||INK}" stroke-width="${i.w||4}" stroke-linecap="round" stroke-linejoin="round"/>`:`<text x="${i.x}" y="${i.y}" font-size="${i.z}" fill="${i.c||INK}">${skEsc(i.t)}</text>`).join('');
const sketchPage=(n,a,mark='',role='')=>`<figure class="book"><svg viewBox="0 0 1200 848" role="img" aria-label="Model of the open sketchbook, two pages, lesson ${n}"><defs><linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".44" stop-color="#000" stop-opacity=".05"/><stop offset=".5" stop-color="#000" stop-opacity=".26"/><stop offset=".56" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="848" fill="#FCFBF8"/><rect x="480" width="240" height="848" fill="url(#fold)"/>${skDraw(skHead(n,role))}<g transform="translate(48 66) scale(.92)">${skDraw(PAGES[n](a))}${mark}</g><path d="M600 0v848" stroke="#0000003a" stroke-width="1.5"/></svg></figure>`;
