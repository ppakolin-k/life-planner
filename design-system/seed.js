
(()=>{const t=todayS(),w=mon(t),a=n=>add(t,n),T=(id,o)=>S.tasks[id]={date:t,created:1,...o};
S.projects.p1={name:'Portfolio site',status:'Active'};
T('a',{title:'Send design review notes',done:true});T('b',{title:'Book dentist'});T('c',{title:'Update case study cover',project:'p1'});
T('d',{title:'Stand-up',time:'09:00',end:'09:30',done:true});T('e',{title:'Design review',time:'10:00',end:'11:30',project:'p1'});T('f',{title:'Lunch with Mint',time:'12:30'});T('g',{title:'Pilates',time:'18:30',end:'19:30'});
S.routines.r1={title:'Morning reset',freq:'Every morning',time:'07:00',steps:[{id:'1',n:'Glass of water'},{id:'2',n:'Stretch 10 min'},{id:'3',n:'Plan the day'}],done:{[t]:{1:true,2:true}}};
S.routines.r2={title:'Weekly tidy',freq:'Every week',steps:[{id:'1',n:'Clear the desk'},{id:'2',n:'Laundry'}],done:{}};
const H=habits();for(let i=0;i<9;i++){const h={};H.forEach((x,k)=>{if((i+k)%3||(i>0&&k===0))h[x.id]=true});S.days[a(-i)]={h}}
S.days[t]={...S.days[t],top3:['Finish the review deck','Call the bank','Gym'],top3d:[true],note:'Slow morning, good focus after ten.'};
['Pilates','Run','Yoga','Pilates','Run','Strength','Pilates'].forEach((x,i)=>S.workouts['w'+i]={type:x,date:i?t.slice(0,8)+pad(i*2):t,min:45});
})();

(()=>{const t=todayS(),a=n=>add(t,n);
S.goals.g1={name:'Half marathon',area:'health',year:2027,status:'In progress',current:12,target:21,unit:'km',start:'2027-01-05',due:'2027-06-20',next:'Run 14 km'};
S.goals.g2={name:'Emergency fund',area:'money',year:2027,status:'In progress',current:60000,target:60000,unit:'THB',due:'2027-09-30'};
S.goals.g3={name:'Portfolio refresh',area:'work',year:2027,status:'Not started',due:'2027-03-31'};
S.projects.p2={name:'Kitchen shelf',status:'Someday',area:'home',due:'2027-04-10'};
S.challenges.c1={name:'30 days no sugar',rule:'No added sugar',status:'Active',start:a(-8),len:30,done:[a(-8),a(-7),a(-6),a(-4),a(-3),a(-1),t]};
S.library.l1={name:'Grid systems',type:'Book',topic:'Design',status:'Learning',hours:6,rating:4,started:t,notes:'Columns first, then content.'};S.library.l2={name:'Motion course',type:'Course',status:'Saved'};
S.notes.n1={title:'Trip ideas',body:'Slow trains, small towns, one good bookshop.',updated:Date.now(),project:'p1'};
S.tasks.i1={title:'Buy film',date:'',created:2};S.tasks.n1={title:'Send invoice',date:a(1),created:3,project:'p1'};S.tasks.n2={title:'Groceries',date:a(2),time:'11:00',created:3};
S.pins.x1={yr:2027,k:'txt',text:'Swim in the sea every month',ar:1,c:3,w:16,x:6,y:8,z:1};S.pins.x2={yr:2027,k:'txt',text:'More paper, less phone',ar:1,c:1,w:18,x:30,y:16,z:2};
})();

(()=>{const t=todayS(),a=n=>add(t,n);S.goals.g1.color=2;S.goals.g3.color=0;S.goals.g3.why='A body of work I am glad to show.';S.goals.g3.next='Pick three case studies';
S.projects.p1.goal='g3';S.projects.p1.due='2027-02-15';S.tasks.r1={title:'Easy run 5 km',date:a(1),time:'07:00',goal:'g1',created:4};S.tasks.r2={title:'Buy running socks',date:a(-2),goal:'g1',created:4};S.tasks.r3={title:'Book a race',date:'',goal:'g1',created:5};
S.config.main={...(S.config.main||{}),habits:habits().map(h=>({...h,goals:h.id==='steps'||h.id==='sleep'?['g1']:[]}))};
S.checkins[a(-1)]={mood:4,energy:4};S.checkins[a(-2)]={mood:2,energy:2};S.checkins[t]={mood:3,energy:2};
S.weeks[isoKey(a(-7))]={focus:'Finish the outline',win:'Sent the draft early',lesson:'Mornings are for deep work',rating:4}})();

