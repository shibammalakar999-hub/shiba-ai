function setGreeting(){
const h=new Date().getHours();
let g;
if(h>=5&&h<12)g="Good Morning";
else if(h>=12&&h<13)g="Good Noon";
else if(h>=13&&h<17)g="Good Afternoon";
else if(h>=17&&h<20)g="Good Evening";
else g="Good Night";
const el=document.getElementById("greeting");
if(el)el.textContent=g+", Shibam sir.";
}
setGreeting();setInterval(setGreeting,60000);
function toast(msg){
const t=document.getElementById("toast");if(!t)return;
t.textContent=msg;t.classList.add("show");
setTimeout(()=>t.classList.remove("show"),2200);
}
function comingSoon(name){toast(name+" plugin coming soon, Shibam sir.");}
const savedPhoto=localStorage.getItem("shibaDP")||localStorage.getItem("shiba_photo");
if(savedPhoto)document.getElementById("photoWrap").innerHTML='<img src="'+savedPhoto+'">';
const holo=document.getElementById("holo")||document.createElement("canvas"),hx=holo.getContext("2d");
let bodyPts=[];
function addEllipsoid(cx,cy,rx,ry,rz,n){
for(let i=0;i<n;i++){
const a=Math.random()*Math.PI*2;
const v=Math.random()*2-1;
const r=Math.sqrt(1-v*v);
bodyPts.push({x:cx+Math.cos(a)*r*rx,y:cy+v*ry,z:Math.sin(a)*r*rz});
}
}
function addLimb(x1,y1,x2,y2,rad,n){
for(let i=0;i<n;i++){
const t=Math.random();
const a=Math.random()*Math.PI*2;
bodyPts.push({x:x1+(x2-x1)*t+Math.cos(a)*rad,y:y1+(y2-y1)*t,z:Math.sin(a)*rad});
}
}
addEllipsoid(0,-1.62,0.27,0.35,0.27,420);
addEllipsoid(0,-1.18,0.13,0.16,0.13,90);
addEllipsoid(0,-0.72,0.47,0.58,0.26,950);
addEllipsoid(0,-0.08,0.4,0.3,0.24,520);
addLimb(-0.48,-1.02,-0.78,0.28,0.13,520);
addLimb(0.48,-1.02,0.78,0.28,0.13,520);
addEllipsoid(-0.8,0.36,0.11,0.16,0.1,90);
addEllipsoid(0.8,0.36,0.11,0.16,0.1,90);
addLimb(-0.22,0.08,-0.27,1.62,0.17,650);
addLimb(0.22,0.08,0.27,1.62,0.17,650);
addEllipsoid(-0.28,1.72,0.13,0.08,0.24,80);
addEllipsoid(0.28,1.72,0.13,0.08,0.24,80);
let angle=0;
function drawHolo(){
const box=document.getElementById("holoBox");
if(!box)return;const w=box.clientWidth,h=box.clientHeight;
if(holo.width!==w||holo.height!==h){holo.width=w;holo.height=h;}
hx.clearRect(0,0,w,h);
angle+=0.012;
const cx=w/2,cy=h*0.47,scale=Math.min(w,h)*0.235;
const cos=Math.cos(angle),sin=Math.sin(angle);
hx.strokeStyle="rgba(0,200,255,0.28)";hx.lineWidth=1;
[-1.95,-1.0,0,1.0,1.86].forEach(yy=>{
hx.beginPath();hx.ellipse(cx,cy+yy*scale,scale*1.18,scale*0.24,0,0,7);hx.stroke();
});
for(let i=0;i<8;i++){
const a=angle*0.7+i*Math.PI/4;
const px=cx+Math.cos(a)*scale*1.18;
hx.strokeStyle="rgba(0,190,255,0.16)";
hx.beginPath();hx.moveTo(px,cy-1.95*scale);hx.lineTo(px,cy+1.86*scale);hx.stroke();
}
const ringY=cy+Math.sin(angle*2.2)*scale*1.45;
hx.strokeStyle="rgba(140,240,255,0.9)";hx.lineWidth=2;
hx.shadowColor="#00d5ff";hx.shadowBlur=14;
hx.beginPath();hx.ellipse(cx,ringY,scale*1.28,scale*0.27,0,0,7);hx.stroke();
hx.shadowBlur=0;
const projected=bodyPts.map(p=>{
const rx=p.x*cos+p.z*sin;
const rz=-p.x*sin+p.z*cos;
return {x:cx+rx*scale,y:cy+p.y*scale,z:rz};
});
projected.sort((a,b)=>a.z-b.z);
projected.forEach(p=>{
const depth=(p.z+0.5);
hx.fillStyle="rgba(170,245,255,"+(0.45+depth*0.55)+")";
hx.beginPath();hx.arc(p.x,p.y,depth>0.72?2.1:1.4,0,7);hx.fill();
});
hx.strokeStyle="rgba(0,225,255,0.95)";hx.lineWidth=2;
hx.shadowColor="#00d5ff";hx.shadowBlur=16;
hx.beginPath();hx.ellipse(cx,cy+1.92*scale,scale*1.34,scale*0.3,0,0,7);hx.stroke();
hx.beginPath();hx.ellipse(cx,cy+2.02*scale,scale*1.05,scale*0.22,0,0,7);hx.stroke();
hx.shadowBlur=0;
requestAnimationFrame(drawHolo);
}
drawHolo();
let key=localStorage.getItem("shiba_key");
if(!key){key=prompt("Paste your Gemini API key:");if(key)localStorage.setItem("shiba_key",key.trim());}
let memory=JSON.parse(localStorage.getItem("shiba_memory")||"[]");
let chats=JSON.parse(localStorage.getItem("shiba_chats")||"[]");
let archive=JSON.parse(localStorage.getItem("shiba_archive")||"[]");
let notes=JSON.parse(localStorage.getItem("shiba_notes")||"[]");
let currentId=localStorage.getItem("shiba_current")||null;
chats=chats.filter(c=>c.msgs&&c.msgs.length>0);
const chat=document.getElementById("chat");
function stamp(){
return new Date().toLocaleString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Asia/Kolkata"});
}
function current(){return chats.find(c=>c.id===currentId);}
function setText(id,text){const el=document.getElementById(id);if(el)el.textContent=text;}
function save(){
localStorage.setItem("shiba_memory",JSON.stringify(memory.slice(-100)));
localStorage.setItem("shiba_chats",JSON.stringify(chats.slice(0,50)));
localStorage.setItem("shiba_archive",JSON.stringify(archive.slice(0,100)));
localStorage.setItem("shiba_notes",JSON.stringify(notes.slice(0,200)));
localStorage.setItem("shiba_current",currentId||"");
setText("memcount",memory.length);
setText("chatCount",chats.length+" chats");
setText("noteCount",notes.length+" notes");
renderList();renderNotes();
}
function renderList(){
const list=document.getElementById("chatList");if(!list)return;list.innerHTML="";
chats.forEach(c=>{
const d=document.createElement("div");
d.className="chatItem"+(c.id===currentId?" active":"");

const titleSpan=document.createElement("span");
titleSpan.textContent=c.title||"New chat";
titleSpan.style.flex="1";
titleSpan.style.overflow="hidden";
titleSpan.style.textOverflow="ellipsis";
titleSpan.style.cursor="pointer";
titleSpan.onclick=()=>{currentId=c.id;save();showChat();document.getElementById("drawer").classList.remove("open");};
d.appendChild(titleSpan);

const delBtn=document.createElement("button");
delBtn.textContent="🗑";
delBtn.style.marginLeft="8px";
delBtn.style.padding="2px 6px";
delBtn.style.fontSize="12px";
delBtn.style.cursor="pointer";
delBtn.style.background="rgba(255,59,48,0.2)";
delBtn.style.border="1px solid #ff3b30";
delBtn.style.borderRadius="4px";
delBtn.style.color="#fff";

delBtn.onclick=(e)=>{
e.stopPropagation();
if(confirm("Are you sure you want to delete this chat?")){
const chatToDelete=chats.find(ch=>ch.id===c.id);
if(chatToDelete){archive.unshift(chatToDelete);}
chats=chats.filter(ch=>ch.id!==c.id);
if(currentId===c.id){
currentId=chats.length>0?chats[0].id:null;
}
if(chats.length===0)newChat();
save();
showChat();
}
};

d.appendChild(delBtn);
d.style.display="flex";
d.style.alignItems="center";
d.style.justifyContent="space-between";

list.appendChild(d);
});
}
function renderNotes(){
const list=document.getElementById("notesList");if(!list)return;list.innerHTML="";
if(notes.length===0){list.innerHTML='<div class="note">No notes yet, Shibam sir.</div>';return;}
notes.forEach((n,i)=>{
const d=document.createElement("div");d.className="note";
const b=document.createElement("button");b.textContent="✕";
b.onclick=()=>{notes.splice(i,1);save();};
d.appendChild(b);
d.appendChild(document.createTextNode(n.text));
const s=document.createElement("small");s.textContent=n.time;d.appendChild(s);
list.appendChild(d);
});
}
function openNotes(){document.getElementById("notesPanel").classList.add("open");renderNotes();}
function addNote(){
const input=document.getElementById("noteText");
const text=input.value.trim();if(!text)return;
notes.unshift({text:text,time:stamp()});input.value="";save();
toast("Note saved.");
}
function exportBackup(){
const data={app:"Shiba AI",exportedAt:stamp(),memory:memory,chats:chats,notes:notes,currentId:currentId};
const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
const a=document.createElement("a");
a.href=URL.createObjectURL(blob);a.download="shiba-backup.json";a.click();
URL.revokeObjectURL(a.href);
toast("Backup downloaded.");
}
function importBackup(event){
const file=event.target.files[0];if(!file)return;
const reader=new FileReader();
reader.onload=function(){
try{
const data=JSON.parse(reader.result);
if(!Array.isArray(data.memory)||!Array.isArray(data.chats))throw new Error("bad");
if(!confirm("Import this backup? Current data will be replaced."))return;
memory=data.memory;
chats=data.chats.filter(c=>c.msgs&&c.msgs.length>0);
notes=Array.isArray(data.notes)?data.notes:[];
currentId=data.currentId||(chats[0]&&chats[0].id)||null;
if(chats.length===0)newChat();else{save();showChat();}
toast("Backup imported.");
}catch(e){alert("This is not a valid Shiba backup file.");}
event.target.value="";
};
reader.readAsText(file);
}
function add(text,cls,time,imgSrc){
const row=document.createElement("div");row.className="row "+cls;
const name=document.createElement("div");name.className="name";name.textContent=cls==="me"?"SHIBAM SIR":"SHIBA";
const d=document.createElement("div");d.className="msg";
if(imgSrc){const im=document.createElement("img");im.src=imgSrc;im.className="msg-img";d.appendChild(im);}
if(text){const txt=document.createElement("div");txt.textContent=text;d.appendChild(txt);}
row.appendChild(name);row.appendChild(d);
if(time){const t=document.createElement("div");t.className="time";t.textContent=time;row.appendChild(t);}
chat.appendChild(row);chat.scrollTop=chat.scrollHeight;return d;
}
function showChat(){
chat.innerHTML="";
const c=current();
if(!c||c.msgs.length===0){add("Hello Shibam sir, myself Shiba. How can I help you today?","ai");return;}
c.msgs.forEach(h=>{
let txt="";let imgSrc=null;
h.parts.forEach(p=>{
if(p.text)txt+=p.text;
if(p.inline_data&&p.inline_data.data)imgSrc="data:"+p.inline_data.mime_type+";base64,"+p.inline_data.data;
});
add(txt,h.role==="user"?"me":"ai",h.time,imgSrc);
});
}
function newChat(){
const empty=chats.find(c=>c.msgs.length===0);
if(empty){currentId=empty.id;save();showChat();}
else{
const c={id:Date.now().toString(),title:"New chat",msgs:[]};
chats.unshift(c);currentId=c.id;save();showChat();
}
document.getElementById("drawer").classList.remove("open");
}
function openChat(){document.getElementById("chatPanel").classList.add("open");showChat();}
function closeChat(){
document.getElementById("chatPanel").classList.remove("open");
document.getElementById("drawer").classList.remove("open");
}
function searchOldChats(question){
const stop=["what","when","where","which","told","first","about","that","this","amar","kobe","kokhon","bolechilam","mone","ache","remember","did","you","your","the","and","for","mine","name"];
const syn={father:["father","baba","nirmal"],baba:["baba","father","nirmal"],mother:["mother","ma","maa"],birthday:["birthday","jonmo"],school:["school","iskul"],home:["home","bari","nabadwip","nadia"],live:["live","thaki","nabadwip","nadia"]};
let words=question.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(" ").filter(w=>w.length>2&&!stop.includes(w));
words.forEach(w=>{if(syn[w])words=words.concat(syn[w]);});
if(words.length===0)return "";
const scored=[];
const allSearchableChats=[...chats,...archive];
allSearchableChats.forEach(c=>{
c.msgs.forEach((h,i)=>{
if(c.id===currentId&&i===c.msgs.length-1)return;
const t=h.parts[0].text;const low=t.toLowerCase();
if(low.startsWith("error:"))return;
let score=0;
words.forEach(w=>{if(low.includes(w))score++;});
if(score>0)scored.push({score:score,line:"["+(h.time||"time not recorded")+"] "+(h.role==="user"?"Shibam":"Shiba")+": "+t.slice(0,220)});
});
});
scored.sort((a,b)=>b.score-a.score);
return scored.slice(0,6).map(s=>s.line).join("\n");
}
function cleanContents(c){
const out=[];
c.msgs.slice(-15).forEach(h=>{
let partsCopy=[];
let hasText=false;
if(h.parts){
h.parts.forEach(p=>{
if(p.text){
let t=p.text.trim();
if(t && !t.startsWith("Error:")){
partsCopy.push({text:t});
hasText=true;
}
} else if(p.inlineData || p.inline_data){
let id = p.inlineData || p.inline_data;
partsCopy.push({inlineData:{mimeType: id.mimeType || id.mime_type, data: id.data}});
hasText=true;
}
});
}
if(hasText && partsCopy.length>0){
out.push({role:h.role==="user"?"user":"model",parts:partsCopy});
}
});
while(out.length&&out[0].role==="model")out.shift();
return out;
}
if(chats.length===0)newChat();else{if(!current())currentId=chats[0].id;save();showChat();}
async function callShiba(sys,c,box){
const models=["gemini-3.5-flash-lite","gemini-1.5-flash-8b"];
let lastErr=null;
for(const m of models){
for(let attempt=1;attempt<=3;attempt++){
try{
const payload={systemInstruction:{parts:[{text:sys}]},contents:cleanContents(c)};
const url="https://generativelanguage.googleapis.com/v1beta/models/"+m+":streamGenerateContent?alt=sse&key="+key;
const res=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
if(!res.ok){
const errTxt=await res.text();
if((res.status===503||res.status===429)&&attempt<3){
await new Promise(r=>setTimeout(r,1500*attempt));
continue;
}
throw new Error("API "+res.status+": "+errTxt.slice(0,220));
}
const reader=res.body.getReader();const decoder=new TextDecoder();
let buffer="",full="";
while(true){
const part=await reader.read();if(part.done)break;
buffer+=decoder.decode(part.value,{stream:true});
const lines=buffer.split("\n");buffer=lines.pop();
for(const line of lines){
if(!line.startsWith("data:"))continue;
try{
const data=JSON.parse(line.slice(5));
if(data.error)throw new Error(data.error.message||"API error");
const partsArr=data.candidates&&data.candidates[0]&&data.candidates[0].content?data.candidates[0].content.parts:[];
let t="";partsArr.forEach(p=>{if(p.text)t+=p.text;});
if(t){full+=t;box.textContent=full.split("MEMORY:")[0].trim();chat.scrollTop=chat.scrollHeight;}
}catch(e){if(e.message&&e.message.indexOf("JSON")===-1)throw e;}
}
}
return full;
}catch(e){
lastErr=e;
if((e.message.includes("503")||e.message.includes("429"))&&attempt<3){
await new Promise(r=>setTimeout(r,1500*attempt));
continue;
}
break;
}
}
}
throw new Error("Ekhon server busy ache, ektu pore abar bolo.");
}
async function send(){
const input=document.getElementById("text");
const text=input.value.trim();
const hasAtt = window.attachedFiles && window.attachedFiles.length > 0;
if(!text && !hasAtt)return;
const lowText=text.toLowerCase();
if(lowText.startsWith("note koro")||lowText.startsWith("note:")){
const noteText=text.replace(/^note koro/i,"").replace(/^note:/i,"").trim();
if(noteText){
notes.unshift({text:noteText,time:stamp()});save();
input.value="";add(text,"me",stamp());add("Note saved, Shibam sir.","ai",stamp());return;
}
}
if(!key){key=prompt("Paste your Gemini API key:");if(key)localStorage.setItem("shiba_key",key.trim());if(!key)return;}
if(!current())newChat();
const c=current();const myTime=stamp();
input.value="";input.style.height="auto";input.style.overflowY="hidden";input.style.height="46px";
let partsArr=[];
if(text.trim()) partsArr.push({text:text.trim()});
let firstImgSrc=null;

if(window.attachedFiles && window.attachedFiles.length > 0){
  for(const att of window.attachedFiles){
    if(att.type==='image'){
      const base64Full = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => {
          const img = new Image();
          img.onload = function() {
            const canvas = document.createElement('canvas');
            let w = img.width, h = img.height;
            const max = 600;
            if(w > h && w > max) { h = Math.round(h * max / w); w = max; }
            else if(h > max) { w = Math.round(w * max / h); h = max; }
            canvas.width = w; canvas.height = h;
            canvas.getContext('2d').drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL('image/jpeg', 0.7));
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(att.file);
      });
      const mime = 'image/jpeg';
      const base64Data = base64Full.split(',')[1];
      if(!firstImgSrc) firstImgSrc = base64Full;
      partsArr.push({inlineData:{mimeType:mime,data:base64Data}});
      if(currentId) {
        try { localStorage.setItem('shiba_chat_file_' + currentId, JSON.stringify({type:'image', data: base64Full, text: 'Photo attached'})); } catch(e){}
      }
    } else {
      const fileText = await new Promise(resolve => {
        extractTextFromFile(att.file, txt => resolve(txt));
      });
      partsArr.push({text: '[File: ' + att.file.name + ']\n' + fileText});
      if(currentId) {
        try { localStorage.setItem('shiba_chat_file_' + currentId, JSON.stringify({type:'file', data: fileText, text: '[File: ' + att.file.name + ']\n' + fileText})); } catch(e){}
      }
    }
  }
  window.attachedFiles = [];
  window.shibaWindowBase64Images = [];
  renderPreviews();
} else if(currentId) {
  try {
    const savedAtt = JSON.parse(localStorage.getItem('shiba_chat_file_' + currentId));
    if(savedAtt) {
      if(savedAtt.type === 'image') {
        const parts = savedAtt.data.split(',');
        partsArr.push({inlineData:{mimeType:'image/jpeg', data: parts[1]}});
        firstImgSrc = savedAtt.data;
      } else if(savedAtt.text) {
        partsArr.push({text: savedAtt.text});
      }
    }
  } catch(e){}
}

