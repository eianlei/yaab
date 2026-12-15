---
title: "Deploy to a Linux VPS example"
date: 2026-12-14
categories: 
  - "examples"
  - "instruction"
tags: 
  - "publish"
  - "Apache"
  - "VPS"
coverImage: "deploy2linux.png"
---
# Deploy {your_project_name} to a Linux VPS using Apache and HTTPS

This guide covers cloning [{your_github_user}/{your_repo}](https://github.com/{your_github_user}/{your_repo}), building an Astro static site with pnpm, and publishing it at **https://{your_blog_site}**.
![](images/deploy2linux.png)

## 1. Assumptions and paths

| Item | Value |
|---|---|
| OS | Ubuntu/Debian |
| User | `{your_linux_user}` |
| Repository | `https://github.com/{your_github_user}/{your_repo}` |
| Source | `/home/{your_linux_user}/{your_project}` |
| Web root | `/var/www/{your_project}` |
| Apache host | `{your_blog_site}` |
| Package manager | pnpm |
| TLS | Let's Encrypt / Certbot |

This assumes the project builds a **static** Astro site with `pnpm build` and outputs `dist/index.html`. If it uses server-side rendering, an Apache reverse proxy and a running Node service are needed instead. Verify the repository's scripts and output mode before deployment.

## 2. Configure DNS

Create an A record for `{your_blog_site}` pointing to your VPS public IPv4 address. Add an AAAA record only if IPv6 is correctly configured.

```bash
dig +short {your_blog_site} A
dig +short {your_blog_site} AAAA
```

## 3. Connect and check prerequisites

```bash
ssh {your_linux_user}@YOUR_SERVER_IP
whoami
sudo apt update
sudo apt install -y git apache2 rsync
node --version
pnpm --version
git --version
apache2 -v
sudo systemctl enable --now apache2
sudo systemctl status apache2
```

If pnpm is missing, configure it using your existing Node/Corepack installation before proceeding. If Corepack is installed, `corepack enable pnpm` may be appropriate.

## 4. Fork and clone the repository

Before deploying, open the original repository on GitHub, select **Fork**, choose your GitHub account, and create a fork. Clone your fork on the server rather than cloning the original repository:

```bash
cd /home/{your_linux_user}
git clone https://github.com/{your_github_user}/{your_repo}.git
cd {your_project}
```

Optionally add the original repository as an `upstream` remote so you can pull future changes:

```bash
git remote add upstream https://github.com/{upstream_github_user}/{upstream_repo}.git
git fetch upstream
```

To update the checkout with changes from the original repository:

```bash
git fetch upstream
git merge upstream/main
```

Verify the checkout:

```bash
git status
git branch --show-current
ls -la
cat package.json
```

Check for `astro.config.mjs`, `pnpm-lock.yaml`, `src/`, and `public/`. The repository structure may differ.

## 5. Install dependencies

If `pnpm-lock.yaml` is committed:

```bash
cd /home/{your_linux_user}/{your_project}
pnpm install --frozen-lockfile
pnpm exec astro --version
```

If the repository does not use pnpm yet, migrate it in your development environment and commit the lockfile, or use its existing package manager.

## 6. Set the production URL

In `astro.config.mjs`, preserve existing settings and ensure the config includes:

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://{your_blog_site}',
  // Preserve any existing integrations and settings.
});
```

Prefer making this change in your development checkout and pushing it to GitHub rather than maintaining server-only changes.

## 7. Build

```bash
cd /home/{your_linux_user}/{your_project}
pnpm build
ls -lah dist/
test -f dist/index.html && echo "Build successful"
```

Stop and inspect the build configuration if `dist/index.html` is missing.

## 8. Create the publication directory

```bash
sudo mkdir -p /var/www/{your_project}
sudo chown -R {your_linux_user}:www-data /var/www/{your_project}
sudo find /var/www/{your_project} -type d -exec chmod 755 {} \;
sudo find /var/www/{your_project} -type f -exec chmod 644 {} \;
```

Keep the Git checkout separate from the Apache document root.

## 9. Publish the build

```bash
rsync -av --delete \
  /home/{your_linux_user}/{your_project}/dist/ \
  /var/www/{your_project}/
ls -lah /var/www/{your_project}
test -f /var/www/{your_project}/index.html && echo "Website published"
```

**Warning:** `--delete` removes destination files absent from `dist/`. Use `/var/www/{your_project}` only for generated content. The trailing slash on `dist/` copies its contents rather than the directory itself.

## 10. Create the Apache virtual host

```bash
sudo nano /etc/apache2/sites-available/{your_project}.conf
```

Insert:

```apache
<VirtualHost *:80>
    ServerName {your_blog_site}
    ServerAdmin {your_admin_email}
    DocumentRoot /var/www/{your_project}

    <Directory /var/www/{your_project}>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>

    DirectoryIndex index.html
    ErrorLog ${APACHE_LOG_DIR}/{your_project}-error.log
    CustomLog ${APACHE_LOG_DIR}/{your_project}-access.log combined
