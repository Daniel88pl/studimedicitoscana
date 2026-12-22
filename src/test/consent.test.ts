import { beforeEach, describe, expect, it } from "vitest";
import { canTrack, needsAnswer, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
const DAY_MS = 86_400_000;

function storeAnswer(purpose: Purpose, choice: "granted" | "denied", daysAgo: number) {
  localStorage.setItem(`cookie_consent_${purpose}`, JSON.stringify({ choice, at: Date.now() - daysAgo * DAY_MS }));
}

describe("consenso ai cookie", () => {
  beforeEach(() => {
    localStorage.clear();
    // Come in index.html: il consenso viene chiesto a ogni visitatore.
    (window as unknown as { consentAskEverywhere: boolean }).consentAskEverywhere = true;
  });

  it("senza una scelta nessuna categoria facoltativa è attiva e il banner va mostrato", async () => {
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(await needsAnswer(PURPOSES)).toBe(true);
  });

  it("«Rifiuta tutti» tiene tutto spento e non ripropone il banner", async () => {
    saveChoices({ analytics: "denied", advertising: "denied" });
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(await needsAnswer(PURPOSES)).toBe(false);
  });

  it("«Accetta tutti» attiva entrambe le categorie", async () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    expect(await canTrack("analytics")).toBe(true);
    expect(await canTrack("advertising")).toBe(true);
    expect(await needsAnswer(PURPOSES)).toBe(false);
  });

  it("ogni categoria segue solo il proprio interruttore", async () => {
    saveChoices({ analytics: "granted", advertising: "denied" });
    expect(await canTrack("analytics")).toBe(true);
    expect(await canTrack("advertising")).toBe(false);
  });

  it("la revoca spegne una categoria accettata in precedenza", async () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    saveChoices({ analytics: "denied", advertising: "denied" });
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
  });

  it("un consenso resta valido prima dei 6 mesi", async () => {
    storeAnswer("analytics", "granted", 182);
    storeAnswer("advertising", "granted", 182);
    expect(await canTrack("analytics")).toBe(true);
    expect(await needsAnswer(PURPOSES)).toBe(false);
  });

  it("dopo 6 mesi il consenso scade: tutto spento e banner riproposto", async () => {
    storeAnswer("analytics", "granted", 184);
    storeAnswer("advertising", "granted", 184);
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(await needsAnswer(PURPOSES)).toBe(true);
  });

  it("dopo 6 mesi anche un rifiuto viene richiesto di nuovo, restando spento", async () => {
    storeAnswer("analytics", "denied", 184);
    storeAnswer("advertising", "denied", 184);
    expect(await canTrack("analytics")).toBe(false);
    expect(await needsAnswer(PURPOSES)).toBe(true);
  });
});
