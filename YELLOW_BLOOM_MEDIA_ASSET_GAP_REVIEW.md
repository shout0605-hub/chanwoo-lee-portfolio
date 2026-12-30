# YELLOW BLOOM MEDIA ASSET GAP REVIEW

Checked: 2026-12-30

## Confirmed source structure

The YELLOW BLOOM source HTML references four distinct local image paths:
- `assets/hero.png`
- `assets/details.png`
- `assets/lifestyle.png`
- `assets/package.png`

The HTML files found in the Library include:
- `index(2).html` — 6,051 bytes
- `index(3).html` — 6,051 bytes
- `index(4).html` — 10,284 bytes

The earlier static comparison established that the CSS candidate pair and JS candidate pair are byte-identical, and that the HTML/JS IDs align. The 10,284-byte HTML variant references the demo purchase/cart interaction; the JS explicitly states that no real payment or order submission occurs.

## Available visual files

Located portfolio presentation boards:
- `황룡이 노란꽃 플러시 키링 상세페이지.png` — 1,877,332 bytes
- `황룡이 노란꽃축제 키링 상세 소개.png` — 1,844,002 bytes
- `황룡이 노란꽃축제 굿즈 보드.png` — 1,983,265 bytes

These are consolidated presentation boards / portfolio layouts. They are not verified copies of the four individual website image assets above. Do not rename these boards to `hero.png`, `details.png`, `lifestyle.png`, or `package.png`; doing so would create false asset matches and could break the intended responsive image layout.

## Integration decision

- Source HTML/CSS/JS: static pairing verified in `YELLOW_BLOOM_SOURCE_VERIFICATION.md`.
- Four website image assets: still not located as individual files.
- Three consolidated portfolio boards: available for portfolio case-study presentation, subject to visual placement and source quality checks.
- Product page remains a supporting interactive prototype inside Project 01 (Jangseong), not an additional standalone portfolio project.
- No binary files have been uploaded into the portfolio GitHub repository as part of this review.

## Remaining requirement

Find the four original image files or an original archive containing the exact `assets/` folder. Until then, the YELLOW BLOOM website bundle is incomplete and should not be described as ready for deployment.


## 2026-12-30 follow-up: exact-path search and asset-role separation

A further Library search targeted the exact filenames and all four path stems used by the YELLOW BLOOM HTML (`hero.png`, `details.png`, `lifestyle.png`, `package.png`), including searches combining those names with the 황룡이 keyring source boards.

No separately stored original files matching the four expected website paths were confirmed. The search again surfaced the same consolidated boards, including `황룡이 노란꽃 플러시 키링 상세페이지.png` and `황룡이 노란꽃축제 키링 상세 소개.png`. Their content contains multiple distinct product views, close-up details, packaging and lifestyle panels on a single flattened canvas.

Integration rule:
- Keep each consolidated board as a single portfolio presentation image unless the user supplies or approves the original individual exports.
- Do not crop board regions and silently treat them as the original four website assets. Crops would be derivative reconstructions, with possible text/quality loss and no proof of original intended crop boundaries.
- The YELLOW BLOOM source may be retained for source-code reference, but it is not a complete deployable subproject until its exact four image assets (or a verified original `assets/` archive) are available.

No binary asset was copied, renamed, or fabricated during this follow-up.


## 2026-12-30 — Additional Source Review

Two relevant Library images were materialized and visually inspected. The standalone-named poster candidate is actually a wide presentation composition with old example dates, an unverified logo treatment, and a visible left-edge artifact; it must not be promoted as the approved poster. The character design candidate is a complete board with turnarounds, expressions, action poses, palette, and parts, but not separately exported character PNG/SVG assets.

The portfolio page now presents the verified concept system and mascot construction in editorial form. It does not embed either consolidated board as if it were a clean standalone poster or editable source. Remaining source gaps: approved standalone poster, clean original character renders/transparent exports, and confirmed editable PSD/AI/SVG package.
