# Medicina del Lavoro: inserimento testi dal PDF del cliente

## Analisi: dove va ogni parte del PDF

Il PDF riguarda solo la Medicina del Lavoro. I testi vanno in **due punti**:

1. **Pagina dedicata** `/servizi/medicina-del-lavoro`: qui va tutto il testo completo, sostituendo quello attuale.
2. **Sezione in home** "Medicina del lavoro e sorveglianza sanitaria": qui va una sintesi breve con lo stesso messaggio, che porta alla pagina dedicata.

| Parte del PDF | Dove va |
|---|---|
| Cos'è la Medicina del Lavoro | Pagina dedicata, apertura (sostituisce il testo attuale) |
| Perché affidarsi a noi | Pagina dedicata, testo nuovo al posto di quello attuale |
| I vantaggi (6 blocchi) | Pagina dedicata, **NUOVA sezione** a blocchi |
| Elenco zone della Toscana | **NUOVO**, dentro "Copertura nazionale" |
| Cosa facciamo: Medico Competente | Pagina dedicata (aggiornato con DVR, sopralluoghi, art. 25) |
| Elenco esami (9 voci) | Pagina dedicata, elenco puntato (si aggiungono ECG, Visiotest, stress lavoro-correlato, sopralluoghi, incontri RSPP/RLS) |
| Modalità di erogazione | Pagina dedicata, stessa sezione con il testo nuovo |
| 4 domande frequenti | Colonna FAQ della pagina, testo del cliente |
| Ulteriori servizi (Rinnovo patenti, Medicina legale) | **NUOVO** riquadro finale con link alle due pagine già esistenti |

## Cosa va aggiunto di nuovo (da confermare)

1. **Sezione "I vantaggi del nostro servizio"**: 6 blocchi (Flessibilità, Copertura nazionale, Più regioni, Unico referente, Formazione completa, Conformità).
2. **Riquadro "Copertura in Toscana"**: le 12 zone (Firenze Sud/Centro/Nord, Prato, Siena, Poggibonsi, Arezzo, Grosseto, Orbetello, Follonica, Piombino, Livorno, Isola d'Elba, Isola del Giglio).
3. **Formazione** (Primo Soccorso, uso del defibrillatore, monitoraggio ambientale): oggi non c'è da nessuna parte nel sito. Va nei vantaggi e anche tra i punti della home.
4. **Riquadro "Ulteriori servizi"** in fondo alla pagina, con link a Rinnovo Patente e a Medicina Legale.
5. **Giudizi di idoneità**: la risposta sulla non idoneità diventa un elenco con 4 voci (piena, parziale, inidoneità temporanea, inidoneità permanente).

## Cosa viene tolto

- Le 2 domande frequenti che non sono nel PDF ("Gestite aziende con più sedi?" e "Quali esami sono inclusi?"). Il loro contenuto resta, perché è già presente nei vantaggi e nell'elenco esami.
- La frase "Non è solo un adempimento normativo…", che non è nel PDF.

## Collegamenti

- Home → "Richiedi informazioni" → pagina Medicina del Lavoro (c'è già)
- Pagina → Ulteriori servizi → Rinnovo Patente / Medicina Legale (nuovo)
- Pagina → WhatsApp / Email (ci sono già)
- Menu e piè di pagina: nessuna modifica

## Correzioni ai refusi del PDF
"catenza" diventa "cadenza", "lavoraotre" diventa "lavoratore", "affiancamente" diventa "affiancamento", "aziendae" diventa "azienda e", "Sopraluoghi" diventa "Sopralluoghi". Si tolgono anche gli spazi prima delle virgole.

## Dettagli tecnici
- `src/data/services.ts`: riscrivo `longDescription`, `faq` (4 voci, risposte con elenchi) e `details` per `medicina-del-lavoro`.
- `src/pages/MedicinaDelLavoroPage.tsx`: aggiungo i blocchi "Vantaggi" (griglia di 2 colonne, con icone lucide), "Zone Toscana" (lista compatta) e "Ulteriori servizi". Le risposte FAQ vengono mostrate con `renderMarkdown`, così gli elenchi si vedono correttamente. Anche il FAQ JSON-LD usa testo semplice.
- `src/components/OccupationalMedicine.tsx`: aggiorno il paragrafo introduttivo e i 6 punti in linea con il PDF, aggiungendo la Formazione.
