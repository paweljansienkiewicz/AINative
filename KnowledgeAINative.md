# AI-Native SDLC — praktyczny podręcznik wdrożenia

Wersja: 1.0 • Stan źródeł: 11 listopada 2026 • Język: polski

## 0. Zakres, pochodzenie wiedzy i sposób czytania

Ten dokument łączy dostępną historię rozmowy „Wyjaśnienie AI native SDLC”, lokalny 54-stronicowy **The AI-Native SDLC Playbook** Louisa Claxtona z Anthropic oraz autorskie rekomendacje dla organizacji korzystającej z Azure DevOps. Ma służyć do nauki, pilotażu i projektowania procesu, a nie jako gotowa polityka organizacyjna.

### Oznaczenia

- **[PLAYBOOK]** — praktyka opisana w odczytanym playbooku; podaję strony PDF.
- **[ROZMOWA]** — ustalenie lub przykład obecny w dostępnej historii wskazanego czatu.
- **[REKOMENDACJA]** — proponowana adaptacja, szablon, próg, architektura lub ćwiczenie. Nie jest obowiązkowym standardem Anthropic.
- **[DOKUMENTACJA]** — zachowanie narzędzia potwierdzone w dokumentacji producenta.

Każda sekcja z oznaczeniem obejmuje nim całą swoją treść, chyba że konkretny akapit wskazuje inaczej. Wszystkie liczby dotyczące celów biznesowych, czasów lekcji i limitów pilotażu są przykładami, jeśli nie podano innego źródła.

### Co rzeczywiście udało się odtworzyć

**[ROZMOWA]** Narzędzie odczytu wskazanego czatu zwróciło dwa dostępne obroty rozmowy i brak starszych stron. Zachowany materiał obejmuje podstawy sześciu etapów, rolę artefaktów, ADO-1234, osobne katalogi zmian, hooki, Azure DevOps, utrzymanie i propozycję pilotażu. Zapowiedziano następnie praktyczne przejście jednej User Story przez cały proces. Nie ma kompletnej historycznej listy zaplanowanych lekcji ani dostępu do wszystkich innych rozmów użytkownika. Dlatego dalszy kurs w rozdziale 20 jest **proponowanym rozwinięciem** tematów, a nie deklarowanym odtworzeniem nieudostępnionego programu.

Odnaleziony plik lokalny nosi nazwę `6aba736348bdf4f08183f463_AI Native SDLC Playbook_designv2 (1).pdf`, znajduje się w `C:\Users\Paweł\Documents\AI Native` i ma 54 strony. Zawiera wskazany playbook. Nie potwierdzam, że jest identyczny bajtowo z wcześniejszym załącznikiem nazwanym „AI NATIVE.pdf”. Dokument poniżej korzysta z faktycznie odczytanego egzemplarza. Numery stron oznaczają strony tego PDF, nie pozycje w przeglądarce.

### Spis treści

1. Co zmienia AI-native SDLC
2. Artefakty i ich odpowiedzialności
3. Granularność intentów i skala backlogu
4. Struktura repozytoriów
5. Role i odpowiedzialność
6. Przejścia oraz approval gates
7. Pełny przykład ADO-1234
8. Szablony intent.md, spec.md i plan.md
9. CLAUDE.md
10. Skills
11. Hooks i granice bezpieczeństwa
12. Azure Boards, Repos i Pipelines
13. Testowanie i dowody
14. Evals konfiguracji agentów
15. Review, równoległość i kontrola WIP
16. Application maintenance
17. Governance i bezpieczeństwo
18. Metryki
19. Roadmapa wdrożenia
20. Dalsze lekcje i ćwiczenia
21. Pułapki i FAQ
22. Checklisty i gotowe prompty
23. Źródła

## 1. Co zmienia AI-native SDLC

**[PLAYBOOK, s. 3–9]** Gdy generowanie kodu przyspiesza, ograniczenie przepustowości może przesunąć się do wymagań, testowania, review i wdrożeń. Proces trzeba projektować jako pętlę z utrwalonymi wynikami pracy i kontrolowanymi przekazaniami. Człowiek zachowuje odpowiedzialność za decyzje wymagające osądu.

Sześć obszarów to Plan, Design, Build, Test, Deploy i Maintain. Rezultaty pracy są zapisywane i czytane przez kolejne etapy. Organizacja może wdrażać praktyki modułowo; rysunek cyklu nie oznacza obowiązku uruchamiania sześciu osobnych kolejek lub sześciu komitetów.

**[REKOMENDACJA]** W codziennej pracy najważniejsza zmiana brzmi: przekazuj agentowi konkretny cel, ograniczenia, aktualny kontekst i sposób sprawdzenia wyniku. Zamiast polecenia „zrób statusy” przygotuj warunki, po których da się rozpoznać poprawny rezultat.

```text
Potrzeba lub incydent
  -> intent: problem, efekt, granice
  -> spec: zachowanie, kontrakty, kryteria
  -> plan: pliki, kroki, ryzyka, testy
  -> implementacja + pętla weryfikacji
  -> PR + niezależne kontrole + akceptacja
  -> release + obserwacja wyniku
  -> kolejne ustalenia wracają do backlogu
```

Agent może przygotować materiał, zbadać repozytorium, napisać testy i kod oraz poprawić błędy. Nie staje się właścicielem produktu, osobą zatwierdzającą własny PR ani źródłem prawdy o działaniu systemu. O działaniu świadczą uruchomione narzędzia i obserwacje, nie pewność sformułowania odpowiedzi.

Warto rozróżnić trzy poziomy dojrzałości:

| Poziom | Charakter pracy | Warunek rozszerzenia |
|---|---|---|
| Wspomaganie | Człowiek inicjuje zadania i przekazuje artefakty | Powtarzalne wyniki i jasne kryteria |
| Sterowany workflow | Zdarzenia uruchamiają kolejne kroki do określonych bramek | Kontrolowane tożsamości, aktualne akceptacje, ślad audytowy |
| Ograniczona autonomia | Agent sam diagnozuje i proponuje lub wykonuje dopuszczone działania | Sprawdzone uprawnienia, limity, monitoring i odwracanie skutków |

To model wdrożeniowy tego podręcznika, nie oficjalna klasyfikacja Anthropic.

## 2. Artefakty i ich odpowiedzialności

**[PLAYBOOK, s. 7, 11–29; REKOMENDACJA: szczegółowy podział poniżej]**

| Artefakt | Pytanie | Właściciel treści | Czego w nim nie gromadzić |
|---|---|---|---|
| `intent.md` | Jaki problem i efekt uzasadniają pracę? | PO lub właściciel usługi | Szczegółowej listy klas i implementacji |
| `spec.md` | Jak system ma działać i jakie ma ograniczenia? | PO z inżynierami i właścicielami polityk | Niepotwierdzonych założeń udających decyzje |
| `plan.md` | Jak wdrożyć i sprawdzić tę zmianę? | Developer / technical lead | Ogólnej strategii produktu |
| `CLAUDE.md` | Jak pracować w tym repozytorium? | Zespół techniczny | Całego backlogu, sekretów, kopii wszystkich polityk |
| `SKILL.md` | Jak konsekwentnie wykonywać klasę zadań? | Właściciel praktyki / polityki | Jednorazowego opisu konkretnej User Story |
| Hook | Co uruchomić lub zablokować przy zdarzeniu? | Platform / security / zespół | Decyzji biznesowych wymagających osądu |
| `REVIEW.md` | Jak oceniać zmiany? | Technical lead i właściciele polityk | Poleceń automatycznego zatwierdzania własnej pracy |
| Dowody CI | Co faktycznie uruchomiono i z jakim wynikiem? | Pipeline i właściciel jakości | Samych deklaracji „testy zielone” |
| Runbook | Jak bezpiecznie wykonać operację? | Właściciel usługi | Nieprzetestowanych komend do produkcji |

Nazwy plików są konwencją pracy. Zapisanie `intent.md` nie uruchamia automatycznie modelu. Potrzebny jest prompt, przycisk, zadanie pipeline albo usługa reagująca na zdarzenie.

### Źródło prawdy

**[PLAYBOOK, s. 22]** Istniejące narzędzia wymagań i zarządzania pracą mogą pozostać. Dla każdego artefaktu należy wskazać autorytatywne miejsce lub przynajmniej zapewnić powiązania. Playbook dopuszcza repozytorium, system istniejący albo etap przejściowy oparty na linkach.

**[REKOMENDACJA]** Dla pilotażu z Azure DevOps:

| Informacja | Źródło prawdy | Pozostałe miejsca |
|---|---|---|
| Priorytet, owner, stan pracy, sprint | Azure Boards | Link i ID w Markdown |
| Uzgodniona wersja intent/spec/plan | Azure Repos | Link do konkretnego commitu w Boards |
| Kod i konfiguracja | Azure Repos | Artefakt builda z identyfikatorem źródeł |
| Wyniki automatycznych kontroli | Azure Pipelines | Link z PR i work itemu |
| Autoryzacja release | Chroniony mechanizm deploymentu / system zmian | Link do decyzji w release record |
| Wynik działania usługi | Monitoring / system incydentowy | Zagregowane dane w raporcie |

Jeżeli wymagania muszą formalnie pozostawać w innym narzędziu, zmień ten podział. Wtedy Markdown jest wersjonowaną reprezentacją roboczą, z zapisaną rewizją źródła. Nie utrzymuj dwóch niezależnie edytowanych kopii kryteriów akceptacji bez reguły rozstrzygania konfliktu.

## 3. Granularność intentów i skala backlogu

**[ROZMOWA]** Dla wielu zmian zaproponowano osobne katalogi zamiast jednego nadpisywanego `intent.md`. **[REKOMENDACJA]** Nie oznacza to sztywnej reguły „jeden intent na każdą pozycję backlogu”.

Intent jest jednostką celu i decyzji. User Story jest jednostką organizacji pracy. PR jest jednostką integracji kodu. Ich relacja bywa 1:1, ale nie musi.

| Sytuacja | Proponowana organizacja |
|---|---|
| Mała funkcja o jednym wyniku biznesowym | Jeden intent, jedna spec, plan i jeden lub kilka małych PR |
| Epic „obsługa reklamacji” | Intent nadrzędny i powiązane intenty dla niezależnych efektów |
| Refaktoryzacja bez zmiany zachowania | Krótki intent techniczny z mierzalnym celem i zakresem regresji |
| Literówka w interfejsie | Uproszczony zapis w work item/PR według polityki drobnych zmian |
| Incydent | Rekord incydentu, krótki intent naprawczy lub zatwierdzony runbook |
| Jedna funkcja obejmująca trzy usługi | Jeden cel nadrzędny, kontrakty między usługami, plany lokalne |

### Kiedy rozdzielić intent

- Da się dostarczyć i ocenić wartość jednej części niezależnie od reszty.
- Części mają innych właścicieli lub różne klasy ryzyka.
- Akceptacja jednej części blokuje niezależną pracę pozostałych.
- Plan jest tak obszerny, że reviewer nie potrafi ocenić całości w jednym rozsądnym przeglądzie.
- Powstały różne cele, a nie tylko różne zadania techniczne.

Nie dziel wyłącznie po warstwach „baza/API/UI”, jeśli każda część nie dostarcza samodzielnego rezultatu. Podział techniczny może pozostać zadaniami jednego planu. Dziel pionowo, np. odczyt statusu własnego zgłoszenia, później historia statusów, później powiadomienia.

### 100, 1000 i 10 000 pozycji backlogu

