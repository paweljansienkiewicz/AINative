import './styles.css';
import './editorial.css';
import { aboutView, guideView, processView } from './views.js';
import { websiteIntent } from './case-study.js';
import { processBlocks } from './process-blocks.js';
import { planRoleDescription } from './plan-view.js';
import { stages, artifacts, scenarios, questions, artifactMarkdown } from './content.js';

const icons = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M6 6h12v12"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5 5-3Z"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  rocket: '<path d="M12 15 9 12c1-5 5-8 11-8 0 6-3 10-8 11ZM9 12H5l-2 5 6-1m3-1v4l-5 2 1-6"/><circle cx="16" cy="8" r="1"/>',
  loop: '<path d="M20 9a8 8 0 0 0-14-3L3 9m0-6v6h6m-5 6a8 8 0 0 0 14 3l3-3m0 6v-6h-6"/>',
  file: '<path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8m-8 4h6"/>',
  book: '<path d="M12 5C8 2 4 3 2 4v15c3-2 7-1 10 1 3-2 7-3 10-1V4c-3-1-7-2-10 1Zm0 0v15"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  edit: '<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-4L4 15v5Z"/>',
  spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>',
  person: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-3a8 8 0 0 1 16 0v3"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.file}</svg>`;
const storageKey = 'pjs-learning-v2';
function loadSaved() { try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; } }
const saved = loadSaved();
const modules = [
  { id: 'process', name: 'Mapa procesu', short: 'Proces', icon: 'compass', time: '8 min' },
  { id: 'artifacts', name: 'Poznaj artefakty', short: 'Artefakty', icon: 'file', time: '10 min' },
  { id: 'backlog', name: 'Połącz z backlogiem', short: 'Backlog', icon: 'layers', time: '6 min' },
  { id: 'practice', name: 'Sprawdź się', short: 'Ćwiczenia', icon: 'spark', time: '5 min' },
];
const state = {
  module: 'process', stage: 0, processBlock: 0, artifact: 0, annotation: 0, scenario: 0, planRole: 'po',
  role: saved.role === 'sm' ? 'sm' : 'po',
  completed: Array.isArray(saved.completed) ? saved.completed.filter(id => modules.some(m => m.id === id)) : [],
  answers: Array.isArray(saved.answers) ? saved.answers.slice(0, questions.length).map(a => Number.isInteger(a) && a >= 0 && a <= 2 ? a : null) : [],
  question: 0, selected: null, showResults: false,
};
state.showResults = state.answers.length === questions.length && state.answers.every(a => a != null);
state.question = Math.max(0, questions.findIndex((_, i) => state.answers[i] == null));
function persist() { try { localStorage.setItem(storageKey, JSON.stringify({ role: state.role, completed: state.completed, answers: state.answers })); } catch { /* The guide works without browser storage. */ } }
const app = document.querySelector('#app');
const roleName = () => state.role === 'po' ? 'Product Owner' : 'Scrum Master';
const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const header = (guide = false) => `<header class="site-header"><div class="header-inner"><a class="brand" href="#/ai-native" aria-label="Paweł Jan Sienkiewicz — strona główna">Paweł Jan Sienkiewicz</a><nav class="top-nav" aria-label="Nawigacja główna"><a href="#/ai-native" ${guide ? 'aria-current="page"' : ''}>AI-Native SDLC</a><a href="#/o-mnie" ${!guide ? 'aria-current="page"' : ''}>O mnie</a></nav></div></header>`;
const footer = () => `<footer class="site-footer"><span>© ${new Date().getFullYear()} Paweł Jan Sienkiewicz</span><button class="text-button" data-action="sources">Źródła i metodologia ${icon('diagonal')}</button></footer>`;
const roleSwitch = () => `<div class="role-switch" role="group" aria-label="Twoja perspektywa"><button data-action="role" data-value="po" aria-pressed="${state.role === 'po'}">Product Owner</button><button data-action="role" data-value="sm" aria-pressed="${state.role === 'sm'}">Scrum Master</button></div>`;

function about() {
  document.title = 'O mnie — Paweł Jan Sienkiewicz';
  app.innerHTML = aboutView({ header, footer, dialogs });
}

