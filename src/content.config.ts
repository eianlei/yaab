import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const taxonomy = z
	.union([z.string(), z.array(z.string())])
	.nullable()
	.optional();

const frontmatter = {
	title: z.string(),
	date: z.coerce.date().optional(),
	categories: taxonomy,
	tags: taxonomy,
	coverImage: z.string().optional(),
};

const posts = defineCollection({
	loader: glob({ base: './content/posts', pattern: '**/*.md' }),
	schema: z.object(frontmatter),
});

const pages = defineCollection({
	loader: glob({ base: './content/pages', pattern: '**/*.md' }),
	schema: z.object(frontmatter),
});

export const collections = { posts, pages };
