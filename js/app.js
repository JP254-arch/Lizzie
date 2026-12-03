/* ==========================================================
   app.js: everything for the website in ONE file
   Sections: 1) Your details  2) Shared (nav + hearts)
             3) Home  4) About  5) Play  6) Memories  7) Forever
   Each page section only runs on the page that needs it.
   ========================================================== */

/* ===== 1) EDIT YOUR DETAILS HERE ===== */
var NAME = "My Love";
var START = "2026-05-29T00:00:00"; // the day you got together
var REASONS = [
  ["Your smile", "It fixes my worst days in one second."],
  ["Your laugh", "My favourite sound in the whole world."],
  ["Your kindness", "You make everyone around you feel safe."],
  ["Your strength", "You inspire me to keep growing."],
  ["Being with you", "Even quiet moments feel special."],
  ["You are you", "And that is more than enough."],
];
var SECRET = "You found the secret: you are my favourite person. Always. ";
var FINAL_MESSAGE =
  "I knew it. I love you 💕 and I always will. I'm so lucky to have you in my life. and i'm so sorry for all the times i was mean and hurt you. I will always try to be better. I love you so much. 💖";
// Photos: put image files in the photos/ folder and list them here
var PHOTOS = [
  // { src: "photos/us1.jpg", caption: "Our first date" },
  { src: "photos/lv.jpeg", caption: "Our love story" },
];

/* ===== 2) SHARED: navigation + heart effects ===== */
var PAGES = [
  ["index.html", "Home"],
  ["about.html", "About"],
  ["play.html", "Play"],
  ["memories.html", "Memories"],
  ["forever.html", "Forever"],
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

/* ===== 3) HOME PAGE ===== */
if (document.getElementById("typed")) {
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
}

/* ===== 4) ABOUT PAGE ===== */
if (document.getElementById("cards")) {
  document.getElementById("cards").innerHTML = REASONS.map(function (r) {
    return (
      '<div class="flip" onclick="this.classList.toggle(\'on\')"><div><p><b>' +
      r[0] +
      "</b></p><p>" +
      r[1] +
      "</p></div></div>"
    );
  }).join("");
}

/* ===== 5) PLAY PAGE ===== */
if (document.getElementById("game")) {
  var g = document.getElementById("game"),
    sc = 0,
    run = null;
  document.getElementById("startG").onclick = function () {
    sc = 0;
    g.innerHTML = "";
    document.getElementById("score").textContent = "Hearts: 0 / 10";
    document.getElementById("secret").style.display = "none";
    clearInterval(run);
    run = setInterval(function () {
      var h = document.createElement("div");
      h.className = "h";
      h.textContent = ["💖", "💗", "💕", "💘"][Math.floor(Math.random() * 4)];
      h.style.left = Math.random() * (g.clientWidth - 40) + "px";
      h.style.top = "-40px";
      h.style.animationDuration = 2 + Math.random() * 2 + "s";
      h.onpointerdown = function (e) {
        e.stopPropagation();
        h.remove();
        sc++;
        burst(e.clientX, e.clientY, 10);
        document.getElementById("score").textContent =
          "Hearts: " + sc + " / 10";
        if (sc >= 10) {
          clearInterval(run);
          g.innerHTML = "";
          var s = document.getElementById("secret");
          s.textContent = SECRET;
          s.style.display = "block";
          burst(innerWidth / 2, innerHeight / 2, 80);
        }
      };
      h.onanimationend = function () {
        h.remove();
      };
      g.appendChild(h);
    }, 600);
  };
}

/* ===== 6) MEMORIES PAGE ===== */
if (document.getElementById("wall")) {
  var wall = document.getElementById("wall"),
    KEY = "loveWall",
    saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch (e) {}
  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch (e) {}
  }
  function addPol(src, cap, idx) {
    var d = document.createElement("div");
    d.className = "pol";
    d.style.transform = "rotate(" + (Math.random() * 10 - 5) + "deg)";
    d.innerHTML =
      '<img src="' + src + '" alt=""><input placeholder="Write a memory…">';
    var inp = d.querySelector("input");
    inp.value = cap || "";
    if (idx !== undefined)
      inp.oninput = function () {
        saved[idx].cap = inp.value;
        persist();
      };
    d.onclick = function () {
      var r = d.getBoundingClientRect();
      burst(r.left + 80, r.top, 12);
    };
    wall.appendChild(d);
  }
  PHOTOS.forEach(function (p) {
    addPol(p.src, p.caption);
  });
  saved.forEach(function (p, i) {
    addPol(p.src, p.cap, i);
  });
  document.getElementById("file").onchange = function (e) {
    Array.prototype.forEach.call(e.target.files, function (f) {
      var r = new FileReader();
      r.onload = function () {
        saved.push({ src: r.result, cap: "" });
        persist();
        addPol(r.result, "", saved.length - 1);
      };
      r.readAsDataURL(f);
    });
  };
}

