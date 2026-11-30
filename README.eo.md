# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 22 novembro 2026

**Stato:** stabila · **Senrete:** bezonas interreton por la citaĵ-generilo, la skanado/kontrolo de DOI (Crossref, OpenLibrary, doi.org) kaj la eksteraj iloj

Unu panelo por 42 senpagaj iloj por detekti plagiaton kaj tekstojn kreitajn de artefarita inteligento, plus citaĵ-generilo.

**Retaplikaĵo:** https://chiuta.github.io/FreeDetect/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

FreeDetect Hub ("Algluu unufoje. Kontrolu ĉie.") estas unudosiera HTML-aplikaĵo (kun la PDF- kaj DOCX-bibliotekoj inkluzivitaj en la dosierujo `vendor/`). Vi algluas aŭ alŝutas tekston unufoje, poste elektas el krado de 42 mane elektitaj eksteraj iloj; la teksto estas kopiata al la tondejo kaj la elektita ilo malfermiĝas en nova langeto, kie vi algluas ĝin.

La aplikaĵo mem ne faras la kontrolon: ĝi estas katalogo kaj helpilo por la laborfluo. La rezultoj de detektiloj povas esti eraraj (falsaj pozitivoj), precipe por neangla teksto, inkluzive de la rumana; la aplikaĵo avertas pri tio eksplicite.

## Funkcioj

