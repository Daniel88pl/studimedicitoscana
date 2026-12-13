import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, HelpCircle, MessageCircle, Mail, Building2, MapPinned, Network, UserCheck, GraduationCap, ShieldCheck, Car, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSEO } from '../hooks/useSEO';
import { CONTACT } from '../config/contact';
import { services } from '../data/services';
import Contact from '../components/Contact';
import RelatedServices from '../components/RelatedServices';
import { buildServiceJsonLd, buildFaqJsonLd, SITE_URL } from '../lib/structuredData';

// ─── Dati del servizio ───────────────────────
const service = services.find((s) => s.id === 'medicina-del-lavoro')!;
const Icon = service.icon;

// ─── Markdown renderer (stesso di ServiceDetail) ─────────────────
function parseBold(str: string): React.ReactNode {
  const parts = str.split(/(\*\*[^*]+\*\*)/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i} className="text-natural-text font-semibold">
            {p.slice(2, -2)}
          </strong>
        ) : (
          p
        )
      )}
    </>
  );
}

function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  const result: React.ReactNode[] = [];
  let listBuffer: string[] = [];
  let key = 0;
  const k = () => `md-${key++}`;

  const flushList = () => {
    if (listBuffer.length === 0) return;
    result.push(
      <ul key={k()} className="space-y-2 my-3 ml-1">
        {listBuffer.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-lg text-natural-text/80 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-natural-accent mt-2.5 shrink-0" />
            <span>{parseBold(item)}</span>
          </li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  for (const line of lines) {
    if (line.startsWith('### ')) {
      flushList();
      result.push(
        <h2 key={k()} className="text-2xl font-serif text-natural-text mt-10 mb-2">
          {line.slice(4)}
        </h2>
      );
    } else if (line.trim() === '---') {
      flushList();
      result.push(<hr key={k()} className="border-natural-border my-8" />);
    } else if (/^[-*] /.test(line)) {
      listBuffer.push(line.slice(2));
    } else if (line.trim() === '') {
      flushList();
    } else {
      flushList();
      result.push(
        <p key={k()} className="text-lg text-natural-text/80 leading-relaxed">
          {parseBold(line)}
        </p>
      );
    }
  }
  flushList();
  return result;
}

const VANTAGGI = [
  { icon: Building2, title: 'Flessibilità e comodità', text: "Le visite mediche vengono effettuate sia nella sede aziendale, senza interrompere l'attività lavorativa dei dipendenti, sia nei nostri ambulatori, dislocati su gran parte del territorio nazionale." },
  { icon: MapPinned, title: 'Copertura su tutto il territorio nazionale', text: "Collaboriamo stabilmente con una rete di Medici del Lavoro e laboratori di analisi specializzati, che operano in sinergia per verificare l'idoneità alla mansione specifica dei dipendenti ed esprimere il relativo giudizio per ciascun lavoratore." },
  { icon: Network, title: 'Gestione sedi su più regioni', text: "Per le aziende con sedi in più regioni viene nominato un Medico Competente Coordinatore, affiancato da Medici Competenti Coordinati che operano nelle varie zone con criteri omogenei, garantendo l'uniformità dei Protocolli Sanitari tra le diverse sedi o unità produttive." },
  { icon: UserCheck, title: 'Un unico referente', text: "Un solo interlocutore gestisce l'intera medicina del lavoro: scadenze, esami, visite, fino al rilascio del giudizio finale. Meno dispersioni di tempo, più produttività aziendale." },
  { icon: GraduationCap, title: 'Formazione completa', text: "Corsi di Primo Soccorso e uso del defibrillatore con medici specializzati, fino alla collaborazione con laboratori di analisi ambientali per il monitoraggio degli agenti chimici, fisici e biologici nei luoghi di lavoro. Il tutto regolarmente certificato." },
  { icon: ShieldCheck, title: 'Soluzioni su misura e conformità', text: "Offriamo soluzioni per qualsiasi criticità specifica, dalla valutazione della singola mansione alle esigenze del singolo dipendente, in piena conformità con le attuali linee guida regionali." },
];

const ZONE_TOSCANA = ['Firenze Sud', 'Firenze Centro', 'Firenze Nord', 'Prato', 'Siena', 'Poggibonsi', 'Arezzo', 'Grosseto', 'Orbetello', 'Follonica', 'Piombino', 'Livorno', "Isola d'Elba", 'Isola del Giglio'];

const ALTRI_SERVIZI = [
  { icon: Car, title: 'Rinnovo patenti e porto d\'armi', to: '/servizi/patente-porto-armi', text: "Gestiamo tutte le pratiche per il rinnovo delle patenti (auto e nautiche) e del porto d'armi, con un medico in sede, in tempi brevi e con la massima disponibilità." },
  { icon: Scale, title: 'Medicina legale', to: '/servizi/medicina-legale', text: "Specialisti in Medicina Legale per perizie di parte in ambito di responsabilità civile, infortunistica privata, responsabilità professionale medica, infortuni INAIL e malattie professionali." },
];

// ─────────────────────────────────────────────
export default function MedicinaDelLavoroPage() {
  // ── SEO ──────────────────────────────────────
  useSEO({
    title: 'Medicina del Lavoro e Sorveglianza Sanitaria per Aziende',
    description:
      'Gestiamo ogni aspetto della sorveglianza sanitaria aziendale: nomina del Medico Competente, visite periodiche, accertamenti e piena conformità al D.Lgs. 81/2008. Visite in azienda o in ambulatorio, copertura nazionale.',
    // FIX: la route registrata in App.tsx è /servizi/medicina-del-lavoro, non /medicina-del-lavoro.
    // La canonical precedente puntava a un URL che non esiste (mismatch route/canonical).
    canonical: `${SITE_URL}/servizi/medicina-del-lavoro`,
    jsonLd: [
      buildServiceJsonLd(service, 'medicina-del-lavoro'),
      ...(service.faq && service.faq.length > 0 ? [buildFaqJsonLd(service.faq)] : []),
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-natural-bg">
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Link
          to="/#servizi"
          className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-natural-muted hover:text-natural-accent transition-colors mb-8"
        >
          <ArrowLeft size={16} className="mr-2" />
          Torna ai servizi
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* ── Colonna sinistra – contenuto ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${service.color}`}>
              <Icon size={32} />
            </div>

            <h1 className="text-4xl lg:text-5xl font-serif text-natural-text mb-6 leading-tight">
              {service.title}
            </h1>

            <div className="mb-8 space-y-3">
              {renderMarkdown(service.longDescription ?? service.description)}
            </div>

            {/* Dettagli servizio */}
            <div className="bg-white p-8 rounded-[32px] border border-natural-card-border shadow-sm mb-12">
              <h3 className="text-sm font-bold uppercase tracking-widest text-natural-muted mb-4">
                Dettagli del Servizio
              </h3>
              <ul className="space-y-4">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-natural-accent" />
                    <span className="text-natural-text font-medium">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <RelatedServices excludeId="medicina-del-lavoro" />
          </motion.div>

          {/* ── Colonna destra – FAQ + CTA ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:mt-32"
          >
            {service.faq && service.faq.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-serif text-natural-text mb-6 flex items-center gap-2">
                  <HelpCircle className="text-natural-accent" size={24} />
                  Domande Frequenti
                </h2>
                <div className="space-y-4">
                  {service.faq.map((faq, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-natural-border">
                      <h3 className="font-bold text-natural-text mb-2 text-sm">{faq.question}</h3>
                      <div className="text-sm text-natural-muted leading-relaxed space-y-2 [&_p]:text-sm [&_li]:text-sm [&_p]:text-natural-muted [&_li]:text-natural-muted">{renderMarkdown(faq.answer)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="bg-natural-accent p-8 rounded-[32px] text-white">
              <h3 className="text-2xl font-serif mb-4">Richiedi questo servizio</h3>
              <p className="text-white/80 text-sm mb-8 leading-relaxed">
                Il nostro staff è a tua disposizione per un'analisi delle necessità della tua
                azienda e per fissare un appuntamento.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={CONTACT.whatsappMessage('Medicina del Lavoro')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-white text-natural-accent px-6 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-natural-bg transition-colors shadow-lg gap-2"
                >
                  <MessageCircle size={18} />
                  Scrivici su WhatsApp
                </a>
                <a
                  href={CONTACT.emailUrl}
                  className="inline-flex items-center justify-center w-full bg-white/10 text-white border border-white/20 px-6 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-white/20 transition-colors gap-2"
                >
                  <Mail size={18} />
                  Invia una Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-serif text-natural-text mb-8">I vantaggi del nostro servizio</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {VANTAGGI.map(({ icon: VIcon, title, text }) => (
            <div key={title} className="bg-white p-7 rounded-[24px] border border-natural-card-border">
              <div className="flex items-center gap-3 mb-3">
                <VIcon className="text-natural-accent shrink-0" size={22} />
                <h3 className="text-lg font-bold text-natural-text">{title}</h3>
              </div>
              <p className="text-base text-natural-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white p-7 rounded-[24px] border border-natural-card-border">
          <h3 className="text-xl font-serif text-natural-text mb-2">Copertura in Toscana</h3>
          <p className="text-base text-natural-muted leading-relaxed mb-5">
            La sorveglianza sanitaria in Toscana è gestita da uno o più Medici Competenti con ambiti territoriali definiti per provincia:
          </p>
          <ul className="flex flex-wrap gap-2">
            {ZONE_TOSCANA.map((z) => (
              <li key={z} className="px-4 py-2 rounded-full bg-natural-bg border border-natural-border text-sm font-medium text-natural-text">{z}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-serif text-natural-text mb-8">Ulteriori servizi offerti da Studi Medici Toscana</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {ALTRI_SERVIZI.map(({ icon: AIcon, title, text, to }) => (
            <Link key={to} to={to} className="group bg-white p-7 rounded-[24px] border border-natural-card-border hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <AIcon className="text-natural-accent shrink-0" size={22} />
                <h3 className="text-lg font-bold text-natural-text">{title}</h3>
              </div>
              <p className="text-base text-natural-muted leading-relaxed mb-4">{text}</p>
              <span className="inline-flex items-center text-sm font-bold text-natural-accent">
                Scopri di più <ChevronRight size={16} className="ml-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Contact />
    </main>
  );
}
