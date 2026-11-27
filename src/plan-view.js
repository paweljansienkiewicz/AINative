import { websiteIntent } from './case-study.js';
import { planSteps, planTeam } from './plan-content.js';

const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function planRoleDescription(selected = 'po', stepId = 'context') {
  const member = planTeam.find(person => person.id === selected) || planTeam[0];
  const step = planSteps[stepId] || planSteps.context;
  return `<div class="team-role-heading"><span>W tym kroku Plan</span><h5>${member.name}</h5></div><div><p>${step.roles[member.id]}</p></div>`;
}

function conversationView(step) {
  return `<div class="plan-conversation" aria-label="Przykładowa rozmowa o tej stronie">${step.conversation.map(turn => `<div><strong>${turn.speaker}</strong><p>${turn.text}</p></div>`).join('')}</div>`;
}

function stepExample(stepId, step) {
  if (stepId === 'context') return `
    <div class="plan-inputs" aria-label="Źródła kontekstu"><span>Uwagi autora</span><span>Obecna strona</span><span>Playbook i model procesu</span><span>Opinie czytelników — do zebrania</span></div>
    ${conversationView(step)}
    <p class="plan-practical-note">Przekazuj tylko materiały, które wolno przetwarzać w wybranym narzędziu. Agent nie ma automatycznie dostępu do dokumentów zespołu.</p>`;

  if (stepId === 'need') return `
    <div class="plan-contrast"><div><span>Pierwszy pomysł: funkcja</span><p>„Dodaj diagram”. To mówi, co zbudować, ale nie wyjaśnia, po co.</p></div><div><span>Doprecyzowana potrzeba</span><p>„Pomóż czytelnikowi zrozumieć współpracę z AI”. Teraz możemy ocenić, czy diagram rzeczywiście pomaga.</p></div></div>
    ${conversationView(step)}`;

  return `
    <section class="plan-markdown" aria-labelledby="markdown-title">
      <div><h4 id="markdown-title">Markdown to zwykły tekst. Nie kod.</h4><p>Uzgodnienia zapisujemy w <code>intent.md</code>, czyli dokumencie intencji. <code>#</code> tworzy nagłówek, a <code>-</code> listę. Taki plik można czytać i poprawiać nawet w Notatniku.</p><p>Nazwa pliku jest konwencją. Nie uruchamia AI ani kolejnego etapu. Nie musisz znać Gita, jeśli zespół zapewnia narzędzie do zapisywania dokumentów.</p></div>
      <div class="plan-paper"><span>Krótki fragment intencji</span><pre># Intent: zrozumiały przewodnik

## Oczekiwany efekt
Czytelnik rozumie współpracę z AI.

## Poza zakresem
- Konta użytkowników
- Działający czat AI</pre></div>
    </section>
    <section class="plan-section"><h4>Tak mógłby wyglądać intent.md tej strony.</h4><p>Poniżej szkic edukacyjny, nie zapis formalnej akceptacji. Agent zbiera ustalenia w jednym miejscu; autor sprawdza, czy niczego nie dopisał lub nie przekręcił.</p>
      <div class="plan-paper"><span>przewodnik-ai-native / intent.md · szkic do oceny</span><pre>${escapeHtml(websiteIntent)}</pre></div>
      <div class="plan-document-actions"><button class="button secondary small-button" data-action="download-website-intent">Pobierz intent.md tej strony</button><button class="text-button" data-action="workshop">Spróbuj ułożyć własny intent.md</button></div>
    </section>
    <section class="plan-section" aria-label="Od rozmowy do decyzji"><h4>Zapis nie oznacza jeszcze akceptacji.</h4>
      <ol class="plan-handoff"><li><strong>Rozmowa i korekta</strong><p>Inicjator potrzeby poprawia to, co agent źle zrozumiał.</p></li><li><strong>Wspólny zapis</strong><p>Szkic trafia do uzgodnionego miejsca z historią zmian. Wiadomo, kto go zgłosił i którą wersję oceniamy.</p></li><li><strong>Decyzja PO</strong><p>PO przyjmuje intencję do dalszej pracy, odsyła ją do poprawy albo odrzuca. Decyzję zapisujemy przy konkretnej wersji.</p></li><li><strong>Wejście do Design</strong><p>Przyjęty intent jest podstawą specyfikacji. Pytania nieblokujące projektowania można świadomie przenieść dalej.</p></li></ol>
      <div class="plan-contrast"><div><span>Wyjaśniamy przed przejściem dalej</span><p>Dla kogo jest przewodnik i czego odbiorca ma się nauczyć? Bez tego trudno ocenić projekt.</p></div><div><span>Możemy dopracować w Design</span><p>Jak dokładnie pokażemy kroki procesu? To pytanie o rozwiązanie, nie brak celu.</p></div></div>
      <p class="plan-practical-note">Sam agent nie akceptuje intencji. Początkowo kolejny krok zleca człowiek; późniejsza automatyzacja wymaga konfiguracji.</p>
    </section>
    <section class="plan-section"><h4>A co z backlogiem?</h4><p>Backlog, czyli uporządkowana lista pracy, zostaje. Agent może przygotować jego propozycję z przyjętej intencji; PO ustala priorytety, a zespół doprecyzowuje realizację. Dokument celu i lista zadań nie powinny stać się sprzecznymi źródłami wymagań.</p><button class="text-button" id="resource-intent-backlog" data-action="open-resource" data-resource="backlog">Zobacz relację intencji i backlogu ↗</button></section>`;
}

