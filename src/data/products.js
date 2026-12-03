// Catalogue VOKAN
// Pour ajouter un sac : copiez sa photo dans public/images puis ajoutez un objet ci-dessous.
// Saisissez uniquement le prix en FCFA : l'équivalent en euros est calculé automatiquement.
export const XOF_PER_EUR = 655.957;

export const products = [
  {
    id: 1,
    name: 'Tote bag vert',
    price: 20000,
    image: '/images/tote-vert.webp',
    description: ''
  },
  {
    id: 2,
    name: 'Tote bag violet',
    price: 20000,
    image: '/images/tote-violet.webp',
    description: ''
  },
  {
    id: 3,
    name: 'Tote bag marron',
    price: 20000,
    image: '/images/tote-marron.webp',
    description: ''
  },
  {
    id: 4,
    name: 'Tote bag noir',
    price: 20000,
    image: '/images/tote-noir-embleme.webp',
    description: ''
  },
  {
    id: 5,
    name: 'Tote bag multicolore',
    price: 20000,
    image: '/images/tote-multicolore.webp',
    description: ''
  },
  {
    id: 6,
    name: 'Tote bag noir et blanc',
    price: 20000,
    image: '/images/tote-rayures-noir-blanc.webp',
    description: ''
  }
];

const formatXOF = (amount) => `${new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0
}).format(Math.round(amount))} FCFA`;

const formatEUR = (amountInXOF) => new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(amountInXOF / XOF_PER_EUR);

export const formatPrice = (amountInXOF) => `${formatXOF(amountInXOF)} / ${formatEUR(amountInXOF)}`;