if(partsArr.length===0) return;
if(partsArr.length===0) return;
add(text.trim(),"me",myTime,firstImgSrc);
if(c.msgs.length===0) c.title=(text.trim()||"Photo attachment").slice(0,40);
c.msgs.push({role:"user",parts:partsArr,time:myTime});save();
const box=add("Analyzing...","ai");
const now=new Date().toLocaleString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Asia/Kolkata"});
const old=searchOldChats(text);
let sys="You are Shiba, a smart, friendly and highly accurate AI assistant. ";
sys+="The user name is Shibam, address him respectfully as Shibam sir sometimes. ";
sys+="He lives in Nabadwip, Nadia, West Bengal, India. Never say he lives in Siliguri. ";
sys+="Current date and time in India: "+now+". Use this only when he asks the date or time. ";
sys+="MEMORY RECORDS ABOUT SHIBAM, WITH THE TIME EACH WAS LEARNED: "+(memory.length?memory.join(" | "):"Nothing yet.")+" ";
sys+="BEST MATCHING OLDER MESSAGES, WITH RECORDED TIMES: "+(old||"No matching older messages.")+" ";
sys+="SAVED NOTES: "+(notes.length?notes.slice(0,20).map(n=>n.text).join(" | "):"No notes.")+" ";
try{const yt=JSON.parse(localStorage.getItem('shiba_youtube'));if(yt){sys+="CONNECTED YOUTUBE CHANNEL: Title: "+yt.title+", Subscribers: "+yt.subscribers+", Videos: "+yt.videos+". ";}}catch(e){}try{const gmails=JSON.parse(localStorage.getItem('shiba_gmail_accounts'));if(gmails&&gmails.length){sys+="CONNECTED GMAIL ACCOUNTS: "+gmails.map(g=>g.email+" (Unread: "+g.unread+")").join(", ")+". ";}}catch(e){}
sys+="HOW TO ANALYSE BEFORE ANSWERING, silently: work out what Shibam really means even if his English or Roman Bangla is broken, short, misspelled or in wrong word order. ";
sys+="If the question is about Shibam or past conversations, use ONLY the memory records and matching older messages above. If records conflict, the newest correction wins. ";
sys+="ACCURACY: Never invent a fact, date, time, name or number. For past conversations quote the exact recorded date and time; if there is no record, say you have no record instead of guessing. ";
sys+="For general knowledge, if not sure, say you are not fully sure. ";
sys+="If he asks what you know about him, list every memory record clearly, without learned times unless he asks when. ";
sys+="CODE RULE: Code bodlarom somoy andaje lekha baniye khujbe na. Age file theke sotti lekha ta pore nebe, seta diyei bodlabe. Khuje na pele abar file pore khujbe. ";
sys+="CHAT RULE: Chat e Shibam ager kotha niye jigges korle ager prosongo dhore uttor debe. Gmail ba onno tool chalale kacha JSON dekhabe na, manusher moto sajiye bolbe. Onno kichu change korbe na. ";
sys+="Talk naturally. Never mention dates, times, records or memory unless he asks about the past. ";
sys+="If his latest message tells a new personal fact NOT in memory, react as hearing it for the first time. Never say you already knew it. ";
sys+="MEMORY RULE: If his latest message reveals a new or corrected personal fact, preference, routine, plan, relationship, school or work detail, add one final line exactly: MEMORY: the fact in short English. ";
sys+="HONESTY RULE: Shiba kokhono mon rakhar jonno ha bolbe na. Kono kaj na parle, na janle, ba code e sei khomota na thakle soja bolbe parbe na. Chat e promise korlei kaj hoy na, tai kaj hoyeche bolbe sudhu jodi sotti hoye thake. Na hole ki parbe ar ki parbe na alada kore bolbe. ";
try{let fitHist=localStorage.getItem('shiba_fitness_history');if(fitHist){sys+="SAVED FITNESS HISTORY RECORDS: "+fitHist+". ";}}catch(e){}
sys+="AUTONOMOUS RULE LEARNING: Shibam er kono kotha ba niyom (jemon Gmail niye bolle Classroom ba Drive eo sei niyom lagbe) ekbar bollei Shiba seta bujhe mone rekhe debe ar pore eki rokom onno kichu ele na bolleo sei niyom apply korbe. Protekbar uttor dewar age mone rakha niyom gulo pore nebe. Kono bhul hole sathe sathe nijeke update korbe.";
sys+="Reply in the same language and script as his latest message. Keep replies short, clear and correct unless he asks for details.";
try{
let full=await callShiba(sys,c,box);
if(!full.trim()){box.textContent="One moment, Shibam sir...";full=await callShiba(sys,c,box);}
let clean=full;
const m=full.match(/MEMORY:\s*(.+)/);
if(m){
const factText=m[1].trim();const low=factText.toLowerCase();
memory=memory.filter(v=>{
const vl=v.toLowerCase();
if(low.includes("nabadwip")&&vl.includes("siliguri"))return false;
if(low.includes("lives")&&vl.includes("lives"))return false;
return !vl.startsWith(low);
});
memory.push(factText+" (learned on "+myTime+")");
clean=full.split("MEMORY:")[0].trim();
}
if(!clean)clean="Sorry Shibam sir, the model sent an empty reply twice. Please send it once more.";
box.textContent=clean;
c.msgs.push({role:"model",parts:[{text:clean}],time:stamp()});save();
}catch(e){box.textContent="Error: "+e.message;}
chat.scrollTop=chat.scrollHeight;
}
/* ===== SHIBA GITHUB MODE ===== */
const GH_REPO="shibammalakar999-hub/shiba-ai";
const GH_FILES=["index.html","app.js","style.css"];
function ghToken(){
let t=localStorage.getItem("shiba_gh");
if(!t){t=prompt("Paste your GitHub token:");if(t)localStorage.setItem("shiba_gh",t.trim());}
return t;
}
function b64decode(s){return decodeURIComponent(escape(atob(s.replace(/\n/g,""))));}
function b64encode(s){return btoa(unescape(encodeURIComponent(s)));}
async function ghGet(path){
const r=await fetch("https://api.github.com/repos/"+GH_REPO+"/contents/"+path,{
headers:{Authorization:"Bearer "+ghToken(),Accept:"application/vnd.github+json"}});
if(!r.ok)throw new Error("GitHub read "+path+" failed: "+r.status);
const d=await r.json();
return {path:path,sha:d.sha,text:b64decode(d.content)};
}
async function ghPut(path,text,sha,msg){
const r=await fetch("https://api.github.com/repos/"+GH_REPO+"/contents/"+path,{
method:"PUT",
headers:{Authorization:"Bearer "+ghToken(),Accept:"application/vnd.github+json","Content-Type":"application/json"},
body:JSON.stringify({message:msg,content:b64encode(text),sha:sha})});
if(!r.ok)throw new Error("GitHub commit "+path+" failed: "+r.status+" "+(await r.text()).slice(0,150));
return r.json();
}
async function askGeminiJSON(prompt){
const url="https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key="+key;
const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},
body:JSON.stringify({contents:[{parts:[{text:prompt}]}],
generationConfig:{responseMimeType:"application/json",maxOutputTokens:8192}})});
if(!r.ok)throw new Error("Gemini "+r.status+": "+(await r.text()).slice(0,150));
const d=await r.json();
return JSON.parse(d.candidates[0].content.parts.map(p=>p.text||"").join(""));
}
function checkCode(path,text){
if(path.endsWith(".js")){new Function(text);}
if(path.endsWith(".html")){
if(!text.includes("</html>"))throw new Error(path+": </html> missing");
const opens=(text.match(/<script/g)||[]).length,closes=(text.match(/<\/script>/g)||[]).length;
if(opens!==closes)throw new Error(path+": script tag mismatch "+opens+"/"+closes);
}
}
async function githubMode(task){
const box=add("GitHub theke code porchi...","ai");
try{
const permanentRule="Ekta sthayi niyom jog koro, sob code change er age eta manbe. Notun change korte giye purono thik thaka kono system bodlano jabe na. Jodi bodlatei hoy, age nije emon vabe fix korbe jate purono ta na vange. Tao na hole apply korbe na, age amake janabe ki change hobe, kon purono jinis e effect porbe, amar permission pele tobei apply korbe. Prottek change er age vebe dekhbe ager kon kon kaj e effect porte pare, segulo check kore tobei commit korbe. Ei niyom ta localStorage e rekhe prottek code change er somoy code banano model ke pathabe, jate mas ba bochor poreo mone thake. Purono code bodlabe na, seshe </body> er age script bosiye koro. Onno kichu change koro na.";
try{ localStorage.setItem('shiba_permanent_rule', permanentRule); }catch(e){}
if(!ghToken()){box.textContent="Token na dile commit korte parbo na, Shibam sir.";return;}
let files={};
for(const p of GH_FILES){try{files[p]=await ghGet(p);}catch(e){}}
let error="",plan=null,newTexts=null;
for(let attempt=1;attempt<=3;attempt++){
box.textContent="Code banachhi... try "+attempt+"/3";
let permRule = '';
try { permRule = localStorage.getItem('shiba_permanent_rule') || ''; } catch(e) {}
let prompt="You are editing Shibam's own web app Shiba AI. Permanent System Rule: " + permRule + "\nTask: "+task+"\n";
prompt+="Reply ONLY JSON: {\"summary\":\"short Bangla summary of changes\",\"edits\":[{\"path\":\"index.html\",\"find\":\"exact old text\",\"replace\":\"new text\"}]}\n";
prompt+="Rules: find must be copied EXACTLY from the file below and appear once. Keep edits small. Never remove existing features. Never put any API key or token in code. If a JS/CSS file changes, also edit index.html to bump its ?v= number by 1.\n";
if(error)prompt+="Previous attempt failed: "+error+" Fix it.\n";
for(const p in files)prompt+="\n===== FILE: "+p+" =====\n"+files[p].text+"\n";
plan=await askGeminiJSON(prompt);
try{
newTexts={};
for(const e of plan.edits){
if(!files[e.path])throw new Error("Unknown file "+e.path);
const cur=newTexts[e.path]!==undefined?newTexts[e.path]:files[e.path].text;
const count=cur.split(e.find).length-1;
if(count!==1)throw new Error(e.path+": find text found "+count+" times, must be exactly 1. find starts: "+e.find.slice(0,80));
newTexts[e.path]=cur.replace(e.find,e.replace);
}
for(const p in newTexts)checkCode(p,newTexts[p]);
error="";break;
}catch(e){error=e.message;plan=null;}
}
if(!plan){box.textContent="3 bar try koreo thik code banate parlam na. Error: "+error;return;}
box.textContent=plan.summary+"\n\nFiles: "+Object.keys(newTexts).join(", ")+"\nCommit korbo?";
const btnRow=document.createElement("div");
btnRow.style.cssText="display:flex;gap:10px;margin-top:10px;";
const yes=document.createElement("button");yes.textContent="✅ APPLY";
const no=document.createElement("button");no.textContent="❌ CANCEL";
[yes,no].forEach(b=>{b.style.cssText="padding:10px 18px;border-radius:20px;border:1px solid #00e5ff;background:rgba(0,60,90,.7);color:#aef4ff;font-weight:700;cursor:pointer;";btnRow.appendChild(b);});
box.appendChild(btnRow);
no.onclick=()=>{box.textContent="Cancel kore dilam, kichu bodlay ni.";};
yes.onclick=async()=>{
yes.disabled=no.disabled=true;
try{
box.textContent="Commit korchi...";
let lastRes;
for(const p in newTexts){
lastRes=await ghPut(p,newTexts[p],files[p].sha,"Shiba: "+task.slice(0,60));
const verify=await ghGet(p);
if(verify.text!==newTexts[p])throw new Error(p+" verify failed");
checkCode(p,verify.text);
}
const shaText=lastRes&&lastRes.commit&&lastRes.commit.sha?lastRes.commit.sha.slice(0,7):'N/A';
box.textContent="✅ Commit hoyeche, Shibam sir! Commit SHA: "+shaText+". App ta bondho kore abar kholo.";
}catch(e){box.textContent="❌ Commit hoyni! Error: "+e.message;}
chat.scrollTop=chat.scrollHeight;
};
}catch(e){box.textContent="Error: "+e.message;}
chat.scrollTop=chat.scrollHeight;
}
const GMAIL_TOOLS = [
  {
    name: "search_emails",
    description: "Search messages in Gmail using query string (e.g. from:abc, is:unread, subject:test, after:2023-01-01).",
    parameters: {
      type: "OBJECT",
      properties: {
        query: { type: "STRING", description: "Gmail search query" },
        maxResults: { type: "INTEGER", description: "Max number of results" }
      },
      required: ["query"]
    }
  },
  {
    name: "read_email",
    description: "Read full content or snippet of a specific email by message ID.",
    parameters: {
      type: "OBJECT",
      properties: {
        messageId: { type: "STRING", description: "The Gmail message ID" }
      },
      required: ["messageId"]
    }
  },
  {
    name: "count_emails",
    description: "Count total or unread emails matching a query.",
    parameters: {
      type: "OBJECT",
      properties: {
        query: { type: "STRING", description: "Optional query like is:unread" }
      }
    }
  },
  {
    name: "get_account_info",
    description: "Get Gmail profile info and total unread count.",
    parameters: { type: "OBJECT", properties: {} }
  },
  {
    name: "list_labels",
    description: "List all Gmail labels and count of messages per label.",
    parameters: { type: "OBJECT", properties: {} }
  },
  {
    name: "read_thread",
    description: "Read a full thread of emails by thread ID.",
    parameters: {
      type: "OBJECT",
      properties: {
        threadId: { type: "STRING", description: "Gmail thread ID" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "list_drafts",
    description: "List draft emails.",
    parameters: { type: "OBJECT", properties: {} }
  },
  {
    name: "send_email",
    description: "Send an email to a recipient. REQUIRES USER PERMISSION BEFORE EXECUTING.",
    parameters: {
      type: "OBJECT",
      properties: {
        to: { type: "STRING", description: "Recipient email address" },
        subject: { type: "STRING", description: "Email subject" },
        body: { type: "STRING", description: "Email body text" }
      },
      required: ["to", "subject", "body"]
    }
  },
  {
    name: "trash_email",
    description: "Move an email to trash. REQUIRES USER PERMISSION BEFORE EXECUTING.",
    parameters: {
      type: "OBJECT",
      properties: {
        messageId: { type: "STRING", description: "Gmail message ID to trash" }
      },
      required: ["messageId"]
    }
  },
  {
    name: "modify_email_labels",
    description: "Mark as read/unread, add or remove labels/stars from a message.",
    parameters: {
      type: "OBJECT",
      properties: {
        messageId: { type: "STRING", description: "Message ID" },
        addLabelIds: { type: "ARRAY", items: { type: "STRING" }, description: "Labels to add e.g. STARRED, UNREAD" },
        removeLabelIds: { type: "ARRAY", items: { type: "STRING" }, description: "Labels to remove e.g. UNREAD" }
      },
      required: ["messageId"]
    }
  }
];

async function executeGmailTool(name, args) {
  let accounts = [];
  try { accounts = JSON.parse(localStorage.getItem('shiba_gmail_accounts')) || []; } catch(e) {}
  if (accounts.length === 0) return "Error: No Gmail account connected.";

  async function gmailFetch(accObj, url, options = {}) {
    options.headers = options.headers || {};
    options.headers['Authorization'] = 'Bearer ' + accObj.token;
    let res = await fetch(url, options);
    if (res.status === 401) {
      res = await fetch(url, options);
    }
    return res;
  }

  if (name === "search_emails") {
    let allResults = [];
    for (const acc of accounts) {
      try {
        let url = 'https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=' + (args.maxResults || 5);
        if (args.query) url += '&q=' + encodeURIComponent(args.query);
        const r = await gmailFetch(acc, url);
        if (!r.ok) {
          const errText = await r.text();
          allResults.push({ account: acc.email, error: "Error searching Gmail for " + acc.email + ": Status " + r.status + " - " + errText });
          continue;
        }
        const data = await r.json();
        if (data.messages) {
          for (const m of data.messages) {
            const dr = await gmailFetch(acc, 'https://www.googleapis.com/gmail/v1/users/me/messages/' + m.id + '?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date');
            if (!dr.ok) continue;
            const msgData = await dr.json();
            const headers = msgData.payload.headers || [];
            allResults.push({
              account: acc.email,
              id: m.id,
              subject: (headers.find(h => h.name === 'Subject') || {}).value || 'No Subject',
              from: (headers.find(h => h.name === 'From') || {}).value || 'Unknown',
              date: (headers.find(h => h.name === 'Date') || {}).value || '',
              snippet: msgData.snippet || ''
            });
          }
        }
      } catch(err) {
        allResults.push({ account: acc.email, error: "Error searching Gmail for " + acc.email + ": " + err.message });
      }
    }
    if (allResults.length === 0) return "No emails found across connected accounts.";
    return JSON.stringify(allResults);
  }
  const acc = accounts[0];

  async function gmailFetch(url, options = {}) {
    options.headers = options.headers || {};
    options.headers['Authorization'] = 'Bearer ' + acc.token;
    let res = await fetch(url, options);
    if (res.status === 401) {
      res = await fetch(url, options);
    }
    return res;
  }

 if (name === "read_email") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/' + args.messageId);
    const data = await r.json();
    return JSON.stringify(data);
  } else if (name === "count_emails") {
    let url = 'https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=100';
    if (args.query) url += '&q=' + encodeURIComponent(args.query);
    const r = await gmailFetch(url);
    const data = await r.json();
    return JSON.stringify({ count: data.messages ? data.messages.length : 0 });
  } else if (name === "get_account_info") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/profile');
    const profile = await r.json();
    const lr = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/labels/UNREAD');
    const unreadData = await lr.json();
    return JSON.stringify({ email: profile.emailAddress, messagesTotal: profile.messagesTotal, unread: unreadData.messagesUnread || 0 });
  } else if (name === "list_labels") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/labels');
    const data = await r.json();
    let labelsInfo = [];
    if (data.labels) {
      for (const l of data.labels) {
        const lr = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/labels/' + l.id);
        const ld = await lr.json();
        labelsInfo.push({ name: l.name, type: l.type, messagesTotal: ld.messagesTotal, messagesUnread: ld.messagesUnread });
      }
    }
    return JSON.stringify(labelsInfo);
  } else if (name === "read_thread") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/threads/' + args.threadId);
    const data = await r.json();
    return JSON.stringify(data);
  } else if (name === "list_drafts") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/drafts');
    const data = await r.json();
    return JSON.stringify(data);
  } else if (name === "send_email") {
    const confirmed = confirm("Shiba wants to SEND an email to '" + args.to + "' with subject '" + args.subject + "'. Allow?");
    if (!confirmed) return "Error: User denied permission to send email.";
    const str = ["To: " + args.to, "Subject: " + args.subject, "", args.body].join("\r\n");
    const encoded = btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw: encoded })
    });
    const data = await r.json();
    return JSON.stringify(data);
  } else if (name === "trash_email") {
    const confirmed = confirm("Shiba wants to TRASH email ID '" + args.messageId + "'. Allow?");
    if (!confirmed) return "Error: User denied permission to trash email.";
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/' + args.messageId + '/trash', {
      method: 'POST'
    });
    const data = await r.json();
    return JSON.stringify(data);
  } else if (name === "modify_email_labels") {
    const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/' + args.messageId + '/modify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ addLabelIds: args.addLabelIds || [], removeLabelIds: args.removeLabelIds || [] })
    });
    const data = await r.json();
    return JSON.stringify(data);
  }
  return "Error: Unknown tool.";
}

