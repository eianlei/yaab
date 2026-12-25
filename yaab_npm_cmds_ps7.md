# YAAB to `@yaab/core`: PowerShell 7 runbook

This is an implementation runbook, not a record of changes already made. It
adapts `plan_yaab2package.md` to the current YAAB repository. Run commands in
**PowerShell 7 (`pwsh`) on Windows**. Commands are grouped by working directory;
do not paste the Markdown fences into the shell. Run commands one at a time
and stop on errors. PowerShell cmdlet errors can be made terminating as shown
below, but native programs do not necessarily stop execution on failure:
check `$LASTEXITCODE` immediately after each Git, npm, pnpm, Node, or other
native command and stop if it is nonzero, except where an expected failure is
explicitly discussed.

The migration keeps the existing YAAB Git repository and history, creates a
pnpm workspace with a publishable core and an example, and then creates a
separate `yaab-starter` repository. The example and starter retain the current
`content\posts` and `content\pages` layout, frontmatter, and routes. They do
not use the illustrative `src\content\blog` structure in the plan.

## 0. Before starting

* Install Git, Node.js satisfying the current `package.json` engine
  (`>=22.23.4`), pnpm, and a text editor. These examples use Notepad. Ensure
  the installed pnpm version is compatible with the repository and record it.
* You need publishing rights for the `yaab` npm organization and access to
  create the intended GitHub repository. `@yaab` is a scope; the package is
  `@yaab/core`. Publishing and pushing are explicit later steps.
* The existing README specifies **CC BY-NC-SA 4.0**, not MIT. Confirm that
  the maintainer has rights to distribute all code, content, and assets and
  that this license and its noncommercial/share-alike conditions are suitable
  for both package and template. Obtain any needed permission before release;
  do not silently relicense. Preserve attribution and include the actual
  license text in both distributions.
* Current `src\middleware.ts` redirects development requests to a specific
  diving site. Review it separately; it is not general-purpose blog engine
  code. The steps below preserve it in the example initially, but require a
  deliberate decision before publishing the starter.
* The working tree may contain uncommitted changes. Preserve them: commit them
  separately, or stop and arrange a safe backup with their owner. **Do not
  reset, clean, overwrite, or stash someone else's work without agreement.**
  Never publish private content, credentials, or `.env` files.
* The commands below set session-local PowerShell variables, not permanent
  environment variables. Use a single PowerShell 7 window; after reopening it,
  set them again.
  Replace the GitHub owner and paths as appropriate.

```powershell
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath 'Z:\CODE\yaab'
$YaabRoot = (Get-Location).Path
$GitHubOwner = 'eianlei'
$YaabStarter = 'Z:\CODE\yaab-starter'
node --version
pnpm --version
git --version
git status --short
git branch --show-current
git remote -v
```

Verify that `$YaabStarter` does **not** already exist. Stop if it does;
choose a new path rather than overwriting a repository. Use a unique new
directory for the smoke test as well.

```powershell
$YaabSmoke = Join-Path $env:TEMP 'yaab-core-smoke-0.1.0'
if (Test-Path -LiteralPath $YaabStarter) { throw 'Choose a different starter path; it already exists.' }
if (Test-Path -LiteralPath $YaabSmoke) { throw 'Choose a different smoke-test path; it already exists.' }
```

If either guard throws, stop and choose a new path before continuing. The
later review gates also require an explicit operator decision.

## 1. Baseline and branch

Review the output before switching branches. Use the actual base branch, not
an assumed `main`. Fetching and fast-forwarding are optional; first resolve
any local work and confirm that the selected branch is the intended base.

```powershell
Set-Location -LiteralPath $YaabRoot
git status
git branch --show-current
git --no-pager log -1 --oneline
pnpm install --frozen-lockfile
node --test tests\content-taxonomy.test.mjs
pnpm run build
git switch -c refactor/npm-core
```

If install, tests, or build fail, record and resolve the baseline failure before
proceeding. Compare the generated site with the migrated example later,
including the front page, a post, a page, search, archive, category, tag, year,
cover images, `/all-images/`, `/media/` images, lightbox, mobile navigation,
Markdown, KaTeX, Mermaid, and Vue behavior. Save a baseline commit or tag
according to the repository's normal process; do not rewrite history.

