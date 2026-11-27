import test from 'node:test';
import assert from 'node:assert/strict';
import { stages, artifacts, scenarios, questions, artifactMarkdown } from '../src/content.js';

test('all six stages provide both role perspectives and a human decision', () => {
  assert.deepEqual(stages.map(s => s.name), ['Plan', 'Design', 'Build', 'Test', 'Deploy', 'Maintain']);
  for (const stage of stages) for (const key of ['po', 'sm', 'gate', 'ai', 'example', 'source']) assert.ok(stage[key].length > 20);
});

test('artifact examples export all sections and clearly indicate educational status', () => {
  for (const artifact of artifacts) {
    const text = artifactMarkdown(artifact);
    assert.ok(text.includes('przykład edukacyjny'));
    assert.ok(text.includes('nie zatwierdzony dokument'));
    for (const section of artifact.sections) assert.ok(text.includes(section.body));
  }
});

test('scenario identifiers are unique and cover three handoff points', () => {
  assert.equal(new Set(scenarios.map(s => s.id)).size, scenarios.length);
  for (const scenario of scenarios) assert.equal(scenario.nodes.length, 3);
});

test('all quiz questions have a valid answer and an explanation', () => {
  assert.equal(questions.length, 5);
  for (const question of questions) {
    assert.equal(question.answers.length, 3);
    assert.ok(Number.isInteger(question.correct));
    assert.ok(question.answers[question.correct]);
    assert.ok(question.explanation.length > 50);
  }
});
