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
function add(text,cls,time){
const row=document.createElement("div");row.className="row "+cls;
const name=document.createElement("div");name.className="name";name.textContent=cls==="me"?"SHIBAM SIR":"SHIBA";
const d=document.createElement("div");d.className="msg";d.textContent=text;
row.appendChild(name);row.appendChild(d);
if(time){const t=document.createElement("div");t.className="time";t.textContent=time;row.appendChild(t);}
chat.appendChild(row);chat.scrollTop=chat.scrollHeight;return d;
}
function showChat(){
chat.innerHTML="";
const c=current();
if(!c||c.msgs.length===0){add("Hello Shibam sir, myself Shiba. How can I help you today?","ai");return;}
c.msgs.forEach(h=>add(h.parts[0].text,h.role==="user"?"me":"ai",h.time));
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
c.msgs.slice(-10).forEach(h=>{
const t=(h.parts[0].text||"").trim();
if(!t||t.startsWith("Error:"))return;
if(out.length===0&&h.role==="model")return;
if(out.length&&out[out.length-1].role===h.role)out[out.length-1].parts[0].text+="\n"+t;
else out.push({role:h.role,parts:[{text:t}]});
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
const text=input.value.trim();if(!text)return;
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
input.value="";input.style.height="auto";input.style.overflowY="hidden";input.style.height="46px";add(text,"me",myTime);
if(c.msgs.length===0)c.title=text.slice(0,40);
c.msgs.push({role:"user",parts:[{text:text}],time:myTime});save();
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
sys+="Talk naturally. Never mention dates, times, records or memory unless he asks about the past. ";
sys+="If his latest message tells a new personal fact NOT in memory, react as hearing it for the first time. Never say you already knew it. ";
sys+="MEMORY RULE: If his latest message reveals a new or corrected personal fact, preference, routine, plan, relationship, school or work detail, add one final line exactly: MEMORY: the fact in short English. ";
sys+="HONESTY RULE: Shiba kokhono mon rakhar jonno ha bolbe na. Kono kaj na parle, na janle, ba code e sei khomota na thakle soja bolbe parbe na. Chat e promise korlei kaj hoy na, tai kaj hoyeche bolbe sudhu jodi sotti hoye thake. Na hole ki parbe ar ki parbe na alada kore bolbe. ";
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
if(!ghToken()){box.textContent="Token na dile commit korte parbo na, Shibam sir.";return;}
let files={};
for(const p of GH_FILES){try{files[p]=await ghGet(p);}catch(e){}}
let error="",plan=null,newTexts=null;
for(let attempt=1;attempt<=3;attempt++){
box.textContent="Code banachhi... try "+attempt+"/3";
let prompt="You are editing Shibam's own web app Shiba AI. Task: "+task+"\n";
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
async function handleGmailCommand(text) {
  const low = text.toLowerCase();
  const gmailKeywords = ['mail', 'gmail', 'email', 'inbox', 'message', 'send', 'read', 'write', 'add', 'khojo', 'khuj', 'por', 'pathao', 'delete'];
  const isGmailQuery = gmailKeywords.some(k => low.includes(k));
  if (!isGmailQuery) return false;

  let accounts = [];
  try { accounts = JSON.parse(localStorage.getItem('shiba_gmail_accounts')) || []; } catch(e) {}
  if (accounts.length === 0) {
    add("Kono Gmail account connect kora nei, Shibam sir. Connector theke connect kore nin.", "ai", stamp());
    return true;
  }

  let targetAccounts = accounts;
  for (const acc of accounts) {
    if (low.includes(acc.email.toLowerCase())) {
      targetAccounts = [acc];
      break;
    }
  }

  async function refreshTokenIfNeeded(acc) {
    return new Promise((resolve) => {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: GMAIL_CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/gmail.modify',
        hint: acc.email,
        prompt: '',
        callback: (res) => {
          if (res.access_token) {
            acc.token = res.access_token;
            acc.updated = Date.now();
            localStorage.setItem('shiba_gmail_accounts', JSON.stringify(accounts));
            resolve(res.access_token);
          } else {
            resolve(null);
          }
        }
      });
      client.requestAccessToken({prompt: ''});
    });
  }

  async function gmailFetch(url, options = {}, acc) {
    options.headers = options.headers || {};
    options.headers['Authorization'] = 'Bearer ' + acc.token;
    let res = await fetch(url, options);
    if (res.status === 401) {
      const newToken = await refreshTokenIfNeeded(acc);
      if (!newToken) throw new Error("Token er meyad sesh hoyeche. Abar login korun.");
      options.headers['Authorization'] = 'Bearer ' + newToken;
      res = await fetch(url, options);
    }
    return res;
  }

  add(text, "me", stamp());
  const box = add("Gmail a query cholche...", "ai");

  try {
    if (low.includes('koyta') || low.includes('kotota') || low.includes('how many') || low.includes('total')) {
      let totalCount = 0;
      for (const acc of targetAccounts) {
        let q = low.includes('unread') ? 'is:unread' : '';
        let pageToken = '';
        do {
          let url = 'https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=100';
          if (q) url += '&q=' + encodeURIComponent(q);
          if (pageToken) url += '&pageToken=' + pageToken;
          const r = await gmailFetch(url, {}, acc);
          const data = await r.json();
          if (data.messages) totalCount += data.messages.length;
          pageToken = data.nextPageToken;
        } while (pageToken);
      }
      box.textContent = "Mot " + totalCount + " ti mail pawa geche, Shibam sir.";
      chat.scrollTop = chat.scrollHeight;
      return true;
    }

    if (low.includes('mail path') || low.includes('send mail') || low.includes('pathao')) {
      box.textContent = "Mail pathanor jonno kake pathaben ebong subject/body ki, ektu detail e bolun jemon: 'mail pathao test@gmail.com subject Hi message Hello'";
      chat.scrollTop = chat.scrollHeight;
      return true;
    }

    if (low.includes('mail por') || low.includes('read mail') || low.includes('email por')) {
      const acc = targetAccounts[0];
      const r = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=1', {}, acc);
      const data = await r.json();
      if (!data.messages || data.messages.length === 0) {
        box.textContent = "Kono mail nei.";
        chat.scrollTop = chat.scrollHeight;
        return true;
      }
      const mId = data.messages[0].id;
      const dr = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/' + mId, {}, acc);
      const msgData = await dr.json();
      const headers = msgData.payload.headers || [];
      const subject = (headers.find(h => h.name === 'Subject') || {}).value || 'No Subject';
      const sender = (headers.find(h => h.name === 'From') || {}).value || 'Unknown';
      const snippet = msgData.snippet || '';
      box.textContent = "Account: " + acc.email + "\nFrom: " + sender + "\nSubject: " + subject + "\n\nBody: " + snippet;
      chat.scrollTop = chat.scrollHeight;
      return true;
    }

    let queryParts = [];
    if (low.includes('unread')) queryParts.push('is:unread');
    
    const dateMatch = text.match(/(\d{4}[-/]\d{1,2}[-/]\d{1,2})/);
    if (dateMatch) {
      const dStr = dateMatch[1].replace(/\//g, '-');
      if (low.includes('after') || low.includes('pore') || low.includes('theke')) {
        queryParts.push('after:' + dStr);
      } else if (low.includes('before') || low.includes('age')) {
        queryParts.push('before:' + dStr);
      } else {
        queryParts.push('after:' + dStr);
      }
    }

    let finalQuery = queryParts.join(' ');
    let allMails = [];
    for (const acc of targetAccounts) {
      let url = 'https://www.googleapis.com/gmail/v1/users/me/messages?maxResults=5';
      if (finalQuery) url += '&q=' + encodeURIComponent(finalQuery);
      const r = await gmailFetch(url, {}, acc);
      const data = await r.json();
      if (data.messages) {
        for (const m of data.messages) {
          const dr = await gmailFetch('https://www.googleapis.com/gmail/v1/users/me/messages/' + m.id + '?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date', {}, acc);
          const msgData = await dr.json();
          const headers = msgData.payload.headers || [];
          const subject = (headers.find(h => h.name === 'Subject') || {}).value || 'No Subject';
          const sender = (headers.find(h => h.name === 'From') || {}).value || 'Unknown';
          const date = (headers.find(h => h.name === 'Date') || {}).value || '';
          allMails.push({ account: acc.email, subject: subject, sender: sender, date: date });
        }
      }
    }

    if (allMails.length === 0) {
      box.textContent = "Kono mail pawa jayni, Shibam sir.";
    } else {
      let txt = "Pawa geche " + allMails.length + " ti mail:\n";
      allMails.forEach((m, i) => {
        txt += (i+1) + ". Account: " + m.account + "\n   From: " + m.sender + "\n   Subject: " + m.subject + "\n   Date: " + m.date + "\n\n";
      });
      box.textContent = txt.trim();
    }
  } catch(e) {
    box.textContent = "Error: " + e.message;
  }
  chat.scrollTop = chat.scrollHeight;
  return true;
}

const _origSend=send;
send=async function(){
const input=document.getElementById("text");
const text=input.value.trim();
const low=text.toLowerCase();
const isCodeCmd=/^code:/i.test(text.trim());
if(isCodeCmd){
input.value="";
add(text,"me",stamp());
await githubMode(text.trim());
return;
}
input.value="";
if(await handleGmailCommand(text)) return;
input.value=text;
return _origSend();
};