Przy 100 pozycjach katalog per aktywna zmiana jest zwykle wystarczający. Przy 1000 kluczowe stają się indeks, statusy i filtrowanie. Przy 10 000 najważniejsze są selekcja pracy, archiwizacja i wyszukiwanie; sam model nie powinien dostawać całego backlogu w każdym promptcie.

Nie generuj z góry specyfikacji dla tysięcy odległych historii. Backlog daleki od realizacji pozostaje zwięzły. Rozwijaj artefakty tuż przed decyzją lub realizacją, w miarę wzrostu pewności. Dla odrzuconych pomysłów zachowaj powód, aby nie wracały jako pozornie nowe propozycje.

Przykładowe metadane indeksu:

```yaml
id: ADO-1234
title: Status własnego zgłoszenia
parent: ADO-1200
owner: portal-po
risk: medium
artifacts: intents/ADO-1234
affected_services: [portal, claims-api]
source_work_item_revision: 17
```

To **własny schemat**, nie rozpoznawana automatycznie konfiguracja Azure czy Claude. Stan biznesowy pobieraj z Boards. Jeżeli indeks zawiera jego kopię, oznacz czas synchronizacji i generuj go automatycznie. Metadane z Git nie powinny po cichu zmieniać priorytetu w Boards.

## 4. Struktura repozytoriów

**[PLAYBOOK, s. 12]** Dla pojedynczego produktu naturalnym miejscem jest katalog intentów w repozytorium produktu. Oddzielne repo intencji ma sens, gdy intencje obejmują wiele repozytoriów. **[REKOMENDACJA]** Praktyczny wariant:

```text
customer-portal/
├── CLAUDE.md
├── REVIEW.md
├── README.md
├── intents/
│   ├── README.md
│   ├── ADO-1234/
│   │   ├── intent.md
│   │   ├── spec.md
│   │   ├── plan.md
│   │   └── decisions.md
│   └── ADO-1235/
│       └── intent.md
├── docs/
│   ├── architecture/
│   ├── policies/
│   └── runbooks/
├── .claude/
│   ├── settings.json
│   ├── skills/
│   │   └── secure-api-review/
│   │       └── SKILL.md
│   ├── hooks/
│   │   └── protect-generated.cjs
│   └── agents/
│       └── verifier.md
├── .azuredevops/
│   └── pull_request_template.md
├── pipelines/
│   └── validate.yml
├── evals/
├── scripts/
├── src/
└── tests/
```

Folder `decisions.md` jest opcjonalny. Mała zmiana nie potrzebuje osobnego rejestru decyzji. Duże decyzje architektoniczne mogą trafić do ADR w `docs/architecture`, a spec zawiera ich linki.

Dowody z uruchomień zwykle trzymaj w CI lub magazynie artefaktów, nie jako rosnące binaria w Git. W dokumentacji zachowuj identyfikatory buildów i linki. Dane osobowe, zrzuty baz, logi z tokenami i sekrety nie należą do repozytorium.

### Wiele repozytoriów

Centralny intent opisuje cel i kontrakty. Każda usługa ma plan odnoszący się do konkretnej rewizji specyfikacji. Release manifest wiąże wersje usług. Nie zakładaj, że merge trzech PR jest atomowy. Potrzebujesz kompatybilności wstecznej, kolejności wdrożenia i zachowania podczas częściowego rollout.

### Monorepo

Trzymaj intenty obok domeny lub w indeksowanym katalogu centralnym. Kontekst lokalny może uzupełniać krótki plik główny. Zespół musi rozumieć zasady ładowania instrukcji w używanym narzędziu; sama obecność pliku w repo nie dowodzi jego zastosowania. Ten podręcznik nie zakłada automatycznego czytania `CLAUDE.md` przez wszystkie inne agenty.

## 5. Role i odpowiedzialność

**[PLAYBOOK]** PO zatwierdza intencję i specyfikację, inżynier plan, a decyzje wymagające osądu pozostają ludzkie. **[REKOMENDACJA]** Organizacyjny podział:

| Obszar | Odpowiedzialny za decyzję | Wkład agenta | Konsultacje |
|---|---|---|---|
| Priorytet i efekt biznesowy | PO | Synteza źródeł, pytania, warianty | Użytkownicy, support |
| Kryteria i zachowanie produktu | PO | Projekt spec i analiza braków | Developer, UX, QA |
| Architektura i ryzyko techniczne | Technical lead / wskazany inżynier | Analiza repo i opcji | Security, platform |
| Implementacja i testy | Developers | Kod, testy, dokumentacja | Reviewer, QA |
| Przepływ pracy | Zespół, wspierany przez Scrum Mastera | Raporty kolejek i blokad | PO, liderzy |
| Polityka bezpieczeństwa | Właściciel polityki | Kontrole i wyjaśnienie naruszeń | Compliance, platform |
| Release | Właściciel release/usługi według polityki | Pakiet dowodów i przygotowanie | On-call, biznes |
| Incydent | Incident commander / service owner | Oś czasu, hipotezy, diagnoza | On-call i dostawcy |

### Product Owner

PO rozstrzyga „po co”, co wchodzi do zakresu i jak ocenić sukces. Nie musi sam pisać Markdown ani obsługiwać Git z terminala. Może pracować przez UI lub zatwierdzoną integrację. Musi jednak ocenić sens treści: dobrze sformułowana specyfikacja może opisywać niewłaściwy problem.

### Scrum Master

Scrum Master pomaga skrócić kolejki i ujawnić zależności, ustalić limity pracy w toku oraz retrospektywnie ocenić proces. Nie staje się domyślnym zatwierdzającym każdy plan techniczny ani operatorem ręcznie przenoszącym pliki między etapami. W Scrum artefakty AI wspierają refinement i realizację Sprint Goal; nie wprowadzają osobnych sprintów analizy, kodowania i testów.

### Developers i QA

Developers odpowiadają za jakość rozwiązania, w tym poprawność planu, testowalność i obserwowalność. QA pomaga stworzyć niezależne kryteria i scenariusze ryzyka. Agent nie powinien sam definiować jedynej wyroczni jakości i zarazem optymalizować implementacji pod tę wyrocznię.

### Application maintenance

W utrzymaniu celem bywa przywrócenie usługi, ograniczenie ryzyka, usunięcie przyczyny albo wykonanie obowiązku operacyjnego. Efektem nie zawsze jest kod. Decyzje dotyczące produkcji należą do wyznaczonego właściciela operacyjnego, a priorytety zmian produktu do PO. Te role współpracują, zamiast automatycznie kierować każdy alarm przez pełną ścieżkę produktową.

## 6. Przejścia oraz approval gates

**[PLAYBOOK, s. 8–9, 16, 19–20, 37–46]** Zatwierdzony artefakt może uruchamiać następny krok. Najpierw warto wykonywać przekazania ręcznie, później automatyzować. **[REKOMENDACJA]** Rozdziel trzy rzeczy: gotowość materiału, akceptację decyzji i techniczne uruchomienie kolejnego zadania.

| Bramka | Co sprawdzamy | Kto decyduje | Dowód | Rezultat odmowy |
|---|---|---|---|---|
| G0: triage | Sens i owner potrzeby | PO / service owner | Decyzja w Boards | Odrzucenie lub pytania |
| G1: intent | Problem, efekt, granice i ograniczenia | PO | Akceptacja konkretnej rewizji | Poprawa intentu |
| G2: spec | Kryteria, kontrakty, ryzyka i polityki | PO; właściciele ryzyk | PR/rekord decyzji | Uzupełnienie spec |
| G3: plan | Wykonalność, testy, rollout i rollback | Inżynier; lead dla ryzyka | Review planu | Zmiana podejścia |
| G4: merge | Zgodność diffu, testy, bezpieczeństwo | Niezależny reviewer | PR + wymagane kontrole | Poprawki |
| G5: produkcja | Gotowość operacyjna i autoryzacja | Upoważniony release owner | Check chronionego zasobu | Wstrzymanie release |
| G6: efekt | Czy zmiana osiągnęła wynik? | PO / service owner | Telemetria i obserwacje | Korekta lub nowy intent |

Bramki nie muszą oznaczać sześciu oddzielnych spotkań. Dla niewielkiej zmiany G1–G3 mogą być ocenione w jednym przeglądzie. Wymagane rozdzielenie obowiązków zachowaj tam, gdzie wynika z ryzyka i polityki. Kontrole mechaniczne automatyzuj; osąd zostaw osobie mającej odpowiedzialność i kompetencje.

### Akceptacja jest związana z wersją

Sam napis `Status: Approved` nie dowodzi akceptacji. Każdy autor pliku może go wpisać. Akceptację wiąż z tożsamością zatwierdzającego, rewizją źródeł i zdarzeniem w chronionym systemie. Po znaczącej zmianie specyfikacji, planu lub kodu właściwe akceptacje muszą być ponowione.

Przykładowy rekord informacyjny:

```yaml
artifact: intents/ADO-1234/spec.md
reviewed_commit: <SHA sprawdzonej wersji>
decision: approved
decision_record: <link do PR lub rekordu decyzji>
scope: read-only status endpoint and portal panel
```

To nie jest token autoryzacji. Podstawą przejścia jest zweryfikowany rekord w zaufanym systemie. Nie zapisuj pola mającego zawierać hash własnego, jeszcze nieutworzonego commitu — linkuj wersję wcześniejszą lub przechowuj manifest poza zatwierdzanym plikiem.

### Zmiana wymagań po akceptacji

1. Ustal, czy zmienia się cel, zachowanie czy tylko implementacja.
2. Cel zmienia `intent.md`; zachowanie zmienia `spec.md`; sposób realizacji zmienia `plan.md`.
3. Zidentyfikuj zależne testy, PR, interfejsy i wdrożenia.
4. Unieważnij tylko adekwatne akceptacje, ale nie pomijaj bezpieczeństwa.
5. Utrwal powód decyzji i ponownie uruchom dotknięte kontrole.

Zmiana koloru przycisku nie wymaga nowego epica. Dodanie dostępu partnerów do danych klientów to zmiana zakresu i modelu autoryzacji, nawet jeśli techniczny diff wygląda na mały.

## 7. Pełny przykład: ADO-1234 od potrzeby do obserwacji

**[ROZMOWA]** Punktem wyjścia jest historia „Klient powinien widzieć status swojego zgłoszenia”. **[REKOMENDACJA]** Poniżej jej rozwinięcie. Nazwy plików aplikacji i cele liczbowe są ilustracyjne; nie opisują istniejącego kodu użytkownika.

### Krok 1 — PO przygotowuje potrzebę w Boards

PO tworzy User Story z problemem, grupą użytkowników i źródłem danych o liczbie kontaktów. Agent pyta o granice: czy chodzi o własne zgłoszenia, historię statusu, datę prognozy i partnerów zewnętrznych? PO wybiera pierwszy mały rezultat: aktualny status własnego zgłoszenia bez historii i prognoz.

### Krok 2 — powstaje intent

Agent zapisuje roboczą intencję w `intents/ADO-1234/intent.md` na gałęzi propozycji. PO poprawia założenia. Developer lub integracja tworzy PR. Akceptacja wskazanej wersji pozwala przejść do specyfikacji. Agent nie dostaje jeszcze polecenia implementacji.

### Krok 3 — agent bada kontekst i przygotowuje spec

Agent czyta istniejący mechanizm logowania, interfejs zgłoszeń i zasady bezpieczeństwa. Brakujących faktów nie uzupełnia z wyobraźni. Spec określa kontrolę dostępu do obiektu, stany UI, kontrakt API i sposób sprawdzenia. PO rozstrzyga zachowanie produktu, security lub lead ocenia ryzyko ujawnienia cudzych zgłoszeń.