</VirtualHost>
```

Enable and test:

```bash
sudo a2ensite {your_project}.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
sudo apache2ctl -S
curl -I -H "Host: {your_blog_site}" http://127.0.0.1/
curl -I http://{your_blog_site}
```

The configuration test should report `Syntax OK`.

## 11. Check firewall rules

```bash
sudo ufw status
```

If UFW is active and ports are not already allowed:

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw status numbered
```

Also ensure the VPS provider's firewall permits ports 80 and 443. Do not modify SSH access rules unnecessarily.

## 12. Enable HTTPS with Certbot

First check whether Certbot is already installed:

```bash
certbot --version
```

If absent and using distribution packages:

```bash
sudo apt update
sudo apt install -y certbot python3-certbot-apache
```

Avoid installing a second copy if your existing Certbot uses Snap. Once DNS and HTTP access work:

```bash
sudo certbot --apache -d {your_blog_site} --redirect
```

This obtains a Let's Encrypt certificate and configures HTTPS and HTTP-to-HTTPS redirection. Then verify:

```bash
curl -I https://{your_blog_site}
curl -I http://{your_blog_site}
sudo certbot certificates
sudo certbot renew --dry-run
systemctl list-timers --all | grep -i certbot
```

Renewal may instead be managed through Snap or cron, depending on installation.

## 13. Final checks

```bash
sudo apache2ctl configtest
sudo systemctl is-active apache2
dig +short {your_blog_site}
curl -I https://{your_blog_site}
curl -I http://{your_blog_site}
ls -lah /var/www/{your_project}
```

Open **https://{your_blog_site}** in a browser.

## 14. Manual updates

After pushing changes to GitHub:

```bash
cd /home/{your_linux_user}/{your_project}
git pull --ff-only
pnpm install --frozen-lockfile
pnpm build
rsync -av --delete dist/ /var/www/{your_project}/
```

Apache does not need restarting when only static files change.

## 15. Reusable deployment script

Create:

```bash
nano /home/{your_linux_user}/deploy-{your_project}.sh
```

Paste:

```bash
#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/home/{your_linux_user}/{your_project}"
DEPLOY_DIR="/var/www/{your_project}"

echo "Deploying {your_project_name}"
cd "$PROJECT_DIR"

echo "[1/4] Pulling changes"
git pull --ff-only

echo "[2/4] Installing dependencies"
pnpm install --frozen-lockfile

echo "[3/4] Building"
pnpm build

echo "[4/4] Publishing"
if [ ! -f "$PROJECT_DIR/dist/index.html" ]; then
    echo "ERROR: dist/index.html not found" >&2
    exit 1
fi
rsync -av --delete "$PROJECT_DIR/dist/" "$DEPLOY_DIR/"

echo "{your_project_name} deployed: https://{your_blog_site}"
```

Make executable and run:

```bash
chmod +x /home/{your_linux_user}/deploy-{your_project}.sh
/home/{your_linux_user}/deploy-{your_project}.sh
```

The script stops on command failures, including failed builds, before publishing. It assumes the user can write to `/var/www/{your_project}`.

## 16. Astro routing note

Astro's default directory-style output creates paths such as `about/index.html`, which Apache normally serves without special rewrites. If the project uses file-style output (`about.html`), clean URLs may require additional rules.

## 17. Logs and troubleshooting

```bash
sudo tail -f /var/log/apache2/{your_project}-access.log
sudo tail -f /var/log/apache2/{your_project}-error.log
sudo journalctl -u apache2 -n 100 --no-pager
sudo apache2ctl -S
namei -l /var/www/{your_project}/index.html
```

For a `403 Forbidden`, check permissions along the full path. For TLS issuance failures, verify DNS, port 80 reachability and the virtual host name.

## 18. Directory reference

| Purpose | Path |
|---|---|
| Source | `/home/{your_linux_user}/{your_project}/` |
| Public site | `/var/www/{your_project}/` |
| Apache config | `/etc/apache2/sites-available/{your_project}.conf` |
| Enabled config | `/etc/apache2/sites-enabled/{your_project}.conf` |
| Deployment script | `/home/{your_linux_user}/deploy-{your_project}.sh` |
| Access log | `/var/log/apache2/{your_project}-access.log` |
| Error log | `/var/log/apache2/{your_project}-error.log` |
| TLS certs | `/etc/letsencrypt/live/{your_blog_site}/` (actual name may vary) |

## Recommended workflow

Edit in VS Code on Windows, commit and push to GitHub, then SSH to the VPS and run:

```bash
~/deploy-{your_project}.sh
```

A later improvement would be a GitHub Actions workflow to build and rsync `dist/` automatically.

## References

- [Astro deployment documentation](https://docs.astro.build/en/guides/deploy/)
- [Astro build documentation](https://docs.astro.build/en/develop-and-build/)
- [Certbot user guide](https://eff-certbot.readthedocs.io/en/stable/using.html)
- [Ubuntu TLS certificate guide](https://ubuntu.com/os/docs/latest/how-to/security/certificates/obtain-tls-certificates/)
