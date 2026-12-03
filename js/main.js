/* ===== SHARED: navigation + heart effects ===== */
var PAGES = [
  ["index.html", "Home"],
  ["about.html", "About"],
  ["play.html", "Play"],
  ["memories.html", "Memories"],
  ["forever.html", "Forever"],
  ["thoughts.html", "Thoughts"],
];
(function () {
  var cur = location.pathname.split("/").pop() || "index.html";
  var nav = document.createElement("nav");
  nav.innerHTML = PAGES.map(function (p) {
    return (
      '<a href="' +
      p[0] +
      '"' +
      (p[0] === cur ? ' class="active"' : "") +
      ">" +
      p[1] +
      "</a>"
    );
  }).join("");
  document.body.prepend(nav);
  var cv = document.createElement("canvas");
  cv.id = "fx";
  document.body.appendChild(cv);
  var cx = cv.getContext("2d"),
    P = [];
  function rs() {
    cv.width = innerWidth;
    cv.height = innerHeight;
  }
  rs();
  addEventListener("resize", rs);
  window.burst = function (x, y, n) {
    for (var i = 0; i < n; i++)
      P.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 5,
        vy: -Math.random() * 4 - 1,
        s: Math.random() * 16 + 10,
        l: 1,
      });
  };
  addEventListener("pointermove", function (e) {
    if (Math.random() < 0.35) burst(e.clientX, e.clientY, 1);
  });
  addEventListener("pointerdown", function (e) {
    burst(e.clientX, e.clientY, 8);
  });
  (function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    P = P.filter(function (p) {
      return p.l > 0;
    });
    P.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.l -= 0.014;
      cx.globalAlpha = Math.max(p.l, 0);
      cx.font = p.s + "px serif";
      cx.fillText("❤", p.x, p.y);
    });
    requestAnimationFrame(loop);
  })();
})();
