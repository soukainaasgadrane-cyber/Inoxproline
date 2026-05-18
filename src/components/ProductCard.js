import React, { useState } from 'react';
import ModalImage from 'react-modal-image';

const ProductCard = ({ product }) => {
  const [showModal, setShowModal] = useState(false);

  if (!product) return null;

  return (
    <>
      <article className="card group">
        <div className="relative overflow-hidden">
          <ModalImage
            small={product.image}
            large={product.image}
            alt={product.name}
            className="h-64 w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-dark-blue shadow-sm">
            Inox pro
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-dark-blue">{product.name}</h3>
          <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-slate-600">
            {product.shortDesc || product.description}
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-dark-blue transition hover:bg-dark-blue hover:text-white"
          >
            Détails
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>

      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl animate-fade-in">
            <div className="relative">
              <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
              <button
                onClick={() => setShowModal(false)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-800 transition hover:bg-white"
                aria-label="Fermer"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <p className="eyebrow mb-2">Produit sur mesure</p>
              <h2 className="text-2xl font-black text-dark-blue">{product.name}</h2>
              <p className="mt-3 text-slate-600">{product.longDesc || product.description}</p>

              <div className="mt-6 rounded-2xl bg-slate-50 p-5">
                <h3 className="font-bold text-slate-900">Caractéristiques techniques</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {(product.features?.length ? product.features : ['Renseignements disponibles sur demande']).map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="https://wa.me/212661964579"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-accent hover:bg-emerald-600"
                >
                  Demander un devis
                </a>
                <button onClick={() => setShowModal(false)} className="text-sm font-semibold text-slate-500 hover:text-slate-800">
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
