export function taxonomyValues(value: string | string[] | null | undefined): string[] {
	if (!value) {
		return [];
	}
	return Array.isArray(value) ? value : [value];
}

export function slugify(value: string): string {
	return value
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function groupTaxonomy<T>(
	entries: T[],
	values: (entry: T) => string | string[] | null | undefined
): { slug: string; label: string; entries: T[] }[] {
	const groups = new Map<string, { slug: string; label: string; entries: T[] }>();

	for (const entry of entries) {
		const seen = new Set<string>();
		for (const label of taxonomyValues(values(entry))) {
			const slug = slugify(label);
			if (seen.has(slug)) continue;
			seen.add(slug);
			let group = groups.get(slug);
			if (!group) {
				group = { slug, label, entries: [] };
				groups.set(slug, group);
			}
			group.entries.push(entry);
		}
	}

	return [...groups.values()];
}
