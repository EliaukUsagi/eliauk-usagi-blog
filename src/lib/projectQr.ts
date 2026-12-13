import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/qrcodes/*.{png,jpg,jpeg,webp,avif}', {
	eager: true,
	import: 'default',
});

export function getQrCode(name: string): ImageMetadata | undefined {
	for (const [path, meta] of Object.entries(files)) {
		const base = path
			.split('/')
			.pop()
			?.replace(/\.[^.]+$/, '');
		if (base === name) return meta;
	}
	return undefined;
}
