(() => {
  const $ = (s, e = document) => e.querySelector(s),
    all = (s, e = document) => [...e.querySelectorAll(s)];
  const t = localText;
  const svg = (path, w = 20) =>
    '<svg width="' +
    w +
    '" height="' +
    w +
    '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    path +
    '"/></svg>';
  const x = svg("M6 6l12 12M6 18 18 6"),
    play = svg("M7 4v16l13-8Z", 16),
    book = svg("M5 3h10l4 4v14H5ZM8 12h8m-8 4h6M14 3v6h5", 17);
  const askIcon = svg("M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM7 11h2l2-4 2 8 2-4h3", 21);
  const html = (parent, tag, cls, content = "") => {
    const el = document.createElement(tag);
    el.className = cls;
    el.innerHTML = content;
    parent.append(el);
    return el;
  };
  const btn = (parent, cls, content, action) => {
    const b = html(parent, "button", cls, content);
    b.type = "button";
    b.onclick = action;
    return b;
  };
  const cards = all(".project-card"),
    cases = () => [
      "MARBIO RAG",
      "HealthBridge AI",
      t("Prédiction du diabète", "Diabetes prediction", "Predicción de la diabetes", "التنبؤ بالسكري"),
      "VITATECH",
      "Smart Parking",
      t("Internat UIB", "UIB dormitory", "Residencia de la UIB", "السكن الجامعي"),
    ];
  const modal = html(
    document.body,
    "dialog",
    "lab-modal",
    '<header><h2 id="lab-title"></h2><button class="lab-close">' +
      x +
      '</button></header><div class="lab-body"></div>',
  );
  modal.setAttribute("aria-labelledby", "lab-title");
  const pane = $(".lab-body"),
    close = () => modal.close();
  let dispose = null,
    version = 0;
  $(".lab-close").onclick = close;
  modal.onclose = () => {
    version++;
    dispose?.();
    dispose = null;
    pane.replaceChildren();
  };
  modal.onclick = (e) => {
    if (e.target === modal) close();
  };
  function open(title) {
    $(".lab-close").ariaLabel = t("Fermer", "Close", "Cerrar", "إغلاق");
    $("#lab-title").textContent = title;
    pane.replaceChildren();
    modal.showModal();
    modal.scrollTop = 0;
    return ++version;
  }
  function cv() {
    open(t("CV d’Adam Dani", "Adam Dani · CV", "CV de Adam Dani", "السيرة الذاتية لآدم داني"));
    const preview = html(pane, "div", "cv-preview");
    function render(language) {
      const file = CV_FILE[language];
      const label = language === "fr"
        ? t("Consulter le CV en français au format PDF", "View the French CV as a PDF", "Ver el CV en francés en PDF", "عرض السيرة الذاتية الفرنسية بصيغة PDF")
        : t("Consulter le CV en anglais au format PDF", "View the English CV as a PDF", "Ver el CV en inglés en PDF", "عرض السيرة الذاتية الإنجليزية بصيغة PDF");
      preview.innerHTML =
        '<div class="cv-tools"><a class="btn-primary" target="_blank" rel="noopener" href="' +
        file + '">' + t("Ouvrir le PDF", "Open PDF", "Abrir PDF", "فتح ملف PDF") +
        '</a><a class="project-chat" download href="' + file + '">' +
        t("Télécharger le CV", "Download CV", "Descargar CV", "تحميل السيرة الذاتية") +
        '</a></div><a href="' + file +
        '" target="_blank" rel="noopener"><img class="cv-page" src="assets/images/cv-' +
        language.toUpperCase() + '-1.jpg" alt="' + label + '"></a>';
    }
    if (LANG === "ar" || LANG === "es") {
      const options = choices(pane, ["Français", "English"], i => render(i ? "en" : "fr"), 1);
      pane.insertBefore(options, preview);
    } else render(cvLanguage(LANG));
  }
  const cvLinks = all(".btn-cv,[data-cv].mobile-link");
  all("[data-cv]").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (!e.ctrlKey && !e.metaKey && (cvLinks.includes(a) || LANG === "es" || LANG === "ar")) {
        e.preventDefault();
        cv();
      }
    }),
  );
  const demoBtns = cards.map((c, i) => {
    const chat = $(".project-chat", c);
    const actions = html($(".p-body", c), "div", "demo-actions");
    const b = btn(actions, "case-open", "", () => showProject(i));
    actions.append(chat);
    return b;
  });
  function showProject(i) {
    const v = open(cases()[i]);
    const frame = html(pane, "div", "lab-experiment");
    [rag, bridge, metrics, watch, parking, dorm][i](frame, v);
    const description = html(pane, "div", "project-note");
    const details = all(".project-desc")[i];
    html(description, "h3", "", t("Le projet", "Project overview", "Resumen del proyecto", "نبذة عن المشروع"));
    html(description, "p", "").textContent = details.innerText || details.textContent;
    const challenges = [
      [
        "Conserver le lien entre un extrait et sa page lors de la recherche. Chaque passage indexé garde une référence au document source.",
        "Keep the connection between each excerpt and its page. Every indexed passage retains its source reference.",
        "Cada fragmento indexado conserva la referencia a su página para localizar el texto en el documento original.",
        "يحتفظ كل مقطع مفهرس بمرجع إلى صفحته ليتسنّى العثور عليه في الوثيقة الأصلية.",
      ],
      [
        "Prévoir les passages entre langues dès la conception du parcours. Le dossier décrit les rôles et les étapes avant tout développement.",
        "Plan language changes before development. The design specifies roles and workflow steps.",
        "El diseño prevé cambios de idioma durante la interacción. El equipo definió las etapas y funciones antes del desarrollo.",
        "راعى التصميم الانتقال بين اللغات أثناء الاستخدام، وحدّد الفريق الأدوار والمراحل قبل بدء التطوير.",
      ],
      [
        "Comparer les modèles sur les mêmes observations. Pour cette nouvelle analyse, les médianes et les paramètres de normalisation sont appris sur le seul ensemble d’entraînement.",
        "Compare models on the same records. This rerun fits imputation and scaling on training data alone.",
        "Los modelos se comparan con los mismos registros. En la nueva evaluación, las medianas y los parámetros de normalización se calculan solo con el conjunto de entrenamiento.",
        "قورنت النماذج على السجلات نفسها. في التقييم الجديد تُحسب القيم الوسيطة ومعاملات التطبيع من بيانات التدريب وحدها.",
      ],
      [
        "Loger la carte, l’écran et la batterie dans le même boîtier. Les vues SolidWorks montrent la disposition prévue des composants.",
        "Fit the board, screen and battery in a single housing. The SolidWorks views show the planned arrangement.",
        "La placa, la pantalla y la batería comparten la misma carcasa. Los diseños de SolidWorks muestran cómo se distribuyen.",
        "يجب أن تتّسع علبة واحدة للوحة والشاشة والبطارية. توضّح تصاميم SolidWorks ترتيب المكوّنات.",
      ],
      [
        "Gérer les limites de capacité. La simulation empêche le compteur de sortir de la plage autorisée.",
        "Handle capacity limits. The simulation prevents the counter from going out of range.",
        "La simulación respeta la capacidad máxima y bloquea la entrada cuando no quedan plazas.",
        "تراعي المحاكاة الطاقة الاستيعابية وتمنع الدخول عند امتلاء الموقف.",
      ],
      [
        "Adapter la navigation aux deux publics sur mobile. La plateforme a été développée avec HTML, CSS et JavaScript.",
        "Adapt navigation to two audiences on mobile. The platform was built with HTML, CSS and JavaScript.",
        "Adapté la navegación móvil a estudiantes y personal. La plataforma utiliza HTML, CSS y JavaScript.",
        "كيّفت التنقّل عبر الهاتف مع احتياجات الطلبة والموظفين. بُنيت المنصة باستخدام HTML وCSS وJavaScript.",
      ],
    ];
    html(description, "h3", "", t("Défi technique", "Engineering challenge", "Reto técnico", "التحدّي التقني"));
    html(description, "p", "").textContent = t(...challenges[i]);
    html(description, "div", "tags").innerHTML = $(".tags", cards[i]).innerHTML;
    btn(
      description,
      "project-chat",
      askIcon + t("Échanger sur ce projet", "Discuss this project", "Hablar del proyecto", "ناقش المشروع"),
      () => {
        close();
        $(".project-chat", cards[i]).click();
      },
    );
  }
  function choices(host, labels, callback, active = 0) {
    const holder = html(host, "div", "lab-options");
    const bs = labels.map((label, i) => btn(holder, "choice", label, () => select(i)));
    function select(i) {
      bs.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      callback(i);
    }
    select(active);
    return holder;
  }
  function rag(host) {
    html(host, "h3", "", t(
      "Comment fonctionne MARBIO RAG ?",
      "How does MARBIO RAG work?",
      "¿Cómo funciona MARBIO RAG?",
      "كيف يعمل نظام MARBIO RAG؟",
    ));
    const stages = [
      [
        t("Question", "Question", "Pregunta", "السؤال"),
        t(
          "L’utilisateur pose sa question dans l’interface React reliée à la gestion documentaire de MARBIO.",
          "The user asks a question in the React interface connected to MARBIO’s document system.",
          "El usuario escribe su pregunta en la interfaz React conectada al gestor documental de MARBIO.",
          "يطرح المستخدم سؤاله عبر واجهة React المتصلة بنظام إدارة الوثائق في MARBIO.",
        ),
      ],
      [
        t("Documents", "Documents", "Documentos", "الوثائق"),
        t(
          "FastAPI transmet la question au système de recherche. ChromaDB retrouve les passages proches du sens de la question.",
          "FastAPI passes the question to the retrieval system. ChromaDB finds passages with similar meaning.",
          "FastAPI envía la consulta al buscador. ChromaDB recupera los fragmentos cuyo significado se aproxima a la pregunta.",
          "ترسل FastAPI السؤال إلى نظام البحث، وتسترجع ChromaDB المقاطع الأقرب إليه في المعنى.",
        ),
      ],
      [
        t("Réponse", "Answer", "Respuesta", "الإجابة"),
        t(
          "Llama 3.2, exécuté localement avec Ollama, formule une réponse à partir des extraits. Le document et la page permettent de la vérifier.",
          "Llama 3.2 runs locally with Ollama and answers from the excerpts. Readers can check the document and page cited.",
          "Llama 3.2 se ejecuta localmente con Ollama y responde a partir de los fragmentos. La cita indica el documento y la página para verificar la información.",
          "يعمل نموذج Llama 3.2 محليًا عبر Ollama ويصوغ الإجابة استنادًا إلى المقاطع. يمكن التحقق منها بالرجوع إلى الوثيقة والصفحة المذكورتين.",
        ),
      ],
    ];
    const steps = html(host, "ol", "steps-ad");
    for (const [name, desc] of stages) {
      const li = html(steps, "li", "");
      html(li, "strong", "", name);
      html(li, "p", "", desc);
    }
  }
  function metrics(host) {
    const labels = [
      t("Exactitude", "Accuracy", "Exactitud", "نسبة التصنيف الصحيح"),
      t("Précision", "Precision", "Precisión", "الإحكام"),
      t("Rappel", "Recall", "Exhaustividad", "الاسترجاع"),
      "F1",
    ];
    const measures = ([a, b, c, d]) => [
      (a + d) / (a + b + c + d),
      d / (d + b),
      d / (d + c),
      (2 * d) / (2 * d + b + c),
    ];
    const fmt = (n) =>
      (n * 100).toLocaleString(LANG, { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + " %";
    const explain = [
      [
        "Part de toutes les prédictions correctes.",
        "Share of all predictions that are correct.",
        "Proporción de predicciones correctas sobre el total.",
        "نسبة التنبؤات الصحيحة من إجمالي التنبؤات.",
      ],
      [
        "Part des prédictions positives qui sont correctes.",
        "Share of positive predictions that are correct.",
        "Proporción de predicciones positivas que son correctas.",
        "نسبة التنبؤات الإيجابية الصحيحة من مجموع التنبؤات الإيجابية.",
      ],
      [
        "Part des cas positifs retrouvés par le modèle.",
        "Share of positive examples detected.",
        "Proporción de casos positivos que detecta el modelo.",
        "نسبة الحالات الإيجابية التي اكتشفها النموذج.",
      ],
      [
        "Moyenne harmonique de la précision et du rappel.",
        "Harmonic mean of precision and recall.",
        "Media armónica de la precisión y la exhaustividad.",
        "المتوسط التوافقي للإحكام والاسترجاع.",
      ],
    ];
    html(
      host,
      "p",
      "lab-caption",
      t(
        "Nouvelle évaluation · Pima · 614 observations d’entraînement et 154 de test",
        "New evaluation · Pima · 614 training and 154 test records",
        "Nueva evaluación · Pima · 614 registros de entrenamiento y 154 de prueba",
        "تقييم جديد · بيانات Pima · 614 سجلًا للتدريب و154 للاختبار",
      ),
    );
    const modelName = i => i === 0
      ? t("Forêt aléatoire", "Random Forest", "Bosque aleatorio", "غابة عشوائية")
      : results.models[i].label;
    const chart = html(host, "div", "chart"),
      matrix = html(host, "div", "matrix");
    let metric = 0,
      selected = 0;
    function draw() {
      chart.replaceChildren();
      results.models.forEach(({ cm }, i) => {
        const val = measures(cm)[metric];
        const bar = btn(
          chart,
          "metric",
          "<span>" +
            (i === 1 ? t("Régr. logistique", "Logistic", "Reg. logística", "انحدار لوجستي") : modelName(i)) +
            '</span><i><b style="width:' +
            val * 100 +
            '%"></b></i><strong>' +
            fmt(val) +
            "</strong>",
          () => {
            selected = i;
            draw();
            $(".metric[aria-pressed=true]", host).focus({ preventScroll: true });
          },
        );
        bar.setAttribute("aria-pressed", String(selected === i));
      });
      html(chart, "p", "", t(...explain[metric]));
      const m = results.models[selected];
      matrix.innerHTML =
        "<h4>" +
        t("Matrice de confusion", "Confusion matrix", "Matriz de confusión", "مصفوفة الالتباس") +
        " · " +
        (selected === 1 ? t("Régression logistique", "Logistic regression", "Regresión logística", "الانحدار اللوجستي") : modelName(selected)) +
        "</h4><div>" +
        m.cm
          .map(
            (n, k) =>
              '<span class="' +
              (k === 0 || k === 3 ? "good" : "") +
              '">' +
              t(
                ["Vrais négatifs", "Faux positifs", "Faux négatifs", "Vrais positifs"][k],
                ["True negatives", "False positives", "False negatives", "True positives"][k],
                ["Verdaderos negativos", "Falsos positivos", "Falsos negativos", "Verdaderos positivos"][k],
                ["سلبيات صحيحة", "إيجابيات كاذبة", "سلبيات كاذبة", "إيجابيات صحيحة"][k],
              ) +
              "<strong>" +
              n +
              "</strong></span>",
          )
          .join("") +
        "</div>";
    }
    const opts = choices(host, labels, (i) => {
      metric = i;
      draw();
    });
    host.insertBefore(opts, chart);
    html(
      host,
      "details",
      "excerpt",
      "<summary>" +
        t(
          "Méthode et résultats d’origine",
          "Method and original results",
          "Método y resultados originales",
          "المنهجية والنتائج الأصلية",
        ) +
        "</summary><p>" +
        t(
          "Séparation stratifiée 80/20, graine 42. Forêt de 200 arbres, régression logistique et SVM à noyau RBF. La présentation d’origine rapporte 117 bonnes réponses sur 154, soit 76,0 % pour la forêt. Le découpage d’origine n’était pas fixé. Les chiffres du graphique proviennent de la nouvelle exécution.",
          "Stratified 80/20 split, seed 42. Forest of 200 trees, logistic regression and RBF SVM. The original presentation reported 117 correct predictions out of 154 (76.0%) for the forest with no fixed split seed. Chart values come from the new run.",
          "División estratificada 80/20 con semilla 42. Se comparan un bosque de 200 árboles, una regresión logística y una SVM con núcleo RBF. La presentación original indicó 117 aciertos de 154 (76,0 %) para el bosque, sin fijar la semilla de la división. El gráfico muestra la nueva evaluación.",
          "تقسيم طبقي بنسبة 80/20 وبذرة عشوائية قيمتها 42. تشمل المقارنة غابة عشوائية من 200 شجرة، وانحدارًا لوجستيًا ونموذج SVM بنواة RBF. أورد العرض الأصلي 117 تصنيفًا صحيحًا من 154 للغابة، أي 76٪، دون تثبيت بذرة التقسيم. يعرض الرسم نتائج التقييم الجديد.",
        ) +
        " scikit-learn " +
        results.version +
        ".</p></details>",
    );
    html(
      host,
      "p",
      "lab-caption",
      t(
        "Projet universitaire de classification, sans usage diagnostique.",
        "Academic classification project. No diagnostic use.",
        "Proyecto académico de clasificación. No tiene uso diagnóstico.",
        "مشروع أكاديمي للتصنيف، لا يُستخدم للتشخيص.",
      ),
    );
  }
  let loading;
  async function watch(host, v) {
    html(
      host,
      "p",
      "lab-caption",
      t(
        "Reconstitution 3D inspirée des plans SolidWorks · Mesures simulées",
        "3D interpretation of the SolidWorks design · Simulated readings",
        "Recreación 3D del diseño de SolidWorks · Lecturas simuladas",
        "نموذج ثلاثي الأبعاد مستوحى من تصميم SolidWorks · قراءات محاكاة",
      ),
    );
    const mount = html(
      host,
      "div",
      "watch",
      '<canvas tabindex="0"></canvas><img class="fallback-watch" src="assets/images/assembly.jpg" alt="SolidWorks"><small data-vitals></small>',
    );
    const controls = html(mount, "div", "lab-options");
    btn(controls, "choice", t("Vue éclatée", "Exploded view", "Vista de despiece", "تفكيك الأجزاء"), () => {}).dataset.explode = "";
    btn(controls, "choice", t("Recentrer", "Reset", "Centrar", "إعادة التوسيط"), () => {}).dataset.reset = "";
    const hint = t(
      "Glissez sur le bracelet ou utilisez les flèches du clavier.",
      "Drag the watch or use the arrow keys.",
      "Arrastra la pulsera o usa las flechas del teclado.",
      "اسحب السوار أو استخدم أسهم لوحة المفاتيح.",
    );
    $("canvas", mount).ariaLabel = hint;
    html(mount, "p", "", hint);
    const info = html(host, "p", "component");
    const notes = [
      [
        "L’écran OLED 128 × 64 affiche les valeurs. La courbe de cette démo est synthétique.",
        "The 128 × 64 OLED shows the readings. The waveform in this demo is synthetic.",
        "La pantalla OLED de 128 × 64 muestra las lecturas. La curva de esta demostración es sintética.",
        "تعرض شاشة OLED بدقة 128 × 64 القراءات. المنحنى في هذا العرض اصطناعي.",
      ],
      [
        "La carte Arduino Nano 33 IoT pilote l’acquisition et l’affichage.",
        "An Arduino Nano 33 IoT controls sampling and display.",
        "Una placa Arduino Nano 33 IoT controla la adquisición y la visualización de datos.",
        "تتحكم لوحة Arduino Nano 33 IoT في جمع البيانات وعرضها.",
      ],
      [
        "Le document de conception prévoit les modules MLX90614 et MKB0805.",
        "The design document lists the MLX90614 and MKB0805 modules.",
        "El documento de diseño especifica los módulos MLX90614 y MKB0805.",
        "تحدّد وثيقة التصميم وحدتي MLX90614 وMKB0805.",
      ],
      [
        "La batterie Li-Po alimente le montage.",
        "A Li-Po battery powers the electronics.",
        "Una batería Li-Po alimenta el circuito.",
        "تزوّد بطارية Li-Po الدارة بالطاقة.",
      ],
    ];
    const opts = choices(
      host,
      ["OLED", "Arduino", t("Capteurs", "Sensors", "Sensores", "المستشعرات"), t("Batterie", "Battery", "Batería", "البطارية")],
      (i) => (info.textContent = t(...notes[i])),
    );
    host.insertBefore(opts, info);
    html(
      host,
      "details",
      "excerpt",
      "<summary>" +
        t(
          "Voir les plans SolidWorks du projet",
          "View original SolidWorks designs",
          "Ver los diseños originales de SolidWorks",
          "عرض تصاميم SolidWorks الأصلية",
        ) +
        '</summary><div class="plans"><img src="assets/images/bracelet.jpg" alt="VITATECH"><img src="assets/images/assembly.jpg" alt="VITATECH"></div></details>',
    );
    try {
      if (!window.mountBracelet)
        await (loading ??= new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "js/vendor/watch.js";
          s.onload = resolve;
          s.onerror = reject;
          document.head.append(s);
        }));
      if (version === v) dispose = window.mountBracelet(mount, LANG === "fr");
    } catch {
      mount.classList.add("no-gl");
      loading = null;
    }
  }
  function parking(host) {
    html(
      host,
      "p",
      "lab-caption",
      t(
        "Le projet a été simulé dans Proteus. Ici, un exemple simplifié montre comment les capteurs commandent la barrière. Faites entrer ou sortir une voiture pour suivre le compteur.",
        "Adam simulated the system in Proteus. This simplified example shows how sensors control the gate. Move a car in or out to see the count change.",
        "Simulé el sistema en Proteus. Este ejemplo simplificado muestra cómo los sensores controlan la barrera. Haz entrar o salir un coche para ver cómo cambia el contador.",
        "حاكيت النظام في Proteus. يوضّح هذا المثال المبسّط كيف تتحكم المستشعرات في الحاجز. أدخل سيارة أو أخرجها لمتابعة تغيّر العدّاد.",
      ),
    );
    const count = html(host, "h3", ""),
      spaces = html(host, "div", "parking");
    const row = html(host, "div", "lab-options"),
      status = html(host, "p", "park-event");
    status.setAttribute("role", "status");
    let n = 3;
    const enter = btn(row, "choice", t("Faire entrer une voiture", "Drive in", "Entrada de un coche", "إدخال سيارة"), () => draw(1));
    const leave = btn(row, "choice", t("Faire sortir une voiture", "Drive out", "Salida de un coche", "إخراج سيارة"), () => draw(-1));
    btn(row, "choice", t("Recommencer", "Reset", "Reiniciar", "البدء من جديد"), () => {
      n = 3;
      draw(0);
    });
    function draw(d) {
      n += d;
      spaces.innerHTML = Array.from(
        { length: 8 },
        (_, i) =>
          '<span class="' +
          (i < n ? "taken" : "") +
          '"><b>' +
          (i < n ? svg("M3 12l3-7h12l3 7v7H3ZM3 12h18M7 15h2m6 0h2", 23) : t("Libre", "Free", "Libre", "شاغر")) +
          "</b>A" +
          (i + 1) +
          "</span>",
      ).join("");
      count.textContent = t("Places libres", "Free spaces", "Plazas libres", "الأماكن الشاغرة") + " · " + (8 - n) + "/8";
      enter.disabled = n === 8;
      leave.disabled = !n;
      status.textContent =
        (d === 1
          ? t(
            "Entrée détectée. La voiture occupe la place A",
            "Entry detected. The car takes space A",
            "Entrada detectada. El coche ocupa la plaza A",
            "رُصد دخول سيارة إلى المكان A",
          ) +
            n +
            ". "
          : d === -1
            ? t(
              "Sortie détectée. La place A",
              "Exit detected. Space A",
              "Salida detectada. La plaza A",
              "رُصد خروج سيارة. المكان A",
            ) +
              (n + 1) +
              t(" se libère. ", " is now free. ", " queda libre. ", " أصبح شاغرًا. ")
            : t(
              "Trois voitures sont déjà garées sur les places bleues. ",
              "Three cars are parked in the blue spaces. ",
              "Ya hay tres coches en las plazas azules. ",
              "توجد ثلاث سيارات في الأماكن الزرقاء. ",
            )) +
        (n === 8
          ? t(
            "Parking complet. La barrière reste fermée jusqu’à la prochaine sortie.",
            "Full. The gate stays closed until a car leaves.",
            "Aparcamiento completo. La barrera permanecerá cerrada hasta que salga un coche.",
            "الموقف ممتلئ. سيبقى الحاجز مغلقًا حتى تخرج سيارة.",
          )
          : !n
            ? t(
              "Le parking est vide. Faites entrer une voiture.",
              "The lot is empty. Drive a car in.",
              "El aparcamiento está vacío. Haz entrar un coche.",
              "الموقف فارغ. أدخل سيارة.",
            )
            : t(
              "La barrière peut s’ouvrir pour la prochaine voiture.",
              "The gate can open for the next car.",
              "La barrera puede abrirse para el siguiente coche.",
              "يمكن فتح الحاجز للسيارة التالية.",
            ));
    }
    draw(0);
  }
  function bridge(host) {
    html(
      host,
      "p",
      "lab-caption",
      t(
        "CICSIC 2026 · Concept, sans application déployée",
        "CICSIC 2026 · Concept only",
        "CICSIC 2026 · Solo es un concepto",
        "CICSIC 2026 · تصوّر أولي فقط",
      ),
    );
    const lang = html(host, "div", "language-preview");
    const codes = ["fr", "en", "ar", "es"];
    const options = choices(host, ["Français", "English", "العربية", "Español"], (i) => {
      lang.dir = i === 2 ? "rtl" : "ltr";
      lang.lang = codes[i];
      lang.textContent = [
        "Bienvenue. Dans quelle langue souhaitez-vous échanger avec l’équipe ?",
        "Welcome. Which language would you like to use with the team?",
        "مرحبًا. ما اللغة التي تفضلها للتواصل مع الفريق؟",
        "Hola. ¿En qué idioma prefieres hablar con el equipo?",
      ][i];
    }, codes.indexOf(LANG));
    all("button", options).forEach((button, i) => button.lang = codes[i]);
    html(
      host,
      "p",
      "",
      t(
        "Exemple d’écran d’accueil multilingue imaginé pour illustrer le concept. Aucun renseignement médical n’est demandé.",
        "Illustrative multilingual welcome screen. No medical information is requested.",
        "Ejemplo de pantalla de bienvenida multilingüe para ilustrar la idea. No se solicita información médica.",
        "مثال لشاشة ترحيب متعددة اللغات لتوضيح الفكرة. لا يُطلب إدخال أي بيانات طبية.",
      ),
    );
  }
  function dorm(host) {
    html(
      host,
      "p",
      "lab-caption",
      t(
        "Maquette de navigation · Deux publics",
        "Navigation concept · Two audiences",
        "Prototipo de navegación · Dos tipos de usuarios",
        "نموذج للتنقّل · فئتان من المستخدمين",
      ),
    );
    const box = html(host, "div", "language-preview");
    choices(
      host,
      [t("Étudiant", "Student", "Estudiantes", "الطلبة"), t("Personnel", "Staff", "Personal", "الموظفون")],
      (i) =>
        (box.textContent = i
          ? t(
            "Connexion du personnel · Espace de gestion",
            "Staff login · Management area",
            "Acceso del personal · Área de gestión",
            "دخول الموظفين · مساحة الإدارة",
          )
          : t(
            "Connexion étudiante · Espace résident",
            "Student login · Resident area",
            "Acceso de estudiantes · Área de residentes",
            "دخول الطلبة · مساحة المقيمين",
          )),
    );
    html(
      host,
      "p",
      "",
      t(
        "Cette maquette présente la séparation des accès. Elle ne se connecte pas au service de l’université.",
        "This mock-up illustrates separate access paths. It does not connect to the university service.",
        "Este prototipo ilustra los accesos diferenciados. No se conecta al servicio de la universidad.",
        "يبيّن النموذج اختلاف مسارات الدخول. لا يتصل بخدمة الجامعة.",
      ),
    );
  }
  const techMap = {
    RAG: [0],
    "LLM (Ollama)": [0, "ollama"],
    Embeddings: [0],
    ChromaDB: [0],
    "scikit-learn": [2, "scikitlearn"],
    Python: [2, "python"],
    TensorFlow: [null, "tensorflow"],
    pandas: [2, "pandas"],
    numpy: [2, "numpy"],
    matplotlib: [2],
    JavaScript: [5, "javascript"],
    C: [null, "c"],
    "C++": [null, "cplusplus"],
    "SQL / MySQL": [null, "mysql"],
    FastAPI: [0, "fastapi"],
    React: [0, "react"],
    Vite: [0, "vite"],
    "REST APIs": [0],
    HTML5: [5, "html5"],
    CSS: [5, "css"],
    Arduino: [3, "arduino"],
    Proteus: [4, "proteus"],
    SolidWorks: [3],
    UML: [1, "uml"],
    "Linux (Ubuntu, Kali)": [null, "linux"],
  };
  all(".skill-card .tag").forEach((dest) => {
    const logo = techMap[dest.textContent]?.[1];
    if (logo)
      dest.insertAdjacentHTML(
        "afterbegin",
        '<svg width="16" height="16" fill="currentColor" aria-hidden="true"><use href="assets/tech.svg#tech-' +
          logo +
          '"/></svg>',
      );
  });
  const jobs = all(".exp-card");
  const nav = html($("#experience .section-header"), "div", "time-nav");
  const jobBtns = jobs.map((job, i) => {
    job.classList.add("time-item");
    return btn(nav, "choice", i ? "2025 · SUPTECH Santé" : "2026 · MARBIO", () => {
      job.scrollIntoView({ block: "start" });
      $(".exp-role", job).tabIndex = -1;
      $(".exp-role", job).focus({ preventScroll: true });
      jobBtns.forEach((b, n) => b.setAttribute("aria-pressed", String(i === n)));
    });
  });
  const identity =
    '<svg viewBox="0 0 77 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="assistant-monogram"><path fill="#ffffff" d="M0 42 23 4h10l11 38H33L26 17l-8 14h8l2.6 9H13l-1.2 2zm39-38h17c27 0 27 38 1 38h-8l-2.6-9H56c13 0 14-20 0-20H41.6Z"/><circle cx="72" cy="38" r="4.5" fill="#95f5ff"/></svg>';
  const launcher = btn(document.body, "ask-launch", identity + "<span>Ask Adam AI</span>", () =>
    toggle(true),
  );
  launcher.setAttribute("aria-controls", "ask-panel");
  const panel = html(
    document.body,
    "aside",
    "ask-panel",
    '<header><i class="assistant-badge">' +
      identity +
      "</i><div><strong>Ask Adam AI</strong><small></small></div><button>" +
      x +
      '</button></header><div class="chat-log" role="log" aria-live="polite"></div><div class="suggest"></div><form class="query"><input maxlength="260" required autocomplete="off"><button>' +
      svg("M21 3 3 10l7 3 4 8 7-18ZM10 13 21 3") +
      "</button></form>",
  );
  panel.id = "ask-panel";
  panel.ariaLabel = "Ask Adam AI";
  const log = $(".chat-log"),
    input = $("input", panel),
    send = $("form button", panel);
  let lastLanguage = LANG,
    prev = -1,
    pending = false;
  const clear = btn($("header", panel), "clear-chat", "↺", () => {
    if (!pending) {
      prev = -1;
      log.replaceChildren();
      localize();
      input.focus();
    }
  });
  $("header", panel).insertBefore(clear, $("header button", panel));
  function promptList(labels) {
    const area = $(".suggest", panel);
    area.replaceChildren();
    labels.forEach((label) => btn(area, "choice", label, () => ask(label)));
  }

  function toggle(open) {
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute("aria-expanded", String(open));
    if (open) {
      log.scrollTop = log.scrollHeight;
      input.focus({ preventScroll: true });
    }
  }
  toggle(false);
  $("header button:last-child", panel).onclick = () => {
    toggle(false);
    launcher.focus({ preventScroll: true });
  };
  document.addEventListener("keydown", (e) => {
    if (!panel.hidden && e.key === "Escape") {
      toggle(false);
      launcher.focus({ preventScroll: true });
    }
  });
  async function ask(raw) {
    if (pending || !raw.trim()) return;
    pending = true;
    send.disabled = true;
    clear.disabled = true;
    input.value = "";
    const q = raw.trim();
    html(log, "p", "question").textContent = q;
    const reply = html(log, "div", "reply", "…");
    log.scrollTop = log.scrollHeight;
    const language = adamIndex.language(q, lastLanguage);
    lastLanguage = language;
    const FR = language === "fr",
      ar = language === "ar";
    const pick = (fr, en, arabic, es) => ({ fr, en, ar: arabic, es })[language];
    $("small", panel).textContent = pick(
      "Réponses issues du portfolio",
      "Answers from the portfolio",
      "إجابات من الملف المهني",
      "Respuestas basadas en el portafolio",
    );
    input.ariaLabel = input.placeholder = pick(
      "Votre question sur Adam…",
      "Ask about Adam…",
      "اسأل عن آدم…",
      "Pregunta sobre Adam…",
    );
    input.dir = "auto";
    reply.dir = ar ? "rtl" : "ltr";
    reply.lang = language;
    reply.previousElementSibling.dir = "auto";
    reply.previousElementSibling.lang = language;
    const normalized = adamIndex.clean(q);
    const prior = adamIndex.rows[prev]?.[4];
    const follow =
      prior !== undefined &&
      (/^(et |and )?(son role|his role|quels outils|which tools|stack|technologies|outils|sa mission|what did he do|what tools did he use|quelles technologies|quels outils a t il utilises|avec quoi|comment ca marche)$/.test(
        normalized,
      ) || /^(su papel|que herramientas|su funcion)$/.test(normalized) || /^(ما دوره|ما الأدوات)/.test(q));
    const id = follow ? prev : adamIndex.rank(q, prev),
      row = adamIndex.rows[id];
    const demo = row?.[4],
      section = row?.[0] || "contact";
    const labels = {
      contact: ["Contact", "Contact", "التواصل", "Contacto"],
      about: ["Profil", "Profile", "الملف الشخصي", "Perfil"],
      hero: ["CV", "CV", "السيرة الذاتية", "CV"],
      experience: ["Expériences", "Experience", "الخبرات", "Experiencia"],
      projects: ["Projets", "Projects", "المشاريع", "Proyectos"],
      skills: ["Compétences", "Skills", "المهارات", "Competencias"],
      leadership: ["Engagements", "Leadership", "الأنشطة", "Liderazgo"],
      certifications: ["Certifications", "Certificates", "الشهادات", "Certificaciones"],
    };
    const projects = [
      "MARBIO RAG",
      "HealthBridge AI",
      pick("Prédiction du diabète", "Diabetes prediction", "التنبؤ بالسكري", "Predicción de la diabetes"),
      "VITATECH",
      "Smart Parking",
      pick("Internat UIB", "UIB dormitory", "السكن الجامعي", "Residencia de la UIB"),
    ];
    const answer = adamIndex.answers[language]?.[id] ?? row?.[FR ? 2 : 3];
    if (!answer) {
      prev = -1;
      reply.textContent = pick(
        "Je n’ai pas assez d’informations pour répondre avec certitude. Pouvez-vous préciser votre question ou choisir un sujet ci-dessous ?",
        "I don’t have enough information to answer confidently. Could you clarify or choose a topic below?",
        "لا أملك معلومات كافية للإجابة بدقة. هل يمكنك توضيح السؤال أو اختيار موضوع؟",
        "No tengo información suficiente para responder con certeza. ¿Puedes concretar la pregunta o elegir un tema?",
      );
    } else {
      prev = id;
      reply.textContent = answer;
      if (demo !== undefined && (follow || /\b(stack|tools|outils|technologies)\b/.test(normalized))) {
        const card = cards[demo];
        if (/role|mission|did he do|comment ca marche|su papel|su funcion/.test(normalized) || /ما دوره/.test(q)) {
          const d = $(".project-desc", card),
            src = locales[language][d.dataset.i18n] ?? d.__en;
          const tmp = document.createElement("template");
          tmp.innerHTML = src || "";
          reply.textContent =
            projects[demo] +
            " — " +
            (LANG === language ? d.textContent : tmp.content.textContent || answer);
        } else
          reply.textContent =
            projects[demo] +
            " — " +
            all(".tags .tag", card)
              .map((a) => a.textContent.trim())
              .join(" · ");
      }
      if ((id === 4 || id === 11) && (/combien|how many|cuant[oa]s/.test(normalized) || /كم/.test(q))) {
        const total = $('[data-i18n="stats.' + (id === 4 ? "projects" : "certs") + '"]')
          .previousElementSibling.dataset.count;
        reply.textContent =
          total +
          " " +
          pick(
            id === 4 ? "projets présentés." : "certifications présentées.",
            id === 4 ? "projects listed." : "certificates listed.",
            id === 4 ? "مشاريع معروضة." : "شهادات معروضة.",
            id === 4 ? "proyectos presentados." : "certificaciones presentadas.",
          );
      }
    }
    const label = demo !== undefined ? projects[demo] : pick(...(labels[section] || labels.contact));
    btn(reply, "source-link", book + label, () => {
      toggle(false);
      if (demo !== undefined) showProject(demo);
      else if (section === "hero") cv();
      else document.getElementById(section)?.scrollIntoView();
    });
    const choices = demo !== undefined
      ? [
          pick("Son rôle", "His role", "ما دوره؟", "Su papel"),
          pick("Quels outils ?", "Which tools?", "ما الأدوات؟", "¿Qué herramientas?"),
          pick("Proposer un entretien", "Schedule an interview", "اقتراح مقابلة", "Proponer una entrevista"),
        ]
      : id === 4
        ? ["MARBIO", "VITATECH", pick("Diabète", "Diabetes", "السكري", "Diabetes"), "Parking"]
        : id === 23 || id === 24
          ? [
              pick("Où étudie-t-il ?", "Where does he study?", "أين يدرس؟", "¿Dónde estudia?"),
              pick("Ses stages", "Internships", "تدريباته", "Prácticas"),
              pick("Le contacter", "Contact him", "كيف أتواصل معه؟", "Contactar con él"),
            ]
          : [
              pick("Ses projets", "Projects", "مشاريعه", "Sus proyectos"),
              pick("Ses compétences", "Skills", "مهاراته", "Sus competencias"),
              pick("Sa ville", "His city", "مدينته", "Su ciudad"),
              pick("CV", "CV", "السيرة الذاتية", "CV"),
            ];
    promptList(choices);
    $(".suggest", panel).lang = language;
    pending = false;
    send.disabled = false;
    clear.disabled = false;
    log.scrollTop = log.scrollHeight;
  }
  $("form", panel).onsubmit = (e) => {
    e.preventDefault();
    ask(input.value);
  };
  function localize() {
    lastLanguage = LANG;
    demoBtns.forEach(
      (b, i) =>
        (b.innerHTML =
          play +
          [
            t("Voir le fonctionnement", "How it works", "Cómo funciona", "كيف يعمل؟"),
            t("Explorer le concept", "Explore concept", "Explorar la idea", "استكشف الفكرة"),
            t("Comparer les modèles", "Compare models", "Comparar modelos", "قارن النماذج"),
            t("Manipuler en 3D", "Explore in 3D", "Explorar en 3D", "استكشف النموذج ثلاثي الأبعاد"),
            t("Comprendre le parking", "Explore parking", "Explorar el aparcamiento", "جرّب الموقف"),
            t("Voir les parcours", "View user flows", "Ver recorridos", "استعرض المسارات"),
          ][i]),
    );

    cvLinks.forEach((a) => (a.textContent = t("Consulter le CV", "View CV", "Ver CV", "السيرة الذاتية")));

    $("small", panel).textContent = t(
      "Réponses issues du portfolio",
      "Answers from the portfolio",
      "Respuestas basadas en el portafolio",
      "إجابات من الملف المهني",
    );
    launcher.ariaLabel = t("Interroger Ask Adam AI", "Open Ask Adam AI", "Abrir Ask Adam AI", "فتح مساعد آدم");
    clear.title = clear.ariaLabel = t("Nouvelle conversation", "New conversation", "Nueva conversación", "محادثة جديدة");
    $("header button:last-child", panel).ariaLabel = t("Fermer", "Close", "Cerrar", "إغلاق");
    send.ariaLabel = t("Envoyer", "Send", "Enviar", "إرسال");
    input.ariaLabel = input.placeholder = t("Votre question sur Adam…", "Ask about Adam…", "Pregunta sobre Adam…", "اسأل عن آدم…");
    if (!log.children.length || log.children.length === 1) {
      log.replaceChildren();
      html(
        log,
        "div",
        "reply",
        t(
          "Bonjour ! Je peux vous présenter les projets, les compétences et le parcours d’Adam. Que souhaitez-vous découvrir ?",
          "Hi! I can walk you through Adam’s work, skills and experience. What would you like to explore?",
          "¡Hola! Puedo contarte más sobre los proyectos, las competencias y la trayectoria de Adam. ¿Qué te gustaría saber?",
          "مرحبًا! يمكنني تعريفك بمشاريع آدم ومهاراته ومساره. ماذا تودّ أن تعرف؟",
        ),
      );
      log.firstElementChild.lang = LANG;
      log.firstElementChild.dir = LANG === "ar" ? "rtl" : "ltr";
    }
    const topics = $(".suggest");
    topics.lang = LANG;
    input.dir = "auto";
    topics.replaceChildren();
    [
      t("Ses compétences en IA", "AI skills", "Competencias en IA", "مهاراته في الذكاء الاصطناعي"),
      t("Projet MARBIO", "MARBIO project", "Proyecto MARBIO", "مشروع MARBIO"),
      t("Ses stages", "Internships", "Prácticas", "تدريباته"),
      t("Sa ville", "His city", "Su ciudad", "مدينته"),
    ].forEach((q) => btn(topics, "choice", q, () => ask(q)));
  }
  document.addEventListener("portfolio:language", localize);
  localize();
  const header = $("nav");
  const scroll = () => {
    header.classList.toggle("floating", scrollY > 36);
    launcher.classList.toggle("compact", scrollY > innerHeight * 0.6);
  };
  addEventListener("scroll", scroll, { passive: true });
  scroll();
})();
