// Akquise-CRM hinter /admin (nach dem Muster des Kursiv-Studio-Adminbereichs).
//
// WICHTIG: Dieses Repo ist oeffentlich. Kontakte, Mailtexte und Vorlagen stehen deshalb
// NIE im Code, sie werden im Adminbereich importiert und liegen nur in der Datenbank.
//
// Umgebungsvariablen in Vercel:
//   AKQUISE_SUPABASE_URL, AKQUISE_SUPABASE_KEY (Secret key), AKQUISE_ADMINS (Mailadressen, kommagetrennt)
//   CRON_SECRET (beliebiges langes Kennwort) fuer die Erinnerungsmail am Morgen, ohne sie bleibt die Mail aus
// Tabelle: supabase/akquise.sql einmal ausfuehren. Login: Benutzer in Supabase unter Authentication anlegen.
//
// Ohne diese Variablen laeuft das CRM nur lokal (npm run dev) mit Testdaten in .data/, ohne Anmeldung.
import { createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { QRCodeSVG } from "qrcode.react";
import { BROSCHUERE, fehltHtml, seiteHtml } from "./_akquise/seite.js";

type Daten = Record<string, unknown>;
type Zeile = { id: string; daten: Daten };
type Anfrage = IncomingMessage & { body?: unknown };

const URL_ = (process.env.AKQUISE_SUPABASE_URL || "").trim().replace(/\/$/, "");
const KEY = (process.env.AKQUISE_SUPABASE_KEY || "").trim();
const ADMINS = (process.env.AKQUISE_ADMINS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
const remote = Boolean(URL_ && KEY && ADMINS.length);
const COOKIE = "magicel_akquise";
const STUNDEN = 12;

const antwort = (res: ServerResponse, status: number, daten: unknown) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "no-store");
  res.setHeader("x-robots-tag", "noindex, nofollow");
  res.end(JSON.stringify(daten));
};

const istLokal = (req: Anfrage) =>
  !process.env.VERCEL &&
  /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || "") &&
  /^(127\.0\.0\.1|::1|::ffff:127\.0\.0\.1)$/.test(req.socket?.remoteAddress || "");

async function koerper(req: Anfrage): Promise<Daten> {
  if (req.body && typeof req.body === "object") return req.body as Daten;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let roh = "";
  for await (const teil of req) {
    roh += teil;
    if (roh.length > 4_000_000) throw new Error("zu groß");
  }
  return JSON.parse(roh || "{}");
}

