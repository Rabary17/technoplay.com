// Versions étrangères du site (EN / IT / DE / ES) — mise en place du 2026-12-12.
//
// Principe : le français reste la langue source, à la racine (/<slug>/).
// Chaque langue étrangère vit dans son sous-dossier (/en/, /it/, /de/, /es/)
// avec des slugs traduits, et chaque page déclare ses équivalents (hreflang).
// Les traductions d'articles sont des fichiers Markdown dans
// content/i18n/<langue>/<slug-traduit>.md (voir lib/translations.ts et
// scripts/i18n/traduire.js) ; ce fichier-ci ne contient que l'interface :
// libellés, thèmes traduits, formats de date.
import { CATEGORIES, type Category, type CategorySlug } from "./categories";

export const LANGS = ["en", "it", "de", "es"] as const;
export type Lang = (typeof LANGS)[number];
export type AnyLang = "fr" | Lang;
export const ALL_LANGS: AnyLang[] = ["fr", ...LANGS];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export const LANG_META: Record<AnyLang, { name: string; hreflang: string; ogLocale: string; intl: string }> = {
  fr: { name: "Français", hreflang: "fr", ogLocale: "fr_FR", intl: "fr-FR" },
  en: { name: "English", hreflang: "en", ogLocale: "en_US", intl: "en-US" },
  it: { name: "Italiano", hreflang: "it", ogLocale: "it_IT", intl: "it-IT" },
  de: { name: "Deutsch", hreflang: "de", ogLocale: "de_DE", intl: "de-DE" },
  es: { name: "Español", hreflang: "es", ogLocale: "es_ES", intl: "es-ES" },
};

export function homeUrl(lang: AnyLang): string {
  return lang === "fr" ? "/" : `/${lang}/`;
}