Inventory references before moving files:

```powershell
git ls-files
git grep -n -E "content/|site\.yaml|process\.cwd|import\.meta\.glob|astro:content"
Get-Content -LiteralPath 'package.json'
Get-Content -LiteralPath 'astro.config.mjs'
Get-Content -LiteralPath 'src\content.config.ts'
Get-Content -LiteralPath 'site.yaml'
```

Important actual dependencies:

* `src\content.config.ts` defines **posts** and **pages**, and their loader
  paths are relative to the site root.
* `src\lib\content-images.ts` uses relative Vite glob paths. Moving it into an
  installed package unchanged would scan the package, not the user's content.
* `site-config.ts`, image metadata and the media routes use `process.cwd()`.
  The Astro command must run with the consuming site as its working directory.
* The existing Astro configuration contains Vue, Tailwind, Markdown plugins,
  KaTeX and Mermaid. Preserve it and its direct dependencies in the site.
* The original `package.json` has no `check` script or `@astrojs/check`
  dependency. Do not assume `pnpm check` works.

## 2. Create the workspace and move the existing site

Run only with a clean, backed-up working tree. These moves retain Git history.
Do not move `node_modules`, `.astro`, `dist`, `.git`, secrets, or the root
lockfile into the example. If a target already exists, stop instead of
overwriting it.

```powershell
Set-Location -LiteralPath $YaabRoot
New-Item -ItemType Directory -Path 'packages\core\src'
New-Item -ItemType Directory -Path 'examples\starter-blog'
Copy-Item -LiteralPath 'package.json' -Destination 'examples\starter-blog\package.json'
git mv src examples\starter-blog\src
git mv content examples\starter-blog\content
git mv public examples\starter-blog\public
git mv astro.config.mjs examples\starter-blog\astro.config.mjs
git mv site.yaml examples\starter-blog\site.yaml
git mv tsconfig.json examples\starter-blog\tsconfig.json
git mv tests packages\core\tests
git mv examples\starter-blog\src\components packages\core\src\components
git mv examples\starter-blog\src\layouts packages\core\src\layouts
git mv examples\starter-blog\src\styles packages\core\src\styles
New-Item -ItemType Directory -Path 'packages\core\src\lib'
git mv examples\starter-blog\src\lib\content-taxonomy.ts packages\core\src\lib\content-taxonomy.ts
git mv examples\starter-blog\src\lib\image-metadata.ts packages\core\src\lib\image-metadata.ts
git mv examples\starter-blog\src\lib\site-config.ts packages\core\src\lib\site-config.ts
git status --short
```

Keep `examples\starter-blog\src\lib\content-images.ts` **in the site**, so its
existing relative glob continues to point to that site's content. Keep
`src\pages`, `src\content.config.ts`, and `src\middleware.ts` in the site.
Routes are deliberately editable starter files in this first release; they do
not update automatically when the npm package updates.

Create `pnpm-workspace.yaml` at the root:

```powershell
notepad pnpm-workspace.yaml
```

Save exactly:

```yaml
packages:
  - 'packages/*'
  - 'examples/*'
```

Replace the **root** `package.json` with the following. Substitute the exact
tested output of `pnpm --version` for `PNPM_VERSION`, for example `12.29.0`;
do not include the `v` prefix. Do not add package dependencies to this private
workspace root.

```powershell
notepad package.json
```

```json
{
  "name": "yaab-workspace",
  "private": true,
  "packageManager": "pnpm@PNPM_VERSION",
  "scripts": {
    "build": "pnpm --filter yaab-starter run build",
    "test": "node --test packages/core/tests/content-taxonomy.test.mjs"
  }
}
```

Edit `examples\starter-blog\package.json`: keep the copied `engines`,
`scripts`, and **all existing direct dependencies**, including Astro 7.5.1,
Vue, Tailwind, Markdown plugins, Playwright, Sharp, and YAML. Change `name` to
`yaab-starter`, add `"private": true`, and add the following property inside
`dependencies`:

```json
"@yaab/core": "workspace:*"
```

