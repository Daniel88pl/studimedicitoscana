/** Evento condiviso per riaprire la finestra delle preferenze cookie da qualsiasi punto del sito. */
export const OPEN_COOKIE_PREFERENCES_EVENT = "open-cookie-preferences";

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
}
