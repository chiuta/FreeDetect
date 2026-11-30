# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 22 novembris 2026

**Status:** stabilis · **Sine rete:** reti interretiali eget ad generatorem citationum, ad DOI perscrutandum et comprobandum (Crossref, OpenLibrary, doi.org) et ad instrumenta externa

Una tabula pro 42 instrumentis gratuitis ad plagium et textus ab intellegentia artificiali factos detegendos, cum generatore citationum.

**Applicatio in rete:** https://chiuta.github.io/FreeDetect/

![Imago exemplaris](screenshot.en.png)

## Quid sit

FreeDetect Hub ("Semel insere. Ubique proba.") est applicatio HTML in uno plica (bibliothecis PDF et DOCX in directorio `vendor/` inclusis). Textum semel inseris vel imponis, deinde ex tabula 42 instrumentorum externorum manu electorum eligis; textus in clipboard exscribitur et instrumentum electum in nova tabula aperitur, in quam eum inseris.

Applicatio ipsa non probat: est catalogus et adiumentum ordinis laboris. Detectorum eventus falsi esse possunt (falsa positiva), praesertim in textibus non Anglicis, Romanicis quoque; applicatio hoc aperte monet.

## Facultates

- Area textus "Textus tuus" ad inserendum directe vel ad imponendas plicas `.txt`, `.md`, `.docx`, `.pdf`.
- Tabula instrumentorum cum filtris secundum gradum (Tier: incipientes / periti) et secundum categoriam (AI, plagium, bibliographia, imago etc.).
- Bottonus "Hic proba" in quovis instrumento: textum in clipboard exscribit et vexillum cum "Aperi in nova tabula" ostendit.
- Quaestio in catalogo (nomen, argumentum, categoria; signa diacritica neglegentur), cum numeratore "n de 42" et nuntio claro cum nihil invenitur; Escape quaestionem purgat.
- "Profilum textus locale (sine rete)": verba, sententiae, longitudo media eiusque varietas, varietas vocabulorum, tempus legendi, DOI inventa et locutiones trium verborum repetitae. Hae sunt statisticae descriptivae, non probatio plagii vel textus ab intellegentia artificiali facti (monitio in tabula ostenditur). Textus novi ad quaestionem et profilum in linguam Romanicam et Anglicam translati sunt; in ceteris linguis Anglice apparent.
- Tabula "Ordo laboris" (series 7 gradium commendata) et bottonus "Purga".
- Generator citationum: DOI, ISBN vel URL inseris, "Affer" localiter numerum comprobationis ISBN examinat et metadata a Crossref / OpenLibrary adfert, et APA, MLA, Chicago vel BibTeX gignit, cum "Exscribe".
- "Perscrutare textum insertum": DOI in textu invenit et per Crossref comprobat, ut referentias fortasse confictas indicet.
- Interfacies in 15 linguis (selector 🌐): Anglica, Romanica, Francogallica, Germanica, Hispanica, Lusitana, Italica, Nederlandica, Polonica, Russica, Arabica, Sinica, Iaponica, Coreana, Turcica.
- Paginae secreti/GDPR, crustulorum (cookies) et notae legalis, nexus ad Buy Me a Coffee.
- **Monitio de fide detectorum AI (2.1.0):** tabula aperta supra tabulam instrumentorum (8 linguis) dicit aestimationes esse, non probationes; falsa positiva frequentiora esse in scriptoribus qui lingua non patria scribunt, in textu formali/technico et in textibus brevibus, et eventus in aliis linguis quam Anglica (Romanica quoque) etiam minus fidos esse; et suadet ne quis ex sola aestimatione accusetur (rogentur exemplaria prima, historia versionum, fontes, explicatio oralis; procedura institutionis sequatur). Fontes: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI withdrew its AI Text Classifier in July 2023 for low accuracy (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Comprobatio DOI in rete iuxta ISBN (2.1.0):** in tabula Comprobationis referentiarum, "Comproba DOI in rete" Crossref (et doi.org cum Crossref DOI ignorat) de quoque DOI rogat, ad petitionem: refert DOI quae non exstant, DOI alibi registrata (e.g. DataCite - non ut conficta habentur), titulos qui ab inscriptione differunt et annos diversos. Solum DOI mittuntur (max. 100 in una cursu). Comprobatio ISBN localis manet (numerus comprobationis); *DOI vel ISBN validum tamen non probat assertionem citatam in fonte esse*.
- "Perscrutare textum insertum" non iam DOI extra Crossref registratum (e.g. Zenodo/DataCite) "fortasse confictum" vocat.

## Facultates novae (1.1.0)

- **Comprobatio datorum personalium ante "Hic proba"**: textus localiter perscrutatur; si inveniuntur inscriptiones electronicae, numeri telephonici, IBAN, CNP (numeri identitatis personalis Romanici) etc., potes velare, pergere vel abrogare. Solum textus in clipboard exscriptus velatur; area textus immutata manet.
- **Quaestio in catalogo secundum pertinentiam**, cum synonymis (plagiat/plagiarism, AI/GPT, citare etc.) et tolerantia errorum scribendi; "· după relevanță" (secundum pertinentiam) iuxta numeratorem apparet. Vetus congruentia litteralis manet.
- **"Exporta profilum (.md)"**: profilum textus locale ut plicam Markdown servat (statisticas, non textum).
- Moduli communes "fff-kit" includuntur; exemplar `.fff.json` ex dialogo versionis solum linguam interfaciei continet.
- Textus novi in omnibus 15 linguis interfaciei sunt; **translationes a locutoribus nativis non comprobatae sunt.**

## Facultates novae (2.0.0)

- **Tabula Comprobationis referentiarum**: insere bibliographiam (una inscriptio in linea, in paragrapho, vel numerata `[1]`/`1.`) et quaeque inscriptio localiter valida redditur: numerus comprobationis ISBN-10/13, forma DOI (et nexus veteres `dx.doi.org`/`http`), anni impossibiles (futuri vel ante 1450), structura APA/IEEE similis, forma auctorum et duplicata (idem DOI/ISBN, textus idem vel fere idem).
- Status per inscriptionem (OK / recensendum / error), **exportatio `.md`** et **impressio** (pagina propria). Nihil e navigatro exit; forma valida non probat fontem exstare — ad id utere "Perscrutare textum insertum" (Crossref).
- Series novae in 8 linguis exstant (ro, en, fr, de, es, pt, it, hu); aliae linguae interfaciei Anglice ostendunt.

## Instructiones usus

1. Aperi paginam et, si vis, linguam muta ex selectore 🌐 (electio memoriae mandatur).
2. Insere textum in "Textus tuus" vel impone plicam `.txt`, `.md`, `.docx` vel `.pdf`.
3. Utere filtris Tier et Categoriae ad tabulam instrumentorum coartandam.
4. Preme "Hic proba" in 2–3 detectoribus; textus automatice in clipboard exscribitur.
5. In vexillo quod apparet, preme "Aperi in nova tabula", deinde insere textum (Ctrl+V / Cmd+V) in instrumentum apertum.
6. Eventus confer: unum signum non est probatio.
7. Pro referentiis: aperi "Citation Generator", insere DOI/ISBN et preme "Affer", vel preme "Perscrutare textum insertum" ad DOI in textu comprobanda.
8. "Purga" aream textus vacuat.

Tabulatura: Enter in campo generatoris citationum eum exsequitur; Escape in campo quaestionis eum purgat; aliae compendiariae non exstant.

## Secretum et rete

- Localiter: solum lingua interfaciei (`freedetect.lang`) in `localStorage` servatur. Textus tuus non servatur.
- Textus insertus ab applicatione nusquam mittitur. Solae petitiones paginae ad rete sunt eae generatoris citationum et comprobationum DOI, cum eis uteris: `api.crossref.org` (DOI, perscrutatio et comprobatio DOI in rete), `openlibrary.org` (ISBN) et, solum pro DOI quod Crossref ignorat, `doi.org` (comprobatio registrationis; inde a 2.1.0).
- Petitiones ad Crossref continent DOI quaesitum, inscriptionem IP tuam et parametrum `mailto=alexio@trom.tf` (inscriptionem contactus auctoris, ad "polite pool" adhibitam); eae ad OpenLibrary continent ISBN et IP. "Perscrutare textum insertum" ad Crossref solum DOI in textu inventa mittit, non totum textum.
- Cum "Hic proba" uteris, textus ad servitium tertiae partis electum per insertionem tuam pervenit et sub eius norma cadit.
- Pagina nexus continet (non petitiones automaticas) ad decem tertiarum partium servitia, ad Buy Me a Coffee et ad loca auctoris.

## Exclusio responsabilitatis

Instrumenta enumerata sunt servitia tertiarum partium; eventus detectorum plagii et textus ab intellegentia artificiali facti falsi esse possunt (falsa positiva), praesertim pro lingua Romanica, nec probationem constituunt. Catalogus etiam instrumenta "humanizer"/paraphrasis includit, ut talia enumerata, sine commendatione regulas integritatis academicae eludendi. Nomina mercatoria ad dominos suos pertinent (nomina commercialia possessorum, descriptive adhibita). Instrumenta "humanizer" in catalogo servantur solum ut informatio de eo quod in mercatu exstat; auctor ea non commendat ad regulas integritatis academicae eludendas, et usus eorum in operibus eis regulis subiectis in responsabilitate usoris manet.

## Cursus localis / sine rete

Repositorium deduc (plicam `index.html` et directorium `vendor/`) et aperi `index.html` in navigatro. Interfacies, filtratio et lectio plicarum localium sine rete interretiali operantur. Rete eget ad: generatorem citationum (Crossref, OpenLibrary) et, scilicet, instrumenta externa quae aperis.

## Licentia

MIT, secundum caput applicationis — vide plicam LICENSE. Nota: directorium `vendor/` bibliothecas tertiarum partium cum suis licentiis continet, quae licentia MIT non comprehenduntur — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, secundum caput plicae) et `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause secundum projectum fontis; textus licentiae in plica non includitur). Singula in [NOTICE.md](NOTICE.md).

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

FreeDetect Hub est tabula HTML in uno plica quae ad 42 instrumenta gratuita ad plagium et intellegentiam artificialem detegendam, manu electa, nectit. Textum (.txt, .md, .docx, .pdf) insere vel impone, preme "Hic proba" ut in clipboard exscribatur et instrumentum electum aperiatur. Includit generatorem citationum DOI/ISBN (Crossref, OpenLibrary) et perscrutatorem referentiarum hallucinatarum. Interfacies in 15 linguis. Solae facultates citationum rete adeunt; sola electio linguae localiter servatur.

## Recensio

Recensio: 10 octobris 2026 (circuitus secundus, 11 octobris 2026: NOTICE.md pro componentibus tertiarum partium additum; nota de instrumentis humanizer) — comprobatum: textus insertus paginam non relinquit (CSP `connect-src` solum `api.crossref.org` et `openlibrary.org`); correctus nexus sine nomine accessibili (vexillum "Aperi in nova tabula") et strepitus consolae a `frame-ancestors` in etiquetta meta CSP causatus (directiva in meta neglegitur; tutela contra inclusionem in capite HTTP eget).

## Historia / Acta mutationum

### 2.1.0 — 2026-10-27
- Tabula monitionis visibilis de infidelitate detectorum AI (8 linguae) cum fontibus in README.
- Comprobatio DOI in rete optionalis in tabula Comprobationis referentiarum (Crossref, deinde doi.org); "Perscrutare textum insertum" DOI extra Crossref non iam ut conficta signat.
- Relationes nunc versionem veram applicationis ostendunt; `https://doi.org` ad CSP `connect-src` additum.
- Probatio nova: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Correctio: generator citationum non iam "nulla coniunctio" refert pro responsis Crossref/Open Library validis sed incompletis (data deest, auctores sine nomine, editores vacui); hash CSP recomputatus.