export function formatDateLang(iso: string, lang: AnyLang): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(LANG_META[lang].intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export interface UiStrings {
  siteTagline: string;
  siteDescription: string;
  home: string;
  heroTitle: string;
  heroLead: string;
  latest: string;
  latestIntro: string;
  themes: string;
  allTheme: string;
  by: string;
  updatedOn: string;
  readAlso: string;
  recent: string;
  sources: string;
  consultedOn: string;
  readIn: string;
  information: string;
  about: string;
  contact: string;
  legal: string;
  privacy: string;
  frenchOnly: string;
  followUs: string;
  rights: string;
  publishedBy: string;
  emptyCategory: string;
  translationNote: string;
  breadcrumbLabel: string;
  mainNav: string;
  languages: string;
  aboutAuthor: string;
}

export const UI: Record<Lang, UiStrings> = {
  en: {
    siteTagline: "Everyday tech, clearly explained, with concrete examples.",
    siteDescription:
      "Techno Play — everyday tech explained clearly: AI, robotics, smart home, programming, devices and security, with concrete examples.",
    home: "Home",
    heroTitle: "Understand the tech you use every day",
    heroLead:
      "AI, robots, smart home, code, devices and security: each article starts with a short answer, then explains step by step.",
    latest: "Latest articles",
    latestIntro: "Our most recent guides, translated from the French edition of Techno Play.",
    themes: "Topics",
    allTheme: "All articles on this topic",
    by: "By",
    updatedOn: "updated on",
    readAlso: "Read also",
    recent: "Recent articles",
    sources: "Sources",
    consultedOn: "Consulted on",
    readIn: "Also available in",
    information: "Information",
    about: "About us",
    contact: "Contact",
    legal: "Legal notice",
    privacy: "Privacy",
    frenchOnly: "(in French)",
    followUs: "Follow us",
    rights: "All rights reserved.",
    publishedBy: "a media published by",
    emptyCategory: "Articles on this topic are being translated. Come back soon!",
    translationNote: "This article is a translation of the French original, reviewed by the Techno Play editorial team.",
    breadcrumbLabel: "Breadcrumb",
    mainNav: "Main navigation",
    languages: "Languages",
    aboutAuthor: "About the author",
  },
  it: {
    siteTagline: "La tecnologia di tutti i giorni spiegata con chiarezza, con esempi concreti.",
    siteDescription:
      "Techno Play — la tecnologia di tutti i giorni spiegata con chiarezza: IA, robotica, casa connessa, programmazione, dispositivi e sicurezza, con esempi concreti.",
    home: "Home",
    heroTitle: "Capire la tecnologia che usi ogni giorno",
    heroLead:
      "IA, robot, casa connessa, codice, dispositivi e sicurezza: ogni articolo parte da una risposta breve, poi spiega passo dopo passo.",
    latest: "Ultimi articoli",
    latestIntro: "Le nostre guide più recenti, tradotte dall'edizione francese di Techno Play.",
    themes: "Temi",
    allTheme: "Tutti gli articoli del tema",
    by: "Di",
    updatedOn: "aggiornato il",
    readAlso: "Leggi anche",
    recent: "Articoli recenti",
    sources: "Fonti",
    consultedOn: "Consultate il",
    readIn: "Disponibile anche in",
    information: "Informazioni",
    about: "Chi siamo",
    contact: "Contatti",
    legal: "Note legali",
    privacy: "Privacy",
    frenchOnly: "(in francese)",
    followUs: "Seguici",
    rights: "Tutti i diritti riservati.",
    publishedBy: "un media pubblicato da",
    emptyCategory: "Gli articoli di questo tema sono in corso di traduzione. Torna presto!",
    translationNote: "Questo articolo è una traduzione dell'originale francese, rivista dalla redazione di Techno Play.",
    breadcrumbLabel: "Percorso",
    mainNav: "Navigazione principale",
    languages: "Lingue",
    aboutAuthor: "L'autore",
  },
  de: {
    siteTagline: "Alltagstechnik klar erklärt, mit konkreten Beispielen.",
    siteDescription:
      "Techno Play — Alltagstechnik klar erklärt: KI, Robotik, Smart Home, Programmierung, Geräte und Sicherheit, mit konkreten Beispielen.",
    home: "Startseite",
    heroTitle: "Die Technik verstehen, die du jeden Tag nutzt",
    heroLead:
      "KI, Roboter, Smart Home, Code, Geräte und Sicherheit: Jeder Artikel beginnt mit einer kurzen Antwort und erklärt dann Schritt für Schritt.",
    latest: "Neueste Artikel",
    latestIntro: "Unsere neuesten Ratgeber, übersetzt aus der französischen Ausgabe von Techno Play.",
    themes: "Themen",
    allTheme: "Alle Artikel zum Thema",
    by: "Von",
    updatedOn: "aktualisiert am",
    readAlso: "Lies auch",
    recent: "Neueste Artikel",
    sources: "Quellen",
    consultedOn: "Abgerufen am",
    readIn: "Auch verfügbar auf",
    information: "Informationen",
    about: "Über uns",
    contact: "Kontakt",
    legal: "Impressum",
    privacy: "Datenschutz",
    frenchOnly: "(auf Französisch)",
    followUs: "Folge uns",
    rights: "Alle Rechte vorbehalten.",
    publishedBy: "ein Medium herausgegeben von",
    emptyCategory: "Die Artikel zu diesem Thema werden gerade übersetzt. Schau bald wieder vorbei!",
    translationNote: "Dieser Artikel ist eine Übersetzung des französischen Originals, geprüft von der Redaktion von Techno Play.",
    breadcrumbLabel: "Brotkrümelnavigation",
    mainNav: "Hauptnavigation",
    languages: "Sprachen",
    aboutAuthor: "Über den Autor",
  },
  es: {
    siteTagline: "La tecnología del día a día explicada con claridad, con ejemplos concretos.",
    siteDescription:
      "Techno Play — la tecnología del día a día explicada con claridad: IA, robótica, hogar conectado, programación, dispositivos y seguridad, con ejemplos concretos.",
    home: "Inicio",
    heroTitle: "Entiende la tecnología que usas cada día",
    heroLead:
      "IA, robots, hogar conectado, código, dispositivos y seguridad: cada artículo empieza con una respuesta corta y luego explica paso a paso.",
    latest: "Últimos artículos",
    latestIntro: "Nuestras guías más recientes, traducidas de la edición francesa de Techno Play.",
    themes: "Temas",
    allTheme: "Todos los artículos del tema",
    by: "Por",
    updatedOn: "actualizado el",
    readAlso: "Lee también",
    recent: "Artículos recientes",
    sources: "Fuentes",
    consultedOn: "Consultadas el",
    readIn: "También disponible en",
    information: "Información",
    about: "Quiénes somos",
    contact: "Contacto",
    legal: "Aviso legal",
    privacy: "Privacidad",
    frenchOnly: "(en francés)",
    followUs: "Síguenos",
    rights: "Todos los derechos reservados.",
    publishedBy: "un medio publicado por",
    emptyCategory: "Los artículos de este tema se están traduciendo. ¡Vuelve pronto!",
    translationNote: "Este artículo es una traducción del original francés, revisada por la redacción de Techno Play.",
    breadcrumbLabel: "Ruta de navegación",
    mainNav: "Navegación principal",
    languages: "Idiomas",
    aboutAuthor: "Sobre el autor",
  },
};

// Thèmes traduits : slug d'URL, titre, libellé court du menu, description.
type CategoryText = { slug: string; title: string; short: string; description: string };

const CATEGORY_I18N: Record<CategorySlug, Record<Lang, CategoryText>> = {
  "intelligence-artificielle": {
    en: { slug: "artificial-intelligence", title: "Artificial intelligence", short: "AI", description: "Understand and use AI tools in everyday life: assistants, images, automation." },
    it: { slug: "intelligenza-artificiale", title: "Intelligenza artificiale", short: "IA", description: "Capire e usare gli strumenti di IA nella vita di tutti i giorni: assistenti, immagini, automazione." },
    de: { slug: "kuenstliche-intelligenz", title: "Künstliche Intelligenz", short: "KI", description: "KI-Werkzeuge im Alltag verstehen und nutzen: Assistenten, Bilder, Automatisierung." },
    es: { slug: "inteligencia-artificial", title: "Inteligencia artificial", short: "IA", description: "Entender y usar las herramientas de IA en el día a día: asistentes, imágenes, automatización." },
  },
  "robotique-drones": {
    en: { slug: "robotics-drones", title: "Robotics & drones", short: "Robotics", description: "How robots and drones work, which ones are useful at home and how to fly safely." },
    it: { slug: "robotica-droni", title: "Robotica e droni", short: "Robotica", description: "Come funzionano robot e droni, quali sono utili a casa e come volare in sicurezza." },
    de: { slug: "robotik-drohnen", title: "Robotik & Drohnen", short: "Robotik", description: "Wie Roboter und Drohnen funktionieren, welche zu Hause nützlich sind und wie man sicher fliegt." },
    es: { slug: "robotica-drones", title: "Robótica y drones", short: "Robótica", description: "Cómo funcionan los robots y los drones, cuáles son útiles en casa y cómo volar con seguridad." },
  },
  "maison-connectee": {
    en: { slug: "smart-home", title: "Smart home", short: "Smart home", description: "Bulbs, plugs, speakers, thermostats: build a smart home step by step, without surprises." },
    it: { slug: "casa-connessa", title: "Casa connessa", short: "Casa connessa", description: "Lampadine, prese, altoparlanti, termostati: costruire una casa connessa passo dopo passo, senza sorprese." },
    de: { slug: "smart-home", title: "Smart Home", short: "Smart Home", description: "Lampen, Steckdosen, Lautsprecher, Thermostate: das Smart Home Schritt für Schritt einrichten, ohne Überraschungen." },
    es: { slug: "hogar-conectado", title: "Hogar conectado", short: "Hogar conectado", description: "Bombillas, enchufes, altavoces, termostatos: monta un hogar conectado paso a paso, sin sorpresas." },
  },
  programmation: {
    en: { slug: "programming", title: "Programming", short: "Programming", description: "Learn to code from scratch: first languages, first projects and the tools developers use." },
    it: { slug: "programmazione", title: "Programmazione", short: "Programmazione", description: "Imparare a programmare da zero: primi linguaggi, primi progetti e gli strumenti degli sviluppatori." },
    de: { slug: "programmierung", title: "Programmierung", short: "Programmierung", description: "Programmieren von Grund auf lernen: erste Sprachen, erste Projekte und die Werkzeuge der Entwickler." },
    es: { slug: "programacion", title: "Programación", short: "Programación", description: "Aprender a programar desde cero: primeros lenguajes, primeros proyectos y las herramientas de los desarrolladores." },
  },
  "appareils-internet": {
    en: { slug: "devices-internet", title: "Devices & Internet", short: "Devices & Internet", description: "Phone, computer, Wi-Fi: fix everyday problems and protect your privacy." },
    it: { slug: "dispositivi-internet", title: "Dispositivi e Internet", short: "Dispositivi", description: "Telefono, computer, Wi-Fi: risolvere i problemi di tutti i giorni e proteggere la privacy." },
    de: { slug: "geraete-internet", title: "Geräte & Internet", short: "Geräte & Internet", description: "Handy, Computer, WLAN: Alltagsprobleme lösen und die Privatsphäre schützen." },
    es: { slug: "dispositivos-internet", title: "Dispositivos e Internet", short: "Dispositivos", description: "Móvil, ordenador, wifi: resolver los problemas del día a día y proteger tu privacidad." },
  },
  cybersecurite: {
    en: { slug: "cybersecurity", title: "Cybersecurity", short: "Cybersecurity", description: "Passwords, scams, VPN, updates: simple habits to stay safe online." },
    it: { slug: "sicurezza-informatica", title: "Sicurezza informatica", short: "Sicurezza", description: "Password, truffe, VPN, aggiornamenti: abitudini semplici per restare al sicuro online." },
    de: { slug: "cybersicherheit", title: "Cybersicherheit", short: "Cybersicherheit", description: "Passwörter, Betrug, VPN, Updates: einfache Gewohnheiten für mehr Sicherheit im Netz." },
    es: { slug: "ciberseguridad", title: "Ciberseguridad", short: "Ciberseguridad", description: "Contraseñas, estafas, VPN, actualizaciones: hábitos sencillos para estar seguro en internet." },
  },
};

export interface LocalizedCategory extends CategoryText {
  fr: Category;
  url: string;
}

export function localizedCategories(lang: Lang): LocalizedCategory[] {
  return CATEGORIES.map((c) => {
    const t = CATEGORY_I18N[c.slug][lang];
    return { ...t, fr: c, url: `/${lang}/${t.slug}/` };
  });
}

export function localizedCategory(lang: Lang, frSlug: string | undefined): LocalizedCategory | undefined {
  return localizedCategories(lang).find((c) => c.fr.slug === frSlug);
}

export function localizedCategoryBySlug(lang: Lang, slug: string): LocalizedCategory | undefined {
  return localizedCategories(lang).find((c) => c.slug === slug);
}

/** URL d'un thème dans une langue (FR : /<slug>/). */
export function categoryUrlIn(lang: AnyLang, frSlug: CategorySlug): string {
  if (lang === "fr") return `/${frSlug}/`;
  return `/${lang}/${CATEGORY_I18N[frSlug][lang].slug}/`;
}