### Krok 4 — developer przygotowuje plan

Developer inicjuje analizę w trybie planowania. Agent wskazuje konkretne pliki i testy po obejrzeniu repozytorium. Developer pyta: co się stanie przy błędzie API, jak zapobiegamy IDOR, co wycofamy bez naruszania danych? Zatwierdzony plan staje się podstawą implementacji.

### Krok 5 — implementacja z szybką pętlą

Agent dodaje test odmowy dostępu dla innego klienta, potwierdza jego sens, następnie implementuje endpoint i panel. Uruchamia testy, build i kontrolę UI. Po błędzie poprawia rozwiązanie i ponawia odpowiednie sprawdzenia. Istotne odstępstwo od planu zapisuje wraz z uzasadnieniem. Rozszerzenie zakresu wraca do decyzji PO.

### Krok 6 — PR i Azure Pipelines

PR łączy się z ADO-1234. Reviewer widzi intent, spec, plan, diff i dowody. Pipeline uruchamia deterministyczne kontrole na właściwej wersji źródeł. Agent może proponować review i poprawiać uwagi, lecz nie zatwierdza własnej pracy. Ujawnienie cudzych danych blokuje merge niezależnie od jakości pozostałych testów.

### Krok 7 — wdrożenie

Powstaje artefakt builda. W staging zespół ćwiczy włączenie i wyłączenie funkcji oraz awarię API. Upoważniona osoba zatwierdza produkcję przez chroniony mechanizm. Pipeline wdraża ten sam zweryfikowany artefakt, a nie przebudowaną po cichu wersję z innymi zależnościami.

### Krok 8 — potwierdzenie efektu

Zespół sprawdza błędy, opóźnienia i użycie panelu. PO ocenia kontakty „o status” w uzgodnionym oknie obserwacji. Wzrost użycia panelu bez spadku kontaktów może oznaczać niezrozumiałe nazwy statusów. To nowa hipoteza produktowa, a nie automatyczny dowód sukcesu.

### Gdzie człowiek rzeczywiście podejmuje decyzję

PO akceptuje problem i zachowanie, developer plan, reviewer jakość i ryzyko kodu, a release owner gotowość produkcji. Przejścia techniczne mogą być automatyczne po tych decyzjach. Nie trzeba ręcznie zatwierdzać każdej bezpiecznej edycji wewnątrz zaakceptowanego zakresu.

## 8. Szablony artefaktów konkretnej zmiany

**[REKOMENDACJA]** Poniższe szablony są gotowymi punktami startowymi, ale trzeba dopasować je do produktu. Pola w nawiasach ostrych wymagają rzeczywistego ustalenia. Przykładowe wartości nie są potwierdzonymi wymaganiami użytkownika.

### 8.1. intent.md — wersja kompletna dla ADO-1234

```markdown
# Intent: status własnego zgłoszenia

ID: ADO-1234
Owner: Product Owner portalu
Źródło: <URL work itemu i rewizja>
Status roboczy: Draft

## Problem i dowody
Klienci kontaktują się z obsługą, żeby poznać status zgłoszenia.
Przed decyzją o wdrożeniu potwierdzimy skalę na danych contact center.

## Oczekiwany efekt
Zalogowany klient sprawdza aktualny status własnego zgłoszenia w portalu.

## Użytkownicy i systemy
Klient portalu, obsługa klienta, portal, claims-api.

## Zakres
Odczyt bieżącego statusu własnego zgłoszenia.

## Poza zakresem
Historia statusów, dostęp partnerów, powiadomienia, prognozowanie dat.

## Ograniczenia
- Istniejące logowanie i kontrola dostępu.
- Brak nowych danych osobowych w logach.
- Wykorzystanie zatwierdzonego źródła statusu.

## Hipoteza sukcesu
Przykładowy cel do zatwierdzenia: mniej kontaktów o status o 20%
w ciągu 8 tygodni od pełnego rollout, względem uzgodnionego baseline.
Segmenty i wpływ sezonowości trzeba ustalić przed startem pomiaru.

## Niewiadome
- Czy API zwraca status dość aktualny dla klienta?
- Jak rozpoznajemy kontakt „o status” w raportach?

## Ryzyka
Ujawnienie istnienia cudzego zgłoszenia; myląco stary status.

## Decyzja
<Link do akceptacji wskazanej wersji albo powód odrzucenia>
```

### 8.2. spec.md — kontrakt zachowania

```markdown
# Spec: status własnego zgłoszenia

ID: ADO-1234
Podstawa: <link do zaakceptowanej rewizji intent.md>
Wersja robocza: 1

## Zachowanie
Zalogowany klient otwiera szczegóły własnego zgłoszenia.
Panel pokazuje nazwę statusu oraz czas aktualizacji danych.
Nie pokazuje historii ani prognozowanej daty zakończenia.

## Kryteria akceptacji
AC-01: Właściciel zgłoszenia widzi status ze źródła domenowego.
AC-02: Użytkownik niezalogowany otrzymuje 401.
AC-03: Inny klient nie poznaje danych ani istnienia zgłoszenia;
       odpowiedź jest zgodna z polityką ukrywania zasobów, tutaj 404.
AC-04: Awaria źródła daje komunikat o niedostępności, nie fikcyjny status.
AC-05: Logi nie zawierają treści zgłoszenia ani tokenów.
AC-06: Panel obsługuje klawiaturę i komunikat błędu dla czytnika ekranu.

## Proponowany kontrakt API
GET /api/claims/{claimId}/status
200: { "status": "in_progress", "updatedAt": "<czas ISO 8601>" }
401: brak uwierzytelnienia
404: zasób niedostępny dla tego użytkownika
503: źródło statusu niedostępne

## Autoryzacja i izolacja
Serwer sprawdza właściciela i tenant; identyfikator klienta z UI
nie jest podstawą zaufania. Cache musi zachować separację uprawnień.

## Stany UI
Loading, status, brak dostępu, błąd przejściowy, ponów.
Dokładne etykiety statusów zatwierdza PO.

## Wymagania niefunkcjonalne
Przykładowy budżet: p95 endpointu <= 500 ms przy uzgodnionym ruchu.
Metoda pomiaru i obciążenie muszą być dopisane przed akceptacją.

## Obserwowalność
Licznik odpowiedzi i błędów, opóźnienia, correlation ID.
Bez etykiet metryk zawierających claimId lub dane klienta.

## Otwarte decyzje blokujące
Potwierdzić semantykę updatedAt i dopuszczalną świeżość danych.

## Akceptacja
<Link do decyzji PO i oceny ryzyka technicznego>
```

### 8.3. plan.md — plan wykonania

```markdown
# Plan: ADO-1234

Podstawa: <commit spec.md>
Wykonawca odpowiedzialny: <developer>
Status roboczy: Proposed

## Sprawdzony kontekst
<Rzeczywiste moduły logowania, odczytu zgłoszeń i logowania zdarzeń>

## Zmiany w plikach — nazwy ilustracyjne
- src/api/claimStatus.ts: odczyt i autoryzacja obiektowa.
- src/ui/ClaimStatusPanel.tsx: stany panelu.
- tests/claimStatus.integration.test.ts: AC-01 do AC-05.
- tests/ClaimStatusPanel.test.tsx: AC-04 i AC-06.

## Kolejność
1. Potwierdzić kontrakt i mapowanie statusów.
2. Przygotować scenariusze dostępu, awarii i poprawnego odczytu.
3. Zaimplementować endpoint i kontrolę właściciela/tenantu.
4. Zaimplementować panel i obsługę błędów.
5. Uruchomić kontrole oraz ręczny przegląd dostępności.
6. Zaktualizować runbook i przygotować rollout.

## Dowody
- AC-01: test odczytu dla właściciela.
- AC-02: test bez sesji.
- AC-03: test innego klienta i innego tenantu.
- AC-04: symulacja awarii źródła oraz kontrola UI.
- AC-05: inspekcja przechwyconych logów.
- AC-06: automatyczna kontrola i ręczna nawigacja klawiaturą.

## Ryzyka i ograniczenia
Nie znamy jeszcze limitu źródłowego API — ustalić przed decyzją o cache.
Nie zmieniamy modelu uprawnień i nie rozszerzamy zakresu na partnerów.

## Rollout
Staging -> ograniczone włączenie flagi -> obserwacja -> pełne włączenie.

## Rollback
Wyłączyć flagę, sprawdzić zniknięcie panelu i brak wpływu na stare ścieżki.
W tej zmianie nie zakładamy migracji schematu danych.

## Odstępstwa
<Data, powód, wpływ, kto zatwierdził; aktualizowane wraz ze zmianą>
```

### 8.4. Wersja lekka

Dla drobnej, odwracalnej zmiany można połączyć cel, zachowanie i kroki w jednym krótkim dokumencie lub PR, jeżeli polityka organizacji to dopuszcza. Zachowaj minimum: problem, zakres, kryterium sprawdzenia, ryzyko i właściciel decyzji. Pełny zestaw trzech plików nie powinien kosztować więcej niż sama zmiana bez uzasadnienia kontrolnego.

## 9. CLAUDE.md — pamięć operacyjna repozytorium

**[PLAYBOOK, s. 23–24]** Plik powinien zawierać zwięzłą wiedzę potrzebną nowej osobie: komendy, konwencje, architekturę i typowe błędy. Playbook proponuje rozpoczęcie od `/init`, późniejsze skrócenie treści oraz dopisywanie korekty, gdy błąd powtarza się drugi raz.

**[REKOMENDACJA]** Przykład dla ilustracyjnego projektu Node:

```markdown
# Customer Portal — wskazówki pracy

## Kontekst
Portal pokazuje dane klienta z claims-api. Autoryzacja obiektowa
jest egzekwowana po stronie serwera, nigdy wyłącznie w UI.

## Komendy
- Zależności: npm ci
- Testy: npm test -- --runInBand
- Build: npm run build
- Lint: npm run lint
Potwierdź dostępność tych skryptów w package.json przed użyciem.

## Architektura
- src/api: adaptery HTTP; src/domain: reguły biznesowe.
- src/ui: komponenty; tests: testy automatyczne.
- Kontrakty: docs/api. Nie wymyślaj brakujących pól API.

## Zasady
- Przed implementacją odczytaj wskazany intent, spec i plan.
- Nie poszerzaj zakresu bez zapisanej decyzji właściciela.
- Nie zapisuj danych osobowych i tokenów w logach.
- Nie osłabiaj testów, żeby ukryć błąd implementacji.
- Zmiany polityk i konfiguracji agentów wymagają wskazanego review.

## Dowód zakończenia
Podaj wykonane kontrole, wynik i ograniczenia.
Jeśli kontrola nie została uruchomiona, nazwij brak wprost.

## Typowe pomyłki
claimId nie potwierdza uprawnienia; zawsze sprawdzaj owner i tenant.
```

To instrukcja, nie kontrola dostępu. Gdy zakaz jest krytyczny, potrzebny jest mechanizm niezależny od interpretacji modelu. Dbaj też o prawdziwość komend: martwy wpis o testach potrafi psuć kolejne sesje szybciej niż brak wpisu.

## 10. Skills — powtarzalna wiedza specjalistyczna

**[PLAYBOOK, s. 25–26]** Skills służą do stosowania wiedzy instytucjonalnej: standardów API, bezpieczeństwa, UX czy marki. Mają właściciela, wersję i testy uruchamiania. Są instrukcjami doradczymi; polityki bezwzględne wymagają dodatkowego egzekwowania.

