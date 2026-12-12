/** Data di oggi a Cesena in formato AAAA-MM-GG (confrontabile come stringa). */
export const oggiACesena = (d = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

/** "venerdì 19 dicembre" da "2026-12-19". */
export const dataEstesa = (aaaammgg: string) =>
  new Intl.DateTimeFormat("it-IT", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(
    new Date(`${aaaammgg}T12:00:00Z`),
  );

/** Un elemento con intervallo [dal, al] è visibile in questa data? */
export const nelPeriodo = (oggi: string, dal?: string, al?: string) => (!dal || dal <= oggi) && (!al || oggi <= al);

/** Scostamento di Cesena da UTC in quella data ("+01:00" d'inverno, "+02:00" d'estate). */
export const scostamentoCesena = (aaaammgg: string) => {
  const parti = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Rome", timeZoneName: "longOffset" }).formatToParts(
    new Date(`${aaaammgg}T12:00:00Z`),
  );
  const z = parti.find((p) => p.type === "timeZoneName")?.value ?? "GMT+01:00";
  return z.replace("GMT", "") || "+00:00";
};
