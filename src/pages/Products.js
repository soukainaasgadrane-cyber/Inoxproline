import React from 'react';
import ProductGrid from '../components/ProductGrid';

const Products = () => {
  return (
    <div className="container-page pb-16 pt-32">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="eyebrow mb-3">Catalogue</p>
        <h1 className="text-4xl font-black text-dark-blue md:text-5xl">Nos produits</h1>
        <p className="mt-4 text-slate-600">
          Une gamme complète d'équipements inox professionnels, fabriqués selon vos dimensions et vos contraintes terrain.
        </p>
      </div>
      <ProductGrid />
    </div>
  );
};

export default Products;
