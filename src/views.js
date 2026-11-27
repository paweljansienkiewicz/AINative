import { planView } from './plan-view.js';
import { processBlocks, processResources, processCopy as copy } from './process-blocks.js';

// Page composition is separate from the learning state and interactions.
export function aboutView({ header, footer, dialogs }) {
  return `${header()}
    <main id="main" tabindex="-1" class="home-main">
      <h1 class="about-title">O mnie</h1>
      <section class="about-section" id="about" aria-labelledby="about-heading">
        <div><span class="eyebrow">Paweł Jan Sienkiewicz</span><h2 id="about-heading">Narzędzia się zmieniają.<br>Dobre pytania zostają.</h2></div>
        <div><p>To moje miejsce na porządkowanie wiedzy o way of working: współpracy, decyzjach i dostarczaniu wartości. Pierwszy temat to AI-Native SDLC.</p><p>Zamiast kolejnej listy trendów — materiały, które możesz zbadać, przećwiczyć i odnieść do pracy swojego zespołu. Nie musisz być programistą, żeby zacząć.</p></div>
      </section>
    </main>${footer()}${dialogs()}`;
}

export function guideView({ header, footer, dialogs, icon, state, modules }) {
  return `${header(true)}
    <main id="main" tabindex="-1" class="guide-main">
      <section class="guide-hero" aria-labelledby="guide-title">
        <div class="guide-hero-copy">
          <h1 id="guide-title" translate="no">AI-Native SDLC</h1>
          <p class="editorial-headline">Najpierw potrzeba.<br><span>Potem rozwiązanie.</span></p>
        </div>
        <p class="hero-intro">Od „AI pisze kod” do świadomego tworzenia produktów. Zobacz na przykładzie tej strony, jak potrzeba staje się dokumentami, kodem i sprawdzalnym efektem.</p>
      </section>
      <section class="laboratory" id="laboratory" aria-label="Laboratorium AI-Native SDLC">
        <div class="module-tabs" role="tablist" aria-label="Moduły">${modules.filter(m => m.id !== 'artifacts' && m.id !== 'backlog').map((m, i) => `<button id="tab-${m.id}" role="tab" aria-label="0${i + 1} ${m.short}" aria-selected="${state.module === m.id}" aria-controls="module-panel" tabindex="${state.module === m.id ? '0' : '-1'}" data-action="module" data-value="${m.id}"><span class="module-number">0${i + 1}</span><span>${m.short}<small>${m.time}</small></span>${icon('chevron')}</button>`).join('')}</div>
        <section id="module-panel" class="module-panel" role="tabpanel" aria-labelledby="tab-${state.module}"></section>
        <div class="guide-bottom-note">${icon('info')}<p>Mapa współpracy, nie sześć osobnych kolejek. Testowanie towarzyszy budowaniu, etapy przenikają się, a wnioski wracają do planowania.</p></div>
      </section>
      <details class="supplementary-materials resource-library"><summary>Biblioteka materiałów</summary><p>Wracasz do przewodnika? Tutaj znajdziesz dokumenty i przykłady. Jeśli zaczynasz, poznawaj je przez odnośniki przy klockach procesu.</p><div class="module-tabs" role="tablist" aria-label="Biblioteka pomocnicza">${modules.filter(m => m.id === 'artifacts' || m.id === 'backlog').map(m => `<button id="tab-${m.id}" role="tab" aria-selected="${state.module === m.id}" aria-controls="module-panel" tabindex="${state.module === m.id ? '0' : '-1'}" data-action="module" data-value="${m.id}">${m.short}</button>`).join('')}</div></details>
      <div class="guide-colophon"><p>Na podstawie <i>The AI-Native SDLC Playbook</i> Anthropic. Przykłady, ćwiczenia i szczegółowy podział ról są autorską adaptacją.</p><button class="text-button" data-action="sources">O źródłach i granicach opracowania ${icon('diagonal')}</button></div>
    </main>${footer()}${dialogs()}`;
}

