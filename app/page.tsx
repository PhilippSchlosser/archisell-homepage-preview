"use client";

import Image from "next/image";
import { useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/* ───────────────────── NAV ───────────────────── */
function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[76px] flex items-center justify-between px-8 bg-[#1a2e45]/80 backdrop-blur-md">
      <span className="text-white text-xl font-bold tracking-tight flex items-center gap-2">
        <span className="text-[#e8a838] text-2xl">&#9650;</span> ArchiSell
      </span>
      <div className="hidden md:flex items-center gap-8 text-white/80 text-sm">
        <a href="#leistungen" className="hover:text-white transition">
          Energieberatung
        </a>
        <a href="#about" className="hover:text-white transition">
          Hausverwaltung
        </a>
        <a href="#wege" className="hover:text-white transition">
          Handwerkerkompass
        </a>
        <a href="#about" className="hover:text-white transition">
          Über uns
        </a>
        <a
          href="#cta"
          className="bg-[#e8a838] text-[#1a2e45] text-sm font-medium rounded-md px-5 py-2.5 hover:opacity-90 transition"
        >
          Erstgespräch buchen
        </a>
      </div>
    </nav>
  );
}

/* ───────────────────── 1. HERO ───────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white">
      <Image
        src={`${BASE}/images/hero-poster.jpg`}
        alt="Sanierung mit ArchiSell"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-[#1a2e45]/65" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-32">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-6">
          Energieberatung &middot; Förderung &middot; Umsetzung
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] mb-6 font-[family-name:var(--font-display)]">
          Ihre Sanierung. Geplant, gefördert und koordiniert — bis zur Abnahme.
        </h1>
        <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Wir nehmen Ihr Gebäude auf, erstellen den Sanierungsfahrplan, stellen
          die Förderanträge mit Vollmacht und koordinieren die Fachbetriebe. Sie
          haben einen Ansprechpartner statt sieben Baustellen.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="#cta"
            className="bg-[#e8a838] text-[#1a2e45] text-base font-medium rounded-md px-8 py-3 hover:opacity-90 transition inline-flex items-center gap-2"
          >
            Erstgespräch vereinbaren &rarr;
          </a>
          <a
            href="#"
            className="bg-[#25d366] text-white text-base font-medium rounded-md px-8 py-3 hover:opacity-90 transition inline-flex items-center gap-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-white/70">
          <span className="flex items-center gap-1">
            <span className="text-[#e8a838]">&#9733;&#9733;&#9733;&#9733;&#9733;</span> 5.0
          </span>
          <span>68 Google-Bewertungen</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Partner von Haus &amp; Grund Schleswig-Holstein</span>
        </div>
        <p className="text-white/50 text-xs mt-3">
          Eingetragen in der Energieeffizienz-Expertenliste der dena
        </p>
      </div>
    </section>
  );
}

/* ───────────────────── 2. VIDEO + BENEFITS ───────────────────── */
function VideoBenefits() {
  const benefits = [
    {
      title: "Sinnvolle Maßnahmen",
      text: "Wir prüfen, welche Sanierungsschritte für Ihr Gebäude den größten Effekt haben — energetisch und finanziell.",
    },
    {
      title: "Optimale Förderstrategie",
      text: "Wir kombinieren KfW- und BAFA-Programme so, dass Sie die maximale Fördersumme erhalten.",
    },
    {
      title: "Ganzheitliche Betreuung",
      text: "Von der Erstbegehung über die Antragsstellung bis zur Bauabnahme — alles aus einer Hand.",
    },
    {
      title: "Lizenzierte Experten",
      text: "Unsere Energieberater sind dena-gelistet und nach DIN 18599 zertifiziert.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="relative aspect-video bg-[#1a2e45] rounded-xl overflow-hidden flex items-center justify-center group cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" className="ml-1">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
          <p className="absolute bottom-4 text-white/50 text-sm">Video abspielen</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="p-5 rounded-xl bg-white/60">
              <h3 className="text-lg mb-2 text-[#1a2e45] font-[family-name:var(--font-display)]">
                {b.title}
              </h3>
              <p className="text-sm text-[#1a2e45]/70 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 3. GEBÄUDE-CHECK ───────────────────── */
function GebaeudeCheck() {
  const steps = [
    { num: "01", title: "Gebäudeaufnahme", text: "Wir erfassen den Ist-Zustand Ihres Gebäudes vor Ort." },
    { num: "02", title: "Energetische Bewertung", text: "Berechnung des aktuellen Energieverbrauchs nach DIN 18599." },
    { num: "03", title: "Maßnahmenplanung", text: "Individuelle Sanierungsschritte mit Kosten-Nutzen-Analyse." },
    { num: "04", title: "Fördermittelcheck", text: "Prüfung aller verfügbaren Förderprogramme für Ihr Vorhaben." },
    { num: "05", title: "Sanierungsfahrplan", text: "Ihr persönlicher iSFP mit klarer Reihenfolge und Zeitplan." },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 bg-[#1a2e45] text-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative w-full max-w-md mx-auto">
          <Image src={`${BASE}/images/house-cutaway.png`} alt="Gebäude-Querschnitt" width={450} height={500} className="w-full h-auto" />
        </div>
        <div>
          <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">
            So funktioniert&apos;s
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-10 font-[family-name:var(--font-display)]">
            Ihr Gebäude-Check in 5 Schritten
          </h2>
          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s.num} className="flex gap-4">
                <span className="text-[#e8a838] font-bold text-lg shrink-0 w-8">{s.num}</span>
                <div>
                  <h3 className="text-base font-medium mb-1">{s.title}</h3>
                  <p className="text-white/60 text-sm">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 4. MASSNAHMEN ───────────────────── */
function Massnahmen() {
  const cards = [
    { title: "Dachdämmung & Geschossdecke", desc: "Bis zu 30 % weniger Wärmeverlust über das Dach.", gradient: "from-amber-800 to-amber-600" },
    { title: "Fenstertausch", desc: "Moderne Verglasung für besseren Schall- und Wärmeschutz.", gradient: "from-sky-800 to-sky-600" },
    { title: "Fassadendämmung & Kellerdecke", desc: "Die Gebäudehülle ganzheitlich optimieren.", gradient: "from-stone-700 to-stone-500" },
    { title: "Heizungstausch", desc: "Wärmepumpe, Pellets oder Hybrid — wir finden die beste Lösung.", gradient: "from-orange-800 to-orange-600" },
    { title: "Energieberatung & iSFP", desc: "Ihr individueller Sanierungsfahrplan als Grundlage.", gradient: "from-emerald-800 to-emerald-600" },
    { title: "Komplettsanierung", desc: "Alle Maßnahmen in einem koordinierten Ablauf.", gradient: "from-indigo-800 to-indigo-600" },
  ];

  return (
    <section id="leistungen" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Leistungen</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-12 text-[#1a2e45] font-[family-name:var(--font-display)]">
          Maßnahmen, die Ihr Gebäude braucht
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div
              key={c.title}
              className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${c.gradient} p-8 min-h-[220px] flex flex-col justify-end text-white group cursor-pointer`}
            >
              <h3 className="text-xl mb-2 font-[family-name:var(--font-display)]">{c.title}</h3>
              <p className="text-white/70 text-sm mb-3">{c.desc}</p>
              <span className="text-[#e8a838] text-sm font-medium group-hover:underline">
                Mehr erfahren &rarr;
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 5. TESTIMONIALS ───────────────────── */
function Testimonials() {
  const reviews = [
    { stars: 5, text: "Herr Sell hat uns von Anfang an super beraten. Die Förderanträge liefen reibungslos und wir haben deutlich mehr bekommen als erwartet.", name: "Familie Petersen" },
    { stars: 5, text: "Endlich jemand, der sich wirklich auskennt! Die Baubegleitung war professionell und wir fühlten uns immer gut informiert.", name: "Thomas M." },
    { stars: 5, text: "Kompetent, zuverlässig und immer erreichbar. So stellt man sich eine Energieberatung vor.", name: "Andrea K." },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Kundenstimmen</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-12 text-[#1a2e45] font-[family-name:var(--font-display)]">
          Was unsere Kunden sagen
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {["Ehepaar Müller, Preetz", "Jens R., Pforzheim"].map((name) => (
            <div key={name}>
              <div className="relative aspect-video bg-[#1a2e45] rounded-xl overflow-hidden flex items-center justify-center cursor-pointer group">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="ml-1">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-[#1a2e45]/60 mt-2">{name}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-xl p-6 shadow-sm border border-black/5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[#e8a838]">{"★".repeat(r.stars)}</span>
                <span className="text-xs text-[#1a2e45]/40 ml-auto">Google</span>
              </div>
              <p className="text-sm text-[#1a2e45]/80 leading-relaxed mb-4">
                &ldquo;{r.text}&rdquo;
              </p>
              <p className="text-sm font-medium text-[#1a2e45]">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 6. FAQ ───────────────────── */
function FAQ() {
  const faqs = [
    { q: "Was kostet eine Energieberatung?", a: "Die Kosten hängen vom Gebäudetyp ab. Für Ein- und Zweifamilienhäuser werden bis zu 80 % der Beratungskosten durch die BAFA gefördert — Ihr Eigenanteil liegt oft unter 400 €." },
    { q: "Wie lange dauert ein Sanierungsfahrplan?", a: "In der Regel 4–6 Wochen von der Erstbegehung bis zum fertigen iSFP." },
    { q: "Welche Förderungen gibt es?", a: "KfW-Kredite, BAFA-Zuschüsse und steuerliche Absetzbarkeit. Wir prüfen alle Programme und kombinieren sie optimal für Ihr Vorhaben." },
    { q: "Muss ich alles auf einmal sanieren?", a: "Nein. Der iSFP zeigt eine sinnvolle Reihenfolge, die Sie Schritt für Schritt umsetzen können — mit einem Bonus von 5 % auf die Förderung." },
    { q: "Was ist ein individueller Sanierungsfahrplan (iSFP)?", a: "Ein iSFP ist ein Dokument, das den energetischen Zustand Ihres Gebäudes analysiert und einen Maßnahmenplan mit Kosten, Einsparungen und Fördermöglichkeiten enthält." },
    { q: "Betreuen Sie auch die Umsetzung?", a: "Ja. Über unsere Baubegleitung koordinieren wir die Fachbetriebe, prüfen die Ausführung und sichern Ihnen den Förderbonus." },
  ];

  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Schon gewusst?</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-12 text-[#1a2e45] font-[family-name:var(--font-display)]">
          Häufig gestellte Fragen
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="border border-black/10 rounded-xl overflow-hidden bg-white">
              <button
                className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="font-medium text-[#1a2e45]">{f.q}</span>
                <span className="text-[#e8a838] text-xl shrink-0">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-[#1a2e45]/70 leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 7. ÜBER UNS + TEAM ───────────────────── */
function About() {
  const team = [
    { name: "Kevin Sell", role: "Geschäftsführung", img: `${BASE}/images/team/kevin.png` },
    { name: "Jan-Malte Gräfendorf", role: "Regionalleiter Nord", img: `${BASE}/images/team/janmalte.png` },
    { name: "Marouen Ben Salem", role: "Gebietsleiter Nord", img: `${BASE}/images/team/marouen.png` },
    { name: "Philipp Schneider", role: "Bauphysiker", img: `${BASE}/images/team/philipp.png` },
    { name: "William Priester", role: "Förderanträge Innendienst", img: `${BASE}/images/team/william.png` },
    { name: "Valeria Müller Tofiño", role: "Planung Innendienst", img: `${BASE}/images/team/valeria.png` },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <Image src={`${BASE}/images/kevin-baustelle.jpg`} alt="Kevin Sell auf der Baustelle" fill className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Über uns</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-[#1a2e45] font-[family-name:var(--font-display)]">
              Weil ich früher auf der anderen Seite stand.
            </h2>
            <p className="text-[#1a2e45]/70 leading-relaxed mb-4">
              Als gelernter Dachdecker weiß ich, wie Baustellen wirklich laufen.
              ArchiSell verbindet Handwerkserfahrung mit Ingenieurwissen — damit
              Ihre Sanierung nicht nur auf dem Papier funktioniert.
            </p>
            <p className="text-sm text-[#1a2e45]/50 italic">— Kevin Sell, Geschäftsführer</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {team.map((t) => (
            <div key={t.name} className="text-center">
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden mb-3 bg-[#1a2e45]/10">
                <Image src={t.img} alt={t.name} fill className="object-cover" />
              </div>
              <p className="text-sm font-medium text-[#1a2e45]">{t.name}</p>
              <p className="text-xs text-[#1a2e45]/50">{t.role}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { src: `${BASE}/images/standorte/preetz.png`, label: "Standort Preetz" },
            { src: `${BASE}/images/standorte/pforzheim.png`, label: "Standort Pforzheim" },
          ].map((o) => (
            <div key={o.label}>
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
                <Image src={o.src} alt={o.label} fill className="object-cover" />
              </div>
              <p className="text-sm text-[#1a2e45]/60 mt-2">{o.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 8. ZWEI WEGE ───────────────────── */
function ZweiWege() {
  return (
    <section id="wege" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Ihr Weg</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-12 text-[#1a2e45] font-[family-name:var(--font-display)]">
          Zwei Wege zum Ziel
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-black/5 flex flex-col">
            <span className="text-[#e8a838] text-sm font-medium mb-2">5 % zusätzliche Förderung</span>
            <h3 className="text-2xl mb-4 text-[#1a2e45] font-[family-name:var(--font-display)]">Baubegleitung</h3>
            <p className="text-sm text-[#1a2e45]/70 leading-relaxed mb-8 grow">
              Wir begleiten Ihre Sanierung fachlich, prüfen die Ausführung und sichern den KfW-Bonus.
            </p>
            <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] text-sm font-medium rounded-md px-6 py-3 hover:opacity-90 transition inline-flex items-center gap-2 self-start">
              Baubegleitung anfragen
            </a>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-black/5 flex flex-col">
            <span className="text-[#e8a838] text-sm font-medium mb-2">Bis zu 10 % sparen</span>
            <h3 className="text-2xl mb-4 text-[#1a2e45] font-[family-name:var(--font-display)]">Handwerkerkompass</h3>
            <p className="text-sm text-[#1a2e45]/70 leading-relaxed mb-8 grow">
              Sie sanieren selbst? Wir empfehlen geprüfte Fachbetriebe aus der Region und verhandeln Konditionen.
            </p>
            <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] text-sm font-medium rounded-md px-6 py-3 hover:opacity-90 transition inline-flex items-center gap-2 self-start">
              Handwerker finden
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 9. SANIERUNGSFAHRPLAN ───────────────────── */
function Sanierungsfahrplan() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 bg-white/40">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-medium tracking-[1.8px] uppercase text-[#e8a838] mb-4">Vorher / Nachher</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-12 text-[#1a2e45] font-[family-name:var(--font-display)]">
          So verändert ein Sanierungsfahrplan Ihr Gebäude
        </h2>
        <div className="grid sm:grid-cols-2 gap-8 mb-10">
          <div className="rounded-xl overflow-hidden">
            <div className="bg-red-700 text-white p-4 text-center font-medium">Vorher — Energieklasse F</div>
            <div className="bg-red-50 p-6 text-sm text-[#1a2e45]/80 space-y-2">
              <p>&bull; Hohe Heizkosten (über 3.500 €/Jahr)</p>
              <p>&bull; Alte Ölheizung, Baujahr 1992</p>
              <p>&bull; Undichte Fenster, keine Dämmung</p>
              <p>&bull; Schimmelrisiko in Ecken und Laibungen</p>
              <p>&bull; CO₂-Ausstoß: 8,2 t/Jahr</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden">
            <div className="bg-emerald-600 text-white p-4 text-center font-medium">Nachher — Energieklasse A</div>
            <div className="bg-emerald-50 p-6 text-sm text-[#1a2e45]/80 space-y-2">
              <p>&bull; Heizkosten unter 1.200 €/Jahr</p>
              <p>&bull; Wärmepumpe mit Photovoltaik</p>
              <p>&bull; 3-fach-Verglasung, Fassadendämmung</p>
              <p>&bull; Behagliches Raumklima ganzjährig</p>
              <p>&bull; CO₂-Ausstoß: 1,1 t/Jahr</p>
            </div>
          </div>
        </div>
        <div className="text-center">
          <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] text-base font-medium rounded-md px-8 py-3 hover:opacity-90 transition inline-flex items-center gap-2">
            Ihren Fahrplan erstellen lassen &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 10. CLOSING CTA ───────────────────── */
function ClosingCTA() {
  return (
    <section id="cta" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-8 bg-[#1a2e45] text-white text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 font-[family-name:var(--font-display)]">
          Wenn Sie anrufen, gehe ich ran.
        </h2>
        <p className="text-white/60 text-lg mb-10">
          Kein Callcenter, kein Kontaktformular. Sie sprechen direkt mit uns.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#" className="bg-[#e8a838] text-[#1a2e45] text-base font-medium rounded-md px-8 py-3 hover:opacity-90 transition inline-flex items-center gap-2">
            Erstgespräch vereinbaren
          </a>
          <a href="#" className="bg-[#25d366] text-white text-base font-medium rounded-md px-8 py-3 hover:opacity-90 transition inline-flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── FOOTER ───────────────────── */
function Footer() {
  return (
    <footer className="bg-[#1a2e45] text-white/40 text-xs text-center py-6 border-t border-white/10">
      &copy; 2024 ArchiSell GmbH — Entwurf / Preview
    </footer>
  );
}

/* ───────────────────── PAGE ───────────────────── */
export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <VideoBenefits />
      <GebaeudeCheck />
      <Massnahmen />
      <Testimonials />
      <FAQ />
      <About />
      <ZweiWege />
      <Sanierungsfahrplan />
      <ClosingCTA />
      <Footer />
    </>
  );
}
