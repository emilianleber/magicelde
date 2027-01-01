/* Akquise-CRM. Keine Kontaktdaten in dieser Datei: alles kommt nach der Anmeldung aus /api/akquise. */
(() => {
  "use strict";
  const STATUS = [["offen", "Offen"], ["angeschrieben", "Angeschrieben"], ["angerufen", "Angerufen"], ["termin", "Termin steht"], ["zusage", "Zusage"], ["absage", "Absage"], ["nicht", "Nicht ansprechen"]];
  const LISTEN = [["restaurant", "Restaurants"], ["empfehler", "Empfehler"], ["anlass", "Anlässe"], ["kunde", "Veranstalter"]];
  const KENNE = [["", "Noch nicht angegeben"], ["nein", "Kenne ich nicht"], ["sie", "Kenne ich, per Sie"], ["du", "Kenne ich, per Du"]];
  const ABSENDER = "Emilian Leber · +49 155 63744696 · el@magicel.de · magicel.de";
  const name = (liste, id) => (liste.find(([k]) => k === id) || ["", id])[1];
  const $ = (s, w = document) => w.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const heute = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const datum = (s) => (s ? new Date(s.length === 10 ? `${s}T12:00` : s).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "");
  const faellig = (k) => Boolean(k.wieder && k.wieder <= heute() && !["absage", "nicht", "zusage"].includes(k.status));
  const gehakt = (k) => (k.verlauf || []).filter((v) => /^Nachgehakt/.test(v.text)).length;
  const app = $("#app");
  let K = [], V = {}, lokal = false, ansicht = "restaurant", eigene = "", zeige = 60, offen = null, reiter = "mail", markiert = new Set(), vorlageId = "restaurant1";
  let F = { q: "", status: "", eignung: "", km: "", mail: "", sort: "" }, versand = null;
  const AMSTUECK = 50;

  async function api(a, daten = {}) {
    let r, d;
    try {
      r = await fetch("/api/akquise", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ a, ...daten }) });
      d = await r.json();
    } catch { melde("Keine Verbindung. Bitte noch einmal versuchen."); throw new Error("netz"); }
    if (d.anmelden) { anmeldeseite(); throw new Error("anmelden"); }
    if (!d.ok) { const e = new Error(d.message); e.daten = d; if (!d.einrichten) melde(d.message || "Das hat nicht geklappt."); throw e; }
    return d;
  }
  let t1;
  function melde(s) { const m = $("#meldung"); m.textContent = s; m.classList.add("da"); clearTimeout(t1); t1 = setTimeout(() => m.classList.remove("da"), 3200); }

  // ---- Texte ----
  const vorname = (k) => {
    if (k.vorname) return k.vorname;
    const p = (k.person || "").split(/\s*[,&]\s*/)[0].replace(/^(Dr\.|Prof\.)\s*/g, "");
    if (!p || /^Familie|\b\w\./.test(p)) return "";
    const zwei = p.match(/^(\S+) und (\S+)/);
    return zwei ? `${zwei[1]} und ${zwei[2]}` : p.split(" ")[0];
  };
  const HEFT = "/fuer/Emilian-Leber-Leistungen-2027.pdf";
  const seite = (k, hier) => (k.seite ? `${hier ? location.origin : "https://www.magicel.de"}/fuer/${k.seite}` : "https://www.magicel.de");
  const perDu = (k) => k.kenne === "du" || (k.ton === "du" && !["sie"].includes(k.kenne));
  function setze(text, k) {
    const ding = k.haus || "Haus", kennt = k.kenne === "du", v = vorname(k);
    const person = (k.person || "").replace(/\s*,\s*/g, ", ").replace(/, ([^,]+)$/, " und $1");
    const w = {
      anrede: person ? `Grüß Gott ${person},` : "Grüß Gott,",
      anrede_du: v && (kennt || !/ und /.test(v)) ? `Hallo ${v},` : "Hallo zusammen,",
      vorname: v || "zusammen",
      bezug: k.ueber ? `von Ihnen hat mir ${k.ueber} erzählt.` : k.kenne === "sie" ? "wir sind uns schon einmal begegnet." : "wir kennen uns noch nicht.",
      wer: kennt ? "ich wollte mich schon länger bei dir melden." : k.ueber ? `von euch hat mir ${k.ueber} erzählt. Ich bin Emilian Leber, Zauberer aus Regensburg.` : "wir kennen uns noch nicht. Ich bin Emilian Leber, Zauberer aus Regensburg.",
      gruss: kennt ? "Emilian" : "Emilian Leber\n+49 155 63744696",
      aus: k.ort === "Regensburg" ? "hier aus Regensburg" : "aus Regensburg",
      kurz: k.kurz || k.name, ort: k.ort,
      dem_haus: `Ihrem ${ding}`, des_hauses: `Ihres ${ding}${ding.endsWith("s") ? "es" : "s"}`, dem_haus_nom: `Ihr ${ding}`,
      jahre: k.jahre ? `${k.jahre} Jahre ${k.kurz}` : k.kurz, jahre_kurz: k.jahre ? `${k.jahre} Jahren` : "Jahren",
      satz: k.satz || "", satz_du: k.satz_du || "", link: seite(k),
    };
    if (!k.ort) text = text.replace(/ (bei Ihnen in|nach|in) \{ort\}/g, (m) => (m.includes("Ihnen") ? " bei Ihnen" : ""));
    return text.replace(/\{(\w+)\}/g, (m, n) => (n in w ? w[n] : m)).replace(/[ \t]+\n/g, "\n").replace(/^ +/gm, "").replace(/ {2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim()
      .replace(/^((?:Grüß Gott|Hallo)[^\n]*,\n\n)(?!Ihr|Sie\b)(\p{Lu})/u, (m, a, b) => a + b.toLowerCase());
  }
  function entwurf(k, art = "mail") {
    const v = V[k.vorlage];
    if (!v) return { b: "", t: "" };
    const du = perDu(k);
    if (art === "mail") {
      if (k.entwurf) try { return JSON.parse(k.entwurf); } catch { /* unlesbar: Vorlage nehmen */ }
      return { b: setze(du ? v.betreff_du : v.betreff, k), t: setze(du ? v.du : v.sie, k) };
    }
    if (art === "nach") { const e = entwurf(k); return { b: `Noch einmal: ${e.b}`, t: setze(du ? v.nach_du : v.nach, k) }; }
    if (art === "anruf") return { b: "", t: setze(v.anruf, k) };
    if (art === "whatsapp") return { b: "", t: setze(v.whatsapp, k) };
    const konzept = V._konzept || {};
    return { b: "", t: setze(konzept[k.liste] || konzept.restaurant || "", k) };
  }

  // ---- Auswahl ----
  const darfMail = (k) => k.mail_ok === "ja" || k.kenne === "du" || k.kenne === "sie";
  /** Warum ein Kontakt beim Sammelversand ausgelassen wird. Leer heisst: kann raus. */
  function hindernis(k, art, e) {
    if (!/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(k.mail || "")) return "Mailadresse fehlt";
    if (k.status === "absage" || k.status === "nicht") return "Soll nicht angeschrieben werden";
    if (k.status === "zusage" || k.status === "termin") return "Ihr seid schon im Gespräch";
    if (k.status === "angeschrieben" && !faellig(k)) return k.wieder ? `Schon angeschrieben, wieder dran am ${datum(k.wieder)}` : "Schon angeschrieben";
    if (art === "nach" && gehakt(k) >= 2) return "Schon zweimal nachgehakt";
    const m = k.mail.toLowerCase(), doppelt = K.find((x) => x.id !== k.id && x.status !== "offen" && ((x.mail || "").toLowerCase() === m || (k.auch || []).includes(x.id)));
    if (doppelt && art === "mail") return `Schon Kontakt unter „${doppelt.name}“`;
    if (art === "mail" && !k.entwurf && !(perDu(k) ? k.satz_du || k.satz : k.satz)) return "Eigener Satz fehlt";
    if (!e.b || !e.t || /\{\w+\}/.test(e.b + e.t)) return "Text ist noch nicht fertig";
    return "";
  }
  function versandPlan(ids) {
    const gut = [], aus = [], schon = new Set();
    for (const id of ids) {
      const k = einer(id);
      if (!k) continue;
      const art = k.status === "angeschrieben" ? "nach" : "mail", e = entwurf(k, art), m = (k.mail || "").toLowerCase();
      const grund = hindernis(k, art, e) || (schon.has(m) || (k.auch || []).some((x) => gut.some((g) => g.k.id === x)) ? "Steht doppelt in der Auswahl" : "");
      if (grund) { aus.push({ k, grund }); continue; }
      schon.add(m);
      gut.push({ k, art, b: e.b, t: `${e.t}\n\n${perDu(k) ? "Wenn du keine Mails von mir möchtest, genügt eine kurze Antwort." : "Wenn Sie keine Mails von mir möchten, genügt eine kurze Antwort."}` });
    }
    return { gut, aus };
  }
  const imBlick = (k) => {
    if (ansicht === "heute") return faellig(k);
    if (ansicht === "satz") return !k.satz && !k.satz_du;
    if (ansicht === "bekannt") return k.kenne === "du" || k.kenne === "sie";
    if (ansicht === "eigene") return (k.listen || []).includes(eigene);
    return k.liste === ansicht;
  };
  function treffer() {
    const q = F.q.toLowerCase().trim();
    const l = K.filter((k) => imBlick(k) && (!F.status || (F.status === "aktiv" ? ["angeschrieben", "angerufen", "termin"].includes(k.status) : k.status === F.status)) &&
      (!F.eignung || (k.liste === "anlass" ? k.art : k.eignung) === F.eignung) && (!F.km || (k.km != null && k.km <= +F.km)) && (!F.mail || (F.mail === "ja" ? darfMail(k) : F.mail === "offen" ? k.mail && !darfMail(k) : !k.mail)) &&
      (!q || [k.name, k.ort, k.person, k.art, k.hook, k.notiz, k.anlass, k.mail, k.zeitpunkt].join(" ").toLowerCase().includes(q)));
    const nach = { name: (a, b) => a.name.localeCompare(b.name, "de"), km: (a, b) => (a.km ?? 999) - (b.km ?? 999), wieder: (a, b) => (a.wieder || "9").localeCompare(b.wieder || "9") };
    const gut = (k) => k.eignung || "B";
    return l.sort(nach[F.sort] || (ansicht === "heute" ? nach.wieder : (a, b) => gut(a).localeCompare(gut(b)) || nach.km(a, b)));
  }
  const eigeneListen = () => [...new Set(K.flatMap((k) => k.listen || []))].sort((a, b) => a.localeCompare(b, "de"));
  const opt = (l, w) => l.map(([v, n]) => `<option value="${esc(v)}"${v === w ? " selected" : ""}>${esc(n)}</option>`).join("");

  // ---- Ansichten ----
  function zeichne() {
    const zahl = (a, e) => { const x = ansicht, y = eigene; ansicht = a; eigene = e || ""; const n = K.filter(imBlick).length; ansicht = x; eigene = y; return n; };
    const kn = (a, t, e = "") => `<button data-ansicht="${a}" data-eigene="${esc(e)}" aria-current="${ansicht === a && eigene === e}"><span>${esc(t)}</span><span>${zahl(a, e)}</span></button>`;
    const el = eigeneListen(), dran = K.filter(faellig).length;
    document.title = `${dran ? `(${dran}) ` : ""}Akquise`;
    app.innerHTML = `<div class="rahmen"><nav class="seite" aria-label="Listen"><div class="marke">Akquise</div>
      ${kn("heute", "Heute dran")}${LISTEN.map(([i, n]) => kn(i, n)).join("")}${kn("bekannt", "Kenne ich")}${kn("satz", "Satz fehlt")}
      ${el.length ? `<div class="titel">Eigene Listen</div>${el.map((e) => kn("eigene", e, e)).join("")}` : ""}
      <div class="unten"><button data-ansicht="vorlagen" aria-current="${ansicht === "vorlagen"}"><span>Vorlagen</span><span></span></button>
      <button data-ansicht="daten" aria-current="${ansicht === "daten"}"><span>Import und Export</span><span></span></button>
      ${lokal ? "" : `<button data-tun="abmelden"><span>Abmelden</span><span></span></button>`}</div></nav>
      <main class="inhalt" id="inhalt"></main></div><div id="lade"></div>`;
    if (ansicht === "vorlagen") return vorlagenseite();
    if (ansicht === "daten" || !K.length) return datenseite();
    const titel = { heute: "Heute dran", bekannt: "Kenne ich", satz: "Satz fehlt", eigene }[ansicht] || name(LISTEN, ansicht);
    const wahl = ansicht === "anlass" ? [["", "Jeder Anlass"], ["Eröffnung", "Eröffnung"], ["Richtfest", "Richtfest"], ["Jubiläum", "Jubiläum"]] : [["", "Jede Eignung"], ["A", "A, passt sehr gut"], ["B", "B, passt"], ["C", "C, eher nicht"]];
    $("#inhalt").innerHTML = `<div class="kopf"><div><h1>${esc(titel)}</h1><p class="leise" id="stand"></p></div><button class="kn voll" data-tun="neu">Kontakt anlegen</button></div>
      <div class="filter"><input type="search" data-f="q" aria-label="Suchen" placeholder="Name, Ort, Notiz suchen" value="${esc(F.q)}">
      <select data-f="status" aria-label="Status">${opt([["", "Jeder Status"], ["aktiv", "In Arbeit"], ...STATUS], F.status)}</select>
      <select data-f="eignung" aria-label="${ansicht === "anlass" ? "Anlass" : "Eignung"}">${opt(wahl, F.eignung)}</select>
      <select data-f="km" aria-label="Entfernung">${opt([["", "Jede Entfernung"], ["10", "bis 10 km"], ["30", "bis 30 km"], ["60", "bis 60 km"], ["100", "bis 100 km"]], F.km)}</select>
      <select data-f="mail" aria-label="Mail">${opt([["", "Mail: alle"], ["ja", "Mail erlaubt"], ["offen", "Noch nicht gefragt"], ["ohne", "Ohne Mailadresse"]], F.mail)}</select>
      <select data-f="sort" aria-label="Sortierung">${opt([["", "Beste zuerst"], ["km", "Nächste zuerst"], ["name", "Nach Name"], ["wieder", "Nach Termin"]], F.sort)}</select></div>
      <div id="sammel"></div><div class="liste" id="liste"></div>`;
    listeZeigen();
    if (versand) return versandZeigen();
    if (offen) schubladeZeigen();
  }
  function listeZeigen() {
    const l = treffer();
    $("#stand").textContent = `${l.length} ${l.length === 1 ? "Kontakt" : "Kontakte"}, davon ${l.filter((k) => k.status === "offen").length} noch offen`;
    $("#liste").innerHTML = l.length ? l.slice(0, zeige).map((k) => `<div class="zeile${offen === k.id ? " offen" : ""}" data-id="${k.id}">
      <input type="checkbox" data-mark="${k.id}" aria-label="${esc(k.name)} auswählen"${markiert.has(k.id) ? " checked" : ""}>
      <button data-auf="${k.id}"><span class="n"><b>${esc(k.name)}</b><small>${esc([k.ort, k.liste === "anlass" ? k.anlass : k.art].filter(Boolean).join(", "))}</small></span>
      <span class="n p"><small>${esc(k.liste === "anlass" ? k.zeitpunkt : k.person || "")}</small></span>
      <span class="z">${k.km != null ? `${k.km} km` : ""}</span>
      <span class="n hk"><small class="${k.wieder && k.wieder <= heute() ? "faellig" : ""}">${esc(k.wieder ? `Dran am ${datum(k.wieder)}` : k.notiz || k.hook || "")}</small></span></button>
      <select data-status="${k.id}" data-s="${esc(k.status)}" aria-label="Status von ${esc(k.name)}">${opt(STATUS, k.status)}</select></div>`).join("") +
      (l.length > zeige ? `<div class="mehr"><button class="kn" data-tun="mehr">Weitere ${Math.min(60, l.length - zeige)} zeigen</button></div>` : "")
      : `<div class="leer"><h3>${ansicht === "heute" ? "Heute steht nichts an" : "Nichts gefunden"}</h3><p class="leise">${ansicht === "heute" ? "Sobald du bei einem Kontakt ein Datum einträgst, taucht er hier auf." : "Nimm einen Filter heraus oder suche nach etwas anderem."}</p></div>`;
    sammelZeigen();
  }
  function sammelZeigen() {
    $("#sammel").innerHTML = markiert.size ? `<div class="sammel"><b>${markiert.size} ausgewählt</b>
      <button class="kn gelb" data-tun="sammelmail">Mails senden</button><button class="kn" style="color:#111" data-tun="sammelbrief">Briefe drucken</button>
      <select data-sammel="status" aria-label="Status für alle setzen"><option value="">Status setzen</option>${opt(STATUS, "-")}</select>
      <select data-sammel="liste" aria-label="Zu einer Liste hinzufügen"><option value="">Zu Liste hinzufügen</option>${opt(eigeneListen().map((e) => [e, e]), "-")}<option value="+neu">Neue Liste</option></select>
      ${ansicht === "eigene" ? `<button class="kn" style="color:#111" data-tun="ausliste">Aus dieser Liste nehmen</button>` : ""}
      ${treffer().every((k) => markiert.has(k.id)) ? "" : `<button class="kn" style="color:#111" data-tun="alle">Alle ${treffer().length} auswählen</button>`}<button class="kn" style="color:#111" data-tun="keine">Aufheben</button></div>` : treffer().length ? `<div class="auswahl"><button class="kn" data-tun="alle">Alle ${treffer().length} auswählen</button></div>` : "";
  }
  const einer = (id) => K.find((k) => k.id === id);
  async function aendern(ids, patch, mehr = {}) {
    const d = await api("aendern", { ids, patch, ...mehr });
    const neu = new Map(d.kontakte.map((k) => [k.id, k]));
    K = K.map((k) => neu.get(k.id) || k);
  }

  function schubladeZeigen() {
    const k = einer(offen);
    if (!k) { offen = null; $("#lade").innerHTML = ""; return; }
    const alt = $(".schub"), oben = alt ? alt.scrollTop : 0;
    const e = entwurf(k, reiter), bearbeitbar = reiter === "mail", fremd = !["du", "sie"].includes(k.kenne) && k.mail_ok !== "ja";
    const auch = (k.auch || []).map(einer).filter(Boolean);
    const web = /^https?:\/\//.test(k.website || "") ? k.website : k.website ? `https://${k.website}` : "";
    const sicher = (u) => (/^https?:\/\//i.test(u || "") ? esc(u) : "");
    const f = (t, w) => (w ? `<dt>${t}</dt><dd>${w}</dd>` : "");
    const brauchtSatz = perDu(k) && k.satz && !k.satz_du;
    $("#lade").innerHTML = `<div class="schatten" data-tun="zu"></div><aside class="schub" role="dialog" aria-modal="true" aria-label="${esc(k.name)}" tabindex="-1">
      <div class="oben"><div><h2>${esc(k.name)}</h2><span class="leise">${esc([k.ort, k.km != null ? `${k.km} km` : "", k.art, k.eignung ? `Eignung ${k.eignung}` : ""].filter(Boolean).join(", "))}</span></div><button class="kn" data-tun="zu">Schließen</button></div>
      <dl class="fakten">${f("Anlass", esc([k.anlass, k.zeitpunkt].filter(Boolean).join(", ")))}${f("Person", esc(k.person))}${f("Telefon", k.telefon ? `<a href="tel:${esc(k.telefon.replace(/[^+\d]/g, ""))}">${esc(k.telefon)}</a>` : "")}${f("Mail", esc(k.mail))}${f("Adresse", esc(k.adresse))}${f("Website", sicher(web) ? `<a href="${sicher(web)}" target="_blank" rel="noopener noreferrer">${esc(k.website)}</a>` : "")}${f("Quelle", sicher(k.quelle) ? `<a href="${sicher(k.quelle)}" target="_blank" rel="noopener noreferrer">Bericht ansehen</a>` : "")}${f("Raum", esc(k.raum))}${f("Gut zu wissen", esc([k.hook, k.extra].filter(Boolean).join(". ")))}</dl>
      ${k.pruefen ? `<p class="hinweis">${esc(k.pruefen)}</p>` : ""}
      ${auch.length ? `<p class="hinweis"><span>Steht auch unter ${auch.map((a) => `<button data-auf="${a.id}" style="text-decoration:underline">${esc(a.name)} (${esc(name(LISTEN, a.liste))})</button>`).join(", ")}. Bitte nur einmal ansprechen.</span></p>` : ""}
      <div class="block zwei"><label>Kenne ich<select data-feld="kenne">${opt(KENNE, k.kenne || "")}</select></label><label>Empfohlen von<input type="text" data-feld="ueber" value="${esc(k.ueber)}" placeholder="Name, falls dich jemand empfiehlt"></label>
      <label>Status<select data-feld="status">${opt(STATUS, k.status)}</select></label><label>Wieder melden am<input type="date" data-feld="wieder" value="${esc(k.wieder)}"></label></div>
      <div class="block"><div class="reiter" role="tablist">${[["mail", "Mail"], ["nach", "Nachhaken"], ["anruf", "Anruf"], ["whatsapp", "WhatsApp"], ...(["empfehler", "kunde"].includes(k.liste) ? [] : [["konzept", "Konzept"]])].map(([i, n]) => `<button role="tab" data-reiter="${i}" aria-selected="${reiter === i}">${n}</button>`).join("")}</div>
      <div class="brief">${bearbeitbar ? `<input class="b" type="text" id="betreff" aria-label="Betreff" value="${esc(e.b)}"><textarea id="text" aria-label="Mailtext">${esc(e.t)}</textarea>` : `${e.b ? `<p class="b">${esc(e.b)}</p>` : ""}<p class="lies">${esc(e.t)}</p>`}</div>
      ${bearbeitbar && !(perDu(k) ? k.satz_du : k.satz) && !brauchtSatz ? `<p class="hinweis">Hier fehlt noch ein eigener Satz. Ohne ihn klingt die Mail wie an jeden. Trag ihn unten unter „Dein Satz“ ein.</p>` : ""}
      ${bearbeitbar && brauchtSatz ? `<p class="hinweis">Der eigene Satz ist per Sie geschrieben und fehlt deshalb in der Du-Fassung. Unten kannst du einen ergänzen.</p>` : ""}
      ${reiter === "mail" || reiter === "nach" ? (fremd ? `<p class="hinweis">Ohne Erlaubnis bitte nicht mailen, auch eine Kooperationsanfrage kann abgemahnt werden. Brief, Besuch oder Anruf sind der sichere Weg.</p>` : "") : ""}
      <div class="tun">${knoepfe(k, fremd)}</div>
      <div class="tun"><a class="kn" href="${esc(seite(k, true))}" target="_blank" rel="noopener">Persönliche Seite ansehen</a><button class="kn" data-tun="link">Link kopieren</button><a class="kn" href="${HEFT}" download>PDF herunterladen</a></div>
      ${bearbeitbar ? `<label class="haken"><input type="checkbox" data-mailok ${k.mail_ok === "ja" ? "checked" : ""}>Mail ist erlaubt (am Telefon oder persönlich gefragt)</label>` : ""}</div>
      <div class="block form"><label>Dein Satz ${perDu(k) ? "(per Du)" : "(per Sie)"}<textarea data-feld="${perDu(k) ? "satz_du" : "satz"}" style="min-height:84px">${esc(perDu(k) ? k.satz_du : k.satz)}</textarea></label>
      <label>Notizen<textarea data-feld="notiz" style="min-height:110px" placeholder="Was wurde besprochen?">${esc(k.notiz)}</textarea></label></div>
      <div class="block"><h3>Listen</h3><div class="marken" style="margin-top:8px">${(k.listen || []).map((l) => `<button data-listeweg="${esc(l)}" title="Aus der Liste nehmen">${esc(l)} ×</button>`).join("")}<button data-tun="listedazu">Zu Liste hinzufügen</button></div></div>
      <details class="block"><summary><b>Kontaktdaten bearbeiten</b></summary><div class="zwei" style="margin-top:14px">${[["name", "Name"], ["kurz", "Name im Text"], ["person", "Person"], ["vorname", "Vorname für die Anrede"], ["telefon", "Telefon"], ["mail", "Mail"], ["adresse", "Adresse"], ["website", "Website"], ["ort", "Ort"]].map(([i, n]) => `<label>${n}<input type="text" data-feld="${i}" value="${esc(k[i])}"></label>`).join("")}<label>Vorlage<select data-feld="vorlage">${opt(Object.entries(V).filter(([i]) => i[0] !== "_").map(([i, v]) => [i, v.titel || i]), k.vorlage)}</select></label></div>
      <div class="tun"><button class="kn" data-tun="loeschen">Kontakt löschen</button></div></details>
      <div class="block"><h3>Verlauf</h3><ul class="verlauf">${(k.verlauf || []).slice().reverse().map((v) => `<li><span class="leise">${datum(v.am)}</span><span>${esc(v.text)}</span></li>`).join("") || `<li style="display:block" class="leise">Noch nichts passiert.</li>`}</ul></div></aside>`;
    const s = $(".schub");
    if (alt) { s.style.transition = "none"; s.scrollTop = oben; } else s.focus({ preventScroll: true });
  }
  // ---- Sammelversand: einmal pruefen, dann gehen die Mails einzeln nacheinander raus ----
  const dranJetzt = () => versand.gut.filter((g) => !versand.weg.has(g.k.id) && (versand.ja || darfMail(g.k))).slice(0, AMSTUECK);
  function versandZeigen() {
    const v = versand, alt = $(".schub"), oben = alt ? alt.scrollTop : 0, auf = [...document.querySelectorAll(".post details[open]")].map((x) => x.dataset.id);
    const da = v.gut.filter((g) => !v.weg.has(g.k.id)), fragen = da.filter((g) => !darfMail(g.k)).length, los = dranJetzt(), n = los.length;
    const mails = (x) => `${x} ${x === 1 ? "Mail" : "Mails"}`;
    const rest = v.gut.filter((g) => !v.weg.has(g.k.id) && (v.ja || darfMail(g.k))).length - n;
    let inhalt;
    if (v.fertig) inhalt = `<h3 role="status">${mails(v.ok)} verschickt${v.fehler.length ? `, ${v.fehler.length} nicht` : ""}</h3>${v.stopp ? `<p>${esc(v.stopp)}</p>` : ""}${v.fehler.length ? `<ul class="aus">${v.fehler.map((f) => `<li><b>${esc(f.k.name)}</b><span>${esc(f.grund)}</span></li>`).join("")}</ul>` : ""}<p class="leise">Jeder Kontakt steht jetzt auf „Angeschrieben“ und meldet sich von selbst wieder unter „Heute dran“.</p><div class="tun"><button class="kn voll" data-tun="zu">Fertig</button></div>`;
    else if (v.laeuft) inhalt = `<h3 role="status">${v.n} von ${v.gesamt}</h3><progress max="${v.gesamt}" value="${v.n}"></progress><p class="leise">Bitte das Fenster offen lassen.</p><div class="tun"><button class="kn" data-tun="anhalten">Anhalten</button></div>`;
    else inhalt = `${fragen ? `<label class="frage"><input type="checkbox" data-einverstanden ${v.ja ? "checked" : ""}><span><b>${fragen === 1 ? "Der Kontakt hat zugestimmt" : `Alle ${fragen} Kontakte haben zugestimmt`}, dass ich mailen darf.</b><br>Das wird mit Datum bei ${fragen === 1 ? "ihm" : "allen"} eingetragen. Ohne Zustimmung können Werbemails abgemahnt werden.</span></label>` : da.length ? `<p>Alle haben zugestimmt oder kennen dich.</p>` : `<p>Von der Auswahl kann gerade keine Mail raus. Die Gründe stehen unten.</p>`}
      <div class="tun"><button class="kn voll" data-tun="abschicken" ${n ? "" : "disabled"}>${n ? `${mails(n)} jetzt senden` : "Mails senden"}</button>${da.length ? `<button class="kn" data-tun="testmail">Erst eine Testmail an mich</button>` : ""}</div>
      ${rest > 0 ? `<p class="leise">Es gehen höchstens ${AMSTUECK} auf einmal raus, damit die Mails nicht im Spam landen. Die übrigen ${rest} bleiben ausgewählt.</p>` : ""}
      ${da.length || v.weg.size ? `<h3 class="block">Kurz ansehen</h3><div class="post">${v.gut.map((g) => `<div><input type="checkbox" data-dabei="${g.k.id}" aria-label="${esc(g.k.name)} anschreiben"${v.weg.has(g.k.id) ? "" : " checked"}><details data-id="${g.k.id}"${auf.includes(g.k.id) ? " open" : ""}><summary><b>${esc(g.k.name)}</b><small>${g.art === "nach" ? "Nachhaken, " : ""}${esc(g.k.mail)}</small></summary><p class="b">${esc(g.b)}</p><p class="lies">${esc(g.t)}</p></details></div>`).join("")}</div>` : ""}
      ${v.aus.length ? `<h3 class="block">Nicht dabei (${v.aus.length})</h3><ul class="aus">${v.aus.map((x) => `<li><b>${esc(x.k.name)}</b><span>${esc(x.grund)}</span></li>`).join("")}</ul>` : ""}`;
    $("#lade").innerHTML = `<div class="schatten" data-tun="zu"></div><aside class="schub" role="dialog" aria-modal="true" aria-label="Mails senden" tabindex="-1"><div class="oben"><h2>Mails senden</h2>${v.laeuft ? "" : `<button class="kn" data-tun="zu">Schließen</button>`}</div><div class="versand">${inhalt}</div></aside>`;
    const s = $(".schub");
    if (alt) { s.style.transition = "none"; s.scrollTop = oben; } else s.focus({ preventScroll: true });
  }
  const knoepfe = (k, fremd) => {
    const b = (t, a, voll) => `<button class="kn${voll ? " voll" : ""}" data-tun="${a}">${t}</button>`;
    if (reiter === "anruf") return (k.telefon ? `<a class="kn voll" href="tel:${esc(k.telefon.replace(/[^+\d]/g, ""))}">Anrufen</a>` : "") + b("Als angerufen eintragen", "angerufen");
    if (reiter === "whatsapp") return b("Text kopieren", "kopieren", true) + b("Als angeschrieben eintragen", "geschickt");
    if (reiter === "konzept") return b("Konzept drucken", "konzept", true) + b("Text kopieren", "kopieren");
    return (!lokal && !fremd && k.mail ? b("Mit PDF senden", "senden", true) : "") + b("Als Brief drucken", "brief", fremd) + b("Im Mailprogramm öffnen", "mailen", lokal && !fremd) + b("Text kopieren", "kopieren") + b("Als angeschrieben eintragen", "geschickt") + (reiter === "mail" && k.entwurf ? b("Zurück zur Vorlage", "zurueck") : "");
  };

  function vorlagenseite() {
    const v = V[vorlageId] || {};
    const felder = vorlageId === "_konzept" ? [["restaurant", "Konzept für Restaurants"], ["anlass", "Konzept für Anlässe"]] : [["betreff", "Betreff per Sie", 1], ["sie", "Mail per Sie"], ["betreff_du", "Betreff per Du", 1], ["du", "Mail per Du"], ["nach", "Nachhaken per Sie"], ["nach_du", "Nachhaken per Du"], ["anruf", "Anruf"], ["whatsapp", "WhatsApp"]];
    $("#inhalt").innerHTML = `<div class="kopf"><div><h1>Vorlagen</h1><p class="leise">Änderungen gelten sofort für alle Kontakte mit dieser Vorlage. Einzeln geänderte Mails bleiben, wie sie sind.</p></div></div>
      <form class="form" id="vform"><label>Vorlage<select id="vwahl">${opt([...Object.entries(V).filter(([i]) => i[0] !== "_").map(([i, x]) => [i, `${x.titel} (${K.filter((k) => k.vorlage === i).length})`]), ["_konzept", "Konzepte zum Ausdrucken"]], vorlageId)}</select></label>
      <p class="leise" style="margin:0">Platzhalter in geschweiften Klammern füllt das CRM selbst aus, zum Beispiel {satz} mit dem eigenen Satz zum Haus.</p>
      ${felder.map(([i, n, kurz]) => `<label>${n}${kurz ? `<input type="text" name="${i}" value="${esc(v[i])}">` : `<textarea name="${i}">${esc(v[i])}</textarea>`}</label>`).join("")}
      <div><button class="kn voll">Vorlage speichern</button></div></form>`;
  }
  function datenseite() {
    $("#inhalt").innerHTML = `<div class="kopf"><div><h1>${K.length ? "Import und Export" : "Erst die Liste importieren"}</h1><p class="leise">${K.length ? `${K.length} Kontakte sind gespeichert.` : "Wähle die Datei crm-import.json aus dem Ordner akquise."}</p></div></div>
      <div class="form"><label>Liste importieren<input type="file" id="datei" accept=".json,application/json" style="display:block"></label><p class="leise" style="margin:0">Vorhandene Kontakte bleiben dabei unverändert, es kommen nur neue dazu. Mailvorlagen werden erneuert, von dir geänderte Texte bleiben.</p>
      ${K.length ? `<div class="tun"><button class="kn" data-tun="csv">Alle Kontakte als Tabelle sichern</button><button class="kn" data-tun="json">Vollständige Sicherung</button></div>` : ""}</div>`;
  }
  function anmeldeseite(fehler = "") {
    offen = null;
    app.innerHTML = `<form class="anmelden" id="login"><h1>Akquise</h1><label>E-Mail<input type="email" name="email" autocomplete="username" required></label><label>Passwort<input type="password" name="passwort" autocomplete="current-password" required></label><button class="kn voll">Anmelden</button>${fehler ? `<p class="hinweis" role="alert">${esc(fehler)}</p>` : ""}</form>`;
  }

  // ---- Aktionen ----
  const textJetzt = () => (reiter === "mail" && $("#text") ? { b: $("#betreff").value, t: $("#text").value } : entwurf(einer(offen), reiter));
  function speichere(name_, inhalt, typ) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([inhalt], { type: typ })); a.download = name_; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  const fett = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  function drucke(html) { $("#druck").innerHTML = html; window.print(); }
  function konzeptHtml(t) {
    let h = "", liste = false;
    for (const z of t.split("\n")) {
      const li = z.startsWith("- ");
      if (liste && !li) { h += "</ul>"; liste = false; }
      if (li) { if (!liste) { h += "<ul>"; liste = true; } h += `<li>${fett(z.slice(2))}</li>`; }
      else if (z.startsWith("## ")) h += `<h2>${fett(z.slice(3))}</h2>`;
      else if (z.startsWith("# ")) h += `<h1>${fett(z.slice(2))}</h1>`;
      else if (z.trim()) h += `<p>${fett(z)}</p>`;
    }
    return h + (liste ? "</ul>" : "");
  }
  const briefHtml = (k, e, qr) => `<section class="blatt">${`<p class="absender">${ABSENDER}</p><p class="an">${esc([k.name, k.person, ...(k.adresse || "").split(/,\s*/)].filter(Boolean).join("\n"))}</p><p class="datum">Regensburg, ${datum(heute())}</p><p class="betreff">${esc(e.b)}</p><div class="text">${esc(e.t.replace("in dem kleinen Heft im Anhang", "in dem kleinen Heft, das beiliegt"))}</div>${qr ? `<div class="qr">${qr}<p>Ihre Seite. Einfach mit dem Handy scannen.</p></div>`.replace("Ihre", perDu(k) ? "Deine" : "Ihre") : ""}`}</section>`;
  const TUN = {
    mehr() { zeige += 60; listeZeigen(); },
    sammelmail() { offen = null; versand = { ...versandPlan([...markiert]), weg: new Set(), ja: false }; $("#lade").innerHTML = ""; versandZeigen(); },
    async testmail() {
      const g = versand.gut.find((x) => !versand.weg.has(x.k.id));
      const d = await api("senden", { id: g.k.id, betreff: g.b, text: g.t, art: g.art, test: true });
      melde(`Testmail ist unterwegs an ${d.an}`);
    },
    anhalten() { versand.stopp = "Du hast den Versand angehalten."; },
    async abschicken() {
      const v = versand, los = dranJetzt(), neu = los.filter((g) => !darfMail(g.k)).map((g) => g.k.id);
      if (v.laeuft || !los.length) return;
      Object.assign(v, { laeuft: true, n: 0, ok: 0, gesamt: los.length, fehler: [], stopp: "" });
      versandZeigen();
      try {
        if (neu.length) await aendern(neu, { mail_ok: "ja" }, { ereignis: "Mail erlaubt, beim Sammelversand bestätigt" });
        for (const g of los) {
          if (v.stopp) break;
          try {
            const d = await api("senden", { id: g.k.id, betreff: g.b, text: g.t, art: g.art, sammel: true });
            K = K.map((x) => (x.id === g.k.id ? d.kontakt : x)); markiert.delete(g.k.id); v.ok++;
          } catch (e) {
            if (e.message === "anmelden") { versand = null; return; }
            v.fehler.push({ k: g.k, grund: e.message === "netz" ? "Keine Verbindung" : e.message });
            if (e.message === "netz" || e.daten?.halt || v.fehler.length >= 5) v.stopp = e.message === "netz" ? "Die Verbindung ist weg. Der Rest bleibt ausgewählt." : e.daten?.halt ? `${e.message} Der Rest bleibt ausgewählt.` : "Zu viele Fehler, deshalb ist hier Schluss. Der Rest bleibt ausgewählt.";
          }
          v.n++; versandZeigen();
          await new Promise((r) => setTimeout(r, 600));
        }
      } catch { v.stopp = v.stopp || "Das hat nicht geklappt. Es ist nichts weiter rausgegangen."; }
      v.laeuft = false; v.fertig = true; zeichne();
    },
    async sammelbrief() {
      const alle_ = [...markiert].map(einer).filter((k) => k && !["absage", "nicht"].includes(k.status)), ks = alle_.slice(0, AMSTUECK);
      if (!ks.length) return melde("Diese Kontakte sollen nicht angeschrieben werden.");
      const { svg } = await api("qr", { ids: ks.map((k) => k.id) }), ohne = ks.filter((k) => !k.adresse).length;
      drucke(ks.map((k) => briefHtml(k, entwurf(k, k.status === "angeschrieben" ? "nach" : "mail"), svg[k.id] || "")).join(""));
      if (!confirm(`${ks.length} ${ks.length === 1 ? "Brief" : "Briefe"} gedruckt?${ohne ? ` Bei ${ohne} fehlt die Adresse.` : ""}\n\nMit OK trage ich alle als angeschrieben ein.`)) return;
      const erst = ks.filter((k) => k.status !== "angeschrieben").map((k) => k.id), nach1 = ks.filter((k) => k.status === "angeschrieben" && !gehakt(k)).map((k) => k.id), nach2 = ks.filter((k) => k.status === "angeschrieben" && gehakt(k)).map((k) => k.id);
      if (erst.length) await aendern(erst, { status: "angeschrieben", wieder: heute(10) }, { ereignis: "Per Brief angeschrieben" });
      if (nach1.length) await aendern(nach1, { wieder: heute(21) }, { ereignis: "Nachgehakt per Brief" });
      if (nach2.length) await aendern(nach2, { wieder: "" }, { ereignis: "Nachgehakt per Brief" });
      ks.forEach((k) => markiert.delete(k.id)); zeichne(); melde(alle_.length > ks.length ? `Eingetragen, ${alle_.length - ks.length} sind noch ausgewählt` : "Eingetragen");
    },
    zu() { if (versand?.laeuft) return; if (versand) { versand = null; $("#lade").innerHTML = ""; return listeZeigen(); } const id = offen; offen = null; $("#lade").innerHTML = ""; listeZeigen(); $(`[data-auf="${id}"]`)?.focus(); },
    alle() { treffer().forEach((k) => markiert.add(k.id)); listeZeigen(); },
    keine() { markiert.clear(); listeZeigen(); },
    async ausliste() { await aendern([...markiert], {}, { liste_weg: eigene }); markiert.clear(); zeichne(); melde("Aus der Liste genommen"); },
    async neu() {
      const n = prompt("Wie heißt das Haus oder die Firma?");
      if (!n || !n.trim()) return;
      const liste = LISTEN.some(([i]) => i === ansicht) ? ansicht : "restaurant";
      const d = await api("neu", { kontakt: { name: n.trim(), kurz: n.trim(), liste, art: liste === "anlass" ? "Eröffnung" : "", vorlage: { restaurant: "restaurant1", empfehler: "location", anlass: "eroeffnung", kunde: "veranstalter" }[liste], ton: "sie", ...(ansicht === "eigene" ? { listen: [eigene] } : {}) } });
      K.push(d.kontakt); offen = d.kontakt.id; reiter = "mail"; zeichne();
    },
    async loeschen() {
      const k = einer(offen);
      if (!confirm(`${k.name} endgültig löschen? Notizen und Verlauf gehen mit verloren.`)) return;
      await api("loeschen", { id: k.id }); K = K.filter((x) => x.id !== k.id); offen = null; zeichne(); melde("Gelöscht");
    },
    async listedazu() {
      const l = prompt(`In welche Liste?${eigeneListen().length ? ` Vorhanden: ${eigeneListen().join(", ")}` : ""}`);
      if (l && l.trim()) { await aendern([offen], {}, { liste_dazu: l }); zeichne(); }
    },
    async kopieren() { const e = textJetzt(); try { await navigator.clipboard.writeText(e.t); melde("Text kopiert"); } catch { melde("Kopieren ging nicht. Bitte den Text von Hand markieren."); } },
    async link() { try { await navigator.clipboard.writeText(seite(einer(offen))); melde("Link kopiert"); } catch { melde(seite(einer(offen))); } },
    async senden() {
      const k = einer(offen), e = textJetzt();
      if (!confirm(`Diese Mail jetzt an ${k.mail} schicken?\n\n${e.b}\n\nDas PDF hängt automatisch an.`)) return;
      const d = await api("senden", { id: k.id, betreff: e.b, text: e.t, art: reiter });
      K = K.map((x) => (x.id === k.id ? d.kontakt : x)); zeichne(); melde(d.kontakt.wieder ? `Verschickt, wieder dran am ${datum(d.kontakt.wieder)}` : "Verschickt. Zweimal nachgehakt, jetzt ruht der Kontakt.");
    },
    async mailen() {
      const k = einer(offen), e = textJetzt();
      if (!k.mail) return melde("Hier fehlt noch die Mailadresse.");
      location.href = `mailto:${encodeURIComponent(k.mail).replace("%40", "@")}?subject=${encodeURIComponent(e.b)}&body=${encodeURIComponent(e.t.replace(/\n/g, "\r\n"))}`;
      if (/im Anhang/.test(e.t)) melde("Bitte das PDF noch selbst anhängen");
    },
    async brief() {
      const k = einer(offen), e = textJetzt(), qr = k.seite ? (await api("qr", { id: k.id })).svg : "";
      if (!k.adresse) melde("Die Adresse fehlt noch, bitte auf dem Umschlag ergänzen.");
      drucke(briefHtml(k, e, qr));
    },
    konzept() { drucke(konzeptHtml(entwurf(einer(offen), "konzept").t)); },
    async geschickt() { const wieder = reiter !== "nach" ? heute(10) : gehakt(einer(offen)) ? "" : heute(21); await aendern([offen], { status: "angeschrieben", wieder }, { ereignis: { mail: "Angeschrieben", nach: "Nachgehakt", whatsapp: "Per WhatsApp angeschrieben" }[reiter] }); zeichne(); melde(wieder ? `Eingetragen, wieder dran am ${datum(wieder)}` : "Eingetragen. Zweimal nachgehakt, jetzt ruht der Kontakt."); },
    async angerufen() { await aendern([offen], { status: "angerufen", wieder: heute(7) }, { ereignis: "Angerufen" }); zeichne(); melde("Eingetragen, in einer Woche wieder dran"); },
    async zurueck() { await aendern([offen], { entwurf: "" }); schubladeZeigen(); melde("Wieder der Text aus der Vorlage"); },
    async abmelden() { await api("abmelden"); K = []; V = {}; anmeldeseite(); },
    csv() {
      const s = ["id", "liste", "name", "ort", "km", "art", "eignung", "person", "telefon", "mail", "adresse", "website", "status", "kenne", "wieder", "anlass", "zeitpunkt", "notiz"];
      const z = (w) => { let t = String(w ?? ""); if (/^[=+\-@]/.test(t) && !/^[+-]?[\d\s]+$/.test(t)) t = `'${t}`; return `"${t.replace(/"/g, '""')}"`; };
      speichere(`akquise-${heute()}.csv`, `\ufeff${[s.join(";"), ...K.map((k) => s.map((f) => z(k[f])).join(";"))].join("\r\n")}`, "text/csv");
    },
    json() { speichere(`akquise-sicherung-${heute()}.json`, JSON.stringify({ art: "magicel-akquise", stand: heute(), vorlagen: V, kontakte: K }), "application/json"); },
  };
  app.addEventListener("click", async (ev) => {
    const z = ev.target.closest("[data-tun],[data-ansicht],[data-auf],[data-reiter],[data-listeweg]");
    if (!z) return;
    try {
      if (z.dataset.ansicht) { ansicht = z.dataset.ansicht; eigene = z.dataset.eigene || ""; zeige = 60; offen = null; markiert.clear(); F = { q: "", status: "", eignung: "", km: "", mail: "", sort: "" }; zeichne(); scrollTo(0, 0); }
      else if (z.dataset.auf) { offen = z.dataset.auf; const k = einer(offen); reiter = faellig(k) && k.status === "angeschrieben" ? "nach" : faellig(k) && k.status === "angerufen" ? "anruf" : "mail"; $("#lade").innerHTML = ""; listeZeigen(); schubladeZeigen(); }
      else if (z.dataset.reiter) { reiter = z.dataset.reiter; schubladeZeigen(); }
      else if (z.dataset.listeweg) { await aendern([offen], {}, { liste_weg: z.dataset.listeweg }); zeichne(); }
      else await TUN[z.dataset.tun]();
    } catch (e) { if (!/netz|anmelden/.test(e.message)) console.error(e); }
  });
  app.addEventListener("input", (ev) => { if (ev.target.dataset.f === "q") { F.q = ev.target.value; zeige = 60; listeZeigen(); } });
  app.addEventListener("change", async (ev) => {
    const z = ev.target, d = z.dataset;
    try {
      if (d.f && d.f !== "q") { F[d.f] = z.value; zeige = 60; listeZeigen(); }
      else if (d.mark) { z.checked ? markiert.add(d.mark) : markiert.delete(d.mark); sammelZeigen(); }
      else if ("einverstanden" in d) { versand.ja = z.checked; versandZeigen(); $("[data-einverstanden]")?.focus(); }
      else if (d.dabei) { z.checked ? versand.weg.delete(d.dabei) : versand.weg.add(d.dabei); versandZeigen(); $(`[data-dabei="${d.dabei}"]`)?.focus(); }
      else if (d.status) { await aendern([d.status], { status: z.value }, { ereignis: `Status: ${name(STATUS, z.value)}` }); zeichne(); }
      else if (d.sammel === "status" && z.value) { const n = markiert.size; await aendern([...markiert], { status: z.value }, { ereignis: `Status: ${name(STATUS, z.value)}` }); markiert.clear(); zeichne(); melde(`${n} Kontakte geändert`); }
      else if (d.sammel === "liste" && z.value) {
        const l = z.value === "+neu" ? prompt("Wie soll die Liste heißen?") : z.value;
        if (l && l.trim()) { const n = markiert.size; await aendern([...markiert], {}, { liste_dazu: l }); markiert.clear(); zeichne(); melde(`${n} Kontakte in „${l.trim()}“`); } else z.value = "";
      }
      else if ("mailok" in d) { await aendern([offen], { mail_ok: z.checked ? "ja" : "" }, { ereignis: z.checked ? "Mail erlaubt" : "Mail nicht mehr erlaubt" }); schubladeZeigen(); }
      else if (d.feld) { const k = einer(offen); await aendern([offen], { [d.feld]: z.value.trim() }, d.feld === "status" ? { ereignis: `Status: ${name(STATUS, z.value)}` } : {}); if (k.entwurf && ["satz", "satz_du", "kenne", "ueber", "vorlage"].includes(d.feld)) melde("Gespeichert. Diese Mail ist von Hand geändert, „Zurück zur Vorlage“ übernimmt die Angabe."); else melde("Gespeichert"); zeichne(); }
      else if (z.id === "betreff" || z.id === "text") { await aendern([offen], { entwurf: JSON.stringify(textJetzt()) }); melde("Entwurf gespeichert"); if (!$('[data-tun="zurueck"]')) schubladeZeigen(); }
      else if (z.id === "vwahl") { vorlageId = z.value; vorlagenseite(); }
      else if (z.id === "datei" && z.files[0]) await importiere(z.files[0]);
    } catch (e) { if (!/netz|anmelden/.test(e.message)) console.error(e); }
  });
  async function importiere(datei) {
    let d;
    try { d = JSON.parse(await datei.text()); } catch { return melde("Die Datei ist nicht lesbar."); }
    if (d.art !== "magicel-akquise" || !Array.isArray(d.kontakte)) return melde("Das ist keine Akquise-Liste.");
    const alt = d.vorlagen_alt, da = Object.keys(V).length > 0;
    const neu = da && !alt && confirm("Auch die Mailvorlagen durch die neuen aus der Datei ersetzen?\n\nDeine eigenen Änderungen an den Vorlagen gehen dabei verloren.");
    for (let i = 0; i < d.kontakte.length; i += 300) await api("import", { kontakte: d.kontakte.slice(i, i + 300), ...(i ? {} : { vorlagen: d.vorlagen, vorlagen_neu: neu }) });
    // Mit der alten Fassung zum Vergleich: nur Texte erneuern, die nicht von Hand geaendert wurden.
    let erneuert = 0, behalten = 0, mails = 0;
    if (da && alt) {
      for (const [id, v] of Object.entries(d.vorlagen)) {
        const ist = V[id];
        if (!ist) continue;
        const daten = { ...ist };
        let n = 0;
        for (const [f, text] of Object.entries(v)) {
          if (ist[f] === text) continue;
          if (ist[f] === undefined || ist[f] === (alt[id] || {})[f]) { daten[f] = text; n++; } else behalten++;
        }
        if (n) { await api("vorlage", { id, daten }); erneuert += n; }
      }
      for (const [id, entwurf_] of Object.entries(d.entwuerfe || {})) {
        const k = einer(id);
        if (k && !k.entwurf && k.status === "offen") { await aendern([id], { entwurf: entwurf_ }); mails++; }
      }
    }
    await laden();
    melde(da && alt ? `Fertig: ${erneuert} Texte und ${mails} eigene Mails erneuert${behalten ? `, ${behalten} von dir geänderte behalten` : ""}` : `${d.kontakte.length} Kontakte importiert`);
  }
  app.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const w = Object.fromEntries(new FormData(ev.target));
    if (ev.target.id === "login") {
      try { await api("anmelden", w); await laden(); } catch (e) { if (e.message !== "netz") anmeldeseite(e.message); }
    } else if (ev.target.id === "vform") {
      const daten = { ...(V[vorlageId] || {}), ...w };
      try { await api("vorlage", { id: vorlageId, daten }); V[vorlageId] = daten; melde("Vorlage gespeichert"); } catch { /* schon gemeldet */ }
    }
  });
  addEventListener("keydown", (ev) => {
    if (!offen && !versand) return;
    if (ev.key === "Escape") return TUN.zu();
    if (ev.key !== "Tab") return;
    const f = [...$(".schub").querySelectorAll("a[href],button,input,select,textarea,summary")].filter((x) => x.offsetParent);
    const e = ev.shiftKey ? f[0] : f[f.length - 1];
    if (document.activeElement === e || !$(".schub").contains(document.activeElement)) { ev.preventDefault(); (ev.shiftKey ? f[f.length - 1] : f[0]).focus(); }
  });
  addEventListener("beforeunload", (ev) => { if (versand?.laeuft) ev.preventDefault(); });
  async function laden() {
    try {
      const d = await api("alles");
      K = d.kontakte; V = d.vorlagen; lokal = d.lokal;
      if (!K.length) ansicht = "daten"; else if (K.some(faellig)) ansicht = "heute"; else if (ansicht === "daten") ansicht = "restaurant";
      zeichne();
    } catch (e) {
      if (e.daten?.einrichten) app.innerHTML = `<div class="anmelden"><h1>Akquise</h1><p>Die Datenbank ist noch nicht verbunden. Sobald die drei Zugangsdaten in Vercel stehen, geht es hier los.</p></div>`;
      else if (e.message === "netz") app.innerHTML = `<div class="anmelden"><h1>Akquise</h1><p>Keine Verbindung zum Server.</p><a class="kn voll" href="/admin">Neu laden</a></div>`;
    }
  }
  laden();
})();