// ---- Datenbank: Supabase per REST, lokal eine Datei ----
async function rest(methode: string, pfad: string, body?: unknown, prefer?: string): Promise<Zeile[]> {
  const r = await fetch(`${URL_}/rest/v1/${pfad}`, {
    method: methode,
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "content-type": "application/json", ...(prefer ? { Prefer: prefer } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`Datenbank ${methode} ${r.status}: ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : [];
}
const ORDNER = path.join(process.cwd(), ".data");
const datei = (t: string) => path.join(ORDNER, `${t}.json`);
const lies = (t: string): Zeile[] => (existsSync(datei(t)) ? JSON.parse(readFileSync(datei(t), "utf8")) : []);
const schreib = (t: string, z: Zeile[]) => {
  mkdirSync(ORDNER, { recursive: true });
  writeFileSync(datei(t), JSON.stringify(z));
};
const KONTAKTE = "akquise_kontakte";
const VORLAGEN = "akquise_vorlagen";

async function alle(t: string): Promise<Zeile[]> {
  if (!remote) return lies(t);
  const out: Zeile[] = [];
  for (let ab = 0; ; ab += 1000) {
    const teil = await rest("GET", `${t}?select=id,daten&order=id&limit=1000&offset=${ab}`);
    out.push(...teil);
    if (teil.length < 1000) return out;
  }
}
const idListe = (ids: string[]) => `in.(${ids.map((i) => `"${i}"`).join(",")})`;
async function einige(ids: string[]): Promise<Zeile[]> {
  if (!remote) return lies(KONTAKTE).filter((z) => ids.includes(z.id));
  const out: Zeile[] = [];
  for (let i = 0; i < ids.length; i += 150) out.push(...(await rest("GET", `${KONTAKTE}?select=id,daten&id=${encodeURIComponent(idListe(ids.slice(i, i + 150)))}`)));
  return out;
}
/** Schreibt Zeilen. nurNeue: vorhandene Eintraege bleiben unangetastet (Import). */
async function speichern(t: string, zeilen: Zeile[], nurNeue = false) {
  if (!zeilen.length) return;
  if (!remote) {
    const m = new Map(lies(t).map((z) => [z.id, z]));
    for (const z of zeilen) if (!nurNeue || !m.has(z.id)) m.set(z.id, z);
    schreib(t, [...m.values()]);
    return;
  }
  const jetzt = new Date().toISOString();
  for (let i = 0; i < zeilen.length; i += 200)
    await rest("POST", `${t}?on_conflict=id`, zeilen.slice(i, i + 200).map((z) => ({ id: z.id, daten: z.daten, geaendert: jetzt })), `resolution=${nurNeue ? "ignore" : "merge"}-duplicates,return=minimal`);
}
/** Oeffentliche Adresse der persoenlichen Seite: lesbarer Name plus Zufall, damit sie niemand erraten kann. */
const adresseNeu = (name: unknown) => {
  const lesbar = String(name || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "");
  const zufall = [...randomBytes(8)].map((x) => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join("");
  return `${lesbar || "fuer-sie"}-${zufall}`;
};
async function nachSeite(seite: string): Promise<Zeile | undefined> {
  if (!/^[a-z0-9-]{9,60}$/.test(seite)) return undefined;
  if (!remote) return lies(KONTAKTE).find((z) => z.daten.seite === seite);
  return (await rest("GET", `${KONTAKTE}?select=id,daten&daten->>seite=eq.${seite}&limit=1`))[0];
}
async function seiteZeigen(req: Anfrage, res: ServerResponse, seite: string) {
  const html = (status: number, text: string) => {
    res.statusCode = status;
    res.setHeader("content-type", "text/html; charset=utf-8");
    res.setHeader("cache-control", "no-store");
    res.setHeader("x-robots-tag", "noindex, nofollow, noarchive");
    res.end(text);
  };
  if (!remote && !istLokal(req)) return html(404, fehltHtml());
  const z = await nachSeite(seite);
  // Wer abgesagt hat oder nicht angesprochen werden soll, hat auch keine Seite mehr.
  return z && !["absage", "nicht"].includes(String(z.daten.status)) ? html(200, seiteHtml(z.daten)) : html(404, fehltHtml());
}
async function loeschen(id: string) {
  if (!remote) return schreib(KONTAKTE, lies(KONTAKTE).filter((z) => z.id !== id));
  await rest("DELETE", `${KONTAKTE}?id=eq.${encodeURIComponent(id)}`);
}

// ---- Anmeldung: Supabase Auth, danach ein signiertes Cookie, das nur der Server liest ----
const mac = (s: string) => createHmac("sha256", createHash("sha256").update(`akquise:${KEY}`).digest()).update(s).digest("base64url");
const keks = (res: ServerResponse, wert: string, alter: number) =>
  res.setHeader("set-cookie", `${COOKIE}=${wert}; Path=/api/akquise; HttpOnly; Secure; SameSite=Strict; Max-Age=${alter}`);
function angemeldet(req: Anfrage): string | null {
  if (!remote) return istLokal(req) ? "lokal" : null;
  const roh = (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(`${COOKIE}=`));
  const [teil, sig] = (roh || "").slice(COOKIE.length + 1).split(".");
  if (!teil || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(mac(teil));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const d = JSON.parse(Buffer.from(teil, "base64url").toString("utf8")) as { adm: string; exp: number };
    return d.exp > Date.now() && ADMINS.includes(d.adm) ? d.adm : null;
  } catch {
    return null;
  }
}
const versuche = new Map<string, number[]>();
function gebremst(wer: string) {
  const jetzt = Date.now(), liste = (versuche.get(wer) || []).filter((t) => jetzt - t < 15 * 60_000);
  liste.push(jetzt);
  if (versuche.size > 2000) versuche.clear();
  versuche.set(wer, liste);
  return liste.length > 8;
}
async function anmelden(req: Anfrage, res: ServerResponse, b: Daten) {
  const falsch = { ok: false, message: "E-Mail oder Passwort stimmen nicht." };
  const email = String(b.email || "").trim().toLowerCase();
  if (gebremst(String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "-")) return antwort(res, 429, { ok: false, message: "Zu viele Versuche. Bitte in 15 Minuten noch einmal." });
  if (!ADMINS.includes(email)) return antwort(res, 401, falsch);
  const r = await fetch(`${URL_}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: KEY, "content-type": "application/json" },
    body: JSON.stringify({ email, password: String(b.passwort || "") }),
    signal: AbortSignal.timeout(10000),
  });
  const d = (await r.json().catch(() => ({}))) as { access_token?: string; user?: { email?: string } };
  if (!r.ok || !d.access_token || String(d.user?.email || "").toLowerCase() !== email) return antwort(res, 401, falsch);
  const teil = Buffer.from(JSON.stringify({ adm: email, exp: Date.now() + STUNDEN * 3_600_000 })).toString("base64url");
  keks(res, `${teil}.${mac(teil)}`, STUNDEN * 3600);
  return antwort(res, 200, { ok: true });
}

