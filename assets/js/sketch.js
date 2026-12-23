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
/* A square with one objective question inside: the student copies the question and answers in the box.
   o.n = lines to write on (default: as many as fit), o.z = text size, o.red = the key question of the day */
const wrap0=(t,m)=>{const o=[];let l='';for(const w of String(t).split(' ')){if(l&&(l+' '+w).length>m){o.push(l);l=w}else l=l?l+' '+w:w}if(l)o.push(l);return o};
/* too long for one line: break after a question mark when the first question fits */
const wrap=(t,m)=>{const o=wrap0(t,m),s=String(t),i=s.indexOf('? ');return o.length>1&&i>0&&i<m&&i<s.length-2?[s.slice(0,i+1),...wrap0(s.slice(i+2),m)]:o};
const qb=(q,x,y,w,h,o={})=>{const z=o.z||28,L=wrap(q,Math.floor((w-36)/(z*.4))),c=o.red?RD:INK,top=y+16+z+(L.length-1)*(z+4);
 const n=o.n!==undefined?o.n:Math.max(0,Math.floor((y+h-18-(top+50))/48)+1);
 return[...bx(x,y,w,h,o.red?{w:3.6,c:RD}:W3),...L.map((t,i)=>tx(t,x+16,y+16+z+i*(z+4),z,{c})),...rule(x+18,top+50,w-36,n,48)]};
const yn=(x,y)=>[...bx(x,y-26,30,30,W3),tx('yes',x+40,y,28),...bx(x+110,y-26,30,30,W3),tx('no',x+150,y,28)];
/* Lessons 1-5: every spread has zones in the order of the lesson. DAY TASK (left, top, 10 min) · ON MY OWN · WITH MY GROUP (right).
   x = {q, f}: on the student site, the question of the student's role (and in lesson 2 the 3 more questions) is written in the boxes */
