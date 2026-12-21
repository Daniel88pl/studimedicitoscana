# Medicina del Lavoro come pagina autonoma

## Obiettivo

Spostare tutta la pagina da `/servizi/medicina-del-lavoro` a `/medicina-del-lavoro`, senza modificare i testi già inseriti. Medicina del Lavoro diventerà una voce autonoma del menu principale e non comparirà più tra i servizi.

## Navigazione e collegamenti

- Aggiungere **Medicina del Lavoro** nel menu principale, tra **Servizi** e **Il Team**, sia su computer sia sul menu mobile.
- Rimuovere Medicina del Lavoro dal menu a tendina dei servizi e dalle schede della sezione Servizi in home.
- Mantenere la sezione dedicata in home, aggiornando **Richiedi informazioni** verso la nuova pagina.
- Nel footer spostare il collegamento dall’elenco **Servizi** a **Link utili**.
- Nella nuova pagina sostituire **Torna ai servizi** con **Torna alla home**.
- Mantenere invariati e funzionanti i collegamenti verso Rinnovo Patente e Porto d’Armi, Medicina Legale, contatti, WhatsApp ed email.
- Impostare un reindirizzamento permanente dal vecchio indirizzo a quello nuovo, così i collegamenti già condivisi o indicizzati continueranno a funzionare.

## Contenuti e presentazione

- Conservare nella pagina autonoma tutti i contenuti attuali: introduzione, vantaggi, copertura in Toscana, dettagli, ulteriori servizi, domande frequenti e contatti.
- Separare i dati di Medicina del Lavoro dall’elenco dei servizi ambulatoriali, mantenendo lo stesso aspetto grafico.
- Non cambiare contenuti, ordine o collegamenti delle altre pagine dei servizi.

## Indicizzazione

- Aggiornare indirizzo canonico e dati strutturati della pagina al nuovo URL.
- Inserire `/medicina-del-lavoro` nella mappa del sito e tra le pagine generate staticamente.
- Rimuovere il vecchio percorso dalla mappa del sito e dalle pagine generate.
- Configurare il reindirizzamento 301 anche nelle regole del sito pubblicato, con un reindirizzamento interno all’app come supporto per gli altri ambienti.

## Dettagli tecnici

- In `src/App.tsx`, registrare la nuova rotta principale e trasformare la vecchia rotta in un `Navigate` verso `/medicina-del-lavoro`.
- Spostare la voce `medicina-del-lavoro` da `src/data/services.ts` a un modulo dati dedicato, importato da `MedicinaDelLavoroPage.tsx`.
- Poiché menu, schede e servizi correlati leggono l’elenco dei servizi, la rimozione da quell’elenco li aggiornerà senza duplicare regole o testi.
- Aggiornare i collegamenti espliciti in `Navbar.tsx`, `OccupationalMedicine.tsx`, `Footer.tsx` e il link di ritorno nella pagina.
- Rendere esplicito l’URL usato dai dati strutturati, così Medicina del Lavoro potrà usare il nuovo percorso senza alterare quelli degli altri servizi.
- Aggiornare `prerender.mjs`, `public/sitemap.xml` e `public/.htaccess`.

## Verifica

- Aprire la nuova pagina dal menu, dalla home e dal footer, su computer e telefono.
- Verificare che il vecchio indirizzo porti automaticamente a quello nuovo.
- Controllare che Medicina del Lavoro non compaia più nel menu Servizi, nelle schede dei servizi o tra i servizi correlati.
- Aprire da Medicina del Lavoro i collegamenti a Patente e Medicina Legale e verificare che tutte le altre pagine dei servizi restino raggiungibili.
- Cercare nel progetto eventuali riferimenti rimasti al vecchio percorso, limitati al solo reindirizzamento, e verificare che il sito venga compilato senza errori.
