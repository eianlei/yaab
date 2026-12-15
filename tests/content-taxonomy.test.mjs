import assert from 'node:assert/strict';
import test from 'node:test';
import { groupTaxonomy } from '../src/lib/content-taxonomy.ts';

test('groups colliding labels without duplicating entries', () => {
	const entries = [
		{ tags: ['Punainen meri', 'Punainen-meri', 'DTF'] },
		{ tags: 'punainen meri' },
		{ tags: ['dtf'] },
		{ tags: null },
	];

	assert.deepEqual(groupTaxonomy(entries, (entry) => entry.tags), [
		{ slug: 'punainen-meri', label: 'Punainen meri', entries: [entries[0], entries[1]] },
		{ slug: 'dtf', label: 'DTF', entries: [entries[0], entries[2]] },
	]);
});
