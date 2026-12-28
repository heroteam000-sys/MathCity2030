/* Exercise all actual click/input/change handlers using a lightweight fake document.
   This checks the application state and generated pages, not browser pixel rendering. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=fs.existsSync(path.join(__dirname,'../dist/index.html'))?path.join(__dirname,'../dist'):path.join(__dirname,'..');
const source=['data.js','questions.js','storage.js','speech.js','app.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const listeners={},windowListeners={},elements=new Map(),storage=new Map();let fileInput=null;
function stub(){return {innerHTML:'',textContent:'',value:'',hidden:true,disabled:false,style:{},classList:{add(){},remove(){},toggle(){}},querySelector(){return stub()},querySelectorAll(){return []},remove(){},appendChild(){},insertAdjacentHTML(){},setAttribute(){},focus(){},scrollIntoView(){},addEventListener(){},click(){}}}
const doc={querySelector(k){if(!elements.has(k))elements.set(k,stub());return elements.get(k)},querySelectorAll(){return []},body:stub(),addEventListener:(k,cb)=>listeners[k]=cb,getElementById:()=>stub(),createElement(tag){const el=stub();if(tag==='input')fileInput=el;return el}};
let clipboard='',speechCalls=0;const ctx=vm.createContext({assert,console,document:doc,location:{search:'',href:'https://mathcity.example/'},URL,URLSearchParams,Blob,window:{scrollTo(){},addEventListener:(k,cb)=>windowListeners[k]=cb,speechSynthesis:{getVoices:()=>[{lang:'en-US'}],speak(){speechCalls++},cancel(){},addEventListener(){}},SpeechSynthesisUtterance:class{}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,prompt:()=>'',navigator:{clipboard:{writeText:async s=>{clipboard=s}}},listeners,windowListeners,stub,getFileInput:()=>fileInput,getClipboard:()=>clipboard,getSpeechCalls:()=>speechCalls});
vm.runInContext(source+String.raw`
const click=(dataset={},id='')=>listeners.click({target:{closest:()=>({dataset,id})}});
const input=(dataset,value,id='')=>listeners.input({target:{dataset,value:String(value),id,parentElement:stub()}});
const change=(id,value,checked=false)=>listeners.change({target:{id,value:String(value),checked}});
const action=a=>click({action:a});
const nbuttons=(html,attr)=>(html.match(new RegExp(attr+'="','g'))||[]).length;
const html=()=>app.innerHTML;
assert.equal(view,'home');assert.ok(html().includes('LÊ QUANG CHIẾN'));assert.equal(nbuttons(html(),'data-district'),16);
click({sem:'1'});assert.equal(nbuttons(html(),'data-district'),7);click({sem:'2'});assert.equal(nbuttons(html(),'data-district'),9);click({sem:'0'});
let districtCount=0,sectionCount=0;
for(let i=0;i<16;i++){click({district:String(i)});assert.equal(view,'district');assert.equal(nbuttons(html(),'data-lesson'),lessons.filter(l=>l.district===i).length);assert.ok(html().includes(districts[i][0]));districtCount++;click({view:'home'})}
click({view:'lessons'});assert.equal(nbuttons(html(),'data-lesson'),81);click({sem:'1'});assert.equal(nbuttons(html(),'data-lesson'),44);click({sem:'2'});assert.equal(nbuttons(html(),'data-lesson'),37);click({sem:'0'});
input({},'bai 28','search');assert.equal(nbuttons($('#lessonlist').innerHTML,'data-lesson'),1);input({},'không tồn tại','search');assert.ok($('#lessonlist').innerHTML.includes('Không tìm thấy'));input({},'','search');
click({view:'about'});assert.ok(html().includes('Phiên bản web 4.0'));assert.ok(html().includes('không phát giọng ngoại ngữ'));
click({view:'journal'});assert.ok(html().includes('Nhật ký kiến tạo'));click({view:'teacher'});assert.ok(html().includes('Không gian giáo viên'));assert.ok(html().includes('Sao lưu tất cả JSON'));sectionCount+=5;
click({},'profile');assert.equal(modal.hidden,false);$('#newProfile').value='QA học sinh 4';action('newProfile');assert.equal(me().name,'QA học sinh 4');const qaId=db.active;
function adjust(k,target,inc=1){let safety=0;while(state[k]!==target){assert.ok(safety++<80);click({adjust:k,delta:String((state[k]<target?1:-1)*inc)})}}
function solveUI(q){
 switch(q.kind){
 case 'num':input({input:'input'},q.a);break;
 case 'choice':click({choice:q.a});break;
 case 'farm':adjust('rows',q.rows);adjust('plants',q.plants);if(q.askTotal)input({input:'input'},q.a);break;
 case 'fraction':click({select:'0'});break;
 case 'midpoint':input({range:'mid'},q.a);break;
 case 'circleDraw':click({select:String(12+q.radius)});break;
 case 'draw':for(const i of q.shape==='Hình vuông'?[0,1,5,6]:[0,2,5,7])click({select:String(i)});break;
 case 'remainder':{let [a,b]=q.a.split(',');input({input:'first'},a);input({input:'second'},b);break}
 case 'twoStep':input({input:'first'},q.intermediate);input({input:'second'},q.a);break;
 case 'water':case 'weight':adjust('amount',q.target,50);break;
 case 'garden':adjust('w',q.mode==='MAX'?q.side:q.w);adjust('h',q.mode==='MAX'?q.side:q.hh);if(q.mode!=='MAX')input({input:'input'},q.a);break;
 case 'clock':adjust('hour',q.hour);adjust('minute',q.minute,5);break;
 case 'shop':click({shop:'0',delta:'1'});click({shop:'0',delta:'1'});click({shop:'1',delta:'1'});input({input:'input'},'29000');break;
 case 'countData':for(let i=0;i<3;i++)input({count:String(i)},q.counts[i]);break;
 default:throw Error(q.kind);
 }
}
let missions=0,stages=0;
for(const level of [1,2,3]){
 click({view:'lessons'});change('level',level);
 assert.equal(me().level,level);
 for(const l of lessons){
  click({lesson:String(l.id)});assert.equal(view,'mission');assert.equal(mission.id,l.id);assert.equal(missionLevel,level);
  for(let i=0;i<3;i++){
   assert.equal(step,i);assert.ok(html().includes('Thử thách '+(i+1)+'/3'));assert.ok(html().includes('Đọc đề tiếng Việt'));assert.ok(html().includes('voice-status'));
   // Voice engine offers only English. Every actual click must refuse to speak.
   action('speak');assert.equal(getSpeechCalls(),0);action('stopSpeech');
   const q=questions[step];solveUI(q);assert.ok(grade(q),JSON.stringify(q));action('check');assert.equal(result.good,true);assert.ok(html().includes('Chính xác!'));action('next');stages++;
  }
  assert.equal(view,'success');assert.ok(me().done[l.id]);missions++;assert.equal(getDraft(),null);
 }
 assert.equal(totals().done,81);assert.equal(totals().coin,8100);
}
assert.equal(totals().gem,81);assert.equal(totals().completed,16);assert.ok(validatedDB(db));
click({view:'home'});click({district:'0'});action('upgrade');assert.equal(totals().coin,8000);action('upgrade');assert.equal(totals().coin,8000);
click({view:'journal'});assert.equal(nbuttons(html(),'data-lesson'),81);click({view:'teacher'});change('reportLesson',81);assert.ok(html().includes('QA học sinh 4'));assert.ok(html().includes('Đã xong'));
const snapshot=JSON.stringify(me());let demos=0;
for(const l of lessons){change('teacherLesson',l.id);change('teacherLevel',1);action('teacherDemo');assert.ok(demoMode);assert.ok(html().includes('TRÌNH CHIẾU THỬ'));for(let i=0;i<3;i++){solveUI(questions[step]);action('hint');action('check');action('next')}assert.equal(view,'success');assert.ok(html().includes('Không ghi điểm'));click({view:'teacher'});demos++}
assert.equal(JSON.stringify(me()),snapshot);
// Reopening a lesson and navigating away must preserve the draft.
click({lesson:'28'});solveUI(questions[0]);action('check');action('next');const draft=getDraft();assert.equal(draft.step,1);click({view:'home'});assert.ok(html().includes('Tiếp tục Bài 28'));action('resume');assert.equal(step,1);assert.equal(questions[1].q,draft.questions[1].q);windowListeners.pagehide();
click({},'profile');$('#chooseProfile').value='default';action('switchProfile');assert.equal(db.active,'default');assert.equal(totals().done,0);assert.equal(getDraft(),null);click({},'profile');$('#chooseProfile').value=qaId;action('switchProfile');assert.equal(totals().done,81);assert.equal(getDraft().step,1);
click({view:'teacher'});let captured;download=(filename,body,mime)=>{captured={filename,body,mime}};action('backup');assert.ok(validatedDB(JSON.parse(captured.body)));action('export');assert.ok(captured.body.includes('QA học sinh 4'));click({view:'journal'});action('backupCurrent');assert.equal(Object.keys(JSON.parse(captured.body).profiles).length,1);
click({view:'teacher'});change('teacherLevel',2);change('teacherLesson',51);action('teacherLink');
(async()=>{
 await Promise.resolve();assert.ok(getClipboard().includes('?bai=51&muc=2'));
 const before=Object.keys(db.profiles).length;const incoming=validatedDB(fresh());incoming.profiles.default.name='QA nhập hồ sơ';action('merge');let file=getFileInput();file.files=[{size:300,text:async()=>JSON.stringify(incoming)}];await file.onchange();assert.equal(Object.keys(db.profiles).length,before+1);
 action('merge');file=getFileInput();file.files=[{size:300,text:async()=>JSON.stringify(incoming)}];await file.onchange();assert.equal(Object.keys(db.profiles).length,before+1);
 action('import');file=getFileInput();file.files=[{size:10,text:async()=>'{bad'}];await file.onchange();assert.equal(Object.keys(db.profiles).length,before+1);
 action('reset');assert.equal(totals().done,0);assert.equal(totals().coin,0);assert.equal(getDraft(),null);
 console.log('ĐẠT: '+districtCount+' phân khu; '+sectionCount+' trang chính; '+missions+' lượt bài học đủ 3 mức, '+stages+' thử thách qua click/input; '+demos+' lượt trình chiếu đủ 3 thử thách; hồ sơ, lọc, tìm kiếm, sao lưu, nhập, xuất, giao bài, nâng cấp, lưu tiếp và chặn giọng ngoại ngữ.');
})()
`,ctx).catch(e=>{console.error(e);process.exitCode=1});