const zl=(t,x,y)=>tx(t,x,y,24,{c:MU});
const PAGES={
1(){seed=7;return[
 zl('DAY TASK',64,72),...qb('What is the tallest thing you know?',64,92,482,260,{n:0}),tx('draw it',250,250,34,{c:MU}),
 zl('ON MY OWN',64,404),...qb('How will your tower stand?',64,424,482,370,{n:0}),
 ...bx(240,690,100,70,W3),...bx(255,620,70,70,W3),...bx(268,550,44,70,W3),
 ...arr(440,560,326,570,R5),tx('top',450,574,34,{c:RD}),...arr(150,724,234,724,R5),tx('base',84,736,34,{c:RD}),
 zl('WITH MY GROUP',650,72),tx('Our tower',650,124,40),...bx(650,146,250,450,W5),
 ...bx(715,500,120,80,W3),...bx(730,420,90,80,W3),...bx(745,340,60,80,W3),...bx(756,260,38,80,W3),
 ...arr(676,560,676,276,G),...arr(676,276,676,560,G),
 ...qb('How tall is it?',924,146,212,150,{n:0}),ln(942,250,1060,250,G),tx('cm',1072,244,30,{c:MU}),
 ...qb('Did it stand for 10 seconds?',924,312,212,150,{n:0,z:26}),...yn(942,436),
 tx('6 sheets',924,512,28,{c:MU}),tx('1 m of tape',924,548,28,{c:MU}),
 ...qb('Why did your tower stand or fall?',650,630,486,170,{red:1})]},
2(name,x={}){seed=11;const nm=name||'_________',f=x.f||['Question 1','Question 2','Question 3'];return[
 zl('DAY TASK',64,72),...qb('What brand do you use every day? Will it exist in 20 years?',64,92,482,150,{z:26}),
 zl('ON MY OWN',64,262),tx('Company: '+nm,64,304,36),
 ...qb(x.q||'What happened? What year?',64,322,482,250),
 ...qb('Which websites did you visit?',64,588,482,210),
 zl('ON MY OWN',650,72),...f.flatMap((q,i)=>qb(q,650,90+i*108,486,100,{n:1})),
 zl('WITH MY GROUP',650,440),...qb('What did we find out? 1 word each.',650,456,486,104,{n:0,z:26}),
 ...[0,1,2,3,4,5].flatMap(i=>{const x=668+i*76;return[...bx(x,512,68,40,W3),tx(String(i+1),x+7,530,18,{c:MU})]}),
 ...qb('What is our company’s story? 3 sentences.',650,570,486,232,{z:26})]},
3(name,x={}){seed=5;const D=(x,y,i)=>[...bx(x,y,130,170,i?W3:R5),tx(String(i+1),x+12,y+40,34,{c:i?INK:RD}),...rule(x+14,y+96,102,2,40)];
 return[
 zl('DAY TASK',64,72),...qb('Why did your company disappear? Write one guess.',64,92,482,260,{z:26}),
 zl('ON MY OWN',64,398),...qb(x.q||'What happened in my domino?',64,416,482,200),
 ...qb('How do you know? Write the website that says it.',64,630,482,170,{z:26,red:1}),
 zl('WITH MY GROUP',650,72),tx('Our chain',650,122,40),
 ...[0,1,2].flatMap(i=>D(660+i*173,150,i)),...[0,1,2].flatMap(i=>D(660+i*173,400,i+3)),
 ...[0,1].flatMap(i=>[...arr(794+i*173,235,830+i*173,235,W3),tx('so',794+i*173,222,26)]),
 ...[0,1].flatMap(i=>[...arr(794+i*173,485,830+i*173,485,W3),tx('so',794+i*173,472,26)]),
 {s:'M1070 326C1070 372 726 352 725 392',w:3.6},ln(725,392,712,372,W3),ln(725,392,740,374,W3),
 ...qb('Which domino could the company stop? Why?',650,600,486,200,{red:1})]},
4(name,x={}){seed=9;const W=['Who?','What?','When?','Where?','Why?'],m=x.m||[],B=[[72,384],[338,384],[72,594],[338,594],[205,706]];
 const node=(k,bx0,by)=>{const L=m[k]?wrap0(m[k],22).slice(0,2):[];return[...bx(bx0,by,200,90,W3),tx(W[k],bx0+12,by+30,26,{c:RD}),...L.map((t,i)=>tx(t,bx0+12,by+56+i*22,19,{c:MU}))]};
 const C=[305,540];return[
 zl('DAY TASK',64,72),...qb('Make it a headline: 5 words or less.',64,92,482,214,{n:0,z:26}),
 ...wrap0('“In 2000, the boss of Blockbuster said no when Netflix offered to sell the company for 50 million dollars.”',44).map((t,i)=>tx(t,82,172+i*28,22,{c:MU})),...rule(82,286,446,1),
 zl('ON MY OWN',64,336),...bx(64,352,482,450,W3),tx('My mind map',80,378,24,{c:MU}),
 ...B.map(([bx0,by])=>{const ex=bx0+100,ey=by+(by<C[1]?90:0),dx=ex-C[0],dy=ey-C[1],k=1/Math.hypot(dx/92,dy/40);return ln(C[0]+dx*k,C[1]+dy*k,ex,ey,W3)}),
 {s:'M'+(C[0]-92)+' '+C[1]+'a92 40 0 1 0 184 0a92 40 0 1 0-184 0',w:3.6},
 ...wrap0(x.p||'My part',14).slice(0,2).map((t,i,a)=>tx(t,C[0]-(t.length*6),C[1]+8+(i-(a.length-1)/2)*24,24)),
 ...B.flatMap(([bx0,by],k)=>node(k,bx0,by)),
 zl('ON MY OWN',650,72),tx('My part of the panel',650,118,34),...bx(650,134,486,280,W5),
 ...bx(668,150,450,50,W3),tx('HEADLINE: 5 words or less',684,184,24,{c:MU}),
 ...bx(668,214,280,184,G),tx('drawing',760,312,28,{c:MU}),
 ...bx(962,214,156,184,W3),tx('a number',988,300,24,{c:MU}),tx('or a year',988,328,24,{c:MU}),
 ...bx(652,426,30,30,W3),tx('Can I read it from 2 meters?',696,452,28),
 zl('WITH MY GROUP',650,496),tx('Our Panel 01',650,540,36),...bx(650,556,486,244,W5),...bx(668,570,450,46,W3),tx('HEADLINE',846,602,28,{c:MU}),
 ...[0,1,2,3,4,5].flatMap(i=>{const x0=668+(i%3)*154,y0=626+Math.floor(i/3)*84;return[...bx(x0,y0,142,76,W3),tx(String(i+1),x0+10,y0+30,26)]})]},
5(name,x={}){seed=3;const P=x.p||['What year is it?','Who is in it?','What do they say?'];return[
 zl('DAY TASK',64,72),...qb('You have a time machine. What would you tell the boss of your company?',64,92,482,150,{z:26}),
 zl('ON MY OWN',64,280),...qb(x.q||'What could save the company?',64,296,482,100,{n:0,z:26}),
 tx('Crazy 6: 6 ideas, 6 minutes. Circle the best.',64,432,24,{c:MU}),
 ...[0,1,2,3,4,5].flatMap(i=>{const x0=64+(i%3)*164,y0=446+Math.floor(i/3)*178;return[...bx(x0,y0,154,168,W3),tx(String(i+1),x0+10,y0+30,24,{c:MU})]}),
 zl('WITH MY GROUP',650,72),...qb('Which idea saves the company?',650,88,486,104,{z:26}),
 tx('Our comic: 6 panels',650,226,24,{c:MU}),...[0,1,2,3,4,5].flatMap(i=>[...bx(650+i*82,238,74,56,W3),tx(String(i+1),658+i*82,262,20,{c:MU})]),
 tx('My panel: first sketch',650,334,30),...bx(650,346,300,240,W5),
 {s:'M690 404c0-26 40-40 90-40s90 14 90 40-40 38-90 38c-12 0-24-1-34-3l-26 18 6-24c-22-7-36-17-36-29z',w:3.2},
 ...P.flatMap((q,i)=>qb(q,962,346+i*82,174,76,{n:0,z:21})),
 ...qb('What is our lesson? 6 words or less.',650,600,486,104,{z:26,red:1}),
 zl('BEFORE YOU LEAVE',650,736),tx('My stamps: lessons 1 to 5',650,780,26),...[0,1,2,3,4].map(i=>circ(946+i*46,772,18,G))]}
};
/* the zones of lessons 1-5, to light them up on the student site and the TV: [x, y, w, h] in the coordinates of the page */
const SKZ={
 1:{start:[[50,50,510,316]],own:[[50,384,510,424]],group:[[636,50,514,764]],close:[[636,50,514,764]]},
 2:{start:[[50,50,510,206]],own:[[50,240,510,570],[636,50,514,364]],group:[[636,420,514,394]],show:[[636,420,514,394]]},
 3:{start:[[50,50,510,316]],own:[[50,378,510,432]],group:[[636,50,514,764]]},
 4:{start:[[50,50,510,266]],own:[[50,314,510,500],[636,50,514,420]],group:[[636,474,514,340]],show:[[636,474,514,340]]},
 5:{start:[[50,50,510,206]],own:[[50,258,510,550]],group:[[636,50,514,668]],show:[[636,50,514,668]],close:[[636,712,514,100]]}
};
/* Aulas 6 a 19 e coringa (W): mesma lógica, sempre duas folhas. fld = a square with one question */
const fld=(t,x,y,w=482,n=2,o={})=>qb(t,x-14,y-44,w+28,n?68+48*n:72,{z:30,...o,n});
const hour=(x,y,k,o=W5)=>[ln(x-60*k,y,x+60*k,y,o),ln(x-60*k,y+190*k,x+60*k,y+190*k,o),{s:`M${x-44*k} ${y+4}L${x-7*k} ${y+92*k}M${x+44*k} ${y+4}L${x+7*k} ${y+92*k}M${x-7*k} ${y+98*k}L${x-44*k} ${y+186*k}M${x+7*k} ${y+98*k}L${x+44*k} ${y+186*k}`,...o},ln(x-56*k,y,x-56*k,y+190*k,W3),ln(x+56*k,y,x+56*k,y+190*k,W3)];
const man=(x,y,k)=>[circ(x,y,30*k,W5),{s:`M${x-52*k} ${y+140*k}C${x-48*k} ${y+52*k} ${x+48*k} ${y+52*k} ${x+52*k} ${y+140*k}`,w:5.2}];
const glue=t=>[...bx(64,160,482,624,{w:3.4,c:GR}),tx('Glue your',210,440,42,{c:MU}),tx(t,305-t.length*8.6,494,42,{c:MU})];
const chk=(t,y)=>[...fld(t,64,y,482,1),...bx(500,y-34,32,32,W3)];
const ckq=(t,y)=>[...qb(t,50,y,510,70,{n:0,z:30}),...bx(500,y+18,32,32,W3)];
Object.assign(PAGES,{
6(){seed=21;return[...head('PROBLEM MAP',372),...[[64,170],[318,170],[64,484],[318,484]].flatMap(([x,y],i)=>[...bx(x,y,228,288,W3),tx('problem '+(i+1),x+16,y+40,32,{c:MU}),...rule(x+18,y+210,190,2,40)]),circ(432,316,152,{w:5.2,c:RD}),...fld('What is our field?',650,200,482,1),...fld('What is our problem?',650,340),...fld('Why is it real?',650,526),...fld('What is difficult?',650,712,482,1)]},
7(){seed=22;return[...head('OUR USER',300),...bx(64,160,482,624,W5),...man(210,420,2),{s:'M300 230C380 190 520 200 524 268C526 330 400 340 350 318L306 350L324 300C296 284 290 250 300 230',w:3.6},tx('their words',346,282,32,{c:MU}),...fld('What is their name and age?',650,170,482,1),...fld('What is their problem?',650,300),...fld('What do they need?',650,480,482,1),...fld('Why do they need it?',650,640)]},
8(){seed=23;return[...head('SIX IDEAS, ONE BUSINESS',640),...glue('Crazy 6 here'),...bx(650,160,486,420,W5),tx('the final idea, big',756,362,40,{c:MU}),...[[700,230],[1090,230],[700,510],[1090,510]].flatMap(([x,y])=>arr(x,y,893+(x<900?-90:90),370+(y<370?-60:40),R5)),tx('4 labels',834,560,32,{c:RD}),...fld('Who do we help? How?',650,680)]},
9(){seed=24;return[...head('PROTOTYPE V1',402),...bx(64,160,482,624,W5),tx('draw your V1',196,478,42,{c:MU}),...[[160,262],[452,320],[180,690]].flatMap(([x,y])=>arr(x,y,300+(x<300?-60:70),470+(y<470?-60:50),R5)),tx('3 labels',240,758,34,{c:RD}),...fld('What is part 1?',650,180,482,1),...fld('What is part 2?',650,310,482,1),...fld('What is part 3?',650,440,482,1),...fld('What problem did we find?',650,600,482,2,{red:1})]},
10(){seed=25;return[...head('REALITY CHECK',420),...fld('What worked?',64,220),...fld('What failed?',64,420),...fld('How many of 4 people finished?',64,640,482,1),...bx(650,64,486,480,W5),tx('draw V2',824,316,42,{c:MU}),...arr(720,130,806,236,R5),...arr(1070,470,972,382,R5),tx('2 changes',822,520,34,{c:RD}),...fld('What will be better in V2? Why?',650,640)]},
11(){seed=26;return[...head('OUR NEW LOOK',402),...[[64,170],[318,170],[64,484],[318,484]].flatMap(([x,y],i)=>[...bx(x,y,228,288,W3),tx(String(i+1),x+18,y+48,40)]),circ(893,230,160,W5),tx('final logo',824,242,40,{c:MU}),...fld('What is our name?',650,470,482,1),...fld('What is our slogan?',650,600,482,1),...fld('What is our website?',650,730,482,1)]},
12(){seed=27;return[...head('V2 CHECKLIST',382),...chk('What is fix 1?',240),...chk('What is fix 2?',390),...ckq('Does it fit in the box?',496),...ckq('Is V1 complete and safe?',596),...bx(650,64,486,540,W5),tx('draw V2 with labels',748,340,42,{c:MU}),...fld('How is V2 better than V1?',650,690,482,1)]},
13(){seed=28;return[...head('V1 AND V2',322),...bx(64,160,482,400,W5),tx('V1',276,372,64,{c:MU}),...bx(650,160,486,400,W5),tx('V2',862,372,64,{c:MU}),...arr(556,360,640,360,R5),...fld('How is V2 better?',64,650),...fld('What did we change? Why?',650,650)]},
14(){seed=29;return[...head('THE PRICE',302),...glue('calculator here'),{s:'M690 130L1090 130L1136 240L1090 350L690 350Z',w:5.2},circ(1078,240,13,W5),tx('R$',724,276,88),...rule(850,280,170,1),...fld('How much of the price is profit? ___%',650,470,482,0),...fld('Why is it good for people?',650,590,482,1),...fld('Why is it good for the planet?',650,710,482,1)]},
15(){seed=30;return[...head('MY SEMESTER',382),...fld('What did I learn?',64,230),...fld('What was hard?',64,430),...fld('What am I proud of?',64,630),...bx(650,64,486,720,W5),...[760,893,1026].flatMap(x=>man(x,420,1.05)),tx('my group and our idea',730,716,42,{c:MU})]},
W(){seed=31;return[...head('HOW AM I DOING?',470),...fld('What am I good at?',64,230),...fld('What do I need help with?',64,430),...fld('How many lessons did I do? ___ of ___',64,640,482,0),...bx(650,64,486,720,W5),tx('my favorite moment',742,420,42,{c:MU})]},
16(){seed=32;return[...head('OUR STAND',330),...bx(64,170,330,400,W5),...bx(394,170,412,400,W5),...bx(806,170,330,400,W5),tx('01',196,300,64,{c:MU}),tx('02',196,470,64,{c:MU}),tx('name and logo',430,240,34,{c:MU}),tx('poster',660,400,38,{c:MU}),tx('03',938,270,64,{c:MU}),tx('04',938,400,64,{c:MU}),tx('05',938,530,64,{c:MU}),...bx(430,600,130,70,W3),tx('V1',466,650,40),...bx(650,600,130,70,W3),tx('V2',688,650,40),...fld('Where do I stand?',64,736,482,1),...fld('What do I show?',650,736,482,1)]},
17(){seed=33;return[...head('OUR PITCH',310),...glue('script here'),...bx(650,64,486,420,W5),...man(790,260,1.5),{s:'M880 150C940 110 1090 116 1096 176C1098 230 980 242 930 222L886 250L902 206C878 190 868 166 880 150',w:3.6},tx('my line',938,192,36,{c:MU}),...fld('What is my line?',650,570,482,1),...fld('Who is my partner?',650,690,482,1)]},
18(){seed=34;return[...head('WHAT VISITORS SAID',560),...fld('What was good?',64,230),...fld('What was the problem?',64,430),...fld('What will we fix?',64,630,482,2,{red:1}),...bx(650,160,486,624,W5),tx('the best moment',762,470,42,{c:MU})]},
19(){seed=35;return[...head('DEAR FUTURE ME',442),...fld('What will I do in 10 years?',64,220),...fld('What will I not forget?',64,410),...fld('What is my shift?',64,600,482,1),...fld('Who is my partner?',64,730,482,1),...bx(650,64,486,720,W5),...man(893,330,2.4),tx('me in 10 years',776,740,42,{c:MU})]}});