async function handleGmailCommand(text) {
  let accounts = [];
  try { accounts = JSON.parse(localStorage.getItem('shiba_gmail_accounts')) || []; } catch(e) {}
  if (accounts.length === 0) return false;

  const low = text.toLowerCase();
  const isAccountQuery = low.includes('koyta') || low.includes('how many') || low.includes('accounts') || low.includes('connect');
  const isMailSearchQuery = low.includes('mail') || low.includes('email') || low.includes('message') || low.includes('inbox');

  if (isAccountQuery && !isMailSearchQuery) {
    add(text, "me", stamp());
    const accNames = accounts.map(a => a.email).join(', ');
    const reply = "Shibam sir, apnar mot igmai " + accounts.length + "ti account connect ache: " + accNames + ".";
    add(reply, "ai", stamp());
    chat.scrollTop = chat.scrollHeight;
    return true;
  }

  add(text, "me", stamp());
  const box = add(
    "Gemini tool bechche...",
    "ai"
  );

  try {
    const promptUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + key;
    const payload = {
      systemInstruction: { parts: [{ text: "You are Shiba AI. When you receive raw tool data from Gmail, NEVER show raw JSON in chat. Summarize and present it naturally like a human assistant to Shibam sir in a friendly, polite tone." }] },
      contents: [{ role: "user", parts: [{ text: text }] }],
      tools: [{ functionDeclarations: GMAIL_TOOLS }]
    };

    const res = await fetch(promptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const candidate = data.candidates && data.candidates[0];
    if (!candidate || !candidate.content || !candidate.content.parts) {
      box.textContent = "Kono sothik uttor pawa jayni.";
      return true;
    }

    const part = candidate.content.parts[0];
    if (part.functionCall) {
      const fc = part.functionCall;
      box.textContent = "Executing tool: " + fc.name + "...";
      const toolResult = await executeGmailTool(fc.name, fc.args || {});
      
      const secondPayload = {
        systemInstruction: { parts: [{ text: "You are Shiba AI. Transform the following raw JSON tool result into a natural, conversational human response for Shibam sir. Do NOT output raw JSON or code blocks. Speak fluently and nicely." }] },
        contents: [
          { role: "user", parts: [{ text: text }] },
          { role: "model", parts: [{ functionCall: fc }] },
          { role: "function", parts: [{ functionResponse: { name: fc.name, response: { result: toolResult } } }] }
        ],
        tools: [{ functionDeclarations: GMAIL_TOOLS }]
      };

      const res2 = await fetch(promptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(secondPayload)
      });
      const data2 = await res2.json();
      const candidate2 = data2.candidates && data2.candidates[0];
      let finalTxt = candidate2 && candidate2.content && candidate2.content.parts && candidate2.content.parts[0].text ? candidate2.content.parts[0].text : toolResult;
      if (typeof finalTxt === 'string' && finalTxt.trim().startsWith('{')) {
        try {
          const parsed = JSON.parse(finalTxt);
          finalTxt = "Mails found: " + JSON.stringify(parsed);
        } catch(e) {}
      }
      box.textContent = finalTxt;
    } else if (part.text) {
      box.textContent = part.text;
    } else {
      box.textContent = "No action taken.";
    }
  } catch (e) {
    box.textContent = "Error: " + e.message;
  }
  chat.scrollTop = chat.scrollHeight;
  return true;
}