```powershell
notepad examples\starter-blog\package.json
```

Create `packages\core\package.json`. This source-distributed first version is
for an **Astro/Vite consumer**, not a general Node.js API. The `.astro`,
`.vue`, `.css`, and `.ts` sources are shipped and processed by the consuming
site's Vite configuration. There is deliberately no unbuilt `dist` or root
barrel export. Keep the tested dependency versions aligned with the actual
site; `astro` is a peer and the package owns its directly imported libraries.
The initial exports expose the moved modules; changing them later is a
versioned API change.

```powershell
notepad packages\core\package.json
```

```json
{
  "name": "@yaab/core",
  "version": "0.1.0",
  "description": "Reusable YAAB Astro blog components and helpers",
  "type": "module",
  "license": "CC-BY-NC-SA-4.0",
  "engines": { "node": ">=22.23.4" },
  "files": ["src", "README.md", "LICENSE"],
  "exports": {
    "./components/*.astro": "./src/components/*.astro",
    "./components/*.vue": "./src/components/*.vue",
    "./layouts/*.astro": "./src/layouts/*.astro",
    "./styles/*.css": "./src/styles/*.css",
    "./lib/*": "./src/lib/*.ts"
  },
  "dependencies": {
    "exifr": "^7.1.3",
    "katex": "^0.19.1",
    "sharp": "^0.35.5",
    "tailwindcss": "^4.3.3",
    "vue": "^3.5.44",
    "yaml": "^2.9.1"
  },
  "peerDependencies": { "astro": "~7.5.1" },
  "publishConfig": { "access": "public" }
}
```

Create `packages\core\README.md` describing installation, this license,
supported versions, exported paths, the site-image alias below, and the fact
that routes and content belong to the consumer. Create `packages\core\LICENSE`
with the complete approved license text and attribution. Do not publish until
the license decision in section 0 is settled.

```powershell
notepad packages\core\README.md
notepad packages\core\LICENSE
```

## 3. Connect the site to the core

This step requires editing code, not just running move commands. Work through
every item and review the diff. The alias supplies the consuming site's image
module to the packaged layout and card, while keeping the glob in the site.
Do not expose an alias that resolves into `examples` from the package itself.

### 3.1 Configure the site image alias

In `examples\starter-blog\astro.config.mjs`, add:

```js
import { fileURLToPath } from 'node:url';
```

Inside the **existing** `vite` object, alongside `plugins`, add:

```js
resolve: {
  alias: {
    '@yaab-site/content-images': fileURLToPath(
      new URL('./src/lib/content-images.ts', import.meta.url)
    ),
  },
},
```

In `examples\starter-blog\tsconfig.json`, add `baseUrl` and `paths` inside
the existing `compilerOptions`, keeping `jsx`:

```json
"baseUrl": ".",
"paths": {
  "@yaab-site/content-images": ["./src/lib/content-images.ts"]
}
```

```powershell
notepad examples\starter-blog\astro.config.mjs
notepad examples\starter-blog\tsconfig.json
```

In **both** `packages\core\src\layouts\SiteLayout.astro` and
`packages\core\src\components\ContentCard.astro`, replace:

```js
import { getContentImageUrl } from '../lib/content-images';
```

with:

```js
import { getContentImageUrl } from '@yaab-site/content-images';
```

```powershell
notepad packages\core\src\layouts\SiteLayout.astro
notepad packages\core\src\components\ContentCard.astro
```

The current image helper keys by filename across both image folders. Preserve
that existing behavior during this migration, including collision behavior;
do not change URLs or image naming without separate migration notes.

### 3.2 Rewrite route imports

Edit each file under `examples\starter-blog\src\pages` that imports a moved
component, layout, or helper. Replace the old relative import specifiers using
these rules, retaining each actual filename and extension:

| Old import target | New import target |
| --- | --- |
| `../layouts/SiteLayout.astro` or `../../layouts/SiteLayout.astro` | `@yaab/core/layouts/SiteLayout.astro` |
| `../components/NAME` or `../../components/NAME` | `@yaab/core/components/NAME` |
| `../lib/content-taxonomy` or `../../lib/content-taxonomy` | `@yaab/core/lib/content-taxonomy` |
| `../lib/site-config` | `@yaab/core/lib/site-config` |
| `../lib/image-metadata` | `@yaab/core/lib/image-metadata` |

