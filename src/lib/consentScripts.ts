import { canTrack, onConsentChange, type Purpose } from "@/lib/consent";

interface ConsentScriptOptions {
  /** Id univoco: lo stesso script non viene mai inserito due volte. */
  id: string;
  src: string;
  /** Categoria di consenso richiesta: "analytics" (Analitici) o "advertising" (Marketing). */
  purpose: Purpose;
  attributes?: Record<string, string>;
  /** Eseguito dopo il caricamento, per inizializzare lo strumento. */
  onLoad?: () => void;
  /** Eseguito quando il visitatore revoca il consenso, per fermare lo strumento. */
  onRevoke?: () => void;
}

/**
 * Carica uno script di terze parti solo con il consenso della sua categoria.
 * Senza consenso non parte alcuna richiesta; se il consenso arriva dopo, lo script
 * viene inserito in quel momento. Restituisce la funzione per smettere di ascoltare.
 *
 * Esempio:
 *   loadScriptWithConsent({
 *     id: "google-analytics",
 *     src: "https://www.googletagmanager.com/gtag/js?id=G-XXXX",
 *     purpose: "analytics",
 *   });
 */
export function loadScriptWithConsent(options: ConsentScriptOptions): () => void {
  const { id, src, purpose, attributes, onLoad, onRevoke } = options;
  let wasAllowed = false;

  const sync = async () => {
    const allowed = await canTrack(purpose);
    if (allowed && !document.getElementById(id)) {
      const script = document.createElement("script");
      script.id = id;
      script.src = src;
      script.async = true;
      for (const [name, value] of Object.entries(attributes ?? {})) script.setAttribute(name, value);
      if (onLoad) script.addEventListener("load", onLoad);
      document.head.appendChild(script);
    }
    if (!allowed && wasAllowed) onRevoke?.();
    wasAllowed = allowed;
  };

  void sync();
  return onConsentChange(() => void sync());
}
