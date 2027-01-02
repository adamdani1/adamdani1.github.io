(function () {
  var t = null,
    l = null;
  try {
    t = localStorage.getItem("theme");
    l = localStorage.getItem("lang");
  } catch (e) {}
  var d = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var nav = (navigator.language || "en").toLowerCase();
  var de = document.documentElement;
  de.dataset.theme = t || (d ? "dark" : "light");
  var languages = ["en", "fr", "es", "ar"];
  var browser = nav.split("-")[0];
  var lang = languages.includes(l) ? l : languages.includes(browser) ? browser : "en";
  de.dataset.lang = de.lang = lang;
  de.dir = lang === "ar" ? "rtl" : "ltr";
})();
