/// <reference types="node" />

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { topics } from '../src/exercise/content/topics.ts';
import { getScore, sessionReducer, startSession, type Session } from '../src/exercise/session.ts';

test('topic IDs are unique', () => {
  assert.ok(topics.length > 0);
  assert.equal(new Set(topics.map(topic => topic.id)).size, topics.length);
});

for (const topic of topics) {
  const { questions, options } = topic;

  test(`${topic.id} has distinct IDs, valid solutions and feedback for each choice`, () => {
    assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
    assert.notEqual(options[0].id, options[1].id);
    for (const question of questions) {
      assert.ok(options.some(option => option.id === question.correctId), question.id);
      assert.ok(question.explanation.trim(), question.id);
      assert.ok(question.correction.trim(), question.id);
    }
  });

  test(`${topic.id} allows changes before checking and locks the submitted choice`, () => {
    const start = startSession(topic);
    assert.strictEqual(sessionReducer(start, { type: 'check' }), start);
    assert.strictEqual(sessionReducer(start, { type: 'select', id: 'unknown' }), start);

    const first = sessionReducer(start, { type: 'select', id: options[0].id });
    assert.strictEqual(sessionReducer(first, { type: 'continue' }), first);
    const changed = sessionReducer(first, { type: 'select', id: options[1].id });
    const checked = sessionReducer(changed, { type: 'check' });
    assert.equal(checked.phase, 'reviewing');
    assert.equal(checked.selection, options[1].id);
    assert.strictEqual(sessionReducer(checked, { type: 'check' }), checked);
    assert.strictEqual(sessionReducer(checked, { type: 'select', id: options[0].id }), checked);

    const next = sessionReducer(checked, { type: 'continue' });
    assert.deepEqual(next.answers, [options[1].id]);
    assert.strictEqual(sessionReducer(next, { type: 'continue' }), next);
  });

  for (const scenario of ['all correct', 'all incorrect', 'mixed']) {
    test(`${topic.id} scores ${scenario} answers and resets on retry`, () => {
      let session: Session = startSession(topic);
      let expectedScore = 0;
      for (const [index, question] of questions.entries()) {
        assert.equal(session.phase, 'answering');
        assert.equal(session.selection, null);
        assert.equal(session.answers.length, index);

        const correct = scenario === 'all correct' || (scenario === 'mixed' && index % 2 === 0);
        const choice = options.find(option => (option.id === question.correctId) === correct);
        assert.ok(choice);
        if (correct) expectedScore++;
        session = sessionReducer(session, { type: 'select', id: choice.id });
        session = sessionReducer(session, { type: 'check' });
        session = sessionReducer(session, { type: 'continue' });
      }

      assert.equal(session.phase, 'complete');
      assert.equal(getScore(session), expectedScore);
      assert.deepEqual(sessionReducer(session, { type: 'retry' }), startSession(topic));
    });
  }
}
