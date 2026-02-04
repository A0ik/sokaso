import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu, X, Phone, MapPin, Mail, ChevronRight, CheckCircle2,
  Hammer, Layers, Star, ArrowRight, Instagram, Facebook, PaintBucket, Sparkles,
  ClipboardCheck, HardHat, CalendarCheck, HelpCircle, Plus, Minus
} from 'lucide-react';

// --- Animations ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } }
};

// --- Data & Content ---

const STATS = [
  { value: "12+", label: "Années d'Expérience", icon: <CalendarCheck /> },
  { value: "150+", label: "Chantiers Réalisés", icon: <ClipboardCheck /> },
  { value: "100%", label: " Satisfaction Client", icon: <Star /> },
];

const PROCESS = [
  { step: 1, title: "Premier Contact", desc: "Échange téléphonique pour cerner vos besoins.", icon: <Phone /> },
  { step: 2, title: "Visite & Devis", desc: "Déplacement gratuit pour métré et devis détaillé sous 24h.", icon: <ClipboardCheck /> },
  { step: 3, title: "Planification", desc: "Fixation d'une date d'intervention respectée.", icon: <CalendarCheck /> },
  { step: 4, title: "Réalisation", desc: "Travaux soignés, chantier propre et réception.", icon: <HardHat /> },
];

const FAQ_ITEMS = [
  { q: "Intervenez-vous uniquement sur Paris ?", a: "Principalement à Paris 18ème, mais nous nous déplaçons dans tout Paris et la petite couronne (92, 93, 94)." },
  { q: "Le devis est-il payant ?", a: "Non, tous nos devis et déplacements pour estimation sont 100% gratuits et sans engagement." },
  { q: "Fournissez-vous les matériaux ?", a: "Nous pouvons fournir les matériaux (colle, ragréage) et vous conseiller sur le carrelage, mais nous vous laissons souvent le choix du revêtement final." },
  { q: "Quelle est la durée moyenne d'un chantier ?", a: "Cela dépend de la surface. Une salle de bain standard prend environ 5 à 7 jours (préparation, étanchéité, pose, joints)." },
];

const SERVICES = [
  {
    category: "Travaux de Revêtements",
    items: [
      {
        title: "Carrelage & Faïence",
        desc: "Pose murale et au sol de précision. Idéal pour cuisines et salles de bains.",
        icon: <Hammer className="w-6 h-6" />,
        features: ["Grands formats", "Mosaïque", "Étanchéité sous carrelage", "Joints époxy"]
      },
      {
        title: "Parqueterie",
        desc: "L'élégance intemporelle du bois. Pose flottante, collée ou clouée.",
        icon: <Layers className="w-6 h-6" />,
        features: ["Massif & Contrecollé", "Ponçage & Vitrification", "Raccords", "Plinthes"]
      },
      {
        title: "Sols Souples",
        desc: "Confort acoustique et rapidité de pose pour tous vos espaces.",
        icon: <PaintBucket className="w-6 h-6" />,
        features: ["Lames LVT / PVC", "Linoléum naturel", "Moquette", "Dalles plombantes"]
      }
    ]
  },
  {
    category: "Rénovation Globale",
    items: [
      {
        title: "Rénovation d'Escaliers",
        desc: "Redonnez vie à vos escaliers abîmés ou démodés.",
        icon: <ArrowRight className="w-6 h-6 -rotate-45" />,
        features: ["Habillage bois/PVC", "Nez de marche", "Peinture limons", "Sécurité"]
      },
      {
        title: "Préparation & Finitions",
        desc: "La clé d'un résultat durable : des supports sains.",
        icon: <Sparkles className="w-6 h-6" />,
        features: ["Ragréage fibré", "Dépose ancien sol", "Chape sèche", "Nettoyage fin de chantier"]
      }
    ]
  }
];

