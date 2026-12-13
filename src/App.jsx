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
import BrandLogo from './components/BrandLogo';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const DEPARTMENTS = [
  {
    tag: '01 / CHIRURGIE',
    title: 'Chirurgie Ambulatoire & Petite Chirurgie',
    desc: 'Interventions programmées permettant une prise en charge rapide et un retour à domicile le jour même.',
    icon: Scissors,
  },
  {
    tag: '02 / VASCULAIRE',
    title: 'Chirurgie Vasculaire Périphérique',
    desc: 'Consultations chirurgicales spécialisées et exploration des pathologies artérielles et veineuses.',
    icon: HeartPulse,
  },
  {
    tag: '03 / IMAGERIE',
    title: 'Scanner (TDM) & Radiologie Numérique',
    desc: 'Plateau d’imagerie médicale haute résolution pour un diagnostic précis en radiologie conventionnelle et scanner.',
    icon: Scan,
  },
  {
    tag: '04 / DIAGNOSTIC',
    title: 'Échographie & Panoramique Dentaire',
    desc: 'Examens échographiques ciblés et imagerie panoramique dentaire numérisée sur place.',
    icon: Radio,
  },
];

export default function App() {
  const rootRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.brutal-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.4,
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
    }, 2000);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0E1116] text-[#F1F5F9]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090B0F]"
          >
            <BrandLogo />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Desktop Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-72 border-r border-white/10 bg-[#0B0E13] p-8 flex-col justify-between z-30">
        <div>
          <a href="#"><BrandLogo /></a>
          <nav className="mt-14 space-y-4 text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
            <a href="#poles" className="block hover:text-[#F59E0B] transition-colors">
              01. Pôles Cliniques
            </a>
            <a href="#prep" className="block hover:text-[#F59E0B] transition-colors">
              02. Préparation Examens
            </a>
            <a href="#localisation" className="block hover:text-[#F59E0B] transition-colors">
              03. Accès &amp; Contact
            </a>
          </nav>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-6">
          <div className="text-[11px] font-mono text-slate-400">
            44 rue Chambertin, Sidi Chami, Oran
          </div>
          <a
            href="tel:+213561691441"
            className="block font-mono text-lg font-bold text-[#F59E0B] hover:text-white"
          >
            0561 69 14 41
          </a>
          <button
            onClick={() => setModalOpen(true)}
            className="w-full bg-[#F59E0B] text-[#0E1116] py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0B0E13]/95 backdrop-blur border-b border-white/10 px-6 h-16 flex items-center justify-between">
        <BrandLogo />
        <button
          onClick={() => setModalOpen(true)}
          className="bg-[#F59E0B] text-[#0E1116] px-4 py-2 text-xs font-bold uppercase tracking-wider"
        >
          RDV
        </button>
      </header>

      {/* Main Content Area */}
      <main className="lg:pl-72">
        {/* Brutalist Swiss Grid Hero */}
        <section className="border-b border-white/10 px-6 sm:px-12 py-20">
          <div className="max-w-5xl">
            <div className="brutal-reveal font-mono text-xs uppercase tracking-[0.24em] text-[#F59E0B] mb-6">
              ORAN · SIDI CHAMI · 44 RUE CHAMBERTIN
            </div>
            <h1 className="brutal-reveal font-display text-5xl sm:text-7xl font-bold leading-[0.98] text-white">
              CHIRURGIE AMBULATOIRE &amp;{' '}
              <span className="text-[#F59E0B]">IMAGERIE</span> DE PRÉCISION.
            </h1>
            <p className="brutal-reveal mt-8 text-slate-400 max-w-2xl text-lg leading-relaxed">
              Consultations chirurgicales spécialisées, actes ambulatoires, chirurgie vasculaire
              périphérique, scanner (TDM), radiologie numérique et échographie à Oran.
            </p>
            <div className="brutal-reveal mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="bg-[#F59E0B] text-[#0E1116] px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Prendre Rendez-vous
              </button>
              <a
                href="tel:+213561691441"
                className="border border-white/20 px-8 py-4 text-sm font-mono hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0561 69 14 41
              </a>
            </div>
          </div>
        </section>

        {/* Tabular Diagnostic Matrix */}
        <section id="poles" className="border-b border-white/10">
          <div className="grid md:grid-cols-2">
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.title}
                  className="p-8 sm:p-12 border-b md:odd:border-r border-white/10 hover:bg-[#151921] transition-colors"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-[#F59E0B]">{dept.tag}</span>
                    <Icon className="w-5 h-5 text-[#F59E0B]" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                    {dept.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">{dept.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <div id="prep">
          <InteractiveTool onBook={() => setModalOpen(true)} />
        </div>

        {/* Full-Width Signal Amber CTA Band */}
        <section id="localisation" className="bg-[#F59E0B] text-[#0E1116] px-6 sm:px-12 py-16">
          <div className="max-w-5xl flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] font-bold">
                Localisation &amp; Contact
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Clinique El Mechouar — Oran
              </h2>
              <div className="mt-3 flex items-start gap-2 text-sm font-medium">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>44 rue Chambertin (angle Chahmi Savignon), Rue Sidi Hocine Ibn Ali, Oran</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+213561691441"
                className="bg-[#0E1116] text-white px-6 py-3.5 text-sm font-bold"
              >
                0561 69 14 41
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Clinique+El+Mechouar+Oran"
                target="_blank"
                rel="noreferrer"
                className="border border-[#0E1116]/40 px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2"
              >
                Google Maps <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <footer className="py-8 px-6 sm:px-12 text-xs font-mono text-slate-500 flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique El Mechouar — Oran.</span>
          <span>44 rue Chambertin, Oran</span>
        </footer>
      </main>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#151921] border border-white/15 max-w-lg w-full p-8 relative"
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 w-9 h-9 bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F59E0B] mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold text-white">Demande enregistrée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-2xl font-bold text-white">Demande de Rendez-vous</h3>
                  <select className="w-full bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white">
                    {DEPARTMENTS.map((d) => <option key={d.title}>{d.title}</option>)}
                  </select>
                  <input required type="text" placeholder="Nom complet" className="w-full bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white" />
                  <input required type="tel" placeholder="Téléphone" className="w-full bg-[#0E1116] border border-white/15 px-4 py-3 text-sm text-white" />
                  <button type="submit" className="w-full bg-[#F59E0B] text-[#0E1116] py-3.5 text-sm font-bold uppercase tracking-wider">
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
