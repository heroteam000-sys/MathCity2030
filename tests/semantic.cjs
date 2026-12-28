/* Independent semantic checks, deterministic seed, no dependencies. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const dir=fs.existsSync(path.join(__dirname,'../dist/index.html'))?path.join(__dirname,'../dist'):path.join(__dirname,'..');
const script=['data.js','questions.js','storage.js','speech.js','app.js'].map(name=>fs.readFileSync(path.join(dir,name),'utf8')).join('\n').replace(/document\.addEventListener\('click',[\s\S]*$/,'');
const fake=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},querySelectorAll(){return []},querySelector(){return fake()},style:{}});const memory=new Map();const ctx=vm.createContext({assert,console,document:{querySelector(){return fake()},querySelectorAll(){return []},body:fake()},location:{search:''},URLSearchParams,window:{scrollTo(){}},localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)},setTimeout:()=>0,clearTimeout(){},confirm:()=>true});
vm.runInContext(script+String.raw`
let seed=2030;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const N=s=>(s.match(/\d+(?: \d{3})*/g)||[]).map(x=>Number(x.replace(/ /g,'')));
const eq=(q,x)=>assert.equal(q.a,String(x),JSON.stringify(q)); 
function semantic(type,level,step,q){
 const v=N(q.q),[a,b,c,d]=v;let m=type.match(/^(place|compare|order|add|sub|mul|div)([2345])$/);
 if(m){let max=10**Number(m[2]);switch(m[1]){
 case 'place':{let places=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn'];let place=q.q.match(/hàng (.+) là chữ số/)[1];let p=places.indexOf(place);assert.ok(p>=0&&p<String(a).length);eq(q,[...String(a)].reverse()[p]);assert.equal(a,q.value);assert.ok(a<=max);break}
 case 'compare':eq(q,a>b?'>':a<b?'<':'=');assert.ok(a<=max&&b<=max);break;
 case 'order':{let correct=q.options.filter(t=>{let x=N(t);return x.length===3&&x[0]<x[1]&&x[1]<x[2]&&x[2]<=max});assert.deepEqual(correct,[q.a]);break}
 case 'add':eq(q,a+b);assert.ok(a+b<=max);break;
 case 'sub':eq(q,a-b);assert.ok(a<=max&&a>=b);break;
 case 'mul':eq(q,a*b);assert.ok(a*b<=max&&b<=9);break;
 case 'div':eq(q,a/b);assert.ok(a<=max&&a%b===0);break;
 }return}
 if(type.startsWith('farm')){assert.equal(q.rows*q.plants,+q.a);assert.equal(q.plants,+type.slice(4));if(q.askTotal){assert.equal(a,q.rows);assert.equal(b,q.plants)}else{assert.equal(a,q.rows*q.plants);assert.equal(b,q.rows)}return}
 if(type.startsWith('divide')){eq(q,a/b);assert.equal(b,+type.slice(6));return}
 if(type.startsWith('round')){const base=+type.slice(5);eq(q,Math.floor((a+base/2)/base)*base);return}
 if(type.startsWith('remainder')){assert.equal(a,q.total);assert.equal(b,q.capacity);eq(q,Math.floor(a/b)+','+a%b);if(type!=='remainder')assert.equal(String(a).length,+type.slice(-1));return}
 switch(type){
 case 'missingAdd':eq(q,b-a);break;
 case 'missingSub':eq(q,step===2?a+b:a-b);break;
 case 'missingMul':eq(q,b/a);break;
 case 'missingDiv':eq(q,step===2?a*b:a/b);break;
 case 'fraction':assert.equal(q.n,a);break;
 case 'part':eq(q,a/b);break;
 case 'between':eq(q,'M');break;
 case 'midpoint':eq(q,a/2);break;
 case 'circle':eq(q,step===1?a*2:step===0?'Tâm':'Bán kính');break;
 case 'angle':eq(q,q.angle===90?'Góc vuông':'Góc không vuông');break;
 case 'shape':case 'block':eq(q,q.shape);break;
 case 'draw':assert.equal(q.shape,step===0?'Hình vuông':'Hình chữ nhật');break;
 case 'circleDraw':assert.equal(a,q.radius);assert.equal(b,q.radius);break;
 case 'timesUp':eq(q,a*b);break;
 case 'timesDown':case 'ratio':eq(q,a/b);break;
 case 'twoStep':{let x=step===1?a+b:a*b;assert.equal(q.intermediate,x);eq(q,step===0?x-c:step===1?x+a:x+c);break}
 case 'mm':eq(q,a*10+b);assert.equal(q.length,a*10+b);break;
 case 'lengthOld':eq(q,a*(q.q.includes(' m.')?100:10));break;
 case 'weight':case 'water':eq(q,a);assert.equal(a,q.target);break;
 case 'temp':eq(q,q.temperature);break;
 case 'expr':eq(q,step===0?a+b*c:step===1?(a+b)*c:a/b+c);break;
 case 'roman':{let r=q.q.match(/La Mã ([IVX]+)/)[1],map={I:1,V:5,X:10};eq(q,[...r].reduce((s,x,i)=>s+(map[x]<map[r[i+1]]?-map[x]:map[x]),0));break}
 case 'polygonPerim':eq(q,v.reduce((s,x)=>s+x,0));if(v.length===3)assert.ok(2*Math.max(...v)<v.reduce((s,x)=>s+x,0));break;
 case 'areaCount':eq(q,q.w*q.height);assert.equal(typeof q.h,'string');break;
 case 'gardenP':case 'gardenA':{let w=a,h=b||a;assert.equal(w,q.w);assert.equal(h,q.hh);eq(q,type==='gardenP'?2*(w+h):w*h);break}
 case 'gardenMax':{assert.equal(a,q.target);let area=0;for(let w=1;w<=10;w++)for(let h=1;h<=10;h++)if(2*(w+h)===a)area=Math.max(area,w*h);assert.equal(q.side*q.side,area);break}
 case 'clock':eq(q,a+':'+b);assert.equal(q.hour,a);assert.equal(q.minute,b);break;
 case 'calendar':if(step===2)eq(q,new Date(b,2,0).getDate());else if(step===1)eq(q,a===12?'Tháng 1 năm sau':'Tháng '+(a+1));else eq(q,new Date(2030,a,0).getDate());break;
 case 'calendarDate':eq(q,['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(c,b-1,a).getDay()]);break;
 case 'money':eq(q,c-a*b);assert.ok(c>=a*b);break;
 case 'shop':break;
 case 'countData':state.count=['','',''];interactive(q);assert.deepEqual(q.counts,['🚲','🚌','🚗'].map(icon=>q.items.filter(x=>x===icon).length));break;
 case 'tableData':eq(q,step===1?q.counts[1]:step===2?Math.max(...q.counts)-Math.min(...q.counts):q.counts.reduce((s,n)=>s+n,0));break;
 case 'chance':eq(q,['Chắc chắn','Có thể','Không thể'][step]);assert.equal(ballColors(q).filter(x=>x==='🔴 Bóng đỏ').length,step===1?2:0);break;
 default:throw Error(type);
 }
}
let n=0;const types=new Set();
for(const l of lessons)for(let level=1;level<=3;level++)for(let s=0;s<3;s++)for(let j=0;j<80;j++){const type=l.types[s],q=makeQuestion(type,level,s);types.add(type);semantic(type,level,s,q);n++}
// Exhaustively compare all four-point subsets with a geometric rectangle/square oracle.
let geom=0;for(let a=0;a<22;a++)for(let b=a+1;b<23;b++)for(let c=b+1;c<24;c++)for(let d=c+1;d<25;d++){
 state={selected:[a,b,c,d]};const x=[a,b,c,d].map(i=>i%5),y=[a,b,c,d].map(i=>Math.floor(i/5));const dx=Math.max(...x)-Math.min(...x),dy=Math.max(...y)-Math.min(...y);const rect=dx>0&&dy>0&&state.selected.every(i=>[Math.min(...x),Math.max(...x)].includes(i%5)&&[Math.min(...y),Math.max(...y)].includes(Math.floor(i/5)));
 for(let shape of ['Hình vuông','Hình chữ nhật']){assert.equal(grade({kind:'draw',shape}),rect&&(shape==='Hình vuông'?dx===dy:dx!==dy));geom++}
}
// All cart combinations, including over-budget and wrong change.
let carts=0;for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++){let total=8000*a+5000*b+6000*c;state={qty:[a,b,c],input:String(50000-total)};assert.equal(grade({kind:'shop'}),a>=2&&b>=1&&total<=50000);state.input=String(50001-total);assert.equal(grade({kind:'shop'}),false);carts+=2}
let q=makeQuestion('areaCount',2,0);start(51);let old=getDraft();assert.ok(old);draftMemory.clear();assert.ok(getDraft());let bad=JSON.parse(JSON.stringify(old));bad.state.selected=[99];assert.equal(validatedDraft(bad),null);bad=JSON.parse(JSON.stringify(old));bad.questions[0].h=42;assert.equal(validatedDraft(bad),null);old.version=2;old.questions[0].h=old.questions[0].height;delete old.questions[0].height;assert.ok(validatedDraft(old));
let current=validatedDB(fresh()),incoming=validatedDB(fresh());assert.equal(mergeProfiles(current,incoming,1).skipped,1);incoming.profiles.default.name='Hồ sơ thử';let merged=mergeProfiles(current,incoming,1);assert.equal(merged.added,1);assert.equal(mergeProfiles(merged.db,incoming,1).skipped,1);assert.equal(Object.keys(current.profiles).length,1);assert.equal(Object.keys(merged.db.profiles).length,2);assert.ok(validatedDB(merged.db));
// Verify actual CSV serializer and protection against spreadsheet formula execution.
db=fresh();db.profiles.default.name=' =1+2';db.profiles.default.attempts[51]={answers:3,wrong:1,hints:1};view='teacher';let captured;download=(filename,body,mime)=>{captured={filename,body,mime}};exportCSV();assert.ok(captured.body.startsWith('\uFEFF'));assert.ok(captured.body.includes("\"' =1+2\""));assert.ok(captured.body.includes('51'));assert.ok(captured.mime.includes('csv'));
console.log('ĐẠT:',n,'đề đối chiếu ý nghĩa/toán học;',types.size,'họ nhiệm vụ;',geom,'đối chứng hình học;',carts,'đối chứng giỏ hàng; kiểm tra dữ liệu cũ/hỏng và chống nhập trùng.');
`,ctx)
