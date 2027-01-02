function store(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) {
    return null;
  }
}
var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* The English copy lives in the page. Only bundled translations contain HTML. */
var LANG = document.documentElement.dataset.lang;
var locales = { en: EN_JS, fr: FR, es: ES, ar: AR };
function t(key) {
  return locales[LANG][key] ?? EN_JS[key] ?? key;
}
function localText(fr, en, es, ar) {
  return { fr, en, es, ar }[LANG] ?? en;
}
function cvLanguage(lang) {
  return lang === "fr" ? "fr" : "en";
}

(function () {
  const html = document.documentElement;
  const picker = document.getElementById("lang-switch");
  const toggle = document.getElementById("locale-button");
  const menu = document.getElementById("locale-menu");
  const code = document.getElementById("locale-code");
  const items = Array.from(menu.querySelectorAll("[data-locale]"));
  const nodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const attrs = [];
  for (const el of nodes) el.__en = el.innerHTML;
  for (const el of document.querySelectorAll("[data-i18n-attr]")) {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":").map(s => s.trim());
      if (attr && key) attrs.push({ el, attr, key, original: el.getAttribute(attr) });
    }
  }
  function apply(lang) {
    if (!Object.hasOwn(locales, lang)) return;
    // Stay on the same card or form when translations change the height of the page.
    const focusLine = Math.min(420, innerHeight * 0.45);
    const anchor = lang !== LANG && scrollY > 0 &&
      Array.from(document.querySelectorAll("section[id], main .reveal, .form-card, footer"))
        .reverse()
        .find(el => {
          const rect = el.getBoundingClientRect();
          return rect.top <= focusLine && rect.bottom > focusLine;
        });
    const top = anchor && anchor.getBoundingClientRect().top;
    LANG = lang;
    html.lang = html.dataset.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    const dict = locales[lang];
    for (const el of nodes) el.innerHTML = dict[el.dataset.i18n] ?? el.__en;
    for (const { el, attr, key, original } of attrs) el.setAttribute(attr, dict[key] ?? original);
    document.title = t("meta.title");
    document.getElementById("meta-desc").content = t("meta.desc");
    document.getElementById("og-title").content = t("meta.ogtitle");
    document.getElementById("og-desc").content = t("meta.ogdesc");
    document.querySelectorAll("[data-cv]").forEach(a => a.href = CV_FILE[cvLanguage(lang)]);
    code.textContent = lang.toUpperCase();
    for (const item of items) {
      const selected = item.dataset.locale === lang;
      item.setAttribute("aria-checked", String(selected));
      if (selected) toggle.setAttribute("aria-label", t("a11y.lang") + ", " + item.querySelector("bdi").textContent);
    }
    document.getElementById("year").textContent = new Date().getFullYear();
    renderCerts();
    document.dispatchEvent(new Event("portfolio:language"));
    if (window.__typedSet) window.__typedSet(TYPED[lang]);
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
  }
  function show(open, focusIndex) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open && focusIndex !== undefined) items[focusIndex].focus({ preventScroll: true });
  }
  let timer;
  function select(lang) {
    show(false);
    toggle.focus({ preventScroll: true });
    clearTimeout(timer);
    store("lang", lang);
    if (lang === LANG || RM) {
      html.classList.remove("lang-out");
      if (lang !== LANG) apply(lang);
      return;
    }
    html.classList.add("lang-out");
    timer = setTimeout(() => {
      try { apply(lang); } finally { html.classList.remove("lang-out"); }
    }, 160);
  }
  toggle.addEventListener("click", e => {
    const selected = items.findIndex(b => b.dataset.locale === LANG);
    show(menu.hidden, e.detail === 0 ? selected : undefined);
  });
  items.forEach(b => b.addEventListener("click", () => select(b.dataset.locale)));
  picker.addEventListener("keydown", e => {
    const i = items.indexOf(e.target);
    const n = items.length;
    if (e.key === "Escape" && !menu.hidden) {
      e.preventDefault();
      show(false);
      toggle.focus({ preventScroll: true });
      return;
    }
    if (menu.hidden && !["ArrowUp", "ArrowDown"].includes(e.key)) return;
    const next = { ArrowUp: i < 0 ? n - 1 : (i + n - 1) % n, ArrowDown: (i + 1) % n, Home: 0, End: n - 1 };
    if (Object.hasOwn(next, e.key)) {
      e.preventDefault();
      show(true, next[e.key]);
    }
  });
  for (const event of ["focusin", "pointerdown"]) {
    document.addEventListener(event, e => {
      if (!menu.hidden && !picker.contains(e.target)) show(false);
    });
  }
  window.__applyLang = apply;
})();

