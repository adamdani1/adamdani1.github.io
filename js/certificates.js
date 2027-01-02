/* ── CERTIFICATIONS (défilement fluide, sans clic) ── */
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}
function fmtDate(d) {
  if (!d) return "";
  if (d.length === 4) return d;
  var p = d.split("-");
  try {
    return new Date(+p[0], +p[1] - 1, 1).toLocaleDateString(localText("fr-FR", "en-GB", "es-ES", "ar-MA"), {
      month: "short",
      year: "numeric",
    });
  } catch (e) {
    return d;
  }
}
var ISS_LOGO = {
  Huawei: "huawei",
  Oracle: "oracle",
  Simplilearn: "simplilearn",
  AWS: "aws",
  SHEilds: "sheilds",
};
function issLogo(k) {
  var f = ISS_LOGO[k.split(" · ")[0]];
  return f ? '<img src="assets/logos/' + f + '.png" alt="" onerror="this.remove()">' : "";
}
function certCard(c, clone) {
  var cats = c.cats
    .map(function (k) {
      return '<span class="mini">' + t("cert.cat." + k) + "</span>";
    })
    .join("");
  return (
    '<article data-file="' +
    esc(c.file) +
    '" class="cc' +
    (clone ? " clone" : "") +
    '"' +
    (clone ? ' aria-hidden="true"' : "") +
    ">" +
    '<div class="cc-img"><img src="assets/certificates/' +
    c.file +
    '.jpg" alt="' +
    (clone ? "" : esc(c.name)) +
    '" loading="lazy" draggable="false" width="720" height="540"><span class="cc-tag">' +
    issLogo(c.issuer) +
    esc(c.issuer) +
    "</span></div>" +
    '<div class="cc-info"><h3 class="cc-name"><button type="button" class="cc-zoom" ' +
    (clone ? 'tabindex="-1"' : "") +
    ">" +
    esc(c.name) +
    '</button></h3><div class="cc-meta"><span>' +
    fmtDate(c.date) +
    '</span><span class="cc-cats">' +
    cats +
    "</span></div></div></article>"
  );
}
function renderCerts() {
  var stage = document.getElementById("cert-stage"),
    iss = document.getElementById("cert-issuers"),
    tot = document.getElementById("cert-total");
  if (!stage) return;
  var rows = [[], []];
  CERTS.forEach(function (c, i) {
    rows[i % 2].push(c);
  });
  stage.innerHTML = rows
    .map(function (r, ri) {
      var set = r
        .map(function (c) {
          return certCard(c, false);
        })
        .join("");
      var cl = r
        .map(function (c) {
          return certCard(c, true);
        })
        .join("");
      return '<div class="cert-row' + (ri ? " rev" : "") + '">' + set + cl + cl + "</div>";
    })
    .join("");
  [].forEach.call(stage.querySelectorAll(".cert-row"), function (row) {
    var d = Math.max(30, Math.round(row.scrollWidth / 3 / 42));
    row.style.setProperty("--dur", d + "s");
  });
  if (iss) {
    var order = [];
    CERTS.forEach(function (c) {
      var k = c.issuer.split(" · ")[0];
      if (order.indexOf(k) < 0) order.push(k);
    });
    iss.innerHTML = order
      .map(function (k) {
        var l = ISS_LOGO[k];
        return (
          '<span class="issuer-pill">' +
          (l ? '<img src="assets/logos/' + l + '.png" alt="" onerror="this.remove()">' : "") +
          esc(k) +
          "</span>"
        );
      })
      .join("");
  }
}
