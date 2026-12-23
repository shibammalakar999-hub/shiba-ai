let loadP=0;
const loadTimer=setInterval(()=>{
loadP+=Math.random()*16+7;
if(loadP>=100){
loadP=100;
clearInterval(loadTimer);
setTimeout(()=>document.getElementById("loader").classList.add("hide"),260);
}
document.getElementById("loadFill").style.width=loadP+"%";
document.getElementById("loadText").textContent="SYSTEM LOADING "+Math.floor(loadP)+"%";
},180);
