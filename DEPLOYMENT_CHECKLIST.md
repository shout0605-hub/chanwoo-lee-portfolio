# Final Deployment Checklist

This checklist is preparation only. Do not publish the site until the latest approved source package has been received and verified.

## 1. Source intake
- [ ] Receive the latest approved portfolio source ZIP.
- [ ] Confirm the archive contains the actual homepage entry point.
- [ ] Identify all CSS, JavaScript, fonts, images, and video dependencies.
- [ ] Record original image/video dimensions and formats.
- [ ] Check for missing files, duplicate assets, broken relative paths, and case-sensitive path mismatches.
- [ ] Preserve the source package as the baseline; make changes only where required and agreed.

## 2. Project content and order
- [ ] 01 — 장성 황룡강 노란꽃축제: poster is the primary visual; 황룡이 and YELLOW BLOOM are supporting materials. The YELLOW BLOOM source code is verified, but its four individual image assets are not yet confirmed.
- [ ] 02 — 밀양아리랑 대축제: use only the user's approved 시안1 final; preserve “嶺南樓”. A submission-labelled WEBP candidate exists, but is not confirmed as the approved final and is not in the stated JPG/PNG submission format.
- [ ] 03 — BEYOND THE LIGHT: use the approved video project; preserve its vertical 9:16 presentation where appropriate.
- [ ] 04 — 인터랙티브 프로모션 웹사이트: present the exhibition website as an interaction demo; clearly label concept dates, venue, prices, and booking flow. Independent project source and matching original images are not yet confirmed.
- [ ] 05 — 나를 짓는중: show only the storyboard and scene assets that actually exist; do not imply the standalone protagonist reference and eight independent scene stills are complete.
- [ ] Exclude the Ilumiel cosmetics advertisement.

## 3. Visual and responsive QA
- [ ] Check desktop, tablet, and mobile layouts.
- [ ] Check image sharpness, intrinsic dimensions, responsive sizing, and lazy-loading behavior.
- [ ] Check video aspect ratios and playback controls.
- [ ] Check navigation, project links, filters, buttons, and contact links.
- [ ] Check keyboard focus, contrast, and readable text sizes.
- [ ] Check browser console for errors and network requests for 404 responses.

## 4. GitHub Pages
- [ ] Upload the verified site entry point to repository root as index.html.
- [ ] Confirm all asset and project paths work from the repository subdirectory URL.
- [ ] In repository Settings → Pages, select Deploy from a branch.
- [ ] Select branch main and folder /(root).
- [ ] Wait for the Pages build to complete and verify the public URL.
- [ ] Test direct loading of the homepage and each project detail URL.

## 5. ZIP delivery
- [ ] Package the exact deployed source, not a different working copy.
- [ ] Include README and all required local assets.
- [ ] Exclude temporary files, caches, and unnecessary development artifacts.
- [ ] Re-open the ZIP and verify its internal folder structure.
- [ ] Confirm the ZIP and live website represent the same final version.

## 6. Delivery record
- Live URL: https://shout0605-hub.github.io/chanwoo-lee-portfolio/
- ZIP filename: CHANWOO_LEE_CREATIVE_PORTFOLIO_FINAL.zip
- Deployment status: pending final approved source and verification.


## 7. Repository root verification — 2026-12-30

The public repository root was re-read through GitHub Contents API. It currently contains documentation files and `.nojekyll`, but no `index.html`, stylesheet, JavaScript entry point, or production media directories.

Therefore:
- GitHub Pages deployment is blocked at source intake, not merely awaiting a Pages setting.
- Do not enable or announce a live portfolio deployment until the real approved homepage source and its dependencies are present.
- The intended URL above is a target URL only; it is not evidence that a live site currently exists.
- Do not package the documentation-only repository as the portfolio source ZIP.

 
## 2026-12-30 — Initial Source and Project Pages Added

The main branch now contains a responsive homepage, shared project-detail stylesheet, JavaScript navigation/filter behavior, and five independent project detail pages. The homepage cards link to each detail page.

Pre-deployment checks completed:
- [x] Homepage and five detail pages exist in the repository.
- [x] Homepage project-card destinations checked.
- [x] Detail pages reference the shared stylesheet.
- [x] Official title `나를 짓는중` verified.
- [x] Placeholder email address removed.

Still required before public release:
- [ ] Replace temporary CSS artwork with approved original project media.
- [ ] Integrate/verify original source and video assets per project.
- [ ] Perform browser-based desktop/mobile, accessibility, and media-load tests.
- [ ] Configure GitHub Pages publishing source in repository Settings.
- [ ] Verify deployed URL and build status.
- [ ] Prepare and verify the final ZIP package.

The GitHub Pages branch publishing source must be set to `main` and `/(root)` in Settings → Pages → Build and deployment → Deploy from a branch. GitHub documents that branch publishing can use the repository root and publishes updates pushed to that source. See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.


## 8. GitHub Pages deployment result — 2026-12-30 (latest verification)

This section supersedes the earlier pending Pages-activation notes in sections 4, 6, and 7.

- [x] Repository Settings → Pages was configured by the repository owner to use GitHub Actions.
- [x] Workflow run #7, attempt 2: https://github.com/shout0605-hub/chanwoo-lee-portfolio/actions/runs/52667830676
- [x] Build job completed successfully.
- [x] Deploy job completed successfully.
- [x] Confirmed repository source files exist: root index.html, assets/css/style.css, assets/js/main.js, and all five project detail pages.
- [ ] Independently verify the public URL in a browser. The deployment workflow reports success, but the external browser/network check was unavailable during this verification; do not describe the site as browser-QA-approved yet.

Expected public URL: https://shout0605-hub.github.io/chanwoo-lee-portfolio/

## 9. Remaining release work

- [ ] Integrate approved original artwork and media into the repository. Current project pages still distinguish original assets from CSS concept artwork and temporary visuals.
- [ ] Complete browser-based desktop/mobile and direct-route checks after public URL access is available.
- [ ] Check all image/video network requests, keyboard behavior, and contact destination.
- [ ] Build and verify a ZIP from the exact deployed source, including all required local media. Do not label a documentation-only or incomplete-media archive as final.
