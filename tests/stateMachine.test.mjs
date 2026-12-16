import test from 'node:test';
import assert from 'node:assert/strict';
import { createSelectionMachine, SelectionStatus } from '../src/core/stateMachine.js';

const IDS = ['a', 'b', 'c'];

test('starts idle with no focus', () => {
  const m = createSelectionMachine(IDS);
  assert.deepEqual(m.state, { status: 'idle', hoverId: null, selectedId: null, focusId: null });
});

test('hover -> hovering, focus follows hover before any selection', () => {
  const m = createSelectionMachine(IDS);
  const s = m.dispatch({ type: 'hover', id: 'b' });
  assert.equal(s.accepted, true);
  assert.equal(s.status, SelectionStatus.HOVERING);
  assert.equal(s.focusId, 'b');
});

test('confirm selects the hovered exhibit; hover elsewhere -> selected-hovering', () => {
  const m = createSelectionMachine(IDS);
  m.dispatch({ type: 'hover', id: 'a' });
  let s = m.dispatch({ type: 'confirm' });
  assert.equal(s.status, SelectionStatus.SELECTED_HOVERING);
  assert.equal(s.selectedId, 'a');
  s = m.dispatch({ type: 'hover', id: 'c' });
  assert.equal(s.status, SelectionStatus.SELECTED_HOVERING);
  assert.equal(s.focusId, 'a', 'panel keeps describing the selection, not the hover');
  s = m.dispatch({ type: 'confirm' });
  assert.equal(s.selectedId, 'c', 'confirm switches selection to hovered');
});

test('hover null after select -> selected; confirm on empty space clears', () => {
  const m = createSelectionMachine(IDS);
  m.dispatch({ type: 'select', id: 'b' });
  let s = m.dispatch({ type: 'hover', id: null });
  assert.equal(s.status, SelectionStatus.SELECTED);
  s = m.dispatch({ type: 'confirm' });
  assert.equal(s.status, SelectionStatus.IDLE);
  assert.equal(s.selectedId, null);
});

test('no-op and invalid events are rejected, not thrown', () => {
  const m = createSelectionMachine(IDS);
  assert.equal(m.dispatch({ type: 'hover', id: 'nope' }).accepted, false);
  assert.equal(m.dispatch({ type: 'select', id: 'nope' }).accepted, false);
  assert.equal(m.dispatch({ type: 'confirm' }).accepted, false);
  assert.equal(m.dispatch({ type: 'clear' }).accepted, false);
  assert.equal(m.dispatch({ type: 'bogus' }).accepted, false);
  assert.equal(m.dispatch(null).accepted, false);
  m.dispatch({ type: 'hover', id: 'a' });
  assert.equal(m.dispatch({ type: 'hover', id: 'a' }).accepted, false, 'repeat hover is a no-op');
  m.dispatch({ type: 'confirm' });
  assert.equal(m.dispatch({ type: 'confirm' }).accepted, false, 're-confirming selection is a no-op');
  assert.equal(m.state.selectedId, 'a');
});

test('next/prev cycle selection with wraparound from idle and from selection', () => {
  const m = createSelectionMachine(IDS);
  assert.equal(m.dispatch({ type: 'next' }).selectedId, 'a');
  assert.equal(m.dispatch({ type: 'next' }).selectedId, 'b');
  assert.equal(m.dispatch({ type: 'prev' }).selectedId, 'a');
  assert.equal(m.dispatch({ type: 'prev' }).selectedId, 'c', 'wraps backwards');
  assert.equal(m.dispatch({ type: 'next' }).selectedId, 'a', 'wraps forwards');

  const m2 = createSelectionMachine(IDS);
  assert.equal(m2.dispatch({ type: 'prev' }).selectedId, 'c', 'prev from idle lands on last');
});

test('clear resets hover and selection; history records accepted transitions only', () => {
  const m = createSelectionMachine(IDS);
  m.dispatch({ type: 'hover', id: 'a' });
  m.dispatch({ type: 'hover', id: 'a' }); // rejected
  m.dispatch({ type: 'confirm' });
  const s = m.dispatch({ type: 'clear' });
  assert.equal(s.status, SelectionStatus.IDLE);
  assert.equal(m.history.length, 3);
  assert.deepEqual(m.history.map((h) => h.status), ['hovering', 'selected-hovering', 'idle']);
});

test('constructor rejects empty / duplicate id lists', () => {
  assert.throws(() => createSelectionMachine([]));
  assert.throws(() => createSelectionMachine(['a', 'a']));
});