const PORTFOLIO = [
  { id: 1, type: 'sdb', src: 'https://images.unsplash.com/photo-1620626012053-1c1adc300eca?q=80&w=1000&auto=format&fit=crop', title: 'Douche à l\'Italienne' },
  { id: 2, type: 'cuisine', src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop', title: 'Crédence Zellige' },
  { id: 3, type: 'salon', src: 'https://images.unsplash.com/photo-1581858726768-758a03361e29?q=80&w=1000&auto=format&fit=crop', title: 'Carrelage Effet Béton' },
  { id: 4, type: 'sdb', src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1000&auto=format&fit=crop', title: 'Faïence Metro' },
  { id: 5, type: 'salon', src: 'https://images.unsplash.com/photo-1512584777139-3a3e0f761a48?q=80&w=1000&auto=format&fit=crop', title: 'Parquet Point de Hongrie' },
  { id: 6, type: 'exterieur', src: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=1000&auto=format&fit=crop', title: 'Terrasse Grès Cérame' }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Réalisations', href: '#portfolio' },
    { name: 'Démarche', href: '#process' },
    { name: 'À Propos', href: '#about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`text-2xl font-bold tracking-tighter flex items-center gap-2 ${scrolled ? 'text-slate-900' : 'text-white'}`}>
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white">
            <Layers size={20} />
          </div>
          SOKASO
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-primary-500 transition-colors ${scrolled ? 'text-slate-700' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:scale-105 active:scale-95">
            Devis Gratuit
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-primary-500 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-700 font-medium hover:text-primary-500 py-2 border-b border-slate-50 last:border-0"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="bg-primary-500 text-white px-6 py-3 rounded-xl text-center font-bold shadow-md mt-4" onClick={() => setIsOpen(false)}>
                Demander un Devis
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2560&auto=format&fit=crop"
          alt="Rénovation intérieure Paris"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-slate-900/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
      </motion.div>

      <div className="container mx-auto px-6 z-10 text-white relative mt-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6 text-primary-100">
            <MapPin size={14} className="text-primary-500" /> Paris 18ème & Île-de-France
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight">
            L'Art de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-amber-200">Sublimer</span> Vos Sols.
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-slate-200 mb-10 max-w-2xl leading-relaxed font-light">
            <strong className="text-white font-semibold">SOKASO</strong> allie expertise technique et finitions haut de gamme pour vos projets de rénovation. Carrelage, parquet, et sols souples.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(194,155,99,0.5)] flex items-center justify-center gap-2">
              Estimation Gratuite
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full font-semibold transition-colors flex items-center justify-center group">
              Voir nos réalisations
              <ChevronRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-primary-500 font-semibold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary-500 to-transparent" />
      </motion.div>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="py-12 bg-primary-500 shadow-xl relative z-20 -mt-10 mx-4 md:mx-12 rounded-3xl overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

      <div className="container mx-auto px-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20 gap-8 md:gap-0">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="text-white mb-3 opacity-90">{stat.icon}</div>
              <span className="text-4xl md:text-5xl font-bold text-white mb-1 tracking-tight">{stat.value}</span>
              <span className="text-white/80 font-medium text-sm tracking-widest uppercase">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ServiceCard = ({ item }) => (
  <motion.div
    variants={scaleIn}
    whileHover={{ y: -8, boxShadow: "0 20px 40px -5px rgba(0, 0, 0, 0.1)" }}
    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col transition-all duration-300 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
      {React.cloneElement(item.icon, { size: 100 })}
    </div>

    <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 shadow-sm">
      {item.icon}
    </div>

    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
    <p className="text-slate-600 mb-6 leading-relaxed flex-grow">{item.desc}</p>

    <div className="space-y-3 pt-6 border-t border-slate-100">
      {item.features.map((feature, idx) => (
        <div key={idx} className="flex items-center text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2.5" />
          {feature}
        </div>
      ))}
    </div>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-24 bg-slate-50 relative">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center max-w-2xl mx-auto mb-20"
      >
        <span className="text-primary-500 font-bold tracking-wider text-sm uppercase mb-2 block">Nos Expertises</span>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Des solutions complètes pour <span className="text-primary-500">votre intérieur</span>.</h2>
        <p className="text-slate-600 text-lg">
          Nous maîtrisons l'ensemble des techniques de pose et de préparation pour vous garantir un résultat pérenne.
        </p>
      </motion.div>

      {SERVICES.map((category, idx) => (
        <motion.div
          key={idx}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-24 last:mb-0"
        >
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-primary-500 inline-block" />
              {category.category}
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.items.map((item, i) => (
              <ServiceCard key={i} item={item} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const Process = () => (
  <section id="process" className="py-24 bg-white relative overflow-hidden">
    <div className="container mx-auto px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Notre Démarche</h2>
        <p className="text-slate-600">Un accompagnement transparent, étape par étape.</p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-8 relative">
        {/* Connection Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-primary-100 -z-10" />

        {PROCESS.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="flex flex-col items-center text-center bg-white"
          >
            <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-6 relative border-4 border-white shadow-lg">
              {step.icon}
              <div className="absolute top-0 right-0 bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                {step.step}
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
            <p className="text-slate-600 text-sm">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems = filter === 'all'
    ? PORTFOLIO
    : PORTFOLIO.filter(item => item.type === filter);

  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nos Réalisations</h2>
            <p className="text-slate-600 max-w-md">Feuilletez notre portfolio de chantiers livrés.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-2 flex-wrap justify-center"
          >
            {[
              { id: 'all', label: 'Tout' },
              { id: 'sdb', label: 'Salles de Bain' },
              { id: 'cuisine', label: 'Cuisines' },
              { id: 'salon', label: 'Séjour' },
              { id: 'exterieur', label: 'Extérieur' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${filter === f.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-lg transform scale-105'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-primary-500 hover:text-primary-500'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                key={item.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-primary-400 text-xs font-bold uppercase tracking-wider mb-2">Projet</span>
                  <span className="text-white font-bold text-xl">{item.title}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-slate-900/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-primary-500 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-8 left-0 right-0 text-center text-white">
              <h3 className="font-bold text-2xl mb-2">{selectedImage.title}</h3>
              <p className="text-white/60 text-sm">Cliquer n'importe où pour fermer</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <HelpCircle className="w-12 h-12 text-primary-500 mx-auto mb-6 opacity-20" />
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Questions Fréquentes</h2>
          <p className="text-slate-600">Tout ce que vous devez savoir avant de commencer.</p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className={`border rounded-2xl transition-all duration-300 ${openIndex === idx ? 'border-primary-200 bg-primary-50/30' : 'border-slate-100 bg-white'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full text-left p-6 flex justify-between items-center"
              >
                <span className={`font-semibold text-lg ${openIndex === idx ? 'text-primary-700' : 'text-slate-700'}`}>
                  {item.q}
                </span>
                {openIndex === idx ? <Minus className="text-primary-500" /> : <Plus className="text-slate-400" />}
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-primary-100/50 pt-4">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const About = () => (
  <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden relative">
    {/* Abstract Background Shapes */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800/30 skew-x-12 transform origin-top-right backdrop-blur-3xl" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-600/10 rounded-full blur-[100px]" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 relative group"
        >
          <div className="absolute inset-0 bg-primary-500 rounded-2xl transform rotate-6 translate-x-4 translate-y-4 opacity-50 transition-transform group-hover:rotate-3" />
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop"
            alt="Artisan SOKASO"
            className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
          />
          <div className="absolute -bottom-8 -left-8 bg-white text-slate-900 p-8 rounded-xl shadow-xl z-20 hidden md:block border-l-8 border-primary-500">
            <p className="text-5xl font-bold mb-0 text-primary-500">2021</p>
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mt-1">Fondation de<br />l'entreprise</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-4 py-1.5 bg-primary-500/20 text-primary-300 rounded-full text-xs font-bold uppercase tracking-widest border border-primary-500/30">À Propos</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">Expertise & <br /><span className="text-primary-500">Excellence Locale</span></h2>

          <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10">
            <p>
              Basée <b>Rue Damremont (Paris 18ème)</b>, SOKASO incarne une nouvelle génération d'artisans. Fondée par M. Ali Sokkar, l'entreprise allie techniques traditionnelles et matériaux modernes.
            </p>
            <p>
              Notre force réside dans notre polyvalence : nous traitons le projet dans sa globalité, de la dépose de l'ancien revêtement au nettoyage final, en passant par le ragréage expert et la pose de précision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Garantie Décennale", "Devis Sous 24h", "Propreté Garantie", "Conseils Déco"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                <CheckCircle2 className="w-6 h-6 text-primary-500 flex-shrink-0" />
                <span className="font-semibold text-white">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Parlons de votre <span className="text-primary-500">Projet</span></h2>
            <p className="text-xl text-slate-600 mb-10">
              Une question ? Un projet en tête ? Nous sommes à votre écoute pour concrétiser vos envies.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Phone />, title: "Appelez-nous", val: "06 42 78 91 53", sub: "Du Lundi au Samedi, 8h-19h", link: "tel:0642789153" },
                { icon: <Mail />, title: "Écrivez-nous", val: "contact@sokaso-paris.fr", sub: "Réponse sous 24h", link: "mailto:contact@sokaso-paris.fr" },
                { icon: <MapPin />, title: "Rencontrons-nous", val: "133 Rue Damremont", sub: "75018 Paris (Sur rdv)", link: "#" },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary-500 shadow-sm group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    {React.cloneElement(c.icon, { size: 28 })}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{c.title}</h4>
                    <a href={c.link} className="text-xl text-slate-700 hover:text-primary-600 font-medium block my-1">{c.val}</a>
                    <p className="text-slate-400 text-sm">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-100"
          >
            <h3 className="text-2xl font-bold mb-8 text-slate-800">Demande de devis gratuit</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Nom / Prénom</label>
                  <input type="text" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all font-medium" placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Téléphone</label>
                  <input type="tel" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all font-medium" placeholder="06..." />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Type de travaux</label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all font-medium appearance-none">
                    <option>Carrelage / Faïence</option>
                    <option>Parquet / Stratifié</option>
                    <option>Sols Souples</option>
                    <option>Rénovation Complète</option>
                  </select>
                  <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                <textarea rows="4" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all resize-none font-medium" placeholder="Surface approximative, étage, délais souhaités..."></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-slate-900 hover:bg-primary-600 text-white rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-3">
                Envoyer ma demande
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-center text-xs text-slate-400 mt-4">Vos données sont confidentielles et ne seront jamais partagées.</p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 font-light">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">SOKASO<span className="text-primary-500">.</span></h3>
          <p className="max-w-sm mb-8 text-slate-400 leading-relaxed">
            L'excellence artisanale au service de vos sols et murs. Une entreprise locale, fiable et passionnée basée au cœur du 18ème arrondissement.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:contact@sokaso.fr" className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-lg mb-6">Navigation</h4>
          <ul className="space-y-3">
            <li><a href="#services" className="hover:text-primary-500 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Nos Services</a></li>
            <li><a href="#portfolio" className="hover:text-primary-500 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Réalisations</a></li>
            <li><a href="#about" className="hover:text-primary-500 transition-colors flex items-center gap-2"><ChevronRight size={14} /> À Propos</a></li>
            <li><a href="#contact" className="hover:text-primary-500 transition-colors flex items-center gap-2"><ChevronRight size={14} /> Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-lg mb-6">Mentions Légales</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li>SOKASO (SASU)</li>
            <li>133 Rue Damremont, 75018 PARIS</li>
            <li>SIRET : 897 902 474 00021</li>
            <li>RCS : Paris B 897 902 474</li>
            <li>TVA : FR71897902474</li>
            <li>Capital : 1 000,00 €</li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>&copy; {new Date().getFullYear()} SOKASO Rénovation. Tous droits réservés.</p>
        <p>Conçu avec précision à Paris.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary-500 selection:text-white bg-slate-50 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Process />
      <Gallery />
      <FAQ />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
