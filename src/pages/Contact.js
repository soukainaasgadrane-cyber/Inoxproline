import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import logo from '../assets/images/logo.jpeg';

const schema = z.object({
  name: z.string().min(2, 'Nom trop court (min 2 caractères)'),
  company: z.string().optional(),
  email: z.string().email('Email invalide (ex: nom@domaine.ma)'),
  phone: z.string().regex(/^[0-9+\-\s]{10,}$/, 'Téléphone invalide (10 chiffres min)'),
  message: z.string().min(5, 'Message trop court (min 5 caractères)'),
});

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    console.log('Formulaire soumis :', data);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    reset();
  };

  return (
    <div className="container-page min-h-screen pb-16 pt-32">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="text-4xl font-black text-dark-blue md:text-5xl">Contactez-nous</h1>
        <p className="mt-4 text-slate-600">Expliquez votre besoin, on vous répond rapidement pour préparer un devis clair.</p>
      </div>

      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative min-h-[420px] bg-cover bg-center" style={{ backgroundImage: `url(${logo})` }}>
          <div className="absolute inset-0 bg-slate-950/72" />
          <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-300">Inox Pro Line</p>
            <h2 className="mt-3 text-3xl font-black">Conception · Fabrication · Installation</h2>
            <div className="mt-8 space-y-3 text-sm text-slate-100">
              <p><strong>+212 661-964579</strong></p>
              <p><strong>Contact@inoxproline.ma</strong></p>
              <p><strong>Casablanca / livraison nationale</strong></p>
            </div>
            <div className="mt-8 border-t border-white/20 pt-5 text-sm text-slate-200">
              <p className="font-semibold text-white">Horaires</p>
              <p>Lun - Ven : 8h30 - 18h</p>
              <p>Sam : 8h30 - 13h</p>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {submitted && (
            <div className="mb-5 rounded-xl bg-emerald-50 p-3 text-center text-sm font-semibold text-emerald-700">
              Message envoyé ! Nous vous répondrons rapidement.
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">Nom complet</label>
                <input {...register('name')} type="text" placeholder="Nom complet" className="field" />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">Société (optionnel)</label>
                <input {...register('company')} type="text" placeholder="Société" className="field" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
                <input {...register('email')} type="email" placeholder="nom@domaine.ma" className="field" />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">Téléphone</label>
                <input {...register('phone')} type="tel" placeholder="06XXXXXXXX" className="field" />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-slate-700">Votre message</label>
              <textarea {...register('message')} placeholder="Expliquez votre projet ou demande" rows="5" className="field resize-none" />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn-primary bg-accent hover:bg-emerald-600">
                Envoyer la demande
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
