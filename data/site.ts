export const siteConfig = {
  name: "Key Code Agency",
  url: "https://keycodeagency.com",
  title: "Key Code Agency - Web rešenja za vaš biznis: sajt, prodavnica i SEO optimizacija",
  description:
    "Profesionalna izrada web sajtova i e-prodavnica uz SEO optimizaciju i održavanje. Povećajte vidljivost i efikasnost svog online prisustva.",
  locale: "sr_RS",
  email: "info@keycodeagency.com",
  phone: "+381648312127",
  phoneDisplay: "+381 64 8312 127",
  social: {
    instagram: "https://www.instagram.com/keycodeagency/",
    linkedin: "https://www.linkedin.com/",
  },
};

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Početna", href: "/#pocetna" },
  { label: "O nama", href: "/#onama" },
  { label: "Usluge", href: "/#usluge" },
  { label: "Projekti", href: "/projects" },
  { label: "Kontakt", href: "/#kontakt" },
];

export const heroContent = {
  eyebrow: "Digital Agency / Software Studio",
  heading: "Kreiramo web sajtove i digitalne strategije koje podižu tvoj brend",
  primaryCta: { label: "Pokreni projekat", href: "/#kontakt" },
  secondaryCta: { label: "Pogledaj naše radove", href: "/projects" },
};

export const quickServices = [
  {
    title: "Izrada Web sajtova",
    description:
      "Dizajniramo i razvijamo moderne, brze i prilagođene web sajtove. Svaka stranica je optimizovana za SEO i korisničko iskustvo.",
  },
  {
    title: "Održavanje Web sajtova",
    description:
      "Brinemo da tvoj web sajt uvek radi brzo, sigurno i bez grešaka. Redovno ažuriramo sadržaj, sigurnost i performanse za najbolji učinak.",
  },
  {
    title: "Izrada Web prodavnica",
    description:
      "Kreiramo moderne i brze online prodavnice koje su jednostavne za korišćenje i optimizovane za prodaju. Svaka prodavnica je prilagođena za mobilne uređaje, sigurna za plaćanje i SEO spremna da privlači kupce.",
  },
  {
    title: "Digitalni marketing",
    description:
      "Gradimo kompletnu online strategiju – od logotipa i vizuelnog identiteta, preko digitalnog marketinga, do SEO optimizacije. Tvoj brend postaje prepoznatljiv, vidljiv na Google-u i spreman za rast prodaje.",
  },
];

export const whyUs = {
  eyebrow: "Zašto odabrati Key Code Agency",
  heading: "Više od dizajna – mi kreiramo digitalna rešenja koja donose stvarne rezultate.",
  points: ["Strategija i planiranje", "SEO optimizacija", "Dugoročna podrška"],
  skills: [
    { label: "Web Development", value: 98 },
    { label: "UI/UX Dizajn", value: 93 },
    { label: "SEO Optimizacija", value: 96 },
    { label: "Brzina & Performanse", value: 99 },
  ],
  contactPrompt: {
    label: "Tu smo za sva vaša pitanja",
    phoneDisplay: "+381 64 8312 127",
  },
};

export const processSteps = [
  {
    number: "01",
    title: "Istraživanje i inspiracija",
  },
  {
    number: "02",
    title: "Koncepcija i dizajn",
  },
  {
    number: "03",
    title: "Razvoj i implementacija",
  },
];

export const aboutContent = {
  eyebrow: "O nama",
  heading: "Iskustvom gradimo web sajtove i brendove koji donose rezultate.",
  lead: "Od ideje do koda – kreiramo digitalna rešenja, SEO strategije i marketing kampanje koje pretvaraju klikove u klijente.",
  body:
    "Koristimo iskustvo da gradimo digitalne brendove. Mi smo Key Code Agency – kreativna digitalna agencija specijalizovana za izradu web sajtova, SEO optimizaciju, brend identitet, web aplikacije i digitalni marketing. Naš tim kombinuje strategiju, dizajn i tehnologiju kako bi tvoj biznis postao prepoznatljiv i uspešan online.",
  stats: [
    { value: 100, suffix: "+", label: "Zadovoljnih klijenata" },
    { value: 24, suffix: "/7", label: "Podrška" },
    { value: 98, suffix: "%", label: "Preporuka" },
    { value: 40, suffix: "+", label: "Aktivnih projekata godišnje" },
  ],
};

export const services = {
  eyebrow: "Naše usluge",
  categories: [
    {
      title: "Web & E-Commerce",
      items: ["Izrada web sajtova", "Izrada web prodavnica", "Redizajn sajtova", "Održavanje web sajtova"],
    },
    {
      title: "Aplikacije & Sistemi",
      items: ["Web aplikacije", "Mobilne aplikacije", "Rezervacioni sistemi"],
    },
    {
      title: "Brending & Digitalni Marketing",
      items: ["Izrada logotipa", "Vizuelni identitet", "SEO optimizacija", "Google & Meta reklame"],
    },
  ],
};

export const contactSectionContent = {
  heading: "Kontakt",
  formHeading: "Pošalji upit",
  serviceOptions: [
    "Web sajt",
    "Web prodavnica",
    "Web aplikacija",
    "Mobilna aplikacija",
    "Digitalni proizvod",
    "Digitalni marketing",
    "Ostalo",
  ],
};

export const contactCta = {
  heading: "Imaš ideju? Hajde da je pretvorimo u digitalni proizvod.",
  cta: { label: "Pokreni projekat", href: "/#kontakt" },
};

export const footerContent = {
  description:
    "KeyCodeAgency je agencija koja pruža kompletna rešenja za SEO, digitalni marketing i online prisustvo. Radimo sa agencijama, freelancerima, kao i web studijima, pomažući im da unaprede vidljivost, saobraćaj i rezultate svojih web sajtova.",
};
