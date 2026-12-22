import LegalPage from './LegalPage';
import { openCookiePreferences } from '@/lib/cookiePreferences';

export default function CookiePage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updatedAt="Dicembre 2026"
      metaDescription="Informativa sull'uso dei cookie e degli strumenti di misurazione del sito di Studi Medici Toscana, con le modalità per gestire le preferenze."
      intro="Questa Cookie Policy descrive i cookie e gli strumenti simili utilizzati sul sito di Studi Medici Toscana, le finalità per cui vengono impiegati e le modalità con cui puoi gestire le tue preferenze in qualsiasi momento."
      sections={[
        {
          title: 'Cosa sono i cookie',
          body: (
            <p>
              I cookie sono piccoli file di testo che i siti web salvano sul dispositivo
              dell'utente durante la navigazione. Strumenti simili, come la memoria locale del
              browser, permettono al sito di ricordare alcune informazioni, ad esempio le
              preferenze espresse.
            </p>
          ),
        },
        {
          title: 'Strumenti tecnici e necessari (sempre attivi)',
          body: (
            <>
              <p>
                Il nostro fornitore di hosting imposta un solo cookie strettamente necessario.
                Garantisce che ogni pagina che carichi provenga dalla stessa versione del sito.
                Non contiene informazioni su di te e scade entro 7 giorni.
              </p>
              <p>
                La scelta che esprimi sul banner dei cookie viene salvata nel tuo browser, per
                non chiedertela a ogni visita. Per questi strumenti non è richiesto il consenso.
              </p>
            </>
          ),
        },
        {
          title: 'Statistiche di visita (categoria «Analitici»)',
          body: (
            <>
              <p>
                Per capire come viene usato il sito utilizziamo le statistiche di visita di
                Lovable. Questo strumento non usa cookie, non salva nulla sul tuo dispositivo,
                non conserva gli indirizzi IP e non identifica i visitatori. Lovable raccoglie
                questi dati per noi.{' '}
                <a
                  href="https://lovable.dev/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-natural-accent underline"
                >
                  L'informativa privacy di Lovable
                </a>{' '}
                spiega come li gestisce.
              </p>
              <p>Su questo sito vengono registrati:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>le pagine visitate e il sito di provenienza;</li>
                <li>il paese, il browser, il sistema operativo e il tipo di dispositivo;</li>
                <li>la durata della visita, la velocità di caricamento delle pagine e gli errori;</li>
                <li>i clic su pulsanti e link.</li>
              </ul>
              <p>
                I dati dettagliati sono conservati per 90 giorni, i riepiloghi giornalieri per
                un anno.
              </p>
              <p>
                Registriamo i clic solo dopo che hai accettato la categoria «Analitici». Se il
                tuo browser invia un segnale Global Privacy Control, non li registriamo mai. La
                tua scelta resta salvata nel browser per 6 mesi, poi ti viene chiesta di nuovo.
              </p>
              <p>
                Contiamo le statistiche di base per ogni visitatore, qualunque sia la tua scelta
                sul banner dei cookie: pagine visitate, tempo sulla pagina, velocità delle pagine
                ed errori. Questo conteggio non usa cookie e non ti identifica.
              </p>
            </>
          ),
        },
        {
          title: 'Marketing e profilazione',
          body: (
            <p>
              Al momento il sito <strong>non utilizza strumenti di marketing o di profilazione</strong>.
              La categoria è comunque presente nelle preferenze: se in futuro venissero
              aggiunti strumenti di questo tipo, resteranno disattivati finché non darai il tuo
              consenso.
            </p>
          ),
        },
        {
          title: 'Collegamenti a servizi esterni',
          body: (
            <>
              <p>
                Il sito contiene collegamenti a servizi di terze parti, che si aprono solo quando
                li selezioni:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>WhatsApp</strong> — per richiedere informazioni o una prenotazione.</li>
                <li><strong>Google Maps</strong> — per raggiungere le nostre sedi.</li>
                <li><strong>Facebook</strong> — la pagina della struttura.</li>
              </ul>
              <p>
                Una volta aperti, questi servizi trattano i dati secondo le proprie informative,
                disponibili sui rispettivi siti. Studi Medici Toscana non ha controllo diretto
                su tale trattamento.
              </p>
            </>
          ),
        },
        {
          title: 'Come gestire o revocare le preferenze',
          body: (
            <>
              <p>
                Puoi modificare o revocare la tua scelta in qualsiasi momento dal link «Gestisci
                preferenze cookie» presente in fondo a ogni pagina, oppure da qui:
              </p>
              <p>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="rounded-full border border-natural-accent bg-white px-5 py-2.5 text-sm font-semibold text-natural-accent transition-colors hover:bg-natural-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Apri le preferenze cookie
                </button>
              </p>
              <p>
                Puoi inoltre bloccare o eliminare i cookie dalle impostazioni del tuo browser
                (Chrome, Firefox, Safari, Edge).
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
