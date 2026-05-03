# Deployment Guide — Jayanti Official Site

> Deploy the Eleventy static site to **GitHub Pages** with custom domain `new.jayantihk.com` (preview), then later switch to `jayantihk.com` (production).

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Push Code to GitHub](#2-push-code-to-github)
3. [Configure GitHub Pages](#3-configure-github-pages)
4. [Configure Cloudflare DNS](#4-configure-cloudflare-dns)
5. [Verify Deployment](#5-verify-deployment)
6. [Deployment Methods](#6-deployment-methods)
7. [Go Live (Switch to Production Domain)](#7-go-live-switch-to-production-domain)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Prerequisites

- You have admin access to the GitHub repo: `https://github.com/justmover/jayanti-official-site`
- You have access to the **Cloudflare** dashboard for `jayantihk.com`
- The repo is (or will be made) **Public** — GitHub Free requires public repos for Pages. *(If the repo is private, upgrade to GitHub Pro or use a different host.)*

---

## 2. Push Code to GitHub

This is a **new repo** for the revamped site. The old site remains untouched at `justmover/jayanti-landing-public` for comparison.

### Create the new repo on GitHub

1. Go to GitHub → click **+** → **New repository**
2. Name it: `jayanti-official-site`
3. Make it **Public** (required for GitHub Pages on free accounts)
4. Do **NOT** initialize with README / .gitignore (we already have them)
5. Click **Create repository**

### Push the revamped code

```bash
# Remove old remote if you already added it
git remote remove origin 2>/dev/null || true

# Add the new remote
git remote add origin https://github.com/justmover/jayanti-official-site.git

# Push the revamped site
git push -u origin main
```

---

## 3. Configure GitHub Pages

### 3.1 Enable GitHub Actions as the build source

1. Go to the repo on GitHub: `https://github.com/justmover/jayanti-official-site`
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under **Build and deployment** → **Source**, select **GitHub Actions**
4. Click **Save**

### 3.2 Set the custom domain

Still in **Settings → Pages**:

1. Under **Custom domain**, enter: `new.jayantihk.com`
2. Click **Save**
3. GitHub will attempt to verify the DNS record. It may show a warning at first — this is expected until you configure Cloudflare in the next step.
4. Ensure **Enforce HTTPS** is **checked** (green tick) after DNS propagates.

> **What the CNAME file does:** `src/CNAME` contains `new.jayantihk.com`. Eleventy copies it to `_site/CNAME` during build, and GitHub Pages reads it on every deploy to know which custom domain to serve.

---

## 4. Configure Cloudflare DNS

### 4.1 Add the DNS record

1. Log in to **Cloudflare** → Select the domain `jayantihk.com`
2. Go to **DNS** → **Records**
3. Add a new **CNAME** record:

| Type  | Name | Target                 | Proxy status | TTL  |
|-------|------|------------------------|--------------|------|
| CNAME | `new`| `justmover.github.io`  | DNS only ⛅   | Auto |

- **Name:** `new`  → this creates `new.jayantihk.com`
- **Target:** `justmover.github.io`
- **Proxy status:** 🟡 **DNS only** (grey cloud) — see note below

> **Why grey cloud initially?** Keep the Cloudflare proxy OFF during first setup so GitHub can verify the domain without SSL interference. Once the site is working, you can switch it to **Proxied** (orange cloud 🟠) if you want Cloudflare caching and CDN benefits.

### 4.2 SSL/TLS settings (important if you enable Cloudflare proxy later)

If you later switch the CNAME to **Proxied** (orange cloud):

1. Go to **SSL/TLS** → **Overview**
2. Set the mode to **Full (strict)** or at minimum **Full**
3. This prevents redirect loops between Cloudflare and GitHub Pages

---

## 5. Verify Deployment

### 5.1 Trigger the first build

After pushing to `main`, the GitHub Actions workflow (`.github/workflows/deploy.yml`) should trigger automatically.

1. Go to the repo → **Actions** tab
2. You should see a workflow run named **"Deploy to GitHub Pages"**
3. Wait for it to turn green ✅ (takes ~1–2 minutes)
4. Once done, the site is live at: `https://new.jayantihk.com`

### 5.2 Check locally before pushing (optional)

```bash
npm run build
# Inspect _site/ to confirm everything looks correct
```

---

## 6. Deployment Methods

We provide **two ways** to deploy. Use whichever fits your workflow.

### Method A: Automatic — GitHub Actions (Recommended)

Every push to `main` automatically builds and deploys.

- Workflow file: `.github/workflows/deploy.yml`
- No manual steps required after pushing

### Method B: Manual — Local deploy script

Useful for quick previews or if GitHub Actions is down.

```bash
# One-command build + deploy to gh-pages branch
npm run deploy
```

What this does:
1. `npm run predeploy` → runs `npm run build` → generates `_site/`
2. `npm run deploy` → uses `gh-pages` to push `_site/` to the `gh-pages` branch

> **Important for manual deploy:** If you use `npm run deploy`, you must set GitHub Pages **Source** to **Deploy from a branch** → select `gh-pages` branch. The GitHub Actions method (Method A) is preferred because it doesn't require committing built files.

---

## 7. Go Live (Switch to Production Domain)

When the client approves the preview on `new.jayantihk.com` and you want to replace the existing site:

### Step 1: Switch the production domain to the new repo

1. **Old repo** (`jayanti-landing-public`): Go to **Settings → Pages** → remove or change the custom domain so it no longer claims `jayantihk.com`
2. **New repo** (`jayanti-official-site`): Go to **Settings → Pages** → change **Custom domain** from `new.jayantihk.com` → `jayantihk.com` → click **Save**

### Step 2: Update the CNAME file in the new repo

```bash
# Edit src/CNAME
echo "jayantihk.com" > src/CNAME

# Commit and push
git add src/CNAME
git commit -m "chore: switch custom domain to production"
git push origin main
```

### Step 3: Update Cloudflare DNS

1. In Cloudflare DNS for `jayantihk.com`, check what the **root / apex** (`@`) or `www` record currently points to.
2. **Option A — Root domain (`jayantihk.com`):**
   - GitHub Pages requires **A records** for apex domains. Add these 4 A records:
     | Type | Name | Target           |
     |------|------|------------------|
     | A    | `@`  | `185.199.108.153`|
     | A    | `@`  | `185.199.109.153`|
     | A    | `@`  | `185.199.110.153`|
     | A    | `@`  | `185.199.111.153`|
   - *(Or keep using Cloudflare Page Rules to redirect `@` → `www`)*
3. **Option B — Subdomain (`www.jayantihk.com`):**
   - Add a **CNAME** record:
     | Type  | Name  | Target                 |
     |-------|-------|------------------------|
     | CNAME | `www` | `justmover.github.io`  |
4. Remove or update the `new` CNAME record as needed.

### Step 4: Wait for SSL

GitHub will automatically provision an HTTPS certificate for `jayantihk.com`. This can take 5–30 minutes. Once the **Enforce HTTPS** checkbox becomes available/ticked, you're fully live.

> **Note:** The old site remains available at `justmover.github.io/jayanti-landing-public` (or its previous custom domain) for comparison until you decide to archive it.

---

## 8. Troubleshooting

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| Site shows 404 | GitHub Pages source not set to GitHub Actions | Check **Settings → Pages → Source** |
| Custom domain not working | DNS not propagated or wrong record | Verify CNAME points to `justmover.github.io`. Use `dig new.jayantihk.com` to check. |
| HTTPS not available | Domain verification pending / DNS issue | Wait 10–30 min after DNS is correct. Ensure no conflicting A/CNAME records. |
| Redirect loop | Cloudflare proxy ON + wrong SSL mode | Set Cloudflare SSL/TLS to **Full (strict)** |
| Icons still broken after deploy | Fonts not copied | Verify `_site/fonts/` exists after build. Check `eleventy.config.js` has `addPassthroughCopy("src/fonts")`. |
| Build fails in Actions | `npm ci` failure | Ensure `package-lock.json` is committed and up to date. Run `npm install` locally and commit the lockfile. |

---

## Quick Reference Commands

```bash
# Build locally
npm run build

# Serve locally
npm start

# Manual deploy (only if using gh-pages branch method)
npm run deploy

# Check DNS propagation
dig new.jayantihk.com +short

# Check GitHub Pages build status
# → Go to https://github.com/justmover/jayanti-official-site/actions
```