For example, `InfinitePostList.vue`, `ContentTaxonomy.astro`,
`PostNavigation.astro`, and `TableOfContents.astro` keep their extensions.
**Do not rewrite** the local `../lib/content-images` import in
`src\pages\index.astro`. Leave relative imports *inside* the moved core source
alone except for the two image alias imports above. The existing taxonomy test
still resolves `../src/lib/content-taxonomy.ts` after its move.

Find candidate imports and inspect each file:

```powershell
Set-Location -LiteralPath $YaabRoot
git grep -n -E 'from .*(components|layouts|lib)/' -- 'examples\starter-blog\src\pages'
```

If `git grep` does not display moved files on your Git version before staging,
use PowerShell to search the working tree:

```powershell
Get-ChildItem -LiteralPath 'examples\starter-blog\src\pages' -Recurse -File -Filter '*.astro' |
  Select-String -Pattern '\.\./(components|layouts|lib)/'
```

Review all routes, including nested `category`, `tag`, `year`, `posts` and
`pages`. Media routes keep their Node filesystem imports and remain local.
The core layout and sidebar call `astro:content` and depend on the consumer's
`posts` and `pages` collections; this version is specifically for YAAB sites
with that contract. Keep `site.yaml` at the site's root: the packaged config
reader resolves it from the site process's working directory.

### 3.3 Verify the workspace

```powershell
Set-Location -LiteralPath $YaabRoot
pnpm install
pnpm run test
pnpm run build
pnpm install --frozen-lockfile
git diff --check
git status --short
git --no-pager diff
git --no-pager diff --cached
```

Review added/untracked files as well as `git diff`. If native dependencies or
Mermaid's browser are unavailable, follow their installation instructions and
rerun the same build; do not skip a failed build. Test the dev server **from
the example directory**, so `process.cwd()` points at its `site.yaml` and
`content`:

```powershell
Set-Location -LiteralPath (Join-Path $YaabRoot 'examples\starter-blog')
pnpm exec astro dev --background
pnpm exec astro dev status
curl.exe -I http://localhost:4321/
pnpm exec astro dev logs
pnpm exec astro dev stop
Set-Location -LiteralPath $YaabRoot
```

Use the port reported by Astro if 4321 is occupied. Inspect the pages listed in
section 1, check browser console/network errors and compare generated behavior
with the baseline. In particular check image and CSS loading, Tailwind
classes from package files, Vue hydration, and Mermaid rendering. If packaged
Tailwind sources are not scanned, configure the appropriate Tailwind `@source`
paths and verify the external tarball build below too. Do not release a
workspace-only success as a working package.

## 4. Pack and test outside the workspace

The external test is mandatory: workspace symlinks can hide missing files,
imports, dependencies and asset-resolution errors. Run `npm pack` from the core
directory, then inspect the archive **before** installing or publishing it.

```powershell
Set-Location -LiteralPath (Join-Path $YaabRoot 'packages\core')
npm pack --dry-run
npm pack
tar -tf yaab-core-0.1.0.tgz
```

Confirm every exported file, imported Vue component, CSS file and helper is
present. Confirm no site content, images, `site.yaml`, `.env`, secrets, test
fixture, `node_modules`, or unrelated data is in the tarball. The tarball name
changes when the package version changes. Do not commit the generated tarball.

Make a new, empty directory outside the workspace. The following copies only
the explicitly named site inputs, not `.git`, `node_modules`, `.astro`, `dist`,
or a workspace lockfile. `Copy-Item` failures terminate with the error setting
above. If a target already exists, stop instead of overwriting it.

