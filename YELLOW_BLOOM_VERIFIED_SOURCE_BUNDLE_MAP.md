# YELLOW BLOOM VERIFIED SOURCE BUNDLE MAP

Checked: 2026-12-30
Purpose: establish a deterministic, checksum-verified merge map for the YELLOW BLOOM prototype from the original Library archives. This is a verification record, not a newly generated ZIP.

## 1. Verified archives

### A. `Yellow_Bloom_Store_Upgrade.zip` — 9,696 bytes

Contains the newer interactive storefront code:
- `Yellow_Bloom_Store_Upgrade/index.html` — 10,284 bytes; SHA-256 `64bda58b8d2fc245e924693ab47c4686fbb993bace100ec5f24a719cd849db2d`
- `Yellow_Bloom_Store_Upgrade/style.css` — 10,883 bytes; SHA-256 `a7d7e3553be523799e71b86363954e6cc824b29d0a7f19b731e855c860d2ce47`
- `Yellow_Bloom_Store_Upgrade/script.js` — 5,083 bytes; SHA-256 `b80e83f27f0a785e6b7f19474431acb5b4627ffe9fb1b35e8232601e3254708e`
- README.txt — 829 bytes.

The HTML references normalized sibling paths `style.css`, `script.js` and image paths under `assets/`. The source includes the cart/checkout demonstration and explicitly states that no real payment or order submission occurs.

### B. `Hwangryongi_Online_Store_Detail_Website.zip` — 6,253,582 bytes

Contains a previous static website version and the four exact image files needed by the newer HTML:
- `assets/hero.png` — 2,048 × 1,090; 2,165,121 bytes; SHA-256 `9f3cf1d2cd6ea263f9366ad2ee2cceb103615df069d72eed20c1ba2fdd74ae52`
- `assets/details.png` — 2,048 × 540; 859,762 bytes; SHA-256 `061e087b55bc926c66172ad69c4abeb2833005b74927432334fedd69ceb807c7`
- `assets/lifestyle.png` — 2,048 × 740; 1,211,260 bytes; SHA-256 `99fccd3bb507a6b1ab7bd7995413e4c9de43e605a17ce82e2508490ff3b1adea`
- `assets/package.png` — 2,048 × 862; 2,010,430 bytes; SHA-256 `eefa2280acb2bfab333b40137bf8755a80b4734774bbd6fafc78b20bf2739688`

The four asset hashes and dimensions were read directly from the ZIP. All four paths required by the newer HTML are present.

### C. `Hwangryongi_Product_Detail_Section_Assets.zip` — 12,340,259 bytes

Contains the same four section-image binaries (verified matching SHA-256 values) plus:
- `01_full_detail_page_2x.png` — 2,048 × 3,072; 6,090,641 bytes.

This archive is a design-section asset pack, not a replacement for the website source archive.

## 2. Deterministic integration recipe

For the complete YELLOW BLOOM prototype source bundle:
1. Use `index.html`, `style.css`, and `script.js` from `Yellow_Bloom_Store_Upgrade.zip`.
2. Use the entire `assets/` directory from `Hwangryongi_Online_Store_Detail_Website.zip`.
3. Keep all four image filenames exactly as referenced.
4. Do not use the older HTML/CSS/JS from the website archive over the newer upgrade files.
5. Retain the demo-only purchase notice; no payment/order backend exists.

This resolves the previously reported missing four website images. The actual merged ZIP has not been generated in this verification step.

## 3. Milyang final-submission filename / metadata discrepancy

Located `밀양아리랑대축제__최종제출본_2400x3000_300ppi.webp` (632,530 bytes). The actual binary inspection reports:
- Format: WebP
- Pixel dimensions: 1,638 × 2,048
- Embedded DPI: absent

Therefore the filename's `2400x3000_300ppi` claim is inaccurate. The actual 1,638 × 2,048 pixels are approximately 4:5 and the long side is 2,048 px, so the pixel-dimension requirement is met. However, the image is visually a different composition from the separately named `시안1.webp` / `시안1(1).webp` files. It must not be automatically substituted for the user-confirmed final 시안1 without confirming identity. The original final artwork identity remains unresolved.

## 4. Current decision

- YELLOW BLOOM website media gap: **resolved at archive level**; a verified merge recipe now exists.
- YELLOW BLOOM final integrated ZIP: not generated yet.
- Milyang: a 4:5 2,048px-long-side file exists, but its relation to the confirmed final 시안1 is unconfirmed; filename DPI claim is false.
- Portfolio homepage source ZIP and separate Project 04 source remain outstanding.
