import type { PostData } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const posts = (await fetch('/search.json').then((res) => res.json())) as PostData[];

	return { posts };
};
