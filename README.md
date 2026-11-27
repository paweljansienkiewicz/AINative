# Paweł Jan Sienkiewicz — interaktywne materiały o way of working

Strona osobista i przewodnik **AI-Native SDLC** dla Product Ownerów i Scrum Masterów. Język: polski. Wersja wizualna 3 realizuje wybrany mockup **Editorial / acid**: mineralne tło, typografia Arial / Helvetica, limonkowy akcent i otwarty układ bez kart. Na desktopie kroki procesu są po lewej, a szczegóły po prawej. Temat wizualny: `src/editorial.css`. Kierunek i historyczne odniesienia opisano w `docs/DESIGN.md`.

## Uruchomienie

Wymagany Node.js 20.19+ lub 22.12+ (sprawdzone na Node 24).

```bash
npm install
npm run dev
```

- Strona główna (AI-Native SDLC): http://127.0.0.1:5173/
- Przewodnik: http://127.0.0.1:5173/#/ai-native
- O mnie: http://127.0.0.1:5173/#/o-mnie

## Uproszczona mapa procesu — klikalne klocki

Sześć etapów Plan / Design / Build / Test / Deploy / Maintain zawiera po trzy klikalne części procesu. Szczegóły pokazują uczestników, wkład AI i człowieka, rezultat, warunki dalszej pracy i przykład budowy tej strony. Pierwszy poziom nie eksponuje formalnych bramek; kontrole zależą od ryzyka i zasad zespołu. To uproszczona autorska adaptacja `AI Native SDLC WoW.pdf`, nie deklaracja wdrożonego procesu.

Treści i etykiety nowych klocków znajdują się w `src/process-blocks.js`, oddzielnie od renderowania. Stabilne identyfikatory ułatwiają przyszłe dodanie języka angielskiego, ale pełny system wielojęzyczny nie jest jeszcze wdrożony. Pozostałe widoki nadal zawierają polskie teksty. Każdy klocek Plan pokazuje własny, stale rozwinięty fragment przykładu. Nie wyświetlamy już całego rozdziału pod każdym wyborem. Nagłówek zawiera tylko AI-Native SDLC i O mnie; usunięto metrykę opracowania, przycisk startu, postęp modułów i przyciski oznaczania jako poznane. Informacja o podstawie opracowania pozostaje na dole.

Testy: `tests/e2e/process-blocks.spec.js` — 18 klocków, klawiatura, reset po zmianie etapu, szerokości 375 / 768 / 1440 i automatyczne kontrole dostępności. `tests/e2e/typography.spec.js` sprawdza teksty co najmniej 16 px, wyrównanie opisów i nagłówków w sąsiednich kolumnach (CSS subgrid), role oraz brak poziomego przewijania przy 375 / 768 / 900 / 1440 px, także po zawinięciu długiego nagłówka.

## Przykład przewodni — budowa tej strony

Plan prowadzi przez trzy osobne fragmenty przykładu: źródła i początek rozmowy → doprecyzowanie potrzeby → szkic intentu i decyzję PO. Markdown pojawia się dopiero w „Zapisz intencję”. Wkład PO oraz SM / Delivery Leada jest stale widoczny przy każdym kroku; cztery klikalne postacie są opcjonalnym pogłębieniem. Zapis szkicu jest oddzielony od jego przyjęcia do Design, a nieblokujące pytania mogą przejść dalej. Usunięto globalny przełącznik perspektywy. Całe szkolenie — sześć etapów, artefakty, scenariusze i quiz — korzysta teraz z przykładu budowy tej strony. Wszystkie etapy mają wspólny układ klocków; dodatkowa rozbudowana opowieść i wybór czterech ról dotyczą na razie Plan. Artefakty i Backlog są dostępne z odnośników przy odpowiednich klockach oraz z „Biblioteki materiałów” na dole przewodnika, nie nad początkiem procesu. Otwarcie materiału zapamiętuje etap, klocek, fokus i pozycję przewijania. Przycisk „Wróć” odtwarza to miejsce również po przejrzeniu innych dokumentów. Testy: `tests/e2e/resources.spec.js`.

Treść Plan zweryfikowano z aktualnym artykułem Anthropic (sekcja Plan): https://claude.com/resources/articles/the-ai-native-sdlc-playbook. Podstawy Markdown: https://commonmark.org/help/. Dialog, szczegółowy podział ról i przykład są adaptacją edukacyjną. Nie zweryfikowano ponownie numerów stron PDF ani wszystkich pozostałych etapów.

Wspólne dane i pobierany szkic: `src/case-study.js`. Treści kroków, rozmowy i role: `src/plan-content.js`. Widok: `src/plan-view.js`. Portrety Lorelei / Lisa Wischofsky (CC0), z czterema kształtami twarzy i pogodniejszymi minami, są lokalne i reagują animacją na wybór; reduced motion wyłącza ruch. Źródła i kierunek wizualny: `docs/CHARACTERS.md`. Dodano projektowy skill `.agents/skills/frontend-design/` od Anthropic (Apache-2.0), po przeczytaniu instrukcji i licencji. To instrukcje projektowe, nie model do generowania obrazów.

