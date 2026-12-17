# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** trebul internet pe generatoro e citatenqo, pe scanirimos/rodipe e DOI-ngo (Crossref, OpenLibrary, doi.org) thaj pe avrutne instrumente

Jek panelo vash 42 bi-love instrumente vash te arakhel plagiatos thaj texte kerde katar AI, thaj jek generatoro e citatenqo.

**Aplikacia online:** https://chiuta.github.io/FreeDetect/

![Fotografia e ekranosqi](screenshot.en.png)

## So si

FreeDetect Hub ("Thov jekhvar. Dikh sa thaj sa.") si jek aplikacia HTML ande jek file (le bibliotekenca PDF thaj DOCX ande direktoria `vendor/`). Thos vaj ladines jekhvar jek text, pale cines andar jek mreja 42 instrumente avrutne, alosarde yekhe-yekhe; o text kopirines ande clipboard thaj o instrumento so alosardan putrel ande nevi tab, kaj les thos.

I aplikacia korkori na kerel o dikhipe: si jek katalogo thaj jek ghiavipe vash buti. O rezultatura e detektorenqe šaj te ovel xalado (fals pozitivo), maj but vash texte na ando englezitko čhib, vi ando rumunikano; i aplikacia phenel kadava putardes.

## Funkcii

- Kutija e textosqi "Ćiro text" vash te thos direkto vaj te ladines file `.txt`, `.md`, `.docx`, `.pdf`.
- Mreja e instrumentenqi le filtrenca pal nivelo (Tier: začinime / profesionalcura) thaj pal kategoria (AI, plagiatos, bibliografia, fotografia thaj aver).
- Buton "Dikh kate" pe sakon instrumento: kopirinel o text ande clipboard thaj sikavel jek banero le "Putar ande nevi tab".
- Rodipe ando katalogo (nav, tema, kategoria; o diakritikurja na lel pe ande godi), le numaratoresa "n katar 42" thaj jek sikhlo mesaji kana nane rezultatura; Escape čhinel o rodipe.
- "Lokalno profilo e textosko (offline)": lava, propozicie, maškaruni lungimos thaj lakri variacia, bari e lavengi, vriama vash te genes, DOI-nge arakhle thaj fraze trin lavendar so ripinen pe. Si deskriptivo statistika, na probacia vash plagiatos vaj text kerdo katar AI (o phandipe sikavel pe ando panelo). O neve texte vash o rodipe thaj o profilo si ladine ande rumunikani thaj englezitko čhib; ande avre čhiba sikaven pe englezitkones.
- Panelo "Buti" (jek ripinde plano andar 7 pašiva) thaj buton "Čhin".
- Generatoro e citatenqo: thos jek DOI, ISBN vaj URL, "Lel" kontrolinel lokalno o kontrolno numero e ISBN-esko thaj lel e metadatura katar Crossref / OpenLibrary thaj kerel APA, MLA, Chicago vaj BibTeX, le "Kopirin".
- "Scanir o text so thodan": arakhel o DOI ando text thaj kontrolinel len pe Crossref, te sikavel e referincie so šaj te ovel curde andar o šero.
- Interfejso ande 15 čhiba (alosaripe 🌐): englezitko, rumunikano, franciko, nemcko, spaniko, portugalo, italiko, olandesko, polako, rusiko, arabo, chinezo, japonezo, koreano, turcko.
- Fajle vash privatnimos/GDPR, cookies thaj legalno nav, linkurja ko Buy Me a Coffee.
- **Phandipe vash o pharipe e detektorengo AI (2.1.0):** jek putardo panelo opral i mreja e instrumentenqi (ande 8 čhiba) phenel hoj o punkturja si kalkulacie, na probacia; hoj o fals pozitivo si maj but vash manuša so na si lenqe niposki čhib, vash formalo/teknikalo text thaj vash cinore texte, thaj hoj o rezultatura vash avre čhiba sar o englezitko (vi o rumunikano) si vi maj tikno pharipe; thaj ripinel te na akuzines khanikas samo pal jek punkto (manges čorne verzie, istoria e versiongi, resursi, zuralo ahalipe; te ankalen e procedura e institucijaqi). Resursi: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI withdrew its AI Text Classifier in July 2023 for low accuracy (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Online rodipe e DOI-nge paše e ISBN (2.1.0):** ando panelo vash o rodipe e referincienqo, "Rod e DOI online" puchel e Crossref (thaj e doi.org kana o Crossref na džanel o DOI) vash sakon DOI, kana manges: sikavel o DOI so nane, o DOI registrime aver than (sar DataCite - na lel pe sar curdo andar o šero), o nava so si aver sar ando ripinipe thaj aver berša. Bičhalen pe samo o DOI (maksimum 100 pe jek kerdipe). O rodipe e ISBN-esko ačhol lokalno (kontrolno numero); *jek lačho DOI vaj ISBN vi akana na sikavel hoj i phenimos citime si ando resurso*.
- "Scanir o text so thodan" na vorbil maj, hoj jek DOI registrime avri katar Crossref (sar Zenodo/DataCite) si "šaj curdo andar o šero".

## Neve funkcii (1.1.0)

- **Kontrolo e personale datenqo angla "Dikh kate"**: o text scanil pe lokalno; te sikavna pe e-mailurja, telefonoskere numera, IBAN, CNP (rumunikane personale numera) thaj aver, šaj te garaves, te džas angle vaj te na kerea khanči. Garavel pe samo o text kopirime ande clipboard; i kutija e textosqi ačhol sar isi.
- **Rodipe ando katalogo pal relevantnosia**, le sinonimurjenca (plagiat/plagiarism, AI/GPT, citare thaj aver) thaj le toleranca vash čhibaqe kerdine greshale; paše o numaratoro sikavel pe "· după relevanță" (pal relevantnosia). O purano literalo rodipe ačhol.
- **"Export e profilosko (.md)"**: garavel o lokalno profilo e textosko sar Markdown file (statistika, na o text).
- O jekhutne moduli "fff-kit" si thode andre; i kopia `.fff.json` andar o dialogo e versiaqo ćhivel samo i čhib e interfejsoski.
- O neve texte si ande sa e 15 čhiba e interfejsoske; **o ladipa na si dikhle katar manuša so e čhib džanen sar da-ćhib.**

## Neve funkcii (2.0.0)

- **Panelo vash o rodipe e referincienqo**: thos jek bibliografia (jek zapiso pe rig, pe paragrafo vaj numerime `[1]`/`1.`) thaj sakon zapiso kontrolil pe lokalno: kontrolno numero ISBN-10/13, formato e DOI-esko (vi o phurane linkurja `dx.doi.org`/`http`), berša so našti te ovel (anglune vaj angle 1450), struktura sar APA/IEEE, formato e autorengo thaj duplikaturja (o isto DOI/ISBN, jekhutno vaj paše jekhutno text).
- Statuso pe sakon zapiso (OK / dikh pale / greshalo), **export `.md`** thaj **printirimos** (kuči rig e kaghazosqi). Khanči na džal avri andar o browser; jek lačho formato na sikavel hoj o resurso si; hasnavar "Scanir o text so thodan" (Crossref) vash kada.
- O neve lava si ande 8 čhiba (ro, en, fr, de, es, pt, it, hu); o avre čhiba e interfejsoske sikaven englezitko.

## Ghiavipe e hasnitorosqo

1. Putar i rig thaj, te manges, ruper i čhib katar o alosaripe 🌐 (o alosaripe ripinel pe).
2. Thos o text ando "Ćiro text" vaj ladin jek file `.txt`, `.md`, `.docx` vaj `.pdf`.
3. Hasnavar o filtrurja Tier thaj Kategoria te tikinares i mreja e instrumentenqi.
4. Našav "Dikh kate" pe 2–3 detektora; o text kopirinel pe korkoro ande clipboard.
5. Ando banero so avel, našav "Putar ande nevi tab", pale thos o text (Ctrl+V / Cmd+V) ando instrumento so putrada.
6. Resprinav o rezultatura: jek korkoro semnalo na si probacia.
7. Vash referincie: putar "Generatoro e citatenqo", thos jek DOI/ISBN thaj našav "Lel", vaj našav "Scanir o text so thodan" te dikhes o DOI ando text.
8. "Čhin" čhorel i kutija e textosqi.

Tastatura: Enter ando fajlo e generatoreske e citatenqo mothol les te kerel buti; Escape ando fajlo e rodipeske čhorel les; nane aver shortcuts.

## Privatnimos thaj mreja

- Lokalno: ando `localStorage` ripinel pe samo i čhib e interfejsoski (`freedetect.lang`). O ćiro text na ripinel pe.
- O text so thodan na bičhalel pe khatar katar i aplikacia. O jekhe mrežake lilvarde e rigaqe si kodola e generatoreske e citatenqe thaj e rodipnengo DOI, kana len hasnaves: `api.crossref.org` (DOI, scanirimos thaj online rodipe e DOI-nge), `openlibrary.org` (ISBN) thaj, samo vash jek DOI so o Crossref na džanel les, `doi.org` (kontrolo e registraciaqo; katar 2.1.0).
- O lilvarde ko Crossref si le DOI so rodel pe, ćiri IP adresa thaj o parametro `mailto=alexio@trom.tf` (o kontaktno adreso e autoroski, hasnavdo vash "polite pool"); kodola ko OpenLibrary si le ISBN thaj i IP. "Scanir o text so thodan" bičhalel ko Crossref samo o DOI so arakhle ando text, na sa o text.
- Kana hasnaves "Dikh kate", o text ashel ko alosardo trito servisi pal ćiro thoviben thaj ačhol tele leski politika.
- I rig si linkurja (na automatikane lilvarde) pe desa trito servisurja, ko Buy Me a Coffee thaj ko sajtura e autoroske.

## Na len pe pe pharipe

O instrumente so si ande lista si trito servisurja; o rezultatura e detektorenqe vash plagiatos thaj texte kerde katar AI šaj te ovel xalade (fals pozitivo), maj but vash i rumunikani čhib, thaj na si probacia. O katalogo ćhivel vi instrumente "humanizer"/parafrazirimos, ripinde sar kodola, bi te ripinel te na ankalen e rujnaqe e akademikane čačimaske. O markurja si e gazdengo (komercialo nava e gazdengo, hasnavde deskriptivo). O instrumente "humanizer" ačhen ando katalogo samo sar informacia pal so si ando piaco; o autoro na ripinel len te na ankalen e rujnaqe e akademikane čačimaske, thaj o hasnaripe lengo ande buti so si tele kodola rujna ačhol pe phari e hasnitoroske.

## Te bešes lokalno / offline

Ladin o repozitorio (o file `index.html` thaj i direktoria `vendor/`) thaj putar `index.html` ando browser. O interfejso, o filtririmos thaj o genipe e lokale filenqo kerel buti bi internetosko. Internet trebul vash: o generatoro e citatenqo (Crossref, OpenLibrary) thaj, kana, o avrutne instrumente so putres.

## Licenca

MIT, pal o šero e aplikaciako — dikh o file LICENSE. Ripin: i direktoria `vendor/` ćhivel trite bibliotekes lenqi licenci, so na si tele i licenca MIT — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, pal o šero e filesko) thaj `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause pal o projekto andar savo avilo; o text e licencako nane ando file). Maj but ando [NOTICE.md](NOTICE.md).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rekapitulacia ande englezitko čhib

FreeDetect Hub si jek HTML dashboard ande jek file so phandel pe 42 alosarde bi-love instrumente vash plagiatos thaj AI-detekcia. Thos vaj ladin text (.txt, .md, .docx, .pdf), našav "Dikh kate" te kopires les ande clipboard thaj te putres o alosardo instrumento. Ćhivel jek generatoro e citatenqo pal DOI/ISBN (Crossref, OpenLibrary) thaj jek scaniro e halucinirime referincienqo. UI ande 15 čhiba. Samo o funkcii e citatenqe džan ko mreža; lokalno ripinel pe samo o alosaripe e čhibako.

## Audito

Audito: 2026-10-10 (rundo 2, 2026-10-11: NOTICE.md thodo vash o trite komponenti; ripinipe pal o instrumente humanizer) — kontrolime: o text so thodan na džal avri andar i rig (CSP `connect-src` samo `api.crossref.org` thaj `openlibrary.org`); sasti kerdo jek link bi nav so šaj te hasnavel pe (o banero "Putar ande nevi tab") thaj o shumo ando konsolo kerdo katar `frame-ancestors` ando meta-tag CSP (i direktiva ignorinel pe ando meta; i arakhipe katar framing mangel jek HTTP header).

## Istoria / Lista e rupipengi

### 2.1.0 — 2026-10-27
- Dikhlo panelo vash o phandipe pal o na-pačipe e detektorengo AI (8 čhiba) le resursenca ando README.
- Opcionalo online rodipe e DOI-nge ando panelo vash o rodipe e referincienqo (Crossref, pale doi.org); "Scanir o text so thodan" na ripinel maj o DOI avri katar Crossref sar curde andar o šero.
- O raporturja sikaven akana i čači versia e aplikaciaqi; `https://doi.org` thodo ando CSP `connect-src`.
- Neva proba: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Sasto kerdo: o generatoro e citatenqo na phenel maj "nane konekcia" vash lačhe numa na kompletne zhuvapa katar Crossref/Open Library (naj data, autora bi nav, zuvde izdatora); o hash e CSP kerdo pale.

