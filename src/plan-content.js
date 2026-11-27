// Step-specific Polish learning content, separate from the view and interactions.
export const planSteps = {
  context: {
    title: 'Zaczynamy od uwagi, nie od listy funkcji.',
    intro: 'Autor chce poprawić tę stronę: „Początkujący może nie rozumieć, jak pracować z AI”. To sygnał do rozmowy, nie potwierdzony wynik badania.',
    po: 'Wnosisz cel produktu i wskazujesz, czyje potrzeby trzeba poznać. Pomysł może też przynieść interesariusz — nie musisz rozpoczynać każdej rozmowy.',
    sm: 'Pomagasz dotrzeć do właściwych osób i zebrać kontekst. Ujawniasz brakujące opinie zamiast pozwalać agentowi zastąpić je domysłami.',
    roles: {
      po: 'W tym przykładzie autor strony pełni rolę PO. Wnosi cel przewodnika i dotychczasowe uwagi. Oddziela własne założenia od opinii czytelników, które trzeba dopiero zebrać.',
      sm: 'Ułatwia zebranie kontekstu i współpracę. Pyta, kogo brakuje w rozmowie i do jakich materiałów mamy dostęp. Wspiera małe iteracje, nie przejmuje decyzji produktowej PO.',
      dev: 'Konsultuje istotne ograniczenia, gdy są potrzebne, np. czy materiały można przetwarzać w danym narzędziu. W Plan nie implementujemy rozwiązania i nie wymagamy udziału developera w każdej rozmowie.',
      stakeholder: 'Może sam rozpocząć rozmowę z agentem. Dostarcza problem, przykłady i ograniczenia własnymi słowami. Nie musi wcześniej przekonać kogoś do napisania pełnej listy wymagań.',
    },
    conversation: [
      { speaker: 'Autor strony', text: 'Chcę, żeby PO i SM bez wcześniejszej wiedzy zrozumieli, jak wygląda współpraca z AI. Mam obecną stronę, swoje uwagi i materiały o procesie.' },
      { speaker: 'Agent AI', text: 'Zestawię te materiały i wskażę braki. Czy mamy już opinie początkujących czytelników, czy na razie opieramy się na Twoich obserwacjach?' },
      { speaker: 'Autor strony', text: 'Na razie na moich obserwacjach. Opinie czytelników trzeba dopiero zebrać — nie przedstawiaj ich jako faktu.' },
    ],
    result: 'Mamy punkt wyjścia, źródła i brakującą perspektywę. W kolejnym kroku ustalamy, jaki efekt ma mieć zmiana.',
  },
  need: {
    title: 'Z „dodaj diagram” do potrzeby czytelnika.',
    intro: 'Agent nie tylko zapisuje polecenie. Dopytuje, po co chcemy zmiany, dla kogo ją robimy i jak poznamy, że pomogła.',
    po: 'Określasz oczekiwany efekt i priorytety. Weryfikujesz interpretację agenta; atrakcyjny pomysł na funkcję nie zastępuje potrzeby odbiorcy.',
    sm: 'Ułatwiasz rozmowę i ujawniasz sprzeczne oczekiwania. Pomagasz zawęzić zakres do małej zmiany, którą zespół może ocenić.',
    roles: {
      po: 'Decyduje, co czytelnik ma zrozumieć i czego teraz nie budujemy. Poprawia interpretację agenta: cel to zrozumienie współpracy, nie samo dodanie diagramu.',
      sm: 'Pomaga rozstrzygać niejasności, utrzymać mały zakres i zrównoważone tempo. Nie nadaje priorytetów za PO ani nie zatwierdza rozwiązania technicznego.',
      dev: 'Może wyjaśnić ograniczenie wpływające na sens lub zakres potrzeby. Szczegółowy projekt i plan implementacji powstaną później, nie w tej rozmowie.',
      stakeholder: 'Opisuje, co dziś jest trudne i co oznaczałaby poprawa. Sprawdza, czy agent właściwie odczytał jego intencję; nie musi znać języka wymagań.',
    },
    conversation: [
      { speaker: 'Pomysł autora', text: 'Dodajmy diagram procesu i sześć etapów.' },
      { speaker: 'Agent pyta', text: 'Co czytelnik powinien umieć po lekturze? Czy sam diagram mu wystarczy? Czego nie chcemy teraz budować?' },
      { speaker: 'Autor doprecyzowuje', text: 'Czytelnik ma umieć opisać potrzebę, rozpoznać wkład AI i decyzje ludzi. Pokażmy to na budowie tej strony. Bez kont i działającego czatu AI.' },
      { speaker: 'Pozostaje do ustalenia', text: 'Jak sprawdzimy zrozumienie? Proponujemy rozmowę z początkującymi czytelnikami. Kryteria i termin badania trzeba jeszcze uzgodnić.' },
    ],
    result: 'Znamy odbiorcę, oczekiwany efekt i granice. Niewiadome zapisujemy jawnie, zamiast pozwalać agentowi dopisać odpowiedzi.',
  },
  intent: {
    title: 'Zapisujemy ustalenia, żeby nie zgubić ich w rozmowie.',
    intro: 'Agent układa szkic intencji: co chcemy zmienić, dlaczego, dla kogo i z jakimi ograniczeniami. Człowiek poprawia błędne interpretacje, a PO ocenia, czy tę potrzebę kierujemy dalej.',
    po: 'Sprawdzasz zgodność szkicu z potrzebą. Przyjmujesz konkretną wersję do Design albo wskazujesz, co poprawić lub dlaczego nie realizujemy pomysłu.',
    sm: 'Pomagasz ustalić, gdzie jest aktualny zapis, kto podejmuje decyzję i jak wracają pytania. Ograniczasz czekanie na review; nie jesteś dodatkowym obowiązkowym akceptującym.',
    roles: {
      po: 'Przegląda i poprawia szkic. Podejmuje decyzję o dalszej pracy nad potrzebą i wskazuje obowiązującą wersję. Sam zapis pliku nie oznacza jego akceptacji.',
      sm: 'Pomaga uzgodnić, kiedy intent, spec i plan są gotowe, kto decyduje i jak unikamy kolejek. Scrum Master i Delivery Lead to powiązane, ale nie tożsame role; ich zakres zależy od organizacji.',
      dev: 'Wspiera techniczne przygotowanie wspólnego miejsca na dokumenty, jeśli jest potrzebne. Nie musi zatwierdzać każdego intentu; istotne ryzyka konsultujemy z właściwymi ekspertami.',
      stakeholder: 'Sprawdza, czy zapis oddaje zgłoszoną potrzebę. Wskazuje przeoczenia przed decyzją PO; nie musi samodzielnie obsługiwać Gita, jeśli zespół zapewnia odpowiednie narzędzie.',
    },
    result: 'Do Design trafia przyjęta wersja intencji, nie cała historia czatu. Zespół zna cel, granice i pytania do dalszego wyjaśnienia.',
  },
};

export const planTeam = [
  { id: 'po', name: 'Product Owner', label: 'Kierunek i decyzja produktowa', action: '„Jaki efekt ma znaczenie?”' },
  { id: 'sm', name: 'SM / Delivery Lead', label: 'Współpraca i przepływ pracy', action: '„Jak ułatwić kolejny krok?”' },
  { id: 'dev', name: 'Developer', label: 'Konsultacja według potrzeby', action: '„Czy jest istotne ograniczenie?”' },
  { id: 'stakeholder', name: 'Interesariusz', label: 'Źródło potrzeby i kontekstu', action: '„Co chcę zmienić?”' },
];
