import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import hotte from '../assets/images/hotte.jpeg';
import table from '../assets/images/table.jpeg';
import table2 from '../assets/images/table2.jpeg';
import ProductGrid from '../components/ProductGrid';

const highlights = [
  { value: '+15 ans', label: "d'expérience inox" },
  { value: '100%', label: 'sur mesure' },
  { value: '304L', label: 'inox alimentaire' },
];

const Home = () => {
  return (
    <div className="animate-fade-in">
      <Hero />

      <section className="container-page py-16 md:py-20">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-3">Fabrication professionnelle</p>
            <h2 className="text-3xl font-black text-dark-blue md:text-4xl">Nos produits phares</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Des équipements inox conçus pour durer, faciles à nettoyer et adaptés à votre activité:
            restaurants, cafés, hôtels, traiteurs, laboratoires et cuisines collectives.
          </p>
        </div>
        <ProductGrid limit={3} />
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="container-page grid gap-8 md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.value} className="border-l border-white/20 pl-5">
              <p className="text-4xl font-black text-emerald-300">{item.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-3">Réalisations</p>
            <h2 className="section-title">Finition propre, rendu premium</h2>
            <p className="section-subtitle">
              Quelques exemples de fabrication et d'installation pour les professionnels au Maroc.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { img: table, title: 'Tables inox', desc: 'Plans de travail robustes' },
              { img: hotte, title: 'Hottes pro', desc: 'Extraction haute performance' },
              { img: table2, title: 'Cuisine professionnelle', desc: 'Conçue pour la durabilité' },
            ].map((item) => (
              <div key={item.title} className="card group">
                <img src={item.img} alt={item.title} className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-dark-blue">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/galerie" className="btn-outline">
              Voir toute la galerie
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
