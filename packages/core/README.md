# @yaab/core

Reusable Astro layouts, components, styles, and helpers for
[YAAB (Yet Another Astro Blogger)](https://github.com/eianlei/yaab), a
Markdown-first static blog.

The package supplies presentation and helper code, not a complete site. The
consuming Astro project owns its routes, content collections, images, and
configuration. The repository's `examples/starter-blog` shows how these fit
together.

## YAAB starter

For a new blog, start with [yaab-starter](https://github.com/eianlei/yaab-starter)
and follow its setup instructions. It already depends on `@yaab/core`, so
you do not need to add the package separately. The instructions below are for
integrating the package into your own Astro site.

## Requirements for @yaab/core

- Node.js 22.23.4 or newer.
- Astro `~7.5.1`, a peer dependency.
- An Astro/Vite project with the Vue integration and Tailwind CSS Vite plugin.
  The package ships `.astro`, `.vue`, `.ts`, and CSS source files; it is not a
  standalone Node.js library.

## Manual installation

To integrate the published package into your Astro site:

```sh
pnpm add @yaab/core astro@~7.5.1 @astrojs/vue vue @tailwindcss/vite tailwindcss
```

In the YAAB repository's pnpm workspace, `examples/starter-blog` instead uses
`"@yaab/core": "workspace:*"`. Install dependencies from the workspace root
with `pnpm install`.

## Site setup

Use [yaab-starter](https://github.com/eianlei/yaab-starter) as a reference for
a complete site, including its Astro configuration and content schemas. In
particular:

1. Enable `@astrojs/vue` and `@tailwindcss/vite` in `astro.config.mjs`.
2. Provide `site.yaml` in the site's working directory. `siteConfig` reads it
   using `process.cwd()` and validates its required fields. Start Astro from
   the site directory, not the workspace root.
3. Define a `posts` content collection with `title` and optional `date`,
   `categories`, `tags`, and `coverImage` fields. The starter also defines a
   `pages` collection and supplies the blog's routes.
4. Provide a site-local `getContentImageUrl` helper and configure the Vite
   alias `@yaab-site/content-images` to point to it. The helper resolves the
   site's content images; see the starter's `src/lib/content-images.ts` and
   `astro.config.mjs`. Add the corresponding TypeScript `paths` entry if using
   TypeScript.

The layout and sidebar link to routes such as `/posts/`, `/search/`,
`/category/`, and `/tag/`. These routes are not installed by the package.
Create them in the consuming site or use the starter's route files.

## Usage

Once the site setup is in place, import individual exported modules:

```astro
---
import SiteLayout from '@yaab/core/layouts/SiteLayout.astro';
---

<SiteLayout title="About">
  <h1>About</h1>
  <p>Welcome to my blog.</p>
</SiteLayout>
```

`SiteLayout` accepts `title`, `description`, `heroImage`, and `embedded` props.
It supplies the site header, navigation, hero, sidebar, and footer. Vue
components can be imported from `@yaab/core/components/*.vue` and hydrated
with Astro's client directives where appropriate.

Helpers are available by name, without a `.ts` suffix:

```ts
import { groupTaxonomy, slugify } from '@yaab/core/lib/content-taxonomy';
import { getImageMetadata } from '@yaab/core/lib/image-metadata';
import { siteConfig } from '@yaab/core/lib/site-config';
```

Astro components, layouts, and styles use their file extensions in imports,
for example `@yaab/core/components/TableOfContents.astro` and
`@yaab/core/styles/site.css`. There is no root barrel export.

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International
(CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/).
