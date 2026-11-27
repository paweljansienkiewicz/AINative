import { caseStudy, websiteIntent } from './case-study.js';

export const stages = [
  {
    id: 'plan', name: 'Plan', label: 'Zrozum potrzebę', icon: 'compass', question: 'Po co w ogóle to robimy?',
    description: 'Zanim przebudujemy stronę, ustalamy, komu ma pomóc i co czytelnik ma zrozumieć. Agent dopytuje o odbiorców, efekt i granice; autor weryfikuje jego interpretację.',
    artifact: 'intent.md', artifactLabel: 'Problem, oczekiwany efekt i granice',
    ai: 'Łączy uwagi autora z istniejącą treścią i dostarczonymi źródłami. Pyta o brakujące informacje i zapisuje szkic intencji.',
    po: 'Jako autor strony opisujesz problem odbiorcy, ustalasz zakres i weryfikujesz szkic. Decydujesz, czy warto realizować tę zmianę.',
    sm: 'Pomagasz zespołowi dopracować proces: kryteria zakończenia artefaktów, odpowiedzialności, przekazania, kontrole i eskalacje. Dbasz o współpracę i tempo; nie jesteś obowiązkowym autorem ani akceptującym intent.',
    gate: 'Autor w roli PO akceptuje konkretną wersję intencji. Agent nie zatwierdza własnych założeń.',
    example: 'Potrzeba: osoba bez wiedzy o AI-Native SDLC ma zrozumieć proces dzięki przykładowi budowy tej strony. Rozpoczynamy od czytelnego etapu Plan.',
    handoff: 'Uzgodniona intencja → projekt zachowania', source: 'Playbook: Plan; przykład tej strony i role: adaptacja edukacyjna',
  },
  {
    id: 'design', name: 'Design', label: 'Ustal zachowanie', icon: 'layers', question: 'Co dokładnie ma robić produkt?',
    description: 'Z intencji wynika projekt doświadczenia czytelnika. Określamy kolejność informacji, interakcje, dostępność i granice działania strony.',
    artifact: 'spec.md', artifactLabel: 'Zachowanie, kryteria i ograniczenia',
    ai: 'Proponuje układ sześciu etapów, treść rozmowy i zachowanie postaci. Zamienia pomysły w kryteria, które da się sprawdzić.',
    po: 'Potwierdzasz, czy język i przykład są zrozumiałe. Akceptujesz wymagania, nie tylko atrakcyjny wygląd.',
    sm: 'Pomagasz uzgodnić jedną wersję treści i zebrać opinię czytelnika, zanim zespół rozbuduje wszystkie etapy.',
    gate: 'Autor ocenia treść i zakres, developer sprawdza wykonalność i dostępność interakcji.',
    example: 'Czytelnik wybiera Plan, poznaje Markdown i widzi szkic intent.md tej strony. Kliknięcie postaci lub Enter pokazuje jej rolę. Przy ograniczeniu ruchu animacja jest wyłączona.',
    handoff: 'Sprawdzalne kryteria → plan realizacji', source: 'Playbook: Design; przykład tej strony: adaptacja edukacyjna',
  },
  {
    id: 'build', name: 'Build', label: 'Zaplanuj i zbuduj', icon: 'code', question: 'Jak bezpiecznie zrealizujemy zmianę?',
    description: 'Developer z agentem sprawdza rzeczywiste pliki projektu i przygotowuje plan zmiany. Dopiero potem powstają treść, interakcje i style.',
    artifact: 'plan.md', artifactLabel: 'Kroki, rzeczywiste pliki i sposób weryfikacji',
    ai: 'Czyta repozytorium, proponuje małe zmiany w widokach i danych, wdraża zaakceptowany plan oraz uruchamia testy.',
    po: 'Oceniasz kolejne wersje strony. Prośba o nowy czat AI jest nową decyzją o zakresie, nie drobnym dodatkiem do ilustracji.',
    sm: 'Pomagasz kończyć i przeglądać małe fragmenty. Jedna dopracowana ścieżka jest lepsza niż wiele nieocenionych wersji.',
    gate: 'Developer ocenia plan techniczny. Autor akceptuje istotne zmiany zakresu.',
    example: 'Kontekst tej strony: src/plan-view.js składa Plan, src/content.js zawiera etapy, a src/styles.css odpowiada za wygląd. Agent zmienia je i dodaje testy, zamiast budować niepotrzebny backend.',
    handoff: 'Implementacja i wyniki kontroli → niezależna ocena', source: 'Playbook: Build; ścieżki plików: bieżący projekt',
  },
  {
    id: 'test', name: 'Test', label: 'Sprawdź dowody', icon: 'check', question: 'Skąd wiemy, że to działa?',
    description: 'Sprawdzamy dwie różne rzeczy: czy strona działa poprawnie i czy pomaga zrozumieć temat. Automatyczny test nie zastąpi rozmowy z początkującym czytelnikiem.',
    artifact: 'Dowody CI', artifactLabel: 'Wyniki kontroli powiązane z wersją kodu',
    ai: 'Uruchamia testy treści, przeglądarki i build. Raportuje wyniki oraz ograniczenia, zamiast deklarować pełną dostępność na podstawie jednego narzędzia.',
    po: 'Oceniasz sens treści. Proponujesz badanie, w którym czytelnik wyjaśni własnymi słowami, czym jest intent i kto go akceptuje.',
    sm: 'Ujawniasz brak review lub opinii odbiorcy. Pilnujesz, żeby liczba zielonych testów nie zastępowała rozmowy o jakości nauki.',
    gate: 'Człowiek przegląda zmianę. Wyniki techniczne i ocena zrozumienia mają osobne dowody.',
    example: 'Playwright sprawdza wybór postaci klawiaturą i brak poziomego przewijania na telefonie. Osobne badanie z czytelnikami ma pokazać, czy potrafią napisać własny intent — tego test UI nie udowodni.',
    handoff: 'Zweryfikowana wersja → kontrolowane wdrożenie', source: 'Playbook: Test; scenariusze badania: propozycja dla tej strony',
  },
  {
    id: 'deploy', name: 'Deploy', label: 'Dostarcz bezpiecznie', icon: 'rocket', question: 'Czy jesteśmy gotowi na publikację?',
    description: 'Przygotowujemy statyczną wersję strony do publikacji. Działający localhost to podgląd na komputerze, nie publiczny serwis.',
    artifact: 'Runbook', artifactLabel: 'Publikacja, sprawdzenie adresu i plan wycofania',
    ai: 'Buduje katalog dist, proponuje instrukcję hostingu i kontrole po publikacji. Nie publikuje strony bez zgody i odpowiedniego dostępu.',
    po: 'Akceptujesz treść, docelowy adres i moment udostępnienia. Potwierdzasz prawa do ilustracji i sposób zbierania opinii.',
    sm: 'Pomagasz wyjaśnić, kto publikuje stronę i co blokuje wydanie. Uzgadniasz sposób zgłaszania problemów.',
    gate: 'Właściciel strony zatwierdza publikację; osoba z dostępem do hostingu wykonuje wdrożenie.',
    example: 'Proponowany przebieg: npm run build → podgląd dist → publikacja na uzgodnionym hostingu → sprawdzenie /#/ai-native, fontów i ilustracji. W razie błędu przywracamy poprzedni pakiet. To instrukcja, nie deklaracja wykonanego wdrożenia.',
    handoff: 'Opublikowana wersja → obserwacja i opinie', source: 'Playbook: Deploy; hosting i publikacja: do uzgodnienia',
  },
  {
    id: 'maintain', name: 'Maintain', label: 'Ucz się z efektów', icon: 'loop', question: 'Czy rozwiązaliśmy właściwy problem?',
    description: 'Wracamy do celu: czy odbiorca rozumie AI-Native SDLC? Zbieramy opinie, aktualizujemy źródła i poprawiamy fragmenty, które nadal są niejasne.',
    artifact: 'Nowy intent', artifactLabel: 'Obserwacje i następna decyzja',
    ai: 'Porządkuje otrzymane opinie i proponuje hipotezy zmian. Nie wymyśla wyników badań ani statystyk użycia.',
    po: 'Oceniasz, czy kolejne zmiany pomagają w nauce. Wybierasz następny problem zamiast automatycznie dodawać funkcje.',
    sm: 'Pomagasz zamienić feedback w małe eksperymenty i domknąć pętlę: potrzeba, zmiana, ocena.',
    gate: 'Autor decyduje o kolejnej iteracji na podstawie rzeczywistych obserwacji.',
    example: 'Rzeczywisty feedback autora: układ informacji jest lepszy, ale przykład powinien dotyczyć tej strony, a postacie wymagają poprawy. To wejście do nowej iteracji. Opinie początkujących czytelników trzeba dopiero zebrać; strona nie ma analityki.',
    handoff: 'Obserwacje → backlog i kolejna intencja ↺', source: 'Playbook: Maintain; feedback autora z rozmowy o tej stronie',
  },
];

