# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** alıntı oluşturucu, DOI taraması/kontrolü (Crossref, OpenLibrary, doi.org) ve harici araçlar için internet gerekir

İntihal ve yapay zekâ tarafından üretilmiş metin tespiti için 42 ücretsiz aracı ve bir alıntı oluşturucuyu bir araya getiren tek panel.

**Canlı uygulama:** https://chiuta.github.io/FreeDetect/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

FreeDetect Hub ("Bir kez yapıştırın. Her yerde kontrol edin.") tek dosyalı bir HTML uygulamasıdır (PDF ve DOCX kütüphaneleri `vendor/` dizinine dahildir). Bir metni bir kez yapıştırır veya yüklersiniz, ardından elle seçilmiş 42 harici aracın bulunduğu bir ızgaradan birini seçersiniz; metin panoya kopyalanır ve seçilen araç yeni bir sekmede açılır, metni orada yapıştırırsınız.

Uygulama kontrolü kendisi yapmaz: bir katalog ve iş akışı yardımcısıdır. Tespit araçlarının sonuçları, özellikle İngilizce dışındaki metinlerde (Romence dahil) yanlış olabilir (yanlış pozitifler); uygulama bunu açıkça uyarır.

## Özellikler

- Doğrudan yapıştırma veya `.txt`, `.md`, `.docx`, `.pdf` dosyalarını yükleme için "Metniniz" metin alanı.
- Seviyeye (Tier: yeni başlayanlar / profesyoneller) ve kategoriye (yapay zekâ, intihal, bibliyografya, görsel vb.) göre filtreleri olan araç ızgarası.
- Her araçta "Burada kontrol et" düğmesi: metni panoya kopyalar ve "Yeni sekmede aç" içeren bir bant gösterir.
- Katalog araması (ad, konu, kategori; aksanlı harfler yok sayılır), "42 içinde n" sayacıyla ve sonuç olmadığında açık bir iletiyle; Escape aramayı temizler.
- "Yerel metin profili (çevrimdışı)": sözcükler, cümleler, ortalama uzunluk ve değişimi, sözcük dağarcığı çeşitliliği, okuma süresi, bulunan DOI'ler ve tekrarlanan üç sözcüklü öbekler. Bunlar betimleyici istatistiklerdir, intihal veya yapay zekâ ile üretilmiş metin testi değildir (uyarı panelde görüntülenir). Arama ve profil için yeni metinler Romence ve İngilizceye çevrilmiştir; diğer dillerde İngilizce görünürler.
- "İş akışı" paneli (önerilen 7 adımlı bir akış) ve bir "Temizle" düğmesi.
- Alıntı oluşturucu: bir DOI, ISBN veya URL girersiniz, "Getir" ISBN kontrol basamağını yerel olarak doğrular ve üst verileri Crossref / OpenLibrary'den alıp APA, MLA, Chicago veya BibTeX üretir, "Kopyala" ile birlikte.
- "Girilen metni tara": metindeki DOI'leri bulur ve olası uydurma kaynakları işaretlemek için Crossref ile kontrol eder.
- 15 dilde arayüz (🌐 seçici): İngilizce, Romence, Fransızca, Almanca, İspanyolca, Portekizce, İtalyanca, Felemenkçe, Lehçe, Rusça, Arapça, Çince, Japonca, Korece, Türkçe.
- Gizlilik/GDPR, çerezler ve yasal bildirim (imprint) sayfaları, Buy Me a Coffee bağlantıları.
- **Yapay zekâ tespit araçlarının güvenilirliği hakkında uyarı (2.1.0):** araç ızgarasının üzerinde açık bir panel (8 dilde) puanların kanıt değil tahmin olduğunu; yanlış pozitiflerin anadili olmayan yazarlarda, resmî/teknik metinlerde ve kısa metinlerde daha sık görüldüğünü ve İngilizce dışındaki diller (Romence dahil) için sonuçların daha da az güvenilir olduğunu belirtir; ayrıca kimseyi yalnızca bir puana dayanarak suçlamamayı önerir (taslakları, sürüm geçmişini, kaynakları, sözlü açıklamayı isteyin; kurumun prosedürünü izleyin). Kaynaklar: [Liang et al., "GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI withdrew its AI Text Classifier in July 2023 for low accuracy (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **ISBN'nin yanında çevrimiçi DOI kontrolü (2.1.0):** Kaynak kontrolü panelinde "DOI'leri çevrimiçi kontrol et", istek üzerine her DOI için Crossref'e (Crossref DOI'yi bilmiyorsa doi.org'a) sorar: var olmayan DOI'leri, başka yerde kayıtlı DOI'leri (ör. DataCite - uydurma sayılmaz), kayıttan farklı başlıkları ve farklı yılları bildirir. Yalnızca DOI'ler gönderilir (her çalıştırmada en çok 100). ISBN kontrolü yerel kalır (kontrol basamağı); *geçerli bir DOI veya ISBN, alıntılanan iddianın kaynakta bulunduğunu yine de kanıtlamaz*.
- "Girilen metni tara" artık Crossref dışında kayıtlı bir DOI'ye (ör. Zenodo/DataCite) "olası uydurma" demiyor.

## Yeni özellikler (1.1.0)

- **"Burada kontrol et"ten önce kişisel veri kontrolü**: metin yerel olarak taranır; e-postalar, telefon numaraları, IBAN'lar, CNP'ler (Romanya kişisel kimlik numaraları) vb. çıkarsa maskeleyebilir, devam edebilir veya iptal edebilirsiniz. Yalnızca panoya kopyalanan metin maskelenir; metin alanı değişmeden kalır.
- **Alaka düzeyine göre katalog araması**, eş anlamlılarla (plagiat/plagiarism, AI/GPT, citare vb.) ve yazım hatası toleransıyla; sayacın yanında "· după relevanță" (alakaya göre) görünür. Eski birebir eşleştirme korunur.
- **"Profili dışa aktar (.md)"**: yerel metin profilini Markdown dosyası olarak kaydeder (metni değil, istatistikleri).
- Ortak "fff-kit" modülleri dahildir; sürüm iletişim kutusundaki `.fff.json` kopyası yalnızca arayüz dilini içerir.
- Yeni metinler 15 arayüz dilinin hepsinde mevcuttur; **çeviriler anadili konuşanlarca denetlenmemiştir.**

## Yeni özellikler (2.0.0)

- **Kaynak kontrolü paneli**: bir bibliyografya yapıştırın (satır başına, paragraf başına veya `[1]`/`1.` numaralı bir kayıt) ve her kayıt yerel olarak doğrulanır: ISBN-10/13 kontrol basamağı, DOI biçimi (ve eski `dx.doi.org`/`http` bağlantıları), imkânsız yıllar (gelecek veya 1450'den önce), APA/IEEE benzeri yapı, yazar biçimi ve yinelenenler (aynı DOI/ISBN, aynı veya neredeyse aynı metin).
- Kayıt başına durum (OK / gözden geçir / hata), **`.md` dışa aktarma** ve **yazdırma** (özel sayfa). Hiçbir şey tarayıcıdan çıkmaz; geçerli bir biçim kaynağın var olduğunu kanıtlamaz — bunun için "Girilen metni tara" (Crossref) kullanın.
- Yeni dizgeler 8 dilde mevcuttur (ro, en, fr, de, es, pt, it, hu); diğer arayüz dilleri İngilizce gösterir.

## Kullanım kılavuzu

1. Sayfayı açın ve isterseniz 🌐 seçiciyle dili değiştirin (seçim hatırlanır).
2. Metni "Metniniz" alanına yapıştırın veya bir `.txt`, `.md`, `.docx` ya da `.pdf` dosyası yükleyin.
3. Araç ızgarasını daraltmak için Tier ve Kategori filtrelerini kullanın.
4. 2–3 tespit aracında "Burada kontrol et"e basın; metin otomatik olarak panoya kopyalanır.
5. Görünen bantta "Yeni sekmede aç"a basın, ardından metni (Ctrl+V / Cmd+V) açılan araca yapıştırın.
6. Sonuçları karşılaştırın: tek bir sinyal kanıt değildir.
7. Kaynaklar için: "Alıntı oluşturucu"yu açın, bir DOI/ISBN girin ve "Getir"e basın veya metindeki DOI'leri kontrol etmek için "Girilen metni tara"ya basın.
8. "Temizle" metin alanını boşaltır.

Klavye: Alıntı oluşturucu alanında Enter onu çalıştırır; arama alanında Escape onu temizler; başka kısayol yoktur.

## Gizlilik ve ağ

- Yerel: `localStorage` içinde yalnızca arayüz dili (`freedetect.lang`) tutulur. Metniniz kaydedilmez.
- Yapıştırılan metin uygulama tarafından hiçbir yere gönderilmez. Sayfanın tek ağ istekleri, kullandığınızda alıntı oluşturucunun ve DOI kontrollerinin istekleridir: `api.crossref.org` (DOI, tarama ve çevrimiçi DOI kontrolü), `openlibrary.org` (ISBN) ve yalnızca Crossref'in bilmediği bir DOI için `doi.org` (kayıt kontrolü; 2.1.0'dan beri).
- Crossref'e giden istekler sorgulanan DOI'yi, IP adresinizi ve `mailto=alexio@trom.tf` parametresini (yazarın "polite pool" için kullanılan iletişim adresi) içerir; OpenLibrary'ye giden istekler ISBN'yi ve IP'yi içerir. "Girilen metni tara", Crossref'e metnin tamamını değil, yalnızca metinde bulunan DOI'leri gönderir.
- "Burada kontrol et"i kullandığınızda metin, sizin yapıştırmanız yoluyla seçilen üçüncü taraf hizmete ulaşır ve onun politikasına tabi olur.
- Sayfa, düzinelerce üçüncü taraf hizmete, Buy Me a Coffee'ye ve yazarın sitelerine bağlantılar (otomatik istekler değil) içerir.

## Sorumluluk reddi

Listelenen araçlar üçüncü taraf hizmetlerdir; intihal ve yapay zekâ ile üretilmiş metin tespit araçlarının sonuçları, özellikle Romence için, yanlış olabilir (yanlış pozitifler) ve kanıt oluşturmaz. Katalog ayrıca "humanizer"/yeniden ifade etme araçlarını da içerir; bunlar olarak listelenmiştir ve akademik dürüstlük kurallarını aşmayı tavsiye etmek anlamına gelmez. Ticari markalar sahiplerine aittir (sahiplerinin ticari adları, betimleyici olarak kullanılmıştır). "Humanizer" araçları katalogda yalnızca piyasada nelerin bulunduğuna dair bilgi olarak tutulur; yazar bunları akademik dürüstlük kurallarını aşmak için önermez ve bu kurallara tabi çalışmalarda kullanılmaları kullanıcının sorumluluğunda kalır.

## Yerel olarak / çevrimdışı çalıştırma

Depoyu (`index.html` dosyası ve `vendor/` dizini) indirin ve `index.html` dosyasını bir tarayıcıda açın. Arayüz, filtreleme ve yerel dosyaların okunması internetsiz çalışır. İnternet şunlar için gerekir: alıntı oluşturucu (Crossref, OpenLibrary) ve elbette açtığınız harici araçlar.

## Lisans

MIT, uygulama başlığına göre — LICENSE dosyasına bakın. Not: `vendor/` dizini, MIT lisansının kapsamadığı, kendi lisansları olan üçüncü taraf kütüphaneler içerir — `pdfjs/` (Mozilla pdf.js 3.x, dosya başlığına göre Apache-2.0) ve `mammoth.browser.min.js` (mammoth.js, kaynak projeye göre BSD-2-Clause; lisans metni dosyaya dahil değildir). Ayrıntılar [NOTICE.md](NOTICE.md) içinde.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

FreeDetect Hub, elle seçilmiş 42 ücretsiz intihal ve yapay zekâ tespit aracına bağlantı veren tek dosyalı bir HTML panosudur. Metni yapıştırın veya yükleyin (.txt, .md, .docx, .pdf), panoya kopyalamak ve seçilen aracı açmak için "Burada kontrol et"e tıklayın. Bir DOI/ISBN alıntı oluşturucu (Crossref, OpenLibrary) ve halüsinasyonlu kaynak tarayıcısı içerir. 15 dilde arayüz. Yalnızca alıntı özellikleri ağa bağlanır; yerel olarak yalnızca dil seçimi saklanır.

## Denetim

Denetim: 2026-10-10 (2. tur, 2026-10-11: üçüncü taraf bileşenler için NOTICE.md eklendi; humanizer araçları hakkında not) — doğrulandı: yapıştırılan metin sayfadan çıkmaz (CSP `connect-src` yalnızca `api.crossref.org` ve `openlibrary.org`); erişilebilir adı olmayan bir bağlantı ("Yeni sekmede aç" bandı) ve CSP meta etiketindeki `frame-ancestors`'ın neden olduğu konsol gürültüsü düzeltildi (yönerge meta içinde yok sayılır; çerçevelemeye karşı koruma için bir HTTP başlığı gerekir).

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- Yapay zekâ tespit araçlarının güvenilmezliği hakkında görünür uyarı paneli (8 dilde), kaynakları README'de.
- Kaynak kontrolü panelinde isteğe bağlı çevrimiçi DOI kontrolü (Crossref, sonra doi.org); "Girilen metni tara" artık Crossref dışı DOI'leri uydurma olarak işaretlemiyor.
- Raporlar artık gerçek uygulama sürümünü gösteriyor; CSP `connect-src`'ye `https://doi.org` eklendi.
- Yeni test: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Düzeltme: alıntı oluşturucu, geçerli ama eksik Crossref/Open Library yanıtları (eksik tarih, adsız yazarlar, boş yayıncılar) için artık "bağlantı yok" bildirmiyor; CSP karması yeniden hesaplandı.

### 1.3.7 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini taşıyor (`freedetect.lang`); mevcut veriler başlangıçta eski anahtar(lar)dan (`fdh_lang`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

### 1.3.3 — 2026-10-22
- Mobil okunabilirlik: araç etiketleri ve profil etiketleri 10–11 px'ten 12 px'e çıkarıldı; alt bilgi bağlantıları, "yerel profil" özeti ve dosya alanı artık en az 24 px dokunma hedeflerine sahip.

### 1.3.2 — 2026-10-22
- Çeviri düzeltmesi: yasal paneller (gizlilik/GDPR, çerezler, yasal bildirim, koşullar, erişilebilirlik, teknoloji) artık İtalyanca ve Portekizceye tam olarak çevrildi, JavaScript devre dışı uyarısı 8 dilin hepsini listeliyor ve "Impressum" Portekizcede "Aviso legal" oldu.

### 14 Ekim 2026 (v1.1.0)
- Panoya kopyalamadan önce kişisel verilerin korunması (FFF.pii).
- Eş anlamlılarla alaka düzeyine göre katalog araması (FFF.search).
- Profil dışa aktarma (.md). Ortak modüller core, label, bundle, search, pii; testler: `tests/fff-r8.test.mjs`.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor

### 11 Ekim 2026
- Metnin altındaki sözcük sayacı ve yerel profildeki "Cuvinte" (Sözcükler) artık aynı sayım kuralını kullanıyor (önceden: aynı metin için 33'e karşı 35).
- Alıntı oluşturucu, herhangi bir istekten önce ISBN kontrol basamağını (ISBN-10 ve ISBN-13) yerel olarak doğrular: yanlış bir ISBN, ağ olmadan, 15 dilin hepsinde anında bir ileti alır.
- Dil seçici bir landmark'a (`header`) taşındı: `region` dahil 0 axe ihlali.
- Alıntı oluşturucudaki ağ yok hata iletisi artık 15 dilin hepsinde açık (önceden: "Failed to fetch").
- HTML'deki 18 `onclick` özniteliği `data-*` öznitelikleri ve devredilmiş bir dinleyiciyle değiştirildi.
- Yasal sayfalardaki "Son güncelleme" tarihleri: Ekim 2026.
- 42 araçlık katalogda arama (açık bir boş durumla) ve çevrimdışı betimleyici istatistikler (cümleler, değişim, sözcük dağarcığı, DOI'ler, tekrarlanan öbekler) içeren bir "Yerel metin profili" paneli; Romence ve İngilizce yeni metinler.
- CSP: `'unsafe-inline'` yerine SHA-256 karmasıyla `script-src`.
