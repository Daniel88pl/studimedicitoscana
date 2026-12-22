import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { readChoice, saveChoices } from "@/lib/consent";

interface CookiePreferencesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BUTTON =
  "inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-natural-accent bg-white px-5 py-2.5 text-sm font-semibold text-natural-accent transition-colors hover:bg-natural-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function browserPrivacySignal(): boolean {
  return (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export default function CookiePreferencesDialog({ open, onOpenChange }: CookiePreferencesDialogProps) {
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);

  // A ogni apertura gli interruttori riflettono la scelta salvata: spenti se non c'è.
  useEffect(() => {
    if (!open) return;
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
    setPrivacySignal(browserPrivacySignal());
  }, [open]);

  const save = (choices: { analytics: boolean; advertising: boolean }) => {
    saveChoices({
      analytics: choices.analytics ? "granted" : "denied",
      advertising: choices.advertising ? "granted" : "denied",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto rounded-2xl border-natural-border p-6 sm:p-8">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-natural-text">Preferenze cookie</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-natural-muted">
            Scegli quali categorie attivare. Puoi cambiare idea in qualsiasi momento dal link
            «Gestisci preferenze cookie» in fondo a ogni pagina. Maggiori dettagli nella{" "}
            <Link to="/cookie" onClick={() => onOpenChange(false)} className="text-natural-accent underline">
              Cookie Policy
            </Link>
            .
          </DialogDescription>
        </DialogHeader>

        {privacySignal && (
          <p role="status" className="rounded-xl border border-natural-border bg-secondary px-4 py-3 text-sm text-natural-text">
            Il tuo browser invia un segnale di privacy (Global Privacy Control): lo rispettiamo e
            teniamo spente le categorie facoltative.
          </p>
        )}

        <ul className="divide-y divide-natural-border rounded-xl border border-natural-border">
          <li className="flex items-start justify-between gap-4 px-4 py-4">
            <div>
              <p className="text-[15px] font-semibold text-natural-text">Tecnici / Necessari</p>
              <p className="mt-1 text-sm leading-relaxed text-natural-muted">
                Servono al funzionamento del sito e a ricordare la tua scelta. Contiamo le visite
                senza identificarti.
              </p>
            </div>
            <span className="shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-wider text-natural-accent">
              Sempre attivi
            </span>
          </li>
          <li className="flex items-start justify-between gap-4 px-4 py-4">
            <div>
              <label htmlFor="cookie-analytics" className="text-[15px] font-semibold text-natural-text">
                Analitici / Statistiche
              </label>
              <p id="cookie-analytics-desc" className="mt-1 text-sm leading-relaxed text-natural-muted">
                Forniti da Lovable. Se li attivi misuriamo anche i clic sulle pagine, per capire
                come migliorare il sito.
              </p>
            </div>
            <Switch
              id="cookie-analytics"
              aria-describedby="cookie-analytics-desc"
              checked={analytics && !privacySignal}
              disabled={privacySignal}
              onCheckedChange={setAnalytics}
              className="mt-0.5"
            />
          </li>
          <li className="flex items-start justify-between gap-4 px-4 py-4">
            <div>
              <label htmlFor="cookie-advertising" className="text-[15px] font-semibold text-natural-text">
                Marketing / Profilazione
              </label>
              <p id="cookie-advertising-desc" className="mt-1 text-sm leading-relaxed text-natural-muted">
                Al momento il sito non usa strumenti di marketing o profilazione. Se in futuro
                venissero aggiunti, resteranno spenti senza il tuo consenso.
              </p>
            </div>
            <Switch
              id="cookie-advertising"
              aria-describedby="cookie-advertising-desc"
              checked={advertising && !privacySignal}
              disabled={privacySignal}
              onCheckedChange={setAdvertising}
              className="mt-0.5"
            />
          </li>
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" className={BUTTON} onClick={() => save({ analytics, advertising })}>
            Salva preferenze
          </button>
          <button type="button" className={BUTTON} onClick={() => save({ analytics: true, advertising: true })}>
            Accetta tutti
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
