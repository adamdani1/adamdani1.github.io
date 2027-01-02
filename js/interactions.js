/* Navigation, projets et formulaire. Les variables de langue et de contact sont définies dans config.js et translations.js. */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const list = (selector) => [...document.querySelectorAll(selector)];
  const tr = localText;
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
      showToast(tr(
        "Adresse sélectionnée. Utilisez la commande Copier.",
        "Address selected. Use Copy.",
        "Dirección seleccionada. Usa la opción Copiar.",
        "تم تحديد العنوان. استخدم أمر النسخ.",
      ));
    }
  };

  // The grid and the carousel use the same ten records.
  const stage = $("#cert-stage"),
    view = $("#cert-view"),
    dialog = $("#cert-dialog");
  function certView() {
    const grid = stage.classList.contains("grid");
    view.textContent = grid ? tr("Défilement", "Carousel", "Carrusel", "عرض متحرك") : tr("Tout afficher", "View all", "Ver todas", "عرض الكل");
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
    message = $("#cf-msg"),
    fields = [$("#cf-name"), $("#cf-email"), message],
    context = $(".context"),
    status = $("#cf-status"),
    success = $("#cf-success"),
    draft = $("#cf-draft"),
    manual = $("#cf-manual"),
    copyStatus = $("#cf-copy-status");
  // Let the localized validation messages handle direct sends. Drafts can be incomplete.
  form.noValidate = true;
  const canSend = !!form.elements.access_key.value && location.protocol !== "file:";
  const address = CONTACT_EMAIL;
  $("#cf-copy-address span").textContent = address;
  let chosen = null,
    busy = false,
    problem = "";
  const projectNames = () => [
    "Marbio RAG",
    "HealthBridge AI",
    tr("Prédiction du diabète", "Diabetes prediction", "Predicción de la diabetes", "التنبؤ بالسكري"),
    "VITATECH",
    "Smart Parking",
    tr("Internat UIB", "UIB dormitory", "Residencia de la UIB", "السكن الجامعي"),
  ];
  const reasons = {
    intern: () =>
      tr(
        "Précisez la mission, le lieu et les dates du stage…",
        "Describe the role, location and internship dates…",
        "Indica las tareas, el lugar y las fechas de las prácticas…",
        "اذكر المهام والمكان وتواريخ التدريب…",
      ),
    project: () =>
      tr(
        "Que souhaitez-vous réaliser ? Parlez-moi du besoin et du délai envisagé…",
        "What would you like to build? Tell me about your goals and timeline…",
        "¿Qué quieres crear? Cuéntame qué necesitas y para cuándo…",
        "ما الذي ترغب في إنجازه؟ اشرح لي احتياجاتك والموعد المتوقع…",
      ),
    collab: () =>
      tr(
        "Présentez votre équipe et ce que nous pourrions faire ensemble…",
        "Tell me about your team and how we could work together…",
        "Cuéntame quién forma parte de tu equipo y cómo podríamos colaborar…",
        "عرّفني بفريقك وكيف يمكننا التعاون…",
      ),
    other: () => tr(
      "Comment puis-je vous aider ?",
      "How can I help?",
      "¿Cómo puedo ayudarte?",
      "كيف يمكنني مساعدتك؟",
    ),
  };
  const notices = {
    offline: () => tr(
      "Vous êtes hors ligne. Reconnectez-vous ou copiez votre message.",
      "You’re offline. Reconnect or copy your message.",
      "No tienes conexión. Vuelve a conectarte o copia el mensaje.",
      "لا يوجد اتصال بالإنترنت. أعد الاتصال أو انسخ الرسالة.",
    ),
    failed: () => tr(
      "Le service a refusé l’envoi. Votre texte est conservé. Vous pouvez utiliser votre messagerie.",
      "The service declined the message. Your text is still here. You can use your email instead.",
      "El servicio rechazó el envío. Conservamos tu texto para que puedas enviarlo por correo.",
      "رفضت الخدمة إرسال الرسالة. لا يزال النص هنا ويمكنك إرساله عبر بريدك الإلكتروني.",
    ),
    uncertain: () => tr(
      "Envoi non confirmé. Votre texte est conservé. Patientez avant de le renvoyer pour éviter un doublon.",
      "Delivery is unconfirmed. Your text is still here. Wait before resending to avoid a duplicate.",
      "No se ha confirmado el envío. El texto sigue aquí. Espera antes de reenviarlo para evitar duplicados.",
      "لم يتأكّد الإرسال. لا يزال النص هنا. انتظر قبل تكرار المحاولة لتجنّب إرسال الرسالة مرتين.",
    ),
    rate: () => tr(
      "Trop de tentatives. Réessayez plus tard ou utilisez votre messagerie.",
      "Too many requests. Try again later or use your email instead.",
      "Demasiados intentos. Inténtalo más tarde o usa tu correo electrónico.",
      "محاولات كثيرة. حاول لاحقًا أو استخدم بريدك الإلكتروني.",
    ),
    recent: () => tr(
      "Ce message a déjà été accepté par le service d’envoi.",
      "The mail service already accepted this message.",
      "El servicio de correo ya ha aceptado este mensaje.",
      "سبق أن قبلت خدمة البريد هذه الرسالة.",
    ),
  };
  const want = $("#want-time"),
    day = $("#day"),
    hour = $("#hour"),
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const recent = new Map();
  const dateISO = (d) =>
    [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  const slot = () => new Date(day.value + "T" + hour.value);
  const timeError = () => tr(
    "Choisissez une date et une heure à venir.",
    "Choose a date and time in the future.",
    "Elige una fecha y una hora futuras.",
    "اختر تاريخًا ووقتًا لاحقين.",
  );
  function update() {
    day.min = dateISO(new Date());
    $("#time-options").hidden = !want.checked;
    $("#zone").textContent =
      tr("Heure locale · ", "Local time · ", "Hora local · ", "التوقيت المحلي · ") +
      tz +
      tr(
        " · À confirmer par e-mail",
        " · Subject to email confirmation",
        " · Pendiente de confirmación por correo",
        " · في انتظار التأكيد عبر البريد الإلكتروني",
      );
    if (!want.checked) $("#time-error").textContent = "";
    else if ($("#time-error").textContent) $("#time-error").textContent = timeError();
    const value = form.elements.topic.value;
    context.hidden = chosen === null;
    if (chosen !== null) context.querySelector("span").textContent = projectNames()[chosen];
    message.placeholder =
      chosen === null
        ? reasons[value]()
        : tr(
          "Que souhaitez-vous savoir sur ce projet ?",
          "What would you like to know about this project?",
          "¿Qué quieres saber sobre este proyecto?",
          "ماذا تريد أن تعرف عن هذا المشروع؟",
        );
    $("#meter").textContent = message.value.length + " / 3000";
    send.hidden = !canSend;
    send.disabled = !canSend || busy;
    send.querySelector("span").textContent = busy
      ? tr("Envoi en cours…", "Sending…", "Enviando…", "جارٍ الإرسال…")
      : tr("Envoyer le message", "Send message", "Enviar mensaje", "إرسال الرسالة");
    status.hidden = !problem;
    status.textContent = problem ? notices[problem]() : "";
    if (draft.open) refreshDraft();
  }
  function validate(el) {
    const v = el.value.trim();
    let error = "";
    if (el.id === "cf-name" && !v) error = tr("Indiquez votre nom.", "Enter your name.", "Escribe tu nombre.", "أدخل اسمك.");
    if (el.id === "cf-email" && (!el.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)))
      error = tr(
        "Vérifiez l’adresse e-mail.",
        "Check your email address.",
        "Comprueba la dirección de correo.",
        "تحقّق من عنوان البريد الإلكتروني.",
      );
    if (el === message && !v) error = tr("Ajoutez votre message.", "Write a message.", "Escribe un mensaje.", "اكتب رسالة.");
    $("#" + el.id + "-error").textContent = error;
    el.setAttribute("aria-invalid", String(!!error));
    return !error;
  }
  function clearCopy() {
    copyStatus.textContent = "";
    manual.value = "";
    manual.hidden = true;
    $("#cf-app-help").hidden = true;
  }
  function writeAgain() {
    success.hidden = true;
    form.hidden = false;
    problem = "";
    clearCopy();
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
      chosen = i;
      form.elements.topic.value = "project";
      writeAgain();
    };
  });
  context.querySelector("button").onclick = () => {
    clearCopy();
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
    clearCopy();
    $("#time-error").textContent = "";
    if (e.target.name === "topic" && e.target.value !== "project") chosen = null;
    if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
    update();
  });

  function validSlot() {
    return day.value && hour.value && slot().getTime() > Date.now() &&
      slot().getHours() === Number(hour.value.slice(0, 2));
  }

  // Both routes use the same subject, project and local/Moroccan interview times.
  function readMessage() {
    const [name, email, note] = fields.map((el) => el.value.trim());
    const topic = $(".topics input:checked + span").textContent;
    const project = chosen === null ? "" : projectNames()[chosen];
    const subject = ["Portfolio", topic, project, name].filter(Boolean).join(" · ").replace(/[\r\n]/g, " ");
    const time = want.checked && validSlot()
      ? tr("Créneau proposé", "Proposed time", "Horario propuesto", "الموعد المقترح") + " · " + day.value + " " + hour.value +
        " (" + tz + ")\nMohammedia · " +
        new Intl.DateTimeFormat(tr("fr-FR", "en-GB", "es-ES", "ar-MA"), {
          timeZone: "Africa/Casablanca", dateStyle: "long", timeStyle: "short",
        }).format(slot())
      : "";
    const body = [note, time].filter(Boolean).join("\n\n");
    const signature = JSON.stringify([name, email, note, form.elements.topic.value, chosen,
      want.checked ? [day.value, hour.value] : null]);
    return { name, email, topic, project, subject, body, signature };
  }

  function draftBody({ body, name, email }) {
    return [body, [name, email].filter(Boolean).join("\n")].filter(Boolean).join("\n\n");
  }

  function refreshDraft() {
    const data = readMessage();
    const text = draftBody(data);
    const subject = encodeURIComponent(data.subject);
    const body = "&body=" + encodeURIComponent(text.replace(/\r?\n/g, "\r\n"));
    const recipient = encodeURIComponent(address);
    const links = [
      [$("#cf-gmail"), "https://mail.google.com/mail/?view=cm&fs=1&to=" + recipient + "&su=" + subject],
      [$("#cf-outlook"), "https://outlook.live.com/mail/0/deeplink/compose?to=" + recipient + "&subject=" + subject],
      [$("#cf-mailto"), "mailto:" + address + "?subject=" + subject],
    ];
    // Some mail clients truncate long URLs. Keep the full message available for copying.
    const long = links.some(([, url]) => url.length + body.length > 1900);
    for (const [link, url] of links) link.href = long ? url : url + body;
    $("#cf-long").hidden = !long;
    $("#cf-slot-note").hidden = !want.checked || validSlot();
    $("#cf-copy-text").hidden = !text;
  }
  draft.addEventListener("toggle", () => {
    if (draft.open) refreshDraft();
    else clearCopy();
  });
  $("#cf-mailto").onclick = () => { $("#cf-app-help").hidden = false; };

  async function copy(text, confirmation) {
    clearCopy();
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = confirmation;
    } catch {
      manual.hidden = false;
      manual.value = text;
      manual.focus();
      manual.select();
      copyStatus.textContent = tr(
        "Texte sélectionné. Utilisez la commande Copier.",
        "Text selected. Use Copy.",
        "Texto seleccionado. Usa la opción Copiar.",
        "تم تحديد النص. استخدم أمر النسخ.",
      );
    }
  }
  $("#cf-copy-address").onclick = () => copy(address, t("toast.copied"));
  $("#cf-copy-text").onclick = () =>
    copy(draftBody(readMessage()), tr("Message copié.", "Message copied.", "Mensaje copiado.", "تم نسخ الرسالة."));

  function showProblem(kind) {
    problem = kind;
    draft.open = true;
    update();
    const rect = status.getBoundingClientRect();
    if (rect.top >= innerHeight || rect.bottom <= 0)
      showToast(tr(
        "Vérifiez le statut dans Contact.",
        "Check the status in Contact.",
        "Consulta el estado en Contacto.",
        "تحقّق من حالة الرسالة في قسم التواصل.",
      ));
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!canSend || busy || form.elements.botcheck.checked) return;
    const invalid = fields.filter((el) => !validate(el));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    if (want.checked && !validSlot()) {
      $("#time-error").textContent = timeError();
      (!day.value || day.value < day.min ? day : hour).focus();
      return;
    }
    if (!navigator.onLine) return showProblem("offline");
    const { name, email, topic, project, subject, body, signature } = readMessage();
    for (const [key, record] of recent) {
      if (record.until <= Date.now()) recent.delete(key);
    }
    if (recent.has(signature)) return showProblem(recent.get(signature).kind);
    const payload = new FormData(form);
    payload.set("name", name);
    payload.set("email", email);
    payload.set("subject", subject);
    payload.set("topic", topic);
    payload.set("message", body);
    if (project) payload.set("project", project);

    busy = true;
    problem = "";
    update();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
        signal: controller.signal,
        redirect: "error",
      });
      if (response.status === 429) return showProblem("rate");
      if (response.status >= 400 && response.status < 500) return showProblem("failed");
      const json = await response.json();
      if (json.success === false) return showProblem("failed");
      if (!response.ok || json.success !== true) throw new Error("Unconfirmed submission");
      recent.set(signature, { kind: "recent", until: Date.now() + 300000 });
      // A response to an earlier draft must never erase edits made during the request.
      if (signature !== readMessage().signature) {
        showToast(tr(
          "Message précédent accepté. Vos modifications sont conservées.",
          "Previous message accepted. Your edits are still here.",
          "Se aceptó el mensaje anterior. Tus cambios siguen aquí.",
          "تم قبول الرسالة السابقة. ما زالت تعديلاتك هنا.",
        ));
        return;
      }
      const inForm = form.contains(document.activeElement);
      form.reset();
      draft.open = false;
      clearCopy();
      chosen = null;
      refreshDraft();
      form.hidden = true;
      success.hidden = false;
      if (inForm) success.focus({ preventScroll: true });
      const rect = success.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0)
        showToast(tr(
          "Message accepté par le service d’envoi.",
          "Message accepted by the mail service.",
          "El servicio de correo ha aceptado el mensaje.",
          "قبلت خدمة البريد الرسالة.",
        ));
    } catch {
      recent.set(signature, { kind: "uncertain", until: Date.now() + 30000 });
      showProblem("uncertain");
    } finally {
      clearTimeout(timer);
      busy = false;
      update();
    }
  });
  if (!canSend) draft.open = true;
  function language() {
    clearCopy();
    list(".project-chat span").forEach(
      (el) => (el.textContent = tr("Échanger sur ce projet", "Discuss this project", "Hablar del proyecto", "ناقش المشروع")),
    );
    fields.filter((el) => el.getAttribute("aria-invalid") === "true").forEach(validate);
    certView();
    update();
  }
  document.addEventListener("portfolio:language", language);
  language();
})();
