import React from 'react';
import table2 from '../assets/images/table2.jpeg';
import hotte2 from '../assets/images/hott2.jpeg';
import etagere from '../assets/images/etagere.jpeg';
import bar from '../assets/images/bar.jpeg';
import plongue from '../assets/images/plongue.jpeg';
import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    name: 'Table inox 304L',
    description: 'Plan de travail robuste, hygiénique et adapté aux usages intensifs.',
    image: table2,
    features: ['Inox alimentaire 304L', 'Finition brossée', 'Dimensions sur mesure'],
  },
  {
    id: 2,
    name: 'Hotte professionnelle',
    description: 'Extraction puissante pour cuisines professionnelles et ateliers.',
    image: hotte2,
    features: ['Filtres inox', 'Fabrication renforcée', 'Installation possible'],
  },
  {
    id: 3,
    name: 'Étagère murale inox',
    description: 'Rangement propre, durable et facile à entretenir.',
    image: etagere,
    features: ['Fixation murale', 'Charge élevée', 'Sur mesure'],
  },
  {
    id: 4,
    name: 'Bar inox',
    description: 'Comptoir inox élégant pour cafés, restaurants et hôtels.',
    image: bar,
    features: ['Finition premium', 'Options intégrées', 'Design adapté'],
  },
  {
    id: 5,
    name: 'Plonge inox',
    description: 'Poste de lavage professionnel avec cuves et égouttoir.',
    image: plongue,
    features: ['Cuves renforcées', 'Dosseret arrière', 'Pieds réglables'],
  },
  {
    id: 6,
    name: 'Solution inox complète',
    description: 'Conception, fabrication et installation selon votre projet.',
    image: table2,
    features: ['Étude du besoin', 'Fabrication locale', 'Pose clé en main'],
  },
];

const ProductGrid = ({ limit }) => {
  const visibleProducts = limit ? products.slice(0, limit) : products;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