```powershell
if (Test-Path -LiteralPath $YaabSmoke) { throw 'Choose a new smoke-test path.' }
New-Item -ItemType Directory -Path $YaabSmoke
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\src" -Destination "$YaabSmoke\src" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\content" -Destination "$YaabSmoke\content" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\public" -Destination "$YaabSmoke\public" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\package.json" -Destination $YaabSmoke
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\astro.config.mjs" -Destination $YaabSmoke
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\site.yaml" -Destination $YaabSmoke
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\tsconfig.json" -Destination $YaabSmoke
Copy-Item -LiteralPath "$YaabRoot\packages\core\yaab-core-0.1.0.tgz" -Destination $YaabSmoke
Set-Location -LiteralPath $YaabSmoke
npm pkg set 'dependencies.@yaab/core=file:./yaab-core-0.1.0.tgz'
pnpm install
pnpm run build
pnpm install --frozen-lockfile
```

Run the dev server from this directory using the commands in section 3.3 and
repeat the browser checks. Inspect `dist` for expected routes and images:

```powershell
Get-ChildItem -LiteralPath 'dist'
Get-ChildItem -LiteralPath 'dist\posts'
Get-ChildItem -LiteralPath 'dist\pages'
Get-ChildItem -LiteralPath 'dist\media\posts'
Get-ChildItem -LiteralPath 'dist\media\pages'
```

The file dependency above is **only a smoke test**. If the build fails, fix
the source/workspace, repeat the build and repack with a fresh smoke directory;
never work around the problem by copying files into `node_modules`. Repeat
`npm pack --dry-run` and inspect the new tarball before release. Also test on
Linux if it is a supported deployment platform.

## 5. Prepare and publish the public package

First review the full changes and add focused tests for any behavior changed
during extraction. Update the main README to explain the new workspace,
content ownership, API, supported versions and build commands. Commit the
workspace lockfile and migration changes after review, using the project's
normal review process. Do not add the packed `.tgz`, generated files or
private site content unintentionally.

```powershell
Set-Location -LiteralPath $YaabRoot
git status --short
git diff --check
git --no-pager diff
pnpm run test
pnpm run build
pnpm install --frozen-lockfile
```

Confirm the intended npm account and package availability. A failed
`npm view` does not prove that a scoped name is available or that you have
permission to publish it. Configure npm authentication and required 2FA or
trusted publishing without committing tokens.

```powershell
npm whoami
npm view '@yaab/core' version
Set-Location -LiteralPath (Join-Path $YaabRoot 'packages\core')
npm pack --dry-run
```

If needed, run `npm login` interactively, then `npm whoami` again. **Only after
the tarball and license reviews and external test pass**, publish:

```powershell
npm publish --access public
npm view '@yaab/core' version
```

This is a public, irreversible release of the chosen name/version. npm
versions cannot be overwritten: fix mistakes with a new version. Tag the
reviewed release commit using the project's agreed tag convention and publish
the tag only when authorized.

## 6. Create the separate starter from the example and current content

Before copying, review every file under
`examples\starter-blog\content\posts` and `content\pages`, including images,
frontmatter, links, EXIF metadata and attribution. The current content may
include personal or third-party material. Keep only material approved for
public redistribution, or replace it with safe sample content in the starter;
do not delete or overwrite the original YAAB content. Ensure the starter still
contains both `posts\images` and `pages\images`, suitable sample Markdown,
and valid image references. Review `site.yaml` and replace real URLs,
branding, and navigation as appropriate. Decide whether to remove the
site-specific `src\middleware.ts` from the **starter copy**; removing it changes
those development-only redirects, so document the choice.

Create a new, empty directory and copy the site inputs explicitly:

```powershell
if (Test-Path -LiteralPath $YaabStarter) { throw 'Choose a new starter path.' }
New-Item -ItemType Directory -Path $YaabStarter
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\src" -Destination "$YaabStarter\src" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\content" -Destination "$YaabStarter\content" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\public" -Destination "$YaabStarter\public" -Recurse
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\package.json" -Destination $YaabStarter
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\astro.config.mjs" -Destination $YaabStarter
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\site.yaml" -Destination $YaabStarter
Copy-Item -LiteralPath "$YaabRoot\examples\starter-blog\tsconfig.json" -Destination $YaabStarter
Set-Location -LiteralPath $YaabStarter
npm pkg set 'dependencies.@yaab/core=^0.1.0'
pnpm install
pnpm run build
pnpm install --frozen-lockfile
```