(()=>{S.recipes.s1={name:'Sample ginger brew',kind:'Kombucha',stage:'F2',status:'Testing',base:'Tea',vol:500,notes:'Made-up recipe for the design system.',items:[{n:'Black tea',w:300},{n:'Ginger juice',w:40},{n:'Sugar',w:25}],trials:[{id:'t1',name:'Test 1',items:[{n:'Black tea',w:280},{n:'Ginger juice',w:60}],change:'More ginger',result:'Sharper'}]};
S.batches.b1={name:'Sample batch',recipe:'s1',status:'F2',f2:add(todayS(),-2),f2d:4}})();
S.config.values={list:[{id:'v1',n:'Freedom',why:'Choosing how I spend my day.',act:'Keep Friday afternoons free.'},{id:'v2',n:'Creativity'},{id:'v3',n:'Family'},{id:'v4',n:'Health',why:'Energy for everything else.'},{id:'v5',n:'Learning'},{id:'v6',n:'Slow living'}]};S.goals.g1.vals=['v4'];S.goals.g3.vals=['v2','v1'];
S.config.wcA={d:'2026-10-12',yr:2027,at:1,all:'Busy, but calmer than spring.',next:'Leave work by six twice a week',areas:Object.fromEntries(areas().map((a,i)=>[a.id,{n:a.n,now:3+i%4,m:7,does:i?'':'Walks',going:''}]))};

S.config.od2027={p1:{t:'Lead designer, slower weeks, half marathons',y:{0:'Finish the portfolio\nRun a half marathon',1:'Lead a small design team',2:'Four-day week\nTwo months in Japan',4:'Teach one course a year'},q:'Would leading mean I design less?\nWho would I learn from?',res:8,like:6,conf:8,coh:6},p2:{t:'A small kombucha bar by the sea',y:{0:'Sell at one weekend market',1:'Rent a tiny kitchen',3:'Open the bar'},q:'Can it pay for a normal life?',res:3,like:9,conf:4}};
S.goals.g4={name:'Sell at one weekend market',area:'money',year:2027,status:'Not started',plan:'od2027.p2',created:6};

/* made-up covers, drawn here */
{const pic=f=>{const c=document.createElement('canvas');c.width=480;c.height=360;f(c.getContext('2d'));return c.toDataURL('image/jpeg',.8)},R=(x,c,...a)=>{x.fillStyle=c;x.fillRect(...a)};
S.config.odcA={src:pic(x=>{R(x,'#d9d4cc',0,0,480,360);R(x,'#6b5a48',40,250,400,14);R(x,'#f7f5f1',160,120,170,118);R(x,'#33302c',236,238,18,14);R(x,'#9aa58c',370,190,44,60)})};
S.config.odcB={src:pic(x=>{R(x,'#bcd6e6',0,0,480,360);R(x,'#4f8fb3',0,210,480,70);R(x,'#ecdfc6',0,280,480,80);R(x,'#7a4a2b',90,190,130,100);R(x,'#c8553d',78,170,154,26);x.fillStyle='#f4c95d';x.beginPath();x.arc(360,110,40,0,7);x.fill()})};
S.config.od2027.p1.pic='odcA';S.config.od2027.p2.pic='odcB'}

/* good time journal */
Object.entries({j1:[0,'Sketching at the cafe',9,8,'Nobody needed anything from me.'],j2:[-1,'Weekly report',3,2,'Three people asked for different numbers.'],j3:[-3,'Kombucha tasting',8,9,'With Mint. We talked about flavours for two hours.'],j4:[-4,'Sketching at the cafe',8,9],j5:[-6,'Long run',6,8],j6:[-8,'Weekly report',4,3],j7:[-9,'Helping a junior designer',8,7,'I like explaining why.'],j8:[-12,'Status meeting',2,3],j9:[-15,'Reading before bed']}).forEach(([k,[n,t,eng,en,note]],i)=>{S.journal[k]={d:add(todayS(),n),t,at:100-i,...(eng&&{eng}),...(en&&{en}),...(note&&{note})}});
