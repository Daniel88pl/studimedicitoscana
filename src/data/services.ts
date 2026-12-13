import { 
  Stethoscope, 
  Home, 
  Gavel, 
  Briefcase, 
  IdCard,
  Baby,
  LucideIcon
} from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  icon: LucideIcon;
  color: string;
  details: string[];
  faq?: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    id: 'servizi-ambulatorio',
    title: 'Servizi ambulatoriali',
    description: 'Visite specialistiche per adulti e bambini, prelievi ematici, equipe pediatrica e diagnostica per immagini in un unico centro.',
    longDescription: `### Cosa offriamo

Il nostro ambulatorio mette a disposizione un'équipe multidisciplinare di medici specialisti per adulti e bambini, con un servizio infermieristico interno dedicato alle prestazioni quotidiane più frequenti.

Un punto di riferimento completo: dalla visita specialistica agli esami del sangue, fino alla diagnostica per immagini — tutto gestito in una sola struttura.

---

### Servizio infermieristico e prelievi

Il nostro infermiere interno esegue prestazioni infermieristiche e prelievi ematici per pazienti privati, con referti elaborati dai laboratori d'analisi convenzionati e consegnati direttamente al paziente.

I prelievi sono disponibili anche nell'ambito della **medicina del lavoro**, integrandosi con i protocolli sanitari aziendali.

---

### Équipe pediatrica specialistica

Offriamo un percorso dedicato all'età evolutiva con professionisti specializzati:

- **Logopedista** – valutazione e trattamento dei disturbi del linguaggio e della comunicazione
- **Neuropsichiatra infantile** – diagnosi e supporto per disturbi neurologici e psichiatrici in età pediatrica
- **Psicologo infantile** – sostegno psicologico per bambini e famiglie
- **Nutrizionista pediatrica** – piani alimentari personalizzati per la crescita
- **Ortopedico pediatrico** – valutazione posturale e trattamento patologie muscolo-scheletriche

---

### Diagnostica per immagini – RX digitale

In collaborazione con un istituto esterno accreditato, offriamo esami radiografici con tecnologia digitale e **refertazione immediata**, consegnata direttamente a casa del paziente o presso i nostri studi.

Con questa apparecchiatura è possibile eseguire tutti i principali esami RX senza mezzo di contrasto, per ogni tipo di paziente.

**Il servizio è disponibile anche a domicilio**, per chi non può spostarsi o preferisce la comodità della propria abitazione.`,
    icon: Stethoscope,
    color: 'bg-natural-accent/10 text-natural-accent',
    details: ['Specialisti Adulti e Bambini', 'Prelievi Ematici', 'RX Digitale con Referto Immediato'],
    faq: [
      {
        question: 'Devo prenotare in anticipo per il prelievo del sangue?',
        answer: 'Sì, consigliamo sempre di prenotare per garantirti un orario preciso e ridurre i tempi di attesa. Puoi farlo tramite WhatsApp o email.'
      },
      {
        question: 'I referti degli esami del sangue dove li ricevo?',
        answer: 'I referti vengono elaborati dai laboratori d\'analisi convenzionati e ti vengono consegnati direttamente, nella modalità che preferisci: cartaceo in sede o digitale via email.'
      },
      {
        question: 'Quali esami RX si possono fare?',
        answer: 'Si possono eseguire tutti i principali esami radiografici senza mezzo di contrasto. Sono esclusi OPT (ortopantomografia), mammografia e gigantografia, che richiedono apparecchiature dedicate.'
      },
      {
        question: 'Il servizio RX è disponibile anche a domicilio?',
        answer: 'Sì. L\'apparecchiatura digitale è trasportabile, quindi possiamo effettuare l\'esame direttamente a casa del paziente. Il referto viene consegnato in forma digitale o cartacea.'
      },
      {
        question: 'A che età si rivolgono i vostri specialisti pediatrici?',
        answer: 'L\'équipe pediatrica segue bambini dalla prima infanzia fino all\'adolescenza. Per ogni specialità, il professionista valuterà il percorso più adatto in base all\'età e alle esigenze del piccolo paziente.'
      }
    ]
  },
  {
    id: 'equipe-pediatrica',
    title: 'Equipe pediatrica',
    description: 'Endocrinologia pediatrica, logopedia, neuropsicomotricità e servizi dedicati all’età evolutiva.',
    longDescription: 'L\'équipe pediatrica di Studi Medici Toscana è specializzata nell\'assistenza ai bambini e agli adolescenti. Offriamo un ambiente accogliente e servizi dedicati all\'età evolutiva, tra cui endocrinologia pediatrica, logopedia, neuropsicomotricità, e musicoterapia. Il nostro obiettivo è affiancare le famiglie nel percorso di crescita dei più piccoli con competenza e sensibilità.',
    icon: Baby,
    color: 'bg-natural-accent/10 text-natural-accent',
    details: ['Psicologia infantile', 'Logopedia', 'Musicoterapia'],
    faq: [
      { question: 'A che età è consigliata la prima visita?', answer: 'Dipende dallo specialista. Per problemi specifici legati allo sviluppo o al linguaggio, si consiglia una valutazione ai primi segnali di difficoltà, spesso intorno a 2-3 anni.' },
      { question: 'I genitori possono assistere alla visita?', answer: 'Certamente, la presenza di almeno un genitore è fondamentale sia dal punto di vista clinico che per rassicurare il bambino.' }
    ]
  },
  {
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
  },
  {
    id: 'medicina-legale',
    title: 'Medicina legale',
    description: 'Perizie di parte, consulenze assicurative e valutazione del danno biologico per RCA, malasanità e infortuni privati. Prima valutazione gratuita.',
    longDescription: `### Cosa facciamo

Studi Medici Toscana collabora con specialisti in Medicina Legale per la redazione di **perizie di parte** e consulenze tecniche in ambito di responsabilità civile, infortunistica privata e responsabilità professionale medica.

Il nostro approccio è multidisciplinare: medici legali esperti in materia assicurativa lavorano in stretta collaborazione con gli specialisti delle altre branche cliniche e chirurgiche, garantendo un'analisi completa anche nei casi più complessi.

---

### Per quali situazioni possiamo aiutarti

**Responsabilità Civile Auto (RCA)**

Valutazione medico-legale del danno biologico conseguente a incidenti stradali, con perizia di parte a supporto della richiesta risarcitoria.

**Responsabilità professionale medica (malasanità)**

Analisi della documentazione clinica, valutazione delle eventuali omissioni o errori diagnostici e terapeutici, redazione della perizia tecnica di parte.

**Polizza privata infortuni**

Consulenza specialistica per la quantificazione del danno e supporto nelle trattative con le compagnie assicurative.

---

### Presa in carico completa

I nostri specialisti possono seguire il paziente danneggiato **in tutta la fase post-traumatica**: dalla prima valutazione clinica alle visite di controllo, fino alla chiusura della pratica.

Nelle nostre strutture operano medici delle principali specialità cliniche e chirurgiche, pronti a supportare il medico legale con referti e valutazioni specifiche per ogni caso.

---

### Come iniziare

Porta la tua pratica presso i nostri studi: effettuiamo una **prima valutazione gratuita** per analizzare il caso e fornirti un preventivo chiaro e dettagliato, senza impegno.`,
    icon: Gavel,
    color: 'bg-natural-accent/10 text-natural-accent',
    details: ['Prima Valutazione Gratuita', 'Perizie RCA e Malasanità', 'Supporto Post-Traumatico'],
    faq: [
      { question: 'La prima valutazione è davvero gratuita?', answer: 'Sì. Puoi portare la tua pratica presso i nostri studi senza alcun impegno: analizziamo il caso e ti forniamo un preventivo chiaro prima di procedere.' },
      { question: 'Cosa devo portare per la prima valutazione?', answer: 'È utile portare tutta la documentazione medica relativa all\'evento (referti del pronto soccorso, esami strumentali, cartelle cliniche) e, se disponibile, la documentazione assicurativa o legale già in tuo possesso.' },
      { question: 'Cosa si intende per perizia di parte?', answer: 'È una valutazione tecnica redatta da un medico legale che tutela gli interessi del danneggiato — non della compagnia assicurativa o della controparte. Serve a quantificare correttamente il danno biologico e supportare la richiesta di risarcimento.' },
      { question: 'Gestite anche casi di presunta malasanità?', answer: 'Sì. I nostri medici legali analizzano la documentazione clinica per valutare eventuali omissioni, errori diagnostici o terapeutici e redigono la perizia tecnica di parte necessaria per avviare la procedura stragiudiziale o giudiziale.' },
      { question: 'Potete seguirmi anche dopo l\'infortunio, non solo per la perizia?', answer: 'Sì. Gli specialisti presenti nelle nostre strutture possono seguire il paziente in tutta la fase post-traumatica, dalle visite di controllo agli accertamenti strumentali, collaborando con il medico legale per una valutazione integrata del caso.' }
    ]
  },
  {
    id: 'patente-porto-armi',
    title: 'Rinnovo Patente e porto d\'armi',
    description: 'Rinnovo e rilascio di patenti auto, nautiche e certificazioni per porto d\'armi. Pensiamo noi a tutta la burocrazia — tu porta solo i documenti.',
    longDescription: `### Un appuntamento, zero pensieri

Puoi affidarti a Studi Medici Toscana per tutte le pratiche relative alle patenti di qualunque categoria, al porto d'armi e alle patenti nautiche — dal primo rilascio al rinnovo.

Il nostro team gestisce ogni aspetto burocratico: dalla compilazione dei moduli alla prenotazione degli esami, fino alla trasmissione della documentazione agli enti competenti. Basta portare tutto il necessario ai nostri studi: **pensiamo a tutto noi**.

---

### Cosa gestiamo

**Patenti di guida**

Rinnovo e rilascio per tutte le categorie: A, B, C, D, E. Visita medica con medico abilitato in sede, accertamenti inclusi e pratiche gestite internamente.

**Patente nautica**

Certificazione medica per la conduzione di natanti e imbarcazioni, con visita e documentazione complete in un unico appuntamento.

**Porto d'armi**

Rilascio e rinnovo del certificato di idoneità psicofisica, con medico in sede e supporto completo nella gestione delle pratiche amministrative.

---

### Come funziona

Il servizio è pensato per essere rapido e senza intoppi:

- Visita medica con medico abilitato direttamente in sede
- Esecuzione degli accertamenti previsti dalla normativa
- Compilazione e invio della documentazione agli enti competenti
- Collaborazione con le autorità per ridurre al minimo i tempi di attesa
- Supporto personalizzato in ogni fase della pratica`,
    icon: IdCard,
    color: 'bg-natural-accent/10 text-natural-accent',
    details: ['Patenti Auto A/B/C/D/E', 'Patenti Nautiche', 'Porto d\'Armi'],
    faq: [
      {
        question: 'Cosa devo portare per il rinnovo della patente?',
        answer: 'Patente in scadenza o scaduta, documento di identità valido, codice fiscale e una fototessera recente. In molti casi la foto digitale si acquisisce direttamente in sede. Contattaci per confermare la documentazione specifica per la tua categoria.'
      },
      {
        question: 'Quanto tempo ci vuole per ricevere la nuova patente?',
        answer: 'Al termine della visita rilasciamo un certificato sostitutivo valido per la guida. La nuova patente viene recapitata a domicilio tramite posta assicurata, generalmente entro pochi giorni lavorativi.'
      },
      {
        question: 'Gestite anche il primo rilascio, non solo il rinnovo?',
        answer: 'Sì, ci occupiamo sia del primo rilascio che del rinnovo per tutte le categorie di patente, per la patente nautica e per il porto d\'armi. Contattaci per verificare i documenti necessari in base al tipo di pratica.'
      },
      {
        question: 'Cosa serve per il certificato di idoneità al porto d\'armi?',
        answer: 'È necessaria una visita medica con accertamento dell\'idoneità psicofisica. Il medico in sede redige il certificato richiesto dalle autorità. Porta documento di identità e, se disponibile, la licenza o il decreto da rinnovare.'
      },
      {
        question: 'Posso fare più pratiche nello stesso appuntamento?',
        answer: 'In molti casi sì. Contattaci anticipatamente così organizziamo un unico appuntamento che copra tutte le pratiche di cui hai bisogno, ottimizzando i tempi.'
      }
    ]
  },
  {
    id: 'servizio-domicilio',
    title: 'Servizio a domicilio',
    description: 'Visite specialistiche, infermieristica e diagnostica direttamente a casa tua — entro 24/48 ore, senza costi aggiuntivi rispetto alla visita in sede.',
    longDescription: `### Un medico a casa tua, quando ne hai bisogno

Il nostro centro eroga visite specialistiche private a domicilio entro **24/48 ore** dalla richiesta, in base all'urgenza. Lo stesso servizio è disponibile anche presso la nostra sede di Viale Antonio Gramsci 3, Pisa.

Nessun costo aggiuntivo: la prestazione domiciliare ha lo stesso prezzo della visita in struttura.

---

### A chi si rivolge

Il servizio è pensato per chi ha difficoltà a spostarsi o preferisce la comodità della propria abitazione:

- Pazienti con difficoltà motorie o impossibilitati a deambulare
- Anziani e pazienti fragili
- Studenti e lavoratori fuori sede
- Ospiti di alberghi o strutture ricettive
- Stranieri temporaneamente presenti sul territorio
- Chiunque abbia la necessità di una visita senza spostarsi

---

### Cosa portiamo a domicilio

Ogni specialista si presenta con la propria strumentazione portatile, per eseguire tutti gli accertamenti necessari direttamente sul posto:

- **Ecografo** – ecografie addominali, muscolari, tiroidee e altro
- **Elettrocardiografo** – ECG a riposo con referto immediato
- **Eco-color Doppler** – valutazione vascolare e cardiologica
- **Strumentazione odontoiatrica** – il servizio include anche la specialistica dentistica a domicilio

---

### Team infermieristico

Il nostro personale infermieristico è regolarmente iscritto all'albo professionale e coperto da polizza assicurativa. Esegue a domicilio o in sede:

- Medicazioni e terapie iniettive
- Prelievi ematici
- Assistenza e monitoraggio clinico

---

### Diagnostica RX a domicilio

In collaborazione con un istituto esterno accreditato, è possibile eseguire esami radiografici digitali direttamente a casa del paziente, con **refertazione immediata** consegnata in formato digitale o cartaceo.

Si possono effettuare tutti i principali esami RX senza mezzo di contrasto (esclusi OPT, mammografia e gigantografia).

---

### Disponibilità

Il servizio è attivo **365 giorni l'anno, 7 giorni su 7**, con priorità in base all'urgenza clinica.`,
    icon: Home,
    color: 'bg-natural-accent/10 text-natural-accent',
    details: ['Entro 24/48 ore', 'Nessun costo aggiuntivo', '365 giorni l\'anno'],
    faq: [
      {
        question: 'La visita a domicilio costa di più rispetto a quella in sede?',
        answer: 'No. Il nostro personale medico e paramedico non applica alcun sovrapprezzo per le prestazioni domiciliari. Il costo è identico a quello della visita in struttura.'
      },
      {
        question: 'In quanto tempo arriva il medico?',
        answer: 'Le visite vengono effettuate entro 24/48 ore dalla richiesta. In caso di urgenza, il tempo di intervento viene ridotto al minimo possibile. Contattaci per valutare insieme la situazione.'
      },
      {
        question: 'Quali specialisti sono disponibili a domicilio?',
        answer: 'Sono disponibili le principali specialità mediche, oltre a terapisti, osteopati e infermieri. Ogni professionista si presenta con la propria strumentazione portatile (ecografo, ECG, eco-color Doppler, ecc.). Il servizio include anche la specialistica odontoiatrica.'
      },
      {
        question: 'Come si prenota il servizio?',
        answer: 'Puoi prenotare telefonicamente, via WhatsApp o via email. Il servizio viene attivato nel più breve tempo possibile dalla richiesta.'
      },
      {
        question: 'Il servizio è disponibile anche nei weekend e nei festivi?',
        answer: 'Sì. Il nostro team è operativo 365 giorni l\'anno, 7 giorni su 7, con priorità gestita in base all\'urgenza clinica del paziente.'
      },
      {
        question: 'È possibile fare esami del sangue e radiografie a domicilio?',
        answer: 'Sì a entrambi. Il personale infermieristico esegue prelievi ematici con referti tramite laboratori convenzionati. Per la diagnostica RX, disponiamo di apparecchiatura digitale portatile per tutti i principali esami senza mezzo di contrasto, con referto immediato.'
      }
    ]
  }
];
