# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilna · **Izvan mreže:** zahtijeva internet za generator citata, skeniranje/provjeru DOI-ja (Crossref, OpenLibrary, doi.org) i vanjske alate

Jedinstvena ploča za 42 besplatna alata za otkrivanje plagijata i teksta generiranog umjetnom inteligencijom, uz generator citata.

**Aplikacija uživo:** https://chiuta.github.io/FreeDetect/

![Snimka zaslona](screenshot.en.png)

## Što je to

FreeDetect Hub („Zalijepi jednom. Provjeri posvuda.") jednodatotečna je HTML aplikacija (s bibliotekama za PDF i DOCX u direktoriju `vendor/`). Tekst zalijepite ili učitate jednom, a zatim birate iz mreže od 42 ručno odabrana vanjska alata; tekst se kopira u međuspremnik, a odabrani alat otvara se u novoj kartici, gdje ga zalijepite.

Aplikacija sama ne provodi provjeru: ona je katalog i pomoć u radnom procesu. Rezultati detektora mogu biti pogrešni (lažno pozitivni), osobito za tekstove koji nisu na engleskom, uključujući rumunjski; aplikacija na to izričito upozorava.

## Značajke

- Tekstno polje „Vaš tekst" za izravno lijepljenje ili učitavanje datoteka `.txt`, `.md`, `.docx`, `.pdf`.
- Mreža alata s filtrima po razini (Tier: početnici / profesionalci) i po kategoriji (AI, plagijat, bibliografija, slika itd.).
- Gumb „Provjeri ovdje" uz svaki alat: kopira tekst u međuspremnik i prikazuje natpis s „Otvori u novoj kartici".
- Pretraživanje kataloga (naziv, tema, kategorija; dijakritici se zanemaruju) s brojačem „n od 42" i jasnom porukom kada nema rezultata; Escape briše pretraživanje.
- „Lokalni profil teksta (izvan mreže)": riječi, rečenice, prosječna duljina i njezina varijacija, raznolikost rječnika, vrijeme čitanja, pronađeni DOI-ji i ponovljene trorječne fraze. To su opisne statistike, a ne test plagijata ili teksta generiranog AI-jem (upozorenje se prikazuje u ploči). Novi tekstovi za pretraživanje i profil prevedeni su na rumunjski i engleski; na ostalim jezicima prikazuju se na engleskom.
- Ploča „Radni tijek" (preporučeni tijek u 7 koraka) i gumb „Očisti".
- Generator citata: unesete DOI, ISBN ili URL, „Dohvati" lokalno provjerava kontrolnu znamenku ISBN-a, dohvaća metapodatke iz Crossrefa / OpenLibraryja i izrađuje APA, MLA, Chicago ili BibTeX uz „Kopiraj".
- „Skeniraj uneseni tekst": pronalazi DOI-je u tekstu i provjerava ih u Crossrefu kako bi označio moguće izmišljene reference.
- Sučelje na 15 jezika (izbornik 🌐): engleski, rumunjski, francuski, njemački, španjolski, portugalski, talijanski, nizozemski, poljski, ruski, arapski, kineski, japanski, korejski, turski.
- Stranice o privatnosti/GDPR-u, kolačićima i pravnoj napomeni, poveznice na Buy Me a Coffee.
- **Upozorenje o pouzdanosti AI detektora (2.1.0):** otvorena ploča iznad mreže alata (8 jezika) navodi da su rezultati procjene, a ne dokaz; da su lažno pozitivni rezultati češći kod autora kojima to nije materinski jezik, kod formalnog/tehničkog teksta i kratkih tekstova te da su rezultati za jezike koji nisu engleski (uključujući rumunjski) još manje pouzdani; i preporučuje da se nikoga ne optužuje samo na temelju rezultata (zatražiti nacrte, povijest verzija, izvore, usmeno objašnjenje; slijediti postupak ustanove). Izvori: [Liang et al., „GPT detectors are biased against non-native English writers" (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI je u srpnju 2023. povukao svoj AI Text Classifier zbog niske točnosti (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Mrežna provjera DOI-ja uz ISBN (2.1.0):** u ploči Provjera referenci „Provjeri DOI-je na mreži" na zahtjev pita Crossref (i doi.org kada Crossref ne poznaje DOI) za svaki DOI: prijavljuje DOI-je koji ne postoje, DOI-je registrirane drugdje (npr. DataCite – ne smatraju se izmišljenima), naslove koji se razlikuju od unosa i različite godine. Šalju se samo DOI-ji (najviše 100 po pokretanju). Provjera ISBN-a ostaje lokalna (kontrolna znamenka); *valjan DOI ili ISBN i dalje ne dokazuje da se citirana tvrdnja nalazi u izvoru*.
- „Skeniraj uneseni tekst" više ne naziva DOI registriran izvan Crossrefa (npr. Zenodo/DataCite) „mogućim izmišljenim".

## Nove značajke (1.1.0)

- **Provjera osobnih podataka prije „Provjeri ovdje"**: tekst se skenira lokalno; ako se pojave e-adrese, telefonski brojevi, IBAN-ovi, CNP-ovi (rumunjski osobni identifikacijski brojevi) itd., možete ih maskirati, nastaviti ili otkazati. Maskira se samo tekst kopiran u međuspremnik; tekstno polje ostaje nepromijenjeno.
- **Pretraživanje kataloga po relevantnosti**, sa sinonimima (plagiat/plagiarism, AI/GPT, citare itd.) i tolerancijom na pogreške u tipkanju; uz brojač se pojavljuje „· după relevanță" (po relevantnosti). Staro doslovno podudaranje ostaje.
- **„Izvezi profil (.md)"**: sprema lokalni profil teksta kao datoteku Markdown (statistike, ne tekst).
- Uključeni su zajednički moduli „fff-kit"; kopija `.fff.json` iz dijaloga verzije sadrži samo jezik sučelja.
- Novi tekstovi postoje na svih 15 jezika sučelja; **prijevode nisu provjerili izvorni govornici.**

## Nove značajke (2.0.0)

- **Ploča Provjera referenci**: zalijepite bibliografiju (jedan unos po retku, po odlomku ili numerirano `[1]`/`1.`) i svaki se unos lokalno provjerava: kontrolna znamenka ISBN-10/13, format DOI-ja (i stare poveznice `dx.doi.org`/`http`), nemoguće godine (buduće ili prije 1450.), struktura slična APA/IEEE, format autora i duplikati (isti DOI/ISBN, identičan ili gotovo identičan tekst).
- Status po unosu (OK / pregledati / pogreška), **izvoz `.md`** i **ispis** (zaseban list). Ništa ne napušta preglednik; valjan format ne dokazuje da izvor postoji – za to upotrijebite „Skeniraj uneseni tekst" (Crossref).
- Novi nizovi postoje na 8 jezika (ro, en, fr, de, es, pt, it, hu); ostali jezici sučelja prikazuju engleski.

## Korisnički vodič

1. Otvorite stranicu i, ako želite, promijenite jezik iz izbornika 🌐 (izbor se pamti).
2. Zalijepite tekst u „Vaš tekst" ili učitajte datoteku `.txt`, `.md`, `.docx` ili `.pdf`.
3. Pomoću filtara Tier i Kategorija suzite mrežu alata.
4. Pritisnite „Provjeri ovdje" na 2–3 detektora; tekst se automatski kopira u međuspremnik.
5. U natpisu koji se pojavi pritisnite „Otvori u novoj kartici", a zatim zalijepite tekst (Ctrl+V / Cmd+V) u otvoreni alat.
6. Usporedite rezultate: jedan signal nije dokaz.
7. Za reference: otvorite „Generator citata", unesite DOI/ISBN i pritisnite „Dohvati" ili pritisnite „Skeniraj uneseni tekst" za provjeru DOI-ja u tekstu.
8. „Očisti" prazni tekstno polje.

Tipkovnica: Enter u polju generatora citata pokreće ga; Escape u polju za pretraživanje briše ga; drugih prečaca nema.

## Privatnost i mreža

- Lokalno: u `localStorage` čuva se samo jezik sučelja (`freedetect.lang`). Vaš se tekst ne sprema.
- Zalijepljeni tekst aplikacija nikamo ne šalje. Jedini mrežni zahtjevi stranice su zahtjevi generatora citata i provjera DOI-ja, kada ih koristite: `api.crossref.org` (DOI, skeniranje i mrežna provjera DOI-ja), `openlibrary.org` (ISBN) i, samo za DOI koji Crossref ne poznaje, `doi.org` (provjera registracije; od verzije 2.1.0).
- Zahtjevi prema Crossrefu sadrže traženi DOI, vašu IP adresu i parametar `mailto=alexio@trom.tf` (autorova kontakt adresa, koristi se za „polite pool"); oni prema OpenLibraryju sadrže ISBN i IP. „Skeniraj uneseni tekst" šalje Crossrefu samo DOI-je pronađene u tekstu, a ne cijeli tekst.
- Kada koristite „Provjeri ovdje", tekst do odabrane usluge treće strane stiže vašim lijepljenjem i podliježe njezinoj politici.
- Stranica sadrži poveznice (ne automatske zahtjeve) na desetke usluga trećih strana, na Buy Me a Coffee i na autorove stranice.

## Odricanje od odgovornosti

Navedeni alati usluge su trećih strana; rezultati detektora plagijata i teksta generiranog AI-jem mogu biti pogrešni (lažno pozitivni), osobito za rumunjski, i ne predstavljaju dokaz. Katalog uključuje i alate „humanizer"/parafraziranja, navedene kao takve, bez preporuke zaobilaženja pravila akademske čestitosti. Zaštitni znakovi pripadaju svojim vlasnicima (trgovački nazivi njihovih nositelja, upotrijebljeni opisno). Alati „humanizer" zadržani su u katalogu samo kao informacija o tome što postoji na tržištu; autor ih ne preporučuje za zaobilaženje pravila akademske čestitosti, a njihova upotreba u radovima koji podliježu tim pravilima ostaje odgovornost korisnika.

## Pokretanje lokalno / izvan mreže

Preuzmite repozitorij (datoteku `index.html` i direktorij `vendor/`) i otvorite `index.html` u pregledniku. Sučelje, filtriranje i čitanje lokalnih datoteka rade bez interneta. Internet je potreban za: generator citata (Crossref, OpenLibrary) i, naravno, vanjske alate koje otvarate.

## Licencija

MIT, prema zaglavlju aplikacije — vidi datoteku LICENSE. Napomena: direktorij `vendor/` sadrži biblioteke trećih strana s vlastitim licencijama koje MIT licencija ne obuhvaća — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, prema zaglavlju datoteke) i `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause prema izvornom projektu; tekst licencije nije uključen u datoteku). Pojedinosti u [NOTICE.md](NOTICE.md).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

FreeDetect Hub je jednodatotečna HTML nadzorna ploča s poveznicama na 42 ručno odabrana besplatna alata za otkrivanje plagijata i AI-ja. Zalijepite ili učitajte tekst (.txt, .md, .docx, .pdf), kliknite „Provjeri ovdje" da ga kopirate u međuspremnik i otvorite odabrani alat. Uključuje generator citata po DOI-ju/ISBN-u (Crossref, OpenLibrary) i skener haluciniranih referenci. Sučelje na 15 jezika. Samo značajke citata pristupaju mreži; lokalno se pohranjuje samo izbor jezika.

## Revizija

Revizija: 10. 10. 2026. (2. krug, 11. 10. 2026.: dodan NOTICE.md za komponente trećih strana; napomena o alatima humanizer) — provjereno: zalijepljeni tekst ne napušta stranicu (CSP `connect-src` samo `api.crossref.org` i `openlibrary.org`); ispravljena poveznica bez pristupačnog naziva (natpis „Otvori u novoj kartici") i šum u konzoli uzrokovan direktivom `frame-ancestors` u meta oznaci CSP-a (direktiva se u meta zanemaruje; zaštita od uokvirivanja zahtijeva HTTP zaglavlje).

## Povijest / Popis promjena

### 2.1.0 — 2026-10-27
- Vidljiva ploča s upozorenjem o nepouzdanosti AI detektora (8 jezika) s izvorima u README-u.
- Neobavezna mrežna provjera DOI-ja u ploči Provjera referenci (Crossref, zatim doi.org); „Skeniraj uneseni tekst" više ne označava DOI-je izvan Crossrefa kao izmišljene.
- Izvješća sada prikazuju stvarnu verziju aplikacije; `https://doi.org` dodan u CSP `connect-src`.
- Novi test: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Ispravak: generator citata više ne prijavljuje „nema veze" za valjane, ali nepotpune odgovore Crossrefa/Open Libraryja (nedostaje datum, autori bez imena, prazni izdavači); hash CSP-a ponovno izračunat.

### 1.3.7 — 2026-10-23

- Pohrana: ključevi sada nose prefiks aplikacije (`freedetect.lang`); postojeći se podaci pri pokretanju automatski migriraju sa starih ključeva (`fdh_lang`), a starije sigurnosne kopije `.fff.json` i dalje se mogu uvesti (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.3 — 2026-10-22
- Čitljivost na mobitelu: oznake alata i oznake profila povećane su s 10–11 px na 12 px; poveznice u podnožju, sažetak „lokalnog profila" i polje za datoteku sada imaju dodirne površine od najmanje 24 px.

### 1.3.2 — 2026-10-22
- Ispravak prijevoda: pravne ploče (privatnost/GDPR, kolačići, pravna napomena, uvjeti, pristupačnost, tehnologija) sada su u potpunosti prevedene na talijanski i portugalski, obavijest o isključenom JavaScriptu navodi svih 8 jezika, a „Impressum" je na portugalskom „Aviso legal".

### 14. listopada 2026. (v1.1.0)
- Zaštita osobnih podataka prije kopiranja u međuspremnik (FFF.pii).
- Pretraživanje kataloga po relevantnosti, sa sinonimima (FFF.search).
- Izvoz profila (.md). Zajednički moduli core, label, bundle, search, pii; testovi: `tests/fff-r8.test.mjs`.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: u aplikaciji se prikazuju verzija i datum posljednjeg ažuriranja

### 11. listopada 2026.
- Brojač riječi ispod teksta i „Cuvinte" (Riječi) u lokalnom profilu sada koriste isto pravilo brojanja (prije: 33 naspram 35 za isti tekst).
- Generator citata lokalno provjerava kontrolnu znamenku ISBN-a (ISBN-10 i ISBN-13) prije bilo kojeg zahtjeva: pogrešan ISBN odmah dobiva poruku, bez mreže, na svih 15 jezika.
- Izbornik jezika premješten je u orijentir (`header`): 0 povreda axea, uključujući `region`.
- Poruka o pogrešci zbog nedostatka mreže u generatoru citata sada je izričita, na svih 15 jezika (prije: „Failed to fetch").
- 18 atributa `onclick` u HTML-u zamijenjeno je atributima `data-*` i delegiranim slušačem.
- Datumi „Posljednje ažuriranje" na pravnim stranicama: listopad 2026.
- Pretraživanje u katalogu od 42 alata (s izričitim praznim stanjem) i ploča „Lokalni profil teksta" s opisnim statistikama izvan mreže (rečenice, varijacija, rječnik, DOI-ji, ponovljene fraze); novi tekstovi na rumunjskom i engleskom.
- CSP: `script-src` po SHA-256 hashu umjesto `'unsafe-inline'`.
