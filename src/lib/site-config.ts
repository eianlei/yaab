import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

export interface LandingConfig {
	title: string;
	coverImage: string;
	heroHeight: string;
}

export interface NavigationItem {
	label: string;
	href?: string;
	type?: 'search';
	icon?: string;
}

export interface UiConfig {
	postsPerPage: number;
	landingBatchSize: number;
	cardExcerptWords: number;
	sidebarRecentCount: number;
}

export interface SiteConfig {
	schemaVersion: number;
	siteName: string;
	siteUrl: string;
	legacyUrl: string;
	landing: LandingConfig;
	navigation: NavigationItem[];
	ui: UiConfig;
	build: {
		contentDir: string;
	};
}

const configPath = join(process.cwd(), 'site.yaml');

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function readRequiredString(
	value: Record<string, unknown>,
	key: string,
	path: string
): string {
	const result = value[key];
	if (typeof result !== 'string' || result.length === 0) {
		throw new Error(`Invalid site.yaml: ${path}.${key} must be a non-empty string`);
	}
	return result;
}

function readRequiredNumber(
	value: Record<string, unknown>,
	key: string,
	path: string
): number {
	const result = value[key];
	if (typeof result !== 'number' || !Number.isFinite(result)) {
		throw new Error(`Invalid site.yaml: ${path}.${key} must be a number`);
	}
	return result;
}

function readConfig(): SiteConfig {
	const document: unknown = parse(readFileSync(configPath, 'utf8'));
	if (!isRecord(document)) {
		throw new Error('Invalid site.yaml: the root value must be an object');
	}

	const landing = document.landing;
	const ui = document.ui;
	const build = document.build;
	if (!isRecord(landing) || !isRecord(ui) || !isRecord(build)) {
		throw new Error('Invalid site.yaml: landing, ui, and build sections are required');
	}

	const navigation = document.navigation;
	if (!Array.isArray(navigation)) {
		throw new Error('Invalid site.yaml: navigation must be an array');
	}

	return {
		schemaVersion: readRequiredNumber(document, 'schemaVersion', 'root'),
		siteName: readRequiredString(document, 'siteName', 'root'),
		siteUrl: readRequiredString(document, 'siteUrl', 'root'),
		legacyUrl: readRequiredString(document, 'legacyUrl', 'root'),
		landing: {
			title: readRequiredString(landing, 'title', 'landing'),
			coverImage: readRequiredString(landing, 'coverImage', 'landing'),
			heroHeight: readRequiredString(landing, 'heroHeight', 'landing'),
		},
		navigation: navigation.map((item, index) => {
			if (!isRecord(item)) {
				throw new Error(`Invalid site.yaml: navigation[${index}] must be an object`);
			}
			const type = item.type;
			if (type !== undefined && type !== 'search') {
				throw new Error(`Invalid site.yaml: navigation[${index}].type is unsupported`);
			}
			const icon = item.icon;
			if (icon !== undefined && (typeof icon !== 'string' || icon.length === 0)) {
				throw new Error(`Invalid site.yaml: navigation[${index}].icon must be a non-empty string`);
			}
			return {
				label: readRequiredString(item, 'label', `navigation[${index}]`),
				...(item.href === undefined
					? {}
					: { href: readRequiredString(item, 'href', `navigation[${index}]`) }),
				...(type === undefined ? {} : { type }),
				...(icon === undefined ? {} : { icon }),
			};
		}),
		ui: {
			postsPerPage: readRequiredNumber(ui, 'postsPerPage', 'ui'),
			landingBatchSize: readRequiredNumber(ui, 'landingBatchSize', 'ui'),
			cardExcerptWords: readRequiredNumber(ui, 'cardExcerptWords', 'ui'),
			sidebarRecentCount: readRequiredNumber(ui, 'sidebarRecentCount', 'ui'),
		},
		build: {
			contentDir: readRequiredString(build, 'contentDir', 'build'),
		},
	};
}

export const siteConfig = readConfig();
