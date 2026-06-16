import { getCollection } from 'astro:content';

export async function getStackStats() {
	const blogs = await getCollection('blog');
	const tils = await getCollection('til');
	const allContent = [...blogs, ...tils];

	const tagCounts: Record<string, number> = {};
	const focusAreaCounts: Record<string, number> = {};

	allContent.forEach(item => {
		item.data.tags.forEach(tag => {
			tagCounts[tag] = (tagCounts[tag] || 0) + 1;
		});
		if (item.collection === 'blog') {
			const focus = item.data.focus_area;
			focusAreaCounts[focus] = (focusAreaCounts[focus] || 0) + 1;
		}
	});

	// Sort and filter top tech
	const topTech = Object.entries(tagCounts)
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5)
		.map(([name, count]) => ({ name, count, percentage: Math.round((count / allContent.length) * 100) }));

	return {
		totalNodes: allContent.length,
		topTech,
		focusAreaCounts
	};
}