/* ── MACHINE À ÉCRIRE ── */
(function () {
  var el = document.getElementById("typed");
  if (!el) return;
  var timer = null,
    words = [],
    w = 0,
    c = 0,
    del = true;
  function tick() {
    var cur = words[w];
    if (del) {
      c--;
      el.textContent = cur.slice(0, Math.max(c, 0));
      if (c <= 0) {
        del = false;
        w = (w + 1) % words.length;
      }
      timer = setTimeout(tick, 35);
    } else {
      cur = words[w];
      c++;
      el.textContent = cur.slice(0, c);
      if (c >= cur.length) {
        del = true;
        timer = setTimeout(tick, 2000);
      } else timer = setTimeout(tick, 60);
    }
  }
  window.__typedSet = function (list) {
    clearTimeout(timer);
    words = list;
    w = 0;
    el.textContent = list[0];
    if (RM) return;
    c = list[0].length;
    del = true;
    timer = setTimeout(tick, document.getElementById("ad-intro") ? 4800 : 2200);
  };
})();

/* ── SCHÉMA RAG ── */
(function () {
  var cv = document.getElementById("pipeline-canvas");
  if (!cv) return;
  var cx = cv.getContext("2d");
  var NODES = [
    { l: "Documents", c: "#64748B" },
    { l: "Embeddings", c: "#1F4FBF" },
    { l: "ChromaDB", c: "#0E7490" },
    { l: "Ollama", c: "#7C3AED" },
    { l: "FastAPI", c: "#059669" },
    { l: "React", c: "#E25A1C" },
  ];
  var active = 0,
    ms = 650,
    last = 0,
    card = cv.closest(".project-card");
  function nw(l) {
    return Math.max(60, l.length * 6.4 + 18);
  }
  function draw() {
    if (!cv.offsetWidth) return;
    NODES[0].l = t("proj.documents");
    NODES[1].l = t("proj.vectors");
    var W = Math.max(200, cv.parentElement.clientWidth - 24),
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.style.width = W + "px";
    cv.style.height = "54px";
    cv.width = W * dpr;
    cv.height = 54 * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var dk = document.documentElement.dataset.theme === "dark";
    cx.clearRect(0, 0, W, 54);
    var AW = 18,
      ws = NODES.map(function (n) {
        return nw(n.l);
      }),
      tot =
        ws.reduce(function (a, b) {
          return a + b;
        }, 0) +
        AW * (NODES.length - 1);
    var sc = Math.min(1, (W - 8) / tot),
      x = (W - tot * sc) / 2,
      nh = 28,
      ny = 13,
      fs = Math.max(9, Math.round(10.5 * sc));
    cx.font = "500 " + fs + "px Inter, NotoNaskh, system-ui, sans-serif";
    cx.textBaseline = "middle";
    cx.textAlign = "center";
    NODES.forEach(function (nd, i) {
      var w = ws[i] * sc,
        act = RM || i === active;
      if (i > 0) {
        var as = AW * sc,
          ia = !RM && i === active;
        cx.strokeStyle = ia ? nd.c : dk ? "#3A3A3A" : "#B8BEC9";
        cx.lineWidth = ia ? 1.8 : 1;
        cx.globalAlpha = ia ? 1 : 0.6;
        cx.beginPath();
        cx.moveTo(x - as, 27);
        cx.lineTo(x - 2, 27);
        cx.stroke();
        cx.beginPath();
        cx.moveTo(x - 7 * sc, 23);
        cx.lineTo(x - 2, 27);
        cx.lineTo(x - 7 * sc, 31);
        cx.stroke();
        cx.globalAlpha = 1;
      }
      cx.globalAlpha = act ? 1 : 0.5;
      cx.fillStyle = nd.c;
      var r = 6;
      cx.beginPath();
      cx.moveTo(x + r, ny);
      cx.lineTo(x + w - r, ny);
      cx.quadraticCurveTo(x + w, ny, x + w, ny + r);
      cx.lineTo(x + w, ny + nh - r);
      cx.quadraticCurveTo(x + w, ny + nh, x + w - r, ny + nh);
      cx.lineTo(x + r, ny + nh);
      cx.quadraticCurveTo(x, ny + nh, x, ny + nh - r);
      cx.lineTo(x, ny + r);
      cx.quadraticCurveTo(x, ny, x + r, ny);
      cx.closePath();
      cx.fill();
      cx.fillStyle = "#fff";
      cx.fillText(nd.l, x + w / 2, ny + nh / 2 + 0.5);
      cx.globalAlpha = 1;
      x += w + AW * sc;
    });
  }
  var activeTimer;
  function animate() {
    active = (active + 1) % NODES.length;
    draw();
    activeTimer = setTimeout(animate, ms);
  }
  function toggle(on) {
    clearTimeout(activeTimer);
    if (on && !RM && !document.hidden) activeTimer = setTimeout(animate, ms);
  }
  if (card) {
    card.addEventListener("mouseenter", function () {
      ms = 300;
    });
    card.addEventListener("mouseleave", function () {
      ms = 650;
    });
  }
  draw();
  new IntersectionObserver(function (es) {
    toggle(es[0].isIntersecting);
    if (es[0].isIntersecting) draw();
  }).observe(cv);
  document.addEventListener("visibilitychange", function () {
    toggle(
      cv.offsetWidth > 0 &&
        cv.getBoundingClientRect().bottom > 0 &&
        cv.getBoundingClientRect().top < innerHeight,
    );
  });
  window.addEventListener("resize", draw);
  document.addEventListener("portfolio:language", draw);
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
})();

