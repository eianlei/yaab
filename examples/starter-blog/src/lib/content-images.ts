const imageModules = import.meta.glob<string>(
	['../../content/pages/images/*', '../../content/posts/images/*'],
	{
		eager: true,
		import: 'default',
		query: '?url',
	}
);

const imageUrls = new Map(
	Object.entries(imageModules).map(([path, url]) => [
		path.slice(path.lastIndexOf('/') + 1),
		url,
	])
);

export function getContentImageUrl(filename: string): string | undefined {
	return imageUrls.get(filename.replace(/^\/images\//, ''));
}
