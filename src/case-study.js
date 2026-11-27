// Educational reconstruction, not a claim about a historical approval or research result.
export const caseStudy = {
  name: 'Ta strona: przewodnik AI-Native SDLC',
  problem: 'Osoba bez wcześniejszej wiedzy o AI-Native SDLC nie rozumie, jak przejść od potrzeby do działającego produktu z pomocą agenta. Rozdzielenie procesu, dokumentów i backlogu utrudnia zobaczenie całości.',
  outcome: 'Czytelnik potrafi wyjaśnić rolę intent.md, wskazać decyzje ludzi i odnieść sześć etapów do budowy tej strony.',
  scope: 'Plan, Design, Build, Test, Deploy i Maintain jako jedna ścieżka. Podstawy Markdown, rozmowa z agentem, dokumenty i role pokazane na przykładzie tej strony. Porównanie ręcznie rozwijanego backlogu z propozycją generowaną przez agenta z intencji, zawsze weryfikowaną przez ludzi. Główna rola PO i interesariuszy w Plan, wsparcie procesu przez SM / Delivery Leada oraz opcjonalna konsultacja developera. Czytelny widok mobilny i obsługa klawiatury.',
  excluded: 'Na tym etapie: bez kont użytkowników, płatności, certyfikacji i działającego czatu z AI. Formularz intentu jest lokalnym szablonem.',
  measure: 'Propozycja: po lekturze poprosić osoby początkujące o opisanie własnej intencji i wyjaśnienie decyzji PO. Liczba uczestników, kryteria oceny i termin badania: do uzgodnienia. Nie mamy jeszcze wyników badania.',
};

export const websiteIntent = `# Intent: zrozumieć AI-Native SDLC na przykładzie tej strony

Status: szkic edukacyjny, nie zatwierdzony dokument
Właściciel decyzji produktowej: autor strony (rola PO)

## Problem
${caseStudy.problem}

## Źródła potrzeby
- Informacja autora: początkujący odbiorca może nie zrozumieć materiału.
- Ustalenia rozmowy: zachować sześć etapów i połączyć je z dokumentami.
- Kontekst: istniejąca strona, KnowledgeAINative.md i playbook Anthropic.
- Do zebrania: opinie rzeczywistych początkujących czytelników.

## Odbiorcy i oczekiwany efekt
PO, SM / delivery leadzi i inne osoby poznające AI-Native SDLC.
${caseStudy.outcome}

## Zakres
${caseStudy.scope}

## Poza zakresem
${caseStudy.excluded}

## Jak ocenimy efekt
${caseStudy.measure}

## Ograniczenia i otwarte pytania
- Oddzielamy publikowane źródła od własnej adaptacji i hipotez.
- Nie wysyłamy wpisów z warsztatu do modelu ani na serwer.
- Do uzgodnienia: scenariusz badania zrozumienia i miejsce publikacji.

## Decyzja
Autor strony przegląda i poprawia szkic przed akceptacją konkretnej wersji.
`;