- Tekstokampo "Via teksto" por rekta algluado aŭ alŝuto de dosieroj `.txt`, `.md`, `.docx`, `.pdf`.
- Krado de iloj kun filtriloj laŭ nivelo (Tier: komencantoj / profesiuloj) kaj laŭ kategorio (AI, plagiato, bibliografio, bildo ktp.).
- Butono "Kontroli ĉi tie" ĉe ĉiu ilo: ĝi kopias la tekston al la tondejo kaj montras mesaĝstrion kun "Malfermi en nova langeto".
- Serĉo en la katalogo (nomo, temo, kategorio; diakritaj signoj estas ignorataj), kun nombrilo "n el 42" kaj klara mesaĝo kiam ne estas rezultoj; Escape forigas la serĉon.
- "Loka teksta profilo (senrete)": vortoj, frazoj, averaĝa longo kaj ĝia variado, vortprovizo-diverseco, legotempo, trovitaj DOI kaj ripetitaj trivortaj frazoj. Tiuj estas priskribaj statistikoj, ne testo pri plagiato aŭ pri AI-kreita teksto (la averto montriĝas en la panelo). La novaj tekstoj por la serĉo kaj la profilo estas tradukitaj en la rumanan kaj la anglan; en aliaj lingvoj ili aperas angle.
- Panelo "Laborfluo" (rekomendata 7-paŝa fluo) kaj butono "Vakigi".
- Citaĵ-generilo: vi enmetas DOI, ISBN aŭ URL, "Akiri" loke kontrolas la kontrolciferon de ISBN kaj prenas la metadatenojn el Crossref / OpenLibrary kaj produktas APA, MLA, Chicago aŭ BibTeX, kun "Kopii".
- "Skani enigitan tekston": trovas la DOI en la teksto kaj kontrolas ilin per Crossref, por marki eble elpensitajn referencojn.
- Interfaco en 15 lingvoj (elektilo 🌐): angla, rumana, franca, germana, hispana, portugala, itala, nederlanda, pola, rusa, araba, ĉina, japana, korea, turka.
- Paĝoj pri privateco/GDPR, kuketoj kaj impresumo, ligiloj al Buy Me a Coffee.
- **Averto pri la fidindeco de AI-detektiloj (2.1.0):** malfermita panelo super la krado de iloj (8 lingvoj) diras, ke poentoj estas taksoj, ne pruvo; ke falsaj pozitivoj estas pli oftaj ĉe nedenaskaj skribantoj, ĉe formalaj/teknikaj tekstoj kaj ĉe mallongaj tekstoj, kaj ke rezultoj por aliaj lingvoj ol la angla (inkluzive de la rumana) estas ankoraŭ malpli fidindaj; kaj rekomendas ne akuzi iun nur surbaze de poento (peti malnetojn, versi-historion, fontojn, buŝan klarigon; sekvi la proceduron de la institucio). Fontoj: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI retiris sian AI Text Classifier en julio 2023 pro malalta precizeco (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Reta kontrolo de DOI apud ISBN (2.1.0):** en la panelo pri Kontrolo de referencoj, "Kontroli DOI-ojn rete" laŭpete demandas Crossref (kaj doi.org kiam Crossref ne konas la DOI) pri ĉiu DOI: ĝi raportas DOI-ojn kiuj ne ekzistas, DOI-ojn registritajn aliloke (ekz. DataCite - ne traktataj kiel elpensitaj), titolojn diferencajn de la enskribo kaj malsamajn jarojn. Nur la DOI-oj estas senditaj (maks. 100 por ĉiu ruligo). La kontrolo de ISBN restas loka (kontrolcifero); *valida DOI aŭ ISBN ankoraŭ ne pruvas, ke la citita aserto troviĝas en la fonto*.
- "Skani enigitan tekston" ne plu nomas DOI registritan ekster Crossref (ekz. Zenodo/DataCite) "eble elpensita".

## Novaj funkcioj (1.1.0)

- **Kontrolo de personaj datenoj antaŭ "Kontroli ĉi tie"**: la teksto estas skanata loke; se aperas retpoŝtadresoj, telefonnumeroj, IBAN-oj, CNP-oj (rumanaj personaj identigaj nombroj) ktp., vi povas maski, daŭrigi aŭ nuligi. Nur la teksto kopiata al la tondejo estas maskata; la tekstokampo restas neŝanĝita.
- **Serĉo en la katalogo laŭ graveco**, kun sinonimoj (plagiat/plagiarism, AI/GPT, citare ktp.) kaj toleremo al mistajpoj; apud la nombrilo aperas "· laŭ graveco". La malnova laŭvorta kongruo restas.
- **"Eksporti profilon (.md)"**: konservas la lokan tekstan profilon kiel Markdown-dosieron (statistikoj, ne la teksto).
- La komunaj moduloj "fff-kit" estas inkluzivitaj; la kopio `.fff.json` el la versia dialogo enhavas nur la lingvon de la interfaco.
- La novaj tekstoj estas en ĉiuj 15 interfacaj lingvoj; **la tradukoj ne estis kontrolitaj de denaskaj parolantoj.**

## Novaj funkcioj (2.0.0)

- **Panelo pri Kontrolo de referencoj**: algluu bibliografion (unu enskribo po linio, po alineo, aŭ numerita `[1]`/`1.`) kaj ĉiu enskribo estas validigata loke: kontrolcifero de ISBN-10/13, formato de DOI (kaj malnovaj ligiloj `dx.doi.org`/`http`), neeblaj jaroj (estontaj aŭ antaŭ 1450), APA/IEEE-simila strukturo, aŭtora formato kaj duplikatoj (sama DOI/ISBN, identa aŭ preskaŭ identa teksto).
- Stato por ĉiu enskribo (OK / kontrolenda / eraro), **eksporto `.md`** kaj **presado** (aparta folio). Nenio forlasas la retumilon; valida formato ne pruvas, ke la fonto ekzistas — por tio uzu "Skani enigitan tekston" (Crossref).
- Novaj ĉenoj ekzistas en 8 lingvoj (ro, en, fr, de, es, pt, it, hu); aliaj interfacaj lingvoj montras la anglan.

## Uzogvidilo

1. Malfermu la paĝon kaj, se vi volas, ŝanĝu la lingvon per la elektilo 🌐 (la elekto estas memorata).
2. Algluu la tekston en "Via teksto" aŭ alŝutu dosieron `.txt`, `.md`, `.docx` aŭ `.pdf`.
3. Uzu la filtrilojn Tier kaj Kategorio por malvastigi la kradon de iloj.
4. Premu "Kontroli ĉi tie" ĉe 2–3 detektiloj; la teksto estas aŭtomate kopiata al la tondejo.
5. En la aperanta mesaĝstrio, premu "Malfermi en nova langeto", poste algluu la tekston (Ctrl+V / Cmd+V) en la malfermita ilo.
6. Komparu la rezultojn: unu signalo ne estas pruvo.
7. Por referencoj: malfermu "Citaĵ-generilo", enmetu DOI/ISBN kaj premu "Akiri", aŭ premu "Skani enigitan tekston" por kontroli la DOI-ojn en la teksto.
8. "Vakigi" malplenigas la tekstokampon.

Klavaro: Enter en la kampo de la citaĵ-generilo ruligas ĝin; Escape en la serĉokampo forigas ĝin; ne ekzistas aliaj ŝparvojoj.

## Privateco kaj reto

- Loke: nur la lingvo de la interfaco (`freedetect.lang`) estas konservata en `localStorage`. Via teksto ne estas konservata.
- La algluita teksto ne estas sendata ien de la aplikaĵo. La solaj retaj petoj de la paĝo estas tiuj de la citaĵ-generilo kaj de la DOI-kontroloj, kiam vi uzas ilin: `api.crossref.org` (DOI, skanado kaj reta DOI-kontrolo), `openlibrary.org` (ISBN) kaj, nur por DOI kiun Crossref ne konas, `doi.org` (kontrolo de registrado; ekde 2.1.0).
- Petoj al Crossref enhavas la demandatan DOI, vian IP-adreson kaj la parametron `mailto=alexio@trom.tf` (la kontakta adreso de la aŭtoro, uzata por la "polite pool"); tiuj al OpenLibrary enhavas la ISBN kaj la IP. "Skani enigitan tekston" sendas al Crossref nur la DOI-ojn trovitajn en la teksto, ne la tutan tekston.
- Kiam vi uzas "Kontroli ĉi tie", la teksto atingas la elektitan triaperson-servon per via algluado kaj subiĝas al ĝia politiko.
- La paĝo enhavas ligilojn (ne aŭtomatajn petojn) al dekoj da triapartaj servoj, al Buy Me a Coffee kaj al la retejoj de la aŭtoro.

## Malgarantio

La listigitaj iloj estas triapartaj servoj; la rezultoj de detektiloj de plagiato kaj de AI-kreita teksto povas esti eraraj (falsaj pozitivoj), precipe por la rumana, kaj ne konsistigas pruvon. La katalogo ankaŭ inkluzivas "humanizer"/parafrazajn ilojn, listigitajn kiel tiajn, sen rekomendi eviton de la reguloj de akademia integreco. Varmarkoj apartenas al siaj posedantoj (komercaj nomoj de iliaj posedantoj, uzataj priskribe). La "humanizer"-iloj estas konservataj en la katalogo nur kiel informo pri tio, kio ekzistas sur la merkato; la aŭtoro ne rekomendas ilin por eviti la regulojn de akademia integreco, kaj ilia uzo en verkoj submetitaj al tiuj reguloj restas la respondeco de la uzanto.

## Loka / senreta ruligo

Elŝutu la deponejon (la dosieron `index.html` kaj la dosierujon `vendor/`) kaj malfermu `index.html` en retumilo. La interfaco, la filtrado kaj la legado de lokaj dosieroj funkcias sen interreto. Interreto necesas por: la citaĵ-generilo (Crossref, OpenLibrary) kaj, kompreneble, la eksteraj iloj kiujn vi malfermas.

## Licenco

MIT, laŭ la kapo de la aplikaĵo — vidu la dosieron LICENSE. Noto: la dosierujo `vendor/` enhavas triapartajn bibliotekojn kun siaj propraj licencoj, kiuj ne estas kovrataj de la MIT-licenco — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, laŭ la dosierkapo) kaj `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause laŭ la fonta projekto; la licenca teksto ne estas inkluzivita en la dosiero). Detaloj en [NOTICE.md](NOTICE.md).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

FreeDetect Hub estas unudosiera HTML-panelo ligita al 42 mane elektitaj senpagaj iloj por plagiato kaj AI-detekto. Algluu aŭ alŝutu tekston (.txt, .md, .docx, .pdf), alklaku "Kontroli ĉi tie" por kopii ĝin al la tondejo kaj malfermi la elektitan ilon. Ĝi inkluzivas DOI/ISBN-citaĵ-generilon (Crossref, OpenLibrary) kaj skanilon de halucinaciitaj referencoj. Interfaco en 15 lingvoj. Nur la citaĵaj funkcioj kontaktas la reton; loke estas konservata nur la lingva elekto.

## Revizio

Revizio: 2026-10-10 (dua rondo, 2026-10-11: aldonita NOTICE.md por la triapartaj komponantoj; noto pri humanizer-iloj) — kontrolite: la algluita teksto ne forlasas la paĝon (CSP `connect-src` nur `api.crossref.org` kaj `openlibrary.org`); riparita ligilo sen alirebla nomo (la mesaĝstrio "Malfermi en nova langeto") kaj la konzola bruo kaŭzita de `frame-ancestors` en la CSP-meta-etikedo (la direktivo estas ignorata en meta; protekto kontraŭ enkadrigo postulas HTTP-kapon).

## Historio / Ŝanĝolisto

### 2.1.0 — 2026-10-27
- Videbla averta panelo pri la nefidindeco de AI-detektiloj (8 lingvoj) kun fontoj en la README.
- Laŭvola reta DOI-kontrolo en la panelo pri Kontrolo de referencoj (Crossref, poste doi.org); "Skani enigitan tekston" ne plu markas DOI-ojn ekster Crossref kiel elpensitajn.
- Raportoj nun montras la veran version de la aplikaĵo; `https://doi.org` aldonita al CSP `connect-src`.
- Nova testo: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Korekto: la citaĵ-generilo ne plu raportas "neniu konekto" por validaj sed nekompletaj respondoj de Crossref/Open Library (mankanta dato, sennomaj aŭtoroj, malplenaj eldonistoj); CSP-haŝo rekalkulita.

