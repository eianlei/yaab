import { defineMiddleware } from 'astro:middleware';

const productionDivingLogOrigin = 'https://sukellus.leiman.fi';
const divingLogRoutePattern =
	/^\/(?:dives|countries|sites|trips|buddies|map|equipment|config|help|info)(?:\/|$)/;

export const onRequest = defineMiddleware((context, next) => {
	const requestUrl = new URL(context.request.url);

	if (import.meta.env.DEV && context.request.method === 'GET' && divingLogRoutePattern.test(requestUrl.pathname)) {
		const productionUrl = new URL(
			`${requestUrl.pathname}${requestUrl.search}${requestUrl.hash}`,
			productionDivingLogOrigin,
		);

		return Response.redirect(productionUrl, 307);
	}

	return next();
});
