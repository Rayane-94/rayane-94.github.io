import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

export type ProjectEntry = CollectionEntry<'work'> | CollectionEntry<'work-en'>;

/** Projets d'une langue, triés par `order` puis du plus récent au plus ancien. */
export async function getProjects(lang: Lang): Promise<ProjectEntry[]> {
	const projects: ProjectEntry[] = lang === 'en' ? await getCollection('work-en') : await getCollection('work');
	return projects.sort((a, b) => {
		const orderA = a.data.order ?? Infinity;
		const orderB = b.data.order ?? Infinity;
		if (orderA !== orderB) return orderA - orderB;
		return b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
	});
}
