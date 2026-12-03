/* ===== play.html script ===== */
var g = document.getElementById("game"), sc = 0, run = null;
document.getElementById("startG").onclick = function(){
  sc = 0; g.innerHTML = ""; document.getElementById("score").textContent = "Hearts: 0 / 20";
  document.getElementById("secret").style.display = "none";
  clearInterval(run);
  run = setInterval(function(){
    var h = document.createElement("div"); h.className = "h";
    h.textContent = ["💖","💗","💕","💘","💝","🍒","🥰","🤪","😝","🤔","😎","😊","🔥","❤️","🌼","🌹","💮"][Math.floor(Math.random()*17)];
    h.style.left = Math.random()*(g.clientWidth-40)+"px"; h.style.top = "-40px";
    h.style.animationDuration = (2+Math.random()*2)+"s";
    h.onpointerdown = function(e){
      e.stopPropagation(); h.remove(); sc++; burst(e.clientX, e.clientY, 20);
      document.getElementById("score").textContent = "Hearts: "+sc+" / 20";
      if (sc >= 20){
        clearInterval(run); g.innerHTML = "";
        var s = document.getElementById("secret"); s.textContent = SECRET; s.style.display = "block";
        burst(innerWidth/2, innerHeight/2, 80);
      }
    };
    h.onanimationend = function(){ h.remove(); };
    g.appendChild(h);
  }, 600);
};