export const artifacts = [
  { id: 'intent', file: 'intent.md', tag: 'PO CO', title: 'Intencja tej strony', description: 'Dlaczego tworzymy przewodnik, komu ma pomóc i czego na razie nie budujemy. Ten sam szkic poznajesz w etapie Plan.', owner: 'Autor strony w roli PO', not: 'Nie jest planem implementacji ani całym backlogiem.', sections: [
    { heading: 'Problem', body: caseStudy.problem, note: 'Punktem wyjścia jest uwaga autora. To nie jest jeszcze wynik badania użytkowników.' },
    { heading: 'Oczekiwany efekt', body: caseStudy.outcome, note: 'Celem jest zrozumienie procesu, nie sama publikacja sześciu zakładek.' },
    { heading: 'Zakres i wyłączenia', body: caseStudy.scope, note: caseStudy.excluded },
    { heading: 'Hipoteza sukcesu', body: caseStudy.measure, note: 'Badanie zrozumienia jest propozycją. Nie przedstawiamy go jako przeprowadzonego eksperymentu.' },
  ] },
  { id: 'spec', file: 'spec.md', tag: 'CO', title: 'Jak czytelnik korzysta ze strony', description: 'Propozycja sprawdzalnego zachowania wynikającego z intencji. To przykład edukacyjny, nie zapis formalnie zatwierdzonych wymagań.', owner: 'Autor z developerem i osobą oceniającą UX', not: 'Nie ukrywa nierozstrzygniętych pytań jako gotowych wymagań.', sections: [
    { heading: 'Zachowanie', body: 'Na stronie /#/ai-native czytelnik wybiera jeden z sześciu etapów. Plan wyjaśnia Markdown, pokazuje rozmowę o tej stronie i szkic intent.md.', note: 'Opisujemy doświadczenie odbiorcy, nie listę komponentów frameworka.' },
    { heading: 'Kryteria akceptacji', body: 'AC-01: wybór etapu pokazuje jego treść. AC-02: cztery role w Plan działają myszą i klawiaturą. AC-03: widok 375 px nie wymaga poziomego przewijania. AC-04: preferencja ograniczenia ruchu wyłącza animacje postaci.', note: 'Każde kryterium można sprawdzić. Zrozumienie materiału wymaga dodatkowej oceny z czytelnikiem.' },
    { heading: 'Prywatność i błędy', body: 'Warsztat nie wysyła wpisów do AI. Przy niedostępnym localStorage przewodnik nadal działa, ale nie zapamiętuje postępu. Puste pola formularza blokują pobranie szkicu.', note: 'Bez kont i backendu też trzeba określić zachowanie przy błędach i granice przetwarzania danych.' },
    { heading: 'Otwarte decyzje', body: 'Do uzgodnienia: scenariusz badania zrozumienia, docelowy adres i sposób zbierania opinii.', note: 'Nie dopisujemy automatycznie analityki ani formularza zbierającego dane osobowe.' },
  ] },
  { id: 'plan', file: 'plan.md', tag: 'JAK', title: 'Jak przebudujemy przewodnik', description: 'Przykładowy plan korzysta z rzeczywistych plików tej strony. Dotyczy tej iteracji, a nie hipotetycznego projektu od zera.', owner: 'Developer / technical lead', not: 'Nie jest zgodą na poszerzenie zakresu ani autoryzacją publikacji.', sections: [
    { heading: 'Sprawdzony kontekst', body: 'Vite i JavaScript, bez backendu. src/views.js składa widoki, src/plan-view.js pokazuje Plan, src/content.js przechowuje treść, src/main.js obsługuje zdarzenia, src/styles.css zawiera style.', note: 'To ścieżki obecne w tym projekcie. Po zmianie architektury plan wymaga aktualizacji.' },
    { heading: 'Kolejność prac', body: '1. Uzgodnij intencję. 2. Oprzyj treść i pobierane przykłady na tej stronie. 3. Dodaj licencjonowane portrety i animacje. 4. Sprawdź interakcje, dostępność i build.', note: 'Małe zmiany ułatwiają autorowi ocenę efektu, zanim przebudujemy resztę doświadczenia.' },
    { heading: 'Dowód dla kryteriów', body: 'AC-01/02: test wyboru etapów i ról klawiaturą. AC-03: pomiar szerokości 375/768/1440 px. AC-04: test reduced motion. Dodatkowo kontrola pobieranego intent.md i brak starego przykładu w treści.', note: 'Testy techniczne nie potwierdzają skuteczności edukacyjnej. Tę oceniamy osobno.' },
    { heading: 'Publikacja i wycofanie', body: 'npm run build tworzy dist. Po akceptacji: publikacja na wybranym hostingu. Zachowaj poprzedni pakiet, by móc go przywrócić; sprawdź bezpośredni adres przewodnika i zasoby.', note: 'Nie zakładamy, że hosting, domena lub automatyczny pipeline zostały już skonfigurowane.' },
  ] },
  { id: 'claude', file: 'CLAUDE.md', tag: 'KONTEKST', title: 'Pamięć robocza projektu', description: 'Przykład instrukcji dla narzędzia, które odczytuje CLAUDE.md. Nazwa i sposób ładowania instrukcji zależą od używanego agenta.', owner: 'Zespół techniczny', not: 'Nie jest zabezpieczeniem, magazynem sekretów ani formatem automatycznie czytanym przez każde narzędzie AI.', sections: [
    { heading: 'Kontekst produktu', body: 'Polski przewodnik AI-Native SDLC. Jeden przykład: budowa tej strony. Vite + JavaScript + CSS, routing hash, bez backendu. Postęp jest lokalny.', note: 'To przykład zawartości instrukcji — nie deklaracja, że w repozytorium istnieje aktywny CLAUDE.md.' },
    { heading: 'Sprawdzone komendy', body: 'npm run dev — podgląd; npm test — testy treści; npm run test:e2e — Playwright; npm run build — produkcyjny katalog dist.', note: 'Testy przeglądarkowe domyślnie korzystają z Google Chrome. Konfigurację sprawdź w README.md.' },
    { heading: 'Zasady pracy', body: 'Nie wymyślaj wyników badań. Odróżniaj ustalenia autora od propozycji. Dbaj o klawiaturę, widok mobilny i reduced motion. Nie wysyłaj wpisów warsztatu na zewnątrz.', note: 'Instrukcja pomaga agentowi, ale nie zastępuje testów, uprawnień i review.' },
  ] },
  { id: 'skill', file: 'SKILL.md', tag: 'PRAKTYKA', title: 'Warsztat projektowania interfejsu', description: 'Skill to instrukcje specjalistyczne dla agenta, nie generator gotowych grafik. W tym projekcie dodaliśmy frontend-design z oficjalnego repozytorium Anthropic.', owner: 'Osoba odpowiedzialna za projekt interfejsu', not: 'Nie jest modelem graficznym ani gwarancją dobrego projektu. Poniżej pokazujemy skrót zastosowania, nie oryginalny plik skilla.', sections: [
    { heading: 'Kiedy stosować', body: 'Przy przebudowie strony lub projektowaniu interakcji, np. wizualizacji czterech ról w Plan.', note: 'Pełne instrukcje znajdują się w .agents/skills/frontend-design/SKILL.md; nie są wysyłane do czytelników strony.' },
    { heading: 'Procedura', body: 'Zdefiniuj odbiorcę i kierunek wizualny. Wybierz spójną typografię i ilustracje. Animacją pokaż wybór roli. Oceń zrzuty desktop/mobile i wyłącz ruch zgodnie z preferencją użytkownika.', note: 'Skill wspiera decyzje projektowe. Portrety pochodzą z osobnej kolekcji ilustracji i mają własną licencję.' },
    { heading: 'Oczekiwany wynik', body: 'Działający, czytelny interfejs oceniony w przeglądarce. Licencje grafik, dostępność i sens treści pozostają odpowiedzialnością zespołu.', note: 'Nie pobieraj i nie uruchamiaj skryptów nieznanego skilla bez sprawdzenia ich zawartości.' },
  ] },
  { id: 'evidence', file: 'Dowody CI', tag: 'WERYFIKACJA', title: 'Co faktycznie sprawdziliśmy', description: 'Szablon raportu dla tej strony. Te kontrole można uruchomić lokalnie lub w CI; przykład nie dowodzi istnienia skonfigurowanego pipeline.', owner: 'Developer / reviewer', not: 'Zielony build nie dowodzi zrozumienia treści, pełnej dostępności ani publikacji strony.', sections: [
    { heading: 'Identyfikacja', body: 'Zmiana: przewodnik oparty na tej stronie. Wersja: [identyfikator sprawdzonego kodu]. Uruchomienie: [data, środowisko, link do raportu].', note: 'Uzupełnij rzeczywiste dane. Ten szablon nie jest raportem z wykonanego testu.' },
    { heading: 'Wykonane kontrole', body: 'npm test, Playwright, automatyczne reguły axe i npm run build. Dla każdej kontroli: wynik, zakres i wskazanie raportu.', note: 'Zapisz również testy, które nie przeszły. Nie zastępuj dowodów zdaniem „wygląda dobrze”.' },
    { heading: 'Ograniczenia', body: 'Do osobnej oceny: zrozumienie przez początkujących, pełny audyt dostępności i zachowanie po publikacji na docelowym hostingu.', note: 'Testy lokalne nie potwierdzają tych rzeczy automatycznie.' },
  ] },
];

