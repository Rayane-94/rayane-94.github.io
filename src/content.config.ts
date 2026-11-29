import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Même schéma pour les projets en français (work) et en anglais (work-en).
// Un projet anglais porte le même nom de fichier que sa version française :
// l'identifiant (et donc l'URL) est tiré du chemin du fichier.
const projectSchema = z.object({
	title: z.string(),
	description: z.string(),
	publishDate: z.coerce.date(),
	tags: z.array(z.string()),
	img: z.string(),
	img_alt: z.string().optional(),
	order: z.number().optional(),
});

export const collections = {
	work: defineCollection({
		loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
		schema: projectSchema,
	}),
	'work-en': defineCollection({
		loader: glob({ base: './src/content/work-en', pattern: '**/*.md' }),
		schema: projectSchema,
	}),
};