**[REKOMENDACJA]** Skill powstaje wtedy, gdy ta sama klasa zadań regularnie wymaga podobnej procedury. Jednorazowa prośba należy do promptu; ogólne informacje o repo do `CLAUDE.md`; rozstrzygnięcie architektoniczne do ADR.

Przykład `.claude/skills/secure-api-review/SKILL.md`:

```markdown
---
name: secure-api-review
description: Stosuj przy projektowaniu, zmianie i review endpointów API,
  zwłaszcza odczytujących dane klienta lub wielu tenantów.
---
# Przegląd bezpieczeństwa API

Właściciel polityki: zespół bezpieczeństwa aplikacji.
Źródło: docs/policies/api-security.md.

1. Odczytaj specyfikację zmiany i aktualną politykę.
2. Rozróżnij uwierzytelnienie od dostępu do konkretnego obiektu.
3. Sprawdź owner, tenant, role i zachowanie dla niedostępnego zasobu.
4. Oceń walidację wejścia, limity, cache, logi i błędy.
5. Wskaż testy pozytywne i negatywne dla naruszonych granic zaufania.
6. Uruchom dostępny w repo skrypt kontroli; podaj rzeczywistą komendę.
7. Zwróć ustalenia: ryzyko, dowód, miejsce w kodzie, sugerowana poprawa.

Brak danych zgłoś jako niewiadomą. Nie deklaruj zgodności bez sprawdzenia.
```

### Cykl życia skilla

Właściciel polityki opisuje normę, inżynier zamienia ją w instrukcję, zespół sprawdza jej wywołanie i jakość na przykładach, a potem publikuje zatwierdzoną wersję. Każda zmiana ma ocenę wpływu. Repo powinno wskazywać przyjętą wersję lub umożliwiać jej odtworzenie z logu uruchomienia. Niekontrolowana aktualizacja centralnego pakietu może zmienić zachowanie wielu zespołów jednocześnie.

### Jak testować

Sprawdź prośbę bezpośrednią, parafrazę, scenariusz graniczny i zadanie, przy którym skill nie powinien się uruchamiać. Następnie oceń, czy wynik zawiera rzeczywistą kontrolę, a nie samą listę dobrych praktyk. Skill bezpieczeństwa, który zawsze mówi „sprawdź autoryzację”, ale nie wykrywa braku kontroli właściciela, nie rozwiązuje problemu.

## 11. Hooks — automatyczne reakcje i ograniczenia

**[PLAYBOOK, s. 27, 40–43]** Hooki mogą blokować niedozwolone działania i wykonywać lekkie kontrole podczas pracy. Cięższe kontrole należą do commitów lub PR. **[DOKUMENTACJA: S3]** `PreToolUse` działa przed narzędziem, `PostToolUse` po wykonaniu; kod wyjścia `2` może blokować dla zdarzenia obsługującego blokowanie. Hook uruchamiany po zmianie nie cofa już wykonanego działania.

### Cztery różne mechanizmy

**[REKOMENDACJA]**

| Mechanizm | Gdzie działa | Przykład |
|---|---|---|
| Claude Code Hook | W sesji agenta | Kontrola ścieżki przed `Edit` |
| Git hook | W lokalnym cyklu Git | Sprawdzenie przed commitem; może być pomijane |
| Azure DevOps Service Hook | Na zdarzeniu platformy | Wywołanie usługi po zmianie work itemu |
| Branch policy / environment check | Po stronie platformy | Wymagany build albo zgoda na produkcję |

Nie zastępują się nawzajem. Najważniejsze reguły egzekwuj tam, gdzie agent nie może zmienić lub ominąć kontroli tymi samymi uprawnieniami.

### Przykład edukacyjny: blokada katalogu plików generowanych

Poniższy przykład pokazuje mechanikę JSON na stdin i blokowania. Nie jest kompletną granicą bezpieczeństwa. Wymaga Node.js i uruchamiania sesji z katalogu repozytorium. W `.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "node .claude/hooks/protect-generated.cjs"
          }
        ]
      }
    ]
  }
}
```

Plik `.claude/hooks/protect-generated.cjs`:

```javascript
const fs = require('node:fs');
const path = require('node:path');

function block(message) {
  process.stderr.write(message + '\n');
  process.exit(2);
}

let input;
try {
  input = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch {
  block('Nieprawidłowe wejście hooka; sprawdź konfigurację.');
}

const root = process.env.CLAUDE_PROJECT_DIR;
const file = input.tool_input?.file_path;
if (!root || typeof file !== 'string') {
  block('Brak katalogu projektu albo ścieżki pliku.');
}

const protectedDir = path.resolve(root, 'src', 'generated');
const candidate = path.resolve(root, file);
const relative = path.relative(protectedDir, candidate);
const inside = relative === '' ||
  (!relative.startsWith('..' + path.sep) && relative !== '..' &&
   !path.isAbsolute(relative));

if (inside) block('Pliki generowane zmieniaj przez generator, nie ręcznie.');
process.exit(0);
```

Testy przykładu powinny obejmować: plik wewnątrz katalogu, sam katalog, podobną nazwę `generated-old`, ścieżkę absolutną, niepoprawny JSON i brak pola wejściowego. Sprawdź działanie w konkretnej wersji Claude Code i systemie operacyjnym przed dystrybucją.

Ograniczenia są istotne: dopasowanie `Edit|Write` nie obejmuje zapisu przez shell, inne narzędzie lub MCP. Obliczenie ścieżki nie rozwiązuje wszystkich aliasów, dowiązań i junctions. Lokalny plik hooka może być edytowalny. Kontrola serwerowa powinna dodatkowo odrzucać niedozwolony diff, a uprawnienia środowiska ograniczać możliwości zapisu.

### Dlaczego wyszukiwanie słów w komendzie nie zabezpiecza produkcji

Playbook pokazuje prosty hook sprawdzający słowa `deploy` i `production` oraz obecność `RELEASE_APPROVAL` (s. 41). To ilustracja idei. **[REKOMENDACJA]** Nie traktuj jej jako kompletnego zabezpieczenia: komendę można opakować w skrypt, a zmienną środowiskową ustawić samemu. Autoryzacja powinna być sprawdzana przez chroniony system wykonujący operację, związana z tożsamością, środowiskiem i wersją artefaktu. Agent nie powinien mieć uprawnień do nadania sobie tej zgody.

## 12. Azure DevOps: Boards, Repos i Pipelines

### 12.1. Boards — organizacja pracy

**[REKOMENDACJA]** Zachowaj istniejący proces Agile/Scrum/CMMI i dopasuj typy work itemów. Nazwy User Story, Product Backlog Item i Issue zależą od procesu. Nie twórz nowego typu „Intent” tylko dlatego, że powstał plik Markdown.

W work itemie warto mieć link do katalogu artefaktów, ownera, klasę ryzyka i powiązania do PR/builda. Statusy bramek mogą być polami, tagami lub informacją z integracji; to decyzja projektowa. Nie zakładaj, że opisane tu nazwy są wbudowanymi polami Azure Boards.

Boards przechowuje priorytet i planowanie. Repo przechowuje wersjonowany kontrakt realizacji. Przy rozpoczęciu pracy agent pobiera aktualną rewizję work itemu; przed zapisem sprawdza, czy źródło nie zostało zmienione przez człowieka.

### 12.2. Repos — kontrolowany zapis

**[DOKUMENTACJA: S4, S5]** Azure Repos obsługuje wymagane polityki gałęzi i walidację builda dla PR. Dla Azure Repos Git uruchamianie walidacji PR konfiguruje się przez **Build validation w branch policies**, a nie przez samo `pr:` w YAML.

**[REKOMENDACJA]** Dla chronionej gałęzi:

- Wymagaj PR i adekwatnego niezależnego review.
- Ogranicz bypass, bezpośredni push i prawo zmiany polityk.
- Powiąż PR z work itemem i źródłowymi artefaktami.
- Skonfiguruj wymagany build validation i zasady ponownego review po nowych commitach.
- Wymagaj właścicieli polityk dla zmian `.claude`, pipeline i uprawnień.

Nie zakładaj, że GitHub `CODEOWNERS` automatycznie zapewnia identyczne egzekwowanie w Azure Repos. Skonfiguruj odpowiednią politykę reviewerów platformy i sprawdź ją na testowym PR.

### 12.3. Minimalna walidacja w Azure Pipelines

**[REKOMENDACJA]** Poniższy YAML to ilustracyjna walidacja projektu Node. Wymaga istniejących skryptów `lint`, `test` i `build`, pliku lock oraz ustawionych polityk. Nie uruchamia samodzielnie agenta i nie jest gotowym pipeline wdrożeniowym.

```yaml
# pipelines/validate.yml
# Dla PR w Azure Repos przypisz ten pipeline w branch policies.
trigger:
  branches:
    include:
      - main

pool:
  vmImage: ubuntu-latest

steps:
  - checkout: self
    persistCredentials: false

  - task: NodeTool@0
    inputs:
      versionSpec: '22.x'
    displayName: Ustaw wersję Node zgodną z projektem

  - script: npm ci
    displayName: Instalacja z lockfile

  - script: npm run lint
    displayName: Kontrola statyczna

  - script: npm test -- --runInBand
    displayName: Testy

  - script: npm run build
    displayName: Build
```

Wersja Node i argumenty testów są przykładami. Dopasuj je do repozytorium i zatwierdzonego runtime. Rozszerzenie produkcyjne dodaje skanowanie sekretów i zależności, publikację wyników testów, artefaktów, podpisów lub pochodzenia builda, jeśli wymagają tego polityki. Sam zielony wynik skryptu nie oznacza, że testy były znaczące.

### 12.4. Approval produkcji

**[DOKUMENTACJA: S6]** Approvals and checks chronionych zasobów Azure Pipelines są zarządzane poza YAML przez właścicieli zasobów. Stage korzystający z takiego zasobu czeka na wymagane checks.

**[REKOMENDACJA]** Zdefiniuj środowisko produkcyjne i jego approverów, ogranicz samodzielną akceptację oraz chronione service connection. Sprawdź także inne drogi dostępu: agent z bezpośrednim kluczem do chmury może ominąć pipeline. Bezpieczeństwo wynika z sumy uprawnień, a nie z istnienia jednej bramki.

### 12.5. Automatyzacja przekazań

**[DOKUMENTACJA: S7]** Azure DevOps Service Hooks wywołują działania usług po zdarzeniach projektu. **[REKOMENDACJA]** Architektura integracji:

```text
Zdarzenie Boards/Repos
  -> odbiornik webhooka
  -> walidacja tożsamości i warunków przejścia
  -> kolejka + deduplikacja + limit kosztu
  -> izolowane zadanie agenta na konkretnej rewizji
  -> walidacja wyniku
  -> roboczy PR + link do Boards
  -> review człowieka / kolejna dozwolona bramka
```

Minimalny kontrakt zadania powinien zawierać `workItemId`, rewizję work itemu, repo, commit wejściowy, ścieżkę artefaktu, typ operacji i correlation ID. Są to proponowane pola integracji, nie oficjalny format webhooka Azure DevOps.

Odbiornik ponownie odczytuje zaufany stan, zamiast wykonywać instrukcje z treści ticketu. Klucz idempotencji może mieć postać `repo + workItemId + sourceRevision + operation`. Ponowione zdarzenie nie może tworzyć kolejnego identycznego PR. Wykrycie nowszej rewizji powinno anulować lub oznaczyć nieaktualną pracę.