export function planView(selected = 'po', stepId = 'context') {
  const step = planSteps[stepId] || planSteps.context;
  const member = planTeam.find(person => person.id === selected) || planTeam[0];
  return `<div class="plan-story" data-plan-step="${stepId}">
    <aside class="case-study-intro"><span>Przykład tego kroku</span><strong>Strona, którą właśnie czytasz.</strong></aside>
    <section class="plan-step-example" aria-labelledby="plan-example-title"><h4 id="plan-example-title">${step.title}</h4><p>${step.intro}</p>
      <dl class="plan-role-summary" aria-label="Co zmienia się dla PO i SM"><div><dt>Ty jako Product Owner</dt><dd>${step.po}</dd></div><div><dt>Ty jako SM / Delivery Lead</dt><dd>${step.sm}</dd></div></dl>
      ${stepExample(stepId, step)}
      <p class="plan-step-result"><strong>Co przekazujemy dalej?</strong> ${step.result}</p>
    </section>
    <details class="plan-team-details"><summary>Więcej o rolach w tym kroku</summary>
      <section class="plan-team" aria-label="Role w tym kroku"><div class="team-section-intro"><p>Inicjator potrzeby rozmawia z agentem; PO podejmuje decyzję produktową, SM wspiera współpracę. Developer konsultuje ograniczenia według potrzeby — cztery role nie oznaczają czterech akceptacji.</p></div>
      <div class="team-people" role="group" aria-label="Role w etapie Plan">${planTeam.map(person => `<button class="team-person team-person-${person.id}" data-action="plan-role" data-value="${person.id}" aria-pressed="${member.id === person.id}" aria-controls="plan-role-description"><span class="team-portrait"><img src="${import.meta.env.BASE_URL}characters/${person.id}.svg" width="320" height="320" alt="" loading="lazy" draggable="false" /><span class="team-person-status" aria-hidden="true">↗</span></span><strong>${person.name}</strong><span class="team-person-label">${person.label}</span><span class="team-person-question">${person.action}</span></button>`).join('')}</div>
      <div id="plan-role-description" class="team-description" aria-live="polite" aria-atomic="true">${planRoleDescription(member.id, stepId)}</div>
      <p class="team-art-credit">Ilustracje: Lorelei / Lisa Wischofsky, CC0, przez DiceBear.</p></section>
    </details>
    <p class="plan-attribution">Rdzeń z playbooka Anthropic: rozmowa → intencja → korekta → zapis i decyzja PO. Przykład strony i wskazówki dla SM / Delivery Leada są autorską adaptacją.</p>
    <details class="plan-sources"><summary>Źródła i granice przykładu</summary><p>To rekonstrukcja edukacyjna, nie transkrypt ani dowód przeprowadzonego badania. W playbooku Plan dotyczy zapisania potrzeby; przygotowanie narzędzi i zasad współpracy to osobna praca zespołu, nie obowiązek przy każdym pomyśle.</p><p>Scrum Master i Delivery Lead nie są tożsamymi rolami. Kryteria gotowości intencji nie zastępują Definition of Done produktu.</p><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener noreferrer">Anthropic: The AI-Native SDLC Playbook — Plan</a><br><a href="https://commonmark.org/help/" target="_blank" rel="noopener noreferrer">CommonMark: podstawy Markdown</a><br><a href="https://scrumguides.org/scrum-guide.html" target="_blank" rel="noopener noreferrer">Scrum Guide: odpowiedzialności i backlog</a><br><a href="https://ddat-capability-framework.service.gov.uk/role/delivery-manager" target="_blank" rel="noopener noreferrer">Government Digital and Data: Delivery Manager</a></details>
  </div>`;
}
