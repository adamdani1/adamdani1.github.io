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
  de.dataset.lang = l === "fr" || l === "en" ? l : nav.indexOf("fr") === 0 ? "fr" : "en";
})();