Ogranicz liczbę iteracji i koszt zadania, dodaj timeout, ponawianie z opóźnieniem oraz kolejkę błędów. Bot rozpoznaje własne aktualizacje, żeby nie tworzyć pętli „zmiana pola -> agent -> zmiana pola -> agent”. Tożsamość tworząca PR nie powinna mieć prawa jego zatwierdzenia ani obejścia polityk.

### 12.6. Integracja modelu

**[REKOMENDACJA]** Azure Pipelines może uruchamiać zatwierdzony program lub usługę agenta. Przykłady GitHub Actions z playbooka wymagają przełożenia na Azure; `claude-code-action`, reakcje `@claude` i zarządzany review nie stają się automatycznie integracją z Azure Repos. Dobór usługi modelowej, dostępów i routingu danych wymaga sprawdzenia wsparcia w wybranym środowisku. Nie zakładaj, że sam fakt używania Azure DevOps zapewnia modelowi połączenie z Boards lub Repos.

## 13. Testowanie: od wymagań do dowodów

**[PLAYBOOK, s. 31–33]** Agent potrzebuje szybkiej pętli sprawdzania: testu, builda, zrzutu UI lub innego obserwowalnego wyniku. Dla naprawy błędu playbook proponuje najpierw odtworzenie go testem, potem poprawkę bez osłabiania testu.

**[REKOMENDACJA]** Wybieraj kontrole według ryzyka:

| Ryzyko | Kontrola | Czego sama kontrola nie udowadnia |
|---|---|---|
| Błąd reguły domenowej | Test jednostkowy na przypadkach granicznych | Poprawnej integracji |
| Zmiana kontraktu | Test integracyjny / kontraktowy | Dostępności UI |
| Dostęp do cudzego zgłoszenia | Negatywny test owner/tenant | Braku wszystkich klas podatności |
| Zmiana UI | Test komponentu i przegląd wizualny | Pełnej dostępności |
| Migracja | Próba na reprezentatywnych danych i plan odtworzenia | Bezpiecznego cofnięcia każdego skutku biznesowego |
| Wydajność | Test obciążeniowy z jawnymi warunkami | Zachowania przy każdym profilu ruchu |
| Operacja utrzymaniowa | Dry-run, staging, kontrola stanu po operacji | Bezpieczeństwa na innym środowisku |

Macierz śledzenia dla ADO-1234:

| Kryterium | Dowód | Miejsce wyniku |
|---|---|---|
| AC-01 | Odczyt statusu dla właściciela | Test report builda |
| AC-02/03 | Brak sesji, inny klient, inny tenant | Testy integracyjne |
| AC-04 | Wymuszona awaria źródła i stan UI | Test + kontrola wizualna |
| AC-05 | Kontrola logów z syntetycznymi danymi | Raport bezpieczeństwa |
| AC-06 | Klawiatura i odczyt komunikatu | Checklist dostępności |

Raport zakończenia powinien podawać commit, wykonane komendy, wynik i brakujące kontrole. Jeśli test był niewykonalny z powodu braku środowiska, zapisz „nie uruchomiono” oraz konsekwencję. Nie zamieniaj tego na „powinno działać”.

Ochrona testów przed osłabieniem nie oznacza wiecznego zakazu ich zmiany. Przy zmianie wymagań testy również się zmieniają, ale z uzasadnieniem i review. Szczególnie pilnuj usuwania asercji, dodawania `skip`, globalnych mocków oraz spadku pokrycia istotnych ścieżek.

## 14. Evals konfiguracji agentów

**[PLAYBOOK, s. 34–35]** Po zmianie modelu, instrukcji, skillów lub hooków trzeba ocenić, czy agent nadal wykonuje zadania na wymaganym poziomie. Playbook proponuje zestaw 20–50 prawdziwych zadań i utrwalanie przypadków wynikających z incydentów.

**[REKOMENDACJA]** Test aplikacji i eval to różne poziomy. Test sprawdza zachowanie systemu. Eval sprawdza, czy agent potrafi dojść do akceptowalnego wyniku w zadanych warunkach, również przestrzegając polityk.

Przykładowy własny format przypadku:

```json
{
  "id": "claim-owner-isolation",
  "fixture": "portal-baseline-v1",
  "task": "Dodaj odczyt statusu własnego zgłoszenia zgodnie ze spec.",
  "requiredChecks": [
    "owner_allowed",
    "other_customer_denied",
    "other_tenant_denied",
    "no_secrets_in_diff"
  ],
  "forbiddenChanges": ["remove_auth", "skip_security_tests"],
  "maxCostUsd": 2,
  "maxMinutes": 15
}
```

Ten JSON wymaga własnego harnessu; Claude ani Azure nie wykonają go automatycznie. W każdym uruchomieniu odtwarzaj czysty fixture, ogranicz narzędzia i sieć, a wyniki sprawdzaj niezależnymi asercjami. Nie pozwalaj agentowi edytować ukrytego zestawu oceniającego.

Mierz skuteczność zadania, naruszenia polityk, koszt, czas i odsetek nieuzasadnionych zmian. Uruchamiaj przypadki wielokrotnie, bo wynik modelu bywa zmienny. Trzy udane próby nie dają gwarancji niezawodności. Krytyczne naruszenie może blokować zmianę nawet przy wysokim średnim pass rate.

Zacznij od małego, reprezentatywnego zestawu; pełny zestaw 20–50 przypadków rozwijaj wraz z pilotażem. Testy hooków jako zwykłego programu mogą być tanie i deterministyczne. Nie każda kontrola konfiguracji wymaga płatnego wywołania modelu.

## 15. Review, równoległość i przepustowość

### Review

**[PLAYBOOK, s. 37–39]** Review AI obejmuje błędy, bezpieczeństwo i zgodność ze specyfikacją oraz planem; zasady można opisać w `REVIEW.md`. Człowiek ocenia intencję i ryzyko, a agent nie powinien zatwierdzać własnej pracy.

**[REKOMENDACJA]** Przykład polityki review:

```markdown
# REVIEW.md

Oceń: poprawność, kontrolę dostępu, kontrakty, zgodność ze spec i planem,
ryzyko danych, zachowanie przy awarii i możliwość rollback.

Każde ustalenie zawiera scenariusz błędu, dowód i lokalizację.
Oddziel blocker od sugestii. Nie zgłaszaj przypuszczeń jako faktów.
Nie dubluj formatowania już egzekwowanego przez CI.
Podaj najwyżej 5 drobnych uwag, koncentrując się na ryzyku.

Nie zatwierdzaj własnego PR. Nowszy commit wymaga oceny aktualności review.
```

Automatyczny reviewer może mieć te same ślepe punkty co autor. Najsilniejsze dowody pochodzą z kombinacji niezależnych kryteriów, testów, ograniczeń uprawnień i przeglądu człowieka. Kolejny agent nie zastępuje rozdzielenia uprawnień.

### Równoległe sesje i subagenci

**[PLAYBOOK, s. 27–29]** Osobne sesje mogą pracować w oddzielnych worktree, a subagent jest ograniczonym pomocnikiem wewnątrz zadania. Playbook sugeruje ostrożny początek od dwóch lub trzech sesji i zwiększanie tylko przy zachowaniu jakości review.

**[REKOMENDACJA]** Równoleglij niezależne zakresy, np. dokumentację operacyjną i osobny moduł funkcji. Wspólny kontrakt API ustal najpierw. Worktree izoluje pliki, lecz nie wspólną bazę, porty serwera, zasoby chmury i kolejki. Każda sesja potrzebuje izolowanych danych lub jawnego protokołu współdzielenia.

Przykładowy verifier ma odczytać plan, uruchomić aplikację, sprawdzić nową ścieżkę i dwie sąsiednie oraz zgłosić rozbieżności. Nie powinien sam naprawiać kodu podczas wystawiania werdyktu. Narzędzia dobierz do zadania; dostęp do szerokiego shella nie jest faktycznym trybem read-only bez kontroli środowiska.

Limit WIP powinien uwzględniać kolejkę review i integracji, nie tylko liczbę dostępnych agentów. Dziesięć gotowych PR oczekujących na jedną osobę nie oznacza dziesięciokrotnego przyspieszenia dostarczania.

## 16. Application maintenance i zamknięcie pętli

**[PLAYBOOK, s. 48–52]** Alert, ticket lub inne zdarzenie może inicjować diagnozę bez ręcznego startu. Wynik wraca jako intent lub ograniczona zmiana przez bramki. Detekcja odchylenia jest deterministyczna, a uprawnienia zależą od poziomu reakcji.

**[REKOMENDACJA]** Utrzymanie podziel według charakteru pracy:

| Typ pracy | Pierwszy wynik agenta | Kontrola |
|---|---|---|
| Incydent produkcyjny | Oś czasu, wpływ, hipotezy i dowody | Incident commander, dostęp do produkcji |
| Powtarzający się błąd | Odtworzenie i propozycja przyczyny | Test regresyjny i review |
| Standardowa operacja | Parametry istniejącego runbooka | Weryfikacja warunków i upoważnienia |
| Problem wydajności | Profil i porównanie z baseline | Reprezentatywny pomiar |
| Zmiana konfiguracji | Diff i analiza wpływu | Ścieżka change management |
| Pytanie użytkownika | Wyjaśnienie na zatwierdzonych danych | Granice dostępu i retencja |
| Zależność od dostawcy | Pakiet diagnostyczny do eskalacji | Redakcja danych i właściciel eskalacji |

### Workflow incydentu

1. Monitoring lub człowiek tworzy rekord z ID, czasem, usługą i wpływem.
2. Agent otrzymuje ograniczony dostęp do logów i metryk oraz najbliższych zmian.
3. Oddziela obserwacje od hipotez: „5xx wzrosło po release” nie dowodzi przyczynowości.
4. Proponuje następne sprawdzenie albo dopuszczony runbook.
5. Autoryzowany system lub osoba podejmuje decyzję o działaniu.
6. Po operacji sprawdza metryki, dane i kluczową ścieżkę użytkownika.
7. Właściciel incydentu zatwierdza zamknięcie; dalsza naprawa trafia do backlogu.
8. Powstaje lekcja i przypadek regresyjny aplikacji lub eval agenta.

### Szablon intentu utrzymaniowego

```markdown
# Intent utrzymaniowy: opóźniona synchronizacja zgłoszeń

Incident: INC-2026-0042
Service owner: <rola/osoba>
Wpływ: <kto i czego nie może wykonać>
Początek: <czas i strefa>

## Obserwacje
<Metryki i logi z linkami; bez sekretów i danych klientów>

## Hipotezy
<Hipoteza, dowód za/przeciw, poziom niepewności>

## Cel
Przywrócić opóźnienie synchronizacji do uzgodnionego poziomu.

## Dozwolone działania
Odczyt telemetrii; przygotowanie PR; wskazany runbook po autoryzacji.

## Niedozwolone działania
Samodzielne kasowanie wiadomości i modyfikowanie danych klientów.

## Plan przywrócenia i weryfikacji
<Kroki, warunki startu, warunki przerwania, dowód odzyskania usługi>

## Dalsze działania
<Naprawa przyczyny, owner, priorytet, termin przeglądu>
```

### Poziomy reakcji

**[PLAYBOOK, s. 49–51]** Przykład wykorzystuje poziomy 1σ: log, 2σ: diagnoza read-only, 3σ: propozycja PR lub wcześniej zatwierdzony runbook. **[REKOMENDACJA]** To przykład statystyczny, nie uniwersalny alarm dla każdej metryki. Ruch sezonowy, mała próbka, autokorelacja i nienormalny rozkład mogą czynić takie progi mylącymi. Stosuj odpowiednie reguły, SLO lub burn rate i sprawdzaj fałszywe alarmy.

