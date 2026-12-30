/* Topixity Wiki — „Papagáj” téma: téma-váltó, mobil menü, „Ezen az oldalon”, kereső. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var ASSET = document.body.getAttribute("data-root") || "styles/tema/";
  var ROOT = ASSET.replace(/styles\/tema\/?$/, "");

  // --- világos / sötét mód ---
  document.querySelectorAll("[data-tema]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = doc.dataset.theme === "dark" ? "light" : "dark";
      doc.dataset.theme = t;
      try { localStorage.setItem("txw-tema", t); } catch (e) {}
    });
  });

  // --- mobil menü (oldalsáv mint fiók) ---
  var side = document.querySelector("[data-side]");
  function menu(open) {
    if (!side) return;
    side.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    document.querySelectorAll("[data-menu]").forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); });
  }
  document.querySelectorAll("[data-menu]").forEach(function (b) {
    b.addEventListener("click", function () { menu(!(side && side.classList.contains("open"))); });
  });
  if (side) side.addEventListener("click", function (e) { if (e.target === side) menu(false); });

  // --- szerverváltó: kattintás kívül bezárja ---
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.sw[open]").forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute("open"); });
  });

  // --- táblák: görgethető keret, a tábla maga a szélességhez igazodik ---
  document.querySelectorAll(".md table").forEach(function (t) {
    if (t.parentNode.classList && t.parentNode.classList.contains("tw")) return;
    var w = document.createElement("div");
    w.className = "tw";
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  // --- „Ezen az oldalon” ---
  var toc = document.querySelector("[data-toc]");
  var hs = Array.prototype.slice.call(document.querySelectorAll(".md h2[id], .md h3[id]"));
  if (toc && hs.length > 1) {
    var inner = document.createElement("div");
    inner.className = "in";
    inner.innerHTML = "<b>Ezen az oldalon</b>";
    hs.forEach(function (h) {
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.trim();
      if (h.tagName === "H3") a.className = "l3";
      inner.appendChild(a);
    });
    toc.appendChild(inner);
    var links = inner.querySelectorAll("a");
    var spy = function () {
      var idx = 0;
      hs.forEach(function (h, i) { if (h.getBoundingClientRect().top < 120) idx = i; });
      links.forEach(function (l, i) { l.classList.toggle("on", i === idx); });
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  // --- kereső ---
  var box = document.querySelector("[data-srch]");
  var q = box && box.querySelector("[data-q]");
  var res = box && box.querySelector("[data-res]");
  var data = null, sel = 0;
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function wordRe(t) { return new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function load() {
    if (data) return Promise.resolve(data);
    return fetch(ASSET + "kereso.json").then(function (r) { return r.json(); }).then(function (d) {
      d.forEach(function (x) { x.nt = norm(x.t); x.nh = norm(x.h); x.nx = norm(x.x); });
      return (data = d);
    });
  }
  function snippet(x, terms) {
    var n = x.nx, p = -1;
    terms.forEach(function (t) { var k = n.indexOf(t); if (k >= 0 && (p < 0 || k < p)) p = k; });
    if (p < 0) return esc(x.x.slice(0, 120)) + (x.x.length > 120 ? "…" : "");
    var a = Math.max(0, p - 50), s = x.x.slice(a, a + 150);
    var out = esc(s);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      var ns = norm(s), k = ns.indexOf(t);
      if (k >= 0) { var orig = esc(s.slice(k, k + t.length)); out = out.replace(orig, "<mark>" + orig + "</mark>"); }
    });
    return (a > 0 ? "…" : "") + out + "…";
  }
  function run() {
    var v = norm(q.value.trim());
    if (!v) { res.innerHTML = '<div class="empty">Írj be egy szót, pl. klán, levédés, kit.</div>'; return; }
    var terms = v.split(/\s+/).filter(Boolean);
    var hits = data.map(function (x) {
      var sc = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], s = 0, w = wordRe(t);
        if (x.nt.indexOf(t) >= 0) s += w.test(x.nt) ? 20 : 8;
        if (x.nh.indexOf(t) >= 0) s += w.test(x.nh) ? 6 : 2;
        if (x.nx.indexOf(t) >= 0) s += w.test(x.nx) ? 3 : 0.5;
        if (!s) return null;
        sc += s;
      }
      return { x: x, s: sc };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 12);
    sel = 0;
    if (!hits.length) { res.innerHTML = '<div class="empty">Nincs találat erre: „' + esc(q.value.trim()) + '”.</div>'; return; }
    res.innerHTML = hits.map(function (h, i) {
      return '<a href="' + ROOT + h.x.u + '"' + (i === 0 ? ' class="on"' : "") + "><b>" + esc(h.x.t) + "</b><small>" + esc(h.x.s) + "</small><p>" + snippet(h.x, terms) + "</p></a>";
    }).join("");
  }
  function open() {
    if (!box) return;
    box.hidden = false;
    document.body.style.overflow = "hidden";
    q.value = "";
    q.focus();
    res.innerHTML = '<div class="empty">Töltés…</div>';
    load().then(run).catch(function () { res.innerHTML = '<div class="empty">A kereső most nem érhető el.</div>'; });
  }
  function close() { if (box) { box.hidden = true; document.body.style.overflow = ""; } }
  document.querySelectorAll("[data-kereso]").forEach(function (b) { b.addEventListener("click", open); });
  if (box) {
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    box.querySelector("[data-srch-close]").addEventListener("click", close);
    q.addEventListener("input", function () { if (data) run(); });
    q.addEventListener("keydown", function (e) {
      var as = res.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!as.length) return;
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + as.length) % as.length;
        as.forEach(function (a, i) { a.classList.toggle("on", i === sel); });
        as[sel].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && as[sel]) { location.href = as[sel].href; }
    });
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
    else if (e.key === "Escape") { close(); menu(false); }
  });
})();
