# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** alıntı yaratıcısı, DOI taraması/teşkerüvi (Crossref, OpenLibrary, doi.org) ve hariciy aletler içün internet kerek

İntihal ve suniy zekâ ile yaratılğan metinni añlamaq içün 42 parasız aletni ve alıntı yaratıcısını birleştirgen bir panel.

**Canlı ilova:** https://chiuta.github.io/FreeDetect/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

FreeDetect Hub ("Bir kere yapıştırıñız. Er yerde teşkeriñiz.") bir dosyalı HTML ilovasıdır (PDF ve DOCX kitaphaneleri `vendor/` direktoriyasına kirsetilgen). Metinni bir kere yapıştırasıñız yaki yükleysiñiz, soñra qolnen saylanğan 42 haricey alet olğan toradan birini saylaysıñız; metin panoğa kopiyalana ve saylanğan alet yañı sekmede açıla, metinni anda yapıştırasıñız.

İlova teşkerüvni özü yapmay: bu katalog ve iş akışı yardımcısıdır. Añlayıcı aletlerniñ netijeleri, ögelikle İngilizceden başqa metinlerde (Romence de kirip), yañlış ola bile (yañlış müspet netijeler); ilova bunı açıq-aşkâr ihtar eter.

## İmkânlar

- Doğrudan yapıştırmaq yaki `.txt`, `.md`, `.docx`, `.pdf` dosyalarını yüklemek içün "Metniñiz" metin sahası.
- Seviyege (Tier: yañı başlağanlar / peşekârlar) ve kategoriyağa (suniy zekâ, intihal, bibliografiya, resim ve ilâh.) köre süzgüçli alet torası.
- Er bir alette "Mında teşker" töymesi: metinni panoğa kopiyalay ve "Yañı sekmede aç" ile bir lenta kösterir.
- Katalogda qıdırış (isim, mevzu, kategoriya; diakritik işaretler esapqa alınmay), "42 ğa n" sayğıcı ve netije olmağanda açıq bir haber ile; Escape qıdırışnı temizley.
- "Yerliy metin profili (oflayn)": sözler, cümleler, ortaça uzunlıq ve onıñ deñişmesi, lugat çeşitliligi, oqumaq vaqtı, tapılğan DOI'ler ve tekrarlanğan üç sözlü ibareler. Bular tasvirleyici istatistikalar, intihal yaki suniy zekâ ile yaratılğan metin sınavı degil (ihtar panelde kösterile). Qıdırış ve profil içün yañı metinler Romenceğe ve İngilizceğe tercime etilgen; diger tillerde İngilizce körüne.
- "İş akışı" paneli (tevsiye etilgen 7 adımlı akış) ve "Temizle" töymesi.
- Alıntı yaratıcısı: DOI, ISBN yaki URL kirsetesiñiz, "Al" ISBN teşkerüv rakamını yerlide teşkerip metadata'nı Crossref / OpenLibrary'den ala ve APA, MLA, Chicago yaki BibTeX yarata, "Kopiyala" ile beraber.
- "Kirsetilgen metinni tara": metindeki DOI'lerni tapa ve ihtimal uydurma menbalarnı işaretlemek içün olarnı Crossref ile teşkere.
- 15 tilde ara yüz (🌐 saylayıcı): İngilizce, Romence, Fransuzca, Nemsece, İspanca, Portugalca, İtalyanca, Golandça, Lehçe, Rusça, Arapça, Çince, Yaponca, Koreyce, Türkçe.
- Hususiylik/GDPR, cookie'ler ve yuridik malümat saifeleri, Buy Me a Coffee bağlantıları.
- **Suniy zekâ añlayıcılarınıñ ışanılırlığı aqqında ihtar (2.1.0):** alet torasınıñ üstünde açıq bir panel (8 tilde) ballarnıñ isbat degil, tahmin olğanını; yañlış müspet netijeler ana tili olmağan yazıcılarda, resmiy/tehnikiy metinlerde ve qısqa metinlerde daa sık olğanını ve İngilizceden başqa tiller (Romence de kirip) içün netijeler daa az ışanılır olğanını bildire; ve kimseni yalñız bir ball sebebinden ayıplamamaqnı tevsiye eter (taslaqlarnı, versiya tarihçesini, menbalarnı, sözlü añlatmanı sorañız; müessise tertibine uyuñız). Menbalar: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI withdrew its AI Text Classifier in July 2023 for low accuracy (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **ISBN yanında onlayn DOI teşkerüvi (2.1.0):** Menba teşkerüvi panelinde "DOI'lerni onlayn teşker" talap üzerine er bir DOI içün Crossref'ten (Crossref DOI'ni bilmegende doi.org'dan) soray: mevcut olmağan DOI'lerni, başqa yerde qayd etilgen DOI'lerni (meselâ DataCite - uydurma sayılmay), yazıdan farqlı serlevalarnı ve farqlı yıllarnı bildire. Yalñız DOI'ler yiberile (er çalıştırmada eñ çoq 100). ISBN teşkerüvi yerlide qala (teşkerüv rakamı); *yaraqlı DOI yaki ISBN ele de keltirilgen iddianıñ menbada olğanını isbatlamay*.
- "Kirsetilgen metinni tara" endi Crossref'ten tışarıda qayd etilgen DOI'ni (meselâ Zenodo/DataCite) "ihtimal uydurma" dep atamay.

## Yañı imkânlar (1.1.0)

- **"Mında teşker"den evel şahsiy malümat teşkerüvi**: metin yerlide tarana; e-postalar, telefon nomeraları, IBAN'lar, CNP'ler (Romaniyanıñ şahsiy kimlik nomeraları) ve ilâh. çıqsa, örtebilesiñiz, devam etebilesiñiz yaki ref etebilesiñiz. Yalñız panoğa kopiyalanğan metin örtüle; metin sahası deñişmey qala.
- **Alâqalılıq boyunca katalog qıdırışı**, sinonimlernen (plagiat/plagiarism, AI/GPT, citare ve ilâh.) ve yazım yañlışlarına toleransnen; sayğıç yanında "· după relevanță" (alâqalılıqqa köre) peyda ola. Eski kelimesine eşleştirme qala.
- **"Profilni ihraç et (.md)"**: yerliy metin profilini Markdown dosyası olaraq saqlay (istatistikalar, metin degil).
- Umumiy "fff-kit" modulleri kirsetilgen; versiya diyalogındaki `.fff.json` nusıası yalñız ara yüz tilini içine ala.
- Yañı metinler 15 ara yüz tilinde de bar; **tercimeler ana tili olğan insanlar tarafından teşkerilmegen.**

## Yañı imkânlar (2.0.0)

- **Menba teşkerüvi paneli**: bibliografiyanı yapıştırıñız (satır başına bir yazı, abzas başına yaki `[1]`/`1.` nomeralı) ve er yazı yerlide teşkerile: ISBN-10/13 teşkerüv rakamı, DOI formatı (ve eski `dx.doi.org`/`http` bağlantıları), mümkün olmağan yıllar (kelecek yaki 1450'den evel), APA/IEEE'ge beñzegen yapı, müellif formatı ve ikilengenler (ayni DOI/ISBN, ayni yaki deyerli ayni metin).
- Er yazı içün vaziyet (OK / közden keçir / hata), **`.md` ihracı** ve **basma** (ayrı bir sayfa). Hiç bir şey brauzerden çıqmay; yaraqlı format menbanıñ bar olğanını isbatlamay — bunıñ içün "Kirsetilgen metinni tara" (Crossref) qullanıñız.
- Yañı satırlar 8 tilde bar (ro, en, fr, de, es, pt, it, hu); diger ara yüz tilleri İngilizceni köstere.

## Qullanıcı yol kösterici

1. Saifeni açıñız ve istese, 🌐 saylayıcı ile tilni deñiştiriñiz (saylav ögretile).
2. Metinni "Metniñiz" sahasına yapıştırıñız yaki `.txt`, `.md`, `.docx` yaki `.pdf` dosyasını yükleñiz.
3. Alet torasını daraltmaq içün Tier ve Kategoriya süzgüçlerini qullanıñız.
4. 2–3 añlayıcıda "Mında teşker" töymesine basıñız; metin avtomatik surette panoğa kopiyalana.
5. Peyda olğan lentada "Yañı sekmede aç" töymesine basıñız, soñra metinni (Ctrl+V / Cmd+V) açılğan aletke yapıştırıñız.
6. Netijelerni muqayese etiñiz: bir sinal isbat degil.
7. Menbalar içün: "Alıntı yaratıcısı"nı açıñız, DOI/ISBN kirsetiñiz ve "Al" töymesine basıñız, yaki metindeki DOI'lerni teşkermek içün "Kirsetilgen metinni tara" töymesine basıñız.
8. "Temizle" metin sahasını boşata.

Klaviatura: alıntı yaratıcısı sahasında Enter onı çalıştıra; qıdırış sahasında Escape onı temizley; başqa qısqa yollar yoq.

## Hususiylik ve tor

- Yerlide: `localStorage`te yalñız ara yüz tili (`freedetect.lang`) saqlana. Metniñiz saqlanmay.
- Yapıştırılğan metin ilova tarafından hiç bir yerge yiberilmey. Saifeniñ yegane tor talapları, qullanğanıñızda, alıntı yaratıcısınıñ ve DOI teşkerüvleriniñ talaplarıdır: `api.crossref.org` (DOI, tarama ve onlayn DOI teşkerüvi), `openlibrary.org` (ISBN) ve yalñız Crossref'niñ bilmegen DOI'si içün `doi.org` (qayd teşkerüvi; 2.1.0'dan berli).
- Crossref'ke talaplar sorulğan DOI'ni, IP adresiñizni ve `mailto=alexio@trom.tf` parametrini (müellifniñ "polite pool" içün qullanılğan aloqa adresi) ihtiva eter; OpenLibrary'ge talaplar ISBN'ni ve IP'ni ihtiva eter. "Kirsetilgen metinni tara" Crossref'ke bütün metinni degil, yalñız metinde tapılğan DOI'lerni yibere.
- "Mında teşker" qullanğanıñızda, metin yapıştırmañız vasıtasınen saylanğan üçünci taraf hızmetine yete ve onıñ siyasetine tabi ola.
- Saife onlarca üçünci taraf hızmetine, Buy Me a Coffee'ge ve müellifniñ saytlarına bağlantılar (avtomatik talaplar degil) ihtiva eter.

## Mesuliyetten voz keçmek

Sanalğan aletler üçünci taraf hızmetlerdir; intihal ve suniy zekâ ile yaratılğan metin añlayıcılarınıñ netijeleri, ögelikle Romence içün, yañlış ola bile (yañlış müspet netijeler) ve isbat teşkil etmey. Katalog ayrıca "humanizer"/başqa türlü ifade etüv aletlerini de ihtiva eter, olar şöyle sanalğan, akademik dürüstlik qaidelerini aşmaqnı tevsiye etmeden. Ticaret markaları saipleriniñ mülküdir (saiplerniñ ticaret adları, tasvirleyici surette qullanılğan). "Humanizer" aletleri katalogda yalñız bazarda ne bar olğanı aqqında malümat olaraq saqlana; müellif olarnı akademik dürüstlik qaidelerini aşmaq içün tevsiye etmey ve bu qaidelerge tabi işlerde qullanılmaları qullanıcınıñ mesuliyetinde qala.

## Yerlide / oflayn çalıştırmaq

Repozitoriyni (`index.html` dosyası ve `vendor/` direktoriyası) indiriñiz ve `index.html`ni brauzerde açıñız. Ara yüz, süzmek ve yerliy dosyalarnı oqumaq internetsiz çalışa. İnternet şunlar içün kerek: alıntı yaratıcısı (Crossref, OpenLibrary) ve, elbette, açqan haricey aletleriñiz.

## Lisenziya

MIT, ilova serlevasına köre — LICENSE dosyasına baqıñız. Not: `vendor/` direktoriyası MIT lisenziyası qaplamağan, öz lisenziyaları olğan üçünci taraf kitaphanelerini ihtiva eter — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, dosya serlevasına köre) ve `mammoth.browser.min.js` (mammoth.js, menba proyektine köre BSD-2-Clause; lisenziya metni dosyağa kirsetilmegen). Tafsilât [NOTICE.md](NOTICE.md)'de.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

## İngilizce hulâsa

FreeDetect Hub — qolnen saylanğan 42 parasız intihal ve suniy zekâ añlayıcı aletine bağlanğan, bir dosyalı HTML panelidir. Metinni yapıştırıñız yaki yükleñiz (.txt, .md, .docx, .pdf), onı panoğa kopiyalamaq ve saylanğan aletni açmaq içün "Mında teşker" töymesine basıñız. DOI/ISBN alıntı yaratıcısını (Crossref, OpenLibrary) ve halüsinatsiyalı menba taraycısını ihtiva eter. 15 tilde UI. Yalñız alıntı imkânları torğa çıqa; yerlide yalñız til saylavı saqlana.

## Teşkerüv

Teşkerüv: 2026-10-10 (2-nci tur, 2026-10-11: üçünci taraf komponentler içün NOTICE.md qoşuldı; humanizer aletleri aqqında not) — doğrulandı: yapıştırılğan metin saifeden çıqmay (CSP `connect-src` yalñız `api.crossref.org` ve `openlibrary.org`); qolaylıqlı ismi olmağan bir bağlantı ("Yañı sekmede aç" lentası) ve CSP meta etiketindeki `frame-ancestors`nen sebeplengen konsol şavqını tüzetildi (direktiva metada köz ardına ketirile; çerçevelemeden qorçalav HTTP serlevasını talap eter).

## Tarih / Deñişiklikler jurnalı

### 2.1.0 — 2026-10-27
- Suniy zekâ añlayıcılarınıñ ışanılmazlığı aqqında körüngen ihtar paneli (8 tilde), menbaları README'de.
- Menba teşkerüvi panelinde ihtiyariy onlayn DOI teşkerüvi (Crossref, soñra doi.org); "Kirsetilgen metinni tara" endi Crossref'ten tışarıdaki DOI'lerni uydurma dep işaretlemey.
- Esabatlar endi ilovanıñ aqiqiy versiyasını köstere; CSP `connect-src`ke `https://doi.org` qoşuldı.
- Yañı sınav: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Tüzetme: alıntı yaratıcısı yaraqlı amma tamam olmağan Crossref/Open Library cevaplarında (eksik tarih, ismsiz müellifler, boş neşirciler) endi "bağlantı yoq" dep bildirmey; CSP hash'i yañıdan esaplandı.

### 1.3.7 — 2026-10-23

- Saqlama: açarlar endi ilova önekini taşıy (`freedetect.lang`); bar olğan malümat başlanğıçta eski açar(lar)dan (`fdh_lang`) avtomatik köçürile ve eski `.fff.json` yedekleri ele de ithal etile (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuvuş maqsatları ve eñ az metin büyükligi. Tuvuş maqsatları/metin ilovada tüzetildi.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.3.3 — 2026-10-22
- Mobil oqulışlıq: alet etiketleri ve profil yazıları 10–11 px'ten 12 px'ke çıqarıldı; alt malümat bağlantıları, "yerliy profil" hulâsası ve dosya sahası endi eñ az 24 px tuvuş maqsatlarına saip.

### 1.3.2 — 2026-10-22
- Tercime tüzetmesi: yuridik paneller (hususiylik/GDPR, cookie'ler, yuridik malümat, şartlar, erişilebilirlik, teknologiya) endi İtalyancağa ve Portugalcağa tamamen tercime etildi, JavaScript ögelengende ihtar 8 tilniñ ekisini de sanay ve "Impressum" Portugalcada "Aviso legal" oldı.

### 14 Oktyabr 2026 (v1.1.0)
- Panoğa kopiyalamadan evel şahsiy malümatnıñ qorçalavı (FFF.pii).
- Sinonimlernen alâqalılıq boyunca katalog qıdırışı (FFF.search).
- Profil ihracı (.md). Umumiy modüller core, label, bundle, search, pii; sınavlar: `tests/fff-r8.test.mjs`.

### 12 Oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada kösterile

### 11 Oktyabr 2026
- Metin tübündeki söz sayğıcı ve yerliy profildeki "Cuvinte" (Sözler) endi ayni sayış qaidesini qullana (evel: ayni metin içün 33 ve 35).
- Alıntı yaratıcısı er bir talaptan evel ISBN teşkerüv rakamını (ISBN-10 ve ISBN-13) yerlide teşkere: yañlış ISBN torsuz, 15 tilniñ ekisinde de derhal haber ala.
- Til saylayıcı bir işaretke (`header`) köçürildi: `region` kirip 0 axe qayd etüvi.
- Alıntı yaratıcısındaki tor yoq hata haberi endi 15 tilniñ ekisinde de açıq (evel: "Failed to fetch").
- HTML'deki 18 `onclick` atributı `data-*` atributları ve vekâletli dinleyici ile deñiştirildi.
- Yuridik saifelerdeki "Soñki yañartma" tarihleri: Oktyabr 2026.
- 42 aletli katalogda qıdırış (açıq boş vaziyetnen) ve oflayn tasvirleyici istatistikalı (cümleler, deñişme, lugat, DOI'ler, tekrarlanğan ibareler) "Yerliy metin profili" paneli; Romence ve İngilizce yañı metinler.
- CSP: `'unsafe-inline'` yerine SHA-256 hash'i ile `script-src`.
