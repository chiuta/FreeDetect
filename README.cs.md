# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** vyžaduje internet pro generátor citací, skenování/kontrolu DOI (Crossref, OpenLibrary, doi.org) a externí nástroje

Jediný panel pro 42 bezplatných nástrojů pro detekci plagiátorství a textu generovaného umělou inteligencí, plus generátor citací.

**Živá aplikace:** https://chiuta.github.io/FreeDetect/

![Snímek obrazovky](screenshot.en.png)

## Co to je

FreeDetect Hub („Vlož jednou. Zkontroluj všude.") je jednosouborová aplikace HTML (s knihovnami pro PDF a DOCX v adresáři `vendor/`). Text jednou vložíte nebo nahrajete a poté vybíráte z mřížky 42 ručně vybraných externích nástrojů; text se zkopíruje do schránky a vybraný nástroj se otevře na nové kartě, kam jej vložíte.

Aplikace kontrolu sama neprovádí: je to katalog a pomůcka pro pracovní postup. Výsledky detektorů mohou být chybné (falešně pozitivní), zejména u textů, které nejsou v angličtině, včetně rumunštiny; aplikace na to výslovně upozorňuje.

## Funkce

- Textové pole „Váš text" pro přímé vložení nebo nahrání souborů `.txt`, `.md`, `.docx`, `.pdf`.
- Mřížka nástrojů s filtry podle úrovně (Tier: začátečníci / profesionálové) a podle kategorie (AI, plagiátorství, bibliografie, obrázek atd.).
- Tlačítko „Zkontrolovat zde" u každého nástroje: zkopíruje text do schránky a zobrazí banner s „Otevřít na nové kartě".
- Vyhledávání v katalogu (název, téma, kategorie; diakritika se ignoruje) s počítadlem „n z 42" a jasnou zprávou, když nejsou žádné výsledky; Escape vymaže vyhledávání.
- „Lokální profil textu (offline)": slova, věty, průměrná délka a její variabilita, rozmanitost slovní zásoby, doba čtení, nalezená DOI a opakované tříslovné fráze. Jde o popisné statistiky, nikoli o test plagiátorství či textu generovaného AI (upozornění se zobrazuje v panelu). Nové texty pro vyhledávání a profil jsou přeloženy do rumunštiny a angličtiny; v ostatních jazycích se zobrazují anglicky.
- Panel „Pracovní postup" (doporučený postup o 7 krocích) a tlačítko „Vymazat".
- Generátor citací: zadáte DOI, ISBN nebo URL, „Načíst" lokálně zkontroluje kontrolní číslici ISBN, získá metadata z Crossref / OpenLibrary a vytvoří APA, MLA, Chicago nebo BibTeX s tlačítkem „Kopírovat".
- „Skenovat vstupní text": najde v textu DOI a ověří je v Crossref, aby označil možná vymyšlené odkazy.
- Rozhraní v 15 jazycích (přepínač 🌐): angličtina, rumunština, francouzština, němčina, španělština, portugalština, italština, nizozemština, polština, ruština, arabština, čínština, japonština, korejština, turečtina.
- Stránky o ochraně soukromí/GDPR, cookies a právní informace, odkazy na Buy Me a Coffee.
- **Upozornění na spolehlivost detektorů AI (2.1.0):** otevřený panel nad mřížkou nástrojů (8 jazyků) uvádí, že skóre jsou odhady, nikoli důkaz; že falešně pozitivní výsledky jsou častější u pisatelů, pro které jazyk není mateřský, u formálního/technického textu a u krátkých textů a že výsledky pro jiné jazyky než angličtinu (včetně rumunštiny) jsou ještě méně spolehlivé; a doporučuje nikoho neobviňovat jen na základě skóre (vyžádat si koncepty, historii verzí, zdroje, ústní vysvětlení; řídit se postupem instituce). Zdroje: [Liang et al., „GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI v červenci 2023 stáhla svůj AI Text Classifier kvůli nízké přesnosti (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Online kontrola DOI vedle ISBN (2.1.0):** v panelu Kontrola referencí se tlačítkem „Zkontrolovat DOI online" na požádání ptá Crossref (a doi.org, když Crossref DOI nezná) na každé DOI: hlásí neexistující DOI, DOI registrovaná jinde (např. DataCite – nepovažují se za vymyšlená), názvy, které se liší od záznamu, a odlišné roky. Odesílají se pouze DOI (max. 100 na jedno spuštění). Kontrola ISBN zůstává lokální (kontrolní číslice); *platné DOI nebo ISBN stále nedokazuje, že citované tvrzení ve zdroji skutečně je*.
- „Skenovat vstupní text" už nenazývá DOI registrované mimo Crossref (např. Zenodo/DataCite) „možná vymyšlené".

## Novinky (1.1.0)

- **Kontrola osobních údajů před „Zkontrolovat zde"**: text se skenuje lokálně; objeví-li se e-maily, telefonní čísla, IBAN, CNP (rumunská osobní identifikační čísla) atd., můžete je zamaskovat, pokračovat nebo zrušit. Maskuje se pouze text zkopírovaný do schránky; textové pole zůstává beze změny.
- **Vyhledávání v katalogu podle relevance**, se synonymy (plagiat/plagiarism, AI/GPT, citare atd.) a tolerancí překlepů; vedle počítadla se zobrazí „· după relevanță" (podle relevance). Původní doslovné vyhledávání zůstává.
- **„Exportovat profil (.md)"**: uloží lokální profil textu jako soubor Markdown (statistiky, nikoli text).
- Jsou zahrnuty společné moduly „fff-kit"; kopie `.fff.json` z dialogu verze obsahuje pouze jazyk rozhraní.
- Nové texty jsou ve všech 15 jazycích rozhraní; **překlady nezkontrolovali rodilí mluvčí.**

## Novinky (2.0.0)

- **Panel Kontrola referencí**: vložte bibliografii (jeden záznam na řádek, na odstavec nebo číslovaný `[1]`/`1.`) a každý záznam se lokálně ověří: kontrolní číslice ISBN-10/13, formát DOI (a staré odkazy `dx.doi.org`/`http`), nemožné roky (budoucí nebo před 1450), struktura podobná APA/IEEE, formát autora a duplicity (stejné DOI/ISBN, shodný nebo téměř shodný text).
- Stav každého záznamu (OK / zkontrolovat / chyba), **export `.md`** a **tisk** (samostatný list). Nic neopouští prohlížeč; platný formát nedokazuje, že zdroj existuje – k tomu použijte „Skenovat vstupní text" (Crossref).
- Nové řetězce existují v 8 jazycích (ro, en, fr, de, es, pt, it, hu); ostatní jazyky rozhraní zobrazují angličtinu.

## Uživatelská příručka

1. Otevřete stránku a chcete-li, změňte jazyk v přepínači 🌐 (volba se zapamatuje).
2. Vložte text do pole „Váš text" nebo nahrajte soubor `.txt`, `.md`, `.docx` nebo `.pdf`.
3. Pomocí filtrů Tier a Kategorie zúžte mřížku nástrojů.
4. Stiskněte „Zkontrolovat zde" u 2–3 detektorů; text se automaticky zkopíruje do schránky.
5. V zobrazeném banneru stiskněte „Otevřít na nové kartě" a poté vložte text (Ctrl+V / Cmd+V) do otevřeného nástroje.
6. Porovnejte výsledky: jediný signál není důkaz.
7. Pro reference: otevřete „Generátor citací", zadejte DOI/ISBN a stiskněte „Načíst", nebo stiskněte „Skenovat vstupní text" pro kontrolu DOI v textu.
8. „Vymazat" vyprázdní textové pole.

Klávesnice: Enter v poli generátoru citací jej spustí; Escape v poli vyhledávání jej vymaže; jiné zkratky neexistují.

## Soukromí a síť

- Lokálně: v `localStorage` se uchovává pouze jazyk rozhraní (`freedetect.lang`). Váš text se neukládá.
- Vložený text aplikace nikam neodesílá. Jedinými síťovými požadavky stránky jsou požadavky generátoru citací a kontrol DOI, když je používáte: `api.crossref.org` (DOI, skenování a online kontrola DOI), `openlibrary.org` (ISBN) a pouze pro DOI, které Crossref nezná, `doi.org` (kontrola registrace; od verze 2.1.0).
- Požadavky na Crossref obsahují dotazované DOI, vaši IP adresu a parametr `mailto=alexio@trom.tf` (kontaktní adresa autora, používaná pro „polite pool"); požadavky na OpenLibrary obsahují ISBN a IP. „Skenovat vstupní text" odesílá do Crossref pouze DOI nalezená v textu, nikoli celý text.
- Když použijete „Zkontrolovat zde", text se vložením dostane k vybrané službě třetí strany a podléhá jejím zásadám.
- Stránka obsahuje odkazy (nikoli automatické požadavky) na desítky služeb třetích stran, na Buy Me a Coffee a na stránky autora.

## Prohlášení o vyloučení odpovědnosti

Uvedené nástroje jsou služby třetích stran; výsledky detektorů plagiátorství a textu generovaného AI mohou být chybné (falešně pozitivní), zejména pro rumunštinu, a nepředstavují důkaz. Katalog zahrnuje také nástroje „humanizer"/parafrázování, uvedené jako takové, bez doporučení obcházet pravidla akademické integrity. Ochranné známky patří jejich vlastníkům (obchodní názvy jejich držitelů, použité popisně). Nástroje „humanizer" jsou v katalogu ponechány pouze jako informace o tom, co na trhu existuje; autor je nedoporučuje k obcházení pravidel akademické integrity a jejich použití v pracích podléhajících těmto pravidlům zůstává odpovědností uživatele.

## Spuštění lokálně / offline

Stáhněte repozitář (soubor `index.html` a adresář `vendor/`) a otevřete `index.html` v prohlížeči. Rozhraní, filtrování a čtení lokálních souborů fungují bez internetu. Internet je potřeba pro: generátor citací (Crossref, OpenLibrary) a samozřejmě externí nástroje, které otevřete.

## Licence

MIT podle hlavičky aplikace — viz soubor LICENSE. Poznámka: adresář `vendor/` obsahuje knihovny třetích stran s vlastními licencemi, na které se licence MIT nevztahuje — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0 podle hlavičky souboru) a `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause podle zdrojového projektu; text licence není v souboru zahrnut). Podrobnosti v [NOTICE.md](NOTICE.md).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí v angličtině

FreeDetect Hub je jednosouborový panel HTML s odkazy na 42 ručně vybraných bezplatných nástrojů pro detekci plagiátorství a AI. Vložte nebo nahrajte text (.txt, .md, .docx, .pdf), klikněte na „Zkontrolovat zde", čímž se zkopíruje do schránky a otevře se vybraný nástroj. Zahrnuje generátor citací DOI/ISBN (Crossref, OpenLibrary) a skener halucinovaných referencí. Rozhraní v 15 jazycích. Do sítě přistupují pouze funkce citací; lokálně se ukládá pouze volba jazyka.

## Audit

Audit: 10. 10. 2026 (2. kolo, 11. 10. 2026: přidán NOTICE.md pro komponenty třetích stran; poznámka o nástrojích humanizer) — ověřeno: vložený text neopouští stránku (CSP `connect-src` pouze `api.crossref.org` a `openlibrary.org`); opraven odkaz bez přístupného názvu (banner „Otevřít na nové kartě") a šum v konzoli způsobený direktivou `frame-ancestors` ve značce meta CSP (direktiva se v meta ignoruje; ochrana proti vkládání do rámců vyžaduje hlavičku HTTP).

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- Viditelný panel s upozorněním na nespolehlivost detektorů AI (8 jazyků) se zdroji v README.
- Volitelná online kontrola DOI v panelu Kontrola referencí (Crossref, poté doi.org); „Skenovat vstupní text" už neoznačuje DOI mimo Crossref jako vymyšlená.
- Zprávy nyní zobrazují skutečnou verzi aplikace; `https://doi.org` přidáno do CSP `connect-src`.
- Nový test: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Oprava: generátor citací už nehlásí „žádné připojení" u platných, ale neúplných odpovědí Crossref/Open Library (chybějící datum, autoři bez jména, prázdní vydavatelé); hash CSP přepočítán.

### 1.3.7 — 2026-10-23

- Úložiště: klíče nyní nesou předponu aplikace (`freedetect.lang`); stávající data se při spuštění automaticky migrují ze starých klíčů (`fdh_lang`) a starší zálohy `.fff.json` lze stále importovat (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu. Dotykové plochy/text opraveny v aplikaci.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.3 — 2026-10-22
- Čitelnost na mobilu: štítky nástrojů a popisky profilu se zvětšily z 10–11 px na 12 px; odkazy v patičce, shrnutí „lokálního profilu" a pole souboru mají nyní dotykové plochy alespoň 24 px.

### 1.3.2 — 2026-10-22
- Oprava překladu: právní panely (soukromí/GDPR, cookies, právní informace, podmínky, přístupnost, technologie) jsou nyní plně přeloženy do italštiny a portugalštiny, upozornění při vypnutém JavaScriptu uvádí všech 8 jazyků a „Impressum" je v portugalštině „Aviso legal".

### 14. října 2026 (v1.1.0)
- Ochrana osobních údajů před kopírováním do schránky (FFF.pii).
- Vyhledávání v katalogu podle relevance, se synonymy (FFF.search).
- Export profilu (.md). Společné moduly core, label, bundle, search, pii; testy: `tests/fff-r8.test.mjs`.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026
- Počítadlo slov pod textem a „Cuvinte" (Slova) v lokálním profilu nyní používají stejné pravidlo počítání (dříve: 33 oproti 35 pro stejný text).
- Generátor citací lokálně kontroluje kontrolní číslici ISBN (ISBN-10 a ISBN-13) před jakýmkoli požadavkem: chybné ISBN dostane okamžitou zprávu, bez sítě, ve všech 15 jazycích.
- Přepínač jazyka byl přesunut do landmarku (`header`): 0 porušení axe, včetně `region`.
- Chybová zpráva o nedostupnosti sítě v generátoru citací je nyní explicitní, ve všech 15 jazycích (dříve: „Failed to fetch").
- 18 atributů `onclick` v HTML bylo nahrazeno atributy `data-*` a delegovaným posluchačem.
- Data „Poslední aktualizace" na právních stránkách: říjen 2026.
- Vyhledávání v katalogu 42 nástrojů (s explicitním prázdným stavem) a panel „Lokální profil textu" s popisnými statistikami offline (věty, variabilita, slovní zásoba, DOI, opakované fráze); nové texty v rumunštině a angličtině.
- CSP: `script-src` podle hashe SHA-256 namísto `'unsafe-inline'`.
