# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** kërkon internet për gjeneratorin e citimeve, skanimin/kontrollin e DOI-ve (Crossref, OpenLibrary, doi.org) dhe për mjetet e jashtme

Një panel i vetëm për 42 mjete falas zbulimi të plagjiaturës dhe të teksteve të gjeneruara nga IA, plus një gjenerator citimesh.

**Aplikacioni në internet:** https://chiuta.github.io/FreeDetect/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

FreeDetect Hub ("Ngjite një herë. Kontrollo kudo.") është një aplikacion HTML me një skedar të vetëm (me bibliotekat PDF dhe DOCX të përfshira në drejtorinë `vendor/`). Ngjitni ose ngarkoni një tekst një herë, pastaj zgjidhni nga një rrjet me 42 mjete të jashtme të përzgjedhura me dorë; teksti kopjohet në clipboard dhe mjeti i zgjedhur hapet në një skedë të re, ku e ngjitni.

Aplikacioni nuk bën vetë kontrollin: është një katalog dhe një ndihmë për rrjedhën e punës. Rezultatet e detektorëve mund të jenë të gabuara (pozitive të rreme), sidomos për tekste jo në anglisht, përfshirë rumanishten; aplikacioni e paralajmëron shprehimisht për këtë.

## Veçoritë

- Fusha e tekstit "Teksti juaj" për ngjitje të drejtpërdrejtë ose ngarkim të skedarëve `.txt`, `.md`, `.docx`, `.pdf`.
- Rrjeti i mjeteve me filtra sipas nivelit (Tier: fillestarë / profesionistë) dhe sipas kategorisë (IA, plagjiaturë, bibliografi, imazh etj.).
- Butoni "Kontrollo këtu" në çdo mjet: kopjon tekstin në clipboard dhe shfaq një banderolë me "Hap në skedë të re".
- Kërkim në katalog (emri, tema, kategoria; diakritikët shpërfillen), me numëruesin "n nga 42" dhe një mesazh të qartë kur nuk ka rezultate; Escape pastron kërkimin.
- "Profili lokal i tekstit (offline)": fjalë, fjali, gjatësia mesatare dhe ndryshueshmëria e saj, larmia e fjalorit, koha e leximit, DOI-t e gjetura dhe togfjalëshat tre-fjalësh të përsëritur. Këto janë statistika përshkruese, jo test plagjiature apo teksti të gjeneruar nga IA (paralajmërimi shfaqet në panel). Tekstet e reja për kërkimin dhe profilin janë përkthyer në rumanisht dhe anglisht; në gjuhët e tjera shfaqen në anglisht.
- Paneli "Rrjedha e punës" (një rrjedhë e rekomanduar me 7 hapa) dhe butoni "Pastro".
- Gjeneratori i citimeve: futni një DOI, ISBN ose URL, "Merr" kontrollon lokalisht shifrën kontrolluese të ISBN-së dhe merr metadatat nga Crossref / OpenLibrary dhe prodhon APA, MLA, Chicago ose BibTeX, me "Kopjo".
- "Skano tekstin e futur": gjen DOI-t në tekst dhe i kontrollon me Crossref, për të shënuar referenca që mund të jenë të shpikura.
- Ndërfaqe në 15 gjuhë (zgjedhësi 🌐): anglisht, rumanisht, frëngjisht, gjermanisht, spanjisht, portugalisht, italisht, holandisht, polonisht, rusisht, arabisht, kinezisht, japonisht, koreanisht, turqisht.
- Faqe për privatësinë/GDPR, cookies dhe njoftimin ligjor, lidhje Buy Me a Coffee.
- **Paralajmërim për besueshmërinë e detektorëve të IA-së (2.1.0):** një panel i hapur mbi rrjetin e mjeteve (8 gjuhë) thotë se pikët janë vlerësime, jo prova; se pozitivët e rremë janë më të shpeshtë për ata që shkruajnë në një gjuhë që nuk është e tyre amtare, për tekstet formale/teknike dhe për tekstet e shkurtra, dhe se rezultatet për gjuhë të ndryshme nga anglishtja (përfshirë rumanishten) janë edhe më pak të besueshme; dhe rekomandon të mos akuzohet askush vetëm në bazë të një pike (të kërkohen drafte, historiku i versioneve, burime, një shpjegim gojor; të ndiqet procedura e institucionit). Burimet: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI e tërhoqi AI Text Classifier në korrik 2023 për saktësi të ulët (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Kontroll DOI në internet pranë ISBN-së (2.1.0):** në panelin e Kontrollit të referencave, "Kontrollo DOI-t në internet" i kërkon, me kërkesë, Crossref-it (dhe doi.org kur Crossref nuk e njeh DOI-n) për çdo DOI: raporton DOI-t që nuk ekzistojnë, DOI-t e regjistruara gjetkë (p.sh. DataCite - nuk trajtohen si të shpikura), titujt që ndryshojnë nga hyrja dhe vitet e ndryshme. Dërgohen vetëm DOI-t (maks. 100 për çdo ekzekutim). Kontrolli i ISBN-së mbetet lokal (shifra kontrolluese); *një DOI ose ISBN e vlefshme prapëseprapë nuk provon se pohimi i cituar gjendet në burim*.
- "Skano tekstin e futur" nuk e quan më një DOI të regjistruar jashtë Crossref (p.sh. Zenodo/DataCite) "ndoshta të shpikur".

## Veçori të reja (1.1.0)

- **Kontroll i të dhënave personale para "Kontrollo këtu"**: teksti skanohet lokalisht; nëse shfaqen email-e, numra telefoni, IBAN-e, CNP (numra personalë identifikimi rumunë) etj., mund t'i maskoni, të vazhdoni ose të anuloni. Maskohet vetëm teksti i kopjuar në clipboard; fusha e tekstit mbetet e pandryshuar.
- **Kërkim në katalog sipas rëndësisë**, me sinonime (plagiat/plagiarism, AI/GPT, citare etj.) dhe tolerancë ndaj gabimeve të shtypit; pranë numëruesit shfaqet "· sipas rëndësisë". Përputhja e vjetër fjalë për fjalë mbetet.
- **"Eksporto profilin (.md)"**: ruan profilin lokal të tekstit si skedar Markdown (statistikat, jo tekstin).
- Modulet e përbashkëta "fff-kit" janë të përfshira; kopja `.fff.json` nga dialogu i versionit përmban vetëm gjuhën e ndërfaqes.
- Tekstet e reja janë në të 15 gjuhët e ndërfaqes; **përkthimet nuk janë kontrolluar nga folës amtarë.**

## Veçori të reja (2.0.0)

- **Paneli i Kontrollit të referencave**: ngjitni një bibliografi (një hyrje për rresht, për paragraf, ose të numëruar `[1]`/`1.`) dhe çdo hyrje vlerësohet lokalisht: shifra kontrolluese e ISBN-10/13, formati i DOI-së (dhe lidhjet e vjetra `dx.doi.org`/`http`), vite të pamundura (në të ardhmen ose para 1450), struktura e ngjashme me APA/IEEE, formati i autorëve dhe dublikatat (e njëjta DOI/ISBN, tekst i njëjtë ose pothuajse i njëjtë).
- Statusi për çdo hyrje (OK / rishiko / gabim), **eksport `.md`** dhe **printim** (fletë e posaçme). Asgjë nuk del nga shfletuesi; një format i vlefshëm nuk provon se burimi ekziston — për këtë përdorni "Skano tekstin e futur" (Crossref).
- Vargjet e reja ekzistojnë në 8 gjuhë (ro, en, fr, de, es, pt, it, hu); gjuhët e tjera të ndërfaqes shfaqin anglisht.

## Udhëzues përdorimi

1. Hapni faqen dhe, nëse dëshironi, ndryshoni gjuhën nga zgjedhësi 🌐 (zgjedhja mbahet mend).
2. Ngjitni tekstin te "Teksti juaj" ose ngarkoni një skedar `.txt`, `.md`, `.docx` ose `.pdf`.
3. Përdorni filtrat Tier dhe Kategoria për të ngushtuar rrjetin e mjeteve.
4. Shtypni "Kontrollo këtu" te 2–3 detektorë; teksti kopjohet automatikisht në clipboard.
5. Në banderolën që shfaqet, shtypni "Hap në skedë të re", pastaj ngjitni tekstin (Ctrl+V / Cmd+V) në mjetin e hapur.
6. Krahasoni rezultatet: një sinjal i vetëm nuk është provë.
7. Për referencat: hapni "Gjeneratori i citimeve", futni një DOI/ISBN dhe shtypni "Merr", ose shtypni "Skano tekstin e futur" për të kontrolluar DOI-t në tekst.
8. "Pastro" e boshatis fushën e tekstit.

Tastiera: Enter në fushën e gjeneratorit të citimeve e ekzekuton; Escape në fushën e kërkimit e pastron; nuk ka shkurtore të tjera.

## Privatësia dhe rrjeti

- Lokalisht: vetëm gjuha e ndërfaqes (`freedetect.lang`) mbahet në `localStorage`. Teksti juaj nuk ruhet.
- Teksti i ngjitur nuk dërgohet askund nga aplikacioni. Të vetmet kërkesa rrjeti të faqes janë ato të gjeneratorit të citimeve dhe të kontrolleve të DOI-ve, kur i përdorni: `api.crossref.org` (DOI, skanimi dhe kontrolli i DOI-ve në internet), `openlibrary.org` (ISBN) dhe, vetëm për një DOI që Crossref nuk e njeh, `doi.org` (kontrolli i regjistrimit; që nga 2.1.0).
- Kërkesat drejt Crossref përmbajnë DOI-n e kërkuar, adresën tuaj IP dhe parametrin `mailto=alexio@trom.tf` (adresa e kontaktit e autorit, e përdorur për "polite pool"); ato drejt OpenLibrary përmbajnë ISBN-në dhe IP-në. "Skano tekstin e futur" dërgon te Crossref vetëm DOI-t e gjetura në tekst, jo tekstin e plotë.
- Kur përdorni "Kontrollo këtu", teksti arrin te shërbimi i zgjedhur i palës së tretë përmes ngjitjes suaj dhe i nënshtrohet politikës së tij.
- Faqja përmban lidhje (jo kërkesa automatike) drejt dhjetëra shërbimeve të palëve të treta, drejt Buy Me a Coffee dhe drejt faqeve të autorit.

## Mohim përgjegjësie

Mjetet e listuara janë shërbime të palëve të treta; rezultatet e detektorëve të plagjiaturës dhe të teksteve të gjeneruara nga IA mund të jenë të gabuara (pozitive të rreme), sidomos për rumanishten, dhe nuk përbëjnë provë. Katalogu përfshin edhe mjete "humanizer"/parafrazimi, të listuara si të tilla, pa rekomanduar kapërcimin e rregullave të integritetit akademik. Markat tregtare u përkasin pronarëve të tyre (emra tregtarë të mbajtësve të tyre, të përdorur përshkruar). Mjetet "humanizer" mbahen në katalog vetëm si informacion për atë që ekziston në treg; autori nuk i rekomandon për kapërcimin e rregullave të integritetit akademik, dhe përdorimi i tyre në punë që u nënshtrohen këtyre rregullave mbetet përgjegjësi e përdoruesit.

## Ekzekutimi lokal / offline

Shkarkoni repozitorin (skedarin `index.html` dhe drejtorinë `vendor/`) dhe hapni `index.html` në një shfletues. Ndërfaqja, filtrimi dhe leximi i skedarëve lokalë funksionojnë pa internet. Interneti nevojitet për: gjeneratorin e citimeve (Crossref, OpenLibrary) dhe, natyrisht, për mjetet e jashtme që hapni.

## Licenca

MIT, sipas kokës së aplikacionit — shihni skedarin LICENSE. Shënim: drejtoria `vendor/` përmban biblioteka të palëve të treta me licencat e tyre, të cilat nuk mbulohen nga licenca MIT — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, sipas kokës së skedarit) dhe `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause sipas projektit burimor; teksti i licencës nuk është i përfshirë në skedar). Detaje te [NOTICE.md](NOTICE.md).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje në anglisht

FreeDetect Hub është një panel HTML me një skedar të vetëm që lidh me 42 mjete falas të përzgjedhura me dorë për plagjiaturë dhe zbulim të IA-së. Ngjitni ose ngarkoni tekst (.txt, .md, .docx, .pdf), klikoni "Kontrollo këtu" për ta kopjuar në clipboard dhe për të hapur mjetin e zgjedhur. Përfshin një gjenerator citimesh DOI/ISBN (Crossref, OpenLibrary) dhe një skaner referencash të halucinuara. Ndërfaqe në 15 gjuhë. Vetëm funksionet e citimeve kontaktojnë rrjetin; lokalisht ruhet vetëm zgjedhja e gjuhës.

## Auditimi

Auditim: 2026-10-10 (raundi 2, 2026-10-11: shtuar NOTICE.md për përbërësit e palëve të treta; shënim për mjetet humanizer) — verifikuar: teksti i ngjitur nuk del nga faqja (CSP `connect-src` vetëm `api.crossref.org` dhe `openlibrary.org`); u korrigjua një lidhje pa emër të aksesueshëm (banderola "Hap në skedë të re") dhe zhurma në konsolë e shkaktuar nga `frame-ancestors` në etiketën meta të CSP (direktiva shpërfillet në meta; mbrojtja nga ngulitja kërkon një kokë HTTP).

## Historiku / Regjistri i ndryshimeve

### 2.1.0 — 2026-10-27
- Panel i dukshëm paralajmërimi për jobesueshmërinë e detektorëve të IA-së (8 gjuhë) me burime në README.
- Kontroll opsional DOI në internet në panelin e Kontrollit të referencave (Crossref, pastaj doi.org); "Skano tekstin e futur" nuk i shënon më si të shpikura DOI-t jashtë Crossref.
- Raportet tani tregojnë versionin real të aplikacionit; `https://doi.org` u shtua në CSP `connect-src`.
- Test i ri: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Korrigjim: gjeneratori i citimeve nuk raporton më "pa lidhje" për përgjigje të vlefshme por jo të plota nga Crossref/Open Library (datë që mungon, autorë pa emër, botues të zbrazët); hashi i CSP u rillogarit.