/* ── PROGRESSION ── */
(function () {
  var bar = document.getElementById("scroll-progress");
  window.addEventListener(
    "scroll",
    function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    },
    { passive: true },
  );
})();

/* ── APPARITION + COMPTEURS ── */
(function () {
  var els = document.querySelectorAll(".reveal");
  function count(el) {
    var target = +el.dataset.count;
    if (RM) {
      el.textContent = target;
      return;
    }
    var t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1100, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    requestAnimationFrame(step);
  }
  function show(el) {
    el.classList.add("visible");
    el.querySelectorAll("[data-count]").forEach(count);
  }
  if (!("IntersectionObserver" in window)) {
    els.forEach(show);
    return;
  }
  var obs = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          show(e.target);
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  els.forEach(function (el) {
    obs.observe(el);
  });
})();

/* ── LIEN ACTIF ── */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var links = document.querySelectorAll("[data-sec]");
  var obs = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("active", l.dataset.sec === e.target.id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );
  document.querySelectorAll("section[id]").forEach(function (s) {
    obs.observe(s);
  });
})();

/* ── THÈME ── */
document.getElementById("theme-toggle").addEventListener("click", function () {
  var root = document.documentElement;
  var next = root.dataset.theme === "dark" ? "light" : "dark";
  root.classList.add("switching-theme");
  root.dataset.theme = next;
  // Appliquer la palette avant de restaurer les transitions de survol.
  void getComputedStyle(document.body).backgroundColor;
  root.classList.remove("switching-theme");
  store("theme", next);
});

/* ── NOTIFICATION + COPIE EMAIL ── */
var toastTimer;
function showToast(msg) {
  var el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    el.classList.remove("show");
  }, 2400);
}
/* ── DÉMARRAGE ── */
window.__applyLang(LANG);