export const scenarios = [
  { id: 'story', title: 'Jedna mała funkcja', subtitle: 'Czytelny etap Plan', icon: 'file', relation: '1 cel → 1 intent → 1 lub kilka zmian', level: 'Przykład tej strony', text: 'PO i interesariusze doprecyzowują potrzebę z agentem: początkujący ma rozumieć powstawanie intentu. Z zaakceptowanego intent.md agent może wygenerować propozycję elementów backlogu, np. wyjaśnienie Markdown, rozmowę i role. Ludzie sprawdzają ich zgodność z intencją; PO ustala priorytety, a zespół doprecyzowuje realizację.', nodes: ['Potrzeba · Zrozumiały etap Plan', 'intent.md → spec.md → plan.md', 'Zmiana strony → testy → opinia czytelnika'], tip: 'Backlog może wizualizować zakres, zależności i postęp pracy wynikającej z intencji. Generowanie nie oznacza akceptacji i nie uruchamia się samo po zapisaniu pliku. Uzgodnij źródło prawdy, by dokumenty i zadania nie stały się sprzeczne.' },
  { id: 'epic', title: 'Większa inicjatywa', subtitle: 'Cały przewodnik AI-Native SDLC', icon: 'layers', relation: '1 cel nadrzędny → mniejsze, ocenialne rezultaty', level: 'Dziel po wartości', text: 'Najpierw czytelnik rozumie Plan. Następnie przechodzi przez pozostałe etapy i ćwiczy własną intencję. Każda iteracja powinna dać się pokazać odbiorcy i ocenić, nie tylko dodać warstwę techniczną.', nodes: ['Cel · Zrozumiały przewodnik', 'Iteracje: Plan | reszta procesu | ćwiczenie', 'Osobne kryteria i opinie czytelników'], tip: 'Nie przepisuj całej strony w ciemno. Pierwsza ocena Plan może zmienić sposób przedstawienia kolejnych etapów.' },
  { id: 'tiny', title: 'Drobna poprawka', subtitle: 'Literówka w nazwie etapu', icon: 'edit', relation: 'Mała zmiana → krótki opis i sprawdzenie', level: 'Dokumentacja proporcjonalna do ryzyka', text: 'Poprawienie nazwy Maintain nie wymaga kompletu dokumentów. W opisie zmiany zapisz cel i sposób kontroli widoku. Nie upraszczaj tak samo zmiany, która zaczęłaby wysyłać dane formularza na serwer.', nodes: ['Zadanie · Popraw nazwę etapu', 'Krótki opis celu i sprawdzenia', 'Review → kontrola widoku → publikacja'], tip: 'Mały diff nie zawsze oznacza małe ryzyko. Oceniaj skutki, nie liczbę zmienionych znaków.' },
  { id: 'scale', title: 'Duży backlog', subtitle: 'Pomysły na rozwój tej strony', icon: 'grid', relation: 'Lista pomysłów ≠ gotowe specyfikacje', level: 'Rozwijaj kontekst wtedy, gdy jest potrzebny', text: 'Wersja angielska, nowe ćwiczenia i kolejne materiały mogą pozostać krótkimi propozycjami. Rozwijamy tylko wybraną potrzebę. To przykłady przyszłych opcji, nie zatwierdzona roadmapa strony.', nodes: ['Pomysły · Wartość i priorytety', 'Wybrana potrzeba → rozmowa i dokumenty', 'Zrealizowane → efekt i następna decyzja'], tip: 'Nie dawaj agentowi całej listy pomysłów jako polecenia implementacji. Jasno wskaż, co robimy teraz i czego nie robimy.' },
];