### 1.3.7 — 2026-10-23

- Ruajtja: çelësat tani mbajnë prefiksin e aplikacionit (`freedetect.lang`); të dhënat ekzistuese migrohen automatikisht gjatë nisjes nga çelësi/çelësat e vjetër (`fdh_lang`), dhe kopjet rezervë më të vjetra `.fff.json` importohen ende (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit. Zonat e prekjes/teksti u korrigjuan në aplikacion.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.3.3 — 2026-10-22
- Lexueshmëria në celular: etiketat e mjeteve dhe etiketat e profilit u rritën nga 10–11 px në 12 px; lidhjet e fundfaqes, përmbledhja e "profilit lokal" dhe fusha e skedarit tani kanë zona prekjeje prej të paktën 24 px.

### 1.3.2 — 2026-10-22
- Korrigjim përkthimi: panelet ligjore (privatësia/GDPR, cookies, njoftimi ligjor, kushtet, aksesueshmëria, teknologjia) tani janë përkthyer plotësisht në italisht dhe portugalisht, njoftimi për JavaScript të çaktivizuar rendit të 8 gjuhët, dhe "Impressum" është "Aviso legal" në portugalisht.

### 14 tetor 2026 (v1.1.0)
- Mbrojtja e të dhënave personale para kopjimit në clipboard (FFF.pii).
- Kërkim në katalog sipas rëndësisë, me sinonime (FFF.search).
- Eksporti i profilit (.md). Module të përbashkëta core, label, bundle, search, pii; teste: `tests/fff-r8.test.mjs`.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Numëruesi i fjalëve nën tekst dhe "Cuvinte" (Fjalë) në profilin lokal tani përdorin të njëjtin rregull numërimi (më parë: 33 kundrejt 35 për të njëjtin tekst).
- Gjeneratori i citimeve kontrollon lokalisht shifrën kontrolluese të ISBN-së (ISBN-10 dhe ISBN-13) para çdo kërkese: një ISBN e gabuar merr menjëherë një mesazh, pa rrjet, në të 15 gjuhët.
- Zgjedhësi i gjuhës u zhvendos në një landmark (`header`): 0 shkelje axe, përfshirë `region`.
- Mesazhi i gabimit pa rrjet në gjeneratorin e citimeve tani është i qartë, në të 15 gjuhët (më parë: "Failed to fetch").
- 18 atributet `onclick` në HTML u zëvendësuan me atribute `data-*` dhe një dëgjues të deleguar.
- Datat "Përditësimi i fundit" në faqet ligjore: tetor 2026.
- Kërkim në katalogun me 42 mjete (me gjendje të zbrazët të shprehur qartë) dhe një panel "Profili lokal i tekstit" me statistika përshkruese offline (fjali, ndryshueshmëri, fjalor, DOI, togfjalësha të përsëritur); tekste të reja në rumanisht dhe anglisht.
- CSP: `script-src` me hash SHA-256 në vend të `'unsafe-inline'`.