/* Renumbered for the 17-lesson plan */
(function(){const c={...PAGES};for(const k in PAGES)delete PAGES[k];const M={"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,"11":11,"13":12,"14":13,"16":14,"17":15,"18":16,"19":17,"W":"W"};for(const [o,n] of Object.entries(M))if(c[o])PAGES[n]=c[o]})();

/* Header that every student completes: Name, Class, Date, Lesson topic, and My role from lesson 2 on */
const skEsc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skHead=(n,role)=>{const s=seed;seed=97;const H={w:2.4,c:GR},R=n!=1,o=[tx('Name',52,46,30,{c:MU}),ln(122,50,R?300:404,50,H),tx('Class',R?316:424,46,30,{c:MU}),ln(R?384:492,50,R?430:570,50,H),...(R?[tx('My role',446,46,30,{c:MU}),ln(546,50,584,50,H),...(role?[tx(String(role),556,44,34,{c:'#C8281F'})]:[])]:[]),tx('Date',634,46,30,{c:MU}),ln(698,50,824,50,H),tx('Lesson topic',846,46,30,{c:MU}),ln(1000,50,1162,50,H)];seed=s;return o};
const skDraw=a=>a.map(i=>i.s?`<path d="${i.s}" fill="none" stroke="${i.c||INK}" stroke-width="${i.w||4}" stroke-linecap="round" stroke-linejoin="round"/>`:`<text x="${i.x}" y="${i.y}" font-size="${i.z}" fill="${i.c||INK}">${skEsc(i.t)}</text>`).join('');
/* x (optional) = {q, f}: the questions of the student's role, written in the boxes of lessons 2 to 5 */
const sketchPage=(n,a,mark='',role='',x)=>`<figure class="book"><svg viewBox="0 0 1200 848" role="img" aria-label="Model of the open sketchbook, two pages, lesson ${n}"><defs><linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".44" stop-color="#000" stop-opacity=".05"/><stop offset=".5" stop-color="#000" stop-opacity=".26"/><stop offset=".56" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="848" fill="#FCFBF8"/><rect x="480" width="240" height="848" fill="url(#fold)"/>${skDraw(skHead(n,role))}<g transform="translate(48 66) scale(.92)">${skDraw(PAGES[n](a,x||{}))}${mark}</g><path d="M600 0v848" stroke="#0000003a" stroke-width="1.5"/></svg></figure>`;
