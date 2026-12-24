/* ════════════════════════════════════════════════════════════
   CONFIG — à modifier facilement
   ════════════════════════════════════════════════════════════ */
var CONTACT_EMAIL = "1adamdanipro@gmail.com";
/* Les messages du formulaire sont envoyés dans ta boîte mail via FormSubmit.co (gratuit, sans compte). */
var FORM_ENDPOINT = window.portfolioServer
  ? "/api/contact"
  : "https://formsubmit.co/ajax/" + CONTACT_EMAIL;

/* CERTIFICATIONS — pour ajouter un certificat :
   1) dépose une image 4:3 (nom.jpg) dans assets/certificates/
   2) ajoute une ligne ci-dessous.
   date : 'AAAA-MM' (ou 'AAAA')   cats : ai | cloud | dev | other   url : lien de vérification en ligne (optionnel)
*/
var CERTS = [
  {
    issuer: "Huawei",
    name: "HCIP-Datacom — Network Automation Developer V1.0",
    date: "2026-02",
    cats: ["dev"],
    file: "huawei-hcip-datacom",
    url: "",
  },
  {
    issuer: "Huawei",
    name: "HCIA-AI V4.0",
    date: "2025-12",
    cats: ["ai"],
    file: "huawei-hcia-ai",
    url: "",
  },
  {
    issuer: "Huawei",
    name: "Python Programming Basics",
    date: "2025-12",
    cats: ["dev"],
    file: "huawei-python",
    url: "",
  },
  {
    issuer: "Oracle",
    name: "OCI 2025 Foundations Associate",
    date: "2025-10",
    cats: ["cloud"],
    file: "oci-foundations",
    url: "",
  },
  {
    issuer: "Oracle",
    name: "OCI 2025 AI Foundations Associate",
    date: "2025-10",
    cats: ["ai", "cloud"],
    file: "oci-ai-foundations",
    url: "",
  },
  {
    issuer: "Simplilearn",
    name: "Mastering TensorFlow: From Beginner to Expert",
    date: "2025-09",
    cats: ["ai"],
    file: "tensorflow",
    url: "",
  },
  {
    issuer: "Simplilearn",
    name: "Building Applications with GitHub Copilot Agent Mode",
    date: "2025-07",
    cats: ["dev"],
    file: "github-copilot",
    url: "",
  },
  {
    issuer: "Simplilearn",
    name: "Build a Chatbot Using LangChain",
    date: "2025-06",
    cats: ["ai"],
    file: "langchain",
    url: "",
  },
  {
    issuer: "AWS · Simplilearn",
    name: "AWS Application Migration Service (AWS-MGN)",
    date: "2025-05",
    cats: ["cloud"],
    file: "aws-mgn",
    url: "",
  },
  {
    issuer: "SHEilds",
    name: "Hazardous Substances Assessment Essentials",
    date: "2025",
    cats: ["other"],
    file: "sheilds-hazardous",
    url: "",
  },
];
CERTS.sort(function (a, b) {
  return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
});

var CV_FILE = { en: "documents/CV_Adam_Dani_EN.pdf", fr: "documents/CV_Adam_Dani_FR.pdf" };
