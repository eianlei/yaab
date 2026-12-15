# YAAB (Yet Another Astro Blogger)

**Yet Another Astro Blogger**

*Blog like WordPress. Publish like Astro.*
![YAAB front page](content/posts/yaab_frontpage.png)

See example at https://yaab.ianleiman.com/ and more documentation.

YAAB is an open-source, self-hosted, Markdown-first blogging platform built with Astro. While there are many, many examples how to do blogs with Astro, I did not find the one I wanted, so I made this one.

YAAB presentation is inspired by the WordPress [Hestia](https://themeisle.com/themes/hestia/) theme. YAAB combines the familiar content management experience of WordPress with the simplicity, portability, and performance of Astro-generated static websites. 

Built with [Astro 7](https://astro.build/), [Vue 3](https://vuejs.org/) islands for interactive UI, and [Tailwind CSS 4](https://tailwindcss.com/). Content lives in Markdown under `content/`; the build outputs a fully static site in `dist/`.

---

 
## For content authors

You do not need WordPress or a CMS runtime. **Authors edit files in the git repository** (or a copy that is merged and deployed). Every content change requires a new **`pnpm run build`** before the public site updates.

## Can YAAB blog be hacked?

The published YAAB site is a static set of HTML, CSS, JavaScript, and image files. Unlike a traditional WordPress blog, it has no WordPress runtime, PHP application, database, login page, or server-side editor exposed to visitors, which removes many common web-application attack paths. 

This greatly reduces the attack surface, but it does not make the entire system impossible to compromise: you must of course protect the GitHub repository, build environment, VPS or hosting account, DNS, deployment credentials, and third-party dependencies.


## Configuring the main menu

Add menu entries to the `navigation` list in [site.yaml](site.yaml). Each regular page entry needs a `label` and an `href`; `icon` is optional and uses a Material Symbols icon name. The `href` should match the page route generated from the Markdown filename:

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

Each `.md` file starts with YAML frontmatter validated by [src/content.config.ts](src/content.config.ts):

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
- **Categories and tags** appear on the page and power taxonomy URLs; slug rules strip accents and non-alphanumeric characters (see `src/lib/content-taxonomy.ts`). Labels with the same slug share one listing, which includes entries from all matching labels.

### Site-wide settings (not per article)

Edit **`site.yaml`** to change site name, canonical URL, legacy URL reference, landing hero image and height, top navigation links, and UI numbers (posts per page, landing batch size, sidebar recent count). Invalid YAML fails at build time with explicit errors from `src/lib/site-config.ts`.

### Importing from WordPress

Importing from WordPress to Markdown can be done with many tools. For example:  [wordpress-export-to-markdown](https://github.com/lonekorean/wordpress-export-to-markdown)). Copy or sync exported `pages/` and `posts/` (with their `images/` folders) into `content/`.  

### Before publishing

1. Save Markdown and images under `content/`.
2. Run `pnpm run build` locally and fix any schema or YAML errors.
3. Deploy the **`dist/`** output (see below). There is no server-side editor in production.



---

## Installation and deployment

### Requirements

- **Node.js** ≥ 22.23.4 (see `package.json` `engines`)
- **pnpm** 

### Install Node.js and pnpm

If needed, install **Node.js 22.23.4 or newer** from the [official Node.js download page](https://nodejs.org/en/download). Choose the current LTS release and restart your terminal after installation.

For easier switching between projects, using a Node version manager is recommended. On Windows, install [nvm-windows](https://github.com/coreybutler/nvm-windows); on macOS or Linux, use [nvm](https://github.com/nvm-sh/nvm). After installing the version manager, select the minimum version supported by this project:

```bash
nvm install 22.23.4
nvm use 22.23.4
```

Then install pnpm globally using npm:

```bash
npm install --global pnpm
```

Verify that both tools are available and that the Node.js version meets the project requirement:

```bash
node --version
pnpm --version
```

The Node.js version must be `22.23.4` or newer. If `pnpm` is not recognized after installation, close and reopen the terminal so its global npm bin directory is added to `PATH`.

### Local setup

To work on your own copy, open the repository on GitHub, select **Fork**, choose your GitHub account, and create the fork. Then clone your fork locally:

```bash
git clone https://github.com/<your-github-user>/yaab.git
cd yaab
pnpm install --frozen-lockfile
pnpm run build
```

Optionally add the original repository as an `upstream` remote so you can pull future changes:

```bash
git remote add upstream https://github.com/eianlei/yaab.git
git fetch upstream
```

To start the development server using the locally installed Astro CLI, run `pnpm exec astro dev --background`, then open [http://localhost:4321](http://localhost:4321). Manage the background server with `pnpm exec astro dev stop`, `pnpm exec astro dev status`, and `pnpm exec astro dev logs`.

Production build check:

```bash
pnpm run build
pnpm run preview
```

Output directory: **`dist/`** (static HTML, assets, and generated routes).

### Package scripts

| Command | Action |
|---------|--------|
| `pnpm run dev` | Development server with hot reload |
| `pnpm run build` | Production static build to `dist/` |
| `pnpm run preview` | Serve `dist/` locally |
| `pnpm run astro -- …` | Astro CLI (for example, `astro check`) |

### Production deployment (typical)

The output is a static site: Node is needed only on the build machine, while a web server can serve **`dist/`** as plain files.

On the server after pulling the desired git revision:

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
site.yaml              → navigation, branding, UI constants (read at build time)
content/               → Astro content collections (posts, pages)
src/
  content.config.ts    → collection loaders + Zod schemas
  pages/               → routes (index, search, taxonomy, image APIs, embeds)
  layouts/             → SiteLayout (header, hero, sidebar, footer)
  components/          → Astro + Vue (infinite list, lightbox, TOC, cards)
  lib/                 → config, taxonomy, image URLs, EXIF metadata
  styles/              → global and site CSS (Tailwind via Vite plugin)
public/                → static assets not processed as content
astro.config.mjs       → Vue integration, Tailwind Vite plugin
```

- **Rendering model:** Static generation for posts, pages, years, categories, and tags. Vue is used with `client:load` or `client:only` where client-side behavior is needed, such as infinite scrolling, the sidebar toggle, and the image lightbox.
- **Content collections:** Defined in `src/content.config.ts` with `glob` loaders on `content/posts/**/*.md` and `content/pages/**/*.md`.
- **Images:**
  - Cover and bundled images: `src/lib/content-images.ts` (`import.meta.glob` on `content/*/images/*`).
  - Raw file serving for tables/lightbox: `src/pages/media/posts/[filename].ts` and `media/pages/[filename].ts`.
  - EXIF/size metadata for `/all-images/`: `src/lib/image-metadata.ts` (uses `exifr`).
- **Search:** `/search/` pre-renders all entries; filtering and pagination run in a small inline client script (no external search service).
- **External integration:** `/divelogs/` embeds the dive logbook SPA in an iframe (`embedded` layout mode hides extra chrome).
- **Image gallery:** `/kuvat/` embeds the external diving-photo gallery.

### Key routes

| Path | Purpose |
|------|---------|
| `/` | Latest posts (Vue infinite list) |
| `/posts/[slug]/` | Blog post |
| `/pages/[slug]/` | Static page |
| `/search/` | Full-text search (client-side filter) |
| `/year/[year]/`, `/category/[category]/`, `/tag/[tag]/` | Taxonomy listings |
| `/archive/` | Post list with `?year=` / `?category=` filters |
| `/divelogs/` | Embedded dive logs |
| `/kuvat/` | Embedded diving photos |
| `/all-posts/`, `/all-pages/`, `/all-images/` | Maintainer indexes |
| `/media/posts/[filename]`, `/media/pages/[filename]` | Direct image bytes |

### Configuration files

- **`astro.config.mjs`** — Vue integration, Tailwind through Vite, Gemoji Markdown support, and external-link processing.
- **`site.yaml`** — Single source for site identity, canonical and legacy URLs, navigation, landing-page settings, UI limits, and the content directory.
- **`tsconfig.json`** — TypeScript paths for Astro strict checking.

### Updating Astro

Astro is managed with pnpm. Check available versions from [Astro site blog](https://astro.build/blog/), update the dependency and lockfile together, then run a production build. Example how to update to Astro 7.5.1:

```powershell
pnpm outdated astro
pnpm add astro@~7.5.1
pnpm run build
```

The `~7.5.1` range keeps Astro on the 7.5 release line while allowing compatible patch updates. When moving to a newer minor or major release, replace the version in the `pnpm add` command, review the Astro and integration release notes, and verify the site with `pnpm run build` before deploying `dist/`.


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