Plan podkreśla główną rolę PO i interesariuszy, opcjonalną konsultację developera oraz wsparcie procesu i zespołu przez SM / Delivery Leada. Krótko wyjaśnia relację intencji i backlogu, z odnośnikiem do biblioteki. Usunięto z podstawowej ścieżki powtarzające się wyjaśnienia i rozbudowane projektowanie governance. Krótka atrybucja odróżnia rdzeń playbooka od przykładu strony i autorskich wskazówek dla SM. Podstawa źródłowa i granice adaptacji: `docs/AI-SDLC-ROLES.md`.

Testy: `tests/e2e/plan.spec.js`, `tests/e2e/case-study.spec.js` oraz `tests/e2e/plan-responsibilities.spec.js`. Po zmianie treści quizu używamy klucza localStorage `pjs-learning-v2`, aby nie przypisywać dawnych odpowiedzi do nowych pytań.

## Funkcje

- Strona osobista z pierwszym materiałem i sekcją o projekcie.
- Klikalna mapa Plan / Design / Build / Test / Deploy / Maintain, nawigacja między etapami i bezpośrednie przejścia do powiązanych artefaktów.
- Cztery klikalne postacie z opisami odpowiedzialności w etapie Plan.
- Eksplorator sześciu artefaktów z objaśnieniami i pobieraniem przykładów Markdown.
- Cztery scenariusze relacji intentów do backlogu, od literówki do dużej inicjatywy.
- Lokalny miniwarsztat: formularz → szkic `intent.md` → pobranie pliku.
- Pięć ćwiczeń decyzyjnych z uzasadnieniami i podsumowaniem.
- Zapis roli, oznaczeń poznanych modułów i odpowiedzi quizu w localStorage.
- Obsługa klawiatury w zakładkach, natywne dialogi, widoczne obramowania fokusu, tryb ograniczonego ruchu i układ mobilny.

Warsztat jest **szablonem, nie generatorem AI**. Nie wysyła wpisanej treści na serwer i nie zapisuje jej po odświeżeniu. Postęp jest lokalny dla przeglądarki, bez konta i synchronizacji. Usunięcie danych witryny usuwa postęp. Fonty są dostarczane lokalnie; aplikacja nie ma analityki ani zewnętrznych żądań poza linkami otwieranymi przez użytkownika.

## Treść i źródła

Podstawą jest `KnowledgeAINative.md`. Nie zmieniono tego pliku, który zachowuje historyczne przykłady źródłowe. W interfejsie zastąpiono je budową tej strony. Przewodnik odróżnia idee playbooka Anthropic od autorskiej adaptacji oraz rzeczywisty feedback autora od proponowanych badań i niezatwierdzonych szkiców. Nie twierdzi, że strona ma pipeline CI, czteroosobowy zespół lub wyniki badań użytkowników.

To materiał edukacyjny, nie oficjalny produkt Anthropic. Nie integruje się z Azure DevOps, repozytorium użytkownika ani usługą modelową. Pobierane przykłady wymagają dopasowania i akceptacji w zespole.

## Pliki

- `src/content.js` — etapy, artefakty, scenariusze i pytania; główne miejsce edycji treści.
- `src/main.js` — nawigacja, interakcje, widoki ćwiczeń i lokalny zapis postępu.
- `src/views.js` — kompozycja strony głównej, przewodnika i mapy procesu.
- `src/styles.css` — kompletny styl, kontrast, skala typografii i układ responsywny.
- `public/intent-to-impact.svg` — autorska ilustracja potrzeby, intencji, decyzji i efektu.
- `public/favicon.svg` — znak strony.
- `docs/DESIGN.md` — decyzje projektowe i referencja wizualna.
- `tests/` — testy treści i przeglądarkowe.

Technologia: Vite + JavaScript + CSS, bez backendu. Nawigacja hash umożliwia wdrożenie na prostym hostingu statycznym bez reguł przekierowań. Jeśli strona ma być osadzona w podkatalogu, należy ustawić odpowiednią opcję `base` w Vite.

## Weryfikacja

```bash
npm test
npm run test:e2e
npm run build
```

Testy przeglądarkowe domyślnie korzystają z zainstalowanego Google Chrome. Alternatywnie pobierz Chromium:

```bash
npx playwright install chromium
```

Następnie ustaw `PW_CHANNEL=chromium` (w PowerShell: `$env:PW_CHANNEL = 'chromium'`) i uruchom `npm run test:e2e`.

Testy obejmują interakcje, klawiaturę, pliki do pobrania, bezpieczne wyświetlanie treści formularza, zapis postępu, quiz i szerokości 375 / 768 / 1440 px. Axe sprawdza automatycznie wybrane reguły WCAG A/AA dla strony głównej, modułów oraz dialogów źródeł i warsztatu. Nie zastępuje to pełnego audytu dostępności ani testów z czytnikiem ekranu.

## Wersja produkcyjna

```bash
npm run build
npm run preview
```

Katalog `dist/` jest gotowy do publikacji na hostingu statycznym. Strona jest dostępna pod https://paweljansienkiewicz.github.io/AINative/. Workflow `.github/workflows/deploy.yml` publikuje zmiany z `main` przez GitHub Pages; `VITE_BASE_PATH=/AINative/` ustawia ścieżkę zasobów. Lokalny podgląd nadal działa pod `/`. W tej wersji SEO podstron jest ograniczone przez nawigację po stronie klienta; przed szerszą publikacją warto rozważyć osobne, prerenderowane adresy podstron, docelową domenę, metadane udostępniania i mapę witryny.
