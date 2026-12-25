import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import exifr from 'exifr';
import sharp from 'sharp';

export interface ImageMetadata {
	filename: string;
	dateTaken: string;
	dimensions: string;
	fileSizeKb: string;
}

const imageExtensions = new Set(['.gif', '.jpeg', '.jpg', '.png', '.webp']);

export async function getImageMetadata(directory: string): Promise<ImageMetadata[]> {
	const filenames = (await readdir(directory))
		.filter((filename) => imageExtensions.has(extname(filename).toLowerCase()))
		.sort((first, second) => first.localeCompare(second, 'en'));

	return Promise.all(
		filenames.map(async (filename) => {
			const path = join(directory, filename);
			const [fileStats, metadata, imageData] = await Promise.all([
				stat(path),
				sharp(path).metadata(),
				readFile(path),
			]);
			const exif = await exifr
				.parse(imageData, { pick: ['DateTimeOriginal', 'CreateDate'] })
				.catch(() => undefined);
			const date = exif?.DateTimeOriginal ?? exif?.CreateDate;

			return {
				filename,
				dateTaken: date instanceof Date ? date.toISOString().slice(0, 10) : '',
				dimensions: metadata.width && metadata.height ? `${metadata.width} × ${metadata.height}` : '',
				fileSizeKb: (fileStats.size / 1024).toFixed(1),
			};
		})
	);
}
