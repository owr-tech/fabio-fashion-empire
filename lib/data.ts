export type Bi = { fr: string; en: string };
export type Money = { amount: number; currency: "XOF" | "USD" };

export type CountryCode = "TG" | "BF" | "CI" | "CD";

export const countries: {
  code: CountryCode;
  name: Bi;
  city: string;
}[] = [
  { code: "TG", name: { fr: "Togo", en: "Togo" }, city: "Lomé" },
  { code: "BF", name: { fr: "Burkina Faso", en: "Burkina Faso" }, city: "Ouagadougou" },
  { code: "CI", name: { fr: "Côte d'Ivoire", en: "Côte d'Ivoire" }, city: "Abidjan" },
  { code: "CD", name: { fr: "RD Congo", en: "DR Congo" }, city: "Kinshasa" },
];

export type Masterclass = {
  slug: string;
  title: Bi;
  country: CountryCode;
  city: string;
  venue?: Bi;
  start: string; // ISO date
  end: string; // ISO date
  monthOnly?: boolean;
  duration?: Bi;
  price: Money;
  oldPrice?: Money;
  fee?: Money;
  installments?: boolean;
};

// Source: informations transmises par Fabio Fashion Empire.
// À vérifier avec le client : voir README (années, doublon Abidjan, pourcentages).
export const masterclasses: Masterclass[] = [
  {
    slug: "ouagadougou-edition-1",
    title: {
      fr: "Masterclass à Ouagadougou · Édition 1",
      en: "Masterclass in Ouagadougou · Edition 1",
    },
    country: "BF",
    city: "Ouagadougou",
    venue: { fr: "Cissin", en: "Cissin" },
    start: "2025-11-09",
    end: "2025-11-14",
    duration: { fr: "6 jours", en: "6 days" },
    price: { amount: 80000, currency: "XOF" },
    oldPrice: { amount: 120000, currency: "XOF" },
    fee: { amount: 10000, currency: "XOF" },
  },
  {
    slug: "abidjan-edition-2-novembre",
    title: {
      fr: "Masterclass à Abidjan · Édition 2",
      en: "Masterclass in Abidjan · Edition 2",
    },
    country: "CI",
    city: "Abidjan",
    venue: { fr: "Yopougon – Kenya", en: "Yopougon – Kenya" },
    start: "2026-11-23",
    end: "2026-11-28",
    duration: { fr: "6 jours", en: "6 days" },
    price: { amount: 90000, currency: "XOF" },
    oldPrice: { amount: 150000, currency: "XOF" },
  },
  {
    slug: "abidjan-edition-2-decembre",
    title: {
      fr: "Masterclass à Abidjan · Édition 2",
      en: "Masterclass in Abidjan · Edition 2",
    },
    country: "CI",
    city: "Abidjan",
    venue: { fr: "Yopougon – Kenya", en: "Yopougon – Kenya" },
    start: "2026-11-30",
    end: "2026-12-05",
    duration: { fr: "6 jours", en: "6 days" },
    price: { amount: 90000, currency: "XOF" },
    oldPrice: { amount: 150000, currency: "XOF" },
    fee: { amount: 10000, currency: "XOF" },
  },
  {
    slug: "kinshasa",
    title: { fr: "Masterclass à Kinshasa", en: "Masterclass in Kinshasa" },
    country: "CD",
    city: "Kinshasa",
    venue: {
      fr: "Limété Résidentiel à Yolo Médical, Centre Bendeko",
      en: "Limété Résidentiel at Yolo Médical, Bendeko Centre",
    },
    start: "2026-10-12",
    end: "2026-10-17",
    duration: { fr: "6 jours", en: "6 days" },
    price: { amount: 250, currency: "USD" },
    oldPrice: { amount: 400, currency: "USD" },
    fee: { amount: 20, currency: "USD" },
  },
  {
    slug: "ouagadougou-edition-2",
    title: {
      fr: "Masterclass à Ouagadougou · Édition 2",
      en: "Masterclass in Ouagadougou · Edition 2",
    },
    country: "BF",
    city: "Ouagadougou",
    start: "2026-06-01",
    end: "2026-06-30",
    monthOnly: true,
    price: { amount: 120000, currency: "XOF" },
    fee: { amount: 10000, currency: "XOF" },
    installments: true,
  },
  {
    slug: "lome-corseterie-avancee",
    title: {
      fr: "Masterclass professionnelle en corseterie avancée",
      en: "Professional masterclass in advanced corsetry",
    },
    country: "TG",
    city: "Lomé",
    venue: { fr: "Agoè Minamadou", en: "Agoè Minamadou" },
    start: "2027-01-11",
    end: "2027-01-30",
    duration: { fr: "3 semaines", en: "3 weeks" },
    price: { amount: 150000, currency: "XOF" },
    fee: { amount: 10000, currency: "XOF" },
  },
];