// ---- Eingaben ----
const TEXTFELDER = ["name", "kurz", "ort", "art", "eignung", "person", "vorname", "ueber", "telefon", "mail", "website", "adresse", "hook", "raum", "extra", "satz", "satz_du", "ton", "vorlage", "status", "kenne", "notiz", "wieder", "entwurf", "pruefen", "anlass", "zeitpunkt", "quelle", "quelle_text", "jahre", "haus", "liste", "mail_ok"];
const ID = /^[\w-]{1,60}$/;
function sauber(p: unknown): Daten {
  const o: Daten = {};
  if (!p || typeof p !== "object") return o;
  const q = p as Daten;
  for (const f of TEXTFELDER) if (typeof q[f] === "string") o[f] = (q[f] as string).slice(0, 8000);
  if (typeof q.km === "number" || q.km === null) o.km = q.km;
  for (const f of ["listen", "auch"]) if (Array.isArray(q[f])) o[f] = (q[f] as unknown[]).map((x) => String(x).slice(0, 80)).slice(0, 50);
  return o;
}
const mitEreignis = (d: Daten, e: unknown): Daten =>
  typeof e === "string" && e.trim() ? { ...d, verlauf: [...((d.verlauf as unknown[]) || []), { am: new Date().toISOString(), text: e.trim().slice(0, 500) }].slice(-200) } : d;
const raus = (z: Zeile) => ({ ...z.daten, id: z.id });

const SEITE = "https://www.magicel.de";
const inTagen = (n: number) => new Date(Date.now() + n * 86_400_000).toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

