import { Link } from 'react-router-dom';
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
                Il fornitore di hosting utilizza il cookie strettamente necessario{' '}
                <strong>__cf_bm</strong>, gestito da Cloudflare per la sicurezza del sito e il
                filtraggio del traffico automatizzato. Ha una durata di 30 minuti. Maggiori
                dettagli sono nella{' '}
                <a
                  href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-natural-accent underline"
                >
                  documentazione di Cloudflare
                </a>
                .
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
                Lovable, che raccoglie questi dati per noi senza conservare gli indirizzi IP e
                senza identificare i visitatori.{' '}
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
              <p>Per ogni visita vengono registrate queste statistiche di base:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>le pagine visitate e il sito di provenienza;</li>
                <li>il paese, il browser, il sistema operativo e il tipo di dispositivo;</li>
                <li>la durata della visita, la velocità di caricamento delle pagine e gli errori.</li>
              </ul>
              <p>
                Solo dopo che hai accettato la categoria «Analitici» vengono registrati anche i
                clic su pulsanti e link. Se il tuo browser invia un segnale Global Privacy
                Control, i clic non vengono registrati anche in caso di precedente accettazione.
              </p>
              <p>
                I dati dettagliati sono conservati per 90 giorni, i riepiloghi giornalieri per
                un anno. La tua scelta resta salvata nel browser per 6 mesi, poi ti viene chiesta
                di nuovo.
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
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>WhatsApp</strong> — per richiedere informazioni o una prenotazione (
                  <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-natural-accent underline">
                    informativa privacy
                  </a>
                  ).
                </li>
                <li>
                  <strong>Google Maps</strong> — per raggiungere le nostre sedi (
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-natural-accent underline">
                    informativa privacy
                  </a>
                  ).
                </li>
                <li>
                  <strong>Facebook</strong> — la pagina della struttura (
                  <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="text-natural-accent underline">
                    informativa privacy
                  </a>
                  ).
                </li>
              </ul>
              <p>
                Una volta aperti, questi servizi trattano i dati secondo le proprie informative.
                Studi Medici Toscana non ha controllo diretto su tale trattamento.
              </p>
            </>
          ),
        },
        {
          title: 'Titolare e riferimenti',
          body: (
            <>
              <p>
                Il Titolare del trattamento è <strong>Studi Medici Toscana</strong>, con sede
                legale in Viale Antonio Gramsci 3, 56125 Pisa (PI), P.IVA 01400870471.
              </p>
              <p>
                Per informazioni sul trattamento dei dati personali e sui tuoi diritti consulta
                la <Link to="/privacy" className="text-natural-accent underline">Privacy Policy</Link>.
                Per richieste puoi scrivere a{' '}
                <a href="mailto:studimedici.giovanna.pisa@gmail.com" className="text-natural-accent underline">
                  studimedici.giovanna.pisa@gmail.com
                </a>{' '}
                (Pisa) o{' '}
                <a href="mailto:studimedicitoscana.grosseto.19@gmail.com" className="text-natural-accent underline">
                  studimedicitoscana.grosseto.19@gmail.com
                </a>{' '}
                (Grosseto).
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