export const commonModules: Bi[] = [
  { fr: "Découpe princesse", en: "Princess cut" },
  { fr: "Jupe traînée, jupe évasée, jupe 6 pinces", en: "Trained skirt, flared skirt, 6-dart skirt" },
  { fr: "Corset", en: "Corset" },
  { fr: "Victoria corset", en: "Victoria corset" },
  { fr: "Overbust corset (corset over-buste)", en: "Overbust corset" },
  { fr: "Funnel corset", en: "Funnel corset" },
  { fr: "Manche raglan", en: "Raglan sleeve" },
  { fr: "Bustier", en: "Bustier" },
  { fr: "Construction de la base du corsage", en: "Bodice base construction" },
  { fr: "Les jupes, tuniques et traînées", en: "Skirts, tunics and trains" },
];

export const editionModules: Bi[] = [
  { fr: "Cup corset (corset à bonnet)", en: "Cup corset" },
  { fr: "Robe de mariage, de soirée, de cérémonie", en: "Wedding, evening and ceremony dresses" },
  { fr: "Bonnets, baleines, ourlet, fermeture éclair", en: "Cups, boning, hems, zippers" },
  { fr: "Dentelle et drapé", en: "Lace and draping" },
  { fr: "Coaching", en: "Coaching" },
];

export const longTrainingDurations: Bi[] = [
  { fr: "3 mois", en: "3 months" },
  { fr: "6 mois", en: "6 months" },
  { fr: "1 an", en: "1 year" },
  { fr: "3 ans", en: "3 years" },
];

export const longTrainingContent: Bi[] = [
  { fr: "Utilisation et entretien de la machine", en: "Using and maintaining the sewing machine" },
  { fr: "Découper un tissu selon les mesures indiquées", en: "Cutting fabric to given measurements" },
  { fr: "Coudre droit", en: "Sewing straight" },
  { fr: "Coudre un masque de protection", en: "Sewing a protective mask" },
  { fr: "Confection de tenues hommes et dames", en: "Making men's and women's outfits" },
  { fr: "Confectionner une veste, le provisoire", en: "Making a jacket, the toile (mock-up)" },
  { fr: "Coupe et dessin sur table", en: "Pattern cutting and drafting on the table" },
  { fr: "Manipuler une machine de surfilage", en: "Operating an overlock machine" },
];

export type CutCategory = "corsetry" | "skirts" | "tops" | "dresses";

export const cuts: { id: string; category: CutCategory; name: Bi }[] = [
  { id: "corset", category: "corsetry", name: { fr: "Corset", en: "Corset" } },
  { id: "victoria", category: "corsetry", name: { fr: "Victoria corset", en: "Victoria corset" } },
  { id: "overbust", category: "corsetry", name: { fr: "Overbust corset", en: "Overbust corset" } },
  { id: "funnel", category: "corsetry", name: { fr: "Funnel corset", en: "Funnel corset" } },
  { id: "cup", category: "corsetry", name: { fr: "Cup corset", en: "Cup corset" } },
  { id: "bustier", category: "corsetry", name: { fr: "Bustier", en: "Bustier" } },
  { id: "trained-skirt", category: "skirts", name: { fr: "Jupe traînée", en: "Trained skirt" } },
  { id: "flared-skirt", category: "skirts", name: { fr: "Jupe évasée", en: "Flared skirt" } },
  { id: "six-dart-skirt", category: "skirts", name: { fr: "Jupe 6 pinces", en: "6-dart skirt" } },
  { id: "princess", category: "tops", name: { fr: "Découpe princesse", en: "Princess cut" } },
  { id: "raglan", category: "tops", name: { fr: "Manche raglan", en: "Raglan sleeve" } },
  { id: "bodice", category: "tops", name: { fr: "Base du corsage", en: "Bodice base" } },
  { id: "tunic", category: "tops", name: { fr: "Tunique", en: "Tunic" } },
  { id: "wedding", category: "dresses", name: { fr: "Robe de mariage", en: "Wedding dress" } },
  { id: "evening", category: "dresses", name: { fr: "Robe de soirée", en: "Evening dress" } },
  { id: "ceremony", category: "dresses", name: { fr: "Robe de cérémonie", en: "Ceremony dress" } },
];

// À renseigner : laissés vides, les liens ne s'affichent pas tant qu'ils sont vides.
export const contact = {
  whatsapp: "", // ex. "22890000000" (format international, sans +)
  email: "",
  facebook: "",
  instagram: "",
  tiktok: "",
};
