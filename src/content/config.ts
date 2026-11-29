import { defineCollection, z } from 'astro:content';

// Même schéma pour les projets en français (work) et en anglais (work-en).
// Un projet anglais porte le même nom de fichier que sa version française.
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
	work: defineCollection({ type: 'content', schema: projectSchema }),
	'work-en': defineCollection({ type: 'content', schema: projectSchema }),
};
