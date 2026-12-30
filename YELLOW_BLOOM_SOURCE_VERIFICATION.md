# YELLOW BLOOM — SOURCE BUNDLE VERIFICATION

Checked: 2026-12-30
Scope: binary-level comparison of the located Library source candidates.

## 1. Candidate files compared

| Role | Candidate | Size | SHA-256 | Result |
|---|---|---:|---|---|
| HTML | `index(4).html` | 10,284 B | `64bda58b8d2fc245e924693ab47c4686fbb993bace100ec5f24a719cd849db2d` | Latest expanded product/cart page candidate |
| CSS | `style(4).css` | 10,883 B | `a7d7e3553be523799e71b86363954e6cc824b29d0a7f19b731e855c860d2ce47` | Byte-identical to style(5).css |
| CSS | `style(5).css` | 10,883 B | `a7d7e3553be523799e71b86363954e6cc824b29d0a7f19b731e855c860d2ce47` | Byte-identical to style(4).css |
| JS | `script(1).js` | 5,083 B | `b80e83f27f0a785e6b7f19474431acb5b4627ffe9fb1b35e8232601e3254708e` | Byte-identical to script(2).js |
| JS | `script(2).js` | 5,083 B | `b80e83f27f0a785e6b7f19474431acb5b4627ffe9fb1b35e8232601e3254708e` | Byte-identical to script(1).js |

The CSS and JS pairs are confirmed byte-identical. The two copies in each pair are duplicates, not separate revisions.

## 2. HTML ↔ CSS/JS compatibility inspection

- HTML imports `style.css` and `script.js`; these are the normalized bundle filenames expected at packaging time.
- HTML image references are `assets/hero.png`, `assets/details.png`, `assets/lifestyle.png`, and `assets/package.png`.
- The HTML contains the required IDs used by the JS for product option, quantity, cart, checkout preview, and order form.
- The CSS includes selectors for the product purchase layout, quantity controls, cart, checkout panel, order form, hero, detail, lifestyle, and package sections.
- The JS implements option/quantity totals, add-to-cart, cart quantity changes/removal, order preview, and a client-side demo confirmation.
- The order form prevents normal submission and displays an alert; it does not send a request to a payment/order backend. The UI and source explicitly label it demo-only.

This supports the source-code pairing of the latest HTML candidate with either byte-identical CSS file and either byte-identical JS file. It is a static source inspection, not a browser execution or visual regression test.

## 3. Image asset status

Two related Library images were visually inspected:
- `황룡이 노란꽃 플러시 키링 상세페이지.png` — consolidated wide product-detail board.
- `황룡이 노란꽃축제 키링 상세 소개.png` — consolidated wide product-detail board.

These are presentation boards, not the four individual `assets/*.png` files referenced by the HTML. Do not rename either board into one of the individual image paths. The four original image files are still not confirmed in the Library search.

## 4. Packaging decision

**Source-code pair: verified at static inspection level. Media bundle: incomplete.**

If/when packaging this microsite, use:
- `index.html` ← `index(4).html`
- `style.css` ← either CSS candidate (they are byte-identical)
- `script.js` ← either JS candidate (they are byte-identical)
- Add the four original image files only after locating their actual binaries.

Do not publish a broken microsite with missing image assets. Do not imply real sales, payment, order acceptance, inventory, or delivery.

## 5. Remaining checks

- [ ] Locate original `hero.png`, `details.png`, `lifestyle.png`, `package.png`.
- [ ] Run browser tests after all files are assembled (desktop/mobile, image loads, cart, totals, checkout preview, form validation, console).
- [ ] Confirm the exact final product detail board and image set to use in the portfolio.
- [ ] Integrate only after the full approved source ZIP and matching project assets are available.


## 6. Additional poster source-package manifest check — 2026-12-30

A Library search surfaced `README_편집안내.txt` (1,567 bytes), whose contents describe a Jangseong Yellow Flower Festival poster source package containing:
- `Jangseong_Yellow_Flower_Festival_Layered.psd` — four transparent horizontal layers.
- `Jangseong_Yellow_Flower_Festival_Illustrator_Template.svg` — Illustrator-openable SVG template.
- `Jangseong_Yellow_Flower_Festival_Poster_2048x3072.png` — high-resolution PNG preview.
- Individual `*_*.png` layer images.

The README limits editability: the AI-generated character, landscape and embedded poster lettering are raster-composited; the PSD has four horizontal layout layers, not independently editable character parts or text. The SVG has a hidden `02_EDITABLE_TEXT_GUIDE` group for creating replacement typography. Existing embedded lettering requires background removal/recomposition to replace.

**Verification boundary:** exact-name Library searches in this pass surfaced the README but did not surface the named PSD, SVG, preview PNG or layer PNG binaries. This is a documented package manifest, not proof that the source package is currently available. Do not mark the PSD/SVG as received or package them based on the README alone.

The README warns that the shown 2026 dates are examples and already past, and that the Jangseong logo may be a concept mark. Replace/verify both before any public or print release. Print bleed, CMYK and 300dpi remain printer-dependent checks.

### Current Project 01 asset classification
- Confirmed presentation boards: campaign/branding/character/product boards.
- Confirmed code candidates: YELLOW BLOOM product page HTML/CSS/JS, statically paired; four referenced image binaries still missing.
- Manifest-only package: layered poster PSD/SVG/preview/layer PNGs described in README, binaries not surfaced in exact-name search.
- Not confirmed: original separate character-part vectors, final official logo, production-ready poster package binaries, final print-ready export.


## 2026-12-30 follow-up verification — source binary recheck

A second exact-filename Library search was run for the three named package deliverables (`Jangseong_Yellow_Flower_Festival_Layered.psd`, `Jangseong_Yellow_Flower_Festival_Illustrator_Template.svg`, and `Jangseong_Yellow_Flower_Festival_Poster_2048x3072.png`), as well as the PSD layer PNG naming pattern. The search again surfaced the package README, but did not surface any of those named binary deliverables or a matching layer-image set.

Separately surfaced Jangseong PNGs are presentation boards, poster concepts, character/product boards, or campaign mockups. They are useful portfolio presentation candidates but do not prove receipt of the editable PSD/SVG package or the four original image assets referenced by the product-page code. Existing board previews must not be sliced and relabelled as original assets.

**Decision unchanged:** the package remains manifest-only in the currently searchable Library evidence. Keep the PSD, SVG, high-resolution poster preview, and individual layer PNGs marked **not verified as received**. The 2026 sample date and concept logo cautions in the README remain release blockers until replaced/verified.


## 2026-12-30 — Yellow Bloom Case Study Expanded

The project detail page now includes an editorial visual-identity section, the concept color system transcribed from the surfaced character-design sheet, a mascot-design description, and campaign-application categories based on the surfaced boards.

Files visually inspected:
- `장성 황룡강 노란꽃축제 포스터.png` — a wide poster/brand presentation image. It includes 2026 example dates, an unverified logo treatment, and a visible dark/black artifact at the left edge. It is not used as a final poster asset.
- `황룡이 노란꽃축제 캐릭터 디자인 시안.png` — a character design board showing four basic views, expression/action poses, color palette, separated component concepts, and dedicated festival typography. It is a consolidated board, not individual transparent character exports.

No binary image was added to the website repository in this pass. The page uses authored CSS motif artwork for its flower graphic and labels the source/approval limits. The palette is described as a concept palette, not official festival CI. Old 2026 event dates and unverified official logo artwork are not presented as current facts.
