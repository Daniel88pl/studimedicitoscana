import type { ReactNode } from "react";
import type { Purpose } from "@/lib/consent";
import { openCookiePreferences } from "@/lib/cookiePreferences";
import { useConsent } from "@/hooks/useConsent";

interface ConsentGateProps {
  /** Categoria di consenso richiesta dal contenuto esterno. */
  purpose: Purpose;
  /** Nome del contenuto, mostrato nel segnaposto (es. "la mappa"). */
  label: string;
  children: ReactNode;
}

/**
 * Avvolge un contenuto esterno (mappa, video, widget): i figli vengono montati,
 * e quindi caricati, solo dopo il consenso della categoria indicata.
 */
export default function ConsentGate({ purpose, label, children }: ConsentGateProps) {
  const allowed = useConsent()[purpose];
  if (allowed) return <>{children}</>;

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-natural-border bg-secondary px-6 py-10 text-center">
      <p className="max-w-sm text-sm leading-relaxed text-natural-muted">
        Per visualizzare {label} serve il tuo consenso ai cookie di questa categoria.
      </p>
      <button
        type="button"
        onClick={openCookiePreferences}
        className="rounded-full border border-natural-accent px-5 py-2.5 text-sm font-semibold text-natural-accent transition-colors hover:bg-natural-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Gestisci preferenze cookie
      </button>
    </div>
  );
}
