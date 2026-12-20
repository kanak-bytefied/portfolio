# Plan: Fix CSS not loading after cloning designmonks.co

## Goal
Restore CSS styling on all pages of the cloned static Webflow site (`www.designmonks.co`) so the site renders correctly when served locally.

## Context / confirmed facts
- Codebase: `E:\bytefied\portfolio\reference\www.designmonks.co`
- Static HTML/CSS/JS only. No `package.json`, no build tooling, no framework, no `AGENTS.md`, no git repo.
- HTML files reference CSS via relative paths rooted at the site folder:
  - Root pages (e.g. `index.htm`, `about.html`): `672a72b52eb5f37692d645a9/css/design-monks.shared.6d16befdb.min.css`
  - Subdirectory pages (e.g. `services/wordpress-to-webflow-migration.html`): `../672a72b52eb5f37692d645a9/css/...`
- Each `<link>` also carries `integrity="sha384-..."` (Subresource Integrity) and `crossorigin="anonymous"`.
- CSS files ARE present in this codebase under `672a72b52eb5f37692d645a9/css/` (verified via glob): `design-monks.shared.6d16befdb.min.css` plus many page-specific `design-monks.<page-id>.<hash>.opt.min.css`.
- User confirmed they serve via a local server (not `file://` double-click), so protocol/path issues from `file://` are ruled out.

## Progress (completed)

### Completed: SRI fix applied to all `.html` files
- Removed `integrity="sha384-..."` and `crossorigin="anonymous"` from all stylesheet `<link>` tags across **632 `.html` files** (1264 attributes removed).
- Verified on `about.html` and `services/wordpress-to-webflow-migration.html` — stylesheet links now read `rel="stylesheet" type="text/css"` with no integrity attribute.
- CSS files themselves were not modified (original styles preserved).

### Completed: `index.htm` stylesheet links fixed
- `index.htm` (`.htm` extension, missed by the `*.html` script) now fixed.
- Removed `integrity` + `crossorigin` from both stylesheet links in `<head>`:
  - `design-monks.shared.6d16befdb.min.css` (hash `sha384-bRa+/b0WUGBhcNllPuPMz2jcStfaoLzGIxIeMEkCTYrnRrGpvB3kq142MtEnCnJG`)
  - `design-monks.672a72b52eb5f37692d645b1.11cac5cda.opt.min.css` (hash `sha384-EcrFza9JuCs88y38JIFI3r9TqcDhe4y3AwuEshKRPHgCEmCuDuKpUrv06zyDqWku`)
- Verified via grep: no stylesheet link in `index.htm` still has an `integrity` attribute.
- `intlTelInput.css` link (line 1295) never had integrity — left untouched.

### Completed: Validation
- CSS files confirmed present at `672a72b52eb5f37692d645a9/css/` (verified via glob).
- All stylesheet links now reference local CSS files without SRI hash verification.
- Original CSS styles preserved — nothing invented or rewritten.

## Plan file
`E:\bytefied\portfolio\.kilo\plans/1797762200782-css-not-loading-plan.md`
