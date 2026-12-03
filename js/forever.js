/* ===== forever.html script ===== */
var no = document.getElementById("no"), box = document.getElementById("ask");
function dodge(){ no.style.left = Math.random()*(box.clientWidth-80)+"px"; no.style.top = Math.random()*(box.clientHeight-45)+"px"; }
no.style.left = "60%"; no.style.top = "0px";
no.onpointerenter = dodge; no.onpointerdown = function(e){ e.preventDefault(); dodge(); };
document.getElementById("done").textContent = FINAL_MESSAGE;
document.getElementById("yes").onclick = function(){
  document.getElementById("done").style.display = "block"; no.style.display = "none";
  var n = 0, t = setInterval(function(){ burst(Math.random()*innerWidth, innerHeight*.8, 20); if (++n > 12) clearInterval(t); }, 200);
};