### 1.3.7 — 2026-10-23

- Garavipe: o ključurja si akana le prefikso e aplikaciako (`freedetect.lang`); o datenqe so si, miigrin pe korkoro ko startipe katar o purano(e) ključo(a) (`fdh_lang`), thaj o maj phurane backup `.fff.json` ladin pe vi akana (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: zonurja vash o pipe thaj minimalo baripe e textosko. Zonurja/text sastarde ande aplikacia.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteraciencar, arakhipe katar clickjacking.

### 1.3.3 — 2026-10-22
- Genipe ko mobilo: o tagurja e instrumentenqe thaj o labelurja e profilosqe gele katar 10–11 px ko 12 px; o linkurja katar o tele, o rezumato "lokalno profilo" thaj o fajlo e filesko si akana le zonenca e pipesko maj tikno 24 px.

### 1.3.2 — 2026-10-22
- Sastaripe e ladipasko: o legalne paneluri (privatnimos/GDPR, cookies, legalno nav, kondicie, dostupnimos, tehnologia) si akana sa ladine ande italiko thaj portugalo, o phandipe kana JavaScript si skindo sikavel sa e 8 čhiba, thaj "Impressum" si "Aviso legal" ando portugalo.

### 14 oktombri 2026 (v1.1.0)
- Arakhipe e personale datenqo angla te kopires ande clipboard (FFF.pii).
- Rodipe ando katalogo pal relevantnosia, le sinonimurjenca (FFF.search).
- Export e profilosko (.md). Jekhutne moduli core, label, bundle, search, pii; probe: `tests/fff-r8.test.mjs`.

### 12 oktombri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data e ultimone nevipaski sikavel pe ande aplikacia

### 11 oktombri 2026
- O numaratoro e lavengo tele o text thaj "Cuvinte" (Lava) ando lokalno profilo hasnaven akana i isi regula e numarimaski (angle: 33 maškar 35 vash o isto text).
- O generatoro e citatenqo kontrolinel lokalno o kontrolno numero e ISBN-esko (ISBN-10 thaj ISBN-13) angla sakon lilvardo: jek xalado ISBN lel jek direkto mesaji, bi mreža, ande sa e 15 čhiba.
- O alosaripe e čhibako zhuvgardo ande jek orientiri (`header`): 0 xalade axe, vi `region`.
- O mesaji vash nane mreža ando generatoro e citatenqo si akana sikhlo, ande sa e 15 čhiba (angle: "Failed to fetch").
- O 18 atributurja `onclick` ando HTML si pheravde le atributurjenca `data-*` thaj jek delegirimo listener.
- O datumurja "Ultimo nevipe" ando legalne rigi: oktombri 2026.
- Rodipe ando katalogo e 42 instrumentengo (le sikhle zuvde stareja) thaj jek panelo "Lokalno profilo e textosko" le offline deskriptive statistikenca (propozicie, variacia, bari e lavengi, DOI, ripinde fraze); neve texte ande rumunikani thaj englezitko čhib.
- CSP: `script-src` pal hash SHA-256 ando than `'unsafe-inline'`.
