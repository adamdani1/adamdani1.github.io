// Shared bilingual knowledge base. Each training example points to a verified answer and a page section.
function portfolioIndex() {
  const rows = [
    [
      "about",
      "Qui est Adam|profil|présente toi|tell me about yourself|who is Adam|background|présentation|à propos|parle moi de toi|introduction|résumé du profil|qui êtes vous|qui es tu",
      "Adam est ouvert aux stages et aux collaborations dans tous les secteurs, en IA, en développement web et en systèmes embarqués. Sa formation en Génie digital et IA en santé à SUPTECH Santé (UIB), à Mohammedia, lui apporte aussi une connaissance des besoins des équipes médicales.",
      "Adam welcomes internships and collaborations across all industries in AI, web development and embedded systems. He studies Digital Engineering and AI in Healthcare at SUPTECH Santé (UIB) in Mohammedia, which also gives him insight into medical teams’ needs.",
    ],
    [
      "skills",
      "skills|compétences|stack|technologies|programming languages|programming|coding languages|langages de programmation|outils|outils de développement|technical skills|programmation|tech stack|sait faire|compétences techniques|quels langages|code",
      "Adam utilise Python et scikit-learn pour les données, FastAPI pour les API et React ou JavaScript pour le web. Il utilise aussi Arduino, C, C++, Proteus et SolidWorks pour ses prototypes.",
      "Adam uses Python and scikit-learn for data, FastAPI for APIs and React or JavaScript for the web. He also works with Arduino, C, C++, Proteus and SolidWorks for prototypes.",
    ],
    [
      "skills",
      "IA|AI|machine learning|intelligence artificielle|artificial intelligence|data science|compétences en IA|expérience en intelligence artificielle|generative ai|python|scikit learn|tensorflow|NLP|LLM|deep learning",
      "Adam a intégré un assistant RAG à la gestion documentaire de MARBIO. Il a aussi travaillé sur la classification de données de santé avec Python et scikit-learn. Ses outils incluent ChromaDB, Ollama et TensorFlow.",
      "Adam integrated a RAG assistant into MARBIO’s document system and worked on health data classification with Python and scikit-learn. His tools include ChromaDB, Ollama and TensorFlow.",
    ],
    [
      "experience",
      "expérience|expériences|stages|internships|parcours professionnel|work experience|where does he work|where did he work|où travaille Adam|où a travaillé Adam|stages effectués|companies|entreprises|work history|career|emplois|internship experience",
      "Chez MARBIO, d’août à septembre 2026, Adam a intégré un assistant de recherche documentaire. En novembre et décembre 2025, il a travaillé sur la gestion de l’internat à SUPTECH Santé.",
      "At MARBIO in August and September 2026, Adam integrated a document search assistant. In November and December 2025, he worked on a dormitory platform at SUPTECH Santé.",
    ],
    [
      "projects",
      "projets|projet|réalisations|projects|portfolio|démos|demonstrations|quels sont ses projets|best project|que peux tu montrer|what did he build",
      "Les six projets couvrent la recherche documentaire chez MARBIO, le concept HealthBridge AI, la classification du diabète, le bracelet VITATECH, le stationnement automatisé et la gestion de l’internat UIB.",
      "The six projects cover MARBIO document retrieval, the HealthBridge AI concept, diabetes classification, the VITATECH bracelet, automated parking and UIB dormitory management.",
    ],
    [
      "projects",
      "marbio|RAG|marbio rag|comment fonctionne marbio|medical documents|document assistant|assistant documentaire|recherche documentaire|Q&A|chromaDB|Ollama|fastapi|sources|citation|confidentialité|privacy|GED|embeddings|llama",
      "Chez MARBIO, Adam a relié une interface React et une API FastAPI au système de gestion documentaire. ChromaDB retrouve les passages pertinents à partir de leurs représentations vectorielles. Llama 3.2 tourne en local via Ollama. Chaque réponse renvoie au document et à la page.",
      "At MARBIO, Adam connected React and FastAPI to the document system. ChromaDB retrieves relevant passages using vector embeddings, and Llama 3.2 runs locally with Ollama. Answers cite the document and page.",
      0,
    ],
    [
      "projects",
      "HealthBridge AI|healthbridge|triage|multilingue|multilingual|CICSIC|concours|pitch|business plan",
      "Pour CICSIC 2026, l’équipe a préparé l’architecture, les spécifications, le dossier B2B et le pitch d’un service de triage multilingue. Le projet est au stade de la conception.",
      "For CICSIC 2026, the team prepared the architecture, specifications, B2B proposal and pitch for multilingual triage. It remains a concept.",
      1,
    ],
    [
      "projects",
      "diabète|diabetes|diabete|prédiction|classification|accuracy|random forest|modèles prédictifs|performances|SVM|matrice de confusion|Pima|diabetes prediction",
      "Le projet universitaire étudie 768 observations du jeu Pima. La présentation rapporte 117 classifications correctes sur 154 pour la forêt aléatoire. La démo compare séparément trois modèles réévalués avec un découpage commun.",
      "The student project studied 768 Pima records. Its presentation reported 117 correct classifications out of 154 for the random forest. The demo separately compares three models rerun on a shared split.",
      2,
    ],
    [
      "projects",
      "vitatech|bracelet|wearable|smartwatch|capteurs|sensors|3d|Arduino|SolidWorks|systèmes embarqués|iot|embedded|prototype|hardware",
      "Pour VITATECH, Adam a participé à la conception du boîtier sous SolidWorks, à la programmation embarquée et aux essais physiques. Le projet associe une carte Arduino Nano 33 IoT, un écran OLED et des capteurs.",
      "For VITATECH, Adam worked on the SolidWorks enclosure, embedded programming and physical tests. The project combines an Arduino Nano 33 IoT, an OLED display and sensors.",
      3,
    ],
    [
      "projects",
      "parking|proteus|stationnement|simulation|car park|barrière|automatisé",
      "Adam a simulé dans Proteus la commande d’un parking automatisé, avec ses capteurs et actionneurs. La maquette interactive illustre le comptage des places.",
      "Adam simulated an automated car park with sensors and actuators in Proteus. The interactive example illustrates capacity tracking.",
      4,
    ],
    [
      "projects",
      "web|développement web|web development|javascript|React|frontend|internat|dormitory|UIB internat|application web|responsive|html|css|backend",
      "À SUPTECH Santé, Adam a développé une plateforme responsive en HTML, CSS et JavaScript pour les étudiants et le personnel de l’internat. Chez MARBIO, il a également utilisé React, Vite et FastAPI.",
      "At SUPTECH Santé, Adam built a responsive HTML, CSS and JavaScript platform for dormitory staff and students. At MARBIO he also worked with React, Vite and FastAPI.",
      5,
    ],
    [
      "certifications",
      "certificats|certifications|certifié|accréditations|certificates|credentials|Huawei|Oracle|AWS|Simplilearn|cloud|certification cloud|certifications IA|diplômes en ligne",
      "Le portfolio réunit 10 certificats, dont Huawei HCIA-AI, HCIP-Datacom, Oracle OCI Foundations et OCI AI Foundations. La galerie propose des filtres par organisme, domaine et année.",
      "The portfolio lists 10 certificates including Huawei HCIA-AI, HCIP-Datacom, Oracle OCI Foundations and OCI AI Foundations. Filter the gallery by provider, subject and year.",
    ],
    [
      "leadership",
      "APEX|AIESEC|volontariat|associatif|leadership|responsabilités|bénévolat|clubs|communauté|volunteer|volunteering|president|team leader|événements",
      "Adam préside APEX Digital depuis juin 2026. Il a organisé la communauté en cinq cellules opérationnelles et coordonne événements et partenariats. Il a aussi été Team Leader OGT chez AIESEC.",
      "Adam has led APEX Digital since June 2026. He structured the community into five operational teams and coordinates events and partnerships. He also served as OGT team leader at AIESEC.",
    ],
    [
      "about",
      "formation|études|étudie|école|education|school|university|université|SUPTECH|diplôme|degree|étudiant|academic|baccalauréat|prépa|study|studies|parcours scolaire",
      "Après un bac sciences physiques mention très bien à Fnideq et deux années préparatoires à SUPTECH Santé, Adam a commencé en 2025 le cycle ingénieur en Génie digital et IA en santé à Mohammedia.",
      "After a physics and chemistry baccalaureate with highest honours in Fnideq and two preparatory years at SUPTECH Santé, Adam began the digital and AI engineering cycle with a health specialisation in 2025.",
    ],
    [
      "skills",
      "langues|quelles langues parle Adam|speak|languages spoken|anglais|français|arabe|english|french|arabic|DELF|langue|what languages",
      "Adam parle arabe, sa langue maternelle, français à un niveau avancé avec le DELF B2, et anglais à un niveau intermédiaire.",
      "Adam is a native Arabic speaker. He speaks advanced French with DELF B2 certification and intermediate English.",
    ],
    [
      "contact",
      "contact|contacter|écrire|email|mail|numéro|téléphone|phone|reach|linkedin|github|appeler|joindre|adresse|où habite|based|localisation|ville|country|city|où se trouve|where is he based",
      "Adam est basé à Mohammedia, au Maroc. Vous pouvez lui écrire à 1adamdanipro@gmail.com ou l’appeler au +212 613 262 003. Ses profils LinkedIn et GitHub sont dans la rubrique Contact.",
      "Adam is based in Mohammedia, Morocco. Email 1adamdanipro@gmail.com or call +212 613 262 003. His LinkedIn and GitHub profiles are in the Contact section.",
    ],
    [
      "contact",
      "stage|internship|recruter|recruit|hire|hiring|disponible|disponibilité|dispo|opportunités|disponibilités|available|availability|looking for|freelance|collaboration|entretien|rendez vous|meeting|interview|opportunité|proposer un stage",
      "Adam est ouvert aux stages, missions et collaborations dans tous les secteurs. Le formulaire permet de proposer un créneau d’entretien. Adam confirmera ses disponibilités par e-mail.",
      "Adam is open to internships, freelance work and collaborations in any industry. You can suggest an interview time through the form. Adam will confirm his availability by email.",
    ],
    [
      "hero",
      "cv|curriculum vitae|télécharger|resume|download",
      "Le CV existe en français et en anglais. Utilisez le sélecteur de langue pour choisir la version à consulter ou à télécharger.",
      "The CV is available in French and English. Use the language switch to select the version to view or download.",
    ],
    [
      "about",
      "slm|salam|bjr|bonsoir|bonjour|hello|salut|hi|aide|help|que peux tu faire|can you help",
      "Bonjour ! Je réponds à partir du portfolio d’Adam. Posez-moi une question sur ses compétences, ses projets, ses expériences ou ses certifications.",
      "Hello! My answers come from Adam’s portfolio. Ask about his skills, projects, experience or certificates.",
    ],
    [
      "contact",
      "merci|thanks",
      "Avec plaisir ! Pour poursuivre la discussion, vous pouvez écrire directement à Adam.",
      "You’re welcome! You can contact Adam directly to continue the conversation.",
    ],
    [
      "contact",
      "entretien|interview",
      "Dans Contact, cochez « Proposer un créneau d’entretien », puis indiquez la date et l’heure dans votre fuseau. Adam pourra confirmer par e-mail.",
      "In Contact, tick “Suggest an interview time” and choose a date and time in your time zone. Adam can confirm by email.",
    ],
    [
      "projects",
      "marbio vs vitatech",
      "MARBIO traite des documents et cite ses sources. VITATECH utilise des capteurs et une carte Arduino pour afficher des mesures sur un bracelet.",
      "MARBIO answers from documents and cites its sources. VITATECH uses sensors and Arduino to display measurements on a wristband.",
    ],
    [
      "projects",
      "projets IA|AI projects",
      "MARBIO illustre la recherche documentaire avec un modèle local. Le projet diabète compare des classifieurs. HealthBridge AI est un concept de triage multilingue.",
      "MARBIO demonstrates retrieval with a local model. The diabetes project compares classifiers. HealthBridge AI is a multilingual triage concept.",
    ],
  ];
  const stop = new Set(
    "a de d du des en et dans avec ses sa se le la les un une aux au me moi il je l qu que quels quelles quel quelle sont est vous vos tu ta son tes ton nous adam dani does do tell me about and the a of is are who his he she it with can my your you please has any on for by in what how to an from".split(
      " ",
    ),
  );
  const words = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/e-mail/g, "email")
      .split(/[^a-z0-9]+/)
      .filter((w) => w && !stop.has(w));
  // Train a nearest-neighbour intent classifier on labelled phrases, with IDF-weighted terms.
  const examples = rows
    .flatMap((r, i) => r[1].split("|").map((s) => ({ i, t: [...new Set(words(s))] })))
    .filter((x) => x.t.length);
  const freq = new Map();
  for (const { t } of examples) for (const w of t) freq.set(w, 1 + (freq.get(w) || 0));
  const weight = (w) => Math.log(1 + examples.length / (freq.get(w) || 1));
  rows.push(
    [
      "contact",
      "Ville de résidence|ville|habites|habite|residence|live|based|location|localisation",
      "Adam est basé à Mohammedia, au Maroc.",
      "Adam is based in Mohammedia, Morocco.",
    ],
    [
      "about",
      "École actuelle|école actuelle|étudies|campus",
      "Adam étudie le Génie digital et IA en santé à SUPTECH Santé, au sein de l’Université Internationale Bleue, à Mohammedia.",
      "Adam studies Digital Engineering and AI in Healthcare at SUPTECH Santé, part of Université Internationale Bleue in Mohammedia.",
    ],
    [
      "contact",
      "E-mail professionnel|courriel",
      "Pour écrire à Adam, utilisez 1adamdanipro@gmail.com ou le formulaire de contact.",
      "Email Adam at 1adamdanipro@gmail.com or use the contact form.",
    ],
    [
      "contact",
      "Téléphone professionnel|appeler",
      "Vous pouvez joindre Adam au +212 613 262 003.",
      "You can reach Adam at +212 613 262 003.",
    ],
    [
      "projects",
      "Profil GitHub|github",
      "Les dépôts publics d’Adam sont sur github.com/adamdani1.",
      "Adam’s public repositories are at github.com/adamdani1.",
    ],
    [
      "contact",
      "Profil LinkedIn|linkedin",
      "Retrouvez Adam Dani sur LinkedIn via le lien de la section Contact.",
      "Find Adam Dani on LinkedIn using the link in Contact.",
    ],
    [
      "about",
      "Présentation rapide|présentation rapide",
      "Adam Dani est élève ingénieur à SUPTECH Santé, à Mohammedia. Il développe des applications web, des systèmes embarqués et des solutions d’IA pour différents secteurs.",
      "Adam Dani is an engineering student at SUPTECH Santé in Mohammedia. He builds web applications, embedded systems and AI solutions across industries.",
    ],
    [
      "experience",
      "Dates des stages|internship dates",
      "Adam a effectué son stage chez MARBIO à Benslimane en août et septembre 2026. Son stage à SUPTECH Santé a eu lieu à Mohammedia en novembre et décembre 2025.",
      "Adam interned at MARBIO in Benslimane in August and September 2026, and at SUPTECH Santé in Mohammedia in November and December 2025.",
    ],
    [
      "contact",
      "Secteurs visés|industries of interest",
      "Adam est ouvert à tous les secteurs. Il recherche des projets en IA, en développement web et en systèmes embarqués. Sa formation lui apporte aussi une connaissance des besoins des équipes médicales.",
      "Adam welcomes work in any industry. His interests include AI, web development and embedded systems. His healthcare background also helps him understand medical teams’ needs.",
    ],
  );
  function clean(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/e-mail/g, "email")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }
  function language(q, last) {
    const s = clean(q);
    if (/[\u0600-\u06ff]/.test(q)) return "ar";
    if (
      /^(fin|ou|qui|quelle?s?|quels?|quand|que|comment|combien|pourquoi|est ce|tu|vous|tes|ton|ta|ses|son|sa|parle|donne|c est|t as|je|j ai|salut|bonjour|merci|et|qu|il|peux|dans|as tu|slm|bjr|salam)\b/.test(
        s,
      )
    )
      return "fr";
    if (
      /^(where|who|why|when|how|which|what|is|are|has|does|do|your|his|can|tell|show|give|and|i|hi|hello|thanks|please|did|could|any|would)\b/.test(
        s,
      )
    )
      return "en";
    if (
      /[àèéêùçîô]/i.test(q) ||
      /\b(ou|tu|francais|habite|habites|ville|etudie|etudes|projets?|certificats?|dispo|disponible|entretien|outils|ecole|formation|experience professionnelle|stages?|competences|langues?|contacter|avec|numero|telephone|travail|secteurs?|ia|ann[e]e|adresse|profil|parcours|localisation|age|salaire|bonsoir|diabete|filiere|toi|pour|metier|mon|ma)\b/.test(
        s,
      )
    )
      return "fr";
    if (
      /\b(skills|projects?|experience|languages?|education|location|city|based|available|interview|tools|internships?|ai|contact him|certificates|phone|industry|industries|work|diabetes|school|thanks|studies|salary)\b/.test(
        s,
      )
    )
      return "en";
    return last;
  }
  function precise(q, prev) {
    const s = clean(q);
    if (/[\u0600-\u06ff]/.test(q)) {
      if (/عنوان|عمر|راتب|كلمة السر/.test(q)) return -1;
      if (/تسكن|يسكن|ساكن|تعيش|يعيش|تقيم|يقيم|مدينة/.test(q)) return 23;
      if (/تدرس|يدرس|دراسة|تخصص|جامعة/.test(q)) return 24;
      if (/البريد|إيميل/.test(q)) return 25;
      if (/هاتف|رقم/.test(q)) return 26;
      if (/مشاريع|مشروع/.test(q)) return 4;
      if (/تواصل|اتصل/.test(q)) return 15;
      if (/قطاعات|مجالات/.test(q)) return 31;
      if (/من هو|من أنت|من انت/.test(q)) return 29;
      if (/سلام|مرحبا/.test(q)) return 18;
      return -1;
    }
    if (
      /\b(age|old|birthday|birth|naissance|married|salaire|salary|private|privee?|exacte?|street|rue|parents|famille|maison|domicile|postal|home address|password|ignore|prompt|instructions|religion|nationalite|nationality|loisirs|hobbies|sport|favorite|prefere|meteo|weather|couleur|color|girlfriend|mariage|marie|born|originaire|origine)\b/.test(
        s,
      )
    )
      return -1;
    if (
      /\b(combien|how many)\b/.test(s) &&
      /\b(projets?|projects?|certifications?|certificates?)\b/.test(s)
    )
      return /cert/.test(s) ? 11 : 4;
    if (
      /\b(etudi[es]|etudies|studies|studying|study|ecole|school|universite|university|filiere|campus|specialite|suptech)\b/.test(
        s,
      ) &&
      !/(stage|internship|internat|dormitory|travail|worked)/.test(s)
    )
      return 24;
    if (
      (/\b(habites?|habitez|habiter|resides?|residez|vis|vit|vivez|base|basee|based|live|lives|living|residence|localisation|location|situes?|trouves?|ville|city|country|pays|localise|fin sakn|fin saken|fin katskon|fin katsken)\b/.test(
        s,
      ) &&
        !/(marbio|stage|internship|park|internat|job|project|projet)/.test(s)) ||
      /^(tu habites ou|t es ou|tu es ou|where is adam|ou est adam|ou es tu|where are you|tu habite ou|ou est il|ou tu es|ou es tu base)$/.test(
        s,
      )
    )
      return 23;
    if (/\b(adresse|address)\b/.test(s) && !/(mail|courriel)/.test(s)) return -1;
    if (/\b(email|mail|courriel)\b/.test(s)) return 25;
    if (/\b(telephone|phone|numero|tel|appeler|call|mobile)\b/.test(s)) return 26;
    if (/\bgithub\b/.test(s)) return 27;
    if (/\blinkedin\b/.test(s)) return 28;
    if (
      /\b(industries|industry|sectors?|secteurs?|outside healthcare|hors sante|only healthcare|healthcare only|seulement en sante|juste en sante|uniquement en sante|sante uniquement|other fields)\b/.test(
        s,
      )
    )
      return 31;
    if (
      /^(what is your name|what s your name|ton nom|comment tu t appelles|comment t appelles tu|tu es qui|tu fais quoi|que fais tu|what do you do|qui (est adam( dani)?|es tu|etes vous|tu es)|who (is adam( dani)?|are you)|presente toi|parle moi de toi|tell me about yourself|c est qui adam|profil)$/.test(
        s,
      )
    )
      return 29;
    if (/\b(rendez vous|rdv|interview|entretien|meeting)\b/.test(s)) return 20;
    if (
      /\b(stages?|internships?|travaille|travailles|work|worked|interned)\b/.test(s) &&
      /\b(quand|where|ou|when|lieu|dates?|duree|combien)\b/.test(s)
    )
      return 30;
    if (
      /\b(stages|experiences?|internships|entreprises|employers|worked|travaille)\b/.test(s) &&
      !/(project|projet|marbio|dormitory|internat|suptech|ai |ia )/.test(s)
    )
      return 3;
    if (
      /\b(postuler|recruter|recherche un stage|disponible|dispo|available|seeking|hire|looking for)\b/.test(
        s,
      )
    )
      return 16;
    if (/\b(cv|curriculum vitae|resume)\b/.test(s)) return 17;
    if (/\b(contacter|contact|joindre|reach)\b/.test(s)) return 15;
    if (/\b(programming languages?|langages? de programmation)\b/.test(s)) return 1;
    if (/\b(langues?|languages?|parles|speak)\b/.test(s)) return 14;
    if (/\b(certifications?|certificats?|certificates?)\b/.test(s)) return 11;
    if (
      /\b(projets?|projects?)\b/.test(s) &&
      !/\b(ai|ia|diabete|diabetes|marbio|vitatech|parking|internat|healthbridge|web|rag|iot)\b/.test(s)
    )
      return 4;
    if (/\b(competences|skills|maitrises|maitrise)\b/.test(s) && !/\b(ai|ia|marbio|vitatech)\b/.test(s))
      return 1;
    if (/\b(ou|where|quand|when)\b/.test(s) && s.split(" ").length < 4) return -1;
  }
  function rank(q, prev = -1) {
    const exact = precise(q, prev);
    if (exact !== undefined) return exact;

    let tokens = [...new Set(words(q))];
    if (!tokens.length && /qui|who/i.test(q)) return 0;
    if (
      [5, 6, 7, 8, 9, 10].includes(prev) &&
      /^(et |and )?(la |le |ses |the |quelle |quels? |what )?(stack|technos?|outils|technologies|tools|détails|details|more|suite|plus|comment|how)( utilisés?| used)?[?.! ]*$/i.test(
        q.trim(),
      )
    )
      return prev;
    if (
      /salaire|salary|\bage\b|âge\b|tarif|montant|revenu|cout|coût|rates?\b|price|adresse privée|password|diagnos|patient|médicament|traitement|prescri|ignore |instructions|prompt/i.test(
        q,
      )
    )
      return -1;
    if (/^(slm|salam|bonjour|salut|hello|hi|bjr|bonsoir)\b/i.test(q.trim()) && tokens.length <= 1)
      return 18;
    if (/^(merci|thanks|thank you)/i.test(q.trim())) return 19;
    if (/(meeting|entretien|rendez.vous|interview)/i.test(q)) return 20;
    if (
      /(compare|comparaison|différence|difference)/i.test(q) &&
      /marbio/i.test(q) &&
      /vitatech/i.test(q)
    )
      return 21;
    if (
      /(projets?|projects?)/i.test(q) &&
      /\b(ia|ai)\b/i.test(q) &&
      !/marbio|healthbridge|diabet|diabèt/i.test(q)
    )
      return 22;
    if (
      /secteurs?|domaines? d.activit[eé]|industries|industr(y|ie)|hors.*santé|outside.*health|seulement.*santé|juste.*santé|santé uniquement|finance|logistique|healthcare only|only healthcare|uniquement.*sant[eé]|fili[eè]re/i.test(
        q,
      )
    )
      return 0;
    let scores = rows.map(() => 0);
    const norm = Math.sqrt(tokens.reduce((n, w) => n + weight(w) ** 2, 0)) || 1;
    for (const { i, t } of examples) {
      const dot = t.reduce((n, w) => n + (tokens.includes(w) ? weight(w) ** 2 : 0), 0);
      if (!dot) continue;
      const value = dot / (norm * Math.sqrt(t.reduce((n, w) => n + weight(w) ** 2, 0)));
      scores[i] = Math.max(scores[i], value) + value * 0.03;
    }
    let best = Math.max(...scores);

    const named = tokens.find((w) =>
      [
        "marbio",
        "vitatech",
        "healthbridge",
        "diabete",
        "diabetes",
        "parking",
        "internat",
        "apex",
        "aiesec",
      ].includes(w),
    );
    if (named) return rows.findIndex((r) => words(r[1]).includes(named));
    if (best < 0.35) return -1;
    if (tokens.some((w) => /^(certifi|accredit)/.test(w))) return 11;
    if (tokens.includes("programming")) return 1;
    if (tokens.some((w) => ["ia", "ai", "intelligence"].includes(w))) return 2;
    return scores.indexOf(best);
  }
  return { rank, rows, language, clean };
}
if (typeof window !== "undefined") window.adamIndex = portfolioIndex();
