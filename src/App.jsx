import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Scan,
  Scissors,
  HeartPulse,
  Radio,
  X,
  CheckCircle2,
} from 'lucide-react';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const DEPARTMENTS = [
  {
    tag: 'CHIRURGIE',
    title: 'Chirurgie Ambulatoire & Petite Chirurgie',
    desc: 'Interventions programmées permettant une prise en charge rapide et un retour à domicile le jour même.',
    icon: Scissors,
  },
  {
    tag: 'VASCULAIRE',
    title: 'Chirurgie Vasculaire Périphérique',
    desc: 'Consultations chirurgicales spécialisées et exploration des pathologies artérielles et veineuses.',
    icon: HeartPulse,
  },
  {
    tag: 'IMAGERIE',
    title: 'Scanner (TDM) & Radiologie Numérique',
    desc: 'Plateau d’imagerie médicale haute résolution pour un diagnostic précis en radiologie conventionnelle et scanner.',
    icon: Scan,
  },
  {
    tag: 'DIAGNOSTIC',
    title: 'Échographie & Panoramique Dentaire',
    desc: 'Examens échographiques ciblés et imagerie panoramique dentaire numérisée sur place.',
    icon: Radio,
  },
];

export default function App() {
  const rootRef = useRef(null);
  const scrollProgress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.mechouar-hero', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.utils.toArray('.dept-card').forEach((card, i) => {
        gsap.from(card, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2200);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0E1116] text-[#F1F5F9]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090B0F]"
          >
            <span className="font-display text-4xl font-bold tracking-tight text-white">
              EL MECHOUAR
            </span>
            <span className="mt-2 text-xs uppercase tracking-[0.35em] text-[#F59E0B]">
              Chirurgie · Imagerie · Oran
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-[#0E1116]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-sm bg-[#F59E0B]" />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Clinique El Mechouar
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-400">
            <a href="#poles" className="hover:text-[#F59E0B] transition-colors">
              Pôles Cliniques
            </a>
            <a href="#localisation" className="hover:text-[#F59E0B] transition-colors">
              Accès &amp; Contact
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-lg bg-[#F59E0B] text-[#0E1116] px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-bold hover:bg-white transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="mechouar-hero inline-flex items-center gap-2 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-[#F59E0B] mb-8">
              Sidi Chami · Oran
            </div>

            <h1 className="mechouar-hero font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-bold leading-[1.02] text-white">
              Chirurgie ambulatoire &amp;{' '}
              <span className="text-[#F59E0B]">imagerie</span> de précision.
            </h1>

            <p className="mechouar-hero mt-6 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              Située rue Chambertin à Oran, la Clinique El Mechouar associe consultations
              chirurgicales spécialisées, actes ambulatoires et plateau d&apos;imagerie médicale.
            </p>

            <div className="mechouar-hero mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-lg bg-[#F59E0B] text-[#0E1116] px-7 py-4 text-sm font-bold hover:bg-white transition-colors"
              >
                Prendre Rendez-vous
              </button>
              <a
                href="tel:+213561691441"
                className="rounded-lg border border-white/20 px-7 py-4 text-sm font-semibold text-white hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0561 69 14 41
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 mechouar-hero">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.6 }}
              className="rounded-3xl bg-[#151921] border border-white/10 p-8 sm:p-10 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#F59E0B]">
                    Plateau Technique · Oran
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    Chirurgie &amp; Diagnostics
                  </div>
                </div>
                <Scan className="w-7 h-7 text-[#F59E0B]" />
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  { tag: 'IMAGERIE', name: 'Scanner (TDM)' },
                  { tag: 'RADIOLOGIE', name: 'Radiologie Numérique' },
                  { tag: 'CHIRURGIE', name: 'Chirurgie Ambulatoire' },
                  { tag: 'VASCULAIRE', name: 'Vasculaire Périphérique' },
                ].map((m) => (
                  <div key={m.name} className="rounded-2xl bg-[#0E1116] border border-white/10 p-4">
                    <div className="text-[10px] font-mono text-[#F59E0B]">{m.tag}</div>
                    <div className="mt-1 text-sm font-semibold text-white">{m.name}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>44 rue Chambertin, Oran</span>
                <a href="tel:+213561691441" className="text-[#F59E0B] font-bold hover:text-white">
                  0561 69 14 41 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="poles" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[#F59E0B] font-semibold">
              Plateau Médico-Technique
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3">
              Chirurgie &amp; Diagnostics
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.title}
                  className="dept-card rounded-2xl bg-[#151921] border border-white/10 p-8 hover:border-[#F59E0B]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono tracking-widest text-[#F59E0B]">
                      {dept.tag}
                    </span>
                    <Icon className="w-6 h-6 text-[#F59E0B]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">
                    {dept.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{dept.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Location & Contact */}
      <section id="localisation" className="py-24 px-6">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#151921] border border-white/10 p-8 sm:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] text-[#F59E0B] font-semibold">
              Adresse &amp; Contact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-3">
              Clinique El Mechouar — Oran
            </h2>
            <div className="mt-6 space-y-3 text-slate-300 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>
                  44 rue Chambertin (angle Chahmi Savignon), Rue Sidi Hocine Ibn Ali, Oran
                </span>
              </div>
              <a
                href="tel:+213561691441"
                className="flex items-center gap-3 hover:text-[#F59E0B] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#F59E0B] shrink-0" />
                <span>0561 69 14 41</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
            <a
              href="tel:+213561691441"
              className="rounded-xl bg-[#F59E0B] text-[#0E1116] p-5 font-bold text-center hover:bg-white transition-colors"
            >
              Appeler le 0561 69 14 41
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+El+Mechouar+Oran"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/15 p-5 text-white font-semibold flex items-center justify-center gap-2 hover:border-[#F59E0B] transition-colors"
            >
              <span>Ouvrir Google Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique El Mechouar — Oran.</span>
          <span>44 rue Chambertin, Oran · 0561 69 14 41</span>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#151921] border border-white/15 rounded-2xl max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F59E0B] mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    Demande enregistrée
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Notre accueil vous contactera pour confirmer votre rendez-vous.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Demande de Rendez-vous
                  </h3>
                  <select className="w-full rounded-xl bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white">
                    {DEPARTMENTS.map((d) => (
                      <option key={d.title}>{d.title}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Nom complet"
                    className="w-full rounded-xl bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Numéro de téléphone"
                    className="w-full rounded-xl bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#F59E0B] text-[#0E1116] py-3.5 text-sm font-bold hover:bg-white transition-colors"
                  >
                    Confirmer
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
