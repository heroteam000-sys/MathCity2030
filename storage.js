// Data validation for localStorage and portable JSON backups. No server or student data transmission.
const isRecord=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const isCount=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000;
function validatedDB(raw){
 if(!isRecord(raw)||!isRecord(raw.profiles)||!Object.keys(raw.profiles).length||Object.keys(raw.profiles).length>1000||!Object.hasOwn(raw.profiles,raw.active))throw Error('Hồ sơ không hợp lệ');
 const profiles=Object.create(null);
 for(const [id,p] of Object.entries(raw.profiles)){
  if(!/^(default|p\d{1,24})$/.test(id)||!isRecord(p)||typeof p.name!=='string'||!p.name.trim()||p.name.length>30||![1,2,3].includes(p.level)||!isRecord(p.done)||!isRecord(p.attempts))throw Error('Dữ liệu học sinh không hợp lệ');
  const done={},attempts={},upgrades={};
  for(const [k,v] of Object.entries(p.done)){
   if(!/^([1-9]|[1-7][0-9]|8[01])$/.test(k)||!isRecord(v)||![1,2,3].includes(v.level)||!isCount(v.wrong)||!isCount(v.hints)||typeof v.date!=='string'||!Number.isFinite(Date.parse(v.date)))throw Error('Kết quả không hợp lệ');
   done[k]={level:v.level,date:v.date,wrong:v.wrong,hints:v.hints};
  }
  for(const [k,v] of Object.entries(p.attempts)){
   if(!/^([1-9]|[1-7][0-9]|8[01])$/.test(k)||!isRecord(v)||!['answers','wrong','hints'].every(t=>isCount(v[t]))||v.wrong>v.answers)throw Error('Lượt làm không hợp lệ');
   attempts[k]={answers:v.answers,wrong:v.wrong,hints:v.hints};
  }
  if(p.upgrades!==undefined){if(!isRecord(p.upgrades))throw Error('Công trình không hợp lệ');for(const [k,v] of Object.entries(p.upgrades)){if(!/^(?:[0-9]|1[0-5])$/.test(k)||v!==true||!lessons.some(l=>l.district===+k&&done[l.id]))throw Error('Công trình không hợp lệ');upgrades[k]=true}}
  if(Object.keys(upgrades).length>Object.keys(done).length)throw Error('Số xu không hợp lệ');
  profiles[id]={name:p.name.trim(),done,attempts,upgrades,level:p.level,support:p.support===true};
 }
 return {active:raw.active,profiles};
}
function parseNatural(value){
 const str=String(value??'').trim().replace(/[\u00a0\u202f]/g,' ');
 if(!/^\d+$/.test(str)&&!/^\d{1,3}(?:[ .]\d{3})+$/.test(str))return NaN;
 const n=Number(str.replace(/[ .]/g,''));return Number.isSafeInteger(n)?n:NaN;
}

