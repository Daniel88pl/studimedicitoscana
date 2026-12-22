
## Consenso e risorse esterne
- Ogni script, pixel o iframe di terze parti si carica solo tramite `loadScriptWithConsent` (`src/lib/consentScripts.ts`) o `<ConsentGate>` (`src/components/cookie/`), mai con un tag diretto: senza consenso non deve partire alcuna richiesta.
- Il consenso si legge solo da `src/lib/consent.ts` (`canTrack`, `readChoice`, `useConsent`); la durata della scelta è definita lì e nello script iniziale di `index.html`, e i due valori devono restare uguali.
- Caratteri e immagini sono serviti dal sito (`@fontsource`, `src/assets`), non da CDN esterni: evita richieste a terzi prima del consenso.
