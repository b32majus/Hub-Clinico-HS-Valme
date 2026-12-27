import assert from 'node:assert/strict';
import { DERIVED } from '../src/schema/hs_schema.js';

for (const [n, a, f, fd, score, grade] of [
  [3, 0, 0, 0, 3, 'Leve'], [3, 0, 2, 0, 3, 'Leve'], [3, 0, 2, 1, 7, 'Moderado'],
  [0, 0, 5, 0, 0, 'Leve'], [0, 0, 0, 1, 4, 'Moderado'],
  [0, 1, 2, 2, 10, 'Moderado'], [1, 1, 2, 2, 11, 'Grave']
]) {
  assert.equal(DERIVED.ihs4Score({ n, a, f, fd }), score);
  assert.equal(DERIVED.ihs4Grade(score), grade);
}
assert.equal(DERIVED.ihs4Grade(''), '');
console.log('OK IHS4 clínico');
