import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stages, artifacts, scenarios, questions, artifactMarkdown } from '../src/content.js';
import { websiteIntent } from '../src/case-study.js';

test('all course data and exports leave the old case study behind', () => {
  const text = JSON.stringify({ stages, artifacts, scenarios, questions, exports: artifacts.map(artifactMarkdown) });
  assert.doesNotMatch(text, /ADO-1234|status zgłoszenia|własnego zgłoszenia|obsługa reklamacji/iu);
  assert.ok(artifactMarkdown(artifacts[0]).startsWith(websiteIntent));
  assert.match(websiteIntent, /szkic edukacyjny, nie zatwierdzony dokument/);
  assert.match(websiteIntent, /Nie mamy jeszcze wyników badania/);
});

test('local portrait assets retain attribution and contain no active or external resources', () => {
  const headOutlines = new Set();
  for (const id of ['po', 'sm', 'dev', 'stakeholder']) {
    const svg = readFileSync(new URL(`../public/characters/${id}.svg`, import.meta.url), 'utf8');
    assert.match(svg, /<dc:creator>Lisa Wischofsky<\/dc:creator>/);
    headOutlines.add(svg.match(/<path d="([^"]+)"/)[1]);
    assert.match(svg, /CC0 1.0/);
    assert.doesNotMatch(svg, /<(?:script|foreignObject|image|use)\b|\son\w+\s*=|\b(?:xlink:)?href\s*=/i);
  }
  assert.equal(headOutlines.size, 4, 'Each portrait must have a distinct head outline');
});