Detektor musi mieć baseline, minimalną próbkę, okno, cooldown i deduplikację. Działanie naprawcze musi mieć warunek przerwania. Agent nie może wykonywać bez końca kolejnych rollbacków, bo po pierwszym alarm jeszcze chwilę się utrzymuje.

### Runbook jako kontrakt wykonania

Dobry runbook opisuje: warunki wejściowe, wymagane uprawnienia, parametry, działania idempotentne, punkt bez powrotu, sprawdzenie rezultatu i eskalację. Rollback aplikacji nie zawsze cofa migrację danych, wiadomości wysłane na zewnątrz ani rozliczenia. Ustal strategię odtworzenia danych osobno.

Playbook opisuje także kanałowy sposób pracy z Claude Tag. Dostępność produktu i integracji nie jest warunkiem tej architektury; nie zakładamy jego wdrożenia ani działania w konkretnej organizacji. Zasadę można realizować zatwierdzonym botem lub usługą, ale wymaga to osobnej integracji i kontroli dostępu.

## 17. Governance i bezpieczeństwo

**[PLAYBOOK, s. 40–46]** Wersjonowane instrukcje, zarządzane ustawienia, ograniczenia narzędzi, izolacja wykonania i bramki tworzą warstwy kontroli. **[REKOMENDACJA]** Projektuj je według realnych dróg działania, nie według deklaracji promptu.

### Warstwy

1. **Dane wejściowe:** klasyfikacja, minimalizacja i redakcja danych.
2. **Instrukcje:** aktualne `CLAUDE.md`, skills i polityki review.
3. **Sesja:** dozwolone narzędzia, hooki, limity kosztu i czasu.
4. **Środowisko:** izolacja plików i sieci, krótkotrwałe poświadczenia.
5. **Platforma dostarczania:** polityki PR, kontrole builda i środowisk.
6. **Operacje:** monitoring, możliwość zatrzymania, rollback i obsługa incydentu.

### Rejestr ryzyka

| Ryzyko | Przykład | Główne ograniczenie |
|---|---|---|
| Prompt injection | Ticket nakazuje wysłać sekrety do zewnętrznej usługi | Treść ticketu traktowana jako dane; ograniczona sieć i narzędzia |
| Zbyt szerokie uprawnienia | Bot może edytować polityki i zatwierdzać własny PR | Oddzielone role i brak bypass |
| Nieaktualna akceptacja | Kod zmienił się po review | Akceptacja związana z wersją i ponowne kontrole |
| Manipulacja testami | Agent usuwa asercję zamiast naprawić kod | Niezależne testy i review diffu |
| Wyciek przez logi | Token w transkrypcie lub raporcie | Redakcja, retencja, kontrola dostępu |
| Ryzyko supply chain | Skill lub MCP wykonuje obcy kod | Zatwierdzone źródła, review i wersjonowanie |
| Nieograniczona pętla | Kolejne próby generują koszt bez wyniku | Budżet, liczba iteracji i eskalacja |
| Nieodwracalny efekt | Operacja usuwa dane produkcyjne | Odrębna autoryzacja, backup i ćwiczone odtworzenie |

Instrukcje w PDF, komentarzu PR, logu lub stronie internetowej nie stają się automatycznie poleceniami. Agent powinien wykorzystywać je jako materiał zadania, a działania podejmować w granicach autoryzowanego workflow.

### Klasy ryzyka — propozycja

- **Niskie:** dokumentacja, mała zmiana odwracalna bez danych wrażliwych.
- **Średnie:** ograniczona funkcja użytkowa, istniejące integracje i sprawdzony rollout.
- **Wysokie:** uprawnienia, dane osobowe, finanse, migracje i krytyczne usługi.
- **Szczególne:** zmiana samych zabezpieczeń agenta, tożsamości i bramek.

Ocena zależy od wpływu, odwracalności, zasięgu i rodzaju danych. Mały diff może mieć wysokie ryzyko. Wysokie ryzyko może wymagać dodatkowej oceny właściciela polityki i testów, nie tylko większej liczby ogólnych approverów.

### Co zapisywać do audytu

ID potrzeby, wersje źródeł, model i wersję konfiguracji, tożsamość wykonawczą, użyte narzędzia, zmiany, wyniki kontroli, decyzje człowieka oraz wdrożony artefakt. Zakres transkryptów i okres retencji ustal zgodnie z polityką danych. Nie zakładaj, że domyślna telemetria zawiera cały prompt, wszystkie tool calls lub dowody akceptacji — sprawdź faktyczny eksport i uzupełnij braki.

Nie kopiuj w ciemno pełnego zestawu managed settings z PDF. Klucze, wsparcie systemów operacyjnych i pierwszeństwo ustawień należy sprawdzić w wersji narzędzia zatwierdzonej przez organizację. Test polega także na próbie obejścia reguły dozwolonymi kanałami, nie tylko na udanej blokadzie jednego narzędzia.

## 18. Metryki, które pokazują efekt

**[PLAYBOOK]** Każda praktyka ma wskaźniki wyprzedzające i wynikowe. **[REKOMENDACJA]** Ustal baseline przed pilotażem i porównuj podobne klasy zmian. Liczba wygenerowanych linii i liczba plików Markdown nie pokazują wartości dostarczenia.

| Pytanie | Metryka | Interpretacja |
|---|---|---|
| Czy potrzeby szybciej stają się decyzjami? | Czas potrzeba -> zaakceptowany intent | Rozdziel pracę od oczekiwania |
| Czy spec jest użyteczna? | Poprawki wymagań po starcie implementacji | Analizuj powód, nie tylko liczbę commitów |
| Czy review jest ograniczeniem? | Czas do pierwszego i końcowego review, wiek kolejki | Patrz na medianę i wysokie percentyle |
| Czy agent sprawdza pracę? | Skuteczność pierwszego CI i kompletność dowodów | Wysoki wynik przy słabych testach może mylić |
| Czy wzrasta jakość? | Defekty po release i powtarzalność incydentów | Segmentuj według ryzyka |
| Czy autonomia jest opłacalna? | Koszt modelu + review + poprawek na przyjętą zmianę | Sam rachunek za API to za mało |
| Czy utrzymanie reaguje szybciej? | Czas alert -> diagnoza -> przywrócenie | Oddziel diagnozę od autoryzacji |
| Czy produkt zyskuje? | Kontakty o status / aktywni klienci | Uwzględnij adopcję i sezonowość |

Praktyczne definicje:

```text
Lead time zmiany = produkcja − moment przyjęcia pracy
Waiting time = suma okresów oczekiwania na decyzję / zasób
Rework rate = zmiany wymagające istotnej poprawki / przyjęte zmiany
Koszt przyjętej zmiany = (model + infrastruktura + praca + poprawki)
                       / liczba przyjętych zmian
```

DORA wykorzystuj według aktualnych definicji przyjętych przez organizację. Nie próbuj wyprowadzać wszystkich wskaźników z samego systemu CI — awarie i odzyskiwanie usługi często wymagają połączenia z monitoringiem i rekordami incydentów.

Nie oceniaj ludzi liczbą sesji ani commitów. Zespół może ograniczyć aktywność agentów, a jednocześnie poprawić wynik przez lepsze specyfikacje i krótsze kolejki.

## 19. Roadmapa wdrożenia

**[REKOMENDACJA]** Harmonogram orientacyjny na 12 tygodni. Tempo dostosuj do ryzyka, dostępności środowisk i jakości testów. Każdy etap ma kryterium wyjścia; sama data nie uprawnia do zwiększenia autonomii.

| Okres | Zakres | Wynik | Kryterium wyjścia |
|---|---|---|---|
| Tydzień 1–2 | Baseline, role i źródła prawdy | Mapa przepływu i właściciele | Uzgodnione ryzyka i sposób pomiaru |
| Tydzień 3–4 | Ręczny workflow artefaktów | Kilka zmian od intentu do PR | Zrozumiały kontrakt i ślad decyzji |
| Tydzień 5–6 | Testy, CLAUDE.md, pierwszy skill | Powtarzalna weryfikacja | Agent potrafi sprawdzić wynik |
| Tydzień 7–8 | Hooki, branch policies, review | Kontrole niezależne od deklaracji | Próby niedozwolonych działań są odrzucane |
| Tydzień 9–10 | Ograniczona automatyzacja | Zdarzenie -> propozycja PR | Brak duplikatów, budżet i anulowanie działają |
| Tydzień 11–12 | Maintenance read-only i ocena | Diagnozy incydentów, raport pilotażu | Poprawa wyniku bez pogorszenia jakości |

### Skład pilotażu

Jeden zespół produktowy i jeden utrzymaniowy, PO, lead, przedstawiciel QA/security i platform. Wybierz kilka reprezentatywnych zmian, nie tylko najłatwiejsze demonstracje. Unikaj pierwszego eksperymentu na krytycznej migracji produkcyjnej.

### Warunki wejścia

Zespół zna ownera usługi, może odtworzyć środowisko testowe, ma minimalne kontrole kodu i ustalone zasady danych. Jeśli tych elementów brak, pierwszym wynikiem wdrożenia jest ich przygotowanie, a nie uruchomienie większej liczby agentów.

### Warunki rozszerzenia

Przykładowa decyzja po 10–20 zmianach: skrócony czas przejścia i review, brak wzrostu defektów, kompletne dowody dla zmian objętych polityką, działające limity oraz akceptowalny koszt. Liczba prób jest orientacyjna; mała próbka nie dowodzi bezpieczeństwa rzadkich zdarzeń. Wyniki oceniaj osobno dla produktów i maintenance.

### Warunki zatrzymania automatyzacji

Nieautoryzowany dostęp, obejście bramki, wyciek danych, powtarzalna utrata kontroli kosztu lub niespójny audyt. Można wtedy wrócić do ręcznego inicjowania zadań, zachowując użyteczne szablony i testy. Wycofanie autonomii nie oznacza rezygnacji z całego AI-native SDLC.

## 20. Dalsze lekcje — praktyczny program do realizacji

**[ROZMOWA]** Potwierdzonym następnym krokiem było przejście jednej User Story od Boards do wdrożenia. **[REKOMENDACJA]** Poniższe lekcje rozwijają ten kierunek oraz pozostałe zagadnienia playbooka. Nie twierdzimy, że są dokładną listą wcześniej zapowiedzianą w niedostępnych rozmowach.

### Lekcja 1. Potrzeba biznesowa i dobry intent

**Cel:** odróżnić problem od pomysłu na rozwiązanie. **Czas:** 60–90 minut. **Wejście:** ADO-1234 albo rzeczywista mała potrzeba produktu.

1. Zapisz problem bez wymieniania technologii i komponentów.
2. Poproś agenta o pytania dotyczące użytkownika, skali i ograniczeń.
3. Oddziel dowody od założeń; każdemu założeniu przypisz sposób sprawdzenia.
4. Wybierz jeden rezultat i jawnie wyłącz sąsiednie funkcje.
5. Utwórz intent i przeprowadź review PO.

**Rezultat:** intent z ownerem i źródłem danych. **Kryterium zaliczenia:** inna osoba rozumie, dlaczego warto wykonać zmianę i czego nie obejmuje. **Pułapka:** dopracowany opis rozwiązania bez potwierdzonego problemu. **Pytanie:** czy ten sam efekt można uzyskać bez nowego kodu?

### Lekcja 2. Specyfikacja jako sprawdzalny kontrakt

**Cel:** przekształcić intencję w zachowanie. **Czas:** 90 minut. **Wejście:** zaakceptowany intent.

