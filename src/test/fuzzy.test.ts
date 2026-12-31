// Checks what the search box finds, and in what order. Depends on: media/fuzzy.js.
import * as assert from 'assert';

const { score }: { score(query: string, name: string): number } = require('../../media/fuzzy.js');

suite('Fuzzy search', () => {
	test('finds skipped letters, typos and words in any order', () => {
		assert.ok(score('gthist', 'Git History'));
		assert.ok(score('dokcer', 'Docker'));
		assert.ok(score('history git', 'Git History'));
	});

	test('ignores names that do not match every word', () => {
		assert.strictEqual(score('git python', 'Git History'), 0);
		assert.strictEqual(score('zzzz', 'Docker'), 0);
	});

	test('scores closer matches higher', () => {
		const scores = ['Docker', 'Docker DX', 'My Docker', 'Dcoker'].map(name => score('docker', name));
		assert.deepStrictEqual(scores, [...scores].sort((a, b) => b - a));
		assert.strictEqual(new Set(scores).size, scores.length);
	});
});
