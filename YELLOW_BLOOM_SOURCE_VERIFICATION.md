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