Review the copy commands for errors and check `$LASTEXITCODE` immediately
after each native command. Inspect `package.json` and
`pnpm-lock.yaml`: the starter must use the **published registry package**, not
`workspace:*`, a local `file:` dependency or a link into YAAB. Verify the
lockfile's resolution and check that `node_modules\@yaab\core` resolves to the
installed package. Build and browse the same routes and features as section 1.
The starter's independent lockfile is generated by its own install; do not copy
the monorepo lockfile.

Create a starter-specific `README.md`, `LICENSE`, and `.gitignore`:

```powershell
notepad README.md
notepad LICENSE
notepad .gitignore
```

Include the approved license text and required attribution. Document Node and
pnpm requirements; `site.yaml`; `content\posts` and `content\pages`; required
`title`, optional `date`, taxonomy and `coverImage`; image folders and `/media`
routes; the image alias in `astro.config.mjs` and `tsconfig.json`; the current
Vue/Markdown/Tailwind configuration; build and deployment; and how to upgrade.
Use at least this `.gitignore`:

```gitignore
node_modules/
dist/
.astro/
.env
.env.*
!.env.example
*.log
```

Review content and all other files again before making the repository public.
Create an **empty** public GitHub repository named `yaab-starter` under the
chosen owner, with no initial README, license or gitignore. Then:

```powershell
Set-Location -LiteralPath $YaabStarter
git init
git branch -M main
git status --short
git add .
git diff --cached --check
git --no-pager diff --cached
git commit -m "Create YAAB starter"
git remote add origin "https://github.com/$GitHubOwner/yaab-starter.git"
git push -u origin main
```

Enable **Settings > General > Template repository** on GitHub. Verify the
public URL, license, contents, and default branch. The starter repository is
not an npm package and is not published by `npm publish`.

## 7. Verify a new user and future updates

From the GitHub template, create a **new** repository under an account that
can access it. Clone that repository into a new directory, then run:

```powershell
git clone https://github.com/YOUR-USERNAME/YOUR-BLOG.git
Set-Location -LiteralPath 'YOUR-BLOG'
pnpm install --frozen-lockfile
pnpm run build
pnpm exec astro dev --background
pnpm exec astro dev status
curl.exe -I http://localhost:4321/
pnpm exec astro dev stop
```

Replace both placeholders with the actual new repository details. Add an
approved test post and image, verify their pages and image URLs, and commit
them. To demonstrate a real upgrade, publish a **newer tested version** of
`@yaab/core`, then in the independent blog:

```powershell
git status --short
Get-FileHash -LiteralPath 'content\posts\YOUR-POST.md' -Algorithm SHA256
Get-FileHash -LiteralPath 'content\posts\images\YOUR-IMAGE.jpg' -Algorithm SHA256
pnpm outdated
pnpm update '@yaab/core'
pnpm run build
Get-FileHash -LiteralPath 'content\posts\YOUR-POST.md' -Algorithm SHA256
Get-FileHash -LiteralPath 'content\posts\images\YOUR-IMAGE.jpg' -Algorithm SHA256
git status --short
```

Replace the sample paths and compare both before/after hashes. Check the
installed version actually changed: `^0.1.0` does not include `0.2.0`. For an
intentional move outside the current range, review release notes and use
`pnpm add '@yaab/core@latest'`, then rebuild and repeat the hash checks. Commit
the reviewed manifest and lockfile. A package update cannot overwrite the
user's content, but a breaking API, route, schema, Astro, or configuration
change can require a manual migration.

For subsequent releases: change the core version, update release notes, run
workspace tests and build, repack, inspect and retest a fresh external
tarball, publish, and verify registry installation. Update the separate
starter independently when its files need changes; never force-push changes
into users' repositories.

## References

* [Astro routing](https://docs.astro.build/en/guides/routing/)
* [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
* [Astro components](https://docs.astro.build/en/basics/astro-components/)
* [Astro framework components](https://docs.astro.build/en/guides/framework-components/)
* [Astro styling](https://docs.astro.build/en/guides/styling/)
* [npm scoped public packages](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/)
* [npm pack](https://docs.npmjs.com/cli/v11/commands/npm-pack/)
* [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
