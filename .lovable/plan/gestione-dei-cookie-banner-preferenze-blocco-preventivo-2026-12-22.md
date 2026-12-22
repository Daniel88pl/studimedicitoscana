# Gestione dei cookie (banner, preferenze, blocco preventivo)

## Cosa ho trovato nel sito oggi

- Nessuno script di tracciamento o pubblicità (niente Google Analytics, Meta Pixel, ecc.) e nessun riquadro incorporato (mappe, video).
- Google Maps, WhatsApp e Facebook sono semplici link: non caricano nulla finché il visitatore non ci clicca.
- Due risorse arrivano da server esterni a ogni visita: i caratteri tipografici (Google Fonts) e una foto nella sezione "Chi siamo" (Unsplash).
- Le statistiche di visita di Lovable sono attive, compreso il conteggio dei clic. Non usano cookie e non identificano i visitatori.
- La pagina Cookie attuale parla di "cookie tecnici di sessione" e di Google Fonts: va riscritta per rispecchiare il comportamento reale.

## Cosa vedrà il visitatore

1. Banner al primo accesso
   - Pannello in basso, che non blocca la lettura della pagina.
   - Tre pulsanti identici per dimensione, colore e peso: "Rifiuta tutti", "Accetta tutti", "Personalizza".
   - Link visibili a Cookie Policy e Privacy Policy.
   - Ignorare o chiudere il banner non concede nulla.
   - Sulla pagina Cookie il pannello non copre mai la fine del testo.

2. Finestra "Personalizza"
   - Necessari: sempre attivi, senza interruttore modificabile.
   - Analitici / Statistiche: spento di default.
   - Marketing / Profilazione: spento di default.
   - Pulsanti "Salva preferenze" e "Accetta tutti".
   - Utilizzabile da tastiera, con focus bloccato all'interno e annunci per lettori di schermo.
   - Se il browser invia il segnale "non tracciare" (Global Privacy Control), gli interruttori restano spenti e la finestra lo spiega.

3. Revoca
   - Link "Gestisci preferenze cookie" nella barra in fondo al footer, presente su ogni pagina, che riapre la finestra senza ricaricare.

4. Durata
   - La scelta resta salvata nel browser per 6 mesi, poi il banner viene riproposto.

## Blocco preventivo

- Prima della scelta, tutte le categorie non necessarie partono come "negate" per ogni visitatore, ovunque si trovi.
- Qualsiasi strumento aggiunto in futuro (Google Analytics, Meta Pixel, mappe incorporate) verrà caricato solo dopo il consenso della categoria corrispondente, e si spegnerà alla revoca.
- Le statistiche di Lovable: prima del consenso contano solo le visite (pagine, durata, velocità, errori), senza cookie e senza identificare nessuno; clic e altre azioni vengono registrati solo dopo "Accetta" sulla categoria Analitici.
- Caratteri tipografici e foto "Chi siamo" vengono portati dentro il sito, così nessuna richiesta parte verso Google o Unsplash. L'aspetto resta identico.

## Pagine legali

- Cookie Policy riscritta: categorie, cosa fa ciascuna, durata della scelta (6 mesi), come cambiare idea, statistiche di Lovable, cookie tecnico dell'hosting, link esterni (WhatsApp, Maps, Facebook). Rimosso il riferimento a Google Fonts.
- Privacy Policy: aggiornata la riga sui dati di navigazione per coerenza.

## File

Nuovi
- `src/lib/consent.ts` — lettura, salvataggio e scadenza delle scelte; segnali Google Consent Mode v2.
- `src/hooks/useConsent.ts` — stato del consenso per i componenti, aggiornato anche tra schede aperte.
- `src/lib/consentScripts.ts` — helper per caricare uno script solo con il consenso della sua categoria.
- `src/components/cookie/CookieBanner.tsx` — banner iniziale.
- `src/components/cookie/CookiePreferencesDialog.tsx` — finestra con gli interruttori.
- `src/components/cookie/ConsentGate.tsx` — contenitore per futuri riquadri esterni (mappa, video) con segnaposto finché manca il consenso.
- `src/test/consent.test.ts` — test delle regole: nulla attivo senza scelta, rifiuto, accettazione, scadenza a 6 mesi, revoca.

Modificati
- `index.html` — impostazioni iniziali "tutto negato" come primo script della pagina.
- `src/App.tsx` — inserimento di banner e finestra.
- `src/components/Footer.tsx` — link "Gestisci preferenze cookie".
- `src/pages/CookiePage.tsx`, `src/pages/PrivacyPage.tsx` — testi aggiornati.
- `src/index.css`, `package.json` — caratteri Cormorant Garamond e Inter serviti dal sito.
- `src/components/About.tsx` — foto servita dal sito.

## Dettagli tecnici

- `consent.ts` e lo script iniziale partono dal modello Lovable (chiavi `cookie_consent_analytics` e `cookie_consent_advertising` in localStorage, con scelta e timestamp). Scadenza portata a 183 giorni sia per il rifiuto sia per l'accettazione, in entrambi i file.
- `window.consentAskEverywhere = true`: banner e stato "negato" per tutti i visitatori, non solo UE.
- Categorie: Analitici → `analytics_storage`; Marketing → `ad_storage`, `ad_user_data`, `ad_personalization`.
- Finestra costruita con i componenti `Dialog` e `Switch` già presenti (focus trap e ARIA inclusi); stile con i token esistenti (`natural-accent`, `natural-border`, ecc.).
- Apertura della finestra dal footer tramite evento condiviso, senza toccare lo storage.
- Caratteri tramite pacchetti `@fontsource`; foto caricata come asset del progetto.
- Verifica finale nell'anteprima: banner al primo accesso, i tre pulsanti, salvataggio, riapertura dal footer, tastiera, vista telefono, nessuna richiesta verso domini esterni.

## Nota

Il banner e il blocco fanno quanto descritto sopra; la valutazione di conformità al GDPR e alle linee guida del Garante resta al titolare del sito o al suo consulente privacy.