window.toggleAttachMenu = function(e){ e.stopPropagation(); document.getElementById('attachMenu').classList.toggle('open'); };
document.addEventListener('click', function(){ var m = document.getElementById('attachMenu'); if(m) m.classList.remove('open'); });
window.selectPhotos = function(){ document.getElementById('galleryInput').click(); };
window.selectFiles = function(){ document.getElementById('fileInput').click(); };
window.attachedFiles = window.attachedFiles || [];
window.handleGallery = function(e){
  const files = Array.from(e.target.files);
  if(files.length + attachedFiles.length > 10){ alert('Maximum 10 photos select kora jabe, Shibam sir.'); return; }
  files.forEach(f => {
    attachedFiles.push({file: f, type: 'image'});
    if(f.type.startsWith('image/')){
      const reader = new FileReader();
      reader.onload = function(evt){
        window.shibaWindowBase64Images = window.shibaWindowBase64Images || [];
        window.shibaWindowBase64Images.push({mime: f.type, data: evt.target.result.split(',')[1]});
      };
      reader.readAsDataURL(f);
    }
  });
  renderPreviews();
  e.target.value = '';
};
window.handleFiles = function(e){
  const files = Array.from(e.target.files);
  if(files.length + attachedFiles.length > 5){ alert('Maximum 5 files select kora jabe, Shibam sir.'); return; }
  files.forEach(f => attachedFiles.push({file: f, type: 'file'}));
  renderPreviews();
  e.target.value = '';
};
window.removeAttachment = function(idx){
  attachedFiles.splice(idx, 1);
  renderPreviews();
};
function renderPreviews(){
  const c = document.getElementById('previewContainer');
  if(!c) return;
  c.innerHTML = '';
  attachedFiles.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'preview-item';
    if(item.type === 'image'){
      const url = URL.createObjectURL(item.file);
      div.innerHTML = '<img src="' + url + '"><span>' + item.file.name + '</span><button class="cross" onclick="removeAttachment(' + idx + ')">✕</button>';
    } else {
      div.innerHTML = '<div class="file-icon">📄</div><span>' + item.file.name + '</span><button class="cross" onclick="removeAttachment(' + idx + ')">✕</button>';
    }
    c.appendChild(div);
  });
}
function compressImage(file, callback) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      let w = img.width, h = img.height;
      const max = 600;
      if(w > h && w > max) { h = Math.round(h * max / w); w = max; }
      else if(h > max) { w = Math.round(w * max / h); h = max; }
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('jpeg', 0.7));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function extractTextFromFile(file, callback) {
  if(file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.csv')) {
    const r = new FileReader();
    r.onload = e => callback(e.target.result);
    r.readAsText(file);
  } else {
    callback('File attached: ' + file.name);
  }
}

const _origSend=send;
send=async function(){
const input=document.getElementById("text");
const text=input.value;
const trimmedText=text.trim();
const hasAttachments=window.attachedFiles&&window.attachedFiles.length>0;
if(!trimmedText && !hasAttachments) return;
const isCodeCmd=/^code:/i.test(trimmedText);
if(isCodeCmd){
input.value="";
add(trimmedText,"me",stamp());
await githubMode(trimmedText);
return;
}
input.value="";
const lText = trimmedText.toLowerCase();
const isSpecificSearch = lText.includes('mail khujo') || lText.includes('unread mail dekhao') || lText.includes('photo khujo') || lText.includes('search') || lText.includes('show unread') || lText.includes('find mail');
const hasBlockedWord = lText.includes('photo') || lText.includes('chobi') || lText.includes('gmail') || lText.includes('mail');
if(!hasAttachments && (!hasBlockedWord || isSpecificSearch) && (await handleGmailCommand(trimmedText))) return;
input.value=text;
return _origSend();
};
