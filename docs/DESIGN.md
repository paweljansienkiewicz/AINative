# Kierunek wizualny — Editorial / acid

## Aktualny kierunek (wersja 3)

Autor wybrał mockup 01 „Editorial / acid” z drugiej rundy (`public/mockups.html`). Wdrożenie: `src/editorial.css`, ładowany po bazowych stylach strukturalnych.

- Typografia: Arial / Helvetica / sans-serif, dokładnie jak w zaakceptowanym mockupie. Consolas / Courier New dla drobnych oznaczeń. Brak pobieranych fontów.
- Mineralne tło `#f4f5ed`, atrament `#171a18`, tekst pomocniczy `#59634f`, linie `#c8ccc1`.
- Limonka `#d4f16a` jako tło wybranego kroku, nie kolor drobnego tekstu. Fokus ma ciemne obramowanie.
- Otwarty układ: bez kart wokół procesu, cieni i ozdobnych zaokrągleń. Etapy to pozioma nawigacja z podkreśleniem; kroki są z lewej, szczegóły z prawej.
- Na węższych ekranach kroki przechodzą nad szczegóły. Wszystkie treści i rozbudowany przykład Plan pozostają dostępne.
- Nagłówek: „Najpierw potrzeba. Potem rozwiązanie.”, bez poprzedniej ilustracji. Nawigacja AI-Native SDLC / O mnie i dotychczasowe funkcje pozostają.
- Artefakty, backlog, ćwiczenia, formularze i rozbudowany przykład Plan korzystają z tej samej palety i typografii.

Weryfikacja: build, testy treści, Playwright, widoki 375/768/1440, klawiatura oraz automatyczne kontrole axe. Poniżej zachowano poprzedni brief jako kontekst historyczny.

# Historyczny kierunek — wersja 2

## Brief

Połączyć osobistą, ekspercką publikację z interaktywnym laboratorium. Odbiorcy: Product Ownerzy i Scrum Masterzy. Referencja wskazana przez autora: https://claude.com/resources/articles/the-ai-native-sdlc-playbook.

Referencję obejrzano w przeglądarce. Inspiracja: spokojne, ciepłe tło, duże nagłówki szeryfowe, czytelny tekst, przestrzeń i ilustracja związana z treścią. Nie używamy fontów, logo, ilustracji ani kodu Anthropic.

## Tokeny

- Papier: `#faf9f5` — główne tło.
- Atrament: `#26251f` — tekst i podstawowe działania.
- Grafit: `#666258` — tekst drugoplanowy, nadal kontrastowy.
- Kamień: `#eeece5` — tło laboratorium.
- Cegła: `#a44530` — aktywny etap i decyzja człowieka.
- Lawenda: `#e4e1ed` — ilustracja i obszar wsparcia AI.

Typografia: Source Serif 4 Variable dla tytułów i kluczowych pytań, DM Sans Variable dla treści i interfejsu. Treść 16–18 px; podpisy 12–14 px. Duże tytuły nie mają osobnego kolorowego słowa.

## Układ

Strona główna: nazwisko → redakcyjny wstęp → autorska ilustracja pracy z intencją → wyróżniony przewodnik → o projekcie.

Przewodnik:

```text
Nazwisko                                      Materiały / O projekcie

Przewodnik interaktywny
AI-Native SDLC                  Autorska ilustracja: potrzeba → intencja → efekt
Opis + wejście do laboratorium
Autor / odbiorcy / czas / źródło

Laboratorium                         Postęp
[ Proces | Artefakty | Backlog | Ćwiczenia ]
                                   [ PO | SM ]

Plan — Design — Build — Test — Deploy — Maintain

Pytanie etapu                      Artefakt
Wsparcie AI                       Twoja decyzja
Przykład ADO-1234 + bramka
```

Bez bocznego panelu. Główna kolumna ograniczona szerokością; długie teksty do ok. 70–80 znaków w wierszu. Nawigacja modułów wyróżnia tryb pracy, a nie udaje dashboardu.

## Zasada wyróżniająca

Motyw przewodni to przepływ odpowiedzialności: potrzeba, zapis intencji, decyzja i efekt. Własna ilustracja liniowa przedstawia dokument i powiązane decyzje. W laboratorium kliknięcie etapu zmienia treść, podświetla przepływ i pozwala bezpośrednio przejść do powiązanego artefaktu. Ma to tłumaczyć temat, nie dekorować stronę.

## Krytyka przed realizacją

Odrzucono dotychczasowe: zielone kafelki, małe podpisy, podwójną nawigację, orbitę „człowiek × AI”, ozdobne techniczne etykiety i nadmiar ramek. Ciepły papier i serif nie są tu przypadkowym domyślnym stylem: wynikają z wyraźnej referencji użytkownika. Żeby nie kopiować referencji, zachowujemy własny rysunek i dajemy laboratorium centralną rolę zamiast typowego artykułu z menu treści.

## Sprawdzenie

Zachować istniejące zachowania, lokalny postęp i wszystkie ćwiczenia. Sprawdzić zrzuty desktop/mobile, klawiaturę, brak poziomego przewijania, kontrast i automatyczne kontrole axe. Testy automatyczne nie zastępują pełnego audytu dostępności.
