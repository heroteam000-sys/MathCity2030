/* All narration must explicitly use a voice that the device reports as Vietnamese. */
const isVietnameseVoice=v=>!!v&&typeof v.lang==='string'&&/^vi(?:[-_][a-zA-Z0-9]{2,8})*$/i.test(v.lang.trim());
function selectVietnameseVoice(voices){
 if(!Array.isArray(voices))return null;
 return voices.filter(isVietnameseVoice).sort((a,b)=>
  Number(b.localService===true)-Number(a.localService===true)||
  Number(/^vi[-_]VN$/i.test(b.lang))-Number(/^vi[-_]VN$/i.test(a.lang))||
  Number(b.default===true)-Number(a.default===true))[0]||null;
}
const VI_DIGITS=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function vietnameseTriplet(n,pad=false){
 const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10,words=[];
 if(h||pad)words.push(VI_DIGITS[h],'trăm');
 if(t===0){if(u&&(h||pad))words.push('linh');if(u)words.push(VI_DIGITS[u]);}
 else {if(t===1)words.push('mười');else words.push(VI_DIGITS[t],'mươi');if(u)words.push(u===5?'lăm':u===1&&t>1?'mốt':VI_DIGITS[u]);}
 return words.join(' ');
}
function vietnameseNumber(n){
 if(!Number.isSafeInteger(n)||n<0)return String(n);
 if(n===0)return 'không';
 const scale=['','nghìn','triệu','tỉ','nghìn tỉ','triệu tỉ'];let chunks=[];
 for(let x=n;x>0;x=Math.floor(x/1000))chunks.push(x%1000);
 return chunks.map((x,i)=>x?[vietnameseTriplet(x,i<chunks.length-1&&x<100),scale[i]].filter(Boolean).join(' '):'').reverse().filter(Boolean).join(' ');
}
function vietnameseMathText(raw){
 let text=String(raw??'').normalize('NFC');
 // Thousands separators in this app are spaces; retain punctuation between separate numbers.
 text=text.replace(/\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)/g,m=>m.replace(/\s/g,''));
 const unit={'km²':'ki-lô-mét vuông','m²':'mét vuông','dm²':'đề-xi-mét vuông','cm²':'xăng-ti-mét vuông','mm²':'mi-li-mét vuông','km':'ki-lô-mét','dm':'đề-xi-mét','cm':'xăng-ti-mét','mm':'mi-li-mét','m':'mét','kg':'ki-lô-gam','g':'gam','ml':'mi-li-lít','l':'lít','đ':'đồng'};
 text=text.replace(/(?<![\p{L}\p{N}])(km²|dm²|cm²|mm²|m²|km|dm|cm|mm|m|kg|g|ml|l|đ)(?![\p{L}\p{N}])/gu,m=>unit[m])
  .replace(/°\s*C\b/g,'độ xê').replace(/độ C\b/g,'độ xê');
 text=text.replace(/(\d)\s*\?\s*(?=\d)/g,'$1, dấu cần điền, ').replace(/\?(?=\s*[+×÷−=:\-])|(?<=[+×÷−=:\-])\s*\?/g,' số cần tìm ');
 if(/[=×÷+−]|\d\s*:\s*(?:\d|số cần tìm)/.test(text))text=text.replace(/(?<=\d|tìm)\s*:\s*(?=\d|số cần tìm)/g,' chia ');
 text=text.replace(/×|\*/g,' nhân ').replace(/÷|\//g,' chia ').replace(/\+/g,' cộng ').replace(/−|(?<=\d)\s*-\s*(?=\d)/g,' trừ ').replace(/=/g,' bằng ').replace(/>/g,' lớn hơn ').replace(/</g,' bé hơn ').replace(/\(/g,' mở ngoặc, ').replace(/\)/g,', đóng ngoặc ').replace(/•/g,', ');
 // Read the actual Roman symbols and geometry labels, without revealing answers.
 text=text.replace(/(?<![\p{L}\p{N}])[IVX]+(?![\p{L}\p{N}])/gu,s=>[...s].map(x=>({I:'i',V:'vê',X:'ích'}[x])).join(' '));
 text=text.replace(/(?<![\p{L}\p{N}])(?:AB|OA|A|B|C|M|N|O)(?![\p{L}\p{N}])/gu,s=>[...s].map(x=>({A:'a',B:'bê',C:'xê',M:'em',N:'en',O:'o'}[x])).join(' '));
 text=text.replace(/(\d)C(?=\d)/g,'$1 xê ').replace(/\d+/g,s=>vietnameseNumber(Number(s)));
 return text.replace(/\s+/g,' ').replace(/\s+([,.;?!])/g,'$1').trim();
}
function questionSpeech(q){
 if(!q||typeof q.q!=='string')return '';
 let text=q.q;
 if(q.kind==='twoStep')text+=' Bước 1: '+q.first+' Bước 2: '+q.second;
 if(q.kind==='choice'&&q.options?.length)text+=' Các lựa chọn: '+q.options.join('; ')+'.';
 return vietnameseMathText(text);
}
function createVietnameseReader(env,onUpdate=()=>{}){
 let active=null,token=0,notice='';
 const synth=()=>env?.speechSynthesis;
 const supported=()=>!!synth()&&typeof env.SpeechSynthesisUtterance==='function'&&typeof synth().getVoices==='function';
 function voice(){try{return supported()?selectVietnameseVoice(Array.from(synth().getVoices()||[])):null}catch{return null}}
 function status(){if(notice)return notice;if(active)return 'Đang đọc bằng giọng tiếng Việt…';if(!supported())return 'Trình duyệt chưa hỗ trợ chức năng đọc. Em vẫn có thể học bằng chữ.';return voice()?'Giọng đọc tiếng Việt đã sẵn sàng.':'Chưa tìm thấy giọng tiếng Việt. Hãy bật hoặc cài giọng tiếng Việt trên thiết bị, rồi thử lại.'}
 function update(){try{onUpdate(status(),!!active)}catch{}}
 function stop(){token++;const old=active;active=null;notice='';if(old){try{synth().cancel()}catch{}}update()}
 function speak(text){
  stop();
  const v=voice();
  if(!v){notice=status();update();return false}
  const trimmed=String(text??'').trim();if(!trimmed){update();return false}
  let u;const current=++token;
  try{
   u=new env.SpeechSynthesisUtterance(trimmed);
   // Never call speak without a specific verified Vietnamese voice.
   u.voice=v;u.lang=v.lang.replace('_','-');u.rate=0.85;u.pitch=1;u.volume=1;
   if(!isVietnameseVoice(u.voice)){notice='Không thể chọn giọng tiếng Việt. Không sử dụng giọng khác.';update();return false}
   active=u;notice='';update();
   u.onend=()=>{if(current!==token)return;active=null;notice='';update()};
   u.onerror=()=>{if(current!==token)return;active=null;notice='Không đọc được bằng giọng tiếng Việt trên thiết bị này. Hãy kiểm tra cài đặt và thử lại.';update()};
   synth().speak(u);return true;
  }catch{if(current===token){active=null;notice='Không đọc được bằng giọng tiếng Việt. Không sử dụng giọng khác.';update()}return false}
 }
 try{synth()?.addEventListener?.('voiceschanged',()=>{if(!active){notice='';update()}})}catch{}
 return {speak,stop,status,refresh:()=>{if(!active)notice='';update()},isReading:()=>!!active};
}
