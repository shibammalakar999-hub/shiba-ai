let loadP=0;
const loadSteps=["SYSTEM LOADING","CONNECTING NEURAL LINK","LOADING MEMORY","SCANNING USER","SYSTEM READY"];
const loadTimer=setInterval(()=>{
loadP+=Math.random()*2.4+1.1;
if(loadP>=100){
loadP=100;
clearInterval(loadTimer);
setTimeout(()=>document.getElementById("loader").classList.add("hide"),420);
}
document.getElementById("loadFill").style.width=loadP+"%";
const step=loadSteps[Math.min(loadSteps.length-1,Math.floor(loadP/25))];
document.getElementById("loadText").textContent=step+" "+Math.floor(loadP)+"%";
},95);
