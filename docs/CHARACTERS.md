# Portrety zespołu — pogodniejsze twarze

## Kierunek

Zachowujemy rysunkowy styl, cztery delikatne tła i animację wyboru. Zastępujemy Notionists kolekcją **Lorelei**, ponieważ oferuje cztery osobne geometrie głowy oraz jawnie nazwane warianty uśmiechu. Nie różnicujemy postaci wyłącznie fryzurą. Typografia DM Sans / Source Serif 4 pozostaje bez zmian.

Paleta: atrament #29382c, papier #fffdf7, kamień #ece8dd, szałwia #e0e9e3, błękit #e2e7ed, glina #eee2dc. Układ: cztery portrety na desktopie, 2 × 2 na telefonie. Rola jest oznaczona tekstem — kolory i wygląd twarzy nie kodują odpowiedzialności.

Ruch: jeden gest portretu po wyborze, reakcja na hover/focus. Bez ciągłego kołysania. prefers-reduced-motion wyłącza animację, przejścia i transformację. To animowane portrety SVG/CSS, nie postacie 3D.

## Źródło i licencja

- Kolekcja: **Lorelei**, autorka **Lisa Wischofsky**.
- Oryginał: https://www.figma.com/community/file/1198749693280469639
- Generator: https://www.dicebear.com/styles/lorelei/
- Licencja ilustracji: **CC0 1.0**, https://creativecommons.org/publicdomain/zero/1.0/
- SVG zachowują metadane autorki, źródła i licencji.

Wszystkie pliki w `public/characters/` pobrano z `https://api.dicebear.com/9.x/lorelei/svg`.
Wspólne parametry: size=320, beardProbability=0, glassesProbability=0, earringsProbability=0, hairAccessoriesProbability=0.

| Plik | seed | backgroundColor | head | mouth | eyes | eyebrows | hair |
| --- | --- | --- | --- | --- | --- | --- | --- |
| po.svg | Lena | ece8dd | variant01 | happy02 | variant04 | variant05 | variant12 |
| sm.svg | Maya | e0e9e3 | variant02 | happy05 | variant02 | variant01 | variant23 |
| dev.svg | Felix | e2e7ed | variant03 | happy03 | variant04 | variant05 | variant04 |
| stakeholder.svg | Amelia | eee2dc | variant04 | happy04 | variant02 | variant05 | variant31 |

Pliki są serwowane lokalnie jako img; przeglądarka nie kontaktuje się z DiceBear. Testy sprawdzają autorstwo, licencję, cztery różne kontury głowy, brak skryptów i zewnętrznych zasobów, ładowanie, obsługę klawiatury oraz reduced motion. Wyraz twarzy dodatkowo oceniamy na zrzutach ekranu.

## Skill projektowy

`.agents/skills/frontend-design/` pochodzi z oficjalnego repozytorium Anthropic (Apache-2.0). Jest zestawem instrukcji projektowych, nie generatorem ilustracji. Źródło, licencja i sumy kontrolne znajdują się w katalogu skilla.
