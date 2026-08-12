import { Product } from "./types";

const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

export const products: Product[] = [
  // ── Ceintures ────────────────────────────────────────────────────
  {
    slug: "ceinture-vegetane-cognac",
    name: "Ceinture Végétale Cognac — Pleine Fleur",
    price: 89.00,
    category: "Ceintures",
    collection: "ceintures",
    badge: "BESTSELLER",
    sizes: ["70", "75", "80", "85", "90", "95", "100", "105"],
    images: [
      U("1585386959984-a4155224a1ad"),
      U("1585386959984-a4155224a1ad"),
      U("1548036328-c9fa89d128fa"),
    ],
    description:
      "Tannée à la végétale selon les méthodes traditionnelles, cette ceinture en cuir pleine fleur cognac développe une belle patine au fil du temps. Boucle en laiton massif, coutures sellier visibles. Une pièce qui dure une vie.",
    details: {
      matiere: "Cuir pleine fleur végétan",
      largeur: "35 mm",
      boucle: "Laiton massif",
      epaisseur: "4 mm",
      origine: "Fabriqué en France",
      garantie: "À vie",
    },
    styleWith: ["Jean brut", "Chino beige", "Pantalon de costume"],
  },
  {
    slug: "ceinture-tressee-noire",
    name: "Ceinture Tressée Noire — Cuir Box",
    price: 119.00,
    category: "Ceintures",
    collection: "ceintures",
    badge: "NOUVEAU",
    sizes: ["70", "75", "80", "85", "90", "95", "100"],
    images: [
      U("1547949003-9792a18a2601"),
      U("1547949003-9792a18a2601"),
      U("1585386959984-a4155224a1ad"),
    ],
    description:
      "Tressage à la main en cuir box noir brillant. Souplesse et résistance exceptionnelles grâce à la technique de tressage traditionnelle. Boucle en acier inoxydable finition gun metal.",
    details: {
      matiere: "Cuir box (grain serré)",
      largeur: "30 mm",
      boucle: "Acier inoxydable gun metal",
      epaisseur: "3 mm tressé",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Costume sombre", "Jean noir", "Mocassins"],
  },
  {
    slug: "ceinture-reversible-camel",
    name: "Ceinture Réversible Camel / Noir",
    price: 99.00,
    category: "Ceintures",
    collection: "ceintures",
    badge: null,
    sizes: ["75", "80", "85", "90", "95", "100", "105"],
    images: [
      U("1607082348-451840a52f28"),
      U("1607082348-451840a52f28"),
      U("1547949003-9792a18a2601"),
    ],
    description:
      "Deux ceintures en une — côté camel naturel, côté noir. Boucle pivot en laiton qui se retourne sans outil. Cuir lisse pleine fleur des deux côtés. La pièce polyvalente par excellence.",
    details: {
      matiere: "Cuir pleine fleur — recto camel, verso noir",
      largeur: "32 mm",
      boucle: "Pivot laiton (sans outil)",
      epaisseur: "2 × 2 mm contrecollé",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Toutes tenues", "Jean bleu", "Pantalon gris"],
  },

  // ── Sacs ─────────────────────────────────────────────────────────
  {
    slug: "sac-cabas-pleine-fleur",
    name: "Sac Cabas Pleine Fleur — Naturel",
    price: 349.00,
    category: "Sacs",
    collection: "sacs",
    badge: "BESTSELLER",
    sizes: ["Unique"],
    images: [
      U("1548036328-c9fa89d128fa"),
      U("1548036328-c9fa89d128fa"),
      U("1590874103328-eac38a683ce7"),
    ],
    description:
      "Grand cabas en cuir pleine fleur naturel tanné végétal. Anse unique en cuir rond, doublure en coton naturel, poche intérieure zippée. Le sac qui vieillit magnifiquement et se personnalise avec l'usage.",
    details: {
      matiere: "Cuir pleine fleur végétan naturel",
      dimensions: "40 × 32 × 14 cm",
      anse: "Cuir rond — portée main ou épaule",
      doublure: "Coton naturel",
      poches: "1 intérieure zippée",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Trench-coat", "Robe de lin", "Jean blanc"],
  },
  {
    slug: "sac-a-main-cognac",
    name: "Sac à Main Cognac — Cuir Grainé",
    price: 279.00,
    category: "Sacs",
    collection: "sacs",
    badge: "EXCLUSIF",
    sizes: ["Unique"],
    images: [
      U("1590874103328-eac38a683ce7"),
      U("1590874103328-eac38a683ce7"),
      U("1548036328-c9fa89d128fa"),
    ],
    description:
      "Sac à main structuré en cuir grainé cognac. Fermeture magnétique, anse réglable bandoulière incluse. Corps semi-rigide avec fond renforcé. Un sac élégant qui traverse les saisons.",
    details: {
      matiere: "Cuir grainé pleine fleur cognac",
      dimensions: "28 × 20 × 10 cm",
      fermeture: "Magnétique + zip de sécurité",
      anses: "Tresse cuir (main) + bandoulière réglable",
      doublure: "Alcantara gris",
      poches: "2 extérieures + 2 intérieures",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Blazer", "Robe midi", "Tailleur"],
  },
  {
    slug: "sac-weekend-cuir-box",
    name: "Sac Week-end Cuir Box — Havane",
    price: 495.00,
    category: "Sacs",
    collection: "sacs",
    badge: null,
    sizes: ["Unique"],
    images: [
      U("1553062407-98eeb64c6a62"),
      U("1553062407-98eeb64c6a62"),
      U("1548036328-c9fa89d128fa"),
    ],
    description:
      "Sac de voyage week-end en cuir box havane. Structure souple, grande capacité (40L). Bandoulière amovible, serrure à cadenas en laiton. Le compagnon idéal pour partir avec style.",
    details: {
      matiere: "Cuir box havane",
      dimensions: "50 × 30 × 25 cm — 40 L",
      fermeture: "Zip double + cadenas laiton",
      anses: "Portée main + bandoulière cuir",
      doublure: "Coton épais rayé",
      poches: "2 extérieures zippées + compartiment central",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Look voyageur", "Jean + chemise", "Manteau"],
  },

  // ── Petite Maroquinerie ──────────────────────────────────────────
  {
    slug: "portefeuille-slim-cognac",
    name: "Portefeuille Slim 8 Cartes — Cognac",
    price: 89.00,
    category: "Petite Maroquinerie",
    collection: "petite-maroquinerie",
    badge: "BESTSELLER",
    sizes: ["Unique"],
    images: [
      U("1584273143981-41c073dfe8f8"),
      U("1584273143981-41c073dfe8f8"),
      U("1547949003-9792a18a2601"),
    ],
    description:
      "Portefeuille slim en cuir pleine fleur cognac. 8 emplacements carte, 1 compartiment billets, 1 fenêtre ID. Épaisseur 8 mm à vide. La discrétion du luxe au quotidien.",
    details: {
      matiere: "Cuir pleine fleur cognac",
      cartes: "8 emplacements",
      billets: "1 compartiment",
      epaisseur: "8 mm (vide)",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Poche veste", "Sac cabas", "Ceinture cognac"],
  },
  {
    slug: "porte-cartes-vegetan",
    name: "Porte-Cartes Végétan — 4 Cartes",
    price: 49.00,
    category: "Petite Maroquinerie",
    collection: "petite-maroquinerie",
    badge: "NOUVEAU",
    sizes: ["Unique"],
    images: [
      U("1547949003-9792a18a2601"),
      U("1547949003-9792a18a2601"),
      U("1584273143981-41c073dfe8f8"),
    ],
    description:
      "Porte-cartes ultra-fin en cuir végétan naturel. 4 emplacements carte. Accessible en un geste. La pièce parfaite pour qui n'emporte que l'essentiel.",
    details: {
      matiere: "Cuir végétan naturel",
      cartes: "4 emplacements",
      epaisseur: "4 mm (vide)",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Portefeuille slim", "Sac week-end", "Ceinture"],
  },
  {
    slug: "porte-monnaie-zip-noir",
    name: "Porte-Monnaie Zip — Noir",
    price: 65.00,
    category: "Petite Maroquinerie",
    collection: "petite-maroquinerie",
    badge: null,
    sizes: ["Unique"],
    images: [
      U("1585386959984-a4155224a1ad"),
      U("1585386959984-a4155224a1ad"),
      U("1547949003-9792a18a2601"),
    ],
    description:
      "Porte-monnaie en cuir box noir, zip YKK doré. Compartiment monnaie, 2 emplacements carte, 1 billet. Format compact, finitions irréprochables.",
    details: {
      matiere: "Cuir box noir",
      fermeture: "Zip YKK laiton doré",
      compartiments: "Monnaie + 2 cartes + 1 billet",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Sac à main", "Portefeuille slim", "Ceinture noire"],
  },
  {
    slug: "carnet-cuir-havane",
    name: "Carnet Cuir Personnalisable — Havane",
    price: 79.00,
    category: "Petite Maroquinerie",
    collection: "petite-maroquinerie",
    badge: null,
    sizes: ["A5", "A6"],
    images: [
      U("1607082348-451840a52f28"),
      U("1607082348-451840a52f28"),
      U("1584273143981-41c073dfe8f8"),
    ],
    description:
      "Couverture de carnet en cuir pleine fleur havane. Disponible en A5 et A6. Fermeture élastique, carnet Rhodia intérieur remplaçable. Personnalisation gravure au fer chaud en option.",
    details: {
      matiere: "Cuir pleine fleur havane",
      formats: "A5 (148 × 210 mm) — A6 (105 × 148 mm)",
      fermeture: "Élastique cuir",
      interieur: "Carnet Rhodia 80 g/m² inclus",
      personnalisation: "Gravure initiales disponible",
      origine: "Fabriqué en France",
      garantie: "2 ans",
    },
    styleWith: ["Bureau", "Réunions", "Cadeau d'exception"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getSimilarProducts(slug: string, count = 4): Product[] {
  const p = products.find((x) => x.slug === slug);
  return products
    .filter((x) => x.slug !== slug && (!p || x.collection === p.collection))
    .slice(0, count);
}

export function getProductsByCollection(collection: string): Product[] {
  if (!collection) return products;
  return products.filter((p) => p.collection === collection);
}
