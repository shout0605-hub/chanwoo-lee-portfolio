# CHANWOO LEE — CREATIVE PORTFOLIO

브랜드의 본질을 발견하고, 가치를 경험으로 연결하는 마케터 이찬우의 크리에이티브 포트폴리오입니다.

> IDEAS INTO EXPERIENCES.

## Portfolio Projects

1. **YELLOW BLOOM** — 장성 황룡강 노란꽃축제
2. **밀양아리랑 대축제** — Poster Design
3. **BEYOND THE LIGHT** — Video / Motion Graphics
4. **INTERACTIVE PROMOTION** — Interactive Promotion Website
5. **나를 짓는중** — AI Cinematic Video

## Site Direction

- Hybrid portfolio: one-page homepage with individual project detail pages
- Responsive layouts for desktop and mobile
- Editorial, image-led visual presentation
- Navigation: HOME / PROJECTS / ABOUT / CONTACT
- Technologies: HTML, CSS, JavaScript

## Current Source Structure

The runnable homepage and five independent project detail pages are connected. The homepage includes responsive navigation and category filtering; all five project cards link to their dedicated detail pages.

```text
/
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── css/style.css
    └── js/main.js
```

Project artwork and media are in mixed states: BEYOND THE LIGHT uses source-linked original media; other project thumbnails and some detail visuals remain concept compositions until approved original assets are integrated. The interactive promotion and AI cinematic pages include clearly labeled concept visualizations where final source media is not yet available.

## Deployment

The intended free hosting destination is GitHub Pages.

- Repository: https://github.com/shout0605-hub/chanwoo-lee-portfolio
- Planned URL: https://shout0605-hub.github.io/chanwoo-lee-portfolio/
- Deployment source: `main` branch, repository root (`/(root)`)

GitHub Pages is configured to use GitHub Actions. Workflow run #7 (attempt 2) completed successfully: both Build and Deploy jobs passed. Expected public URL: https://shout0605-hub.github.io/chanwoo-lee-portfolio/. The workflow result confirms deployment, but independent browser rendering, direct-route, and media playback checks remain outstanding.

## Content Notes

- The portfolio uses **BEYOND THE LIGHT** in place of the excluded Ilumiel cosmetics advertisement.
- Interactive exhibition dates, venue, prices, and ticket flow are concept/demo content, not real reservations or payments.
- Festival character applications and promotional mockups are concept designs unless explicitly identified otherwise.
- Project media and source files will be added from the user's latest approved source package.

## Status

- [x] Repository created
- [x] Portfolio project outline documented
- [x] Responsive homepage source created (`index.html`, `assets/css/style.css`, `assets/js/main.js`)
- [x] Five independent project detail pages created under `projects/`
- [x] Homepage project cards linked to all five detail pages
- [x] Project 02 final-submission case study content added
- [x] Project 04 interactive concept demo added (three selectable themes)
- [x] Project 05 eight-scene storyboard and visual direction added
- [ ] Approved original project images and videos integrated across all projects
- [ ] Desktop/mobile browser and accessibility checks
- [x] GitHub Actions workflow for GitHub Pages deployment added (`.github/workflows/pages.yml`)
- [x] User enabled Pages via Settings → Pages → Source → GitHub Actions
- [x] GitHub Actions Build and Deploy jobs succeeded (run #7, attempt 2)
- [ ] Public URL independently checked in a browser; responsive and media QA
- [ ] Final ZIP package prepared

## Asset Verification — Milyang / 나를 짓는중 / Project 04

- [MILEYANG_FIRST_DOT_PROJECT04_ASSET_CHECK.md](./MILEYANG_FIRST_DOT_PROJECT04_ASSET_CHECK.md) — 밀양아리랑 최종 후보, 나를 짓는중 스토리보드, 독립 Project 04 원본 확인 결과.

## YELLOW BLOOM Interactive Audit

- [YELLOW_BLOOM_INTERACTIVE_AUDIT.md](./YELLOW_BLOOM_INTERACTIVE_AUDIT.md) — 황룡이 제품 상세페이지의 장바구니 시연 소스와 통합 주의사항.
- [YELLOW_BLOOM_SOURCE_VERIFICATION.md](./YELLOW_BLOOM_SOURCE_VERIFICATION.md) — HTML/CSS/JS 후보의 SHA-256 비교, 소스 호환성 및 이미지 자산 누락 검수.

## Media File Manifest

- [MEDIA_FILE_MANIFEST.md](./MEDIA_FILE_MANIFEST.md) — 프로젝트별 확인된 실제 파일명과 통합 대기 항목.

## Asset Integration Audit

Cross-project media paths, duplicate source checks, Library asset status, and unresolved integration gates are tracked in [MEDIA_INTEGRATION_AUDIT.md](./MEDIA_INTEGRATION_AUDIT.md). The audit confirms BEYOND THE LIGHT source/media paths in `1202`. The homepage and five project detail pages are connected. Remaining integration work is focused on approved media binaries, final responsive/browser QA, and deployment.

## YELLOW BLOOM Media Asset Gap Review

- [YELLOW_BLOOM_MEDIA_ASSET_GAP_REVIEW.md](./YELLOW_BLOOM_MEDIA_ASSET_GAP_REVIEW.md) — 웹사이트 이미지 4개 원본과 포트폴리오 보드 구분 및 통합 조건.

## Source Candidate Disambiguation

- [SOURCE_CANDIDATE_DISAMBIGUATION.md](./SOURCE_CANDIDATE_DISAMBIGUATION.md) — 이름이 비슷한 HTML 원본을 실제 내용으로 대조해 프로젝트별 오배치를 방지.

## YELLOW BLOOM Verified Source Bundle Map

- [YELLOW_BLOOM_VERIFIED_SOURCE_BUNDLE_MAP.md](./YELLOW_BLOOM_VERIFIED_SOURCE_BUNDLE_MAP.md) — 최신 인터랙션 코드 ZIP과 이미지 자산 ZIP을 해시로 대조한 통합 방법, 밀양 최종 파일 메타데이터 검증.


## BEYOND THE LIGHT Media Integration

Project 03 now displays verified source media from the preserved `shout0605-hub/1202` repository:

- 9 visual archive images, with responsive WebP sources and JPG fallbacks.
- 2 MP4 campaign films: `conv.mp4` and `exp.mp4`, using native video controls.
- The homepage Project 03 card uses the original `g7.webp` visual.
- The detail page links back to the original source repository.

The original 1202 repository has not been modified or duplicated. Media is referenced from its raw GitHub URLs. This keeps the portfolio repository lighter, but a fully self-contained offline ZIP will still need the approved media files copied into its package and path-tested. Video labels and durations are taken from source-code metadata; playback duration has not been independently measured.


## 2026-12-30 — Yellow Bloom Page Content Update

The Yellow Bloom detail page has been expanded with:
- visual identity / design direction explanation;
- concept color swatches with HEX values from the surfaced character sheet;
- Hwangryongi mascot construction and confirmed board contents;
- campaign applications (poster, banner, pamphlet, character goods);
- explicit source-status warning.

The standalone poster candidate was inspected and rejected for final display because it contains illustrative 2026 dates, unverified logo artwork, and a visible left-edge artifact. The character sheet is a consolidated design board and is not represented as individual editable exports. The site does not yet include the original raster boards as image files.


## Media Import Next Actions

- [MEDIA_IMPORT_NEXT_ACTIONS.md](./MEDIA_IMPORT_NEXT_ACTIONS.md) — current repository source inventory, exact media import requirements per project, and the safe integration/QA sequence. This supersedes stale audit wording that claimed the repository had no homepage or project pages.
