
## Consenso e risorse esterne
- Ogni script, pixel o iframe di terze parti si carica solo tramite `loadScriptWithConsent` (`src/lib/consentScripts.ts`) o `<ConsentGate>` (`src/components/privacy/`), mai con un tag diretto: senza consenso non deve partire alcuna richiesta.
- Il consenso si legge solo da `src/lib/consent.ts` (`canTrack`, `readChoice`, `useConsent`); la durata della scelta è definita lì e nello script iniziale di `index.html`, e i due valori devono restare uguali.
- I file del banner e delle preferenze stanno in `src/components/privacy/` e `src/lib/privacyChoices.ts`, con nomi senza "cookie banner" o simili: i blocchi pubblicità fermano quei file per nome e in anteprima la pagina resta bianca.
- Caratteri e immagini sono serviti dal sito (`@fontsource`, `src/assets`), non da CDN esterni: evita richieste a terzi prima del consenso.