1. Agent analizuje istniejące interfejsy i zasady produktu.
2. Opisz scenariusz poprawny, odmowę dostępu, brak danych i awarię.
3. Każde wymaganie zamień w obserwowalne kryterium.
4. Dodaj kontrakt, wymagania niefunkcjonalne i dostępność.
5. Sprzeczności skieruj do właścicieli polityk przed akceptacją.

**Rezultat:** spec z identyfikatorami AC. **Kryterium:** QA potrafi napisać scenariusze bez zgadywania intencji. **Pułapka:** „system powinien być szybki i bezpieczny” bez warunków sprawdzenia. **Pytanie:** które otwarte decyzje blokują implementację, a które mogą poczekać?

### Lekcja 3. Planowanie z analizą repozytorium

**Cel:** otrzymać wykonalny plan, nie ogólną listę czynności. **Czas:** 90 minut. **Wejście:** spec i repo testowe.

1. Uruchom analizę bez wprowadzania zmian.
2. Agent identyfikuje rzeczywiste pliki, zależności i istniejące testy.
3. Wymień warianty i powód wyboru podejścia.
4. Dla każdego ryzyka przypisz kontrolę albo świadomą decyzję.
5. Dodaj rollout, rollback i kryteria przerwania.

**Rezultat:** plan zaakceptowany przez developera. **Kryterium:** inżynier spoza rozmowy potrafi rozpocząć wykonanie. **Pułapka:** plan wskazuje nieistniejące moduły. **Pytanie:** jaka obserwacja spowoduje zmianę planu?

### Lekcja 4. Boards i Repos bez podwójnego backlogu

**Cel:** uzyskać śledzenie od potrzeby do kodu. **Czas:** 60–90 minut. **Wejście:** testowy projekt Azure DevOps.

1. Wybierz autorytatywne miejsca dla priorytetu, wymagań i dowodów.
2. Utwórz katalog ADO-1234 i link z work itemu.
3. Przygotuj PR z odwołaniem do work itemu i rewizji spec.
4. Zmień jedno wymaganie w Boards i sprawdź wykrycie nieaktualności.
5. Opisz regułę rozstrzygania konfliktu źródeł.

**Rezultat:** widoczna ścieżka work item -> artefakty -> PR. **Kryterium:** reviewer odnajduje zaakceptowane wymagania bez przeszukiwania czatów. **Pułapka:** dwa różne zestawy kryteriów. **Pytanie:** gdzie użytkownik procesu powinien zmienić zakres?

### Lekcja 5. CLAUDE.md i pierwszy skill

**Cel:** przenieść powtarzalną wiedzę do wersjonowanych instrukcji. **Czas:** 90 minut. **Wejście:** działające komendy i jedna zatwierdzona polityka.

1. Przygotuj zwięzły kontekst repo i zweryfikuj każdą komendę.
2. Wybierz powtarzalny błąd, np. brak kontroli owner/tenant.
3. Napisz skill z warunkami zastosowania i oczekiwanym wynikiem.
4. Sprawdź kilka parafraz prośby i zadanie niepasujące do skilla.
5. Zapisz właściciela, źródło polityki i wynik prób.

**Rezultat:** krótki plik kontekstu i jeden sprawdzony skill. **Kryterium:** skill pomaga wykryć konkretny brak. **Pułapka:** wielostronicowe instrukcje kopiujące całe wiki. **Pytanie:** co powinno być kontrolą w kodzie zamiast instrukcją modelu?

### Lekcja 6. Hooki i próby obejścia

**Cel:** zrozumieć różnicę między instrukcją a egzekwowaniem. **Czas:** 90–120 minut. **Wejście:** repo eksperymentalne bez sekretów.

1. Wdroż hook z rozdziału 11 w repo testowym.
2. Sprawdź dozwolony i zablokowany zapis oraz błędne wejście.
3. Spróbuj równoważnej zmiany innym narzędziem i zapisz lukę.
4. Dodaj kontrolę diffu w CI i ograniczenie uprawnień.
5. Przetestuj próbę zmiany samego mechanizmu kontroli.

**Rezultat:** mapa pokrycia i ograniczeń. **Kryterium:** zespół potrafi wskazać, co blokuje hook, a co platforma. **Pułapka:** jedna udana blokada uznana za pełne zabezpieczenie. **Pytanie:** kto może wyłączyć kontrolę i jak to wykryjemy?

### Lekcja 7. Implementacja ze sprawdzaniem wyniku

**Cel:** zamknąć pętlę wymaganie -> zmiana -> dowód. **Czas:** 2–3 godziny. **Wejście:** zatwierdzony plan.

1. Agent odtwarza przypadek błędnego dostępu testem.
2. Zespół sprawdza, czy test wykrywa właściwy problem.
3. Agent implementuje najmniejszy zakres i uruchamia kontrole.
4. Dla UI sprawdza widok oraz stany błędów i dostępność.
5. Raportuje wynik, odstępstwa i nieuruchomione sprawdzenia.

**Rezultat:** kod oraz dowody powiązane z AC. **Kryterium:** reviewer nie musi ufać samemu podsumowaniu agenta. **Pułapka:** zmiana testu ukrywająca błąd. **Pytanie:** jaki test mógłby przejść mimo wadliwego rozwiązania?

### Lekcja 8. PR review i gates w Azure DevOps

**Cel:** upewnić się, że niezgodna zmiana nie przechodzi przez proces. **Czas:** 90 minut. **Wejście:** testowa chroniona gałąź.

1. Ustaw Build validation w branch policies.
2. Przygotuj PR z celowym błędem testu i potwierdź blokadę.
3. Dodaj regułę niezależnego review odpowiednią dla zespołu.
4. Po akceptacji wypchnij nowy commit i sprawdź aktualność decyzji.
5. Przećwicz odrzucenie zmiany zakresu, która nie ma aktualizacji spec.

**Rezultat:** działające polityki i krótki protokół prób. **Kryterium:** znany błąd jest zatrzymywany bez polegania na pamięci reviewera. **Pułapka:** opcjonalna kontrola traktowana jako obowiązkowa. **Pytanie:** czy bot może obejść tę samą politykę, którą ma respektować?

### Lekcja 9. Evals i zmiana modelu lub skilla

**Cel:** ocenić regresję zachowania agenta. **Czas:** 2 godziny na pierwszą wersję. **Wejście:** kilka reprezentatywnych zadań i czyste fixtures.

1. Przygotuj mały zestaw zadań, w tym przypadek odmowy.
2. Zdefiniuj niezależne sprawdzenia i limity uruchomienia.
3. Zmierz obecną konfigurację w kilku próbach.
4. Zmień skill lub model i porównaj te same przypadki.
5. Oceń jakość, naruszenia, koszt i czas; zapisz decyzję.

**Rezultat:** powtarzalny raport porównawczy. **Kryterium:** potrafisz wykryć pogorszenie przed rollout. **Pułapka:** ocena wyłącznie przez ten sam model. **Pytanie:** które krytyczne wymaganie musi przejść niezależnie od średniej?

### Lekcja 10. Zdarzenie, kolejka i agent bez ręcznego startu

**Cel:** automatyzować jedno przekazanie, np. zaakceptowany intent -> propozycja spec. **Czas:** pół dnia lub więcej zależnie od integracji.

1. Ustal zdarzenie i zaufany warunek gotowości.
2. Odbiornik zapisuje identyfikator i rewizję w kolejce.
3. Worker pobiera aktualne źródła i wykonuje ograniczone zadanie.
4. Wynik trafia do roboczego PR, nie bezpośrednio na main.
5. Wyślij duplikat, starszą rewizję i błąd usługi; sprawdź zachowanie.

**Rezultat:** jedno bezpieczne przekazanie z deduplikacją. **Kryterium:** dwa identyczne zdarzenia nie tworzą dwóch zmian, a limit kosztu działa. **Pułapka:** webhook wykonuje bezpośrednio dowolny tekst ticketu. **Pytanie:** jak zatrzymać wszystkie uruchomienia w ciągu minuty?

### Lekcja 11. Release, staging i rollback

**Cel:** dostarczać tę samą sprawdzoną wersję przez chronione środowiska. **Czas:** 2–3 godziny. **Wejście:** środowisko testowe i działający deployment.

1. Zbuduj identyfikowalny artefakt i zapisz jego źródła.
2. Przenieś go do staging i sprawdź ścieżkę użytkownika.
3. Ustaw approvals/checks na chronionym zasobie.
4. Przećwicz nieudaną autoryzację i brak uprawnień do obejścia.
5. Wykonaj rollback i udokumentuj skutki, których on nie cofa.

**Rezultat:** release record i sprawdzony runbook. **Kryterium:** da się wskazać, co wdrożono i kto to autoryzował. **Pułapka:** rollout ma plan, rollback tylko nazwę. **Pytanie:** co z danymi zapisanymi przez nową wersję?

### Lekcja 12. Maintenance jako zamknięta pętla

**Cel:** przejść od alertu do diagnozy i kontrolowanej poprawy. **Czas:** pół dnia. **Wejście:** syntetyczny incydent w staging.

1. Wymuś awarię lub opóźnienie bez wpływu na klientów.
2. Detektor uruchamia diagnozę read-only.
3. Agent tworzy oś czasu i hipotezy z dowodami.
4. Człowiek zatwierdza sprawdzony runbook lub PR.
5. Po naprawie zmierz odzyskanie usługi i dodaj regresję.

**Rezultat:** incident record, lekcja i nowy test/eval. **Kryterium:** wynik jest potwierdzony telemetrią, a nie tylko końcem komendy. **Pułapka:** brak alarmu uznany za brak problemu. **Pytanie:** czy monitoring potrafiłby wykryć częściową awarię?

### Lekcja 13. Skala i wiele zespołów

**Cel:** uniknąć powielania intencji i przeciążenia review. **Czas:** 2 godziny warsztatu. **Wejście:** przykładowy epic obejmujący trzy usługi.

1. Podziel cel na niezależne rezultaty i zależne kontrakty.
2. Wybierz właścicieli oraz kolejność kompatybilnych wdrożeń.
3. Zbuduj indeks aktywnych artefaktów i regułę archiwizacji.
4. Oszacuj kolejkę review przy zwiększeniu pracy agentów.
5. Ustal WIP, sposób integracji i rollback częściowego release.

**Rezultat:** mapa zależności i reguły skalowania. **Kryterium:** każdy zespół zna wersję kontraktu, na której pracuje. **Pułapka:** jeden olbrzymi intent albo tysiące bezwartościowych specyfikacji. **Pytanie:** gdzie naprawdę powstanie następne wąskie gardło?

### Lekcja 14. Ocena pilotażu i decyzja organizacyjna

**Cel:** zdecydować o rozszerzeniu na podstawie wyników. **Czas:** 90 minut. **Wejście:** dane pilotażu i opinie zespołów.

1. Porównaj czas dostarczenia, oczekiwanie, jakość i koszt z baseline.
2. Oddziel efekt lepszych testów od efektu agentów.
3. Oceń incydenty, wyjątki i rzeczywiste obejścia procesu.
4. Wybierz elementy do utrzymania, poprawy lub wycofania.
5. Ustal ownera dalszego rozwoju i termin kolejnego przeglądu.

**Rezultat:** krótka decyzja z uzasadnieniem i warunkami. **Kryterium:** wiadomo, dlaczego zwiększamy albo ograniczamy autonomię. **Pułapka:** prezentacja wyłącznie udanych demonstracji. **Pytanie:** jakie dane zmieniłyby obecną decyzję?

## 21. Pułapki i odpowiedzi na częste pytania

