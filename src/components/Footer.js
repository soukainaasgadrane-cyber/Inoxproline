import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.jpeg';

const Footer = () => {
  return (
    <footer className="mt-16 bg-slate-950 pb-6 pt-12 text-white">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src={logo} alt="Inox Pro Line" className="h-12 w-12 rounded-xl bg-white object-cover p-1" />
              <h3 className="text-xl font-black tracking-tight">INOX PRO LINE</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Conception, fabrication et installation d'équipements inox pour professionnels.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-slate-100">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-slate-300 transition hover:text-white">Accueil</Link></li>
              <li><Link to="/produits" className="text-slate-300 transition hover:text-white">Produits</Link></li>
              <li><Link to="/a-propos" className="text-slate-300 transition hover:text-white">À propos</Link></li>
              <li><Link to="/galerie" className="text-slate-300 transition hover:text-white">Galerie</Link></li>
              <li><Link to="/contact" className="text-slate-300 transition hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-slate-100">Services</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Fabrication sur mesure</li>
              <li>Installation clé en main</li>
              <li>Conception assistée</li>
              <li>SAV réactif</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-slate-100">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>+212 661-964579</li>
              <li>Contact@inoxproline.ma</li>
              <li>Maroc (Casablanca)</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Inox Proline - Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
