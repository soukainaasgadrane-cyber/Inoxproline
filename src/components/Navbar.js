import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.jpeg';

const navItems = [
  { label: 'Accueil', path: '/' },
  { label: 'Produits', path: '/produits' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Galerie', path: '/galerie' },
  { label: 'Contact', path: '/contact' },
];

const BrandLogo = () => (
  <div className="flex items-center gap-3">
    <img
      src={logo}
      alt="Inox Pro Line"
      className="h-14 w-14 rounded-xl border border-slate-200 bg-white object-cover p-1 shadow-lg"
    />
    <div className="leading-tight">
      <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-accent">Inox Proline</span>
      <span className="block text-lg font-black text-dark-blue md:text-xl">INOX PRO LINE</span>
      <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
        Conception · Fabrication · Installation
      </span>
    </div>
  </div>
);

const WhatsAppIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.003c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.002 3.639-2.96 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.644-.182-.066-.315-.099-.445.099-.133.197-.513.644-.63.776-.117.133-.234.15-.43.05-.197-.099-.83-.306-1.58-.975a5.9 5.9 0 0 1-1.093-1.355c-.117-.166-.013-.256.087-.34.09-.08.2-.208.3-.312.1-.104.133-.173.198-.29.066-.116.033-.218-.017-.306-.05-.088-.445-1.075-.61-1.472-.16-.384-.323-.332-.445-.338-.117-.006-.25-.006-.384-.006a.74.74 0 0 0-.53.243c-.182.198-.694.678-.694 1.653 0 .976.71 1.918.81 2.05.099.133 1.394 2.132 3.383 2.99.472.204.84.326 1.129.417.474.148.905.127 1.247.077.38-.056 1.17-.478 1.335-.94.165-.462.165-.857.116-.94-.05-.083-.183-.133-.38-.232z" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className="container-page">
        <div className={`glass-card transition-all duration-500 ${scrolled ? 'shadow-glass' : 'shadow-soft'}`}>
          <div className="flex items-center justify-between px-4 py-3 md:px-5">
            <Link to="/" className="group" onClick={() => setIsOpen(false)}>
              <BrandLogo />
            </Link>

            <div className="hidden items-center gap-2 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-dark-blue"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://wa.me/212661964579"
                target="_blank"
                rel="noreferrer noopener"
                className="btn-primary ml-2 px-5 py-2.5"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-dark-blue md:hidden"
              aria-label="Ouvrir le menu"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>

          {isOpen && (
            <div className="flex animate-fade-in flex-col gap-2 border-t border-slate-200/70 px-5 pb-5 pt-3 md:hidden">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-100 hover:text-dark-blue"
                >
                  {item.label}
                </Link>
              ))}
              <a href="https://wa.me/212661964579" target="_blank" rel="noreferrer noopener" className="btn-primary mt-2 py-2.5">
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
