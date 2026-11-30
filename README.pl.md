# FreeDetect Hub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** wymaga internetu dla generatora cytowań, skanowania/sprawdzania DOI (Crossref, OpenLibrary, doi.org) oraz narzędzi zewnętrznych

Jeden panel dla 42 darmowych narzędzi do wykrywania plagiatu i tekstów wygenerowanych przez AI, wraz z generatorem cytowań.

**Aplikacja online:** https://chiuta.github.io/FreeDetect/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

FreeDetect Hub („Wklej raz. Sprawdź wszędzie.") to jednoplikowa aplikacja HTML (z bibliotekami PDF i DOCX dołączonymi w katalogu `vendor/`). Wklejasz lub wczytujesz tekst jeden raz, następnie wybierasz z siatki 42 starannie dobranych narzędzi zewnętrznych; tekst jest kopiowany do schowka, a wybrane narzędzie otwiera się w nowej karcie, gdzie go wklejasz.

Aplikacja sama nie przeprowadza sprawdzania: jest katalogiem i pomocą w organizacji pracy. Wyniki detektorów mogą być błędne (fałszywe alarmy), zwłaszcza dla tekstów nieangielskich, w tym rumuńskich; aplikacja wyraźnie o tym ostrzega.

## Funkcje

- Pole tekstowe „Twój tekst” do bezpośredniego wklejania lub wczytywania plików `.txt`, `.md`, `.docx`, `.pdf`.
- Siatka narzędzi z filtrami według poziomu (Tier: początkujący / profesjonaliści) i kategorii (AI, plagiat, bibliografia, obraz itd.).
- Przycisk „Sprawdź tutaj” przy każdym narzędziu: kopiuje tekst do schowka i wyświetla baner z „Otwórz w nowej karcie”.
- Wyszukiwanie w katalogu (nazwa, temat, kategoria; znaki diakrytyczne są ignorowane), z licznikiem „n z 42” i wyraźnym komunikatem, gdy brak wyników; Escape czyści wyszukiwanie.
- „Lokalny profil tekstu (offline)”: słowa, zdania, średnia długość i jej zmienność, różnorodność słownictwa, czas czytania, znalezione DOI i powtarzające się frazy trzywyrazowe. Są to statystyki opisowe, a nie test na plagiat ani na tekst wygenerowany przez AI (ostrzeżenie jest wyświetlane w panelu). Nowe teksty wyszukiwania i profilu są przetłumaczone na rumuński i angielski; w pozostałych językach pojawiają się po angielsku.
- Panel „Przebieg pracy” (zalecany proces w 7 krokach) i przycisk „Wyczyść”.
- Generator cytowań: wpisujesz DOI, ISBN lub URL, „Pobierz” lokalnie sprawdza cyfrę kontrolną ISBN i pobiera metadane z Crossref / OpenLibrary, a następnie tworzy APA, MLA, Chicago lub BibTeX, z przyciskiem „Kopiuj”.
- „Skanuj wpisany tekst”: znajduje w tekście numery DOI i sprawdza je w Crossref, aby wskazać prawdopodobnie zmyślone odwołania.
- Interfejs w 15 językach (selektor 🌐): angielski, rumuński, francuski, niemiecki, hiszpański, portugalski, włoski, niderlandzki, polski, rosyjski, arabski, chiński, japoński, koreański, turecki.
- Strony dotyczące prywatności/RODO, plików cookie i impressum, linki Buy Me a Coffee.
- **Ostrzeżenie o wiarygodności detektorów AI (2.1.0):** otwarty panel nad siatką narzędzi (8 języków) informuje, że wyniki są szacunkami, a nie dowodem; że fałszywe alarmy są częstsze u osób piszących w języku obcym, w tekstach formalnych/technicznych i w tekstach krótkich, a wyniki dla języków innych niż angielski (w tym rumuńskiego) są jeszcze mniej wiarygodne; oraz zaleca, by nie oskarżać nikogo wyłącznie na podstawie wyniku (poprosić o szkice, historię wersji, źródła, ustne wyjaśnienie; stosować procedurę instytucji). Źródła: [Liang i in., „GPT detectors are biased against non-native English writers” (Patterns, 2023; arXiv:2304.02819)](https://arxiv.org/abs/2304.02819); [OpenAI wycofało swój AI Text Classifier w lipcu 2023 z powodu niskiej dokładności (Search Engine Land)](https://searchengineland.com/openai-ai-classifier-no-longer-available-429912).
- **Online sprawdzanie DOI obok ISBN (2.1.0):** w panelu Sprawdzania odwołań „Sprawdź DOI online” na żądanie pyta Crossref (oraz doi.org, gdy Crossref nie zna danego DOI) o każdy numer DOI: zgłasza DOI, które nie istnieją, DOI zarejestrowane gdzie indziej (np. DataCite – nie są traktowane jako zmyślone), tytuły różniące się od wpisu oraz różne lata. Wysyłane są tylko numery DOI (maks. 100 na uruchomienie). Sprawdzanie ISBN pozostaje lokalne (cyfra kontrolna); *poprawny DOI lub ISBN nadal nie dowodzi, że cytowane twierdzenie znajduje się w źródle*.
- „Skanuj wpisany tekst” nie nazywa już DOI zarejestrowanego poza Crossref (np. Zenodo/DataCite) „prawdopodobnie zmyślonym”.

## Nowe funkcje (1.1.0)

- **Kontrola danych osobowych przed „Sprawdź tutaj”**: tekst jest skanowany lokalnie; jeśli pojawią się adresy e-mail, numery telefonów, IBAN-y, CNP (rumuńskie numery identyfikacji osobistej) itp., możesz je zamaskować, kontynuować lub anulować. Maskowany jest tylko tekst kopiowany do schowka; pole tekstowe pozostaje bez zmian.
- **Wyszukiwanie w katalogu według trafności**, z synonimami (plagiat/plagiarism, AI/GPT, cytowanie itd.) i tolerancją literówek; obok licznika pojawia się „· według trafności”. Dawne dopasowanie dosłowne pozostaje.
- **„Eksportuj profil (.md)”**: zapisuje lokalny profil tekstu jako plik Markdown (statystyki, nie tekst).
- Dołączone są wspólne moduły „fff-kit”; kopia `.fff.json` z okna wersji zawiera tylko język interfejsu.
- Nowe teksty są we wszystkich 15 językach interfejsu; **tłumaczenia nie zostały sprawdzone przez rodzimych użytkowników języka.**

## Nowe funkcje (2.0.0)

- **Panel Sprawdzania odwołań**: wklej bibliografię (jeden wpis w wierszu, w akapicie lub numerowany `[1]`/`1.`), a każdy wpis jest weryfikowany lokalnie: cyfra kontrolna ISBN-10/13, format DOI (oraz stare linki `dx.doi.org`/`http`), niemożliwe lata (przyszłe lub sprzed 1450), struktura zbliżona do APA/IEEE, format autorów oraz duplikaty (ten sam DOI/ISBN, identyczny lub niemal identyczny tekst).
- Status każdego wpisu (OK / do przeglądu / błąd), **eksport `.md`** i **drukowanie** (osobny arkusz). Nic nie opuszcza przeglądarki; poprawny format nie dowodzi istnienia źródła — do tego użyj „Skanuj wpisany tekst” (Crossref).
- Nowe teksty istnieją w 8 językach (ro, en, fr, de, es, pt, it, hu); pozostałe języki interfejsu pokazują angielski.

## Instrukcja obsługi

1. Otwórz stronę i, jeśli chcesz, zmień język selektorem 🌐 (wybór jest zapamiętywany).
2. Wklej tekst w polu „Twój tekst” lub wczytaj plik `.txt`, `.md`, `.docx` albo `.pdf`.
3. Użyj filtrów Tier i Kategoria, aby zawęzić siatkę narzędzi.
4. Naciśnij „Sprawdź tutaj” przy 2–3 detektorach; tekst jest automatycznie kopiowany do schowka.
5. W wyświetlonym banerze naciśnij „Otwórz w nowej karcie”, a następnie wklej tekst (Ctrl+V / Cmd+V) w otwartym narzędziu.
6. Porównaj wyniki: pojedynczy sygnał nie jest dowodem.
7. W sprawie odwołań: otwórz „Generator cytowań”, wpisz DOI/ISBN i naciśnij „Pobierz”, albo naciśnij „Skanuj wpisany tekst”, aby sprawdzić numery DOI w tekście.
8. „Wyczyść” opróżnia pole tekstowe.

Klawiatura: Enter w polu generatora cytowań uruchamia go; Escape w polu wyszukiwania czyści je; nie ma innych skrótów.

## Prywatność i sieć

- Lokalnie: w `localStorage` przechowywany jest tylko język interfejsu (`freedetect.lang`). Twój tekst nie jest zapisywany.
- Wklejony tekst nie jest nigdzie wysyłany przez aplikację. Jedyne żądania sieciowe strony pochodzą z generatora cytowań i sprawdzania DOI, gdy z nich korzystasz: `api.crossref.org` (DOI, skanowanie i sprawdzanie DOI online), `openlibrary.org` (ISBN) oraz, tylko dla DOI nieznanego Crossref, `doi.org` (sprawdzenie rejestracji; od 2.1.0).
- Żądania do Crossref zawierają zapytywany DOI, Twój adres IP i parametr `mailto=alexio@trom.tf` (adres kontaktowy autora, używany dla „polite pool”); żądania do OpenLibrary zawierają ISBN i IP. „Skanuj wpisany tekst” wysyła do Crossref tylko znalezione w tekście numery DOI, a nie cały tekst.
- Gdy używasz „Sprawdź tutaj”, tekst trafia do wybranej usługi zewnętrznej przez Twoje wklejenie i podlega jej polityce.
- Strona zawiera linki (nie automatyczne żądania) do dziesiątek usług zewnętrznych, do Buy Me a Coffee i do stron autora.

## Zastrzeżenie

Wymienione narzędzia to usługi stron trzecich; wyniki detektorów plagiatu i tekstów wygenerowanych przez AI mogą być błędne (fałszywe alarmy), zwłaszcza dla języka rumuńskiego, i nie stanowią dowodu. Katalog obejmuje także narzędzia „humanizer”/parafrazujące, wymienione jako takie, bez zalecania obchodzenia zasad uczciwości akademickiej. Znaki towarowe należą do ich właścicieli (nazwy handlowe ich posiadaczy, użyte opisowo). Narzędzia „humanizer” są w katalogu jedynie jako informacja o tym, co istnieje na rynku; autor nie zaleca ich do obchodzenia zasad uczciwości akademickiej, a ich użycie w pracach podlegających tym zasadom pozostaje odpowiedzialnością użytkownika.

## Uruchamianie lokalnie / offline

Pobierz repozytorium (plik `index.html` i katalog `vendor/`) i otwórz `index.html` w przeglądarce. Interfejs, filtrowanie i wczytywanie plików lokalnych działają bez internetu. Internet jest potrzebny do: generatora cytowań (Crossref, OpenLibrary) oraz, rzecz jasna, otwieranych narzędzi zewnętrznych.

## Licencja

MIT, zgodnie z nagłówkiem aplikacji — zob. plik LICENSE. Uwaga: katalog `vendor/` zawiera biblioteki stron trzecich na ich własnych licencjach, nieobjętych licencją MIT — `pdfjs/` (Mozilla pdf.js 3.x, Apache-2.0, według nagłówka pliku) oraz `mammoth.browser.min.js` (mammoth.js, BSD-2-Clause według projektu źródłowego; tekst licencji nie jest dołączony do pliku). Szczegóły w [NOTICE.md](NOTICE.md).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie po angielsku

FreeDetect Hub to jednoplikowy panel HTML odsyłający do 42 starannie dobranych darmowych narzędzi do wykrywania plagiatu i AI. Wklej lub wczytaj tekst (.txt, .md, .docx, .pdf), kliknij „Sprawdź tutaj”, aby skopiować go do schowka i otworzyć wybrane narzędzie. Zawiera generator cytowań DOI/ISBN (Crossref, OpenLibrary) i skaner zmyślonych odwołań. Interfejs w 15 językach. Z siecią łączą się tylko funkcje cytowań; lokalnie zapisywany jest wyłącznie wybór języka.

## Audyt

Audyt: 2026-10-10 (runda 2, 2026-10-11: dodano NOTICE.md dla komponentów stron trzecich; uwaga o narzędziach humanizer) — zweryfikowano: wklejony tekst nie opuszcza strony (CSP `connect-src` tylko `api.crossref.org` i `openlibrary.org`); naprawiono link bez dostępnej nazwy (baner „Otwórz w nowej karcie”) oraz szum w konsoli spowodowany przez `frame-ancestors` w znaczniku meta CSP (dyrektywa jest w meta ignorowana; ochrona przed osadzaniem wymaga nagłówka HTTP).

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- Widoczny panel ostrzeżenia o zawodności detektorów AI (8 języków) ze źródłami w README.
- Opcjonalne online sprawdzanie DOI w panelu Sprawdzania odwołań (Crossref, następnie doi.org); „Skanuj wpisany tekst” nie oznacza już DOI spoza Crossref jako zmyślonych.
- Raporty pokazują teraz rzeczywistą wersję aplikacji; do CSP `connect-src` dodano `https://doi.org`.
- Nowy test: `tests/doi-ai.test.mjs`.

### 1.3.8 — 2026-10-23

- Poprawka: generator cytowań nie zgłasza już „braku połączenia” przy poprawnych, lecz niepełnych odpowiedziach Crossref/Open Library (brak daty, autorzy bez nazwisk, puste wydawnictwa); przeliczono skrót CSP.

### 1.3.7 — 2026-10-23

- Przechowywanie: klucze mają teraz prefiks aplikacji (`freedetect.lang`); istniejące dane są automatycznie migrowane przy uruchomieniu ze starych kluczy (`fdh_lang`), a starsze kopie `.fff.json` nadal można importować (fff-kit 1.2.0).

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu. Obszary dotyku/tekst poprawione w aplikacji.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.3 — 2026-10-22
- Czytelność na urządzeniach mobilnych: znaczniki narzędzi i etykiety profilu zwiększono z 10–11 px do 12 px; linki w stopce, podsumowanie „profilu lokalnego” i pole pliku mają teraz obszary dotyku co najmniej 24 px.

### 1.3.2 — 2026-10-22
- Poprawka tłumaczeń: panele prawne (prywatność/RODO, cookies, nota prawna, regulamin, dostępność, technologia) są teraz w pełni przetłumaczone na włoski i portugalski, komunikat o wyłączonym JavaScript wymienia wszystkie 8 języków, a „Impressum” to po portugalsku „Aviso legal”.

### 14 października 2026 (v1.1.0)
- Ochrona danych osobowych przed skopiowaniem do schowka (FFF.pii).
- Wyszukiwanie w katalogu według trafności, z synonimami (FFF.search).
- Eksport profilu (.md). Wspólne moduły core, label, bundle, search, pii; testy: `tests/fff-r8.test.mjs`.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026
- Licznik słów pod tekstem i „Cuvinte” (Słowa) w profilu lokalnym stosują teraz tę samą regułę liczenia (wcześniej: 33 wobec 35 dla tego samego tekstu).
- Generator cytowań lokalnie sprawdza cyfrę kontrolną ISBN (ISBN-10 i ISBN-13) przed jakimkolwiek żądaniem: błędny ISBN otrzymuje natychmiastowy komunikat, bez użycia sieci, we wszystkich 15 językach.
- Selektor języka przeniesiono do landmarku (`header`): 0 naruszeń axe, w tym `region`.
- Komunikat o braku sieci w generatorze cytowań jest teraz jednoznaczny, we wszystkich 15 językach (wcześniej: „Failed to fetch”).
- 18 atrybutów `onclick` w HTML zastąpiono atrybutami `data-*` i delegowanym nasłuchiwaniem.
- Daty „Ostatnia aktualizacja” na stronach prawnych: październik 2026.
- Wyszukiwanie w katalogu 42 narzędzi (z jawnym stanem pustym) i panel „Lokalny profil tekstu” z offline'owymi statystykami opisowymi (zdania, zmienność, słownictwo, DOI, powtarzające się frazy); nowe teksty po rumuńsku i angielsku.
- CSP: `script-src` według skrótu SHA-256 zamiast `'unsafe-inline'`.
