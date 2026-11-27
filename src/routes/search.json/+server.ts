import type { PostData } from '#lib/types.ts';

const pages = import.meta.glob('../articles/**/+page.svx', {
	query: '?data',
	import: 'default',
	eager: true
}) as unknown as Record<
	string,
	{
		metadata: {
			published: boolean;
			date: string;
			description: string;
			tags: string[];
			title: string;
		};
		plugin_data: { page: { excerpt: string } };
	}
>;

export const prerender = true;

export function GET() {
	const records: PostData[] = [];
	for (const [path, page] of Object.entries(pages)) {
		const route = path.slice('..'.length, -'/+page.svx'.length);
		if (!page.metadata.published) continue;

		records.push({
			route,
			date: page.metadata.date,
			description: page.metadata.description,
			excerpt: page.plugin_data?.page.excerpt || '',
			tags: page.metadata.tags,
			title: page.metadata.title
		});
	}
	return Response.json(records);
}