// Strict validation for drafts: invalid transient data must not prevent access to completed work.
const betweenInt=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
const shortText=v=>typeof v==='string'&&v.length<=1000;
const inSet=(v,items)=>items.includes(v);
const triple=(v,check)=>Array.isArray(v)&&v.length===3&&v.every(check);
function validQuestion(q){
 if(!isRecord(q)||![q.q,q.h,q.a].every(shortText)||!q.q||!q.h)return false;
 const b=(v,l,h)=>betweenInt(v,l,h);
 const numeric=typeof q.a==='string'&&/^\d+$/.test(q.a)&&Number(q.a)<=1000000;
 switch(q.kind){
 case 'num':if(!numeric)return false;break;
 case 'choice':if(!Array.isArray(q.options)||q.options.length<2||q.options.length>7||!q.options.every(shortText)||!q.options.includes(q.a))return false;break;
 case 'farm':if(!b(q.rows,1,10)||!b(q.plants,1,10)||+q.a!==q.rows*q.plants||typeof q.askTotal!=='boolean')return false;break;
 case 'fraction':if(!b(q.n,2,9))return false;break;
 case 'midpoint':if(!b(q.length,2,100)||+q.a*2!==q.length)return false;break;
 case 'draw':if(!inSet(q.shape,['Hình vuông','Hình chữ nhật']))return false;break;
 case 'circleDraw':if(!b(q.radius,1,2))return false;break;
 case 'remainder':if(!b(q.total,1,100000)||!b(q.capacity,2,9)||q.a!==Math.floor(q.total/q.capacity)+','+q.total%q.capacity)return false;break;
 case 'twoStep':if(!numeric||!b(q.intermediate,0,100000)||![q.first,q.second,q.firstHint,q.secondHint].every(shortText))return false;break;
 case 'water':case 'weight':if(!b(q.target,0,500)||q.target%50||+q.a!==q.target)return false;break;
 case 'garden':if(!inSet(q.mode,['P','A','MAX'])||(q.mode==='MAX'?(!b(q.side,1,10)||q.target!==4*q.side):(!b(q.w,1,10)||!b(q.hh,1,10)||+q.a!==(q.mode==='P'?2*(q.w+q.hh):q.w*q.hh))))return false;break;
 case 'clock':if(!b(q.hour,1,12)||!b(q.minute,0,55)||q.minute%5)return false;break;
 case 'shop':break;
 case 'countData':if(!triple(q.counts,n=>b(n,0,20))||(q.items!==undefined&&(!Array.isArray(q.items)||q.items.length!==q.counts.reduce((s,x)=>s+x,0)||!q.items.every(x=>inSet(x,['🚲','🚌','🚗']))||!q.counts.every((n,i)=>q.items.filter(x=>x===['🚲','🚌','🚗'][i]).length===n))))return false;break;
 default:return false;
 }
 switch(q.visual){
 case undefined:case 'circle':case 'between':return true;
 case 'place':return b(q.value,1,100000);
 case 'groups':return b(q.total,2,81)&&b(q.groups,2,9)&&q.total%q.groups===0;
 case 'angle':return inSet(q.angle,[60,90,120]);
 case 'shape':return inSet(q.shape,['Hình tam giác','Hình tứ giác','Hình chữ nhật','Hình vuông']);
 case 'block':return inSet(q.shape,['Khối lập phương','Khối hộp chữ nhật']);
 case 'ruler':return b(q.length,1,100);
 case 'thermo':return b(q.temperature,0,40);
 case 'triangle':return triple(q.sides,n=>b(n,1,100));
 case 'grid':return b(q.w,1,10)&&b(q.height,1,10);
 case 'table':return triple(q.counts,n=>b(n,0,1000));
 case 'chance':return typeof q.mixed==='boolean';
 case 'calendar':return b(q.year,1900,2100)&&b(q.month,1,12);
 default:return false;
 }
}
function validatedDraft(d){
 if(d?.version===2&&Array.isArray(d.questions))for(const q of d.questions){if(q?.visual==='grid'&&betweenInt(q.h,1,10)){q.height=q.h;q.h='Đếm số ô vuông, mỗi ô có diện tích 1 cm².'}}
 if(!isRecord(d)||!inSet(d.version,[2,3])||!betweenInt(d.id,1,81)||!betweenInt(d.step,0,2)||!betweenInt(d.level,1,3)||!triple(d.questions,validQuestion)||!isRecord(d.state)||typeof d.hint!=='boolean'||!isCount(d.missionWrong)||!isCount(d.missionHints))return null;
 const s=d.state,q=d.questions[d.step];
 if(!['input','choice','first','second'].every(k=>shortText(s[k]))||!triple(s.qty,x=>betweenInt(x,0,10))||!triple(s.count,shortText)||!['w','h','rows','plants'].every(k=>betweenInt(s[k],1,10))||!betweenInt(s.amount,0,500)||s.amount%50||!betweenInt(s.hour,1,12)||!betweenInt(s.minute,0,55)||s.minute%5||!betweenInt(s.mid,0,q.kind==='midpoint'?q.length:100)||!Array.isArray(s.selected)||s.selected.length>25||new Set(s.selected).size!==s.selected.length||!s.selected.every(x=>betweenInt(x,0,q.kind==='fraction'?q.n-1:24))||(s.ball!==undefined&&!inSet(s.ball,['🔵 Bóng xanh','🔴 Bóng đỏ'])))return null;
 if(d.result!==null&&(!isRecord(d.result)||typeof d.result.good!=='boolean'||!shortText(d.result.message)))return null;
 return d;
}
// Merge only novel snapshots, never overwrite a pupil's existing records.
function profileFingerprint(p){return JSON.stringify([p.name,p.level,p.support,Object.entries(p.done).sort(),Object.entries(p.attempts).sort(),Object.entries(p.upgrades||{}).sort()])}
function mergeProfiles(current,incoming,now=Date.now()){
 const keys=new Set(Object.values(current.profiles).map(profileFingerprint));
 let added=0,skipped=0;
 const copy=Object.assign(Object.create(null),current.profiles);
 for(const p of Object.values(incoming.profiles)){
  const fp=profileFingerprint(p);
  if(keys.has(fp)){skipped++;continue}
  if(Object.keys(copy).length>=1000)throw Error('Đã đạt giới hạn 1 000 hồ sơ. Hãy sao lưu trước.');
  let id='p'+now+String(added).padStart(4,'0');
  while(Object.hasOwn(copy,id))id='p'+(BigInt(id.slice(1))+1n).toString();
  copy[id]=p;keys.add(fp);added++;
 }
 return {db:{active:current.active,profiles:copy},added,skipped};
}
