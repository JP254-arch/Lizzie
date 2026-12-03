/* ===== memories.html script ===== */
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
if (typeof VIDEOS !== "undefined")
  VIDEOS.forEach(function (v) {
    var d = document.createElement("div");
    d.className = "pol vid";
    d.style.transform = "rotate(" + (Math.random() * 6 - 3) + "deg)";
    var vid = document.createElement("video");
    vid.src = v.src;
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = "metadata";
    var cap = document.createElement("input");
    cap.value = v.caption || "";
    cap.placeholder = "Write a memory…";
    d.appendChild(vid);
    d.appendChild(cap);
    wall.appendChild(d);
  });
/* ===== Photo viewer: tap to look closer, swipe to browse ===== */

/* ===== Photo & Video Viewer: tap to enlarge, swipe to browse ===== */
(function () {
  var wallEl = document.getElementById("wall");
  if (!wallEl) return;

  // Small hint above the wall
  var hint = document.createElement("p");
  hint.className = "sub";
  hint.style.margin = "18px 0 0";
  hint.textContent = "Tap a photo or video for a closer look";
  wallEl.parentNode.insertBefore(hint, wallEl);

  // Build viewer
  var lb = document.createElement("div");
  lb.id = "lb";

  lb.innerHTML =
    '<button class="lb-x" aria-label="Close">✕</button>' +
    '<div id="lbcount"></div>' +
    '<button class="lb-nav lb-prev" aria-label="Previous">‹</button>' +
    '<div id="lbmedia"></div>' +
    '<button class="lb-nav lb-next" aria-label="Next">›</button>' +
    '<div id="lbcap"></div>';

  document.body.appendChild(lb);

  var mediaBox = lb.querySelector("#lbmedia");
  var cap = lb.querySelector("#lbcap");
  var count = lb.querySelector("#lbcount");

  var list = [];
  var idx = 0;
  var currentMedia = null;

  // Collect photos and videos
  function collect() {
    list = Array.prototype.slice
      .call(wallEl.querySelectorAll(".pol"))
      .filter(function (pol) {
        return pol.querySelector("img, video");
      });
  }

  // Stop currently playing video
  function stopMedia() {
    if (currentMedia && currentMedia.tagName === "VIDEO") {
      currentMedia.pause();
      currentMedia.removeAttribute("src");
      currentMedia.load();
    }
    currentMedia = null;
  }

  // Display selected media
  function show(i, dir) {
    if (!list.length) return;

    idx = (i + list.length) % list.length;

    stopMedia();
    mediaBox.innerHTML = "";

    var pol = list[idx];
    var input = pol.querySelector("input");
    var video = pol.querySelector("video");
    var photo = pol.querySelector("img");

    if (video) {
      var player = document.createElement("video");

      player.src =
        video.currentSrc ||
        video.src ||
        (video.querySelector("source")
          ? video.querySelector("source").src
          : "");

      // Preserve source and playback settings
      if (!player.src && video.querySelector("source")) {
        var source = video.querySelector("source");
        player.src = source.src;
      }

      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";

      if (video.poster) player.poster = video.poster;
      if (video.muted) player.muted = true;
      if (video.loop) player.loop = true;

      mediaBox.appendChild(player);
      currentMedia = player;
    } else if (photo) {
      var image = document.createElement("img");
      image.src = photo.currentSrc || photo.src;
      image.alt = photo.alt || "";
      image.draggable = false;

      mediaBox.appendChild(image);
      currentMedia = image;
    }

    cap.textContent = input ? input.value : "";
    count.textContent = idx + 1 + " / " + list.length;

    if (dir && currentMedia && currentMedia.animate) {
      currentMedia.animate(
        [
          {
            transform: "translateX(" + dir * 70 + "px)",
            opacity: 0,
          },
          {
            transform: "none",
            opacity: 1,
          },
        ],
        {
          duration: 260,
          easing: "ease-out",
        }
      );
    }
  }

  // Open viewer
  function open(i) {
    collect();
    if (!list.length) return;

    lb.classList.add("open");
    document.body.style.overflow = "hidden";

    show(i, 0);
  }

  // Close viewer
  function close() {
    stopMedia();
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function next() {
    show(idx + 1, 1);
  }

  function prev() {
    show(idx - 1, -1);
  }

  // Tap photo or video on wall
  wallEl.addEventListener("click", function (e) {
    var media = e.target.closest
      ? e.target.closest(
          ".pol:not(.vid) img, .pol.vid video, .pol:not(.vid) video, .pol.vid img"
        )
      : null;

    if (!media) return;

    // Don't open viewer when clicking video controls
    if (media.tagName === "VIDEO") return;

    collect();
    open(list.indexOf(media.closest(".pol")));
  });

  // Buttons
  lb.querySelector(".lb-x").onclick = close;
  lb.querySelector(".lb-next").onclick = next;
  lb.querySelector(".lb-prev").onclick = prev;

  // Background click
  lb.addEventListener("click", function (e) {
    if (e.target === lb) close();
  });

  // Keyboard controls
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;

    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  // Swipe navigation
  var sx = 0;
  var sy = 0;
  var dx = 0;
  var dy = 0;
  var dragging = false;

  lb.addEventListener(
    "touchstart",
    function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.touches.length !== 1) return;

      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;

      dx = dy = 0;
      dragging = true;

      if (currentMedia && currentMedia.tagName === "IMG") {
        currentMedia.style.transition = "none";
      }
    },
    { passive: true }
  );

  lb.addEventListener(
    "touchmove",
    function (e) {
      if (!dragging) return;

      dx = e.touches[0].clientX - sx;
      dy = e.touches[0].clientY - sy;

      if (!currentMedia || currentMedia.tagName !== "IMG") return;

      if (Math.abs(dx) > Math.abs(dy)) {
        currentMedia.style.transform = "translateX(" + dx + "px)";
      } else if (dy > 0) {
        currentMedia.style.transform = "translateY(" + dy + "px)";
      }
    },
    { passive: true }
  );

  lb.addEventListener("touchend", function () {
    if (!dragging) return;

    dragging = false;

    if (currentMedia && currentMedia.tagName === "IMG") {
      currentMedia.style.transition = "transform .2s";
      currentMedia.style.transform = "";
    }

    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx < -50) next();
      else if (dx > 50) prev();
    } else if (dy > 90) {
      close();
    }
  });
})();