export const questions = [
  { question: 'Agent proponuje dodać czat AI do tej strony. W intencji jest poza zakresem. Co robisz?', answers: ['Pozwalam — AI zrobi to szybko.', 'Kieruję propozycję do decyzji PO, bez automatycznego rozszerzania pracy.', 'Proszę Scrum Mastera o zatwierdzenie implementacji.'], correct: 1, explanation: 'Czat zmienia zakres, koszty i sposób przetwarzania danych. Autor strony w roli PO ocenia potrzebę; agent nie dodaje go samodzielnie.' },
  { question: 'Testy strony są zielone. Czy to dowodzi, że początkujący rozumie intent.md?', answers: ['Tak, jeśli pipeline jest obowiązkowy.', 'Nie. Potrzebujemy też oceny zachowania i obserwacji efektu edukacyjnego.', 'Tak, jeśli kod i testy napisały różne agenty.'], correct: 1, explanation: 'Test potwierdzi, że opis się otwiera. Nie potwierdzi, że czytelnik umie zastosować wiedzę. Potrzebujemy osobnego sprawdzenia zrozumienia.' },
  { question: 'Agent przygotował wiele zmian strony, ale nikt nie zdążył ich przejrzeć. Co zrobi SM / delivery lead?', answers: ['Zwiększy liczbę agentów kodujących.', 'Wprowadzi osobny sprint testów.', 'Ujawni kolejkę review, ograniczy WIP i pomoże zespołowi odblokować przepływ.'], correct: 2, explanation: 'Warto skończyć i ocenić jedną ścieżkę Plan, zanim powstanie kilka nieprzejrzanych wersji reszty przewodnika.' },
  { question: 'Kto ocenia, czy plan.md dla tej strony pasuje do istniejącego projektu Vite?', answers: ['Developer lub właściwy inżynier / technical lead.', 'Wyłącznie PO, bo odpowiada za backlog.', 'Ten sam agent, który napisał plan — bez udziału człowieka.'], correct: 0, explanation: 'Developer sprawdza techniczne założenia. Autor ocenia cel i treść, a agent dostarcza propozycję i dowody z repozytorium.' },
  { question: 'Zapisaliśmy intent.md tej strony. Czy to samo uruchamia implementację?', answers: ['Tak, nazwa pliku jest standardowym wyzwalaczem.', 'Tylko jeśli wpiszemy w nim Status: Approved.', 'Nie. Potrzebny jest prompt lub jawnie skonfigurowana integracja i warunki przejścia.'], correct: 2, explanation: 'Szkic jest dokumentem, nie poleceniem wykonania. Człowiek musi ocenić jego wersję, a dalsza praca wymaga jawnego uruchomienia.' },
];

export function artifactMarkdown(artifact) {
  if (artifact.id === 'intent') return `${websiteIntent}\nŹródło: przykład edukacyjny oparty na potrzebach tej strony.\n`;
  return `# ${artifact.file} — przykład edukacyjny: przewodnik AI-Native SDLC\n\nWłaściciel: ${artifact.owner}\nStatus: przykład do adaptacji, nie zatwierdzony dokument\n\n${artifact.sections.map(s => `## ${s.heading}\n${s.body}`).join('\n\n')}\n\nŹródło: autorska adaptacja na podstawie KnowledgeAINative.md i projektu tej strony.\n`;
}
