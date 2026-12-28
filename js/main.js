(function () {
  "use strict";
  var C = window.INVITE || {};
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("js", "locked");

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function lines(node, arr) {
    (arr || []).forEach(function (line, i) {
      if (i) node.append(el("br"));
      node.append(document.createTextNode(line));
    });
    if (!(arr || []).length) node.remove();
  }
  /* A picture frame that turns into a labelled slot when the file is missing */
  function setPic(img, src) {
    var fig = img.closest(".pic");
    img.addEventListener("error", function () { fig.classList.add("missing"); });
    if (src) img.src = src; else fig.classList.add("missing");
  }

  /* ---------- Fill the page from config ---------- */
  document.querySelectorAll("[data-text]").forEach(function (n) {
    var v = C[n.getAttribute("data-text")];
    if (v) n.textContent = v; else n.remove();
  });

  var order = (C.nameOrder || ["groom", "bride"]).map(function (k) { return C[k] || {}; });
  var a = order[0].short || "", b = order[1].short || "";
  $("names").append(el("span", "", a), el("span", "amp", "&"), el("span", "", b));
  $("namesEnd").textContent = a + " & " + b;
  $("envNames").append(document.createTextNode(a), el("br"), document.createTextNode("&"), el("br"), document.createTextNode(b));
  var mono = (C.monogram || [a.charAt(0), b.charAt(0)]).join(" | ");
  $("mono").textContent = mono;
  $("mono2").textContent = mono;
  document.title = a + " & " + b + " · Wedding Invitation";

  lines($("shloka"), C.shloka);
  lines($("blessing"), C.blessing);
  setPic($("ganeshaImg"), C.images && C.images.ganesha);
  setPic($("coupleImg"), C.images && C.images.couple);

  /* "हिंदी · English" label: the Hindi part must not be letter-spaced */
  function rel(text) {
    var parts = (text || "").split(" · "), p = el("p", "rel");
    if (parts.length > 1) p.append(el("span", "deva", parts[0]), document.createTextNode(" · " + parts.slice(1).join(" · ")));
    else p.textContent = text || "";
    return p;
  }
  var people = $("people");
  order.forEach(function (p, i) {
    if (i) people.append(el("p", "and rv", "&"));
    var card = el("div", "person rv");
    var fig = el("figure", "pic goldarch");
    fig.setAttribute("data-label", (p.photo || "photo").split("/").pop());
    var img = el("img"); img.alt = p.full || p.short || ""; img.loading = "lazy";
    fig.append(img); card.append(fig); setPic(img, p.photo);
    card.append(el("h3", "", p.full || p.short || ""));
    if (p.parents) card.append(rel(p.relation), el("p", "who", p.parents));
    if (p.grandparents) card.append(rel(p.grandRelation), el("p", "who", p.grandparents));
    if (p.city) card.append(el("p", "who", p.city));
    people.append(card);
  });

  /* Festivities: one arch card per function */
  var cards = $("cards");
  (C.days || []).forEach(function (d) {
    (d.functions || []).forEach(function (f) {
      var card = el("article", "archcard"), box = el("div", "archcard-in");
      if (f.hindi) box.append(el("p", "f-hin deva", f.hindi));
      box.append(el("h3", "f-name", f.name || ""));
      box.append(el("p", "f-when", [d.short || d.date, f.time].filter(Boolean).join(" · ")));
      var venue = f.venue || d.venue;
      if (venue) box.append(el("p", "f-venue", venue));
      if (f.dress) box.append(el("p", "f-venue", "Dress code: " + f.dress));
      var map = f.map || d.map;
      if (map) {
        var link = el("a", "", "Directions \u2192");
        link.href = map; link.target = "_blank"; link.rel = "noopener";
        box.append(link);
      }
      card.append(box); cards.append(card);
    });
  });
  function step(dir) {
    var first = cards.querySelector(".archcard");
    if (first) cards.scrollBy({ left: dir * (first.offsetWidth + 18), behavior: reduce.matches ? "auto" : "smooth" });
  }
  $("prev").addEventListener("click", function () { step(-1); });
  $("next").addEventListener("click", function () { step(1); });
  cards.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { step(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); }
  });

  var vowlist = $("vowlist");
  (C.vows || []).forEach(function (v, i) {
    var li = el("li", "rv");
    li.append(el("span", "n", "0" + (i + 1)), el("span", "h", v.hindi || ""), el("span", "t", v.text || ""));
    vowlist.append(li);
  });
  if (!(C.vows || []).length) document.querySelector(".vows").remove();

  var V = C.venue || {};
  if (V.note) $("venueNote").textContent = V.note;
  $("venueName").textContent = V.name || "";
  lines($("venueAddress"), V.address);
  if (V.map) $("venueMap").href = V.map; else $("venueMap").remove();

  var K = C.closing || {};
  $("closingHindi").textContent = K.hindi || "";
  $("closingEn").textContent = K.english || "";
  $("closingFrom").textContent = K.from || "";
  var ct = C.contact || {};
  if (ct.phone) {
    var tel = el("a", "", ct.phone); tel.href = "tel:" + ct.phone.replace(/[^+\d]/g, "");
    $("contact").append(document.createTextNode("Need help? " + (ct.name ? ct.name + " · " : "")), tel);
  } else { $("contact").remove(); }

  /* ---------- Countdown ---------- */
  var target = C.countdownTarget ? new Date(C.countdownTarget).getTime() : NaN;
  function tick() {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    $("cd").textContent = Math.floor(s / 86400);
    $("ch").textContent = Math.floor(s % 86400 / 3600);
    $("cm").textContent = Math.floor(s % 3600 / 60);
    $("cs").textContent = s % 60;
  }
  if (isNaN(target)) $("count").remove(); else { tick(); setInterval(tick, 1000); }

  /* ---------- Falling petals ---------- */
  var cv = $("petals"), ctx = cv.getContext("2d"), W = 0, H = 0, petals = [], raf = 0, last = 0;
  var tints = ["#b8324f", "#e2b04a", "#f1dfb8", "#8f1f38", "#d9667e"];
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function petal(top) {
    return { x: Math.random() * W, y: top ? -20 : Math.random() * H, r: 4 + Math.random() * 5, v: 22 + Math.random() * 30, sway: Math.random() * 6.28, rot: Math.random() * 6.28, spin: (Math.random() - .5) * 1.6, c: tints[Math.floor(Math.random() * tints.length)] };
  }
  function frame(now) {
    var dt = Math.min((now - last) / 1000 || 0, 0.05); last = now;
    ctx.clearRect(0, 0, W, H);
    petals.forEach(function (p, i) {
      p.y += p.v * dt; p.sway += dt; p.x += Math.sin(p.sway) * 18 * dt; p.rot += p.spin * dt;
      if (p.y > H + 20) petals[i] = petal(true);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = 0.85; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !reduce.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
  size();
  for (var i = 0; i < 16; i++) petals.push(petal(false));
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  reduce.addEventListener("change", function () { reduce.matches ? stop() : start(); });
  start();

  /* ---------- Music (optional) ---------- */
  var audio = null, musicBtn = $("music");
  function setPlaying(on) { musicBtn.setAttribute("aria-pressed", on ? "true" : "false"); }
  if (C.music) {
    audio = new Audio(C.music); audio.loop = true; audio.preload = "none";
    musicBtn.hidden = false;
    musicBtn.addEventListener("click", function () {
      if (audio.paused) audio.play().then(function () { setPlaying(true); }).catch(function () {});
      else { audio.pause(); setPlaying(false); }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden && !audio.paused) { audio.pause(); setPlaying(false); } });
  }

  /* ---------- Opening: break the seal, the card rises, the invite appears ---------- */
  var gate = $("gate"), main = $("invite"), opened = false;
  main.inert = true;
  function reveal() {
    gate.classList.add("gone");
    main.classList.add("shown");
    main.inert = false;
    root.classList.remove("locked");
    watch();
  }
  function open() {
    if (opened) return; opened = true;
    if (audio) audio.play().then(function () { setPlaying(true); }).catch(function () {});
    if (reduce.matches) { reveal(); return; }
    gate.classList.add("s1");
    setTimeout(function () { gate.classList.add("s2"); }, 1300);
    setTimeout(reveal, 2300);
  }
  $("env").addEventListener("click", open);

  function watch() {
    var items = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (n) { io.observe(n); });
  }
})();
