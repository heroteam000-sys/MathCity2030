/* Run with Node.js; no dependencies. Exercises real question generator and grading functions. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const sourceDir=fs.existsSync(path.join(__dirname,'../dist/index.html'))?path.join(__dirname,'../dist'):path.join(__dirname,'..');
const source=['data.js','questions.js','storage.js','speech.js','app.js'].map(name=>fs.readFileSync(path.join(sourceDir,name),'utf8')).join('\n').replace(/document\.addEventListener\('click',[\s\S]*$/,'');
const elements=new Map(),storage=new Map();
const stub=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},querySelectorAll(){return []},querySelector(){return stub()},style:{}});
let ctx=vm.createContext({console,assert,document:{querySelector(k){if(!elements.has(k))elements.set(k,stub());return elements.get(k)},querySelectorAll(){return []},body:stub()},window:{scrollTo(){}},location:{search:''},URLSearchParams,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout:()=>0,clearTimeout(){},confirm:()=>true});
vm.runInContext(source+`
assert.equal(lessons.length,81);assert.equal(districts.length,16);
assert.equal(new Set(lessons.map(l=>l.id)).size,81);
assert.ok(lessons.every(l=>l.district>=0&&l.types.length===3));
const kinds=new Set();let count=0,invalid=0;
function solve(q){state={input:'',first:'',second:'',choice:'',qty:[0,0,0],count:['','',''],rows:1,plants:1,w:1,h:1,amount:0,hour:12,minute:0,selected:[],mid:0};
switch(q.kind){
case 'num':state.input=q.a;assert.ok(Number.isSafeInteger(+q.a)&&+q.a>=0);break;
case 'choice':assert.ok(q.options.includes(q.a));state.choice=q.a;break;
case 'farm':state.rows=q.rows;state.plants=q.plants;state.input=q.a;assert.ok(q.rows<=10&&q.plants<=10);break;
case 'fraction':state.selected=[0];break;
case 'midpoint':state.mid=Number(q.a);break;
case 'circleDraw':state.selected=[12+q.radius];break;
case 'draw':state.selected=q.shape==='Hình vuông'?[0,1,5,6]:[0,2,5,7];break;
case 'remainder':[state.first,state.second]=q.a.split(',');assert.ok(+state.second<q.capacity);assert.equal(+state.first*q.capacity+ +state.second,q.total);break;
case 'twoStep':state.first=String(q.intermediate);state.second=q.a;assert.ok(q.first&&q.second&&+q.a>=0);break;
case 'water':case 'weight':state.amount=q.target;assert.ok(q.target<=500&&q.target>=0&&q.target%50===0);break;
case 'garden':state.w=q.mode==='MAX'?q.side:q.w;state.h=q.mode==='MAX'?q.side:q.hh;state.input=q.a;assert.ok(state.w>=1&&state.w<=10&&state.h>=1&&state.h<=10);break;
case 'clock':state.hour=q.hour;state.minute=q.minute;assert.ok(q.hour>=1&&q.hour<=12&&q.minute%5===0&&q.minute<=55);break;
case 'shop':state.qty=[2,1,0];state.input='29000';break;
case 'countData':state.count=q.counts.map(String);break;
default:throw Error(q.kind);
}}
for(let l of lessons)for(let level=1;level<=3;level++)for(let j=0;j<3;j++)for(let t=0;t<80;t++){
 const q=makeQuestion(l.types[j],level,j);kinds.add(q.kind);assert.ok(q.q&&q.h&&q.a!==undefined);assert.ok(validQuestion(q),JSON.stringify(q));solve(q);assert.ok(grade(q),JSON.stringify(q));assert.ok(interactive(q).length>0);
 switch(q.kind){case 'num':state.input='-1';break;case 'choice':state.choice='';break;case 'farm':state.rows=0;break;case 'fraction':state.selected=[];break;case 'midpoint':state.mid=-1;break;case 'circleDraw':state.selected=[12];break;case 'draw':state.selected=[0,1,2,3];break;case 'remainder':state.second='999';break;case 'twoStep':state.first='-1';break;case 'water':case 'weight':state.amount=-1;break;case 'garden':state.w=0;break;case 'clock':state.hour=0;break;case 'shop':state.qty=[0,0,0];break;case 'countData':state.count=['','',''];break}
 assert.equal(grade(q),false,JSON.stringify(q));count++;invalid++;
}
assert.equal(parseNatural('1 000'),1000);assert.equal(parseNatural('1.000'),1000);assert.ok(Number.isNaN(parseNatural('1.2')));assert.ok(Number.isNaN(parseNatural('')));assert.ok(Number.isNaN(parseNatural('2 3')));
assert.equal(validatedDB(fresh()).profiles.default.name,'Nhà kiến tạo');
let bad=fresh();bad.profiles.default.done[1]=null;assert.throws(()=>validatedDB(bad));bad=fresh();bad.profiles.default.upgrades={0:true};assert.throws(()=>validatedDB(bad));
search='20';semester=0;assert.equal((listHTML().match(/data-lesson=/g)||[]).length,1);search='bai 20';assert.equal((listHTML().match(/data-lesson=/g)||[]).length,1);search='dien tich';assert.ok(listHTML().includes('diện tích'));
db=fresh();start(28);let initial=questions[0].q;solve(questions[0]);check();assert.ok(result.good);assert.equal(me().attempts[28].answers,1);assert.equal(getDraft().questions[0].q,initial);nav('home');assert.ok(getDraft());resumeDraft();assert.equal(step,0);assert.ok(result.good);assert.equal(questions[0].q,initial);step=1;resetStep();solve(questions[1]);check();step=2;resetStep();solve(questions[2]);check();finish();assert.equal(totals().coin,100);assert.equal(totals().done,1);assert.equal(getDraft(),null);
start(28,{demo:true});step=2;solve(questions[2]);check();finish();assert.equal(me().attempts[28].answers,3);assert.equal(totals().coin,100);assert.equal(totals().done,1);
start(28,{restart:true,force:true});step=2;solve(questions[2]);check();finish();assert.equal(totals().coin,100);
console.log('ĐẠT:', count, 'câu có đáp án đúng và', invalid, 'đối chứng sai; '+kinds.size+' dạng tương tác; lưu/tiếp tục, giáo viên trình chiếu, chống cộng xu trùng, tìm bài, dữ liệu JSON.');`,ctx);
