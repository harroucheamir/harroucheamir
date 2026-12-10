/* =====================================================================
   CONTENU DU SITE — C'EST LE SEUL FICHIER QUE TU DOIS MODIFIER
   ---------------------------------------------------------------------
   Règles simples :
   • Les textes sont entre guillemets "..."
   • Chaque élément d'une liste se termine par une virgule ,
   • Un texte peut être traduit : { fr: "...", ar: "...", en: "..." }
     ou être le même pour toutes les langues : "Mon texte"
   • Les lignes qui commencent par // sont des notes : elles ne s'affichent pas.
   Voir le fichier GUIDE.md pour les explications pas à pas.
   ===================================================================== */

const SITE = {

  /* ---------------- 1. TOI : présentation + statistiques ---------------- */
  profil: {
    nom: { fr: "Amir Harrouche", ar: "أمير حروش", en: "Amir Harrouche" },
    // Ta photo : mets-la dans media/photos puis écris son nom ici.
    // Laisse "" pour afficher tes initiales à la place.
    photo: "media/photos/profil.jpg",
    initiales: "AH",
    titre: {
      fr: "Voix off · UGC · MediaFace",
      ar: "تعليق صوتي · UGC · ميديا فيس",
      en: "Voice over · UGC · MediaFace"
    },
    bio: {
      fr: "22 ans, étudiant en 5e année de médecine, je prête ma voix aux marques depuis 4 ans et mon visage depuis 2 ans et demi. Voix off en arabe, en français et en anglais, vidéos UGC et MediaFace : une équipe m'accompagne pour un rendu professionnel. Créateur de contenu, je partage aussi mon univers avec plus de 30 000 abonnés sur Instagram.",
      ar: "عمري 22 سنة، طالب في السنة الخامسة طب، أعير صوتي للعلامات التجارية منذ 4 سنوات ووجهي منذ سنتين ونصف. تعليق صوتي بالعربية والفرنسية والإنجليزية، وفيديوهات UGC وميديا فيس، مع فريق يرافقني لنتيجة احترافية. وكصانع محتوى، أشارك عالمي مع أكثر من 30 ألف متابع على إنستغرام.",
      en: "22 years old and a 5th-year medical student, I've been lending my voice to brands for 4 years and my face for two and a half. Voice over in Arabic, French and English, UGC and MediaFace videos, backed by a team for a professional result. As a content creator, I also share my world with more than 30,000 followers on Instagram."
    },
    stats: [
      { valeur: "500+", texte: { fr: "projets de voix off", ar: "مشروع تعليق صوتي", en: "voice-over projects" } },
      { valeur: "50+",  texte: { fr: "vidéos UGC et MediaFace", ar: "فيديو UGC وميديا فيس", en: "UGC & MediaFace videos" } },
      { valeur: "30K",  texte: { fr: "abonnés Instagram", ar: "متابع على إنستغرام", en: "Instagram followers" } },
      { valeur: "4",    texte: { fr: "ans d'expérience en voix off", ar: "سنوات في التعليق الصوتي", en: "years of voice over" } }
    ]
  },

  /* ---------------- 2. TES 3 TALENTS et leurs catégories ----------------
     Le "id" sert à relier les travaux (plus bas) à un talent / une catégorie.
     N'utilise pas d'espaces ni d'accents dans les id.                       */
  talents: [
    {
      id: "voixoff",
      photo: "media/photos/studio-rouge.jpg", position: "50% 40%",          // photo de la carte
      banniere: "media/photos/studio-noir-blanc.jpg", positionBanniere: "50% 48%", // photo en haut de la fenêtre
      nom: { fr: "Voix off", ar: "التعليق الصوتي", en: "Voice over" },
      description: { fr: "Publicité, narration, documentaire", ar: "إعلانات، سرد، وثائقيات", en: "Ads, narration, documentary" },
      categories: [
        { id: "fusha",  nom: { fr: "Arabe classique (Fusha)", ar: "عربية فصحى", en: "Classical Arabic (Fusha)" } },
        { id: "dz",     nom: { fr: "Arabe algérien (Darja)", ar: "الدارجة الجزائرية", en: "Algerian Arabic (Darja)" } },
        { id: "fr",     nom: { fr: "Français", ar: "الفرنسية", en: "French" } },
        { id: "en",     nom: { fr: "Anglais", ar: "الإنجليزية", en: "English" } },
        { id: "doc",    nom: { fr: "Documentaire", ar: "وثائقي", en: "Documentary" } }
      ]
    },
    {
      id: "ugc",
      photo: "media/photos/tournage-application.jpg", position: "50% 35%",
      banniere: "media/photos/studio-neon.jpg", positionBanniere: "50% 35%",
      nom: { fr: "UGC", ar: "محتوى UGC", en: "UGC" },
      description: { fr: "Vidéos authentiques pour les marques", ar: "فيديوهات طبيعية للعلامات التجارية", en: "Authentic videos for brands" },
      categories: [
        { id: "digital",  nom: { fr: "Produits digitaux", ar: "منتجات رقمية", en: "Digital products" } },
        { id: "physique", nom: { fr: "Produits physiques", ar: "منتجات ملموسة", en: "Physical products" } }
      ]
    },
    {
      id: "mediaface",
      photo: "media/photos/tournage-site-historique.jpg", position: "38% 50%",
      banniere: "media/photos/tournage-site-historique.jpg", positionBanniere: "50% 40%",
      nom: { fr: "MediaFace", ar: "ميديا فيس", en: "MediaFace" },
      description: { fr: "Le visage de ta marque à l'écran", ar: "وجه علامتك التجارية على الشاشة", en: "The face of your brand on screen" },
      categories: [
        { id: "apps",        nom: { fr: "Applications", ar: "تطبيقات", en: "Apps" } },
        { id: "services",    nom: { fr: "Services", ar: "خدمات", en: "Services" } },
        { id: "entreprises", nom: { fr: "Entreprises", ar: "شركات", en: "Companies" } }
      ]
    }
  ],

  /* ---------------- 3. TES TRAVAUX ET TA GALERIE ----------------
     Ils se trouvent dans data/travaux.js et s'ajoutent avec la page admin.html
     (voir GUIDE.md). Tu n'as rien à écrire ici.                              */

  /* ---------------- 4. CONTACT ----------------
     whatsapp : ton numéro au format international, SANS + ni espaces (ex : 213555123456)
     telephone : numéro pour les appels, avec le + (ex : +213555123456)
     Laisse "" pour cacher un moyen de contact.                               */
  contact: {
    whatsapp: "213698159822",
    telegram: "+213698159822",   // ton pseudo Telegram (sans @) ou ton numéro avec +
    email: "",
    telephone: "+213698159822"
  },

  // Photos des sections Contact et Réseaux (laisse "" pour aucune photo)
  photoContact: "media/photos/cafe-portrait.jpg",
  photoReseaux: "media/photos/portrait-noir-blanc.jpg",

  // Ce que le client peut choisir à l'étape 2 du formulaire de contact.
  produitsClient: [
    { fr: "Produit digital", ar: "منتج رقمي", en: "Digital product" },
    { fr: "Produit physique", ar: "منتج ملموس", en: "Physical product" },
    { fr: "Application", ar: "تطبيق", en: "App" },
    { fr: "Service", ar: "خدمة", en: "Service" },
    { fr: "Entreprise / marque", ar: "شركة / علامة تجارية", en: "Company / brand" },
    { fr: "Autre", ar: "أخرى", en: "Other" }
  ],

  /* ---------------- 5. RÉSEAUX SOCIAUX ----------------
     Colle le lien complet de ton profil. Laisse "" pour cacher un réseau.   */
  reseaux: {
    instagram: "https://www.instagram.com/amirano_voiceover/",
    tiktok: "",
    youtube: "",
    facebook: "",
    linkedin: "",
    x: ""
  },

  // Langue affichée à la première visite : "fr", "ar" ou "en"
  langueParDefaut: "fr"
};
