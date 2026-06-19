import { getCollection, type CollectionEntry } from 'astro:content';

export const POSTS_PER_PAGE = 6;

export type BlogPost = CollectionEntry<'blog'>;

export function getPostSlug(post: BlogPost) {
	return post.id.replace(/\.mdx$/, '');
}

export function getTagSlug(tag: string) {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function sortPosts(posts: BlogPost[]) {
	return [...posts].sort((a, b) => {
		const aDate = a.data.pubDate ? new Date(a.data.pubDate).getTime() : 0;
		const bDate = b.data.pubDate ? new Date(b.data.pubDate).getTime() : 0;

		return bDate - aDate;
	});
}

export async function getBlogPosts() {
	return sortPosts(await getCollection('blog'));
}

export function getAllTags(posts: BlogPost[]) {
	const tags = new Map<string, string>();

	posts.forEach((post) => {
		post.data.tags?.forEach((tag) => {
			tags.set(getTagSlug(tag), tag);
		});
	});

	return [...tags.entries()]
		.map(([slug, label]) => ({ slug, label }))
		.sort((a, b) => a.label.localeCompare(b.label));
}

export function filterPostsByTag(posts: BlogPost[], tagSlug: string) {
	return posts.filter((post) => post.data.tags?.some((tag) => getTagSlug(tag) === tagSlug));
}

export function paginatePosts(posts: BlogPost[], page: number, perPage = POSTS_PER_PAGE) {
	const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
	const currentPage = Math.min(Math.max(page, 1), totalPages);
	const start = (currentPage - 1) * perPage;

	return {
		currentPage,
		totalPages,
		posts: posts.slice(start, start + perPage),
	};
}
