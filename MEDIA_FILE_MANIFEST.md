# MEDIA FILE MANIFEST — PORTFOLIO INTEGRATION

Updated: 2026-12-30
Purpose: establish exact known filenames and prevent incorrect asset substitution. “Found in Library” does not mean uploaded to the portfolio GitHub repository.

## A. Jangseong Yellow Flower Festival

### Identified Library presentation files
- `장성 황룡강 노란꽃축제.png` — festival poster image (Library record found; verify exact final artwork variant before using)
- `장성 황룡강 노란꽃축제 브랜딩 포트폴리오.png`
- `장성 황룡강 노란꽃축제 캠페인 포트폴리오.png`
- `장성 황룡강 노란꽃축제 캠페인 보드.png`
- `장성 황룡강 노란꽃축제 브랜딩 보드.png`
- `장성 황룡강 노란꽃축제 캐릭터 보드.png`
- `황룡이 노란꽃축제 굿즈 보드.png`
- `황룡이 노란꽃축제 키링 상세 소개.png`
- `황룡이와 함께하는 노란꽃축제.png`

### Source package filenames stated in `README_편집안내.txt`
- `Jangseong_Yellow_Flower_Festival_Layered.psd`
- `Jangseong_Yellow_Flower_Festival_Illustrator_Template.svg`
- `Jangseong_Yellow_Flower_Festival_Poster_2048x3072.png`
- `*_*.png` individual layer exports (exact complete list not yet enumerated)

**Integration note:** Use the layered PSD/SVG as editable source references only after their actual binaries are located. The editing note warns that the poster artwork is largely rasterized and the PSD consists of four broad horizontal layers. The Library search has identified the editing note and presentation boards, but this audit has not established that every source-package binary is available for direct export.

## B. Milyang Arirang Grand Festival

- Found candidate: `달빛 아래 밀양아리랑 대축제.png` (PNG, 3,717,295 bytes in Library search metadata).
- Candidate artwork description includes the Yeongnamnu plaque text `嶺南樓`, a central dancer, and traditional performers.
- **Do not mark this as approved final.** The available filename and descriptive content do not establish that it is the confirmed “시안1 최종” image.
- Required final verification: exact match to approved 시안1; portrait 4:5; long side at least 2,000px; final JPG/PNG under 10MB. Preserve the artwork without redesign.

## C. BEYOND THE LIGHT

Canonical source repository: `shout0605-hub/1202` (duplicate source also present in `1201/BEYOND_THE_LIGHT_site3/`; keep both repositories intact).

Confirmed source paths:
- `index.html`
- `css/style.css`
- `js/main.js`
- `assets/images/g1.jpg` … `assets/images/g9.jpg`
- `assets/images/g1.webp` … `assets/images/g9.webp`
- `assets/images/g1-480.webp` … `assets/images/g9-480.webp`
- `assets/videos/conv.mp4`
- `assets/videos/exp.mp4`

Source code gallery mapping: g1–g9 resolve to the corresponding `assets/images/gN.jpg` paths; video source IDs resolve to `assets/videos/exp.mp4` and `assets/videos/conv.mp4`. The two repositories contain matching project file blobs. Portfolio integration should select one canonical source tree rather than duplicate both.

Separate vertical candidate:
- `기획3.mp4` — previously identified as 1080×1920, approximately 24 seconds, 9:16. Not referenced by the current 1202 site's two-video player; keep as a separate candidate until a distinct intended slot is approved.

## D. INTERACTIVE PROMOTION / YELLOW BLOOM CLARIFICATION

A separate Library source set for `YELLOW BLOOM — 황룡이 플라워 키링` has now been identified: `index(4).html` (latest located HTML candidate), `style(4).css` / `style(5).css`, `script(1).js` / `script(2).js`, and the README's expected `assets/hero.png`, `assets/details.png`, `assets/lifestyle.png`, `assets/package.png`. The page includes product-detail content and a demo-only cart/order preview. Candidate versions have not yet been byte-compared or proven to form a matching bundle; the normalized names in README/HTML differ from the version-suffixed Library filenames.

Placement: treat YELLOW BLOOM as an interactive product-detail prototype supporting Project 01 (Jangseong), not as an independent Project 04 unless the user explicitly confirms that project mapping. This prevents duplicate representation of the same Hwangryongi concept. See `YELLOW_BLOOM_INTERACTIVE_AUDIT.md`.

The independent Project 04 — INTERACTIVE PROMOTION remains unresolved. `index(1).html` is BEYOND THE LIGHT and must not be relabelled as a second project.

YELLOW BLOOM source comparison (2026-12-30): `style(4).css` and `style(5).css` are byte-identical (SHA-256 `a7d7e355…d2ce47`); `script(1).js` and `script(2).js` are byte-identical (SHA-256 `b80e83f2…54708e`). `index(4).html` statically matches the CSS/JS structure and references the four `assets/*.png` paths. The four individual image binaries remain unlocated; two related wide product-detail boards are not substitutes. See `YELLOW_BLOOM_SOURCE_VERIFICATION.md`.

## E. 나를 짓는중

Seven previously visually inspected Library stills, each 1344×756 (16:9):
- `S1.webp`
- `S2.webp`
- `S2(1).webp`
- `S3.webp`
- `S4시작.webp`
- `S4끝.webp`
- `S5.webp`

Notes:
- `S2(1).webp` was visually identical to `S2.webp` in the prior review; byte-for-byte identity is not established.
- These seven stills are not a complete set of eight scene images.
- The exact mapping to the approved eight-scene storyboard is not confirmed. Do not infer scene numbers from the filenames alone or invent missing scene images.
- Keep original filenames during intake; deduplication/renaming only after binary comparison and storyboard confirmation.

