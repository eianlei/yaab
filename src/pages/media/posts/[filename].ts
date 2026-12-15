import { readFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';

const imageDirectory = join(process.cwd(), 'content', 'posts', 'images');
const contentTypes: Record<string, string> = {
	'.gif': 'image/gif',
	'.jpeg': 'image/jpeg',
	'.jpg': 'image/jpeg',
	'.png': 'image/png',
	'.webp': 'image/webp',
};

export async function getStaticPaths() {
	const { readdir } = await import('node:fs/promises');
	const filenames = await readdir(imageDirectory);

	return filenames
		.filter((filename) => contentTypes[extname(filename).toLowerCase()])
		.map((filename) => ({ params: { filename } }));
}

export async function GET({ params }: { params: { filename?: string } }) {
	const filename = params.filename;
	if (!filename || basename(filename) !== filename) {
		return new Response('Not found', { status: 404 });
	}

	const type = contentTypes[extname(filename).toLowerCase()];
	if (!type) {
		return new Response('Unsupported media type', { status: 415 });
	}

	try {
		const image = await readFile(join(imageDirectory, filename));
		return new Response(image, {
			headers: {
				'Content-Type': type,
				'Cache-Control': 'public, max-age=31536000, immutable',
			},
		});
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			return new Response('Not found', { status: 404 });
		}
		throw error;
	}
}
