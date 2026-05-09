import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Menu, Phone, MessageCircle, Upload, X, Scale, UserCheck, RefreshCw, BadgeCheck, Mail, MapPin } from 'lucide-react';
import { Button } from './components/ui/button';

const services = [
  {
    title: 'Schadensgutachten',
    text: 'Professionelle Dokumentation des Fahrzeugschadens für die Schadenregulierung.',
    image: '/Schadensgutachten.png'
  },
  {
    title: 'Beratung',
    text: 'Klare Unterstützung nach einem Unfall – verständlich, persönlich und schnell.',
    image: '/Beratung.png'
  },
  {
    title: 'Fahrzeugbewertung',
    text: 'Realistische Einschätzung des Fahrzeugwertes für Verkauf, Versicherung oder Dokumentation.',
    image: '/Fahrzeugbewertung.png'
  },
  {
    title: 'Kostenvoranschlag',
    text: 'Schnelle Einschätzung der voraussichtlichen Reparaturkosten.',
    image: '/Kostenvoranschlag.png'
  },
  {
    title: 'Beweissicherung',
    text: 'Dokumentation wichtiger Details, damit Ihre Ansprüche nachvollziehbar bleiben.',
    image: '/Beweissicherung.png'
  }
];

const navLinks = ['Start', 'Leistungen', 'Ablauf', 'FAQ', 'Kontakt'];

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);

  const damageRef = useRef<HTMLElement | null>(null);
  const processRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: damageProgress } = useScroll({ target: damageRef, offset: ['start start', 'end end'] });
  const { scrollYProgress: processProgress } = useScroll({ target: processRef, offset: ['start center', 'end end'] });

  const reportY = useTransform(damageProgress, [0.68, 0.9], [44, 0]);
  const reportOpacity = useTransform(damageProgress, [0.68, 0.9], [0, 1]);
  const timelineHeight = useTransform(processProgress, [0, 1], ['0%', '100%']);

  const damageHotspots = useMemo(
    () => [
      { label: 'Stoßfänger', x: '14%', y: '74%', threshold: 0.12, line: 56 },
      { label: 'Kotflügel', x: '32%', y: '56%', threshold: 0.28, line: 38 },
      { label: 'Tür', x: '54%', y: '54%', threshold: 0.44, line: 22 },
      { label: 'Felge', x: '40%', y: '81%', threshold: 0.6, line: 34 }
    ],
    []
  );

  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 96;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#02050b] text-white">
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <motion.div className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between rounded-xl border border-white/18 bg-white/[0.08] px-3 shadow-[0_12px_36px_rgba(0,8,24,0.32)] backdrop-blur-xl sm:h-[62px] sm:rounded-2xl sm:px-6" initial={{ opacity: 0, y: -24, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div>
            <p className="text-[9px] tracking-[0.2em] text-white/60 sm:text-xs">GUTAX-SACHVERSTÄNDIGEN</p>
            <p className="text-sm font-semibold sm:text-lg">Gutachtenexperte</p>
          </div>
          <nav className="hidden items-center gap-7 text-sm text-white/80 lg:flex">
            {navLinks.map((x) => (
              <a
                key={x}
                href={`#${x.toLowerCase()}`}
                className="hover:text-white"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(x.toLowerCase());
                }}
              >
                {x}
              </a>
            ))}
          </nav>
          <Button variant="secondary" className="hidden border-white/50 bg-white/16 text-white transition-all duration-500 hover:border-white/70 hover:bg-white/24 hover:shadow-[0_10px_28px_rgba(100,145,220,0.35)] lg:inline-flex">
            <Phone size={16} /> Jetzt anrufen
          </Button>
          <button onClick={() => setMenuOpen((v) => !v)} className="lg:hidden">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div className="liquid-glass mx-auto mt-2 max-w-7xl rounded-2xl p-4 lg:hidden" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <div className="flex flex-col gap-3 text-sm">
                {navLinks.map((x) => (
                  <a
                    key={x}
                    href={`#${x.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      smoothScrollTo(x.toLowerCase());
                    }}
                  >
                    {x}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="start" className="relative flex min-h-[92svh] items-end overflow-hidden sm:min-h-screen">
          <motion.img src="/hero-accident.png" alt="Unfallstelle mit Fahrzeugschaden" className="absolute inset-0 h-full w-full object-cover object-[60%_center] sm:object-[55%_center] lg:object-center will-change-transform" animate={{ scale: [1.02, 1.09], x: [0, -14, 8, 0], y: [0, -6, 4, 0] }} transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02050b] via-[#02050b]/20 to-transparent" />
          <motion.div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(176,205,255,0.16),transparent_52%)] will-change-transform" animate={{ opacity: [0.12, 0.2, 0.12] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="pointer-events-none absolute inset-y-0 left-[-25%] w-[45%] bg-gradient-to-r from-transparent via-white/10 to-transparent blur-2xl will-change-transform" animate={{ x: ['0%', '260%'], opacity: [0, 0.22, 0] }} transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }} />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-28 lg:px-8 lg:pb-36">
            <motion.p className="max-w-xl text-[11px] uppercase tracking-[0.16em] text-slate-300/90 sm:text-xs" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.32 }}>
              Im entscheidenden Moment brauchen Sie den richtigen Experten.
            </motion.p>
            <motion.h1 className="mt-3 max-w-[19rem] text-[2.2rem] leading-[0.94] tracking-[-0.01em] sm:mt-4 sm:max-w-4xl sm:text-7xl md:text-8xl" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.16, delayChildren: 0.42 } } }}>
              {['Unfall gehabt?', 'Wir sichern Ihr gutes Recht.'].map((line) => (
                <motion.span key={line} className="block" variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.85 }}>
                  {line}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p className="mt-5 max-w-[19rem] text-sm leading-relaxed text-slate-200 sm:mt-8 sm:max-w-xl sm:text-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.88 }}>
              Professionelle KFZ-Gutachten nach einem Unfall. Schnell. Unabhängig. Persönlich.
            </motion.p>
            <motion.div className="mt-6 flex max-w-[19rem] flex-col gap-2 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 1.04 }}>
              <motion.div whileHover={{ y: -2, scale: 1.01 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
                <Button size="lg" className="border border-[#c8dcff]/50 bg-[linear-gradient(155deg,#f3f7ff_0%,#d9e7ff_60%,#cadfff_100%)] text-[#0a1830] shadow-[0_12px_34px_rgba(84,125,194,0.35)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(98,144,230,0.5)]">
                  Jetzt anrufen
                </Button>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 240, damping: 20 }}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="border-white/45 bg-white/10 text-white shadow-[0_10px_26px_rgba(4,12,28,0.35)] transition-all duration-500 hover:border-white/70 hover:bg-white/18 hover:shadow-[0_14px_30px_rgba(95,132,198,0.3)]"
                  onClick={() => smoothScrollTo('kontakt')}
                >
                  Gutachten anfragen
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#040913] py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn><h2 className="text-3xl sm:text-4xl">Was tun nach einem Unfall?</h2></FadeIn>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {['Unfall dokumentieren', 'Keine voreilige Zusage', 'Gutachtenexperte kontaktieren'].map((s, i) => (
                <FadeIn key={s} delay={i * 0.15} className="liquid-glass rounded-2xl p-6">
                  <p className="text-xs tracking-[0.18em] text-slate-300">SCHRITT 0{i + 1}</p>
                  <p className="mt-3 text-xl">{s}</p>
                  {i < 2 && <motion.div className="mt-5 h-[1px] bg-gradient-to-r from-[#9fc4ff] to-transparent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} style={{ transformOrigin: 'left' }} />}
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="leistungen" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn><h2 className="text-4xl sm:text-5xl">Unsere Leistungen</h2></FadeIn>
          <FadeIn delay={0.1}><p className="mt-4 max-w-3xl text-slate-300">Von der ersten Beratung bis zur vollständigen Schadenaufnahme.</p></FadeIn>

          <div className="mt-10 hidden h-[480px] gap-3 md:flex" onMouseLeave={() => setActiveService(null)}>
            {services.map((service, i) => {
              const active = activeService === i;
              return (
                <motion.article
                  key={service.title}
                  className="relative cursor-pointer overflow-hidden rounded-2xl"
                  onMouseEnter={() => setActiveService(i)}
                  onClick={() => setActiveService(i)}
                  animate={{ flex: active ? 3.6 : 1 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                >
                  <motion.img src={service.image} alt={service.title} className="absolute inset-0 h-full w-full object-cover" animate={{ scale: active ? 1.08 : 1.01 }} transition={{ duration: 0.7 }} />
                  <div className={`absolute inset-0 ${active ? 'bg-gradient-to-t from-black/88 via-black/35 to-black/20' : 'bg-black/62'}`} />
                  {active ? (
                    <motion.div className="absolute inset-x-0 bottom-0 p-6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                      <h3 className="text-3xl">{service.title}</h3>
                      <p className="mt-3 max-w-xl text-slate-200">{service.text}</p>
                      <Button variant="secondary" className="liquid-glass mt-5">Mehr erfahren</Button>
                    </motion.div>
                  ) : (
                    <p className="absolute bottom-4 left-4 text-sm tracking-wide text-white/90">{service.title}</p>
                  )}
                </motion.article>
              );
            })}
          </div>

          <div className="mt-8 space-y-3 md:hidden">
            {services.map((service, i) => {
              const active = activeService === i;
              return (
                <div key={service.title} className="overflow-hidden rounded-2xl border border-white/15">
                  <button className="relative block h-24 w-full text-left" onClick={() => setActiveService(active ? null : i)}>
                    <img src={service.image} alt={service.title} className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/60" />
                    <span className="relative z-10 px-4 py-8 block">{service.title}</span>
                  </button>
                  <AnimatePresence>
                    {active && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-white/[0.04] px-4">
                        <p className="pt-4 text-slate-200">{service.text}</p>
                        <Button variant="secondary" className="liquid-glass mb-4 mt-4">Mehr erfahren</Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        <section ref={damageRef} className="relative bg-[#030813] py-16 sm:py-20 lg:min-h-[210vh]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:hidden lg:px-8">
            <div className="relative h-[340px] overflow-hidden rounded-2xl border border-white/15 sm:h-[440px]">
              <img src="/damage-analysis.png" alt="Beschädigtes Fahrzeug" className="absolute inset-0 h-full w-full object-cover object-[42%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
            </div>

            <div className="mt-8">
              <FadeIn><h2 className="text-4xl">Schadenanalyse</h2></FadeIn>
              <FadeIn delay={0.1}><p className="mt-4 text-slate-300">Wir analysieren den Schaden, dokumentieren alle relevanten Details und erstellen ein professionelles Gutachten für die Schadenregulierung.</p></FadeIn>
              <FadeIn delay={0.16} className="mt-6 grid gap-2 text-sm text-slate-200">
                {['Stoßfänger', 'Kotflügel', 'Tür', 'Felge'].map((item) => (
                  <p key={item} className="liquid-glass rounded-xl px-3 py-2">{item}</p>
                ))}
              </FadeIn>
              <FadeIn delay={0.22} className="liquid-glass mt-6 rounded-2xl p-5">
                <p className="text-xs tracking-[0.18em] text-slate-300">DIGITAL REPORT PREVIEW</p>
                <p className="mt-2 text-xl">Gutachten-Vorschau erstellt</p>
                <p className="mt-2 text-slate-300">Alle Schadenpunkte sauber dokumentiert und für die Regulierung vorbereitet.</p>
              </FadeIn>
            </div>
          </div>

          <div className="sticky top-20 mx-auto hidden w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid lg:grid-cols-2 lg:px-8">
            <div className="relative h-[560px] overflow-hidden rounded-2xl border border-white/15">
              <motion.img src="/damage-analysis.png" alt="Beschädigtes Fahrzeug" className="absolute inset-0 h-full w-full object-cover object-[42%_center]" style={{ scale: useTransform(damageProgress, [0, 1], [1, 1.06]) }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

              {damageHotspots.map((h) => (
                <motion.div key={h.label} className="absolute" style={{ left: h.x, top: h.y }} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
                  <motion.span className="hotspot-dot" style={{ opacity: useTransform(damageProgress, [h.threshold, h.threshold + 0.08], [0, 1]) }} />
                  <motion.span className="absolute left-3 top-[6px] h-[1px] bg-white/50" style={{ width: h.line, opacity: useTransform(damageProgress, [h.threshold + 0.01, h.threshold + 0.08], [0, 1]), scaleX: useTransform(damageProgress, [h.threshold + 0.01, h.threshold + 0.08], [0, 1]), transformOrigin: 'left' }} />
                  <motion.span className="ml-4 whitespace-nowrap rounded-md border border-white/20 bg-black/70 px-2 py-1 text-xs" style={{ opacity: useTransform(damageProgress, [h.threshold + 0.03, h.threshold + 0.12], [0, 1]) }}>
                    {h.label}
                  </motion.span>
                </motion.div>
              ))}
            </div>

            <div>
              <FadeIn><h2 className="text-5xl">Schadenanalyse</h2></FadeIn>
              <FadeIn delay={0.1}><p className="mt-4 text-slate-300">Wir analysieren den Schaden, dokumentieren alle relevanten Details und erstellen ein professionelles Gutachten für die Schadenregulierung.</p></FadeIn>

              <motion.div className="liquid-glass mt-10 rounded-2xl p-6" style={{ y: reportY, opacity: reportOpacity }}>
                <p className="text-xs tracking-[0.18em] text-slate-300">DIGITAL REPORT PREVIEW</p>
                <p className="mt-2 text-2xl">Gutachten-Vorschau erstellt</p>
                <p className="mt-3 text-slate-300">Alle Schadenpunkte sauber dokumentiert und für die Regulierung vorbereitet.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="ablauf" ref={processRef} className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn><h2 className="text-4xl sm:text-5xl">So läuft es ab</h2></FadeIn>
          <div className="relative mt-10 pl-8">
            <motion.div className="absolute left-1 top-0 w-[2px] bg-gradient-to-b from-[#8fb9ff] to-transparent" style={{ height: timelineHeight }} />
            {['Anfrage senden', 'Rückruf erhalten', 'Fahrzeug begutachten', 'Gutachten erhalten', 'Schaden regulieren'].map((x, i) => (
              <FadeIn key={x} delay={i * 0.08} className="relative mb-10">
                <span className="absolute -left-[30px] top-2 h-3 w-3 rounded-full bg-[#9fc4ff]" />
                <p className="text-xs tracking-[0.18em] text-slate-400">SCHRITT 0{i + 1}</p>
                <p className="mt-2 text-2xl">{x}</p>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#040a14] py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-xs tracking-[0.2em] text-slate-400">ÜBER UNS</p>
            </FadeIn>
            <div className="mt-4 grid gap-10 lg:grid-cols-[1.1fr_0.75fr]">
              <div>
                <FadeIn delay={0.1}>
                  <h3 className="max-w-4xl text-4xl leading-[1.02] sm:text-6xl">
                    Vertrauen entsteht durch Klarheit, Erfahrung und persönliche Verantwortung.
                  </h3>
                </FadeIn>
                <FadeIn delay={0.18}>
                  <p className="mt-5 max-w-3xl text-slate-300">
                    Als unabhängige KFZ-Sachverständige begleiten wir Geschädigte mit präziser Schadenaufnahme, transparenter Kommunikation und einem klaren Fokus auf Ihre berechtigten Ansprüche.
                  </p>
                </FadeIn>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    [Scale, 'Unabhängig', 'Objektive Bewertung ohne Einfluss von Werkstätten oder Versicherern.'],
                    [UserCheck, 'Kundenorientiert', 'Wir stimmen jeden Schritt eng mit Ihnen ab und bleiben erreichbar.'],
                    [RefreshCw, 'Flexibel', 'Begutachtung bei Ihnen vor Ort oder in der Werkstatt Ihres Vertrauens.'],
                    [BadgeCheck, 'Qualitätsbewusst', 'Saubere Dokumentation mit klarer Struktur und fachlicher Tiefe.']
                  ].map(([Icon, title, text], i) => (
                    <FadeIn key={title as string} delay={0.24 + i * 0.06} className="liquid-glass rounded-2xl p-5">
                      <Icon className="text-[#9fc4ff]" size={20} />
                      <p className="mt-3 text-xl text-white">{title as string}</p>
                      <p className="mt-2 text-sm text-slate-300">{text as string}</p>
                    </FadeIn>
                  ))}
                </div>
              </div>

              <FadeIn delay={0.2} className="liquid-glass overflow-hidden rounded-2xl">
                <img
                  src="/owner.png"
                  alt="Inhaber von Gutachtenexperte"
                  className="h-[360px] w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/hero-accident.png';
                  }}
                />
                <div className="p-6">
                  <p className="text-2xl text-white">Max Mustermann</p>
                  <p className="mt-1 text-sm text-[#9fc4ff]">Inhaber · KFZ-Sachverständiger</p>
                  <p className="mt-3 text-sm text-slate-300">
                    Ihr direkter Ansprechpartner für unabhängige Gutachten und eine schnelle, klare Abwicklung.
                  </p>
                  <a
                    href="mailto:kontakt@gutachtenexperte.de"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/18"
                  >
                    <Mail size={15} />
                    Direkt kontaktieren
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn><h2 className="text-4xl sm:text-5xl">Stimmen unserer Kunden</h2></FadeIn>
          <motion.div className="mt-8 flex gap-4" animate={{ x: ['0%', '-20%'] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
            {[
              { quote: 'Schnelle Hilfe nach meinem Unfall.', name: 'A. Yilmaz', city: 'Hamburg', avatar: 'AY' },
              { quote: 'Sehr professionelle Abwicklung.', name: 'M. Schneider', city: 'Berlin', avatar: 'MS' },
              { quote: 'Klare Beratung und schnelle Rückmeldung.', name: 'L. Becker', city: 'Köln', avatar: 'LB' }
            ].concat([
              { quote: 'Schnelle Hilfe nach meinem Unfall.', name: 'A. Yilmaz', city: 'Hamburg', avatar: 'AY' },
              { quote: 'Sehr professionelle Abwicklung.', name: 'M. Schneider', city: 'Berlin', avatar: 'MS' },
              { quote: 'Klare Beratung und schnelle Rückmeldung.', name: 'L. Becker', city: 'Köln', avatar: 'LB' }
            ]).map((item, i) => (
              <article key={`${item.name}-${i}`} className="liquid-glass min-w-[320px] rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-sm text-white">
                    {item.avatar}
                  </span>
                  <div>
                    <p className="text-sm text-white">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.city}</p>
                  </div>
                </div>
                <p className="mt-4 text-lg text-slate-100">“{item.quote}”</p>
              </article>
            ))}
          </motion.div>
        </section>

        <section id="kontakt" className="bg-[#03070f] py-20">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="mb-7 text-center text-4xl tracking-[0.12em] sm:mb-10 sm:text-6xl">KONTAKT</h2>
            </FadeIn>
          </div>
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <FadeIn><h2 className="text-5xl leading-[0.98] sm:text-6xl">Sie hatten einen Unfall? Wir helfen sofort.</h2></FadeIn>
              <FadeIn delay={0.1}><p className="mt-5 max-w-xl text-slate-300">Direkter Kontakt steht im Vordergrund. Wir beraten Sie persönlich und begleiten Sie bis zur Regulierung.</p></FadeIn>
              <div className="mt-8 grid gap-4 xl:grid-cols-[auto_1fr] xl:items-start">
                <FadeIn delay={0.2} className="flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    className="border border-[#c8dcff]/50 bg-[linear-gradient(155deg,#f3f7ff_0%,#d9e7ff_60%,#cadfff_100%)] text-[#0a1830] shadow-[0_12px_34px_rgba(84,125,194,0.35)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(98,144,230,0.5)]"
                  >
                    <Phone size={16} /> Jetzt anrufen
                  </Button>
                  <Button size="lg" variant="secondary" className="liquid-glass"><MessageCircle size={16} /> WhatsApp schreiben</Button>
                </FadeIn>
              </div>
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                <FadeIn delay={0.28} className="liquid-glass rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#9fc4ff]">
                      <MapPin size={16} />
                    </span>
                    <div>
                      <p className="text-xs tracking-[0.18em] text-slate-400">ADRESSE</p>
                      <p className="mt-2 text-lg text-white">Rüsselsheim</p>
                      <p className="text-slate-300">Stahlstr. 12</p>
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.34} className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b111d]">
                  <iframe
                    title="Karte Rüsselsheim Stahlstr. 12"
                    src="https://www.google.com/maps?q=Stahlstr.%2012%20R%C3%BCsselsheim&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[180px] w-full"
                  />
                </FadeIn>
              </div>
            </div>

            <FadeIn className="liquid-glass rounded-2xl p-6 sm:p-8">
              <div className="space-y-4">
                {['Name', 'Telefon', 'E-Mail'].map((f) => <input key={f} placeholder={f} className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 outline-none placeholder:text-white/45 focus:border-[#8fb9ff]" />)}
                <select className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-white/85 outline-none focus:border-[#8fb9ff]"><option>Service auswählen</option><option>Schadensgutachten</option><option>Beratung</option><option>Fahrzeugbewertung</option><option>Kostenvoranschlag</option><option>Beweissicherung</option></select>
                <textarea rows={4} placeholder="Nachricht" className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 outline-none placeholder:text-white/45 focus:border-[#8fb9ff]" />
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/25 bg-white/[0.03] px-4 py-4 text-sm text-slate-300">
                  <Upload size={16} /> Bilder hochladen
                  <input type="file" className="hidden" />
                </label>
                <Button className="w-full rounded-full bg-white py-3 text-black hover:bg-white/90">Anfrage senden</Button>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-black/90 p-3 backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2">
          <a href="#" className="rounded-lg bg-white px-3 py-2 text-center text-sm font-semibold text-black">Anrufen</a>
          <a href="#" className="rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-center text-sm">WhatsApp</a>
          <a href="#kontakt" className="rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-center text-sm">Anfrage</a>
        </div>
      </div>
    </div>
  );
}