export function processView({ stages, state, icon, roleName, moduleHeading, completion }) {
  const s = stages[state.stage];
  const blocks = processBlocks[s.id];
  const selected = state.processBlock ?? 0;
  const block = blocks[selected];
  const resources = processResources[block.id] || [];
  return `${moduleHeading('', copy.title, copy.intro, copy.guidance)}
    <div class="process-map">
      <div class="flow-tabs" role="tablist" aria-label="${copy.stagesLabel}">${stages.map((stage, i) => `<button role="tab" id="stage-${stage.id}" aria-controls="stage-detail" aria-selected="${state.stage === i}" tabindex="${state.stage === i ? '0' : '-1'}" data-action="stage" data-value="${i}"><span class="flow-node">${String(i + 1).padStart(2, '0')}</span><strong>${stage.name}</strong><small>${stage.label}</small></button>`).join('')}</div>
      <div class="loop-line"><span></span>${icon('loop')} ${copy.loop}<span></span></div>
    </div>
    <article class="stage-detail" id="stage-detail" role="tabpanel" aria-labelledby="stage-${s.id}">
      <div class="process-workspace">
      <div class="process-rail">
      <div class="stage-top"><div class="stage-title"><span class="eyebrow">${s.name} / ${s.label}</span><h3>${s.question}</h3></div></div>
      <div class="process-rail-body"><p class="process-block-hint" id="block-hint">${copy.hint}</p>
      <div class="process-blocks" role="tablist" aria-orientation="vertical" aria-describedby="block-hint" aria-label="${copy.blocksLabel}">${blocks.map((b, i) => `<button class="process-block" id="block-${s.id}-${b.id}" role="tab" aria-selected="${selected === i}" aria-controls="process-block-detail" tabindex="${selected === i ? '0' : '-1'}" data-action="process-block" data-value="${i}"><span class="process-block-number">${String(i + 1).padStart(2, '0')}</span><strong>${b.title}</strong>${icon('diagonal')}</button>`).join('')}</div><p class="process-rail-note">${copy.loop}</p></div></div>
      <section class="process-block-detail" id="process-block-detail" role="tabpanel" aria-labelledby="block-${s.id}-${block.id}" tabindex="0">
        <span class="stage-counter">${copy.stage} ${state.stage + 1} ${copy.of} 6</span>
        <h4>${block.title}</h4><div class="process-detail-body"><p class="process-block-description">${block.description}</p>
        <div class="process-block-who">${icon('person')}<div><strong>${copy.who}</strong><p>${block.who}</p></div></div>
        <dl class="process-block-facts"><div><dt>${icon('spark')} ${copy.ai}</dt><dd>${block.ai}</dd></div><div><dt>${icon('person')} ${copy.human}</dt><dd>${block.human}</dd></div><div><dt>${icon('file')} ${copy.output}</dt><dd>${block.output}</dd></div><div><dt>${icon('check')} ${copy.readiness}</dt><dd>${block.readiness}</dd></div></dl>
        ${s.id === 'plan' && block.id === 'context' ? '' : `<div class="example-box"><div class="example-tag">${copy.example}</div><p>${block.example}</p></div>`}
        ${resources.length ? `<div class="context-resources" aria-label="Materiały do tego kroku">${resources.map(resource => `<button class="text-button" id="resource-${block.id}-${resource.id || resource.type}" data-action="open-resource" data-resource="${resource.type}" data-value="${resource.id || ''}">${resource.label} ${icon('diagonal')}</button>`).join('')}</div>` : ''}</div>
      </section>
      </div>
      ${state.stage === 0 ? `<section class="process-deeper" aria-label="Przykład pracy nad intencją">${planView(state.planRole)}</section>` : ''}
      <div class="stage-navigation"><small>${copy.note}</small><div><button class="icon-button" data-action="stage" data-value="${state.stage - 1}" aria-label="${copy.previous}" ${state.stage === 0 ? 'disabled' : ''}>${icon('arrow', 'reverse-arrow')}</button><span>${s.name}</span><button class="icon-button" data-action="stage" data-value="${state.stage + 1}" aria-label="${copy.next}" ${state.stage === stages.length - 1 ? 'disabled' : ''}>${icon('arrow')}</button></div></div>
    </article>
    `;
}
