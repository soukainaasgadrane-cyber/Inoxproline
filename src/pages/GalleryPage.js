import React from 'react';
import ModalImage from 'react-modal-image';

import table2 from '../assets/images/table2.jpeg';
import hotte2 from '../assets/images/hott2.jpeg';
import etagere2 from '../assets/images/etagere2.jpeg';
import bar from '../assets/images/bar.jpeg';
import bar2 from '../assets/images/bar2.jpeg';
import plongue from '../assets/images/plongue.jpeg';

const baseImages = [
  { src: table2, title: 'Table inox' },
  { src: hotte2, title: 'Hotte professionnelle' },
  { src: etagere2, title: 'Étagère inox' },
  { src: bar, title: 'Bar inox' },
  { src: plongue, title: 'Plonge inox' },
  { src: bar2, title: 'Comptoir inox' },
];

const autoImages = Array.from({ length: 48 }, (_, i) => ({
  src: require(`../assets/images/photo${i + 1}.jpeg`),
  title: `Réalisation ${i + 1}`,
}));

const images = [...baseImages, ...autoImages];

const GalleryPage = () => {
  return (
    <div className="container-page pb-16 pt-32">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="eyebrow mb-3">Portfolio</p>
        <h1 className="text-4xl font-black text-dark-blue md:text-5xl">Galerie photos</h1>
        <p className="mt-4 text-slate-600">Nos réalisations inox en images, avec des finitions adaptées aux espaces professionnels.</p>
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((img, idx) => (
          <div key={`${img.title}-${idx}`} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
            <ModalImage small={img.src} large={img.src} alt={img.title} className="w-full cursor-pointer object-cover" />
            <p className="px-4 py-3 text-sm font-semibold text-slate-700">{img.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
