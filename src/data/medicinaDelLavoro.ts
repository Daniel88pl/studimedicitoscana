import { Briefcase } from 'lucide-react';
import type { Service } from './services';

export const medicinaDelLavoro: Service = {
  id: 'medicina-del-lavoro',
  title: 'Medicina del lavoro e sorveglianza sanitaria per la tua azienda',
  description: 'Gestiamo noi ogni aspetto della sorveglianza sanitaria: dalla nomina del Medico Competente alle visite, fino alla documentazione. Tu pensi al lavoro.',
  longDescription: `### Cos'è la Medicina del Lavoro?

La Medicina del Lavoro si occupa di prevenire, diagnosticare e gestire le patologie legate all'attività lavorativa dei dipendenti tramite il Medico Competente.

Per le aziende significa una cosa concreta: **garantire che ogni lavoratore sia idoneo alla propria mansione, nel rispetto del D.Lgs. 81/2008.**

---

### Perché affidarsi a Studi Medici Toscana?

Studi Medici Toscana si occupa, in forma globale, della Sorveglianza Sanitaria Aziendale (D.Lgs. 81/08), obbligatoria per legge, avvalendosi di Medici Competenti specialisti in Medicina del Lavoro.

Ci occupiamo di ogni aspetto operativo e normativo, sollevando l'azienda da qualsiasi complicazione gestionale.

---

### Cosa facciamo concretamente

**Medico Competente**
Forniamo alle aziende un Medico Competente iscritto nelle liste ministeriali, il quale definirà e aggiornerà il Protocollo Sanitario aziendale in base alla valutazione dei rischi reali dell'attività (DVR) e ai sopralluoghi negli ambienti di lavoro, ai sensi dell'art. 25 D.Lgs. 81/08.

**Visite mediche e accertamenti**
Eseguiamo visite preventive e periodiche per attestare l'idoneità alla mansione tramite accertamenti definiti su misura in base al **Protocollo Sanitario** della tua azienda e ai rischi specifici delle singole mansioni svolte dai lavoratori, e più precisamente:
- Esami ematici
- Audiometria
- Spirometria
- Visiotest
- ECG refertati
- Drug test
- Valutazione e supporto per lo stress lavoro-correlato tramite psicologi e psicoterapeuti
- Sopralluoghi nei luoghi di lavoro
- Incontri con Tecnici, RSPP e RLS

e tutti gli altri esami previsti dal Protocollo Sanitario aziendale.

**Modalità di erogazione**
- **In azienda:** il nostro team medico si sposta direttamente nella tua sede aziendale (zero spostamenti per i dipendenti e tempi di assenza dal posto di lavoro minimi).
- **In ambulatorio:** accoglienza dedicata nelle nostre strutture ambulatoriali dislocate su gran parte del territorio.
- **Copertura nazionale:** gestiamo aziende con sedi in tutta Italia, come unico partner, garantendo uniformità di servizio su ogni singola sede.`,
  icon: Briefcase,
  color: 'bg-natural-accent/10 text-natural-accent',
  details: ['Sorveglianza D.Lgs. 81/2008', 'Visite in azienda o in ambulatorio', 'Copertura nazionale', 'Formazione Primo Soccorso e BLSD'],
  faq: [
    {
      question: 'La mia azienda è obbligata a nominare un Medico Competente?',
      answer: `- **Sì, se i tuoi lavoratori sono esposti a rischi professionali** (es. uso prolungato di videoterminali, rumore, agenti chimici, agenti biologici, movimentazione manuale di carichi, lavoro notturno e molti altri): in questi casi la nomina è obbligatoria per legge ai sensi del **D.Lgs. 81/2008**.
- **Hai dubbi?** Analizziamo insieme le singole mansioni presenti nella tua azienda e verifichiamo quali obblighi si applicano al tuo caso.`
    },
    {
      question: 'Potete venire direttamente in azienda per le visite?',
      answer: `**Sì.** Il nostro team medico si sposta direttamente nella tua azienda e organizza sessioni di visita nella tua sede, fornendo il Medico Competente dedicato e tutta la strumentazione necessaria per l'esecuzione degli esami previsti dal Protocollo Sanitario aziendale.

**I vantaggi per la tua azienda:**
- Zero spostamenti per i dipendenti
- Tempi di assenza ridotti
- Nessuna interruzione dell'attività produttiva`
    },
    {
      question: 'Con quale frequenza vanno effettuate le visite periodiche?',
      answer: `La periodicità delle visite dipende dal livello di rischio della specifica mansione e viene stabilita dal Medico Competente nel Protocollo Sanitario.

**Cadenza indicativa:**
- **Rischi elevati:** visita con cadenza annuale
- **Rischi contenuti:** visita biennale, triennale o quinquennale
- **Gestione automatica delle scadenze:** la nostra struttura monitora personalmente le scadenze, pianifica le visite mediche e avvisa tempestivamente le aziende, sollevandole da ogni onere organizzativo.`
    },
    {
      question: 'Cosa succede se un lavoratore risulta non idoneo?',
      answer: `Il Medico Competente emette, alla fine, un giudizio di idoneità che può prevedere le seguenti tipologie:
- **Idoneità piena:** il lavoratore può svolgere tutte le mansioni previste dal suo ruolo, senza alcuna limitazione.
- **Idoneità parziale (temporanea o permanente) con prescrizioni e/o limitazioni:** il lavoratore può continuare a lavorare ma con specifici vincoli stabiliti dal Medico Competente.
- **Inidoneità temporanea:** il lavoratore non può svolgere la sua specifica mansione per un periodo di tempo limitato, indicato dal Medico Competente.
- **Inidoneità permanente:** il lavoratore risulta definitivamente non idoneo alla sua specifica mansione.

All'esito del giudizio, la nostra struttura offre supporto e affiancamento nella gestione del provvedimento e, se necessario, nell'adattamento della mansione, garantendo la piena conformità alle tutele di legge.`
    }
  ]
};
