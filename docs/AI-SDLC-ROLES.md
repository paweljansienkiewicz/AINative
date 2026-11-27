# Role i backlog — podstawa aktualizacji Plan

## Źródła sprawdzone przed implementacją

1. Anthropic, The AI-Native SDLC Playbook: https://claude.com/resources/articles/the-ai-native-sdlc-playbook — sekcje Plan, Design, Legacy systems and the source of truth, Hooks as approval gates.
2. Scrum Guide: https://scrumguides.org/scrum-guide.html — Product Owner, Scrum Master, Product Backlog, Definition of Done.
3. Government Digital and Data, Delivery Manager: https://ddat-capability-framework.service.gov.uk/role/delivery-manager — współpraca, ciągłe doskonalenie, przepływ i wdrażanie nowego procesu. To profil z konkretnego środowiska, nie uniwersalna definicja Delivery Leada.
4. Claude Code Hooks: https://code.claude.com/docs/en/hooks — mechanizmy reagujące na zdarzenia agenta, np. kontrola przed wykonaniem narzędzia.

## Co wynika ze źródeł

- W Plan inicjator potrzeby rozmawia z agentem, poprawia jego interpretację; PO ocenia i akceptuje intencję. Inicjatorem może być interesariusz, nie tylko PO.
- Tworzenie intentu nie wymaga implementacji produktu. Przygotowanie infrastruktury dokumentów i integracji przez osoby techniczne to odrębna praca umożliwiająca proces. Nie wprowadzamy developera jako obowiązkowego autora lub akceptującego każdy intent.
- Playbook nie definiuje pełnej roli SM w AI-Native SDLC. Opisywanie wsparcia transformacji przez SM / Delivery Leada jest naszą adaptacją.
- Scrum Master wspiera skuteczność zespołu i stosowanie Scruma. Delivery Lead nie jest synonimem tej odpowiedzialności; jego zakres zależy od organizacji.
- Scrum nie wymaga user stories ani story pointów. PO odpowiada za skuteczne zarządzanie backlogiem, ale może delegować wykonywanie części pracy. Backlog nie jest wyłącznym dziełem developerów.
- Intent, spec i plan nie są Scrumowymi artefaktami. Ich kryteria przejścia nie zastępują Definition of Done Incrementu.
- Hook, akceptacja dokumentu i uruchomienie kolejnego zadania to różne pojęcia. Zatwierdzenie pliku może uruchomić zadanie CI; hook agenta może blokować konkretną operację. Żaden plik Markdown nie wykonuje automatyzacji sam z siebie.

## Uzgodniona adaptacja na stronie

PO i interesariusze są głównymi uczestnikami tworzenia intentu. Developer konsultuje istotne ryzyka według potrzeby. SM / Delivery Lead wspiera uzgodnienie całego procesu: kryteriów gotowości dokumentów, właścicieli decyzji, przekazań, kontroli, eskalacji i aktualizacji. Dba też stale o ludzi, uczenie się, współpracę, tempo i ograniczenia przepływu. Nie przejmuje decyzji produktowych ani technicznych i nie musi programować hooków.

Porównujemy częstą praktykę ręcznego rozwijania backlogu z intencją zbieraną przez agenta od PO i interesariuszy, a nie skupiamy porównania wyłącznie na refinemencie. Z zaakceptowanego intentu agent **może wygenerować propozycję** backlogu; spec i plan pomagają ją doprecyzować. Backlog służy do wizualizacji zakresu, zależności i postępu oraz zarządzania pracą. Ludzie sprawdzają zgodność, PO ustala priorytety, a zespół uzgadnia realizację.

To propozycja sposobu pracy, nie obowiązkowy standard Anthropic. Strona pokazuje statyczny przykład wyniku, nie działający generator. Nie tworzymy drugiego sprzecznego źródła wymagań; ustalamy źródło prawdy i relację dokumentów z zadaniami.
