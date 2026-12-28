(function () {
  "use strict";
  var C = window.INVITE || {};
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("js", "locked");
  if (reduce.matches) root.classList.add("calm");

  function $(id) { return document.getElementById(id); }
  function all(sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); }
  function clamp(v) { return Math.min(1, Math.max(0, v)); }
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
  all("[data-text]").forEach(function (n) {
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

  /* Hanging marigold strings with bells */
  var toran = $("toran"), hs = [58, 84, 46, 96, 62, 110, 62, 96, 46, 84, 58];
  hs.forEach(function (h, i) {
    var s = el("i");
    s.style.setProperty("--h", h + "px");
    s.style.setProperty("--c", i % 2 ? "#f2b632" : "#e8791e");
    s.style.setProperty("--dl", (-i * 0.45) + "s");
    toran.append(s);
  });

  /* "हिंदी · English" label: the Hindi part must not be letter-spaced */
  function rel(text) {
    var parts = (text || "").split(" · "), p = el("p", "rel rv");
    if (parts.length > 1) p.append(el("span", "deva", parts[0]), document.createTextNode(" · " + parts.slice(1).join(" · ")));
    else p.textContent = text || "";
    return p;
  }
  var people = $("people");
  order.forEach(function (p, i) {
    if (i) people.append(el("p", "and rv z", "&"));
    var card = el("div", "person");
    var fig = el("figure", "pic goldarch rv clip");
    fig.setAttribute("data-label", (p.photo || "photo").split("/").pop());
    var img = el("img"); img.alt = p.full || p.short || ""; img.loading = "lazy";
    fig.append(img); card.append(fig); setPic(img, p.photo);
    var rows = [el("h3", "rv " + (i ? "r" : "l"), p.full || p.short || "")];
    if (p.parents) rows.push(rel(p.relation), el("p", "who rv", p.parents));
    if (p.grandparents) rows.push(rel(p.grandRelation), el("p", "who rv", p.grandparents));
    if (p.city) rows.push(el("p", "who rv", p.city));
    rows.forEach(function (r, k) { r.style.setProperty("--dl", (0.15 + k * 0.12) + "s"); card.append(r); });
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
        var link = el("a");
        link.append(el("span", "deva", "मार्ग देखें"), el("span", "en", "Directions \u2192"));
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
  /* Each card turns away as it leaves the centre */
  var cardTick = false;
  function turnCards() {
    cardTick = false;
    var box = cards.getBoundingClientRect(), mid = box.left + box.width / 2;
    all(".archcard", cards).forEach(function (c) {
      var r = c.getBoundingClientRect();
      var d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / r.width));
      c.style.setProperty("--d", d.toFixed(3));
      c.style.setProperty("--a", Math.abs(d).toFixed(3));
    });
  }
  cards.addEventListener("scroll", function () { if (!cardTick) { cardTick = true; requestAnimationFrame(turnCards); } }, { passive: true });

  /* The seven vows */
  var vows = C.vows || [], vowbox = $("vowbox"), ring = $("ring"), vowEls = [], dotEls = [];
  vows.forEach(function (v, i) {
    var item = el("div", "vow");
    item.append(el("p", "caps", "0" + (i + 1) + " · " + (v.english || "Vow")), el("p", "h deva", v.hindi || ""), el("p", "t", v.text || ""));
    vowbox.append(item); vowEls.push(item);
    var ang = (i / vows.length) * Math.PI * 2 - Math.PI / 2, dot = el("span", "dot");
    dot.style.left = (118 + 118 * Math.cos(ang)) + "px";
    dot.style.top = (118 + 118 * Math.sin(ang)) + "px";
    ring.append(dot); dotEls.push(dot);
  });
  if (!vows.length) document.querySelector(".vows").remove();
  var vowIdx = -1;
  function showVow(idx) {
    if (idx === vowIdx) return; vowIdx = idx;
    vowEls.forEach(function (n, i) { n.classList.toggle("on", i === idx); n.classList.toggle("past", i < idx); });
    dotEls.forEach(function (n, i) { n.classList.toggle("on", i <= idx); });
    ring.style.setProperty("--turn", (idx * 360 / vows.length) + "deg");
  }

  var V = C.venue || {};
  if (V.noteHindi) $("venueNoteHindi").textContent = V.noteHindi;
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

  /* ---------- Split headings into letters and verses into words, for staggered reveals ---------- */
  function splitLetters(node) {
    var text = node.textContent, i = 0;
    node.setAttribute("aria-label", text); node.textContent = "";
    text.split(" ").forEach(function (word, w) {
      if (w) node.append(document.createTextNode(" "));
      var wrap = el("span", "wword"); wrap.setAttribute("aria-hidden", "true");
      word.split("").forEach(function (chr) { var s = el("span", "ch", chr); s.style.setProperty("--i", i++); wrap.append(s); });
      node.append(wrap);
    });
  }
  function splitWords(node) {
    var i = 0;
    all("*", node).length; /* keep <br> */
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType !== 3) return;
      var frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(" ")); return; }
        var s = el("span", "wd", part); s.style.setProperty("--i", i++); frag.append(s);
      });
      node.replaceChild(frag, child);
    });
  }
  all("[data-split]").forEach(splitLetters);
  all("[data-words]").forEach(splitWords);

  /* ---------- Countdown ---------- */
  var target = C.countdownTarget ? new Date(C.countdownTarget).getTime() : NaN;
  function tick() {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    $("cd").textContent = Math.floor(s / 86400);
    $("ch").textContent = Math.floor(s % 86400 / 3600);
    $("cm").textContent = Math.floor(s % 3600 / 60);
    $("cs").textContent = s % 60;
  }
  if (isNaN(target)) { $("count").remove(); } else { tick(); setInterval(tick, 1000); }

  /* ---------- Scroll engine: feeds progress numbers to the pinned scenes and parallax pieces ---------- */
  var stage = document.querySelector(".stage"), vowScene = document.querySelector(".vows");
  var pars = all("[data-par]"), scrollTick = false;
  function seg(p, from, to) { return clamp((p - from) / (to - from)); }
  function progress(node, vh) {
    var r = node.getBoundingClientRect(), travel = r.height - vh;
    return travel > 0 ? clamp(-r.top / travel) : 0;
  }
  function onScroll() {
    scrollTick = false;
    if (root.classList.contains("calm")) return;
    var vh = window.innerHeight;
    if (stage) {
      var p = progress(stage, vh);
      stage.style.setProperty("--p1", seg(p, 0.02, 0.3).toFixed(4));
      stage.style.setProperty("--p2", seg(p, 0.16, 0.66).toFixed(4));
      stage.style.setProperty("--p3", seg(p, 0.64, 0.86).toFixed(4));
    }
    if (vowScene && vows.length) showVow(Math.min(vows.length - 1, Math.floor(progress(vowScene, vh) * vows.length)));
    pars.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      n.style.setProperty("--v", clamp((vh - r.top) / (vh + r.height)).toFixed(4));
    });
  }
  function queueScroll() { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); } }
  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", queueScroll);
  if (root.classList.contains("calm")) vowEls.forEach(function (n) { n.classList.add("on"); }); else showVow(0);
  turnCards();

  /* ---------- Falling petals and gold dust ---------- */
  var cv = $("petals"), ctx = cv.getContext("2d"), W = 0, H = 0, petals = [], dust = [], raf = 0, last = 0;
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
    dust.forEach(function (m) {
      m.y -= m.v * dt; if (m.y < -6) { m.y = H + 6; m.x = Math.random() * W; }
      var glow = 0.5 + 0.5 * Math.sin(now / 500 + m.p);
      ctx.globalAlpha = 0.15 + 0.55 * glow; ctx.fillStyle = "#f3dc9d";
      ctx.beginPath(); ctx.arc(m.x, m.y, m.s * (0.6 + 0.6 * glow), 0, 6.283); ctx.fill();
    });
    petals.forEach(function (p, i) {
      p.y += p.v * dt; p.sway += dt; p.x += Math.sin(p.sway) * 18 * dt; p.rot += p.spin * dt;
      if (p.y > H + 20) petals[i] = petal(true);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = 0.85; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * (0.45 + 0.25 * Math.sin(p.sway * 2)), 0, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !reduce.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
  size();
  for (var i = 0; i < 14; i++) petals.push(petal(false));
  for (var j = 0; j < 18; j++) dust.push({ x: Math.random() * W, y: Math.random() * H, v: 5 + Math.random() * 10, s: 0.8 + Math.random() * 1.2, p: Math.random() * 6.28 });
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  reduce.addEventListener("change", function () {
    root.classList.toggle("calm", reduce.matches);
    if (reduce.matches) { stop(); vowEls.forEach(function (n) { n.classList.add("on"); n.classList.remove("past"); }); }
    else { start(); vowIdx = -1; queueScroll(); }
  });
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
    watch(); queueScroll();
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
    var items = all(".rv");
    if (!("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    /* A frame that starts fully clipped never counts as visible, so a clear marker
       placed over it is watched in its place. */
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.nextElementSibling.classList.add("in"); io2.unobserve(e.target); e.target.remove();
      });
    }, { threshold: 0, rootMargin: "0px 0px -18% 0px" });
    items.forEach(function (n) {
      if (!n.classList.contains("clip")) { io.observe(n); return; }
      var mark = el("span"); mark.style.cssText = "display:block;height:1px;margin-bottom:-1px";
      n.parentNode.insertBefore(mark, n); io2.observe(mark);
    });
  }
})();
