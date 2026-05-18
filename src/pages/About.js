import React from 'react';
import installation from '../assets/images/installation.jpeg';

const About = () => {
  return (
    <div className="container-page pb-16 pt-32">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-3">À propos</p>
          <h1 className="text-4xl font-black text-dark-blue md:text-5xl">Ahinox & Inox Pro Line</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Basée au Maroc, Ahinox est spécialisée dans le travail de l'inox depuis plus de 15 ans.
            Inox Pro Line accompagne les professionnels avec des équipements sur mesure, robustes et bien finis.
          </p>
        </div>
        <div className="card">
          <img src={installation} alt="Installation inox professionnelle" className="h-[420px] w-full object-cover" />
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          ['Conception', 'Étude du besoin, mesures et choix des finitions adaptées à votre activité.'],
          ['Fabrication', 'Tables, hottes, étagères, bacs, meubles, bars, armoires et rayonnages inox.'],
          ['Installation', "Pose propre, conseils d'utilisation et service après-vente réactif."],
        ].map(([title, text]) => (
          <div key={title} className="surface-panel rounded-2xl p-6">
            <h2 className="text-xl font-bold text-dark-blue">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-dark-blue p-6 text-white md:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">Contact direct</p>
        <div className="mt-4 grid gap-3 text-sm md:grid-cols-3">
          <p><strong>Téléphone:</strong> +212 661-964579</p>
          <p><strong>Email:</strong> Contact@inoxproline.ma</p>
          <p><strong>Zone:</strong> Casablanca / Maroc</p>
        </div>
      </div>
    </div>
  );
};

export default About;
