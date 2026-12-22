import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { needsAnswer, onConsentChange, saveChoices, type Purpose } from "@/lib/consent";
import { OPEN_COOKIE_PREFERENCES_EVENT } from "@/lib/cookiePreferences";
import CookiePreferencesDialog from "./CookiePreferencesDialog";

const PURPOSES: Purpose[] = ["analytics", "advertising"];

// I tre pulsanti condividono la stessa classe: stessa dimensione, colore e peso.
const BUTTON =
  "inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-natural-accent bg-white px-5 py-2.5 text-sm font-semibold text-natural-accent transition-colors hover:bg-natural-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function CookieBanner() {
  const [needsChoice, setNeedsChoice] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    const refresh = () =>
      void needsAnswer(PURPOSES).then((needed) => {
        if (active) setNeedsChoice(needed);
      });
    refresh();
    const unsubscribe = onConsentChange(refresh);
    const openDialog = () => setDialogOpen(true);
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openDialog);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openDialog);
    };
  }, []);

  const bannerVisible = needsChoice && !dialogOpen;

  // Il pannello non deve coprire la fine della pagina: la pagina guadagna in fondo
  // uno spazio pari alla sua altezza finché è visibile.
  useEffect(() => {
    const panel = panelRef.current;
    if (!bannerVisible || !panel) return;
    const applyPadding = () => {
      document.body.style.paddingBottom = `${panel.offsetHeight}px`;
    };
    applyPadding();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(applyPadding) : null;
    observer?.observe(panel);
    return () => {
      observer?.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [bannerVisible]);

  const answerAll = (choice: "granted" | "denied") => saveChoices({ analytics: choice, advertising: choice });

  return (
    <>
      {bannerVisible && (
        <section
          ref={panelRef}
          role="region"
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-natural-border bg-white shadow-[0_-8px_30px_rgba(15,30,60,0.10)]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8 lg:py-5">
            <div className="lg:flex-1">
              <h2 id="cookie-banner-title" className="font-serif text-xl text-natural-text">
                La tua privacy
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-natural-muted">
                Contiamo le visite senza identificarti. Se accetti, misuriamo anche i clic: questo
                ci aiuta a migliorare il sito. Puoi accettare, rifiutare o scegliere per categoria.
                Leggi la{" "}
                <Link to="/cookie" className="font-medium text-natural-accent underline">
                  Cookie Policy
                </Link>{" "}
                e la{" "}
                <Link to="/privacy" className="font-medium text-natural-accent underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0">
              <button type="button" className={BUTTON} onClick={() => answerAll("denied")}>
                Rifiuta tutti
              </button>
              <button type="button" className={BUTTON} onClick={() => answerAll("granted")}>
                Accetta tutti
              </button>
              <button type="button" className={BUTTON} onClick={() => setDialogOpen(true)}>
                Personalizza
              </button>
            </div>
          </div>
        </section>
      )}
      <CookiePreferencesDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
