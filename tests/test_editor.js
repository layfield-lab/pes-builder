// Run with node --test tests/test_editor.js from the repository root.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('pes-builder.html', 'utf8');
const context = {};
for (const name of ['table', 'gaussian']) {
  const start = source.indexOf('function ' + name + '(');
  assert.ok(start > 0);
  vm.runInNewContext(source.slice(start, source.indexOf('\n}', start) + 2), context);
}
test('paste a spreadsheet and keep signed numbers', () => {
  const result = context.table('stage\tA\tB\nR\t0\t-2.1e1\nP\t-5\t+3');
  assert.equal(result.data[0][1], -21);
  assert.equal(result.stages[1], 'P');
});
test('reject incomplete rows and duplicate path names', () => {
  assert.throws(() => context.table('s,A\nR,1\nP,'));
  assert.throws(() => context.table('s,A,A\nR,1,2\nP,3,4'));
});
test('distinguish the last SCF value from thermal quantities', () => {
  const job = 'SCF Done: E(X) = -1.2\nSCF Done: E(X) = -1.3D+00\n' +
    'Sum of electronic and thermal Free Energies= -1.1\nNormal termination of Gaussian';
  assert.match(context.gaussian(job), /E = -1.3 .*G = -1.1/);
  assert.throws(() => context.gaussian(job + job));
  assert.throws(() => context.gaussian(job + '\nError termination'));
  assert.throws(() => context.gaussian('SCF Done: E(X) = -1.2'));
});
