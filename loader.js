let loadP=0;
const loadSteps=["SYSTEM LOADING","DATA TRANSFER","ANALYZING DATA","OPENING WORLD MAP","CONNECTING NEURAL LINK","SYSTEM READY"];
const loadTimer=setInterval(()=>{
loadP+=Math.random()*2.2+1;
if(loadP>=100){loadP=100;clearInterval(loadTimer);setTimeout(()=>document.getElementById("loader").classList.add("hide"),450);}
document.getElementById("loadFill").style.width=loadP+"%";
const step=loadSteps[Math.min(loadSteps.length-1,Math.floor(loadP/20))];
document.getElementById("loadText").textContent=step+" "+Math.floor(loadP)+"%";
},90);
