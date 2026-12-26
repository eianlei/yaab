# YAAB (Yet Another Astro Blogger)

**Yet Another Astro Blogger**

*Blog like WordPress. Publish like Astro.*
![YAAB front page](examples/starter-blog/content/posts/yaab_frontpage.png)

See example at https://yaab.ianleiman.com/ and more documentation.

YAAB is an open-source, self-hosted, Markdown-first blogging platform built with Astro. While there are many, many examples how to do blogs with Astro, I did not find the one I wanted, so I made this one.

YAAB presentation is inspired by the WordPress [Hestia](https://themeisle.com/themes/hestia/) theme. YAAB combines the familiar content management experience of WordPress with the simplicity, portability, and performance of Astro-generated static websites. 

Built with [Astro 7](https://astro.build/), [Vue 3](https://vuejs.org/) islands for interactive UI, and [Tailwind CSS 4](https://tailwindcss.com/). The reusable code is published as [`@yaab/core`](https://www.npmjs.com/package/@yaab/core); the example site lives in [`examples/starter-blog`](examples/starter-blog/). A site's Markdown content is built into a fully static `dist/` directory.

**Starting a blog?** Use [yaab-starter](https://github.com/eianlei/yaab-starter)
and follow its setup instructions. It already includes `@yaab/core`.

---

 
## For content authors

You do not need WordPress or a CMS runtime. **Authors edit files in the git repository** (or a copy that is merged and deployed). Every content change requires a new **`pnpm run build`** before the public site updates.

## Can YAAB blog be hacked?

The published YAAB site is a static set of HTML, CSS, JavaScript, and image files. Unlike a traditional WordPress blog, it has no WordPress runtime, PHP application, database, login page, or server-side editor exposed to visitors, which removes many common web-application attack paths. 

This greatly reduces the attack surface, but it does not make the entire system impossible to compromise: you must of course protect the GitHub repository, build environment, VPS or hosting account, DNS, deployment credentials, and third-party dependencies.


## Configuring the main menu

Add menu entries to the `navigation` list in your site's `site.yaml` (see the [example](examples/starter-blog/site.yaml)). Each regular page entry needs a `label` and an `href`; `icon` is optional and uses a Material Symbols icon name. The `href` should match the page route generated from the Markdown filename:

```yaml
navigation:
  - label: Frontpage
    href: /
    icon: view_list
  - label: Welcome
    href: /pages/welcome/
    icon: article
  - label: About the blog
    href: /pages/about/
    icon: info
```

For example, create `content/pages/about.md` and add `/pages/about/` to the menu. The page becomes available after rebuilding the site with `pnpm run build`. The existing search menu item is a special entry using `type: search` instead of `href`:

```yaml
  - label: Search
    type: search
    icon: search
```

## Where content lives

```text
content/
  posts/           # Blog entries (*.md)
    images/        # Images for posts (referenced from frontmatter and Markdown)
  pages/           # Static pages (*.md)
    images/        # Images for pages
public/            # Site-wide static files (favicon, hero assets under /images/, etc.)
site.yaml          # Site name, URLs, navigation, UI limits, content directory name
```

Post and page **URLs** come from the Markdown filename (without `.md`), for example `content\posts\yet-another-astro-blog.md` → `/posts/yet-another-astro-blog/`.

### Frontmatter (required and optional fields)

Each `.md` file starts with YAML frontmatter validated by the site's [content configuration](examples/starter-blog/src/content.config.ts):

| Field | Required | Notes |
|--------|----------|--------|
| `title` | Yes | Page heading and `<title>` |
| `date` | Posts usually | ISO-style date; drives sorting and year archives |
| `categories` | Optional | String or list of strings |
| `tags` | Optional | String or list of strings |
| `coverImage` | Optional | Filename in the matching `images/` folder (e.g. `IMG_0442.JPG`) |

Example:

```yaml
---
title: "A new blog to replace WordPress"
date: 2026-10-27
categories:
  - blogging
  - programming
tags:
  - WordPress
  - Astro
  - CMS
coverImage: "IMG_0442.JPG"
---

This is a brand-new blog built with Astro to replace WordPress.
```

### Writing body text

- Use **standard Markdown** (headings, lists, links, images).
- Reference images in `content/posts/images/` or `content/pages/images/` using normal Markdown image syntax; build-time helpers map `coverImage` and bundled assets for optimized display where applicable.
- **Categories and tags** appear on the page and power taxonomy URLs; slug rules strip accents and non-alphanumeric characters (see [content-taxonomy.ts](packages/core/src/lib/content-taxonomy.ts)). Labels with the same slug share one listing, which includes entries from all matching labels.

### Site-wide settings (not per article)

Edit **`site.yaml`** to change site name, canonical URL, legacy URL reference, landing hero image and height, top navigation links, and UI numbers (posts per page, landing batch size, sidebar recent count). Invalid YAML fails at build time with explicit errors from [site-config.ts](packages/core/src/lib/site-config.ts).

### Importing from WordPress

Importing from WordPress to Markdown can be done with many tools. For example:  [wordpress-export-to-markdown](https://github.com/lonekorean/wordpress-export-to-markdown)). Copy or sync exported `pages/` and `posts/` (with their `images/` folders) into `content/`.  

### Before publishing

1. Save Markdown and images under `content/`.
2. Run `pnpm run build` locally and fix any schema or YAML errors.
3. Deploy the **`dist/`** output (see below). There is no server-side editor in production.



---

## Installation and deployment

### YAAB technology stack

YAAB separates reusable blog functionality from each site's content and
configuration:

- **Astro and Node.js** build Markdown content collections and site routes
  into static HTML and assets. Node.js is needed for development and builds,
  but not to serve the generated site.
- **Astro components and Vue islands** provide the layout, navigation, cards,
  taxonomy, sidebar, and table of contents, with Vue adding interactive features
  such as the infinite post list, sidebar toggle, and image lightbox.
- **Tailwind CSS and Vite** provide styling and the frontend build pipeline.
  Markdown plugins add emoji, KaTeX math, Mermaid diagrams, and external-link
  handling. Sharp and exifr handle image processing and metadata.
- **The site** owns its Markdown posts and pages, images, routes, `site.yaml`,
  content schemas, and Astro configuration. The
  [`examples/starter-blog`](examples/starter-blog/) directory shows how these
  pieces use the core package.

**pnpm** manages dependencies for the repository's workspace, which contains
`packages/core` and the example site. The example uses `workspace:*` to link
to the local core package during development; `pnpm-lock.yaml` records
dependency resolutions. An independent blog instead installs `@yaab/core`
from the npm registry and maintains its own dependency and lockfile.

**npm packaging** distributes [`@yaab/core`](https://www.npmjs.com/package/@yaab/core)
as a versioned package containing the reusable layouts, components, styles,
and helpers. It ships Astro, Vue, and TypeScript source for an Astro/Vite
project to process; it does not install a blog's routes or content. Maintainers
can use `npm pack` to create a tarball for inspection and testing before
`npm publish` releases a new version. Creating a tarball alone does not publish
it. See the [package README](packages/core/README.md) for requirements and
available imports.

### Start a blog

For most users, the recommended starting point is
[yaab-starter](https://github.com/eianlei/yaab-starter). Create your own
repository from it and follow its README to install dependencies, customize
the site, and build it. The starter already includes the published
`@yaab/core` package; you do not need to add it separately.

### Advanced: use `@yaab/core` directly

`@yaab/core` provides layouts, Astro and Vue components, styles, and helpers.
It is **not a complete blog by itself**: your site owns the routes, content,
images, `site.yaml`, and Astro configuration. You can integrate the package
into an existing Astro site or copy the example manually. See the
[package README](packages/core/README.md) for exports and integration details.

As an alternative to yaab-starter, the following Windows PowerShell or Linux
Bash commands create a separate blog from this repository's example.
Run them from the root of a clone of this repository. They create a new sibling
directory and stop if it already exists; they do not modify the example.

**Windows (PowerShell):**

```powershell
$YaabRoot = (Get-Location).Path
$Blog = Join-Path (Split-Path $YaabRoot -Parent) 'my-yaab-blog'
if (Test-Path -LiteralPath $Blog) { throw "Choose a new blog path: $Blog already exists." }
New-Item -ItemType Directory -Path $Blog
foreach ($item in @('src', 'content', 'public', 'package.json', 'astro.config.mjs', 'site.yaml', 'tsconfig.json')) {
  Copy-Item -LiteralPath (Join-Path $YaabRoot "examples\starter-blog\$item") -Destination $Blog -Recurse
}
Set-Location -LiteralPath $Blog
npm pkg set 'dependencies.@yaab/core=^0.1.1'
pnpm install
pnpm exec playwright install --only-shell chromium
pnpm run build
```

**Linux (Bash):**

```bash
YAAB_ROOT=$(pwd -P)
BLOG="$(dirname "$YAAB_ROOT")/my-yaab-blog"
if [ -e "$BLOG" ]; then
  echo "Choose a new blog path: $BLOG already exists." >&2
else
  mkdir -- "$BLOG" &&
  cp -R "$YAAB_ROOT/examples/starter-blog/src" \
        "$YAAB_ROOT/examples/starter-blog/content" \
        "$YAAB_ROOT/examples/starter-blog/public" \
        "$YAAB_ROOT/examples/starter-blog/package.json" \
        "$YAAB_ROOT/examples/starter-blog/astro.config.mjs" \
        "$YAAB_ROOT/examples/starter-blog/site.yaml" \
        "$YAAB_ROOT/examples/starter-blog/tsconfig.json" "$BLOG/" &&
  (cd "$BLOG" &&
   npm pkg set 'dependencies.@yaab/core=^0.1.1' &&
   pnpm install &&
   pnpm exec playwright install --only-shell chromium &&
   pnpm run build)
fi
```

The Linux commands build in a subshell; afterwards, use `cd "$BLOG"` to work
in the new blog directory. Playwright may also require system libraries on
Linux; follow its installation guidance if the build reports missing libraries.

The `npm pkg set` step replaces the example's `workspace:*` dependency with
the published npm package. Playwright's headless Chromium is needed by the
example's Mermaid renderer. If a command fails, resolve the error before
continuing. The resulting `pnpm-lock.yaml` records the installed package versions.

**Before deploying**, review or replace all example posts, images, frontmatter,
EXIF metadata, links, and attributions; use only content you may redistribute.
Keep the `content/posts/images` and `content/pages/images` directories, even if
empty (Git does not track empty directories, so add a placeholder if needed).
Set your own site name, URLs, navigation, and hero image in `site.yaml`.
Review `src/middleware.ts`: it redirects some development requests to the
original author's diving site and may not be appropriate for your blog.
Before committing your blog, add a `.gitignore` for `node_modules/`, `dist/`,
`.astro/`, and any environment or secret files; keep the lockfile.

From your blog directory, run `pnpm exec astro dev --background` and open
`http://localhost:4321/`. Use `pnpm exec astro dev status`,
`pnpm exec astro dev logs`, and `pnpm exec astro dev stop` to manage it.
Run `pnpm run build` after edits and deploy your blog's `dist/` directory.

To add the package to an **existing** Astro site, install compatible Astro,
Vue, and Tailwind dependencies along with `@yaab/core`, and follow the
[package setup instructions](packages/core/README.md). In particular, configure
the Vue and Tailwind integrations and the `@yaab-site/content-images` alias,
provide `site.yaml` and the content collections, and create the routes. The
package expects an Astro/Vite consumer and does not create these files for you.

To update an independent blog later, run `pnpm outdated @yaab/core` and
`pnpm update @yaab/core` from its directory, review the changed lockfile, and
rebuild and test. The `^0.1.1` range accepts later `0.1.x` releases, not
`0.2.0`; installing a version outside that range requires an explicit
dependency update and review of any breaking changes.

### Requirements

- **Node.js** ≥ 22.23.4; `@yaab/core` has an Astro `~7.5.1` peer dependency.
- **pnpm**; this workspace specifies pnpm 12.29.0.

### Install Node.js and pnpm

If needed, install **Node.js 22.23.4 or newer** from the [official Node.js download page](https://nodejs.org/en/download). Choose the current LTS release and restart your terminal after installation.

For easier switching between projects, using a Node version manager is recommended. On Windows, install [nvm-windows](https://github.com/coreybutler/nvm-windows); on macOS or Linux, use [nvm](https://github.com/nvm-sh/nvm). After installing the version manager, select the minimum version supported by this project:

```bash
nvm install 22.23.4
nvm use 22.23.4
```

Then install pnpm globally using npm:

```bash
npm install --global pnpm@12.29.0
```

Verify that both tools are available and that the Node.js version meets the project requirement:

```bash
node --version
pnpm --version
```

The Node.js version must be `22.23.4` or newer. If `pnpm` is not recognized after installation, close and reopen the terminal so its global npm bin directory is added to `PATH`.

### Develop this repository

To develop the core package and example together, fork and clone this
repository, then install the workspace:

```bash
git clone https://github.com/<your-github-user>/yaab.git
cd yaab
pnpm install --frozen-lockfile
```

Optionally add the original repository as an `upstream` remote so you can pull future changes:

```bash
git remote add upstream https://github.com/eianlei/yaab.git
git fetch upstream
```

Run the site commands from `examples/starter-blog`, so the package reads the
example's `site.yaml` and content. For example, in PowerShell:

```powershell
Set-Location examples\starter-blog
pnpm exec playwright install --only-shell chromium
pnpm exec astro dev --background
pnpm exec astro dev status
pnpm run build
pnpm run preview
```

Stop the development server with `pnpm exec astro dev stop`. The example's
output is `examples/starter-blog/dist/`. Its `@yaab/core` dependency uses
`workspace:*`, so this tests the local package rather than the npm release.

### Package scripts

Run these commands from the example or your independent blog directory:

| Command | Action |
|---------|--------|
| `pnpm run dev` | Development server with hot reload |
| `pnpm run build` | Production static build to `dist/` |
| `pnpm run preview` | Serve `dist/` locally |
| `pnpm run astro -- …` | Astro CLI (for example, `astro check`) |

### Production deployment (typical)

The output is a static site: Node is needed only on the build machine, while a web server can serve **`dist/`** as plain files.

On the server after pulling your independent blog's desired git revision:

```bash
cd /var/www/sukellus/app   # example path
pnpm install --frozen-lockfile
pnpm run build
rsync -a --delete dist/ /var/www/sukellus/html/
```

Configure Apache `DocumentRoot` to that `html/` directory, enable TLS (e.g. Let’s Encrypt), and use directory indexes so URLs like `/posts/my-slug/` resolve to `index.html`.

Other hosts (Netlify, Cloudflare Pages, etc.) are possible because the site is static; set the build command to `pnpm run build` and publish **`dist/`**. Set `siteUrl` in `site.yaml` to match the live domain.

**Important:** Any change to `content/`, `site.yaml`, or `public/` requires a **rebuild and redeploy** of `dist/`.

---

## For developers

### Architecture overview

```text
packages/core/                  → published @yaab/core package
  src/layouts/                  → SiteLayout
  src/components/               → Astro and Vue components
  src/lib/                      → config, taxonomy, and image metadata helpers
  src/styles/                   → site CSS
examples/starter-blog/          → example consuming the workspace package
  site.yaml                     → site configuration
  content/                      → posts, pages, and images
  src/content.config.ts         → collection loaders and schemas
  src/lib/content-images.ts     → site-local image URL resolver
  src/pages/                    → routes
  public/                       → static assets
  astro.config.mjs              → Astro integrations and image resolver alias
```

- **Rendering model:** Static generation for posts, pages, years, categories, and tags. Vue is used with `client:load` or `client:only` where client-side behavior is needed, such as infinite scrolling, the sidebar toggle, and the image lightbox.
- **Content collections:** The example defines `posts` and `pages` in its `src/content.config.ts`, using `glob` loaders on `content/posts/**/*.md` and `content/pages/**/*.md`.
- **Images:**
  - Cover and bundled images: the site's `src/lib/content-images.ts` (`import.meta.glob` on `content/*/images/*`), exposed through the `@yaab-site/content-images` alias.
  - Raw file serving for tables/lightbox: the site's `src/pages/media/posts/[filename].ts` and `media/pages/[filename].ts`.
  - EXIF/size metadata for `/all-images/`: the core package's `src/lib/image-metadata.ts` (uses `exifr`).
- **Search:** `/search/` pre-renders all entries; filtering and pagination run in a small inline client script (no external search service).


### Key routes

| Path | Purpose |
|------|---------|
| `/` | Latest posts (Vue infinite list) |
| `/posts/[slug]/` | Blog post |
| `/pages/[slug]/` | Static page |
| `/search/` | Full-text search (client-side filter) |
| `/year/[year]/`, `/category/[category]/`, `/tag/[tag]/` | Taxonomy listings |
| `/archive/` | Post list with `?year=` / `?category=` filters |
| `/all-posts/`, `/all-pages/`, `/all-images/` | Maintainer indexes |
| `/media/posts/[filename]`, `/media/pages/[filename]` | Direct image bytes |

### Configuration files

- **Example `astro.config.mjs`** — Vue integration, Tailwind through Vite, Markdown plugins, and the site-image alias.
- **Example `site.yaml`** — Site identity, canonical and legacy URLs, navigation, landing-page settings, UI limits, and the content directory.
- **Example `tsconfig.json`** — Astro strict checking and the TypeScript site-image alias.

### Updating Astro

Astro is managed with pnpm. The core package currently declares `~7.5.1` as
its Astro peer dependency. Review compatibility before changing the version,
update the dependency and lockfile together, and build the site. From the
site directory, for example:

```powershell
pnpm outdated astro
pnpm add astro@~7.5.1
pnpm run build
```

The `~7.5.1` range keeps Astro on the 7.5 release line while allowing compatible patch updates. Before moving to a newer minor or major release, check the installed core package's peer requirements and the Astro and integration release notes. Verify the site with `pnpm run build` before deploying `dist/`.


### Agent / editor notes

See [AGENTS.md](AGENTS.md) for dev-server conventions and links to the relevant Astro documentation.

## License
(c) 2026 Ian Leiman

Shield: [![CC BY-NC-SA 4.0][cc-by-nc-sa-shield]][cc-by-nc-sa]

This work is licensed under a [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License][cc-by-nc-sa].

[![CC BY-NC-SA 4.0][cc-by-nc-sa-image]][cc-by-nc-sa]

 [cc-by-nc-sa]: http://creativecommons.org/licenses/by-nc-sa/4.0/
[cc-by-nc-sa-image]: https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png
[cc-by-nc-sa-shield]: https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg


