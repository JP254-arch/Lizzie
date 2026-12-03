/* ===== thoughts.html script ==== */
var LEFT_NAME  = "The me who questions";
var RIGHT_NAME = "The me who answers";

var THOUGHTS = [
  { day: "Where my head has been" },
  { side: "l", text: "Why do I keep doing wrong by my girl, when I know I love her?", t: "9:41 PM" },
  { side: "l", text: "Why do I keep hurting her?", t: "9:41 PM" },
  { side: "r", text: "Because loving her isn’t enough if my actions say something else.", t: "9:43 PM" },
  { side: "l", text: "So why should I even ask her for forgiveness?", t: "9:44 PM" },
  { side: "l", text: "If she forgives me every day, does that mean I’m not responsible?", t: "9:44 PM" },
  { side: "r", text: "No. Her forgiving me doesn’t take my responsibility away.", t: "9:46 PM" },
  { side: "r", text: "Asking for forgiveness is right. It only means something if I change.", t: "9:46 PM" },

  { day: "What I did" },
  { side: "l", text: "[What did I do the first time? Say it plainly, with no excuses.]", t: "9:50 PM" },
  { side: "r", text: "[How I think it made her feel.]", t: "9:51 PM" },
  { side: "l", text: "[The second time. What happened?]", t: "9:52 PM" },
  { side: "r", text: "[What I should have done instead.]", t: "9:53 PM" },
  { side: "l", text: "[The third time, and why that one is on me.]", t: "9:55 PM" },
  { side: "r", text: "[What I understand now that I didn’t before.]", t: "9:56 PM" },

  { day: "What I’m going to do" },
  { side: "l", text: "[So what are you actually going to change?]", t: "10:02 PM" },
  { side: "r", text: "[Promise 1: something specific and doable.]", t: "10:03 PM" },
  { side: "r", text: "[Promise 2.]", t: "10:03 PM" },
  { side: "r", text: "[Promise 3.]", t: "10:04 PM" },
  { side: "l", text: "[How will she know it’s real this time?]", t: "10:06 PM" },
  { side: "r", text: "[How I’ll show it with actions, and what she can hold me to.]", t: "10:07 PM" },

  { day: "What I want to say to you" },
  { side: "r", text: "Babe, I know asking for forgiveness every now and then, without changing my ways, is a complete waste of time. i just want you to know that I'm committed to doing better. even though it's hard. infact it's not hard. i just find myself sliding. i'm just a complete mess, when i make u feel like this. nisamehe tu, don't give up on me mpenzi wangu. mm pia siskii poa nikikukosea. nisamehe", t: "10:15 PM" },
  { side: "r", text: "I love you, and I want to deserve you. 💗 i don't want to mess up again and again.", t: "10:16 PM" }
];

var body = document.getElementById("chatBody"), els = [];
THOUGHTS.forEach(function(m){
  var d = document.createElement("div");
  if (m.day){ d.className = "day"; d.textContent = m.day; }
  else {
    d.className = "msg " + m.side + (m.text.charAt(0) === "[" ? " ph" : "");
    var w = document.createElement("span"); w.className = "who"; w.textContent = m.side === "l" ? LEFT_NAME : RIGHT_NAME;
    var t = document.createElement("span"); t.className = "tx"; t.textContent = m.text;
    var tm = document.createElement("span"); tm.className = "tm"; tm.textContent = m.t || "";
    d.appendChild(w); d.appendChild(t); d.appendChild(tm);
    els.push(d);
  }
  body.appendChild(d);
});
// messages appear one by one as she scrolls
if ("IntersectionObserver" in window){
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("show"); io.unobserve(e.target); } });
  }, { threshold: .4 });
  els.forEach(function(e){ io.observe(e); });
} else { els.forEach(function(e){ e.classList.add("show"); }); }

// optional "Reply to me" button
if (typeof MY_PHONE !== "undefined" && MY_PHONE){
  document.getElementById("replyBar").style.display = "block";
  document.getElementById("replyBtn").href = "https://wa.me/" + MY_PHONE + "?text=" + encodeURIComponent("I read your thoughts… ");
}
