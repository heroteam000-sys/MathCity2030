/* Vietnamese-only speech regression tests; the real browser audio engine is not mocked as an audio result. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=fs.existsSync(path.join(__dirname,'../dist/index.html'))?path.join(__dirname,'../dist'):path.join(__dirname,'..');
const source=['data.js','questions.js','speech.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const ctx=vm.createContext({assert,console});
vm.runInContext(source+String.raw`
const foreign=[{name:'Vietnamese name, English metadata',lang:'en-US',default:true},{lang:'th-TH'},{lang:'zh-CN'},{lang:'en-VI'},{lang:'vie'},{lang:'vi-'},{lang:'x-vi'}];
assert.ok(foreign.every(v=>!isVietnameseVoice(v)));
const vi1={name:'VI cloud',lang:'vi-VN',localService:false,default:true},vi2={name:'VI local',lang:'vi_VN',localService:true};
assert.equal(selectVietnameseVoice(foreign),null);assert.equal(selectVietnameseVoice([...foreign,vi1,vi2]),vi2);
assert.equal(selectVietnameseVoice([{lang:'vi'}]).lang,'vi');assert.equal(selectVietnameseVoice([{lang:'VI-vn'}]).lang,'VI-vn');
let voices=foreign,sent=[],canceled=0,notify=[],events={};
class U{constructor(text){this.text=text}}
const env={SpeechSynthesisUtterance:U,speechSynthesis:{getVoices:()=>voices,addEventListener:(name,fn)=>events[name]=fn,speak:u=>sent.push(u),cancel:()=>{canceled++}}};
const reader=createVietnameseReader(env,(s,r)=>notify.push([s,r]));
assert.equal(reader.speak('Xin chào'),false);assert.equal(sent.length,0);assert.ok(reader.status().includes('Chưa tìm thấy'));
voices=[];events.voiceschanged();assert.equal(reader.speak('Đọc thử'),false);assert.equal(sent.length,0);
voices=[...foreign,vi1,vi2];events.voiceschanged();assert.ok(reader.status().includes('sẵn sàng'));
assert.equal(reader.speak('Xin chào'),true);assert.equal(sent.length,1);assert.equal(sent[0].voice,vi2);assert.equal(sent[0].lang,'vi-VN');assert.ok(reader.isReading());sent[0].onend();assert.equal(reader.isReading(),false);
reader.speak('Câu hỏi cũ');const old=sent.at(-1);reader.speak('Câu hỏi mới');assert.equal(canceled,1);old.onend();assert.ok(reader.isReading());reader.stop();assert.equal(canceled,2);assert.ok(!reader.isReading());
reader.speak('Thử lỗi');sent.at(-1).onerror();assert.ok(reader.status().includes('Không đọc được'));assert.equal(sent.length,4);assert.ok(sent.every(s=>isVietnameseVoice(s.voice)));
let noApi=createVietnameseReader({});assert.equal(noApi.speak('Thử'),false);assert.ok(noApi.status().includes('chưa hỗ trợ'));
let counted=0;const rejected=createVietnameseReader({SpeechSynthesisUtterance:class{set voice(v){} get voice(){return foreign[0]}},speechSynthesis:{getVoices:()=>[vi1],speak:()=>counted++}});assert.equal(rejected.speak('Thử'),false);assert.equal(counted,0);
const fail=createVietnameseReader({SpeechSynthesisUtterance:U,speechSynthesis:{getVoices:()=>[vi1],speak:()=>{throw Error('engine')}}});assert.equal(fail.speak('Thử'),false);assert.ok(fail.status().includes('Không đọc được'));
assert.equal(vietnameseNumber(0),'không');assert.equal(vietnameseNumber(21),'hai mươi mốt');assert.equal(vietnameseNumber(105),'một trăm linh năm');assert.equal(vietnameseNumber(1015),'một nghìn không trăm mười lăm');assert.equal(vietnameseNumber(100000),'một trăm nghìn');
assert.equal(vietnameseMathText('12 × 3 = ?'),'mười hai nhân ba bằng số cần tìm');
assert.equal(vietnameseMathText('24 : 3 = 8'),'hai mươi bốn chia ba bằng tám');
assert.equal(vietnameseMathText('1 000 cm²'),'một nghìn xăng-ti-mét vuông');
assert.equal(vietnameseMathText('3C2'),'ba xê hai');
assert.equal(vietnameseMathText('La Mã XIV'),'La Mã ích i vê');
assert.equal(vietnameseMathText('5 cm 6 mm'),'năm xăng-ti-mét sáu mi-li-mét');
assert.ok(vietnameseMathText('50 > 20').includes('lớn hơn'));
assert.ok(vietnameseMathText('10 ? 20').includes('dấu cần điền'));
let prompts=0,types=new Set();
for(const l of lessons)for(let level=1;level<=3;level++)for(let step=0;step<3;step++)for(let i=0;i<25;i++){
 const q=makeQuestion(l.types[step],level,step),t=questionSpeech(q);
 assert.ok(t.length>5,JSON.stringify(q));assert.ok(!/[0-9×÷+−=<>²]/u.test(t),t);assert.ok(!/\b(?:cm|mm|ml|kg|dm)\b/.test(t),t);types.add(q.kind);prompts++;
}
console.log('ĐẠT: '+prompts+' lời đọc được chuẩn hóa tiếng Việt; '+types.size+' loại tương tác; lọc giọng vi/vi-VN, chặn ngoại ngữ, không có giọng, giọng tải chậm, dừng/đổi bài và xử lý lỗi.');
`,ctx);
