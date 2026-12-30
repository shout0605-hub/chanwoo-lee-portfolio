# YELLOW BLOOM — INTERACTIVE PRODUCT PAGE AUDIT

Checked: 2026-12-30
Scope: identify the existing Hwangryongi product-detail / shopping-demo source in the Library and determine how it should be represented in the personal portfolio.

## 1. Confirmed project identity

The Library contains a YELLOW BLOOM microsite for the Hwangryongi flower plush keyring concept. It is a standalone product-detail page with a browser-only shopping demonstration, not a confirmed separate “INTERACTIVE PROMOTION” project.

The latest located HTML candidate is:
- `index(4).html` — 10,284 bytes in Library metadata; page title `YELLOW BLOOM — 황룡이 플라워 키링`.
- Earlier candidates `index(2).html` and `index(3).html` are 6,051 bytes and appear to be earlier product-detail variants without the expanded purchase flow.
- The latest candidate includes sections for brand story, visual band, design details, lifestyle, package, product information, and purchase UI.

## 2. Interaction observed in source

The latest HTML includes:
- product option selection (single item / gift package)
- quantity controls
- purchase total display
- add-to-cart action
- cart item quantity changes and removal
- order preview form

The related JavaScript is explicitly described as a portfolio demo cart. Its source notes that there is no real payment or order submission. The README also states that cart state lasts only while the page remains open and that order confirmation is demonstrative only.

The displayed 18,000 KRW base price and 4,000 KRW gift option surcharge are sample values, not confirmed retail pricing. Product size/material/package are concept specifications and require verification before any real sale.

## 3. Related source files located in Library

HTML:
- `index(4).html` — expanded cart / order-preview variant (preferred HTML candidate for future source comparison)
- `index(2).html`, `index(3).html` — earlier variants

CSS candidates:
- `style(4).css` — 10,883 bytes
- `style(5).css` — 10,883 bytes

JavaScript candidates:
- `script(1).js` — 5,083 bytes
- `script(2).js` — 5,083 bytes

Documentation:
- `README.txt` — states the intended bundle names as `index.html`, `style.css`, `script.js`, with the existing `assets` folder copied alongside.

Image paths referenced by HTML:
- `assets/hero.png`
- `assets/details.png`
- `assets/lifestyle.png`
- `assets/package.png`

Important intake warning: Library search surfaced version-suffixed filenames (e.g. `index(4).html`, `style(4).css`, `script(1).js`) while the README and HTML refer to normalized filenames (`index.html`, `style.css`, `script.js`). Before packaging, compare the actual candidate binaries, select the matching revision, and normalize filenames only after verifying their compatibility. Do not simply rename an arbitrary CSS/JS candidate.

## 4. Portfolio placement decision

Recommended placement:
- Include YELLOW BLOOM as an interactive product-detail demonstration nested within Project 01 — Jangseong Yellow Flower Festival, or as a supporting prototype link from that case study.
- Do not automatically rename it to Project 04 — INTERACTIVE PROMOTION.
- Keep Project 04 unresolved until an independent project source is found or the user explicitly confirms that YELLOW BLOOM should take that slot.
- Do not duplicate this same product page as a separate sixth project.

This preserves the existing five-project portfolio structure and prevents the same Hwangryongi product concept from being presented twice.

## 5. Required checks before integration

- [ ] Materialize/compare the HTML, CSS, and JS candidate binaries and confirm one compatible version set.
- [ ] Locate the actual `assets/` directory and verify hero/details/lifestyle/package images.
- [ ] Verify every relative image, stylesheet, and script path.
- [ ] Confirm cart option/quantity/total/add/remove behavior.
- [ ] Confirm order preview is clearly marked as demo-only and does not submit real data.
- [ ] Keep example prices and product specifications visibly labelled as concepts.
- [ ] Test desktop/mobile layout and browser console after integration.
- [ ] Copy into the portfolio repository only after the approved source ZIP and all matching binaries are available.

## 6. Current status

The project source has been identified in the Library and its interaction behavior is documented. No YELLOW BLOOM HTML/CSS/JS or image binaries have yet been copied into the personal portfolio GitHub repository, and no live demo URL has been verified.
