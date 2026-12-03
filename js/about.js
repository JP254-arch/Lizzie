/* ===== about.html script ===== */
document.getElementById("cards").innerHTML = REASONS.map(function(r){
  return '<div class="flip" onclick="this.classList.toggle(\'on\')"><div><p><b>'+r[0]+'</b></p><p>'+r[1]+'</p></div></div>';
}).join("");
