# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** vyžaduje internet pre generátor citácií, skenovanie/kontrolu DOI (Crossref, OpenLibrary, doi.org) a externé nástroje

Jediný panel pre 42 bezplatných nástrojov na detekciu plagiátorstva a textu generovaného umelou inteligenciou, plus generátor citácií.

**Živá aplikácia:** https://chiuta.github.io/FreeDetect/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

FreeDetect Hub („Vlož raz. Skontroluj všade.") je jednosúborová aplikácia HTML (s knižnicami pre PDF a DOCX v adresári `vendor/`). Text raz vložíte alebo nahráte a potom si vyberiete z mriežky 42 ručne vybraných externých nástrojov; text sa skopíruje do schránky a vybraný nástroj sa otvorí na novej karte, kde ho vložíte.

Aplikácia kontrolu sama nevykonáva: je to katalóg a pomôcka pre pracovný postup. Výsledky detektorov môžu byť chybné (falošne pozitívne), najmä pri textoch, ktoré nie sú v angličtine, vrátane rumunčiny; aplikácia na to výslovne upozorňuje.

## Funkcie

- Textové pole „Váš text" na priame vloženie alebo nahratie súborov `.txt`, `.md`, `.docx`, `.pdf`.
- Mriežka nástrojov s filtrami podľa úrovne (Tier: začiatočníci / profesionáli) a podľa kategórie (AI, plagiátorstvo, bibliografia, obrázok atď.).
- Tlačidlo „Skontrolovať tu" pri každom nástroji: skopíruje text do schránky a zobrazí banner s tlačidlom „Otvoriť na novej karte".
- Vyhľadávanie v katalógu (názov, téma, kategória; diakritika sa ignoruje) s počítadlom „n z 42" a jasnou správou, keď nie sú žiadne výsledky; Escape vymaže vyhľadávanie.
- „Lokálny profil textu (offline)": slová, vety, priemerná dĺžka a jej variabilita, rozmanitosť slovnej zásoby, čas čítania, nájdené DOI a opakované trojslovné frázy. Ide o opisné štatistiky, nie o test plagiátorstva ani textu generovaného AI (upozornenie sa zobrazuje v paneli). Nové texty pre vyhľadávanie a profil sú preložené do rumunčiny a angličtiny; v ostatných jazykoch sa zobrazujú po anglicky.
- Panel „Pracovný postup" (odporúčaný 7-krokový postup) a tlačidlo „Vymazať".
- Generátor citácií: zadáte DOI, ISBN alebo URL, „Načítať" lokálne skontroluje kontrolnú číslicu ISBN, získa metadáta z Crossref / OpenLibrary a vytvorí APA, MLA, Chicago alebo BibTeX s tlačidlom „Kopírovať".
- „Skenovať vstupný text": nájde DOI v texte a overí ich v Crossref, aby označil prípadne vymyslené odkazy.
- Rozhranie v 15 jazykoch (výber 🌐): angličtina, rumunčina, francúzština, nemčina, španielčina, portugalčina, taliančina, holandčina, poľština, ruština, arabčina, čínština, japončina, kórejčina, turečtina.
- Stránky o ochrane súkromia/GDPR, cookies a právne informácie, odkazy na Buy Me a Coffee.
- **Upozornenie na spoľahlivosť detektorov AI (2.1.0):** otvorený panel nad mriežkou nástrojov (8 jazykov) uvádza, že skóre sú odhady, nie dôkaz; že falošne pozitívne výsledky sú častejšie pri pisateľoch, ktorí nie sú rodenými hovorcami, pri formálnom/technickom texte a pri krátkych textoch a že výsledky pre iné jazyky ako angličtinu (vrátane rumunčiny) sú ešte menej spoľahlivé; a odporúča nikoho neobviňovať iba na základe skóre (vyžiadať si koncepty, históriu verzií, zdroje, ústne vysvetlenie; riadiť sa postupom inštitúcie). Zdroje: [Liang et al., „GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI v júli 2023 stiahla svoj AI Text Classifier pre nízku presnosť (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Online kontrola DOI popri ISBN (2.1.0):** v paneli Kontrola referencií sa tlačidlom „Skontrolovať DOI online" na požiadanie pre každé DOI pýta Crossref (a doi.org, ak Crossref DOI nepozná); hlási neexistujúce DOI, DOI registrované inde (napr. DataCite – nepovažujú sa za vymyslené), názvy, ktoré sa líšia od záznamu, a odlišné roky. Odosielajú sa iba DOI (max. 100 na jedno spustenie). Kontrola ISBN zostáva lokálna (kontrolná číslica); *platné DOI alebo ISBN stále nedokazuje, že citované tvrdenie sa v zdroji nachádza*.
- „Skenovať vstupný text" už nenazýva DOI registrované mimo Crossref (napr. Zenodo/DataCite) „možno vymyslené".

## Novinky (1.1.0)

- **Kontrola osobných údajov pred „Skontrolovať tu"**: text sa skenuje lokálne; ak sa objavia e-maily, telefónne čísla, IBAN, CNP (rumunské osobné identifikačné čísla) atď., môžete ich zamaskovať, pokračovať alebo zrušiť. Maskuje sa iba text skopírovaný do schránky; textové pole zostáva nezmenené.
- **Vyhľadávanie v katalógu podľa relevantnosti**, so synonymami (plagiat/plagiarism, AI/GPT, citare atď.) a toleranciou preklepov; vedľa počítadla sa zobrazí „· după relevanță" (podľa relevantnosti). Pôvodné doslovné vyhľadávanie zostáva zachované.
- **„Exportovať profil (.md)"**: uloží lokálny profil textu ako súbor Markdown (štatistiky, nie text).
- Zahrnuté sú spoločné moduly „fff-kit"; kópia `.fff.json` z dialógu verzie obsahuje iba jazyk rozhrania.
- Nové texty sú vo všetkých 15 jazykoch rozhrania; **preklady neskontrolovali rodení hovorcovia.**

## Novinky (2.0.0)

- **Panel Kontrola referencií**: vložte bibliografiu (jeden záznam na riadok, na odsek alebo číslovaný `[1]`/`1.`) a každý záznam sa lokálne overí: kontrolná číslica ISBN-10/13, formát DOI (a staré odkazy `dx.doi.org`/`http`), nemožné roky (budúce alebo pred 1450), štruktúra podobná APA/IEEE, formát autora a duplicity (rovnaké DOI/ISBN, rovnaký alebo takmer rovnaký text).
- Stav každého záznamu (OK / skontrolovať / chyba), **export `.md`** a **tlač** (samostatný hárok). Nič neopúšťa prehliadač; platný formát nedokazuje, že zdroj existuje – na to použite „Skenovať vstupný text" (Crossref).
- Nové reťazce existujú v 8 jazykoch (ro, en, fr, de, es, pt, it, hu); ostatné jazyky rozhrania zobrazujú angličtinu.

## Používateľská príručka

1. Otvorte stránku a ak chcete, zmeňte jazyk vo výbere 🌐 (voľba sa zapamätá).
2. Vložte text do poľa „Váš text" alebo nahrajte súbor `.txt`, `.md`, `.docx` alebo `.pdf`.
3. Pomocou filtrov Tier a Kategória zúžte mriežku nástrojov.
4. Stlačte „Skontrolovať tu" pri 2 – 3 detektoroch; text sa automaticky skopíruje do schránky.
5. V zobrazenom banneri stlačte „Otvoriť na novej karte" a potom vložte text (Ctrl+V / Cmd+V) do otvoreného nástroja.
6. Porovnajte výsledky: jediný signál nie je dôkaz.
7. Pre referencie: otvorte „Generátor citácií", zadajte DOI/ISBN a stlačte „Načítať", alebo stlačte „Skenovať vstupný text" na kontrolu DOI v texte.
8. „Vymazať" vyprázdni textové pole.

Klávesnica: Enter v poli generátora citácií ho spustí; Escape v poli vyhľadávania ho vymaže; iné skratky neexistujú.

## Súkromie a sieť

- Lokálne: v `localStorage` sa uchováva iba jazyk rozhrania (`freedetect.lang`). Váš text sa neukladá.
- Vložený text aplikácia nikam neodosiela. Jediné sieťové požiadavky stránky sú požiadavky generátora citácií a kontrol DOI, keď ich používate: `api.crossref.org` (DOI, skenovanie a online kontrola DOI), `openlibrary.org` (ISBN) a iba pre DOI, ktoré Crossref nepozná, `doi.org` (kontrola registrácie; od verzie 2.1.0).
- Požiadavky na Crossref obsahujú dopytované DOI, vašu IP adresu a parameter `mailto=alexio@trom.tf` (kontaktná adresa autora, používaná pre „polite pool"); požiadavky na OpenLibrary obsahujú ISBN a IP. „Skenovať vstupný text" odosiela do Crossref iba DOI nájdené v texte, nie celý text.
- Keď použijete „Skontrolovať tu", text sa vložením dostane k vybranej službe tretej strany a podlieha jej zásadám.
- Stránka obsahuje odkazy (nie automatické požiadavky) na desiatky služieb tretích strán, na Buy Me a Coffee a na stránky autora.

## Vylúčenie zodpovednosti

Uvedené nástroje sú služby tretích strán; výsledky detektorov plagiátorstva a textu generovaného AI môžu byť chybné (falošne pozitívne), najmä pre rumunčinu, a nepredstavujú dôkaz. Katalóg zahŕňa aj nástroje „humanizer"/parafrázovania, uvedené ako také, bez odporúčania obchádzať pravidlá akademickej integrity. Ochranné známky patria ich vlastníkom (obchodné názvy ich držiteľov, použité opisne). Nástroje „humanizer" sú v katalógu ponechané iba ako informácia o tom, čo existuje na trhu; autor ich neodporúča na obchádzanie pravidiel akademickej integrity a ich použitie v prácach podliehajúcich týmto pravidlám zostáva zodpovednosťou používateľa.

## Spustenie lokálne / offline

Stiahnite si repozitár (súbor `index.html` a adresár `vendor/`) a otvorte `index.html` v prehliadači. Rozhranie, filtrovanie a čítanie lokálnych súborov fungujú bez internetu. Internet je potrebný pre: generátor citácií (Crossref, OpenLibrary) a, samozrejme, externé nástroje, ktoré otvoríte.

## Licencia

MIT podľa hlavičky aplikácie — pozri súbor LICENSE. Poznámka: adresár `vendor/` obsahuje knižnice tretích strán s vlastnými licenciami, na ktoré sa licencia MIT nevzťahuje — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0 podľa hlavičky súboru) a `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause podľa zdrojového projektu; text licencie nie je v súbore zahrnutý). Podrobnosti v [NOTICE.md](NOTICE.md).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

FreeDetect Hub je jednosúborový panel HTML s odkazmi na 42 ručne vybraných bezplatných nástrojov na detekciu plagiátorstva a AI. Vložte alebo nahrajte text (.txt, .md, .docx, .pdf), kliknite na „Skontrolovať tu", čím sa skopíruje do schránky a otvorí sa vybraný nástroj. Zahŕňa generátor citácií DOI/ISBN (Crossref, OpenLibrary) a skener halucinovaných referencií. Rozhranie v 15 jazykoch. Do siete pristupujú iba funkcie citácií; lokálne sa ukladá iba voľba jazyka.

## Audit

Audit: 10. 10. 2026 (2. kolo, 11. 10. 2026: pridaný NOTICE.md pre komponenty tretích strán; poznámka o nástrojoch humanizer) — overené: vložený text neopúšťa stránku (CSP `connect-src` iba `api.crossref.org` a `openlibrary.org`); opravený odkaz bez prístupného názvu (banner „Otvoriť na novej karte") a šum v konzole spôsobený `frame-ancestors` v značke meta CSP (direktíva sa v meta ignoruje; ochrana pred vkladaním do rámcov vyžaduje hlavičku HTTP).

## História / Zoznam zmien

### 2.1.0 — 2026-10-27
- Viditeľný panel s upozornením na nespoľahlivosť detektorov AI (8 jazykov) so zdrojmi v README.
- Voliteľná online kontrola DOI v paneli Kontrola referencií (Crossref, potom doi.org); „Skenovať vstupný text" už neoznačuje DOI mimo Crossref ako vymyslené.
- Správy teraz zobrazujú skutočnú verziu aplikácie; `https://doi.org` pridané do CSP `connect-src`.
- Nový test: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Oprava: generátor citácií už nehlási „žiadne pripojenie" pri platných, ale neúplných odpovediach Crossref/Open Library (chýbajúci dátum, autori bez mena, prázdni vydavatelia); hash CSP prepočítaný.

### 1.3.7 — 2026-10-23

- Úložisko: kľúče teraz nesú predponu aplikácie (`freedetect.lang`); existujúce údaje sa pri spustení automaticky migrujú zo starých kľúčov (`fdh_lang`) a staršie zálohy `.fff.json` sa stále dajú importovať (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.3.3 — 2026-10-22
- Čitateľnosť na mobile: štítky nástrojov a popisky profilu sa zväčšili z 10 – 11 px na 12 px; odkazy v pätičke, zhrnutie „lokálneho profilu" a pole súboru majú teraz dotykové plochy najmenej 24 px.

### 1.3.2 — 2026-10-22
- Oprava prekladu: právne panely (súkromie/GDPR, cookies, právne informácie, podmienky, prístupnosť, technológia) sú teraz úplne preložené do taliančiny a portugalčiny, upozornenie pri vypnutom JavaScripte uvádza všetkých 8 jazykov a „Impressum" je v portugalčine „Aviso legal".

### 14. októbra 2026 (v1.1.0)
- Ochrana osobných údajov pred kopírovaním do schránky (FFF.pii).
- Vyhľadávanie v katalógu podľa relevantnosti, so synonymami (FFF.search).
- Export profilu (.md). Spoločné moduly core, label, bundle, search, pii; testy: `tests/fff-r8.test.mjs`.

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026
- Počítadlo slov pod textom a „Cuvinte" (Slová) v lokálnom profile teraz používajú rovnaké pravidlo počítania (predtým: 33 oproti 35 pre ten istý text).
- Generátor citácií lokálne kontroluje kontrolnú číslicu ISBN (ISBN-10 a ISBN-13) pred akoukoľvek požiadavkou: nesprávne ISBN dostane okamžitú správu, bez siete, vo všetkých 15 jazykoch.
- Výber jazyka bol presunutý do landmarku (`header`): 0 porušení axe, vrátane `region`.
- Chybové hlásenie o absencii siete v generátore citácií je teraz explicitné, vo všetkých 15 jazykoch (predtým: „Failed to fetch").
- 18 atribútov `onclick` v HTML bolo nahradených atribútmi `data-*` a delegovaným poslucháčom.
- Dátumy „Posledná aktualizácia" na právnych stránkach: október 2026.
- Vyhľadávanie v katalógu 42 nástrojov (s explicitným prázdnym stavom) a panel „Lokálny profil textu" s opisnými štatistikami offline (vety, variabilita, slovná zásoba, DOI, opakované frázy); nové texty v rumunčine a angličtine.
- CSP: `script-src` podľa hashu SHA-256 namiesto `'unsafe-inline'`.
