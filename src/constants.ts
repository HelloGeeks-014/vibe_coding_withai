/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const RESTAURANT_DATA = {
  name: "L’Étoile d’Or",
  tagline: "The Golden Star",
  philosophy: "At L’Étoile d’Or, we believe that dining is a symphony of the senses. Our philosophy is rooted in the timeless traditions of French haute cuisine, reimagined through a modern lens. We source only the most exceptional ingredients from across the globe to create an experience that is both ethereal and grounded in culinary excellence.",
  chef: {
    name: "Jean-Luc Beaumont",
    bio: "Chef Jean-Luc Beaumont, a three-Michelin-starred visionary, has spent three decades perfecting the art of French gastronomy. Trained in the kitchens of Paris and Lyon, his approach is characterized by technical precision, artistic presentation, and a profound respect for the seasonality of ingredients.",
  },
  dressCode: "Elegant Attire (Jackets required for gentlemen, no denim or athletic wear).",
  menu: {
    starters: [
      {
        name: "Osetra Caviar 'L’Étoile'",
        description: "Royal Osetra caviar served on a chilled mother-of-pearl plate, accompanied by buckwheat blinis, crème fraîche, and traditional accoutrements.",
        price: 245,
      },
      {
        name: "Foie Gras de Canard",
        description: "Pan-seared duck foie gras from the Périgord region, spiced poached pear, toasted brioche, and a reduction of Sauternes.",
        price: 85,
      },
      {
        name: "Blue Lobster Carpaccio",
        description: "Brittany blue lobster, thinly sliced, with yuzu vinaigrette, finger lime, and micro-shiso.",
        price: 95,
      },
    ],
    mains: [
      {
        name: "A5 Wagyu 'Kagoshima'",
        description: "The pinnacle of Japanese beef, served with a truffle-infused potato purée, glazed baby carrots, and a rich bordelaise sauce.",
        price: 320,
      },
      {
        name: "Turbot à la Meunière",
        description: "Wild-caught Atlantic turbot, brown butter, capers, lemon zest, and white asparagus spears.",
        price: 185,
      },
      {
        name: "Perigord Black Truffle Risotto",
        description: "Acquerello carnaroli rice, aged Parmesan, and generous shavings of fresh winter black truffles.",
        price: 145,
      },
    ],
    desserts: [
      {
        name: "Le Grand Chocolat",
        description: "A multi-textured Valrhona chocolate experience: dark chocolate ganache, milk chocolate mousse, and a gold-leaf hazelnut praline.",
        price: 45,
      },
      {
        name: "Soufflé au Grand Marnier",
        description: "Classic light and airy soufflé with Grand Marnier, served with a vanilla bean crème anglaise.",
        price: 40,
      },
    ],
  },
  wineList: {
    champagne: [
      {
        name: "Dom Pérignon P2, 2004",
        notes: "A masterpiece of intensity and precision. Notes of toasted brioche, dried apricot, and a lingering mineral finish.",
        price: 850,
      },
      {
        name: "Krug Grande Cuvée 171ème Édition",
        notes: "Exceptional complexity with aromas of blooming flowers, ripe and dried fruit, marzipan, and gingerbread.",
        price: 420,
      },
    ],
    bordeaux: [
      {
        name: "Château Margaux, 1996",
        notes: "A legendary vintage. Deep ruby color with a bouquet of violets, blackcurrants, and cedar. Silky tannins and extraordinary length.",
        price: 2800,
      },
      {
        name: "Château Mouton Rothschild, 2010",
        notes: "Powerful and opulent. Layers of crème de cassis, graphite, and exotic spices. A monumental wine with decades of potential.",
        price: 1950,
      },
    ],
    burgundy: [
      {
        name: "Domaine de la Romanée-Conti, Échezeaux 2017",
        notes: "Ethereal and fragrant. Notes of wild strawberry, rose petals, and forest floor. A wine of profound elegance and grace.",
        price: 4500,
      },
      {
        name: "Coche-Dury Meursault, 2018",
        notes: "The benchmark for white Burgundy. Intense hazelnut, lemon curd, and a signature 'gunflint' minerality.",
        price: 1200,
      },
    ],
  },
  privateDining: {
    options: [
      {
        name: "The Salon d'Or",
        capacity: "Up to 12 guests",
        description: "An intimate space adorned with 24k gold leaf and crystal chandeliers, perfect for private celebrations.",
      },
      {
        name: "The Chef's Table",
        capacity: "Up to 6 guests",
        description: "Located within the heart of the kitchen, offering a front-row seat to the culinary artistry of Chef Beaumont.",
      },
    ],
  },
};
