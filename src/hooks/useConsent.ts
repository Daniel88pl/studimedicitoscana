import { useEffect, useState } from "react";
import { canTrack, onConsentChange, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];

export type ConsentState = Record<Purpose, boolean>;

const NOTHING_ALLOWED: ConsentState = { analytics: false, advertising: false };

/**
 * Stato del consenso per categoria. Finché il visitatore non sceglie tutto è `false`.
 * Si aggiorna quando la scelta cambia, anche da un'altra scheda del browser.
 */
export function useConsent(): ConsentState {
  const [allowed, setAllowed] = useState<ConsentState>(NOTHING_ALLOWED);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const values = await Promise.all(PURPOSES.map((purpose) => canTrack(purpose)));
      if (!active) return;
      setAllowed({ analytics: values[0], advertising: values[1] });
    };
    void refresh();
    const unsubscribe = onConsentChange(() => void refresh());
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return allowed;
}
