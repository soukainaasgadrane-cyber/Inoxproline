import React from 'react';
import { Link } from 'react-router-dom';
import hotte from '../assets/images/hotte.jpeg';
import installation from '../assets/images/installation.jpeg';
import table from '../assets/images/table.jpeg';

import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const slides = [
  {
    title: 'Équipements inox professionnels',
    subtitle: 'Fabrication sur mesure pour cuisines, hôtels, restaurants et laboratoires.',
    image: table,
  },
  {
    title: 'Hottes industrielles haute performance',
    subtitle: 'Extraction, finition inox et installation prête à travailler.',
    image: hotte,
  },
  {
    title: 'Installation clé en main',
    subtitle: 'Tables, rayonnages, plonge, bars inox et solutions adaptées à votre espace.',
    image: installation,
  },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={5200}
        stopOnHover={false}
        swipeable
        emulateTouch
      >
        {slides.map((slide) => (
          <div key={slide.title} className="relative h-[680px] min-h-[620px] md:h-[760px]">
            <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/62 to-slate-950/18" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/60 to-transparent" />

            <div className="absolute inset-0 z-10 flex items-center text-left">
              <div className="container-page pt-20">
                <div className="max-w-3xl text-white">
                  <p className="eyebrow mb-4 text-emerald-300">Inox Pro Line · Maroc</p>
                  <h1 className="text-4xl font-black leading-[1.05] md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-100 md:text-xl">
                    {slide.subtitle}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link to="/contact" className="btn-primary bg-accent hover:bg-emerald-600">
                      Demander un devis
                    </Link>
                    <Link to="/galerie" className="btn-outline border-white/40 bg-white/10 text-white hover:bg-white hover:text-dark-blue">
                      Voir les réalisations
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Carousel>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20">
        <div className="container-page">
          <div className="grid max-w-4xl grid-cols-1 gap-3 text-left text-white sm:grid-cols-3">
            {['Inox 304L disponible', 'Sur mesure', 'Livraison nationale'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
