/* Navigation, projets et formulaire. Les variables de langue et de contact sont définies dans config.js et translations.js. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const list = (selector) => [...document.querySelectorAll(selector)];
  const tr = (fr, en) => (LANG === "fr" ? fr : en);
  const menu = $("#mobile-menu"),
    burger = $("#hamburger");
  function toggleMenu(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  }
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  document.addEventListener("click", (e) => {
    if (!burger.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      toggleMenu(false);
      burger.focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (!menu.contains(e.target) && !burger.contains(e.target)) toggleMenu(false);
  });
  matchMedia("(min-width:1151px)").addEventListener("change", () => toggleMenu(false));
  $("#copy-mail").onclick = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast(t("toast.copied"));
    } catch {
      const range = document.createRange();
      range.selectNodeContents($(".info-tile .tile-value"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      showToast(tr("Adresse sélectionnée. Utilisez la commande Copier.", "Address selected. Use Copy."));
    }
  };

  // The grid and the carousel use the same ten records.
  const stage = $("#cert-stage"),
    view = $("#cert-view"),
    dialog = $("#cert-dialog");
  function certView() {
    const grid = stage.classList.contains("grid");
    view.textContent = grid ? tr("Défilement", "Carousel") : tr("Tout afficher", "View all");
    view.setAttribute("aria-pressed", String(grid));
  }
  view.onclick = () => {
    stage.classList.toggle("grid");
    certView();
  };
  stage.addEventListener("click", (e) => {
    const card = e.target.closest(".cc");
    if (!card) return;
    const c = CERTS.find((v) => v.file === card.dataset.file);
    $("#cert-heading").textContent = c.name + " · " + c.issuer;
    $("#cert-large").src = card.querySelector(".cc-img > img").src;
    $("#cert-large").alt = c.name;
    dialog.showModal();
  });
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  const cards = list(".project-card");
  const categories = [["ai", "web"], ["ai"], ["ai"], ["iot"], ["iot"], ["web"]];
  const buttons = list(".project-filters button");
  buttons.forEach(
    (button) =>
      (button.onclick = () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        const kind = button.dataset.kind;
        cards.forEach((card, i) => {
          card.hidden = kind !== "all" && !categories[i].includes(kind);
        });
      }),
  );

  const form = $("#contact-form"),
    send = $("#cf-btn"),
    message = $("#cf-msg");
  const fields = [$("#cf-name"), $("#cf-email"), message],
    chips = list(".topics input");
  const context = $(".context"),
    failure = $("#cf-fail"),
    success = $("#cf-success"),
    fallback = $("#email-fallback");
  const pending = document.createElement("div");
  pending.id = "cf-pending";
  pending.setAttribute("role", "status");
  pending.setAttribute("aria-live", "polite");
  pending.hidden = true;
  form.after(pending);
  let awaitingConfirmation = false;
  const projectNames = () => [
    "Marbio RAG",
    "HealthBridge AI",
    tr("Prédiction du diabète", "Diabetes prediction"),
    "VITATECH",
    "Smart Parking",
    tr("Internat UIB", "UIB dormitory"),
  ];
  const reasons = {
    intern: () =>
      tr(
        "Précisez la mission, le lieu et les dates du stage…",
        "Describe the role, location and internship dates…",
      ),
    project: () =>
      tr(
        "Que souhaitez-vous réaliser ? Parlez-moi du besoin et du délai envisagé…",
        "What would you like to build? Tell me about your goals and timeline…",
      ),
    collab: () =>
      tr(
        "Présentez votre équipe et ce que nous pourrions faire ensemble…",
        "Tell me about your team and how we could work together…",
      ),
    other: () => tr("Comment puis-je vous aider ?", "How can I help?"),
  };
  const errors = {
    failure: () =>
      tr(
        "Confirmation indisponible. Votre message a peut-être déjà été reçu. Votre texte est conservé ici. Évitez de le renvoyer immédiatement.",
        "No confirmation yet. Your message may already have arrived. Your text is still here. Please avoid sending it again right away.",
      ),
    activation: () =>
      tr(
        "Le service attend une confirmation de l’adresse de réception. Utilisez votre messagerie pour cet envoi.",
        "The recipient’s address is awaiting confirmation. Please use your email app.",
      ),
    rate: () =>
      tr(
        "Trop de tentatives. Réessayez plus tard ou utilisez votre messagerie.",
        "Too many requests. Try again later or use your email app.",
      ),
  };
  let chosen = null,
    busy = false,
    problem = "";
  const want = $("#want-time"),
    day = $("#day"),
    hour = $("#hour"),
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  let previous = "",
    blockedUntil = 0;
  const dateISO = (d) =>
    [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  const slot = () => new Date(day.value + "T" + hour.value);
  function update() {
    day.min = dateISO(new Date());
    $("#time-options").hidden = !want.checked;
    $("#zone").textContent =
      tr("Heure locale · ", "Local time · ") +
      tz +
      tr(" · À confirmer par e-mail", " · Subject to email confirmation");
    if (!want.checked) $("#time-error").textContent = "";
    const value = form.elements.topic.value;
    context.hidden = chosen === null;
    if (chosen !== null) context.querySelector("span").textContent = projectNames()[chosen];
    message.placeholder =
      chosen === null
        ? reasons[value]()
        : tr(
            "Que souhaitez-vous savoir sur ce projet ?",
            "What would you like to know about this project?",
          );
    $("#meter").textContent = message.value.length + " / 3000";
    pending.hidden = !awaitingConfirmation;
    if (awaitingConfirmation) {
      pending.textContent = tr(
        "En attente de confirmation du service d’envoi. Vous pouvez continuer à parcourir cette page. Inutile de renvoyer votre message.",
        "Waiting for the mail service to confirm. You can keep browsing this page. Please don’t send your message again.",
      );
    }
    send.disabled = busy;
    send.setAttribute("aria-busy", String(busy));
    send.querySelector("span").textContent = busy
      ? tr("Envoi en cours…", "Sending…")
      : tr("Envoyer le message", "Send message");
    failure.hidden = !problem;
    if (problem) failure.querySelector("p").textContent = errors[problem]();
    else fallback.removeAttribute("href");
  }
  function validate(el) {
    const v = el.value.trim();
    let error = "";
    if (el.id === "cf-name" && !v) error = tr("Indiquez votre nom.", "Enter your name.");
    if (el.id === "cf-email" && (!el.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)))
      error = tr("Vérifiez l’adresse e-mail.", "Check your email address.");
    if (el === message && !v) error = tr("Ajoutez votre message.", "Write a message.");
    $("#" + el.id + "-error").textContent = error;
    el.setAttribute("aria-invalid", String(!!error));
    return !error;
  }
  function writeAgain() {
    success.hidden = true;
    form.hidden = false;
    problem = "";
    update();
  }
  cards.forEach((card, i) => {
    const link = document.createElement("a");
    link.className = "project-chat";
    link.href = "#contact";
    link.innerHTML =
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6q0-2 2-2Z"/><path d="M7 9h10M7 13h6"/></svg><span></span>';
    card.querySelector(".p-body").append(link);
    link.onclick = () => {
      if (busy) return;
      chosen = i;
      form.elements.topic.value = "project";
      writeAgain();
    };
  });
  context.querySelector("button").onclick = () => {
    chosen = null;
    problem = "";
    update();
    message.focus();
  };
  $("#cf-success button").onclick = () => {
    writeAgain();
    fields[0].focus();
  };
  form.addEventListener("input", (e) => {
    problem = "";
    document.getElementById("time-error").textContent = "";
    if (e.target.name === "topic" && e.target.value !== "project") chosen = null;
    if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
    update();
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy || form.elements._honey.value) return;
    const invalid = fields.filter((el) => !validate(el));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const [name, email, note] = fields.map((el) => el.value.trim());
    if (
      want.checked &&
      (!day.value ||
        !hour.value ||
        !Number.isFinite(slot().getTime()) ||
        slot().getTime() <= Date.now() ||
        slot().getHours() !== Number(hour.value.slice(0, 2)))
    ) {
      $("#time-error").textContent = tr(
        "Choisissez une date et une heure à venir.",
        "Choose a date and time in the future.",
      );
      (!day.value || day.value < day.min ? day : hour).focus();
      return;
    }
    const when = want.checked
      ? "\n\n" +
        tr("Créneau proposé", "Proposed time") +
        " · " +
        day.value +
        " " +
        hour.value +
        " (" +
        tz +
        ")\nMohammedia · " +
        new Intl.DateTimeFormat("fr-FR", {
          timeZone: "Africa/Casablanca",
          dateStyle: "long",
          timeStyle: "short",
        }).format(slot())
      : "";
    const body = note + when;
    const topic = $(".topics input:checked + span").textContent;
    const project = chosen === null ? "" : projectNames()[chosen];
    const subject = ["Portfolio", topic, project, name]
      .filter(Boolean)
      .join(" · ")
      .replace(/[\r\n]/g, " ");
    const payload = {
      name,
      email,
      message: body,
      topic,
      _subject: subject,
      _template: "table",
      _honey: "",
    };
    if (project) payload.project = project;
    const alternate =
      "mailto:" +
      CONTACT_EMAIL +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body + "\n\n" + name + "\n" + email);
    const signature = JSON.stringify(payload);
    if (previous === signature && Date.now() < blockedUntil) {
      showToast(
        tr(
          "Tentative récente. Patientez avant de réessayer.",
          "Recent attempt. Please wait before retrying.",
        ),
      );
      return;
    }
    previous = signature;
    blockedUntil = Date.now() + 60000;
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 90000);
    const slow = setTimeout(() => {
      awaitingConfirmation = true;
      const rect = send.getBoundingClientRect();
      const visible = rect.top < innerHeight && rect.bottom > 0;
      form.hidden = true;
      update();
      if (visible) pending.scrollIntoView({ block: "nearest" });
    }, 4000);
    busy = true;
    problem = "";
    update();
    fields.forEach((el) => (el.readOnly = true));
    want.disabled = day.disabled = hour.disabled = true;
    chips.forEach((el) => (el.disabled = true));
    context.querySelector("button").disabled = true;
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (response.status === 429) {
        problem = "rate";
        return;
      }
      const json = await response.json();
      if (response.status === 409) {
        problem = "failure";
        return;
      }
      if (/activat|confirm your email/i.test(String(json.message))) {
        problem = "activation";
        return;
      }
      if (!response.ok || !(json.success === true || json.success === "true")) throw new Error();
      pending.hidden = true;
      blockedUntil = Date.now() + 300000;
      form.reset();
      chosen = null;
      form.hidden = true;
      success.hidden = false;
      const rect = success.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) {
        success.focus({ preventScroll: true });
        success.scrollIntoView({ block: "nearest" });
      }
    } catch {
      blockedUntil = Date.now() + 60000;
      problem = "failure";
    } finally {
      clearTimeout(timer);
      clearTimeout(slow);
      const rect = pending.getBoundingClientRect();
      const inView = !awaitingConfirmation || (rect.top < innerHeight && rect.bottom > 0);
      awaitingConfirmation = false;
      form.hidden = !success.hidden;
      busy = false;
      want.disabled = day.disabled = hour.disabled = false;
      fields.forEach((el) => (el.readOnly = false));
      chips.forEach((el) => (el.disabled = false));
      context.querySelector("button").disabled = false;
      update();
      if (problem) {
        fallback.href = alternate;
        if (inView) failure.scrollIntoView({ block: "nearest" });
      }
    }
  });
  function language() {
    list(".project-chat span").forEach(
      (el) => (el.textContent = tr("Échanger sur ce projet", "Discuss this project")),
    );
    fields.filter((el) => el.getAttribute("aria-invalid") === "true").forEach(validate);
    certView();
    update();
  }
  document.addEventListener("portfolio:language", language);
  language();
})();
