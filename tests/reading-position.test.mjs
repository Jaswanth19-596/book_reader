import test from 'node:test';
import assert from 'node:assert/strict';
import {positionKey, readPosition, writePosition} from '../public/reading-position.js';

test('same-named PDFs keep independent positions and pinned state', () => {
  const entries = new Map();
  globalThis.localStorage = {getItem: key => entries.get(key), setItem: (key,value) => entries.set(key,value)};
  const first = positionKey('pdf-a'), second = positionKey('pdf-b');
  const mark = {name:'Book.pdf', page:7, offset:0.42, pinned:true};
  assert.equal(writePosition(first, mark), true);
  writePosition(second, {...mark, page:2, pinned:false});
  assert.deepEqual(readPosition(first, 10), mark);
  assert.equal(readPosition(second, 10).page, 2);
  assert.equal(readPosition(first, 5), null);
  entries.set(first, 'invalid');
  assert.equal(readPosition(first, 10), null);
});

test('unavailable storage leaves reading possible', () => {
  globalThis.localStorage = {};
  assert.equal(readPosition('book', 10), null);
  assert.equal(writePosition('book', {}), false);
});
