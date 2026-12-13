import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Scan, Phone } from 'lucide-react';

const MODALITIES = [
  {
    id: 'scanner',
    title: 'Scanner (TDM)',
    note: 'Avec ou sans injection de produit de contraste',
    prep: [
      'Apportez l’ordonnance et vos anciens examens d’imagerie',
      'Si injection prévue : bilan rénal (créatinine) récent et jeûne de 4h',
      'Signalez toute allergie ou grossesse dès l’accueil',
    ],
  },
  {
    id: 'echo',
    title: 'Échographie Médicale',
    note: 'Abdominale, pelvienne ou vasculaire',
    prep: [
      'Échographie abdominale : être à jeun depuis 4 à 6 heures',
      'Échographie pelvienne : boire 1L d’eau 1h avant (vessie pleine)',
      'Doppler vasculaire : aucune préparation spécifique requise',
    ],
  },
  {
    id: 'radio',
    title: 'Radiologie Numérique & Panoramique Dentaire',
    note: 'Résultats rapides sur place',
    prep: [
      'Retirez bijoux, lunettes et objets métalliques de la zone examinée',
      'Aucune préparation alimentaire nécessaire',
      'Apportez la prescription médicale détaillée',
    ],
  },
  {
    id: 'chirurgie',
    title: 'Chirurgie Ambulatoire',
    note: 'Sortie le jour même',
    prep: [
      'Respectez le jeûne pré-opératoire indiqué par le chirurgien',
      'Venez accompagné(e) pour votre retour à domicile',
      'Apportez votre bilan pré-opératoire complet et traitements',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(MODALITIES[0]);
  const [checked, setChecked] = useState({});

  const toggle = (item) =>
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-3xl bg-[#151921] border border-white/10 p-8 sm:p-12">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#F59E0B]">
            Protocole Pré-Examen
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
            Guide de Préparation Imagerie &amp; Chirurgie
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Vérifiez les consignes avant votre rendez-vous à Oran pour éviter tout report d’examen.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            {MODALITIES.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelected(m)}
                className={`w-full text-left rounded-xl p-4 border transition-colors ${
                  selected.id === m.id
                    ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-white'
                    : 'border-white/10 bg-[#0E1116] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="font-semibold text-sm">{m.title}</div>
                <div className="text-xs text-[#F59E0B] mt-1">{m.note}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-2xl bg-[#0E1116] border border-white/10 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <div className="text-xs font-mono text-[#F59E0B]">{selected.note}</div>
                    <h3 className="font-display text-2xl font-bold text-white mt-1">
                      {selected.title}
                    </h3>
                  </div>
                  <Scan className="w-6 h-6 text-[#F59E0B]" />
                </div>

                <div className="mt-6 space-y-3">
                  {selected.prep.map((p) => {
                    const done = !!checked[p];
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => toggle(p)}
                        className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                          done
                            ? 'border-[#F59E0B]/60 bg-[#F59E0B]/10 text-white'
                            : 'border-white/10 bg-[#151921] text-slate-300'
                        }`}
                      >
                        <CheckSquare
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            done ? 'text-[#F59E0B]' : 'text-slate-500'
                          }`}
                        />
                        <span className="text-sm">{p}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="tel:+213561691441"
                    className="text-sm text-[#F59E0B] hover:text-white inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    0561 69 14 41
                  </a>
                  <button
                    onClick={onBook}
                    className="rounded-lg bg-[#F59E0B] text-[#0E1116] px-5 py-2.5 text-xs uppercase tracking-wider font-bold hover:bg-white transition-colors"
                  >
                    Réserver cet examen
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