/* ===== 7) FOREVER PAGE ===== */
if (document.getElementById("ask")) {
  var no = document.getElementById("no"),
    box = document.getElementById("ask");
  function dodge() {
    no.style.left = Math.random() * (box.clientWidth - 80) + "px";
    no.style.top = Math.random() * (box.clientHeight - 45) + "px";
  }
  no.style.left = "60%";
  no.style.top = "0px";
  no.onpointerenter = dodge;
  no.onpointerdown = function (e) {
    e.preventDefault();
    dodge();
  };
  document.getElementById("done").textContent = FINAL_MESSAGE;
  document.getElementById("yes").onclick = function () {
    document.getElementById("done").style.display = "block";
    no.style.display = "none";
    var n = 0,
      t = setInterval(function () {
        burst(Math.random() * innerWidth, innerHeight * 0.8, 20);
        if (++n > 12) clearInterval(t);
      }, 200);
  };
}

/* ===== 8) THOUGHTS PAGE ===== */
if (document.getElementById("chatBody")) {
  var LEFT_NAME = "The me who questions";
  var RIGHT_NAME = "The me who answers";

  var THOUGHTS = [
    { day: "Where my head has been" },
    {
      side: "l",
      text: "Why do I keep doing wrong by my girl, when I know I love her?",
      t: "9:41 PM",
    },
    { side: "l", text: "Why do I keep hurting her?", t: "9:41 PM" },
    {
      side: "r",
      text: "Because loving her isn’t enough if my actions say something else.",
      t: "9:43 PM",
    },
    {
      side: "l",
      text: "So why should I even ask her for forgiveness?",
      t: "9:44 PM",
    },
    {
      side: "l",
      text: "If she forgives me every day, does that mean I’m not responsible?",
      t: "9:44 PM",
    },
    {
      side: "r",
      text: "No. Her forgiving me doesn’t take my responsibility away.",
      t: "9:46 PM",
    },
    {
      side: "r",
      text: "Asking for forgiveness is right. It only means something if I change.",
      t: "9:46 PM",
    },

    { day: "What I did" },
    { side: "l", text: "Umenikataza mara mingi sana", t: "9:50 PM" },
    { side: "r", text: "hupendi nikiwa najifanya hivi", t: "9:51 PM" },
    {
      side: "l",
      text: "Nilirudia tena kosa, na haikua mwonekano mzuri",
      t: "9:52 PM",
    },
    {
      side: "r",
      text: "Ilikua hiyo mara ya pili ndio ningejikana kabisa mm mwenyewe nikue mwenye heshima kwa mpenzi wangu",
      t: "9:53 PM",
    },
    {
      side: "l",
      text: "i am a fool, i messed up again. what do i really think? what am i doing?",
      t: "9:55 PM",
    },
    {
      side: "r",
      text: "I understand now that my actions have consequences, and I need to take responsibility for them. I now have to be bold bcz sifai kufanya hivi, huyu ni mpenzi wangu natesa hivi, sio poa, ebu angalia tu ata ww, sio poa sindio. kumuambia unampenda na unakosa unafaa tu kiboko",
      t: "9:56 PM",
    },

    { day: "What I’m going to do" },
    {
      side: "l",
      text: "Kwanzia sasa, nikikosa nafaa tu kujiadhibu sababu, siwezi kosa kila mara alafu naomba msamaha, sasa nikikosa hivi alafu aseme hawezi tena kua na mtu anakosa hivi na kutumia excuse eti nitasamehewa. noo, kwa ukweli nampenda",
      t: "10:02 PM",
    },
    {
      side: "r",
      text: "Eeeeeee kwa ukweli napenda Liz, ni vile niko tu na mchezo , i need to be a man who thinks, r/ship sio mchezo ya hapa na pale. ",
      t: "10:03 PM",
    },
    {
      side: "r",
      text: "Kwanzia tu sai, hizi mchezo ata sio mchezo, hii ni tu ujinga. cant i just be resonable ",
      t: "10:03 PM",
    },
    {
      side: "r",
      text: "MM mwenyewe najua ata nimemboo, nivile yy pia amechoka , sasa nafaa tu kuchange na ni kue mtu mwenye anapenda ukweli, juu hii kitu hailipwi. ",
      t: "10:04 PM",
    },
    {
      side: "l",
      text: "Fr nae nimekosea Liz, ill just ask her anisamehe juu ukweli mm sina dem mwingine, ni tu yy i just love once. ",
      t: "10:06 PM",
    },
    {
      side: "r",
      text: "sai ni actions tu , watu hukosa lakini sio ya madharau. LIZ nisamehe tu hii akili yangu imejieka meeting. this time round change lazima ikue",
      t: "10:07 PM",
    },

    { day: "What I want to say to you" },

    {
      side: "r",
      text: "Babe, I know asking for forgiveness every now and then, without changing my ways, is a complete waste of time. i just want you to know that I'm committed to doing better. even though it's hard. infact it's not hard. i just find myself sliding. i'm just a complete mess, when i make u feel like this. nisamehe tu, don't give up on me mpenzi wangu. mm pia siskii poa nikikukosea. nisamehe",
      t: "10:15 PM",
    },
    {
      side: "r",
      text: "I love you, and I want to deserve you. 💗 i dont want to mess up again and again. ",
      t: "10:16 PM",
    },
    {
      side: "r",
      text: "Si poa kama mm mwenyewe nakukosea, na mm ndio nafaa kukupea furaha.  ",
      t: "10:16 PM",
    },
    {
      side: "l",
      text: "JP, ebu kua tu mtu mzuri na upende liz tu chana na mamneno mingi, sawa. juu yy nae anakupenda fr. nafaa kukua good boy wake . Liz, mm mwenyewe nimejionya, nakupenda sana. pole sana  ",
      t: "10:16 PM",
    },
    {
      side: "r",
      text: "Nakupenda sana Liz, na nitaendelea kujaribu kuwa mtu bora kwako. 💖",
      t: "10:17 PM",
    },
  ];

  var body = document.getElementById("chatBody"),
    els = [];
  THOUGHTS.forEach(function (m) {
    var d = document.createElement("div");
    if (m.day) {
      d.className = "day";
      d.textContent = m.day;
    } else {
      d.className = "msg " + m.side + (m.text.charAt(0) === "[" ? " ph" : "");
      var w = document.createElement("span");
      w.className = "who";
      w.textContent = m.side === "l" ? LEFT_NAME : RIGHT_NAME;
      var t = document.createElement("span");
      t.className = "tx";
      t.textContent = m.text;
      var tm = document.createElement("span");
      tm.className = "tm";
      tm.textContent = m.t || "";
      d.appendChild(w);
      d.appendChild(t);
      d.appendChild(tm);
      els.push(d);
    }
    body.appendChild(d);
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    els.forEach(function (e) {
      io.observe(e);
    });
  } else {
    els.forEach(function (e) {
      e.classList.add("show");
    });
  }

  if (typeof MY_PHONE !== "undefined" && MY_PHONE) {
    document.getElementById("replyBar").style.display = "block";
    document.getElementById("replyBtn").href =
      "https://wa.me/" +
      MY_PHONE +
      "?text=" +
      encodeURIComponent("I read your thoughts… ");
  }
}