/** Werktags frueh eine Mail an die eigenen Adressen, wer heute dran ist. Nur Vercel darf das ausloesen (CRON_SECRET), an Kontakte geht hier nie etwas. */
async function erinnern(req: Anfrage, res: ServerResponse) {
  const geheim = process.env.CRON_SECRET || "", key = process.env.RESEND_API_KEY;
  const a = Buffer.from(String(req.headers.authorization || "")), b = Buffer.from(`Bearer ${geheim}`);
  if (!geheim || a.length !== b.length || !timingSafeEqual(a, b)) return antwort(res, 401, { ok: false });
  if (!remote || !key) return antwort(res, 503, { ok: false });
  const tag = inTagen(0);
  const dran = (await alle(KONTAKTE)).map((z) => z.daten)
    .filter((d) => d.wieder && String(d.wieder) <= tag && !["absage", "nicht", "zusage"].includes(String(d.status)))
    .sort((x, y) => String(x.wieder).localeCompare(String(y.wieder)));
  if (!dran.length) return antwort(res, 200, { ok: true, n: 0 });
  const was: Record<string, string> = { angeschrieben: "nachhaken", angerufen: "noch einmal anrufen", termin: "Termin" };
  const liste = dran.slice(0, 30).map((d) => `- ${d.name}${d.ort ? `, ${d.ort}` : ""}: ${was[String(d.status)] || "melden"}${d.telefon ? `, ${d.telefon}` : ""}`);
  if (dran.length > 30) liste.push(`und ${dran.length - 30} weitere`);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "content-type": "application/json", "Idempotency-Key": `akquise-heute-${tag}` },
    body: JSON.stringify({ from: "Akquise <el@magicel.de>", to: ADMINS, subject: `Heute dran: ${dran.length} ${dran.length === 1 ? "Kontakt" : "Kontakte"}`, text: `Guten Morgen,\n\nheute sind dran:\n\n${liste.join("\n")}\n\n${SEITE}/admin` }),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) console.error("akquise erinnern", r.status, (await r.text()).slice(0, 200));
  return antwort(res, r.ok ? 200 : 502, { ok: r.ok, n: dran.length });
}
/** Eine Mail an einen Kontakt, und nur, wenn sie erlaubt ist. Der Sammelversand im Adminbereich ruft das nacheinander auf. test: geht nur an die eigene Adresse. */
async function senden(res: ServerResponse, b: Daten, ich: string) {
  const test = b.test === true, sammel = b.sammel === true;
  const nein = (status: number, message: string) => antwort(res, status, { ok: false, message });
  const key = process.env.RESEND_API_KEY;
  if (!remote || !key) return nein(503, "Der Versand geht erst, wenn das CRM live ist.");
  const z = (await einige([String(b.id || "")]))[0];
  if (!z) return nein(404, "Kontakt nicht gefunden.");
  const d = z.daten, an = test ? ich : String(d.mail || "").trim(), betreff = (test ? "Test: " : "") + String(b.betreff || "").replace(/\s+/g, " ").trim().slice(0, 200), text = String(b.text || "").trim().slice(0, 12000);
  if (!/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(an)) return nein(400, "Die Mailadresse fehlt oder stimmt nicht.");
  if (!test && ["absage", "nicht"].includes(String(d.status))) return nein(403, "Dieser Kontakt soll nicht angeschrieben werden.");
  if (!test && d.mail_ok !== "ja" && !["du", "sie"].includes(String(d.kenne))) return nein(403, "Hier ist die Mail noch nicht erlaubt.");
  if (!betreff || !text || /\{\w+\}/.test(betreff + text)) return nein(400, "Betreff oder Text ist noch nicht fertig.");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    // Gleicher Inhalt an dieselbe Adresse geht innerhalb von 24 Stunden nur einmal raus.
    headers: { Authorization: `Bearer ${key}`, "content-type": "application/json", "Idempotency-Key": `akquise-${createHash("sha256").update(JSON.stringify([an, betreff, text])).digest("hex").slice(0, 48)}` },
    body: JSON.stringify({
      from: "Emilian Leber <el@magicel.de>", to: [an], ...(test || sammel ? {} : { bcc: ["el@magicel.de"] }), reply_to: "el@magicel.de", subject: betreff, text,
      attachments: [{ filename: "Emilian-Leber-Leistungen-2027.pdf", path: SEITE + BROSCHUERE }],
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) {
    console.error("akquise senden", r.status, (await r.text()).slice(0, 200));
    if (r.status === 429) return antwort(res, 429, { ok: false, halt: true, message: "Das Versandlimit ist erreicht. Bitte später weitermachen." });
    return nein(502, "Die Mail ging nicht raus. Bitte später noch einmal versuchen.");
  }
  if (test) return antwort(res, 200, { ok: true, an });
  // Nach der ersten Mail in 10 Tagen, nach dem ersten Nachhaken in 21 Tagen, danach ruht der Kontakt.
  const gehakt = ((d.verlauf as { text?: string }[]) || []).some((v) => /^Nachgehakt/.test(String(v?.text)));
  const wieder = b.art !== "nach" ? inTagen(10) : gehakt ? "" : inTagen(21);
  const neu: Zeile = { id: z.id, daten: mitEreignis({ ...d, status: "angeschrieben", wieder }, b.art === "nach" ? "Nachgehakt, Mail mit PDF verschickt" : "Mail mit PDF verschickt") };
  await speichern(KONTAKTE, [neu]);
  return antwort(res, 200, { ok: true, kontakt: raus(neu) });
}

export default async function handler(req: Anfrage, res: ServerResponse) {
  try {
    if (req.method === "GET") {
      const q = new URL(req.url || "/", "http://x").searchParams, seite = q.get("seite");
      if (q.has("erinnern")) return await erinnern(req, res);
      if (seite !== null) return await seiteZeigen(req, res, seite);
    }
    if (req.method !== "POST") return antwort(res, 405, { ok: false, message: "Nur POST." });
    const herkunft = req.headers.origin;
    if (herkunft && new URL(herkunft).host !== req.headers.host) return antwort(res, 403, { ok: false, message: "Falsche Herkunft." });
    const b = await koerper(req);
    const a = String(b.a || "");

    if (!remote && !istLokal(req)) return antwort(res, 503, { ok: false, einrichten: true, message: "Die Datenbank ist noch nicht verbunden." });
    if (a === "anmelden" && remote) return await anmelden(req, res, b);
    if (!angemeldet(req)) return antwort(res, 401, { ok: false, anmelden: true });
    if (a === "abmelden") {
      keks(res, "", 0);
      return antwort(res, 200, { ok: true });
    }
    if (a === "alles") {
      const [k, v] = await Promise.all([alle(KONTAKTE), alle(VORLAGEN)]);
      return antwort(res, 200, { ok: true, lokal: !remote, kontakte: k.map(raus), vorlagen: Object.fromEntries(v.map((z) => [z.id, z.daten])) });
    }
    if (a === "aendern") {
      const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).filter((i) => ID.test(i)).slice(0, 1000);
      const patch = sauber(b.patch);
      const dazu = typeof b.liste_dazu === "string" ? b.liste_dazu.trim().slice(0, 80) : "";
      const weg = typeof b.liste_weg === "string" ? b.liste_weg : "";
      const neu = (await einige(ids)).map((z) => {
        let d = mitEreignis({ ...z.daten, ...patch }, b.ereignis);
        const l = ((d.listen as string[]) || []).filter((x) => x !== weg);
        d = { ...d, listen: dazu && !l.includes(dazu) ? [...l, dazu] : l };
        return { id: z.id, daten: d };
      });
      await speichern(KONTAKTE, neu);
      return antwort(res, 200, { ok: true, kontakte: neu.map(raus) });
    }
    if (a === "qr" && Array.isArray(b.ids)) {
      const z = await einige(b.ids.map(String).filter((i) => ID.test(i)).slice(0, 50));
      return antwort(res, 200, { ok: true, svg: Object.fromEntries(z.filter((x) => x.daten.seite).map((x) => [x.id, renderToStaticMarkup(createElement(QRCodeSVG, { value: `${SEITE}/fuer/${x.daten.seite}`, size: 256 }))])) });
    }
    if (a === "qr") {
      const z = (await einige([String(b.id || "")]))[0];
      if (!z?.daten.seite) return antwort(res, 404, { ok: false, message: "Keine Seite vorhanden." });
      return antwort(res, 200, { ok: true, svg: renderToStaticMarkup(createElement(QRCodeSVG, { value: `${SEITE}/fuer/${z.daten.seite}`, size: 256 })) });
    }
    if (a === "senden") return await senden(res, b, angemeldet(req) || "");
    if (a === "neu") {
      const d = sauber(b.kontakt);
      if (!String(d.name || "").trim()) return antwort(res, 400, { ok: false, message: "Bitte einen Namen eintragen." });
      const z: Zeile = { id: `N-${randomUUID().slice(0, 8)}`, daten: mitEreignis({ status: "offen", kenne: "", listen: [], ...d, seite: adresseNeu(d.kurz || d.name) }, "Von Hand angelegt") };
      await speichern(KONTAKTE, [z]);
      return antwort(res, 200, { ok: true, kontakt: raus(z) });
    }
    if (a === "loeschen") {
      if (!ID.test(String(b.id))) return antwort(res, 400, { ok: false, message: "Unbekannter Kontakt." });
      await loeschen(String(b.id));
      return antwort(res, 200, { ok: true });
    }
    if (a === "vorlage") {
      const id = String(b.id || "");
      const d = b.daten as Daten;
      if (!ID.test(id) || !d || typeof d !== "object") return antwort(res, 400, { ok: false, message: "Vorlage fehlt." });
      await speichern(VORLAGEN, [{ id, daten: Object.fromEntries(Object.entries(d).filter(([, w]) => typeof w === "string").map(([k, w]) => [k, String(w).slice(0, 12000)])) }]);
      return antwort(res, 200, { ok: true });
    }
    if (a === "import") {
      const k = (Array.isArray(b.kontakte) ? (b.kontakte as Daten[]) : []).filter((x) => x && ID.test(String(x.id)) && x.name).slice(0, 500);
      await speichern(KONTAKTE, k.map((x) => ({ id: String(x.id), daten: { verlauf: [], ...sauber(x), seite: typeof x.seite === "string" && /^[a-z0-9-]{9,60}$/.test(x.seite) ? x.seite : adresseNeu(x.kurz || x.name) } })), true);
      const v = b.vorlagen && typeof b.vorlagen === "object" ? Object.entries(b.vorlagen as Record<string, Daten>).filter(([i]) => ID.test(i)) : [];
      await speichern(VORLAGEN, v.map(([id, daten]) => ({ id, daten })), b.vorlagen_neu !== true);
      return antwort(res, 200, { ok: true, n: k.length });
    }
    return antwort(res, 400, { ok: false, message: "Unbekannte Aktion." });
  } catch (e) {
    console.error("akquise", (e as Error).message);
    return antwort(res, 500, { ok: false, message: "Das hat nicht geklappt. Bitte noch einmal versuchen." });
  }
}
