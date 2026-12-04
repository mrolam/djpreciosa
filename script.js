(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

(function () {
  var btn = document.querySelector(".nav-toggle");
  var tabs = document.querySelector(".tabs");
  if (!btn || !tabs) return;
  btn.addEventListener("click", function () {
    var open = tabs.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

(function () {
  try {
    var q = new URLSearchParams(window.location.search);
    if (q.get("sent") === "1") {
      var note = document.createElement("p");
      note.className = "form-ok";
      note.textContent = "Thanks — your booking inquiry was sent to Mitch at Rolam Management.";
      var form = document.querySelector(".booking-form");
      if (form) form.parentNode.insertBefore(note, form);
    }
  } catch (e) {}
})();

/* Render gig list from data.js when a #gig-list container is present.
   The HTML already includes a static copy, so this stays in sync if data.js is edited. */
(function () {
  var data = window.DJ_PRECIOSA;
  var root = document.getElementById("gig-list");
  if (!data || !root || !data.gigs) return;
  root.innerHTML = data.gigs.map(function (g) {
    var meta = [g.detail, g.city, g.when].filter(Boolean).join(" · ");
    return '<article class="gig-item"><div class="gig-title"></div><div class="gig-meta"></div></article>';
  }).join("");
  var items = root.querySelectorAll(".gig-item");
  data.gigs.forEach(function (g, i) {
    if (!items[i]) return;
    items[i].querySelector(".gig-title").textContent = g.title;
    items[i].querySelector(".gig-meta").textContent = [g.detail, g.city, g.when].filter(Boolean).join(" · ");
  });
})();

/* Accolade press line and Played For list from data.js.
   Static HTML is the fallback; this keeps the page in sync when data.js is edited. */
(function () {
  var data = window.DJ_PRECIOSA;
  if (!data) return;

  var press = document.getElementById("press-highlight");
  if (press && data.accolades && data.accolades.length) {
    press.textContent = data.accolades[0].line;
    press.hidden = false;
  }

  var root = document.getElementById("played-for-list");
  if (root && data.playedFor) {
    root.innerHTML = data.playedFor.map(function () {
      return "<li><strong></strong><span></span></li>";
    }).join("");
    var items = root.querySelectorAll("li");
    data.playedFor.forEach(function (item, i) {
      if (!items[i]) return;
      items[i].querySelector("strong").textContent = item.name || "";
      var detail = items[i].querySelector("span");
      if (item.detail) {
        detail.textContent = item.detail;
      } else {
        detail.remove();
      }
    });
  }

  var sold = document.getElementById("sold-out-list");
  if (sold && data.soldOutShows) {
    sold.innerHTML = data.soldOutShows.map(function () {
      return "<li><strong></strong></li>";
    }).join("");
    var soldItems = sold.querySelectorAll("li");
    data.soldOutShows.forEach(function (item, i) {
      if (!soldItems[i]) return;
      soldItems[i].querySelector("strong").textContent = item.name || "";
    });
  }
})();



/* Render already-booked dates from data.js.
   Static HTML is the fallback; this keeps the list in sync and
   drops a date once that calendar day has ended in America/Los_Angeles. */
(function () {
  var data = window.DJ_PRECIOSA;
  var root = document.getElementById("dates");
  var list = document.getElementById("booked-dates-list");
  var lead = document.getElementById("booked-dates-lead");
  var empty = document.getElementById("booked-dates-empty");
  if (!data || !root || !list || !data.bookedDates) return;

  function todayLA() {
    return new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
  }

  function formatWhen(iso) {
    var parts = iso.split("-").map(Number);
    if (parts.length !== 3 || parts.some(function (n) { return !Number.isFinite(n); })) return iso;
    var utc = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12));
    return utc.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  var today = todayLA();
  var upcoming = data.bookedDates
    .filter(function (d) { return d && d.date && d.date >= today; })
    .slice()
    .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  if (!upcoming.length) {
    list.innerHTML = "";
    list.hidden = true;
    if (lead) lead.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  list.hidden = false;
  if (lead) lead.hidden = false;
  if (empty) empty.hidden = true;
  list.innerHTML = upcoming.map(function () {
    return '<li class="booked-item"><span class="booked-when"></span></li>';
  }).join("");
  var items = list.querySelectorAll(".booked-item");
  upcoming.forEach(function (d, i) {
    if (!items[i]) return;
    items[i].querySelector(".booked-when").textContent = formatWhen(d.date);
    if (d.detail) {
      var detail = document.createElement("span");
      detail.className = "booked-detail";
      detail.textContent = d.detail;
      items[i].appendChild(detail);
    }
  });
})();

/* ——— Next Gig countdown ———
   Reads upcomingGigs from data.js, picks the soonest start still in the future,
   and rolls over automatically when that date passes. */
(function () {
  var root = document.getElementById("next-gig");
  if (!root) return;
  var data = window.DJ_PRECIOSA || {};
  var fallback = data.countdownFallback || {
    title: "Next Preciosa Night",
    message: "Dates dropping soon",
    tickets: data.partyTix || "https://www.preciosanight.com/tix"
  };
  var titleEl = root.querySelector(".next-gig-title");
  var metaEl = root.querySelector(".next-gig-meta");
  var msgEl = root.querySelector(".next-gig-msg");
  var clockEl = root.querySelector(".next-gig-clock");
  var ticketsEl = root.querySelector(".next-gig-tickets");
  var timer = null;

  function parseStart(g) {
    if (!g || !g.start) return null;
    var t = Date.parse(g.start);
    return isNaN(t) ? null : t;
  }
  function nextGig(now) {
    var list = (data.upcomingGigs || []).slice();
    var future = [];
    for (var i = 0; i < list.length; i++) {
      var t = parseStart(list[i]);
      if (t != null && t > now) future.push({ gig: list[i], start: t });
    }
    future.sort(function (a, b) { return a.start - b.start; });
    return future[0] || null;
  }
  function pad(n) {
    n = Math.max(0, n);
    return (n < 10 ? "0" : "") + n;
  }
  function showFallback() {
    root.classList.add("is-fallback");
    if (titleEl) titleEl.textContent = fallback.title;
    if (msgEl) msgEl.textContent = fallback.message;
    if (metaEl) { metaEl.hidden = true; metaEl.textContent = ""; }
    if (clockEl) clockEl.hidden = true;
    if (ticketsEl) ticketsEl.href = fallback.tickets;
    root.setAttribute("aria-label", fallback.title + " — " + fallback.message);
  }
  function showGig(item) {
    var g = item.gig;
    var when = new Date(item.start);
    var where = [g.venue, g.city].filter(Boolean).join(" · ");
    var dateLabel = when.toLocaleString("en-US", {
      weekday: "short", month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", timeZoneName: "short"
    });
    root.classList.remove("is-fallback");
    if (titleEl) titleEl.textContent = g.title || fallback.title;
    if (metaEl) {
      metaEl.hidden = false;
      metaEl.textContent = [where, dateLabel].filter(Boolean).join(" · ");
    }
    if (clockEl) clockEl.hidden = false;
    if (ticketsEl) ticketsEl.href = g.tickets || fallback.tickets;
    root.setAttribute("aria-label", "Countdown to " + (g.title || "next gig"));
  }
  function tick(item) {
    var now = Date.now();
    if (now >= item.start) { start(); return; }
    var ms = item.start - now;
    var secs = Math.floor(ms / 1000);
    var days = Math.floor(secs / 86400); secs -= days * 86400;
    var hours = Math.floor(secs / 3600); secs -= hours * 3600;
    var mins = Math.floor(secs / 60); secs -= mins * 60;
    var map = { days: days, hours: hours, mins: mins, secs: secs };
    root.querySelectorAll(".next-gig-num").forEach(function (el) {
      var key = el.getAttribute("data-unit");
      if (key && map[key] != null) el.textContent = pad(map[key]);
    });
  }
  function start() {
    if (timer) { clearInterval(timer); timer = null; }
    var item = nextGig(Date.now());
    if (!item) { showFallback(); return; }
    showGig(item);
    tick(item);
    timer = setInterval(function () { tick(item); }, 1000);
  }
  start();
})();

/* ——— Booking CTA confetti (pink / gold / orange, papel-picado shapes) ———
   Vanilla JS, no libraries. Never preventDefault — clicks still go to
   contact.html or mailto. A flag also plays a burst on the next page
   so the animation isn't lost mid-navigation. */
(function () {
  var COLORS = ["#ff2e93", "#E5BC14", "#D24D0C", "#ff6104", "#EED881", "#ff4fa3", "#c8186e"];
  var FLAG = "djpreciosa_confetti";
  var canvas = null, ctx = null, pieces = [], running = false, raf = 0;

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.id = "dj-confetti";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener("resize", size, { passive: true });
  }
  function spawn(x, y, n) {
    var w = window.innerWidth, h = window.innerHeight;
    if (x == null) x = w / 2;
    if (y == null) y = h * 0.28;
    for (var i = 0; i < n; i++) {
      var angle = (Math.random() * Math.PI) - Math.PI / 2 + (Math.random() - 0.5);
      var speed = 5 + Math.random() * 11;
      pieces.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed * (0.4 + Math.random()),
        vy: Math.sin(angle) * speed - (6 + Math.random() * 8),
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.4,
        w: 8 + Math.random() * 12,
        h: 12 + Math.random() * 16,
        color: COLORS[i % COLORS.length],
        kind: i % 3, // 0 flag, 1 diamond, 2 circle
        life: 700 + Math.random() * 500,
        born: performance.now()
      });
    }
  }
  function drawFlag(p) {
    var w = p.w, h = p.h, r = Math.max(1.2, w / 7);
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2, h / 2 - 2);
    var scallops = 3;
    for (var s = 0; s < scallops; s++) {
      var x1 = w / 2 - (w / scallops) * (s + 0.5);
      var x2 = w / 2 - (w / scallops) * (s + 1);
      ctx.quadraticCurveTo(x1, h / 2 + 4, x2, h / 2 - 2);
    }
    ctx.closePath();
    ctx.moveTo(r, -h / 8);
    ctx.arc(0, -h / 8, r, 0, Math.PI * 2, true);
    ctx.fill("evenodd");
  }
  function drawOne(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.kind === 1) {
      ctx.beginPath();
      ctx.moveTo(0, -p.h / 2);
      ctx.lineTo(p.w / 2, 0);
      ctx.lineTo(0, p.h / 2);
      ctx.lineTo(-p.w / 2, 0);
      ctx.closePath();
      ctx.fill();
    } else if (p.kind === 2) {
      ctx.beginPath();
      ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawFlag(p);
    }
    ctx.restore();
  }
  function frame(now) {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    var next = [];
    var gravity = 0.22;
    for (var i = 0; i < pieces.length; i++) {
      var p = pieces[i];
      var age = now - p.born;
      if (age > p.life) continue;
      p.vy += gravity;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.globalAlpha = Math.max(0, 1 - age / p.life);
      drawOne(p);
      next.push(p);
    }
    ctx.globalAlpha = 1;
    pieces = next;
    if (pieces.length) {
      raf = requestAnimationFrame(frame);
    } else {
      running = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  function burst(x, y) {
    if (reduced()) return;
    ensureCanvas();
    spawn(x, y, 80);
    if (!running) {
      running = true;
      raf = requestAnimationFrame(frame);
    }
  }
  function isBookCta(el) {
    if (!el || !el.closest) return null;
    var a = el.closest("a, button");
    if (!a || a.closest(".next-gig")) return null; // ticket link is not a booking CTA
    if (a.classList.contains("js-book-cta")) return a;
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href.indexOf("contact.html") !== -1) return a;
    if (href.indexOf("mailto:mitch@rolams.com") !== -1) return a;
    if (a.type === "submit" && a.closest(".booking-form")) return a;
    var text = (a.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (/book dj preciosa|book via rolam|send booking inquiry/.test(text)) return a;
    return null;
  }
  document.addEventListener("click", function (e) {
    if (!isBookCta(e.target)) return;
    try { window.sessionStorage.setItem(FLAG, "1"); } catch (err) {}
    burst(e.clientX, e.clientY);
  }, true);

  try {
    if (window.sessionStorage.getItem(FLAG) === "1") {
      window.sessionStorage.removeItem(FLAG);
      // Play on the destination page after a booking click (navigation is not delayed).
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { burst(null, null); });
      } else {
        burst(null, null);
      }
    }
  } catch (err) {}

  window.DJPreciosaBurst = burst; // used for local preview screenshots
})();