### 1.3.7 — 2026-10-23

- Repositio: claves nunc praefixum applicationis gerunt (`freedetect.lang`); data exstantia in initio automatice migrantur ex clave/clavibus veteribus (`fdh_lang`), et exemplaria `.fff.json` antiqua adhuc importantur (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: loca tactus et magnitudo textus minima. Loca tactus/textus in applicatione correcta.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.3.3 — 2026-10-22
- Legibilitas in mobilibus: etiquettae instrumentorum et tituli profili ab 10–11 px ad 12 px creverunt; nexus in pede, summarium "profili localis" et campus plicae nunc loca tactus saltem 24 px habent.

### 1.3.2 — 2026-10-22
- Correctio translationis: tabulae legales (secretum/GDPR, crustula, nota legalis, condiciones, accessibilitas, technologia) nunc plene in Italicam et Lusitanam translatae sunt, monitio JavaScript inhabilitati omnes 8 linguas enumerat, et "Impressum" in Lusitana est "Aviso legal".

### 14 octobris 2026 (v1.1.0)
- Tutela datorum personalium ante exscribendum in clipboard (FFF.pii).
- Quaestio in catalogo secundum pertinentiam, cum synonymis (FFF.search).
- Exportatio profili (.md). Moduli communes core, label, bundle, search, pii; probationes: `tests/fff-r8.test.mjs`.

### 12 octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 octobris 2026
- Numerator verborum sub textu et "Cuvinte" (Verba) in profilo locali nunc eadem regula numerandi utuntur (antea: 33 contra 35 pro eodem textu).
- Generator citationum numerum comprobationis ISBN (ISBN-10 et ISBN-13) localiter examinat ante quamlibet petitionem: ISBN falsum statim nuntium accipit, sine rete, in omnibus 15 linguis.
- Selector linguae in landmark (`header`) translatus est: 0 violationes axe, `region` quoque.
- Nuntius erroris sine rete in generatore citationum nunc explicitus est, in omnibus 15 linguis (antea: "Failed to fetch").
- 18 attributa `onclick` in HTML attributis `data-*` et auditore delegato substituta sunt.
- Dies "Ultimae renovationis" in paginis legalibus: octobris 2026.
- Quaestio in catalogo 42 instrumentorum (cum statu vacuo explicito) et tabula "Profilum textus locale" cum statisticis descriptivis sine rete (sententiae, variatio, vocabularium, DOI, locutiones repetitae); textus novi Romanice et Anglice.
- CSP: `script-src` per hash SHA-256 pro `'unsafe-inline'`.
