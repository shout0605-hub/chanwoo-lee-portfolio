# MEDIA INTEGRATION AUDIT

Audit date: 2026-12-30
Repository: `shout0605-hub/chanwoo-lee-portfolio`
Scope: compare available Library/conversation assets with the existing project repositories and the personal portfolio repository. This is an inventory and path audit, not a claim that media has been copied, browser-tested, or deployed.

## 1. Current personal portfolio repository

The recursive `main` tree currently contains documentation and `.nojekyll` only:

- `.nojekyll`
- `README.md`
- `DEPLOYMENT_CHECKLIST.md`
- `SOURCE_INVENTORY.md`
- `MEDIA_ASSET_REGISTER.md`
- `STORYBOARD_ASSET_MAP.md`
- `BEYOND_THE_LIGHT_ASSET_AUDIT.md`
- `PORTFOLIO_CASE_STUDY_MAP.md`
- `INTERACTIVE_PROMO_ASSET_AUDIT.md`
- `PORTFOLIO_MASTER_CONTENT_MAP.md`
- `RELEASE_READINESS.md`
- This audit file

No root `index.html`, portfolio CSS/JS, project media directory, or project media binaries are present in this repository at audit time. Therefore the GitHub Pages site is not ready to publish yet.

## 2. BEYOND THE LIGHT — source and media paths confirmed

Use repository `shout0605-hub/1202` as the reference copy. The same project exists under `BEYOND_THE_LIGHT_site3/` in `1201`; corresponding HTML, CSS, JS, gallery media, and video blobs checked in both repositories have matching Git blob identifiers. Keep both existing repositories intact; do not import both copies.

Confirmed reference paths in `1202`:

- `index.html`
- `css/style.css`
- `js/main.js`
- `assets/images/g1.jpg` through `g9.jpg`
- `assets/images/g1.webp` through `g9.webp`
- `assets/images/g1-480.webp` through `g9-480.webp`
- `assets/videos/conv.mp4`
- `assets/videos/exp.mp4`

The source JavaScript maps gallery IDs g1–g9 to `assets/images/g1.jpg` … `g9.jpg`, and the two video IDs to `assets/videos/exp.mp4` and `assets/videos/conv.mp4`. The repository tree contains all of those referenced files. The 9 gallery images each have JPG, WebP, and 480px WebP variants (27 image files total); two MP4 files are present.

Important content safeguards:
- The exhibition venue, dates, ticket prices, discount, and ticket interaction are demo/concept data in the source, not verified real event or payment details.
- The gallery note identifies the visuals as AI-generated visuals based on advertising-film scenes, not documentary photographs of a real exhibition.
- `기획3.mp4` was previously identified as a separate 9:16 vertical video candidate; it is not among the two videos referenced by the current 1202 source tree. Keep it separate until its intended placement and file identity are verified.
- Repository presence and matching blob identifiers do not prove that the media has been played or decoded in a browser in this audit.

## 3. Jangseong Yellow Flower Festival — Library assets found, portfolio upload pending

Library records found include:
- Main poster image: `장성 황룡강 노란꽃축제.png`
- Branding / campaign boards: `장성 황룡강 노란꽃축제 브랜딩 포트폴리오.png`, `장성 황룡강 노란꽃축제 캠페인 포트폴리오.png`, `장성 황룡강 노란꽃축제 캠페인 보드.png`, `장성 황룡강 노란꽃축제 브랜딩 보드.png`
- Character board: `장성 황룡강 노란꽃축제 캐릭터 보드.png`
- Product concept boards: `황룡이 노란꽃축제 굿즈 보드.png`, `황룡이 노란꽃축제 키링 상세 소개.png`

A Library editing note describes a source package containing a layered PSD, Illustrator SVG template, 2048×3072 PNG preview, and separate layer PNGs. The note also states that character/landscape/printed poster lettering are rasterized together and the PSD uses four broad horizontal layers; it is not fully object-editable artwork.

Portfolio use:
- Use the poster and selected case-study boards as project presentation media, not as a claim of official festival endorsement.
- Treat the YELLOW BLOOM keyring and related goods as concept/mockup work, not confirmed manufactured products.
- Check/replace sample 2026 event dates and any unofficial logo before any real-world print or public event use.
- The Library assets have not yet been copied into the personal portfolio repository.

## 4. Milyang Arirang Grand Festival — final artwork identity not yet proven

A Library image titled `달빛 아래 밀양아리랑 대축제.png` was found. Its moonlit pavilion/dancer composition is identifiable, but this audit cannot prove it is the user's confirmed “시안1 최종” file. Do not substitute it for the confirmed final artwork based on title similarity alone.

The confirmed final artwork specification remains portrait 4:5 with the long side at least 2,000px, preserving the Yeongnamnu plaque text `嶺南樓`. Before portfolio integration, match the exact approved 시안1 final image and verify its pixel dimensions and file size.

## 5. THE FIRST DOT — still-image assets known, integration not confirmed

The following seven Library images were visually inspected in the earlier asset review and recorded as 1344×756 (16:9):

- `S1.webp`
- `S2.webp`
- `S2(1).webp` (visually identical to S2 in the earlier review; byte identity not established)
- `S3.webp`
- `S4시작.webp`
- `S4끝.webp`
- `S5.webp`

The images have provisional visual groupings (fragmentation, underwater/submersion, inner light, awakening/cracks, transformation close-up), but their exact mapping to the approved 8-scene / ~80-second storyboard has not been confirmed. Do not force-assign them to scene numbers or invent missing scene stills. No corresponding media files are currently in the personal portfolio repository tree.

## 6. INTERACTIVE PROMOTION — identity and media still unresolved

The portfolio content map includes a separate “INTERACTIVE PROMOTION” project. However, the retrieved `index(1).html` source contains the title and navigation for **BEYOND THE LIGHT** and references its g1–g9 gallery and ticket demo. It is therefore not independent evidence of a second project and must not be relabelled as a separate project.

Before integration, identify the distinct interactive-promotion source and its own image/video assets. Do not duplicate BEYOND THE LIGHT under a second project title.

## 7. Integration rules and next gates

1. Preserve all existing source repositories.
2. Import only one canonical copy of BEYOND THE LIGHT, using `1202` as the reference.
3. Keep the personal portfolio repository separate; do not overwrite it with an unrelated standalone project site.
4. Build a final asset map with exact filenames, intended project section, alt text, aspect ratio, and desktop/mobile variant before copying binaries.
5. Verify all image requests, video playback/decode, relative paths, lazy-loading, responsive cropping, and browser console errors after the actual portfolio source package is available.
6. Do not mark the site deployable or create a “latest source ZIP” until the approved portfolio HTML/CSS/JS and required media have been assembled and checked.

## Status summary

| Project | Source/media evidence | Portfolio repository integration |
|---|---|---|
| Jangseong Yellow Flower Festival | Library poster, boards, character/product concept boards; PSD/SVG package described by editing note | Not copied |
| Milyang Arirang | A moonlit poster image found, but not proven to be confirmed final 시안1 | Not copied; final identity pending |
| BEYOND THE LIGHT | Complete source tree and referenced media confirmed in 1202; duplicate in 1201 | Not copied |
| INTERACTIVE PROMOTION | Separate project identity/source not yet established; retrieved HTML is BEYOND THE LIGHT | Not copied; source identification pending |
| THE FIRST DOT | Seven reviewed 16:9 stills; exact storyboard mapping pending | Not copied |

