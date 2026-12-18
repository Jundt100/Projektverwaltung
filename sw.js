// Netz zuerst (damit Änderungen auf GitHub sofort ankommen), bei fehlender Verbindung aus dem Cache
const CACHE = 'ckw-projekte-v76'; // v76: Tabellen passen sich der Breite an, keine abgeschnittenen Beträge
// v75: Controlling mit Gesamtprojekt zuerst, Ampel je Profitcenter
// v74: Modul-Bibliothek, mehrere Module/WR, Strom- und Spannungsprüfung, Versionskonflikte, DB-Verlauf
// v73: Verteilung der Strings neu
// v72: Stringplan zeigt die Ursache, wenn die Auslegung nicht aufgeht
// v71: Stringplan manuell beginnt leer, Skizze folgt live der Eingabe
// v70: Stringplan manuell mit Knopf «Auslegung aktualisieren»
// v69: erwartete Kosten fix einem PC zugeordnet, DB-Übersicht mit Filter, Ø DB PC 71/72/gesamt und PDF
// v68: Ist-Kosten pro Profitcenter, Übersicht nur PC 71 und Gesamt-DB
// v67: Controlling mit Aufteilung auf Profitcenter (10, 71, 72, eigene)
// v66: gelöschte Projekte und Offerten bleiben gelöscht, auch wenn ein anderes Gerät noch eine alte Kopie hat
// v65: Vorlage D-Dome Classic mit der richtigen K2-Stückliste
// v64: Vorlage GreenRoof 2.0 mit der richtigen K2-Stückliste
// v63: Vorlage Biberschwanz mit der richtigen K2-Stückliste
// v62: Materiallisten-Vorlagen Ziegeldach, Biberschwanz, GreenRoof Vento 2.0, D-Dome Classic; Modul, WR und Batterie wählbar
// v61: Kontakte als Firma (alle Personen) und Haushalt (Familie … mit Ansprechperson); im Projekt wählbar, wer dazugehört
// v60: Kontakte mit mehreren Nummern (Mobile, Festnetz …) und Personen an derselben Adresse
// v59: WR-Auswahl (Produkte, Stringplan) als Suchfeld – alle Wörter, Reihenfolge egal; Batterien aus der Liste bei den Produkten
// v58: Materialliste – Standard-Kleinmaterial (Trassen, Deckel, Verbinder, Flex-/Alurohre, Klickbriden) in allen Vorlagen
// v57: Materialliste – nachträglich hinzugefügte Artikel «+ ergänzt» mit Datum, Filter «Nur ergänzte», Vermerk im PDF / Excel
// v56: Materialliste nach Kategorien (K2 System, Kleinmaterial, Schneefang, Material vom Lieferanten), auch im PDF / Excel
// v55: SharePoint-Link je Projekt (Weltkugel), Materialliste: mehrere Artikel auf einmal (Wo, Status, Daten), springt nicht mehr nach oben, «Solarmarkt»
// v54: Offerten – bestehende Anlage mit mehreren Dachflächen (Ausrichtung, Neigung, Leistung; freiwillig)
// v53: Offerten – bestehende Anlage (WR, Ausrichtung, Batterie) als eigene Karte, Themen ein-/ausschaltbar, Felder als Zeilen untereinander, Internet Powerline/Switch, HV «bestehende reicht»
// v52: Sicherheitskonzept – nur der baustellenverantwortliche Monteur unterschreibt, Monteur-Auswahl (Einstellungen)
// v51: Sicherheitskonzept – nächstes Spital über OpenStreetMap suchen, «NA» heisst jetzt «Entfällt»
// v50: eigenes CKW-Sicherheitskonzept für PV (Ja/Nein-Gefährdungen, Instruktion mit Unterschrift, Projektleiter + Monteur)
// v49: Sicherheitskonzept (BauAV Art. 4) als Projekt-Dokument mit Unterschrift Monteur, Spitäler je Ort in den Einstellungen
// v48: Offerte → Projekt legt den Kunden an, fehlende Kundenangaben rot
// v47: Batterien parallel (Anzahl Türme, Total), Lynx Home F G2
// v46: Batterie Fronius Reserva Pro in den Offerten
// v45: Terminplan auf dem Handy mit schmaler Namensspalte (Daten darunter)
// v44: Bogenanzeigen (Checkliste, DB, Leistung) als dicker Bogen mit Symbol
// v43: neue Symbole Meldewesen und Gerüst
// v42: Offerten mit mehreren Zählern (Haus, Allgemein, Mieter, WP)
// v41: PowerKeeper nur bis 249,6 kWh und nur zu SH50CX / SH80CX
// v39: Batterie Sungrow PowerKeeper in den Offerten
// v38: Offerten mit WR-Liste, passenden Batterien, Netzanschluss; Seitenwechsel federnd
// v37: neue Kategorie Offerten (Aufnahme PVA, Eigenverbrauchsoptimierung) mit A4-PDF
// v36: Wechselrichter-Bibliothek mit Datenblättern abgeglichen (u.a. SH80CX 10 MPPT, SH5–12T 2 MPPT)
// v35: Projektliste mit Filtern (Art, Kunde, Termin, Status), Dashboard ohne Unterseite Projekte
// v34: Ertragsberechnung mit PVGIS (über eigenen Proxy) und Ertragsprotokoll
// v33: Sunwoda All-in-One, Produkte mit kVA/kWh/Anzahl, WR-Auswahl → Stringplan
// v32: Stringplan manuell verstringen, breitere Eingabe-Karten
// v31: eigene App-ID, löscht nur noch eigene Caches (andere Apps unter jundt100.github.io bleiben unberührt)
// die LASOLTEC-Vorlage steckt seit v4 in der index.html; fehlt eine Datei auf dem Server, darf die Installation nicht scheitern
const APP = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
// fremde Quellen, die offline gebraucht werden (Bibliotheken, Schrift). Firebase-Anmeldung und Datenbank laufen nie über den Cache.
const CDN = /^(cdnjs\.cloudflare\.com|www\.gstatic\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(APP.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // nur alte Versionen dieser App löschen – andere Apps auf derselben Adresse (Ferien, Rechnung …) haben eigene Caches
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ckw-projekte-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin !== self.location.origin && !CDN.test(url.host)) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
