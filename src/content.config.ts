import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/blog" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		image: z.string().optional(),
		status: z.enum(['draft', 'published']).default('draft'),
		system_design: z.object({
			problem: z.string().optional(),
			approach: z.string().optional(),
			tradeoffs: z.string().optional(),
			outcome: z.string().optional(),
		}).optional(),
		thinking_notes: z.array(z.string()).optional(),
		focus_area: z.enum(['frontend', 'backend', 'devops', 'architecture', 'other']).default('other'),
		content: z.string(),
	}),
});

const til = defineCollection({
	loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/til" }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		category: z.string().optional(),
		content: z.string(),
	}),
});

const path = defineCollection({
	loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/path" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		nodes: z.array(z.string()), // Array of IDs (e.g. blog-scaling-with-microservices)
	}),
});

export const collections = { blog, til, path };
