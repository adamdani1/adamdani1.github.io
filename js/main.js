function store(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch (e) {
    return null;
  }
}
var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── LANGUE FR / EN ── */
var LANG = document.documentElement.dataset.lang || "en";
function t(key) {
  return LANG === "fr"
    ? FR[key] !== undefined
      ? FR[key]
      : EN_JS[key] || key
    : EN_JS[key] !== undefined
      ? EN_JS[key]
      : key;
}

(function () {
  var html = document.documentElement;
  var nodes = [].slice.call(document.querySelectorAll("[data-i18n]"));
  var attrNodes = [].slice.call(document.querySelectorAll("[data-i18n-attr]"));
  nodes.forEach(function (el) {
    el.__en = el.innerHTML;
  });
  attrNodes.forEach(function (el) {
    el.__enAttrs = {};
    el.getAttribute("data-i18n-attr")
      .split(";")
      .forEach(function (p) {
        var a = p.split(":")[0].trim();
        if (a) el.__enAttrs[a] = el.getAttribute(a);
      });
  });
  function setMeta(id, attr, val) {
    var m = document.getElementById(id);
    if (m) m.setAttribute(attr, val);
  }
  function apply(lang) {
    var anchor = null,
      top = 0;
    if (lang !== LANG) {
      var focusLine = Math.min(210, window.innerHeight * 0.3);
      anchor = Array.from(document.querySelectorAll("section[id]")).find(function (s) {
        var r = s.getBoundingClientRect();
        return r.top <= focusLine && r.bottom > focusLine;
      });
      if (anchor) top = anchor.getBoundingClientRect().top;
    }
    LANG = lang;
    html.lang = lang;
    html.dataset.lang = lang;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (lang === "fr") {
        if (FR[k] !== undefined) el.innerHTML = FR[k];
        else {
          el.innerHTML = el.__en;
          if (window.console) console.warn("Traduction manquante :", k);
        }
      } else el.innerHTML = el.__en;
    });
    attrNodes.forEach(function (el) {
      el.getAttribute("data-i18n-attr")
        .split(";")
        .forEach(function (p) {
          var parts = p.split(":"),
            a = (parts[0] || "").trim(),
            k = (parts[1] || "").trim();
          if (!a || !k) return;
          el.setAttribute(a, lang === "fr" && FR[k] !== undefined ? FR[k] : el.__enAttrs[a]);
        });
    });
    document.title = t("meta.title");
    setMeta("meta-desc", "content", t("meta.desc"));
    setMeta("og-title", "content", t("meta.ogtitle"));
    setMeta("og-desc", "content", t("meta.ogdesc"));
    document.querySelectorAll("[data-cv]").forEach(function (a) {
      a.setAttribute("href", CV_FILE[lang]);
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    renderCerts();
    document.dispatchEvent(new Event("portfolio:language"));
    if (window.__typedSet) window.__typedSet(TYPED[lang]);
    if (anchor) {
      window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
    }
  }
  function set(lang) {
    if (lang === LANG) return;
    store("lang", lang);
    if (RM) {
      apply(lang);
      return;
    }
    html.classList.add("lang-out");
    setTimeout(function () {
      apply(lang);
      html.classList.remove("lang-out");
    }, 200);
  }
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      set(b.dataset.lang);
    });
  });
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
    timer = setTimeout(tick, 2200);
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
    cx.font = "500 " + fs + "px Inter,system-ui,sans-serif";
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
