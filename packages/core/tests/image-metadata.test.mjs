import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';
import { getImageMetadata } from '../src/lib/image-metadata.ts';

const pageImages = join(process.cwd(), 'content', 'pages', 'images');
const postImages = join(process.cwd(), 'content', 'posts', 'images');

test('reads image metadata with and without EXIF dates', async () => {
	const [pages, posts] = await Promise.all([
		getImageMetadata(pageImages),
		getImageMetadata(postImages),
	]);
	const photo = pages.find((image) => image.filename === '20220213_132141.jpg');
	const png = posts.find((image) => image.filename === 'markdown-cheat-sheet.png');

	assert.match(photo.dateTaken, /^\d{4}-\d{2}-\d{2}$/);
	assert.match(photo.dimensions, /^\d+ × \d+$/);
	assert.ok(Number(photo.fileSizeKb) > 0);
	assert.equal(png.dateTaken, '');
	assert.match(png.dimensions, /^\d+ × \d+$/);
});

test('closes image files before garbage collection', () => {
	const moduleUrl = new URL('../src/lib/image-metadata.ts', import.meta.url).href;
	const script = `
		import { getImageMetadata } from ${JSON.stringify(moduleUrl)};
		await Promise.all(${JSON.stringify([pageImages, postImages])}.map(getImageMetadata));
		global.gc();
		await new Promise((resolve) => setTimeout(resolve, 200));
	`;

	execFileSync(process.execPath, ['--expose-gc', '--input-type=module', '-e', script]);
});