function guide() {
  document.title = 'AI-Native SDLC — Paweł Jan Sienkiewicz';
  app.innerHTML = guideView({ header, footer, dialogs, icon, state, modules, roleSwitch });
  renderPanel();
}

function moduleHeading(_kicker, title, description, guidance = '') { return `<div class="module-heading"><h2>${title}</h2><p>${description}</p>${guidance ? `<p>${guidance}</p>` : ''}</div>`; }
// Completion controls are intentionally absent from the simplified layout.
const completion = () => '';
function processPanel() {
  return processView({ stages, state, icon, roleName, moduleHeading, completion });
}
function artifactsPanel() {
  const a = artifacts[state.artifact], section = a.sections[state.annotation];
  return `${moduleHeading('02 / POZNAJ JĘZYK PROCESU', 'Pliki, które porządkują współpracę', 'Nie musisz znać Gita, żeby zrozumieć ich sens. Wybierz artefakt i kliknij fragment, by poznać jego rolę.')}<div class="artifact-tabs" role="tablist" aria-label="Artefakty">${artifacts.map((a, i) => `<button id="artifact-${a.id}" role="tab" aria-selected="${state.artifact === i}" aria-controls="artifact-detail" tabindex="${state.artifact === i ? '0' : '-1'}" data-action="artifact" data-value="${i}">${icon('file')}${a.file}</button>`).join('')}</div><article id="artifact-detail" role="tabpanel" aria-labelledby="artifact-${a.id}" class="artifact-detail"><div class="artifact-intro"><span class="pill">${a.tag}</span><h3>${a.title}</h3><p>${a.description}</p><span class="artifact-owner">${icon('person')} Właściciel treści: <strong>${a.owner}</strong></span></div><div class="artifact-workspace"><div class="document"><div class="document-toolbar"><span><i class="doc-dot"></i>${a.file}</span><button class="icon-button" data-action="download-artifact" aria-label="Pobierz przykład ${a.file}">${icon('download')}</button></div><div class="document-content"><div class="document-heading"><span>01</span><strong># Ta strona / ${a.file}</strong></div>${a.sections.map((s, i) => `<button class="document-block ${state.annotation === i ? 'selected' : ''}" data-action="annotation" data-value="${i}" aria-pressed="${state.annotation === i}"><span class="line-number">0${i + 2}</span><span><strong>## ${s.heading}</strong><span>${s.body}</span></span>${icon('chevron')}</button>`).join('')}</div><div class="document-footer">Przykład edukacyjny — dokument do adaptacji, bez akceptacji.</div></div><aside class="annotation" aria-live="polite"><span class="eyebrow">${icon('info')} Dlaczego to ważne</span><h4>${section.heading}</h4><p>${section.note}</p><div class="annotation-not"><strong>Czym ten artefakt nie jest?</strong><p>${a.not}</p></div></aside></div><div class="artifact-note">${icon('info')} Nazwa pliku to konwencja, nie magiczny wyzwalacz AI. Przykłady i szczegółowy podział odpowiedzialności są autorską adaptacją.</div></article><div class="workshop-banner"><div>${icon('edit')}<div><h4>Spróbuj na własnym przykładzie</h4><p>Ułóż szkic intent.md z potrzeby Twojego zespołu.</p></div></div><button class="button secondary small-button" data-action="workshop">Otwórz warsztat ${icon('arrow')}</button></div>${completion()}`;
}
function backlogPanel() {
  const s = scenarios[state.scenario];
  return `${moduleHeading('03 / PRZEŁÓŻ NA SWOJĄ PRACĘ', 'Backlog zostaje. Kontekst zyskuje głębię.', 'Zamiast ręcznie rozpisywać wszystko od początku, możemy wygenerować propozycję backlogu z intencji PO i interesariuszy. Po weryfikacji backlog pomaga wizualizować i organizować pracę. Odpowiedzialność pozostaje po stronie ludzi.')}<div class="scenario-picker" role="tablist" aria-label="Scenariusze backlogu">${scenarios.map((s, i) => `<button id="scenario-${s.id}" role="tab" aria-selected="${state.scenario === i}" aria-controls="scenario-detail" tabindex="${state.scenario === i ? '0' : '-1'}" data-action="scenario" data-value="${i}">${icon(s.icon)}<strong>${s.title}</strong><small>${s.subtitle}</small></button>`).join('')}</div><article class="scenario-detail" id="scenario-detail" role="tabpanel" aria-labelledby="scenario-${s.id}"><span class="eyebrow green">${s.level}</span><h3>${s.relation}</h3><p>${s.text}</p><div class="backlog-map">${s.nodes.map((n, i) => `<div><span>0${i + 1}</span><strong>${n}</strong></div>${i < s.nodes.length - 1 ? `<span class="map-arrow">↓</span>` : ''}`).join('')}</div><div class="scenario-tip">${icon('compass')}<p>${s.tip}</p></div></article><div class="truth-card"><div><span class="eyebrow">Organizacja pracy nad tą stroną</span><h3>Jedno źródło prawdy dla każdej informacji.</h3><p>Przykładowy podział, niezależny od narzędzia. Nie oznacza, że projekt ma już wdrożony system zadań i CI.</p></div><dl><div><dt>Lista pracy</dt><dd>Priorytet, osoba odpowiedzialna i stan zmiany</dd></div><div><dt>Dokumenty i kod</dt><dd>Uzgodnione wersje intentu, treści i implementacji</dd></div><div><dt>Raporty testów</dt><dd>Wyniki powiązane ze sprawdzoną wersją strony</dd></div></dl></div><div class="role-insight">${icon('person')}<p><strong>Z perspektywy ${roleName() === 'Product Owner' ? 'PO' : 'SM'}:</strong> ${state.role === 'po' ? 'Nie tworzysz drugiego backlogu w Markdown. Zachowujesz zarządzanie priorytetami i dbasz o to, żeby zespół wiedział, która wersja wymagań jest wiążąca.' : 'Nie zamieniasz cyklu w sprint analizy, sprint kodowania i sprint testów. Pomagasz zespołowi dostarczać małe rezultaty i skracać oczekiwanie między decyzjami.'}</p></div>${completion()}`;
}
function practicePanel() {
  const finished = state.answers.length === questions.length && state.answers.every(a => a !== null);
  if (finished && state.showResults) {
    const score = state.answers.filter((a, i) => a === questions[i].correct).length;
    return `${moduleHeading('04 / PRZEĆWICZ DECYZJE', 'Wiedza, którą możesz zastosować', 'Krótki sprawdzian oparty na sytuacjach zespołu. To ćwiczenie edukacyjne, nie certyfikacja.')}<div class="quiz-result"><span class="result-icon">${icon(score === questions.length ? 'check' : 'compass')}</span><span class="eyebrow green">Ćwiczenie ukończone</span><h3>${score} <span>/ ${questions.length}</span></h3><p>${score === questions.length ? 'Rozróżniasz rolę AI, decyzje człowieka i dowody. Teraz odnieś te zasady do własnego zespołu.' : 'Każdy scenariusz to punkt do rozmowy w zespole. Wróć do wyjaśnień — ważniejsze od wyniku jest zrozumienie decyzji.'}</p><button class="button secondary" data-action="retry">Przejdź ćwiczenie ponownie ${icon('loop')}</button></div><div class="answer-review">${questions.map((q, i) => `<details><summary><span class="review-dot ${state.answers[i] === q.correct ? 'correct' : 'incorrect'}">${icon(state.answers[i] === q.correct ? 'check' : 'close')}</span>${q.question}${icon('chevron')}</summary><div><p><strong>Twoja odpowiedź:</strong> ${q.answers[state.answers[i]]}</p><p><strong>Właściwa decyzja:</strong> ${q.answers[q.correct]}</p><p>${q.explanation}</p></div></details>`).join('')}</div>${completion()}`;
  }
  // Resume from the first unanswered question when revisiting the module.
  const firstUnanswered = questions.findIndex((_, i) => state.answers[i] == null);
  if (firstUnanswered >= 0 && state.question > firstUnanswered) state.question = firstUnanswered;
  const q = questions[state.question];
  const answered = state.answers[state.question] != null;
  const chosen = answered ? state.answers[state.question] : state.selected;
  return `${moduleHeading('04 / PRZEĆWICZ DECYZJE', 'A co Ty zrobisz w tej sytuacji?', 'Pięć krótkich scenariuszy. Wybierz odpowiedź i poznaj uzasadnienie — bez oceniania, z przestrzenią na naukę.')}<div class="quiz-card"><div class="quiz-top"><span class="eyebrow">Scenariusz ${state.question + 1} z ${questions.length}</span><div class="quiz-dots">${questions.map((_, i) => `<i class="${i <= state.question ? 'filled' : ''}"></i>`).join('')}</div></div><h3>${q.question}</h3><div class="quiz-answers" role="group" aria-label="Wybierz odpowiedź">${q.answers.map((a, i) => `<button class="quiz-answer ${chosen === i ? 'chosen' : ''} ${answered && i === q.correct ? 'is-correct' : ''} ${answered && chosen === i && i !== q.correct ? 'is-incorrect' : ''}" data-action="answer" data-value="${i}" aria-pressed="${chosen === i}" ${answered ? 'disabled' : ''}><span>${String.fromCharCode(65 + i)}</span>${a}${answered && i === q.correct ? icon('check') : ''}</button>`).join('')}</div>${answered ? `<div class="quiz-feedback" role="status"><strong>${chosen === q.correct ? 'Właśnie tak.' : 'Przyjrzyjmy się temu.'}</strong><p>${q.explanation}</p></div>` : '<p class="quiz-hint">Wybierz jedną odpowiedź. Wyjaśnienie zobaczysz po sprawdzeniu.</p>'}<div class="quiz-actions">${answered ? `<button class="button primary" data-action="next-question">${state.question === questions.length - 1 ? 'Zobacz podsumowanie' : 'Następny scenariusz'} ${icon('arrow')}</button>` : `<button class="button primary" data-action="check-answer" ${state.selected == null ? 'disabled' : ''}>Sprawdź odpowiedź ${icon('arrow')}</button>`}</div></div><div class="principle-strip"><span>${icon('spark')}</span><p><strong>Najlepsze następne ćwiczenie?</strong> Wybierz jedną małą potrzebę z backlogu i wspólnie z zespołem przygotuj jej intencję.</p></div>`;
}
let materialOrigin = null;
const isMaterial = id => ['artifacts', 'backlog'].includes(id);
function materialReturn() {
  if (!materialOrigin) return '';
  const label = materialOrigin.module === 'process'
    ? `${stages[materialOrigin.stage].name} · ${processBlocks[stages[materialOrigin.stage].id][materialOrigin.block].title}`
    : 'Ćwiczenia';
  return `<div class="material-return"><button class="text-button" data-action="return-from-material">${icon('arrow', 'reverse-arrow')} Wróć: ${label}</button></div>`;
}
function returnFromMaterial() {
  if (!materialOrigin) return;
  const origin = materialOrigin;
  state.stage = origin.stage;
  state.processBlock = origin.block;
  switchModule(origin.module);
  document.querySelector('.supplementary-materials').open = origin.libraryOpen;
  document.getElementById(origin.focusId)?.focus({ preventScroll: true });
  window.scrollTo({ top: origin.scrollY, behavior: 'instant' });
}
function renderPanel() {
  const panel = document.querySelector('#module-panel');
  panel.innerHTML = (isMaterial(state.module) ? materialReturn() : '') + ({ process: processPanel, artifacts: artifactsPanel, backlog: backlogPanel, practice: practicePanel })[state.module]();
  panel.setAttribute('aria-labelledby', `tab-${state.module}`);
}
function switchModule(id, scroll = false, focusId = document.activeElement?.id) {
  if (!modules.some(m => m.id === id)) return;
  if (isMaterial(id) && !isMaterial(state.module)) {
    materialOrigin = { module: state.module, stage: state.stage, block: state.processBlock, scrollY: window.scrollY, focusId, libraryOpen: document.querySelector('.supplementary-materials').open };
  } else if (!isMaterial(id)) materialOrigin = null;
  state.module = id;
  document.querySelector('.supplementary-materials').open = ['artifacts', 'backlog'].includes(id);
  document.querySelectorAll('[data-action="module"]').forEach(button => {
    const active = button.dataset.value === id;
    if (button.getAttribute('role') === 'tab') { button.setAttribute('aria-selected', active); button.tabIndex = active ? 0 : -1; }
    else { button.classList.toggle('active', active); if (active) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current'); }
  });
  renderPanel();
  if (scroll) {
    if (isMaterial(id)) {
      const heading = document.querySelector('#module-panel .module-heading h2');
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
      document.querySelector('#module-panel').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    } else {
      document.querySelector('.module-tabs').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      document.querySelector(`#tab-${id}`).focus({ preventScroll: true });
    }
  }
}
function dialogs() {
  return `<dialog id="sources-dialog" class="modal" aria-labelledby="sources-title"><div class="modal-head"><span class="eyebrow">Źródła i granice opracowania</span><button class="icon-button" data-action="close-dialog" aria-label="Zamknij źródła">${icon('close')}</button></div><h2 id="sources-title">Playbook to fundament.<br>Przewodnik to adaptacja.</h2><p>Podstawą merytoryczną jest <code>KnowledgeAINative.md</code> oraz publikacja Anthropic. Przykład w całym przewodniku to budowa tej strony. Opisy dokumentów są edukacyjną rekonstrukcją, nie archiwum zatwierdzonych decyzji.</p><div class="source-item"><span class="pill">Playbook</span><h3>The AI-Native SDLC Playbook</h3><p>Sześć obszarów cyklu, praca z artefaktami, weryfikacja, review i kontrolowane przekazania. Opis Plan porównano z aktualnym artykułem Anthropic. Pozostałe etapy korzystają także z lokalnego opracowania; przykład strony i proponowane badania są autorską adaptacją.</p><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener noreferrer">Otwórz publikację Anthropic ${icon('diagonal')}</a></div><div class="source-item"><span class="pill">Autorska adaptacja</span><h3>Przykłady, role i ćwiczenia</h3><p>Budowa tej strony, szczegółowy podział ról, scenariusze backlogu, warsztat i quiz są materiałem edukacyjnym. Nie zakładamy istnienia czteroosobowego zespołu, wykonania badania czytelników ani publikacji na hostingu. Nie stanowią oficjalnego standardu ani certyfikacji Anthropic. Strona nie jest powiązana z Anthropic.</p></div><p class="small muted">Nie podłączamy się do systemu zadań i nie uruchamiamy agenta. Portrety Lorelei autorstwa Lisy Wischofsky (CC0), pobrane przez DiceBear, są dostarczane lokalnie. Postęp i rola zapisują się wyłącznie w pamięci tej przeglądarki. Warsztat działa lokalnie, bez wysyłania treści formularza do AI.</p></dialog><dialog id="workshop-dialog" class="modal workshop-modal" aria-labelledby="workshop-title"><div class="modal-head"><span class="eyebrow">Warsztat: intent.md</span><button class="icon-button" data-action="close-dialog" aria-label="Zamknij warsztat">${icon('close')}</button></div><h2 id="workshop-title">Najpierw problem.<br>Potem rozwiązanie.</h2><p>Wypełnij pola. Otrzymasz prosty szkic Markdown do dalszej rozmowy z zespołem — bez generowania treści przez AI.</p><form id="intent-form" autocomplete="off"><label>Jaki problem obserwujesz?<textarea name="problem" required maxlength="2000" placeholder="Np. początkujący czytelnik nie rozumie, jak pracować z agentem."></textarea></label><label>Kto ma odczuć zmianę?<input name="audience" required maxlength="300" placeholder="Np. PO lub SM poznający AI-Native SDLC" /></label><label>Jaki efekt chcesz uzyskać?<textarea name="outcome" required maxlength="2000" placeholder="Co użytkownik będzie mógł zrobić lub osiągnąć?"></textarea></label><div class="form-columns"><label>Co wchodzi do zakresu?<textarea name="scope" required maxlength="2000" placeholder="Pierwszy mały rezultat"></textarea></label><label>Co jest poza zakresem?<textarea name="excluded" required maxlength="2000" placeholder="Czego teraz nie robimy?"></textarea></label></div><label>Jak sprawdzisz efekt?<textarea name="measure" required maxlength="2000" placeholder="Wskaźnik, baseline i okno pomiaru — lub jawnie: do ustalenia."></textarea></label><button class="button primary" type="submit">Ułóż szkic intent.md ${icon('arrow')}</button></form><div id="intent-output" hidden><span class="eyebrow green">Twój szkic — do weryfikacji</span><pre id="intent-preview"></pre><p class="small muted">Szablon nie ocenia jakości ani kompletności intencji. Uzupełnij właściciela, dowody, ograniczenia i ryzyka z zespołem.</p><div class="output-actions"><button class="button secondary" data-action="download-intent">Pobierz .md ${icon('download')}</button><button class="text-button" data-action="edit-intent">Wróć do edycji ${icon('edit')}</button></div></div></dialog><div id="toast" class="toast" role="status" aria-live="polite"></div>`;
}
let intentDraft = '';
function notify(text) {
  const toast = document.querySelector('#toast'); toast.textContent = text; toast.classList.add('visible');
  clearTimeout(notify.timer); notify.timer = setTimeout(() => toast.classList.remove('visible'), 3000);
}
function download(filename, text) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a');
  link.href = url; link.download = filename; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Plik Markdown jest gotowy do pobrania.');
}

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action]'); if (!button) return;
  const { action, value } = button.dataset;
  if (action === 'sources') document.querySelector('#sources-dialog').showModal();
  else if (action === 'close-dialog') button.closest('dialog').close();
  else if (action === 'workshop') document.querySelector('#workshop-dialog').showModal();
  else if (action === 'view-artifact') {
    state.artifact = Number(value); state.annotation = 0; switchModule('artifacts', true);
  }
  else if (action === 'open-resource') {
    if (button.dataset.resource === 'artifact') {
      const index = artifacts.findIndex(artifact => artifact.id === value);
      if (index < 0) return;
      state.artifact = index; state.annotation = 0;
      switchModule('artifacts', true, button.id);
    } else if (button.dataset.resource === 'backlog') switchModule('backlog', true, button.id);
  }
  else if (action === 'return-from-material') returnFromMaterial();
  else if (action === 'module') {
    if (materialOrigin?.module === value) returnFromMaterial();
    else switchModule(value, isMaterial(value) || !button.closest('.module-tabs'), button.id);
  }
  else if (action === 'process-block') {
    const index = Number(value);
    if (!Number.isInteger(index) || index < 0 || index >= processBlocks[stages[state.stage].id].length) return;
    state.processBlock = index;
    renderPanel();
    document.querySelector(`[data-action="process-block"][data-value="${index}"]`)?.focus({ preventScroll: true });
  }
  else if (action === 'plan-role') {
    if (!['po', 'sm', 'dev', 'stakeholder'].includes(value)) return;
    state.planRole = value;
    document.querySelectorAll('[data-action="plan-role"]').forEach(person => person.setAttribute('aria-pressed', person.dataset.value === value));
    document.querySelector('#plan-role-description').innerHTML = planRoleDescription(value);
  }
  else if (action === 'role') {
    state.role = value === 'sm' ? 'sm' : 'po'; persist();
    document.querySelectorAll('[data-action="role"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.value === state.role)); renderPanel();
  } else if (['stage', 'artifact', 'annotation', 'scenario'].includes(action)) {
    const index = Number(value);
    const maximum = { stage: stages.length, artifact: artifacts.length, annotation: artifacts[state.artifact].sections.length, scenario: scenarios.length }[action];
    if (!Number.isInteger(index) || index < 0 || index >= maximum) return;
    const fromStepNavigation = action === 'stage' && button.getAttribute('role') !== 'tab';
    state[action] = index;
    if (action === 'stage') state.processBlock = 0;
    if (action === 'artifact') state.annotation = 0;
    renderPanel();
    if (fromStepNavigation) {
      const heading = document.querySelector('.stage-title h3');
      heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true });
      document.querySelector('.stage-detail').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    } else {
      document.querySelector(`[data-action="${action}"][data-value="${value}"][role="tab"], [data-action="${action}"][data-value="${value}"]`)?.focus({ preventScroll: true });
    }
  } else if (action === 'download-website-intent') download('intent.md', websiteIntent);
  else if (action === 'download-artifact') download(`${artifacts[state.artifact].id}-przyklad.md`, artifactMarkdown(artifacts[state.artifact]));
  else if (action === 'answer') { state.selected = Number(value); renderPanel(); document.querySelector(`[data-action="answer"][data-value="${value}"]`)?.focus({ preventScroll: true }); }
  else if (action === 'check-answer' && state.selected != null) {
    state.answers[state.question] = state.selected; persist(); renderPanel(); document.querySelector('[data-action="next-question"]')?.focus({ preventScroll: true });
  } else if (action === 'next-question') {
    state.question++; state.selected = null; state.showResults = state.question >= questions.length; renderPanel(); document.querySelector('.quiz-card h3, .quiz-result h3')?.setAttribute('tabindex', '-1'); document.querySelector('.quiz-card h3, .quiz-result h3')?.focus({ preventScroll: true });
  } else if (action === 'retry') { state.answers = []; state.question = 0; state.selected = null; state.showResults = false; persist(); renderPanel(); }
  else if (action === 'download-intent') download('intent.md', intentDraft);
  else if (action === 'edit-intent') { document.querySelector('#intent-output').hidden = true; document.querySelector('#intent-form').hidden = false; document.querySelector('[name="problem"]').focus(); }
});
app.addEventListener('input', event => {
  if (event.target.matches('#intent-form input, #intent-form textarea')) event.target.setCustomValidity('');
});
app.addEventListener('submit', event => {
  if (event.target.id !== 'intent-form') return;
  event.preventDefault();
  for (const field of event.target.querySelectorAll('input, textarea')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Wpisz treść, nie same spacje.');
    if (!field.reportValidity()) return;
  }
  const data = new FormData(event.target);
  // Plain text only: user input is never inserted as HTML.
  intentDraft = `# Intent — szkic do omówienia\n\nOwner: do ustalenia\nStatus: Draft — brak akceptacji\n\n## Problem\n${data.get('problem').trim()}\n\n## Użytkownicy\n${data.get('audience').trim()}\n\n## Oczekiwany efekt\n${data.get('outcome').trim()}\n\n## Zakres\n${data.get('scope').trim()}\n\n## Poza zakresem\n${data.get('excluded').trim()}\n\n## Hipoteza sukcesu i pomiar\n${data.get('measure').trim()}\n\n## Dowody, ograniczenia i ryzyka\nDo uzupełnienia z zespołem.\n\n## Decyzja\nDo review. Akceptacja wymaga tożsamości osoby i wskazania konkretnej wersji.\n`;
  document.querySelector('#intent-preview').textContent = intentDraft;
  event.target.hidden = true; document.querySelector('#intent-output').hidden = false;
  document.querySelector('[data-action="download-intent"]').focus();
});
app.addEventListener('keydown', event => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab) return;
  const list = tab.closest('[role="tablist"]');
  const vertical = list.getAttribute('aria-orientation') === 'vertical';
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End', ...(vertical ? ['ArrowDown', 'ArrowUp'] : [])].includes(event.key)) return;
  event.preventDefault();
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(tab);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
  const target = tabs[next], { action, value } = target.dataset;
  target.click(); document.querySelector(`[data-action="${action}"][data-value="${value}"][role="tab"]`)?.focus({ preventScroll: true });
});
function route() {
  const path = location.hash.slice(1) || '/';
  if (path === '/o-mnie' || path === '/o-stronie') about(); else guide();
  window.scrollTo(0, 0);
}
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus({ preventScroll: true });
  document.querySelector('#main').scrollIntoView({ block: 'start' });
});
window.addEventListener('hashchange', route);
route();