## F. Personal portfolio repository integration status

As of this manifest update, the personal portfolio repository contains planning/audit documents but not the final root `index.html`, portfolio CSS/JS, or these project media binaries.

No relative media path can be considered live in the personal portfolio until the approved source package is assembled, copied, and tested there.

## G. Import checklist

- [ ] Confirm exact approved portfolio website source ZIP/version.
- [ ] Identify and checksum each source media binary.
- [ ] Resolve final Milyang “시안1” identity.
- [ ] Locate the independent Interactive Promotion project source.
- [ ] Confirm 나를 짓는중 still-to-scene mapping and missing scene assets.
- [ ] Copy one canonical BEYOND THE LIGHT tree from 1202.
- [ ] Create final asset map with path, project, dimensions, file size, alt text, and intended section.
- [ ] Test every relative image/video path and browser playback after integration.
- [ ] Generate the final ZIP only after the assembled site passes checks.

## E. MILEYANG / 나를 짓는중 FINAL ASSET STATUS

- Milyang: `달빛 아래 밀양아리랑 대축제.png` located and visually inspected. Yeongnamnu sign `嶺南樓`, central dancer and traditional performers are visible, but the requested official information/footer area is absent. Not confirmed as approved final 시안1; do not substitute.
- 나를 짓는중: `어둠에서 시작된 세계의 설계도.png` is a single composite board containing all eight scene panels and timestamps. It is not eight individual source images. Seven existing 16:9 stills remain unmapped; protagonist reference and individual scene exports remain outstanding.
- Project 04: `index(1).html` belongs to BEYOND THE LIGHT (Project 03); no independent Project 04 source identified. Do not duplicate it or relabel YELLOW BLOOM.
- Details: `MILEYANG_FIRST_DOT_PROJECT04_ASSET_CHECK.md`.

## F. VERIFIED YELLOW BLOOM SOURCE ARCHIVES

- The four required website image files were located inside `Hwangryongi_Online_Store_Detail_Website.zip` and matched against the four image paths in the newer storefront HTML. Their SHA-256 values and pixel dimensions are recorded in `YELLOW_BLOOM_VERIFIED_SOURCE_BUNDLE_MAP.md`.
- `Yellow_Bloom_Store_Upgrade.zip` contains the newer HTML/CSS/JS; use these files with the `assets/` directory from the older website archive. Do not overwrite the newer code with the older archive's source.
- The earlier missing-media status is superseded: source media is now found, but the merged website ZIP has not been generated.
- Milyang file named `밀양아리랑대축제__최종제출본_2400x3000_300ppi.webp` is actually 1638×2048 WebP with no embedded DPI. Its visual identity does not match the separately named 시안1 files with certainty; do not substitute without confirmation.


## H. Additional cross-project Library discovery — 2026-12-30

A further cross-project search surfaced additional presentation assets. These are Library discoveries, not yet copied into the personal portfolio repository.

### Portfolio identity / profile
- `2027 포트폴리오 커버.png` — portfolio cover composition with the selected Korean introduction copy. Treat as a visual reference/candidate; do not assume it is the approved final cover export.
- `미니멀 흑백 포트폴리오 프로필.png` — profile layout reference with Education, Certification, AI Tools and Skills sections.
- `김리 포트폴리오 프로필 디자인.png` — another profile layout candidate. It includes placeholder education/certification content and sample contact/website text; do not publish those sample fields as verified user details.
- `미니멀 포트폴리오 프로필 페이지.png` — light-background profile layout candidate. Earlier design preference is to avoid solid colored circular backgrounds; use only as a structural reference, not as a final styling mandate.

### Project 01 — Jangseong / Hwangryongi
Additional named Library assets:
- `장성 황룡강 노란꽃축제.png` — vertical festival-poster candidate with mascot, river, date/location and footer. Its visual description includes 2026 event details; do not publish those dates as current/future event information.
- `2026 장성 황룡강 노란꽃축제.png` — another vertical poster candidate, also containing 2026 date copy.
- `장성 황룡강 노란꽃축제 캠페인 보드.png`
- `장성 황룡강 노란꽃축제 캠페인 포트폴리오.png`
- `장성 황룡강 노란꽃축제 브랜딩 보드.png`
- `장성 황룡강 노란꽃축제 브랜딩 포트폴리오.png`
- `장성 황룡강 노란꽃축제 캐릭터 보드.png`
- `황룡이 노란꽃축제 굿즈 보드.png`
- `황룡이 노란꽃 플러시 키링 상세페이지.png`

The boards provide separate presentation roles: campaign intent/application, brand system, character turnarounds/expressions, and product-detail storytelling. They are consolidated boards; do not treat embedded mockups or crops as independent original source files. Several board descriptions include watermark indicators. Confirm exact binary appearance and approval before public integration.

The poster candidates contain 2026 event dates and/or logo-like artwork. Treat dates and logo as historical/concept content requiring replacement/verification, not current official information. No one of these candidates is newly declared the final approved festival poster.

### Project 05 — 나를 짓는중
- `어둠 속 캐릭터 스타일 보드.png` — newly surfaced cinematic character turnaround/detail board. It depicts a dark-clad male figure in front/back/side views and clothing/hand/boot details. This is a useful candidate for the protagonist reference direction, but it has not been explicitly approved as the canonical protagonist reference.
- Preserve the distinction between this style board, the separate golden cosmic traveler concept image, the composite storyboard, and the S-series transformation stills.

### Exclusions / unresolved projects
- No independently verified original Project 04 asset bundle was identified in this cross-project search.
- The additional presentation boards do not establish that the final website source ZIP has been received.
- Do not promote any new candidate to an approved final without direct confirmation or traceable source lineage.