### 1.3.7 — 2026-10-23

- Konservado: ŝlosiloj nun portas la aplikaĵan prefikson (`freedetect.lang`); ekzistantaj datenoj estas aŭtomate migrataj ĉe starto el la malnova(j) ŝlosilo(j) (`fdh_lang`), kaj pli malnovaj sekurkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.

### 1.3.3 — 2026-10-22
- Legebleco en poŝtelefono: la etikedoj de iloj kaj de la profilo iris de 10–11 px al 12 px; piedlinioj-ligiloj, la resumo "loka profilo" kaj la dosierkampo nun havas tuŝcelojn de almenaŭ 24 px.

### 1.3.2 — 2026-10-22
- Tradukkorekto: la juraj paneloj (privateco/GDPR, kuketoj, impresumo, kondiĉoj, alirebleco, teknologio) nun estas plene tradukitaj en la italan kaj la portugalan, la sciigo pri malŝaltita JavaScript listigas ĉiujn 8 lingvojn, kaj "Impressum" estas "Aviso legal" en la portugala.

### 14 oktobro 2026 (v1.1.0)
- Protekto de personaj datenoj antaŭ kopio al la tondejo (FFF.pii).
- Serĉo en la katalogo laŭ graveco, kun sinonimoj (FFF.search).
- Eksporto de profilo (.md). Komunaj moduloj core, label, bundle, search, pii; testoj: `tests/fff-r8.test.mjs`.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026
- La vortnombrilo sub la teksto kaj "Cuvinte" (Vortoj) en la loka profilo nun uzas la saman kalkulregulon (antaŭe: 33 kontraŭ 35 por la sama teksto).
- La citaĵ-generilo loke kontrolas la kontrolciferon de ISBN (ISBN-10 kaj ISBN-13) antaŭ ĉiu peto: malĝusta ISBN ricevas tuj mesaĝon, sen reto, en ĉiuj 15 lingvoj.
- La lingvoelektilo estis movita en orientilon (`header`): 0 axe-malobservoj, inkluzive de `region`.
- La mesaĝo pri neniu reto en la citaĵ-generilo nun estas eksplicita, en ĉiuj 15 lingvoj (antaŭe: "Failed to fetch").
- La 18 atributoj `onclick` en la HTML estis anstataŭigitaj per atributoj `data-*` kaj delegita aŭskultanto.
- La datoj "Lasta ĝisdatigo" en la juraj paĝoj: oktobro 2026.
- Serĉo en la katalogo de 42 iloj (kun eksplicita malplena stato) kaj panelo "Loka teksta profilo" kun senretaj priskribaj statistikoj (frazoj, variado, vortprovizo, DOI, ripetitaj frazoj); novaj tekstoj en la rumana kaj la angla.
- CSP: `script-src` per SHA-256-haŝo anstataŭ `'unsafe-inline'`.
