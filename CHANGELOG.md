# Jurnal de modificări — FreeDetect Hub

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 2.4.0 — 2026-11-29

- Nou: ghidul „Cum citești un scor de detecție AI” (panou pliabil sub avertismentul despre detectoare, închis implicit): 7 pași (ce înseamnă numărul în acel instrument, lungimea și felul textului, limba, mai multe instrumente și o copie editată, ce pasaje sunt marcate, alte dovezi, procedură) și o notă că ghidul dă precauții generale, nu o metodă validată. Accentuează fals-pozitivele: texte scurte, formale, tehnice, de la vorbitori non-nativi și în alte limbi decât engleza, inclusiv româna. Nu conține cifre de acuratețe. Texte în 8 limbi (cele neromâne, traduse asistat de AI, nerevizuite de vorbitori nativi); celelalte limbi ale interfeței afișează engleza.
- Test nou: `tests/guide.test.mjs` (24 de verificări: 8 limbi, rezervă pe engleză, trimiterea la butonul „Scanează textul”, 0 cereri de rețea).

## 2.3.3 — 2026-11-19

- `<meta charset>` este acum primul element din `<head>`, în primii 1024 de octeți, cum cere specificația HTML; înainte îl depărta un comentariu-banner de câțiva KB, deci declarația codificării era în afara ferestrei pe care browserele o citesc înainte de analiză (constatat de analiza statică din 19 noiembrie 2026; nu s-a observat o afișare greșită în Chrome)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.3 — 2026-11-03

Etapa 7 (audit axe): butonul A/B al motorului comun are acum numele accesibil „A/B — …”, care conține textul vizibil (regula label-content-name-mismatch).

## 2.2.2 — 2026-11-03

Etapa 4: motorul A/B comun («Ce variantă e mai bună?», clasament Elo, rezultat în plicul experiment/ab)

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-11-02 (anterior: 2.2.0)

- Surse actualizate (2026-11-02), în toate cele 16 limbi ale descrierilor: TinEye — 100 de căutări gratuite pe zi (nu 150) pentru uz necomercial, plus limita de 300/săptămână (help.tineye.com); Quetext — verificare gratuită până la 1000 de cuvinte (nu 500) (quetext.com/pricing); OpenAlex — peste 470 M de lucrări (477 M, blog.openalex.org).

## 2.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.1.0 — 2026-10-27

### Adăugat
- Panou de avertizare, deschis implicit, despre nefiabilitatea detectoarelor AI (8 limbi; celelalte 8 limbi ale interfeței afișează engleza), cu recomandări pentru a evita acuzațiile nedrepte. Sursele (Liang et al. 2023; retragerea clasificatorului OpenAI) sunt citate în README.
- Buton „Verifică DOI-urile online” în panoul Verificarea referințelor: Crossref, apoi doi.org pentru DOI din alte registre; compară titlul și anul; max. 100 de DOI per rulare; la cerere, fără trimiterea textului.
- „Scanează textul”: DOI-urile înregistrate în afara Crossref (DataCite etc.) sunt marcate ca neverificate, nu ca „posibil inventate”.
- Rapoartele `.md` (profil, referințe) arată versiunea reală (înainte era scrisă fix, v1.3.2 / v2.0.0).
- CSP `connect-src`: adăugat `https://doi.org` (doar pentru DOI necunoscute în Crossref).
- Texte noi în 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).
- Test nou `tests/doi-ai.test.mjs` (30 de verificări, rețea simulată).

### Nu s-a implementat
- Verificarea online a ISBN-urilor (OpenLibrary nu acoperă toate cărțile; o lipsă n-ar dovedi nimic) - rămâne doar cifra de control.
- Comportamentul real al `doi.org/api/handles` (CORS) nu a putut fi testat pe rețea reală; testele folosesc răspunsuri simulate. La eșec, rezultatul este „neconcludent”, nu „inexistent”.
- Validarea de către un specialist (integritate academică / juridic) a textelor din panoul de avertizare: de făcut.

## 2.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