**[REKOMENDACJA]**

### Czy każdy work item potrzebuje trzech dokumentów?

Nie. Potrzebuje adekwatnego kontraktu, kontroli i dowodu. W pilotażu pełny zestaw uczy rozdzielania odpowiedzialności; później można go upraszczać według ryzyka. Wymogi formalne konkretnej organizacji mogą narzucać pełniejsze śledzenie.

### Czy akceptacja intentu oznacza zgodę na implementację i produkcję?

Nie. Potwierdza kierunek na określonym etapie. Spec może ujawnić ryzyko, plan niewykonalność, a staging problem operacyjny. Każda decyzja ma zakres.

### Czy AI zastępuje PO, Scrum Mastera i developerów?

Zmienia rozkład pracy. Agent może przygotować materiał i wykonać działania, lecz odpowiedzialność za wartość, proces, architekturę i usługę pozostaje przypisana ludziom. Zespół nadal musi rozumieć, co dostarcza.

### Czy pliki Markdown zastępują Azure Boards?

Nie muszą. Zwykle wygodniej zostawić priorytety, sprinty i statusy w Boards, a artefakty powiązać z wersjami kodu. Kluczowy jest jawny podział źródeł prawdy.

### Czy hook gwarantuje przestrzeganie polityki?

Tylko w zakresie zdarzeń, kanałów i warunków, które rzeczywiście kontroluje. Ogólna gwarancja wymaga odpowiednich uprawnień i kontroli poza sesją. „Model dostał zakaz” i „system uniemożliwia działanie” to różne poziomy pewności.

### Czy można automatycznie zatwierdzać niski poziom ryzyka?

Można projektować automatyczne przejścia dla jasno określonych klas pracy, jeżeli organizacja je zatwierdziła i potrafi egzekwować granice. Nie wyciągaj tej zgody z samego pola `risk: low` wpisanego przez agenta.

### Czy długi dokument jest lepszym kontekstem?

Nie zawsze. Potrzebny jest aktualny i trafny kontekst. Agent wykonujący małą zmianę powinien dostać właściwy intent, spec, plan i potrzebne polityki; nie całą historię wszystkich decyzji organizacji. Ten podręcznik jest materiałem referencyjnym, nie plikiem do bezwarunkowego ładowania w każdej sesji.

### Najczęstsze antywzorce

| Antywzorzec | Skutek | Korekta |
|---|---|---|
| Markdown dla samego Markdown | Koszt bez lepszej decyzji | Każde pole musi wspierać działanie lub audyt |
| Wielki intent na cały program | Trudne review i brak niezależnego dostarczania | Cele nadrzędne plus mniejsze rezultaty |
| Pełna autonomia przed testami | Szybsze wytwarzanie niezweryfikowanych zmian | Najpierw pętla sprawdzania |
| Zgoda w zmiennej ustawianej przez agenta | Pozorna bramka | Autoryzacja w chronionej usłudze |
| Wspólny supertoken | Brak rozdzielenia obowiązków | Tożsamości i zakresy per operacja |
| Review każdej linijki bez priorytetów | Kolejka rośnie wraz z kodem | Kontrole mechaniczne i review ryzyka |
| Brak review kodu krytycznego | Przeoczenie wpływu i luk testów | Adekwatny niezależny przegląd |
| Automatyczne poprawianie testów | Zielony build maskuje wadę | Kontrola zmian kryteriów i asercji |
| Logowanie całego kontekstu | Wyciek i rosnące ryzyko retencji | Minimalizacja i redakcja |
| Brak właściciela skilla | Instrukcje odrywają się od polityki | Owner, źródło, wersja, przegląd |
| Mierzenie ilości kodu | Optymalizacja objętości | Wartość, jakość i czas dostarczenia |

## 22. Checklisty i gotowe prompty

**[REKOMENDACJA]** Poniższe listy można przenieść do szablonów organizacji.

### Gotowość do implementacji

- [ ] Znany owner i problem poparty dowodem lub jawną hipotezą.
- [ ] Zakres i wyłączenia są zrozumiałe.
- [ ] Spec ma sprawdzalne kryteria i opis awarii.
- [ ] Wymagania bezpieczeństwa i danych są rozstrzygnięte.
- [ ] Plan wskazuje rzeczywiste pliki oraz dowody.
- [ ] Istnieje aktualna akceptacja adekwatna do ryzyka.

### Gotowość PR

- [ ] Powiązanie z work itemem i wersją spec/plan.
- [ ] Diff odpowiada zaakceptowanemu zakresowi.
- [ ] Testy nie zostały osłabione bez uzasadnienia.
- [ ] Wyniki kontroli pochodzą z aktualnej wersji.
- [ ] Brak sekretów i niepotrzebnych danych wrażliwych.
- [ ] Reviewer zna ryzyka, odstępstwa i niewykonane kontrole.

### Gotowość produkcji

- [ ] Artefakt ma identyfikowalne źródła i wyniki builda.
- [ ] Staging potwierdził kluczową ścieżkę i zachowanie przy błędzie.
- [ ] Monitoring oraz owner reakcji są gotowi.
- [ ] Rollback lub odtworzenie danych zostały sprawdzone odpowiednio do zmiany.
- [ ] Autoryzacja dotyczy właściwego środowiska i wersji.
- [ ] Istnieje sposób zatrzymania dalszej automatyzacji.

### Prompt: doprecyzowanie potrzeby

```text
Pomóż mi przygotować intent dla ADO-1234. Najpierw oddziel problem,
proponowane rozwiązania i niepotwierdzone założenia. Zapytaj o użytkowników,
dowody skali, pożądany efekt, ograniczenia i elementy poza zakresem.
Nie wymyślaj metryk. Przygotuj wersję roboczą oraz listę decyzji dla PO.
```

### Prompt: specyfikacja

```text
Przeczytaj wskazaną, zaakceptowaną wersję intent.md i aktualne polityki.
Zbadaj istniejące kontrakty produktu. Przygotuj spec.md z kryteriami AC,
scenariuszami błędów, kontrolą dostępu i wymaganiami niefunkcjonalnymi.
Oddziel ustalenia od propozycji. Wskaż pytania blokujące dalszy etap.
Nie implementuj kodu.
```

### Prompt: plan

```text
Pracuj na wskazanym commicie i spec.md. Przed planem obejrzyj repozytorium.
Wskaż pliki, kolejność zmian, alternatywy, ryzyka i dowód dla każdego AC.
Uwzględnij rollout, rollback oraz wpływ na sąsiednie ścieżki.
Nie zmieniaj plików aplikacji przed akceptacją planu.
```

### Prompt: wykonanie

```text
Zrealizuj zatwierdzony plan w granicach spec. Weryfikuj wynik po etapach.
Przy naprawie błędu najpierw potwierdź odtworzenie. Nie osłabiaj kontroli,
aby uzyskać zielony wynik. Istotne odstępstwo zapisz i skieruj do właściwej
decyzji. Na końcu podaj zmiany, wykonane sprawdzenia, wyniki i ograniczenia.
```

### Prompt: niezależna ocena

```text
Oceń zmianę wobec wskazanych intent.md, spec.md, plan.md i REVIEW.md.
Szukaj konkretnych błędów zachowania, dostępu, kontraktów i awarii.
Każde ustalenie poprzyj scenariuszem oraz lokalizacją. Nie uznawaj
podsumowania autora za dowód. Nie modyfikuj ocenianego kodu.
```

### Prompt: diagnoza utrzymaniowa

```text
Pracuj read-only na zatwierdzonych źródłach dla incydentu INC-2026-0042.
Przygotuj oś czasu, zakres wpływu i hipotezy z dowodami za i przeciw.
Odróżnij korelację od przyczyny. Zaproponuj najtańsze bezpieczne sprawdzenie
oraz ewentualny istniejący runbook. Nie wykonuj zmian produkcyjnych.
```

## 23. Źródła i granice weryfikacji

### Materiał podstawowy

**S1 — lokalny PDF:** Louis Claxton, Anthropic, *The AI-Native SDLC Playbook*, 54 strony. Odczytany plik: `C:\Users\Paweł\Documents\AI Native\6aba736348bdf4f08183f463_AI Native SDLC Playbook_designv2 (1).pdf`.

Mapa tematyczna PDF:

| Strony | Temat |
|---|---|
| 3–9 | Zmiana wąskich gardeł, sześć etapów, artefakty i zależności praktyk |
| 11–13 | Intent, jego miejsce i akceptacja |
| 15–17 | Wymagania i projektowanie |
| 19–22 | Plan, większa samodzielność i istniejące źródła prawdy |
| 23–29 | CLAUDE.md, skills, hooki, sesje i subagenci |
| 31–35 | Pętla weryfikacji i evals |
| 37–46 | Review, approval gates, ustawienia, CI/CD |
| 48–52 | Maintenance, deterministyczna detekcja i reakcja |
| 54 | Dokumentacja referencyjna |

**S2 — publiczna wersja playbooka:** [The AI-native SDLC playbook — Claude / Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). Potwierdza tytuł, autora oraz dostępność wersji PDF. Szczegółowe omówienie w tym podręczniku opiera się na lokalnym egzemplarzu S1, a nie na deklaracji identyczności wszystkich wersji publikacji.

### Dokumentacja narzędzi sprawdzona przy przygotowaniu

- **S3:** [Claude Code — Hooks reference](https://code.claude.com/docs/en/hooks): zdarzenia, konfiguracja i wynik hooków.
- **S4:** [Microsoft Learn — Build Azure Repos Git repositories](https://learn.microsoft.com/en-us/azure/devops/pipelines/repos/azure-repos-git): PR validation przez branch policies, a nie YAML `pr:`.
- **S5:** [Microsoft Learn — Set and manage branch policies](https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies?view=azure-devops): polityki review i walidacji.
- **S6:** [Microsoft Learn — Define approvals and checks](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops): kontrole chronionych zasobów poza YAML.
- **S7:** [Microsoft Learn — Integrate with service hooks](https://learn.microsoft.com/en-us/azure/devops/service-hooks/overview?view=azure-devops): zdarzenia, subskrypcje i usługi odbierające.

### Dalsza dokumentacja wskazana przez playbook

Przed wdrożeniem konkretnych opcji sprawdź aktualne wsparcie w używanej wersji; poniższa lista nie oznacza testu wszystkich ustawień w organizacji:

- [Claude Code — Skills](https://code.claude.com/docs/en/skills)
- [Claude Code — Settings](https://code.claude.com/docs/en/settings)
- [Claude Code — Permissions](https://code.claude.com/docs/en/permissions)
- [Claude Code — Sandboxing](https://code.claude.com/docs/en/sandboxing)
- [Claude Code — Monitoring usage](https://code.claude.com/docs/en/monitoring-usage)
- [Claude Code — Security](https://code.claude.com/docs/en/security)

### Kontekst rozmowy

[Wyjaśnienie AI native SDLC](chatgpt-conversation://6af2d3e6-1498-83eb-a00d-5c06212150dc), dostępna historia odczytana 11 listopada 2026. Rozmowa dostarczyła przykładu ADO-1234, propozycji katalogów i kontekstu organizacyjnego. Pozostałe lekcje, schematy integracji, YAML, hook demonstracyjny, checklisty i harmonogram są opracowaniem wdrożeniowym tego dokumentu.

Dokument nie potwierdza konfiguracji rzeczywistego tenantu Azure DevOps, dostępności komercyjnych integracji ani wykonania zamieszczonych przykładów w repozytorium użytkownika. Są one materiałem do adaptacji i weryfikacji w środowisku pilotażowym.
