# AGENTS.md — Development & HACS Release Workflow

This repository is a **single HACS Integration** (`custom_components/unifi_protect_timeline/`) that bundles and auto-registers its Lovelace frontend card (`custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js`).

> **Repository:** `LuukDomhof/ha-unifi-protect-timeline`

---

## Repository Guardrails

- **Never commit untested changes directly to `main`.** All development, version bumps, and CI verification happen on `dev` (or feature branches merged into `dev`).
- **Always commit the freshly built frontend bundle.** HACS installs directly from GitHub tags/branches without running `npm run build`. Any change under `frontend/` **must** be rebuilt and committed to `custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js`.
- **Keep versions strictly in sync** across:
  - `custom_components/unifi_protect_timeline/manifest.json` (`"version"`)
  - `frontend/package.json` (`"version"`)
  - `CHANGELOG.md`
  - Git tag (`vX.Y.Z`) and GitHub Release title (`vX.Y.Z`)
- **Frontend cache-busting:** The integration must register the card URL with `?v=<version>` (derived from `manifest.json`) so Home Assistant browsers and mobile apps invalidate cached JS on upgrade.
- **No secrets in git:** Never commit NVR IPs, credentials, API keys, or personal HA tokens.

---

## Local Verification Checklist (Run on `dev` Before Pushing)

Run all checks below and confirm zero errors:

1. **Frontend (TypeScript / Lit card)**
   ```powershell
   cd frontend
   npm ci
   npm run typecheck
   npm test
   npm run build
   cd ..
   ```
   Verify `custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js` was updated and `git status` shows no unintended leftover build artifacts.

2. **Backend (Python HA integration)**
   ```powershell
   python -m pytest -v
   python -m py_compile custom_components/unifi_protect_timeline/*.py
   ```
   *(If using `unittest` instead of `pytest`, run `python -m unittest discover -s tests -v`.)*

3. **Metadata & HACS Hygiene Validation**
   Validate all JSON and YAML files parse cleanly:
   - `hacs.json` (must contain `"name"` and `"homeassistant"`; do **not** add plugin-only keys like `filename` or `content_in_root: true`)
   - `custom_components/unifi_protect_timeline/manifest.json` (valid `domain`, `name`, `version`, `documentation`, `issue_tracker`, `codeowners`, `iot_class`, `after_dependencies`)
   - `custom_components/unifi_protect_timeline/strings.json`
   - `custom_components/unifi_protect_timeline/translations/en.json`
   - `custom_components/unifi_protect_timeline/services.yaml` (if present)
   - `.github/workflows/validate.yml`

---

## Semantic Versioning (`MAJOR.MINOR.PATCH`)

Review all commits since the previous tag before bumping:
```powershell
git log $(git describe --tags --abbrev=0)..HEAD --oneline
```
*(Skip this command on the very first `0.1.0` release.)*

Choose the next version:
- **`PATCH` (`X.Y.Z+1`)**: Bug fixes, CSS/theme polish, translation/copy updates, docs, CI/test updates, or internal refactors.
- **`MINOR` (`X.Y+1.0`)**: New backwards-compatible features (e.g., new filter types, timeline controls, card config options, new WS/HTTP capabilities).
- **`MAJOR` (`X+1.0.0`)**: Breaking changes (e.g., renamed card type or YAML config keys, incompatible API/config-entry changes, dropped HA version support).

Update `"version"` in **both** `custom_components/unifi_protect_timeline/manifest.json` and `frontend/package.json`, add a dated section to `CHANGELOG.md`, rebuild the frontend bundle if the version string is embedded, and commit on `dev`:
```powershell
git add -A
git commit -m "chore: bump version to vX.Y.Z"
```

---

## Release Process (HACS)

Follow these steps in order for every release so `main` stays green and HACS picks up the update cleanly:

### 1. Push `dev` and Verify GitHub Actions CI (MANDATORY GATE)
```powershell
git push origin dev
gh run list -R LuukDomhof/ha-unifi-protect-timeline --branch dev --limit 5
gh run watch -R LuukDomhof/ha-unifi-protect-timeline
```
- Wait for **all** workflow jobs (`frontend`, `tests`, `hassfest`, `hacs`) to succeed on `dev`.
- **Do NOT merge into `main`, tag, or create a release until CI is completely green on `dev`.**

### 2. Merge `dev` into `main` (Fast-Forward Only)
```powershell
git checkout main
git pull --ff-only origin main
git merge --ff-only dev
git push origin main
```

### 3. Create & Push Annotated Tag
```powershell
git tag -a vX.Y.Z -m "Release vX.Y.Z"
git push origin vX.Y.Z
```

### 4. Publish GitHub Release with Markdown Release Notes
HACS reads the **GitHub Release** body as the changelog shown to users when updating. Always write clear Markdown release notes (grouped into **What's New**, **Fixes**, **Breaking Changes**, and **Upgrade Notes** if applicable) and attach the standalone built card JS as a release asset:

```powershell
gh release create vX.Y.Z `
  -R LuukDomhof/ha-unifi-protect-timeline `
  custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js `
  --title "vX.Y.Z" `
  --notes @"
## What's New
- ...

## Fixes
- ...

## Upgrade Notes
- Restart Home Assistant after updating in HACS and hard-refresh your browser (`Ctrl+F5` / `Cmd+Shift+R`) or reload the Companion App.
"@
```

### 5. Return to `dev`
```powershell
git checkout dev
```

---

## Pre-Release / Beta Releases (Optional)

When testing risky changes in Home Assistant via HACS before cutting a stable release:
1. Bump version to `X.Y.Z-beta.1` (in `manifest.json` and `frontend/package.json`) on `dev` and verify CI is green.
2. Tag `vX.Y.Z-beta.1` directly from `dev` (do **not** merge unstable betas into `main`):
   ```powershell
   git tag -a vX.Y.Z-beta.1 -m "Beta release vX.Y.Z-beta.1"
   git push origin vX.Y.Z-beta.1
   gh release create vX.Y.Z-beta.1 `
     -R LuukDomhof/ha-unifi-protect-timeline `
     custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js `
     --prerelease `
     --title "vX.Y.Z-beta.1" `
     --notes "Beta release for HACS testing. Enable **Show beta versions** in HACS to install."
   ```

---

## First-Time HACS Installation (Reference)

1. In Home Assistant, open **HACS → ⋮ (top-right) → Custom repositories**.
2. Paste `https://github.com/LuukDomhof/ha-unifi-protect-timeline` and select Category: **Integration** → **Add**.
3. Search for **UniFi Protect Timeline** in HACS → **Download** → **Restart Home Assistant**.
4. *(For Enhanced Mode)* Go to **Settings → Devices & services → Add integration → UniFi Protect Timeline** and complete the zero-config setup.
5. Hard-refresh your browser (`Ctrl+F5` / `Cmd+Shift+R`), edit a dashboard, click **Add Card**, and search for **UniFi Protect Timeline Card**.