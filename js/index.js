/* ===== index.html script ===== */
var ti = 0,
  el = document.getElementById("typed");
(function type() {
  if (ti <= NAME.length) {
    el.textContent = NAME.slice(0, ti++);
    setTimeout(type, 120);
  }
})();

var cn = document.getElementById("counter");
function tick() {
  var start = new Date(START),
    now = new Date();
  if (now < start) now = start;

  // whole calendar months since the start date
  var months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  var anchor = new Date(start);
  anchor.setMonth(start.getMonth() + months);
  if (anchor > now) {
    months--;
    anchor = new Date(start);
    anchor.setMonth(start.getMonth() + months);
  }

  // time left over after those months
  var s = Math.floor((now - anchor) / 1000);
  var v = [
    ["months", months],
    ["days", Math.floor(s / 86400)],
    ["hours", Math.floor((s % 86400) / 3600)],
    ["minutes", Math.floor((s % 3600) / 60)],
    ["seconds", s % 60],
  ];
  cn.innerHTML = v
    .map(function (x) {
      return (
        '<div class="t"><b>' + x[1] + "</b><span>" + x[0] + "</span></div>"
      );
    })
    .join("");
}
tick();
setInterval(tick, 1000);
var bv = document.getElementById("bgvideo");
if (bv) {
  bv.muted = true;
  bv.play().catch(function () {});
}
